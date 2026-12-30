import 'dotenv/config';

const isProd = process.env.NODE_ENV === 'production';

/**
 * Variables sin las cuales el servidor no puede funcionar. Se revisan todas de
 * una vez para que un despliegue mal configurado diga en un solo mensaje que
 * falta, en lugar de fallar de a una con un stack trace.
 */
const OBLIGATORIAS = [
  {
    nombre: 'DATABASE_URL',
    siempre: true,
    ayuda: 'En Railway: añade el plugin PostgreSQL y usa la referencia ${{Postgres.DATABASE_URL}}.',
  },
  {
    nombre: 'JWT_SECRET',
    siempre: false, // en desarrollo hay un valor por defecto
    ayuda: 'Genera una clave larga con: openssl rand -base64 48',
  },
];

const faltantes = OBLIGATORIAS.filter(
  (v) => (v.siempre || isProd) && !process.env[v.nombre],
);

if (faltantes.length > 0) {
  console.error(
    [
      '',
      '========================================================================',
      ' El servidor no puede arrancar: faltan variables de entorno obligatorias',
      '========================================================================',
      ...faltantes.flatMap((v) => [` · ${v.nombre}`, `     ${v.ayuda}`]),
      '',
      ' Documentacion: README.md → Despliegue en Railway',
      '========================================================================',
      '',
    ].join('\n'),
  );
  process.exit(1);
}

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  // Railway inyecta estos datos del commit desplegado. Sirven para saber de un
  // vistazo si un merge llego de verdad al servidor.
  version: {
    commit: process.env.RAILWAY_GIT_COMMIT_SHA?.slice(0, 7) ?? null,
    mensaje: process.env.RAILWAY_GIT_COMMIT_MESSAGE ?? null,
    rama: process.env.RAILWAY_GIT_BRANCH ?? null,
    desplegadoEn: process.env.RAILWAY_DEPLOYMENT_ID ? new Date().toISOString() : null,
  },
  isProd,
  port: Number(process.env.PORT ?? 4000),
  // Railway enruta el trafico al contenedor, hay que escuchar en todas las
  // interfaces y no solo en localhost.
  host: process.env.HOST ?? '0.0.0.0',
  databaseUrl: process.env.DATABASE_URL,
  jwt: {
    secret: process.env.JWT_SECRET ?? 'dev-secret-no-usar-en-produccion',
    expiresIn: process.env.JWT_EXPIRES_IN ?? '7d',
  },
  // Lista separada por comas. "*" permite cualquier origen (util en dev).
  corsOrigins: (process.env.CORS_ORIGINS ?? '*')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean),
  seed: {
    adminEmail: process.env.SEED_ADMIN_EMAIL ?? 'admin@pythonkids.com',
    adminPassword: process.env.SEED_ADMIN_PASSWORD ?? 'Admin123*',
  },
  /**
   * Numero de WhatsApp de contacto, solo digitos con indicativo del pais
   * (ej. 573001234567). Si no esta puesto, la portada no muestra los botones de
   * WhatsApp: es mejor no ofrecer un canal que llevar a un numero inventado.
   */
  // Direccion publica del sitio, para los enlaces canonicos y el sitemap. Sin
  // ella se deduce de la peticion, que sirve en desarrollo pero en produccion
  // hace que el dominio con www y el de sin www se declaren canonicos cada uno
  // de si mismo: Google ve dos sitios distintos con el mismo contenido.
  sitioUrl: (process.env.SITIO_URL ?? '').replace(/\/$/, '') || null,
  whatsapp: (process.env.WHATSAPP_NUMERO ?? '').replace(/[^0-9]/g, '') || null,
  // Valor mensual de referencia del curso, usado por el estado de cartera.
  mensualidad: Number(process.env.VALOR_MENSUALIDAD ?? 120000),

  /**
   * Precios de lo que se puede comprar en linea. Solo la mensualidad tiene
   * valor por defecto, porque ya existia. Los demas se ofrecen unicamente si
   * estan configurados: un curso sin precio no se puede vender, y es mejor no
   * mostrar el boton que cobrar una cifra inventada.
   */
  precios: {
    MENSUALIDAD: Number(process.env.VALOR_MENSUALIDAD ?? 120000),
    CURSO_COMPLETO: process.env.VALOR_CURSO_COMPLETO ? Number(process.env.VALOR_CURSO_COMPLETO) : null,
    MODULO: process.env.VALOR_MODULO ? Number(process.env.VALOR_MODULO) : null,
    CLASE: process.env.VALOR_CLASE ? Number(process.env.VALOR_CLASE) : null,
  },

  /**
   * Cuantos pesos vale un dolar, para ENSENAR un equivalente al lado del
   * precio. El cobro siempre es en pesos: Wompi no maneja otra moneda.
   *
   * **Por que una tasa fija y no una consulta en vivo.** El numero es
   * orientativo por definicion: quien pague con una tarjeta extranjera va a
   * recibir el cargo convertido por SU banco, a la tasa del banco y con la
   * comision del banco. Afinar al centavo una cifra que el banco va a cambiar
   * de todas formas no compra nada, y a cambio mete una dependencia externa
   * que puede caerse justo en la pantalla donde alguien decide pagar.
   *
   * Sin `TASA_USD` no se ensena ningun equivalente. Mejor no decir nada que
   * inventarse una tasa.
   */
  tasaUsd: process.env.TASA_USD ? Number(process.env.TASA_USD) : null,
  tasaUsdFecha: process.env.TASA_USD_FECHA || null,

  /**
   * El correo de la escuela, para mandar los comprobantes de pago.
   *
   * `SMTP_CLAVE` es un secreto y no se escribe en ningun fichero: se pone en
   * las variables del servidor. En Gmail y en casi todos los proveedores hace
   * falta una "clave de aplicacion", no la contrasena del correo.
   *
   * Sin configurar, no se manda nada y no se rompe nada: el pago se registra
   * igual y el comprobante se manda a mano.
   */
  smtp: {
    host: process.env.SMTP_HOST || null,
    puerto: Number(process.env.SMTP_PUERTO ?? 587),
    usuario: process.env.SMTP_USUARIO || null,
    clave: process.env.SMTP_CLAVE || null,
    // Lo que ve quien recibe. Sin nombre, un correo suelto parece spam.
    desde: process.env.SMTP_DESDE || `Logic Plus <${process.env.SMTP_USUARIO || 'no-reply@localhost'}>`,
    get configurado() {
      return Boolean(this.host && this.usuario && this.clave);
    },
  },

  /**
   * Wompi. La llave publica viaja al navegador a proposito —es publica—; los
   * tres secretos no salen nunca del servidor.
   */
  wompi: {
    ambiente: process.env.WOMPI_AMBIENTE === 'prod' ? 'prod' : 'test',
    publicKey: process.env.WOMPI_PUBLIC_KEY ?? null,
    privateKey: process.env.WOMPI_PRIVATE_KEY ?? null,
    integritySecret: process.env.WOMPI_INTEGRITY_SECRET ?? null,
    eventsSecret: process.env.WOMPI_EVENTS_SECRET ?? null,
    get configurado() {
      return Boolean(this.publicKey && this.integritySecret && this.eventsSecret);
    },
    get apiUrl() {
      return this.ambiente === 'prod' ? 'https://production.wompi.co/v1' : 'https://sandbox.wompi.co/v1';
    },
    get checkoutUrl() {
      return 'https://checkout.wompi.co/p/';
    },
  },
};
