/**
 * Cobros por la pasarela de pagos.
 *
 * **La regla que gobierna todo este fichero: el monto no viene nunca del
 * navegador.** El cliente dice QUE compra —una mensualidad, un curso completo,
 * una clase— y el servidor decide CUANTO cuesta. Si el precio llegara desde el
 * formulario, cualquiera podria pagar mil pesos por un curso de once meses
 * cambiando un numero con las herramientas del navegador.
 *
 * El recorrido completo:
 *
 *   1. El navegador pide un cobro con lo que quiere comprar.
 *   2. Aqui se calcula el precio, se crea un Charge PENDIENTE y se firma.
 *   3. El navegador va a Wompi con esa firma y paga.
 *   4. Wompi avisa por webhook del resultado.
 *   5. Solo si quedo APROBADO se crea el Payment y se concede el acceso.
 *
 * El paso 5 no se adelanta en el 3 a proposito: que el usuario vuelva a nuestra
 * pagina no significa que haya pagado. Solo el webhook firmado lo dice.
 */
import { env } from '../config/env.js';
import { prisma } from '../lib/prisma.js';
import { ApiError } from '../lib/http.js';
import { aCentavos, firmaDeIntegridad, nuevaReferencia } from '../lib/wompi.js';
import { periodoActual } from './finance.service.js';
import { enviarComprobante } from './comprobante.service.js';

/**
 * El precio que decide el servidor.
 *
 * Manda el del curso si lo tiene; si no, el general de las variables de
 * entorno. Los cursos dejaron de durar todos lo mismo —hay de once meses y de
 * tres—, y un precio unico obligaria a elegir cual de los dos esta mal.
 */
export function precioDe(tipo, curso = null) {
  const propio = { CURSO_COMPLETO: curso?.precioCursoCompleto, MENSUALIDAD: curso?.precioMensual }[tipo];
  const valor = propio && propio > 0 ? propio : env.precios[tipo];
  if (!valor || valor <= 0) {
    throw ApiError.badRequest(
      `Todavía no hay precio configurado para ${tipo.toLowerCase().replace('_', ' ')}` +
        `${curso ? ` en el curso ${curso.nombre}` : ''}. ` +
        'Pídele al administrador que lo defina antes de cobrarlo.',
    );
  }
  return valor;
}

/**
 * Que se puede ofrecer y a que precio. Con un curso delante, los suyos; sin
 * el, los generales. Asi la pagina de cada curso muestra su precio de verdad y
 * no uno que luego cambia al pagar.
 */
export async function catalogoDePrecios(courseId = null) {
  const curso = courseId
    ? await prisma.course.findUnique({
        where: { id: courseId },
        select: { nombre: true, precioCursoCompleto: true, precioMensual: true },
      })
    : null;

  const propios = {
    CURSO_COMPLETO: curso?.precioCursoCompleto,
    MENSUALIDAD: curso?.precioMensual,
  };

  return Object.entries(env.precios)
    .map(([tipo, general]) => ({
      tipo,
      valor: propios[tipo] && propios[tipo] > 0 ? propios[tipo] : general,
    }))
    .filter((o) => o.valor && o.valor > 0);
}

/**
 * Crea el cobro y devuelve lo que el navegador necesita para ir a Wompi.
 *
 * Nada de lo que se devuelve es secreto: la llave publica lo es por definicion
 * y la firma solo vale para esta referencia y este monto exactos.
 */
export async function crearCobro({ tipo, courseId, moduleId, classId, studentId, leadId, pagador, periodoCubierto, redirectUrl }) {
  if (!env.wompi.configurado) {
    throw ApiError.badRequest(
      'Los pagos en línea no están configurados todavía. Faltan las llaves de Wompi.',
    );
  }

  /**
   * Una clase o un modulo sueltos hay que decir CUALES.
   *
   * Sin esta comprobacion, un cobro de tipo CLASE sin `classId` se creaba, se
   * cobraba y no concedia acceso a nada: el acceso se otorga sobre el id, y no
   * habia id. Dinero cobrado a cambio de nada, sin error por ninguna parte.
   * Es el peor tipo de fallo que puede tener un cobro.
   */
  if (tipo === 'CLASE' && !classId) {
    throw ApiError.badRequest('Para cobrar una clase suelta hay que indicar cuál es');
  }
  if (tipo === 'MODULO' && !moduleId) {
    throw ApiError.badRequest('Para cobrar un módulo suelto hay que indicar cuál es');
  }

  // Se comprueba que lo que dicen comprar existe de verdad, y de paso se saca
  // su nombre para el concepto —lo que vera en el extracto de la tarjeta— y su
  // precio, que puede ser distinto del general.
  let detalle = '';
  let cursoDelCobro = null;
  if (courseId) {
    cursoDelCobro = await prisma.course.findFirst({
      where: { id: courseId, activo: true },
      select: { nombre: true, precioCursoCompleto: true, precioMensual: true },
    });
    if (!cursoDelCobro) throw ApiError.notFound('Ese curso no existe o ya no se ofrece');
    detalle = cursoDelCobro.nombre;
  }

  const valor = precioDe(tipo, cursoDelCobro);
  const centavos = aCentavos(valor);
  if (classId) {
    const clase = await prisma.class.findUnique({ where: { id: classId }, select: { nombre: true } });
    if (!clase) throw ApiError.notFound('Esa clase no existe');
    detalle = clase.nombre;
  }
  if (moduleId) {
    const modulo = await prisma.module.findUnique({ where: { id: moduleId }, select: { nombre: true } });
    if (!modulo) throw ApiError.notFound('Ese módulo no existe');
    detalle = modulo.nombre;
  }

  const concepto = {
    MENSUALIDAD: `Mensualidad${detalle ? ` · ${detalle}` : ''}`,
    CURSO_COMPLETO: `Curso completo · ${detalle}`,
    MODULO: `Módulo · ${detalle}`,
    CLASE: `Clase · ${detalle}`,
  }[tipo];

  const referencia = nuevaReferencia();

  /**
   * Quien paga desde la pagina de un curso todavia no es cliente, asi que se
   * le crea la ficha de interesado ANTES de mandarlo a pagar.
   *
   * Es a proposito que se cree aunque el pago acabe fallando: la tarjeta
   * rechazada de alguien que estaba decidido a comprar es la mejor llamada que
   * vas a hacer en la semana. Sin esto, ese nombre y ese telefono se perderian.
   */
  let leadFinal = leadId ?? null;
  if (!leadFinal && !studentId && pagador?.nombre && pagador?.telefono) {
    const existente = await prisma.lead.findFirst({
      where: { telefono: pagador.telefono },
      select: { id: true },
    });
    leadFinal =
      existente?.id ??
      (
        await prisma.lead.create({
          data: {
            nombre: pagador.nombre,
            telefono: pagador.telefono,
            email: pagador.email ?? null,
            courseId: courseId ?? null,
            notas: `Intentó pagar en línea: ${concepto}`,
          },
          select: { id: true },
        })
      ).id;
  }

  const cobro = await prisma.charge.create({
    data: {
      referencia,
      centavos,
      concepto,
      tipo,
      periodoCubierto: tipo === 'MENSUALIDAD' ? (periodoCubierto ?? periodoActual()) : null,
      courseId: courseId ?? null,
      moduleId: moduleId ?? null,
      classId: classId ?? null,
      studentId: studentId ?? null,
      leadId: leadFinal,
      pagadorNombre: pagador?.nombre ?? null,
      pagadorEmail: pagador?.email ?? null,
      pagadorTelefono: pagador?.telefono ?? null,
    },
  });

  return {
    referencia: cobro.referencia,
    concepto: cobro.concepto,
    valor,
    // Lo que el formulario de Wompi necesita, con sus nombres.
    checkout: {
      url: env.wompi.checkoutUrl,
      publicKey: env.wompi.publicKey,
      currency: 'COP',
      amountInCents: centavos,
      reference: cobro.referencia,
      signature: firmaDeIntegridad({
        referencia: cobro.referencia,
        centavos,
        moneda: 'COP',
        secreto: env.wompi.integritySecret,
      }),
      redirectUrl: redirectUrl ?? null,
      customerData: {
        email: pagador?.email ?? null,
        fullName: pagador?.nombre ?? null,
        phoneNumber: pagador?.telefono ?? null,
      },
    },
  };
}

/**
 * Aplica el resultado que Wompi notifica por webhook.
 *
 * **Es idempotente a proposito.** Wompi reintenta el aviso hasta tres veces si
 * no respondemos 200, y puede mandar el mismo estado dos veces. Si esta funcion
 * no lo tuviera en cuenta, un reintento crearia un segundo Payment y el mes
 * cerraria con el doble de ingresos.
 */
export async function aplicarResultado(transaccion) {
  const cobro = await prisma.charge.findUnique({
    where: { referencia: transaccion.reference },
    include: { payment: true },
  });

  // Una referencia que no conocemos no es un error nuestro: puede ser otro
  // comercio compartiendo cuenta, o una prueba desde el dashboard de Wompi.
  if (!cobro) return { aplicado: false, motivo: 'referencia desconocida' };

  // Ya estaba resuelto: no hay nada que hacer.
  //
  // El tercer termino importa mas de lo que parece. Sin el, un cobro marcado
  // ERROR —por ejemplo porque llego antes un evento con el monto alterado— se
  // quedaria bloqueado para siempre: el pago legitimo que llegara despues
  // coincidiria en wompiEstado y se descartaria como repetido. El cliente
  // habria pagado y no recibiria nada.
  const yaResuelto =
    cobro.estado !== 'PENDIENTE' &&
    cobro.wompiEstado === transaccion.status &&
    (transaccion.status !== 'APPROVED' || cobro.estado === 'APROBADO');
  if (yaResuelto) return { aplicado: false, motivo: 'ya estaba aplicado', cobro };

  // El monto tiene que coincidir con lo que creamos. Si no, algo se altero por
  // el camino y no se concede nada.
  if (Number(transaccion.amount_in_cents) !== cobro.centavos) {
    // No se guarda el id de la transaccion a proposito. Es un evento que
    // estamos rechazando: apropiarnos de su identificador ademas de rechazarlo
    // choca con la restriccion de unicidad si ese id pertenece de verdad a otro
    // cobro, y entonces el webhook responde error y Wompi reintenta en balde.
    await prisma.charge.update({
      where: { id: cobro.id },
      data: { estado: 'ERROR', wompiEstado: transaccion.status },
    });
    console.error(
      `[wompi] el monto no coincide en ${cobro.referencia}: esperaba ${cobro.centavos}, llegó ${transaccion.amount_in_cents}`,
    );
    return { aplicado: false, motivo: 'el monto no coincide' };
  }

  const estado = {
    APPROVED: 'APROBADO',
    DECLINED: 'RECHAZADO',
    VOIDED: 'ANULADO',
    ERROR: 'ERROR',
  }[transaccion.status] ?? 'PENDIENTE';

  const datos = {
    estado,
    wompiEstado: transaccion.status,
    wompiTransaccionId: transaccion.id ?? null,
    metodoPago: transaccion.payment_method_type ?? null,
    pagadorEmail: cobro.pagadorEmail ?? transaccion.customer_email ?? null,
  };

  if (estado !== 'APROBADO') {
    const actualizado = await prisma.charge.update({ where: { id: cobro.id }, data: datos });
    return { aplicado: true, cobro: actualizado };
  }

  // Aprobado y sin pago creado todavia: se crea el registro contable y, si
  // sabemos de que estudiante es, se le concede el acceso. Todo en una
  // transaccion: un pago sin acceso es el estado a medias que mas quejas trae.
  const resultado = await prisma.$transaction(async (tx) => {
    const yaTiene = await tx.charge.findUnique({ where: { id: cobro.id }, select: { paymentId: true } });
    if (yaTiene?.paymentId) return { duplicado: true };

    let paymentId = null;

    if (cobro.studentId) {
      const pago = await tx.payment.create({
        data: {
          studentId: cobro.studentId,
          monto: cobro.centavos / 100,
          fecha: new Date(),
          metodoPago: 'TARJETA',
          tipo: cobro.tipo,
          periodoCubierto: cobro.periodoCubierto,
          concepto: cobro.concepto,
          nota: `Wompi ${transaccion.id}`,
          courseId: cobro.courseId,
          moduleId: cobro.moduleId,
          classId: cobro.classId,
        },
      });
      paymentId = pago.id;

      // El acceso que compra el pago. `skipDuplicates` porque el estudiante
      // puede tener ya ese acceso concedido a mano.
      const acceso = {
        studentId: cobro.studentId,
        origenPagoId: pago.id,
        nota: `Pagado por Wompi (${cobro.referencia})`,
      };
      if (cobro.classId) {
        await tx.studentAccess.createMany({ data: [{ ...acceso, classId: cobro.classId }], skipDuplicates: true });
      } else if (cobro.moduleId) {
        await tx.studentAccess.createMany({ data: [{ ...acceso, moduleId: cobro.moduleId }], skipDuplicates: true });
      } else if (cobro.courseId) {
        await tx.studentAccess.createMany({ data: [{ ...acceso, courseId: cobro.courseId }], skipDuplicates: true });
      }
    }

    // Si pago alguien que todavia no es cliente, el cobro queda aprobado y
    // enlazado a su ficha de interesado. El acceso se concede cuando el
    // administrador le cree la cuenta, que es el paso que ya existe.
    if (cobro.leadId) {
      await tx.lead.update({
        where: { id: cobro.leadId },
        data: {
          notas: `PAGÓ EN LÍNEA: ${cobro.concepto} · ${cobro.referencia}`,
          estado: 'CONTACTADO',
          // Se guarda tambien aqui para poder ordenar la lista contra toda la
          // tabla: quien pago no puede depender de caer en la primera pagina.
          pagoConfirmadoEn: new Date(),
        },
      });
    }

    await tx.charge.update({ where: { id: cobro.id }, data: { ...datos, paymentId } });
    return { duplicado: false, paymentId };
  });

  if (resultado.duplicado) return { aplicado: false, motivo: 'ya estaba aplicado', cobro };

  const actualizado = await prisma.charge.findUnique({
    where: { id: cobro.id },
    include: { course: { select: { nombre: true } }, student: { select: { nombre: true, apellido: true } } },
  });

  // El comprobante va DESPUES de la transaccion y FUERA de ella, y se espera
  // su resultado solo para poder informarlo. `enviarComprobante` no lanza
  // nunca: si el correo esta caido, el pago ya quedo registrado y el acceso
  // concedido. Lo contrario —que un servidor de correo lento o roto tumbara
  // el webhook— dejaria a alguien que pago sin nada, que es el unico fallo
  // que de verdad no se puede permitir aqui.
  const comprobante = await enviarComprobante(cobro.id);
  if (!comprobante.enviado && comprobante.motivo !== 'ya se había enviado') {
    console.warn(`[cobros] sin comprobante para ${cobro.referencia}: ${comprobante.motivo}`);
  }

  return { aplicado: true, cobro: actualizado, nuevoPago: resultado.paymentId, comprobante };
}
