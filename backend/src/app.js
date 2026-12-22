import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import { env } from './config/env.js';
import routes from './routes/index.js';
import { errorHandler, notFoundHandler } from './middleware/error.js';
import { prisma } from './lib/prisma.js';
import { baseDelSitio, inyectar, metaDeRuta, robots, sitemap } from './lib/seo.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export function createApp() {
  const app = express();

  app.disable('x-powered-by');
  app.set('trust proxy', 1); // Railway va detras de proxy.
  /**
   * Helmet trae `form-action 'self'` por defecto, que impide enviar un
   * formulario a otro dominio. Es una proteccion buena —evita que un script
   * inyectado mande los datos de un formulario a un servidor ajeno— pero
   * bloquea justo lo que necesita el pago: el Checkout de Wompi se abre
   * enviandole un formulario.
   *
   * Asi que se abre una sola puerta, para un solo destino. El navegador no
   * avisa de esto en pantalla: el formulario simplemente no sale, y solo se ve
   * en la consola. Costo encontrarlo probando, y en produccion habria sido un
   * boton de pagar que no hace nada.
   */
  app.use(
    helmet({
      crossOriginResourcePolicy: false,
      contentSecurityPolicy: {
        directives: {
          ...helmet.contentSecurityPolicy.getDefaultDirectives(),
          'form-action': ["'self'", 'https://checkout.wompi.co'],
        },
      },
    }),
  );
  app.use(
    cors({
      origin: env.corsOrigins.includes('*') ? true : env.corsOrigins,
      credentials: true,
    }),
  );
  app.use(express.json({ limit: '1mb' }));
  if (!env.isProd) app.use(morgan('dev'));

  // Liveness: responde 200 mientras el proceso este en pie. Es el que usa el
  // healthcheck del despliegue, asi que no depende de la base: una base lenta o
  // caida no debe tumbar un despliegue por lo demas correcto.
  app.get('/health', (_req, res) => {
    res.json({ status: 'ok', uptime: process.uptime(), version: env.version });
  });

  // Readiness: comprueba de verdad la conexion a la base.
  app.get('/health/ready', async (_req, res) => {
    try {
      await prisma.$queryRaw`SELECT 1`;
      res.json({ status: 'ok', db: 'ok', uptime: process.uptime() });
    } catch (error) {
      console.error('[health] la base de datos no responde:', error.message);
      res.status(503).json({ status: 'degraded', db: 'error' });
    }
  });

  // Limite estricto en login para frenar fuerza bruta.
  app.use(
    '/api/auth/login',
    rateLimit({
      windowMs: 15 * 60 * 1000,
      limit: 20,
      standardHeaders: true,
      legacyHeaders: false,
      message: { error: 'Demasiados intentos de inicio de sesion. Intenta de nuevo en unos minutos.' },
    }),
  );
  app.use('/api', rateLimit({ windowMs: 60 * 1000, limit: 300, standardHeaders: true, legacyHeaders: false }));

  app.use('/api', routes);

  // En Railway el backend tambien sirve el build del frontend (un solo servicio).
  const frontendDist = path.resolve(__dirname, '../../frontend/dist');
  if (fs.existsSync(frontendDist)) {
    const indexHtml = path.join(frontendDist, 'index.html');

    app.get('/robots.txt', (req, res) => {
      res.type('text/plain').send(robots(baseDelSitio(req)));
    });

    app.get('/sitemap.xml', async (req, res, next) => {
      try {
        res.type('application/xml').send(await sitemap(baseDelSitio(req)));
      } catch (error) {
        next(error);
      }
    });

    app.use(express.static(frontendDist, { index: false }));

    /**
     * Todo lo que no sea API ni un fichero del build recibe el index.html, pero
     * con la cabecera reescrita segun la ruta: titulo, descripcion, enlace
     * canonico y datos estructurados. Ver lib/seo.js para el porque.
     *
     * Si algo falla al componerla se manda el index.html tal cual: una
     * cabecera generica es un problema de posicionamiento, pero una pagina que
     * no carga es un problema de verdad.
     */
    app.get('*', async (req, res, next) => {
      if (req.path.startsWith('/api')) return next();
      try {
        const html = await fs.promises.readFile(indexHtml, 'utf8');
        const meta = await metaDeRuta(req.path, baseDelSitio(req));
        return res.type('html').send(inyectar(html, meta));
      } catch (error) {
        console.error('[seo] no se pudo componer la cabecera:', error.message);
        return res.sendFile(indexHtml);
      }
    });
  }

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
