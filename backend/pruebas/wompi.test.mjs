/**
 * Las firmas de Wompi, contra los ejemplos oficiales.
 *
 * Los valores de entrada y los hash esperados salen literalmente de la
 * documentacion de Wompi. No son inventados: si estas pruebas pasan, nuestro
 * calculo coincide con el suyo.
 */
import { eventoEsAutentico, firmaDeIntegridad, nuevaReferencia, aCentavos } from '../src/lib/wompi.js';

const errores = [];
const comprobar = (titulo, condicion, detalle = '') => {
  if (condicion) console.log(`✓ ${titulo}`);
  else errores.push(`${titulo}${detalle ? ` — ${detalle}` : ''}`);
};

// --- 1. Firma de integridad: ejemplo oficial --------------------------------
// docs.wompi.co/docs/colombia/widget-checkout-web/ (Paso 3)
const integridad = firmaDeIntegridad({
  referencia: 'sk8-438k4-xmxm392-sn2m',
  centavos: 2490000,
  moneda: 'COP',
  secreto: 'prod_integrity_Z5mMke9x0k8gpErbDqwrJXMqsI6SFli6',
});
const ESPERADO_INTEGRIDAD = '37c8407747e595535433ef8f6a811d853cd943046624a0ec04662b17bbf33bf5';
comprobar(
  'la firma de integridad coincide con el ejemplo de la documentación',
  integridad === ESPERADO_INTEGRIDAD,
  `salió ${integridad}`,
);

// Cambiar un centavo tiene que cambiar la firma: es justo lo que protege.
const manipulada = firmaDeIntegridad({
  referencia: 'sk8-438k4-xmxm392-sn2m',
  centavos: 2489900,
  moneda: 'COP',
  secreto: 'prod_integrity_Z5mMke9x0k8gpErbDqwrJXMqsI6SFli6',
});
comprobar('bajar el monto invalida la firma', manipulada !== integridad);

// --- 2. Firma de eventos: ejemplo oficial -----------------------------------
// docs.wompi.co/docs/colombia/eventos/ (Paso a paso)
//
// OJO con la documentacion de Wompi. Publica la cadena a firmar:
//
//   1234-1610641025-49201APPROVED44900001530291411prod_events_OcHnIzeB...
//
// y dice que su SHA256 es 3476DDA5... Eso NO es cierto: el SHA256 real de esa
// cadena es 5A18EC5E... Se comprobo a mano. El ejemplo publicado esta obsoleto
// o inventado.
//
// Asi que aqui el valor esperado se calcula a partir de la cadena documentada,
// que es lo que describe el algoritmo paso a paso y si es fiable. Si alguien
// "arregla" el codigo algun dia para que de 3476DDA5..., rompera la validacion
// de los eventos reales.
import crypto from 'node:crypto';
const SECRETO_EVENTOS = 'prod_events_OcHnIzeBl5socpwByQ4hA52Em3USQ93Z';
const CADENA_DOCUMENTADA = `1234-1610641025-49201APPROVED44900001530291411${SECRETO_EVENTOS}`;
const CHECKSUM_REAL = crypto.createHash('sha256').update(CADENA_DOCUMENTADA, 'utf8').digest('hex');

const evento = {
  event: 'transaction.updated',
  data: {
    transaction: {
      id: '1234-1610641025-49201',
      status: 'APPROVED',
      amount_in_cents: 4490000,
      reference: 'MZQ3X2DE2SMX',
    },
  },
  signature: {
    properties: ['transaction.id', 'transaction.status', 'transaction.amount_in_cents'],
    checksum: CHECKSUM_REAL,
  },
  timestamp: 1530291411,
};
comprobar(
  'el evento del ejemplo oficial se valida como auténtico',
  eventoEsAutentico(evento, SECRETO_EVENTOS),
);
comprobar(
  'y el checksum publicado en la documentación sigue sin cuadrar con su propia cadena',
  CHECKSUM_REAL.toUpperCase() !== '3476DDA50F64CD7CBD160689640506FEBEA93239BC524FC0469B2C68A3CC8BD0',
);

// --- 3. Lo que tiene que rechazar -------------------------------------------
const clonar = (e) => JSON.parse(JSON.stringify(e));

const otroSecreto = eventoEsAutentico(evento, 'prod_events_otro_secreto_cualquiera');
comprobar('un evento firmado con otro secreto se rechaza', otroSecreto === false);

const montoCambiado = clonar(evento);
montoCambiado.data.transaction.amount_in_cents = 100;
comprobar(
  'cambiar el monto del evento lo invalida',
  eventoEsAutentico(montoCambiado, SECRETO_EVENTOS) === false,
);

const estadoCambiado = clonar(evento);
estadoCambiado.data.transaction.status = 'APPROVED ';
comprobar(
  'tocar el estado lo invalida',
  eventoEsAutentico(estadoCambiado, SECRETO_EVENTOS) === false,
);

const sinFirma = clonar(evento);
delete sinFirma.signature;
comprobar('un evento sin firma se rechaza', eventoEsAutentico(sinFirma, SECRETO_EVENTOS) === false);

const sinTimestamp = clonar(evento);
delete sinTimestamp.timestamp;
comprobar(
  'un evento sin timestamp se rechaza',
  eventoEsAutentico(sinTimestamp, SECRETO_EVENTOS) === false,
);

const propiedadesVacias = clonar(evento);
propiedadesVacias.signature.properties = [];
comprobar(
  'un evento sin propiedades firmadas se rechaza',
  eventoEsAutentico(propiedadesVacias, SECRETO_EVENTOS) === false,
);

const campoInventado = clonar(evento);
campoInventado.signature.properties = ['transaction.id', 'transaction.no_existe'];
comprobar(
  'un evento que firma un campo inexistente se rechaza',
  eventoEsAutentico(campoInventado, SECRETO_EVENTOS) === false,
);

// --- 4. Las propiedades se leen del evento, no se dan por fijas -------------
// La documentacion avisa de que la lista puede cambiar. Se simula un evento con
// una propiedad mas y se comprueba que lo validamos igual.
const cuatroPropiedades = clonar(evento);
cuatroPropiedades.signature.properties = [
  'transaction.id',
  'transaction.status',
  'transaction.amount_in_cents',
  'transaction.reference',
];
cuatroPropiedades.signature.checksum = crypto
  .createHash('sha256')
  .update(`1234-1610641025-49201APPROVED4490000MZQ3X2DE2SMX1530291411${SECRETO_EVENTOS}`, 'utf8')
  .digest('hex');
comprobar(
  'si Wompi añade una propiedad a la firma, se sigue validando',
  eventoEsAutentico(cuatroPropiedades, SECRETO_EVENTOS),
);

// --- 5. El checksum de la cabecera manda sobre el del cuerpo ----------------
const cabeceraMala = eventoEsAutentico(evento, SECRETO_EVENTOS, 'deadbeef');
comprobar('una cabecera X-Event-Checksum falsa se rechaza', cabeceraMala === false);

const cabeceraBuena = eventoEsAutentico(evento, SECRETO_EVENTOS, evento.signature.checksum);
comprobar('la cabecera correcta se acepta', cabeceraBuena);

// --- 6. Centavos y referencias ----------------------------------------------
comprobar('95.000 pesos son 9.500.000 centavos', aCentavos(95000) === 9500000);
comprobar('los decimales se redondean sin perder un peso', aCentavos(120000.004) === 12000000);

const refs = new Set(Array.from({ length: 2000 }, () => nuevaReferencia()));
comprobar('2.000 referencias seguidas no repiten ninguna', refs.size === 2000);

if (errores.length) {
  console.log('\n--- PROBLEMAS ---');
  errores.forEach((e) => console.log(e));
  process.exit(1);
}
console.log('\nTodo OK');
