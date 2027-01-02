export const sectors = [
  {
    "slug": "comercio-y-distribucion",
    "name": "Comercio y distribución",
    "title": "Automatización de pedidos para distribuidoras en Perú",
    "description": "Conecta WhatsApp, ventas y almacén con Mavetio. Verifica stock, evita pedidos duplicados y coordina entregas parciales. Cotiza la integración de tu ERP.",
    "intro": "¿Tus vendedores copian pedidos de WhatsApp al sistema de ventas y llaman al almacén para confirmar existencias? En Mavetio conectamos esos pasos para que comercios y distribuidoras puedan consultar qué cantidad se reservó, qué salió a reparto y qué queda por entregar.",
    "problem": "Tu almacén registra 50 cajas, pero 20 ya están reservadas para otros clientes. Si ventas mira solo el total, puede prometer un pedido de 40 cuando quedan 30 disponibles. La integración consulta el saldo disponible de la sede que despacha y pide confirmación al almacén si el dato está desactualizado.",
    "workflow": [
      [
        "Identificar el producto y la presentación",
        "El vendedor recibe el pedido con el código de catálogo, la cantidad y el destino. Si el mensaje dice «tres paquetes» y hay dos presentaciones, el sistema pide aclarar cuál necesita el comprador.",
      ],
      [
        "Verificar el precio y reservar stock",
        "Consulta la lista de precios del cliente y la disponibilidad por almacén. Si el ERP permite reservar unidades, registra la referencia de la reserva. Si solo permite consultas, deja la confirmación a cargo del almacén.",
      ],
      [
        "Seguir el pedido hasta la entrega",
        "Cada despacho queda vinculado al pedido original. Ventas puede revisar las cantidades enviadas y entregadas por producto, y asignar una fecha de seguimiento al saldo pendiente.",
      ]
    ],
    "inputs": [
      "Catálogo con códigos y unidades de venta.",
      "Sistema fuente de stock, reservas y precios.",
      "Zonas de entrega y responsables de despacho.",
      "Reglas para cambios, anulaciones y revisión de pagos."
    ],
    "exceptions": "Una captura de transferencia no confirma un abono. El flujo puede registrar el comprobante como pendiente, pero el estado pagado debe venir de una fuente autorizada o de conciliación humana. Tampoco se debe descontar stock dos veces por un reintento.",
    "metrics": [
      "Pedidos recibidos frente a pedidos registrados.",
      "Correcciones por producto, cantidad o dirección.",
      "Tiempo desde confirmación hasta preparación."
    ],
    "pilot": "Elige un almacén y cinco productos de alta rotación. Prueba con datos ficticios dos pedidos simultáneos de la última caja, una cancelación después de reservar y un cambio de cantidad durante la preparación. Antes de sumar otras sedes, compara las correcciones por cada cien pedidos con las del periodo anterior.",
    "questions": [
      [
        "¿Pueden integrar WhatsApp con el ERP que ya usamos?",
        "Revisamos si tu versión permite consultar productos, reservar existencias y crear pedidos. Si solo admite importar archivos, podemos preparar una lista de pedidos para que tu equipo la valide antes de cargarla."
      ],
      [
        "¿Qué pasa si un vendedor reenvía un pedido?",
        "Usamos la referencia del pedido para comprobar si la orden ya existe. Si un cliente vuelve a comprar los mismos productos, se registra una nueva referencia. Así se distingue una recompra de un reenvío."
      ],
      [
        "¿Cuánto cuesta automatizar los pedidos de una distribuidora?",
        "Para cotizar revisamos los canales de venta, el número de almacenes, las listas de precios y las operaciones disponibles en el ERP. La propuesta distingue la implementación inicial de los gastos recurrentes de mensajería, alojamiento y soporte."
      ],
      [
        "¿Puedo empezar con una hoja de cálculo?",
        "Puede servir para un piloto con volumen y concurrencia controlados. Si varios usuarios modifican existencias, revisamos primero los riesgos de conflicto y la necesidad de un sistema con reservas."
      ],
      [
        "¿Necesito IA para gestionar los pedidos?",
        "No para aplicar reglas de precio o stock. La IA puede ayudar a interpretar consultas; los importes y estados deben validarse contra datos del negocio."
      ]
    ],
    "service": "integraciones-y-apis",
    "article": "automatizar-ventas-whatsapp-peru",
    "regions": [
      "lima",
      "la-libertad",
      "piura"
    ],
    "problemHeading": "¿Cuánto stock puede ofrecer tu equipo de ventas?",
    "flowHeading": "Del pedido por WhatsApp al despacho",
    "exampleHeading": "Una distribuidora de Trujillo entrega un pedido en dos partes",
    "example": "Una ferretería de Piura solicita 40 cajas de tornillos. El vendedor acuerda con el comprador enviar 30 ahora y las 10 restantes cuando llegue la reposición. Al salir el primer camión, el sistema registra 30 cajas en tránsito. Cuando la ferretería confirma la recepción, ventas ve 30 entregadas y 10 pendientes de despacho. La segunda guía se vincula al mismo pedido.",
    "tools": "El sistema de gestión (ERP) controla precios, reservas y salidas. El CRM conserva el acuerdo con el comprador. Con n8n podemos actualizar el estado que ve el vendedor. Si el transportista carece de una conexión automática, el responsable de reparto registra la entrega.",
    "acceptance": [
      "Un pedido repetido conserva una única orden.",
      "Un cambio de cantidad después de preparar genera revisión de almacén.",
      "Una entrega parcial conserva saldo y comunicación aprobada."
    ],
    "cta": "Cotizar la gestión de pedidos",
    "whatsappMessage": "Hola, Mavetio. Quiero cotizar la automatización de pedidos por WhatsApp y la integración con mi almacén. ¿Qué información necesitan?",
    "ctaText": "Cuéntanos cuántos pedidos recibes al día, qué sistema usas para controlar el stock y desde cuántos almacenes despachas. Podemos revisar un pedido ficticio y evaluar la integración de forma remota en todo el Perú."
  },
  {
    "slug": "turismo-y-reservas",
    "name": "Turismo y reservas",
    "title": "Automatización de reservas para agencias de viajes en Perú",
    "description": "Conecta WhatsApp, tu CRM y el sistema de reservas de tu agencia. Revisa cómo gestionar cambios de fecha, validar cupos y evitar avisos desactualizados.",
    "intro": "Si un viajero pide por WhatsApp mover su tour al sábado, ¿quién comprueba los cupos y actualiza el itinerario? En Mavetio diseñamos flujos para que ventas y operaciones trabajen con la misma reserva y sepan qué falta confirmar.",
    "problem": "Localiza la reserva por su código y registra la fecha solicitada por separado. Comprueba las condiciones del cambio, la disponibilidad y cualquier diferencia de tarifa. Pide al viajero que acepte las nuevas condiciones y verifica la confirmación de cada proveedor antes de emitir el itinerario actualizado.",
    "workflow": [
      [
        "Completar la solicitud",
        "Recoge fechas, viajeros, idioma y servicio. Comprueba ambigüedades de fecha y conserva la consulta original para el asesor."
      ],
      [
        "Validar el servicio",
        "Consulta cupos, condiciones y proveedor. Cuando la respuesta depende de una persona, crea una tarea pendiente y evita presentar el servicio como confirmado."
      ],
      [
        "Acompañar la reserva",
        "Tras la aprobación, registra la confirmación y prepara indicaciones desde los datos vigentes. Las reprogramaciones deben actualizar las tareas y detener recordatorios antiguos."
      ]
    ],
    "inputs": [
      "Catálogo y condiciones aprobadas por servicio.",
      "Fuente de disponibilidad y procedimiento de confirmación.",
      "Calendario operativo y datos de contacto del responsable.",
      "Reglas de cambios y contenido revisado por idioma."
    ],
    "exceptions": "Las preguntas que impliquen condiciones especiales o información no documentada deben pasar al asesor. Un agente no debe inventar cupos, prometer una aprobación de terceros ni improvisar condiciones de cancelación.",
    "metrics": [
      "Solicitudes con datos suficientes para cotizar.",
      "Tiempo hasta una cotización validada.",
      "Confirmaciones corregidas y recordatorios cancelados a tiempo."
    ],
    "pilot": "Elige un servicio y un idioma. Prueba solicitudes sin fecha, cambios de número de viajeros, cupos agotados y una reprogramación después de haber preparado las indicaciones.",
    "questions": [
      [
        "¿Puede integrarse con mi sistema de reservas?",
        "Primero revisamos las operaciones disponibles y sus permisos. Si solo permite lectura, el flujo puede consultar y crear una tarea de confirmación sin escribir reservas."
      ],
      [
        "¿Puede responder fuera del horario de la agencia?",
        "Puede recibir solicitudes y responder con información aprobada. Debe dejar claro cuándo una confirmación está pendiente de revisión del equipo."
      ]
    ],
    "service": "agentes-de-inteligencia-artificial",
    "article": "automatizar-reservas-turismo-peru",
    "regions": [
      "cusco",
      "lima"
    ],
    "problemHeading": "Cómo cambiar las fechas de una reserva directa",
    "flowHeading": "Del primer mensaje a la confirmación del tour",
    "exampleHeading": "Ejemplo: cambio de fecha con dos proveedores",
    "example": "Una agencia de Cusco recibe una solicitud para pasar una excursión del viernes al sábado. El guía acepta, pero el transporte sigue pendiente. El asesor ve qué falta y puede responder al viajero con precisión. Si el transportista rechaza el cambio, se abre una tarea para buscar otra opción. Si confirma y el viajero acepta, el equipo actualiza la reserva y sustituye los avisos del viernes.",
    "tools": "La ficha de producto describe condiciones; el sistema de reservas o el proveedor acredita disponibilidad; el CRM conserva la solicitud. n8n coordina pendientes y versiones. Un agente puede orientar desde documentos aprobados, sin sustituir la confirmación del operador.",
    "acceptance": [
      "Una fecha ambigua solicita aclaración.",
      "Un cambio cancela recordatorios de la versión anterior.",
      "Una respuesta tardía de proveedor no sobrescribe una revisión posterior."
    ],
    "cta": "Evaluar la automatización de mi agencia",
    "ctaText": "Cuéntanos dónde registras las reservas y cómo coordinas un cambio de fecha. Con un ejemplo sin datos del viajero podemos revisar qué sistemas conectar y qué pasos requieren la aprobación de tu equipo."
  },
  {
    "slug": "servicios-profesionales",
    "name": "Servicios profesionales y B2B",
    "title": "Automatización para servicios profesionales en Perú",
    "description": "Automatiza cotizaciones y seguimiento comercial en tu consultora o estudio contable. Mavetio conecta WhatsApp, agenda y CRM con revisión de tu equipo.",
    "intro": "¿Quién retoma una cotización cuando el cliente responde por WhatsApp y el asesor está en una reunión? En Mavetio conectamos las consultas de tu estudio o consultora con tu CRM y tu agenda para que cada propuesta tenga un responsable y una fecha de seguimiento.",
    "problem": "Revisa las últimas diez consultas. Si varias quedaron sin cotizar por falta de datos, empieza por la recepción. Si las propuestas salieron a tiempo y nadie retomó la conversación, empieza por una alerta al asesor. Antes de enviarla, el sistema debe comprobar si el cliente ya respondió o agendó una reunión.",
    "workflow": [
      [
        "Calificar la consulta",
        "Registra necesidad, plazo y datos mínimos de contacto. Clasifica por especialidad y solicita los datos faltantes sin descartar automáticamente una consulta poco clara."
      ],
      [
        "Preparar una propuesta",
        "Genera un borrador desde una plantilla aprobada con alcance, exclusiones y condiciones. Asigna revisión de precios y plazos antes de enviar."
      ],
      [
        "Coordinar el trabajo",
        "Cuando la propuesta se acepta, crea tareas y responsables. Conserva la versión aceptada y registra cambios de alcance como aprobaciones separadas."
      ]
    ],
    "inputs": [
      "Servicios y criterios para evaluar solicitudes.",
      "Plantillas de propuesta con versiones identificadas.",
      "Agenda y responsables por especialidad.",
      "Estados del CRM y reglas de seguimiento comercial."
    ],
    "exceptions": "Los documentos de un cliente no deben mezclarse con los de otro. Limita el acceso por proyecto y evita que un asistente consulte todas las carpetas sin comprobar identidad y permisos. Los cambios comerciales necesitan aprobación.",
    "metrics": [
      "Tiempo hasta asignar un especialista.",
      "Propuestas que requieren corrección de alcance.",
      "Oportunidades abiertas sin próxima acción."
    ],
    "pilot": "Elige un servicio frecuente y prueba el flujo con datos ficticios. Haz que un cliente reserve una reunión justo antes del recordatorio y que otro acepte una cotización anterior. En el primer caso, el aviso debe cancelarse. En el segundo, el asesor debe revisar la versión antes de iniciar el trabajo.",
    "questions": [
      [
        "¿Podemos empezar si llevamos las cotizaciones en Excel?",
        "Sí. Podemos partir de una hoja con un código por propuesta, responsable, estado y próxima acción. Revisamos dónde se guarda y quién puede editarla para definir si conviene conectarla directamente o importar los registros."
      ],
      [
        "¿Qué necesitan para cotizar la automatización?",
        "Indícanos cuántas consultas reciben al mes, por qué canales llegan y quién aprueba los presupuestos. Una plantilla vacía y un ejemplo ficticio de seguimiento ayudan a estimar las integraciones y las pruebas necesarias."
      ],
      [
        "¿La IA puede calcular el precio del servicio?",
        "Puede organizar la información para cotizar, pero el precio debe derivarse de reglas y tarifas aprobadas. Los trabajos fuera de catálogo pasan a evaluación."
      ],
      [
        "¿Se integra con nuestro CRM actual?",
        "Depende de las funciones y permisos de su API. Revisamos creación de oportunidades, campos personalizados y asignación antes de definir el alcance."
      ]
    ],
    "service": "automatizacion-con-n8n",
    "article": "automatizar-cotizaciones-seguimiento-peru",
    "regions": [
      "arequipa",
      "lima"
    ],
    "problemHeading": "¿Qué conviene automatizar primero en tu estudio o consultora?",
    "flowHeading": "De la consulta por WhatsApp a la propuesta aprobada",
    "exampleHeading": "Cómo cotizar un servicio contable mensual",
    "example": "Una pyme de Lima pide una cotización por WhatsApp. El estudio solicita el volumen mensual de comprobantes y el número de trabajadores. Con esos datos, el sistema prepara un borrador en soles para que el contador revise los honorarios. Si la empresa también pide regularizar meses anteriores, esa tarea se cotiza por separado. Al aceptar la propuesta mensual, el cliente recibe una invitación para coordinar el inicio del servicio.",
    "tools": "El CRM guarda el estado de la propuesta y el asesor asignado. Con n8n podemos consultar la agenda antes de programar un aviso y detener el seguimiento cuando se registra una aceptación. El contador decide qué servicios incluye cada tarifa y autoriza el envío.",
    "acceptance": [
      "Un adjunto sin referencia no se asigna al proyecto equivocado.",
      "Un cambio de alcance vuelve a revisión antes de generar compromisos.",
      "El equipo recibe la versión aceptada y sus exclusiones."
    ],
    "cta": "Cotizar la automatización de mi proceso comercial",
    "whatsappMessage": "Hola, Mavetio. Quiero cotizar la automatización de consultas y propuestas para mi empresa de servicios profesionales.",
    "ctaText": "Cuéntanos qué servicio ofreces, dónde registras las consultas y en qué paso se detienen las propuestas. Podemos revisar el proceso de forma remota desde cualquier región del Perú."
  },
  {
    "slug": "academias-y-formacion",
    "name": "Academias y formación",
    "title": "Convocatorias e inscripciones conectadas para academias",
    "description": "Relaciona programas, grupos e interesados en tu academia de Perú. Automatiza orientación y pendientes sin anticipar matrículas ni confirmaciones de pago.",
    "intro": "El interés de una persona puede cambiar de programa o grupo antes de inscribirse. Diseñamos un registro que conserve esa decisión y detenga seguimientos antiguos cuando se modifica la solicitud.",
    "problem": "Un interesado puede consultar varios programas, cambiar de horario o esperar una nueva convocatoria. Si solo se conserva su teléfono en una hoja, es difícil saber qué se le ofreció y qué sigue pendiente. La automatización debe relacionar contacto, programa, grupo y estado administrativo.",
    "workflow": [
      [
        "Orientar con información vigente",
        "Consulta la ficha del programa y de su convocatoria. Distingue modalidad, sede, fechas y horarios; los cambios deben actualizar la fuente antes de que el asistente vuelva a responder."
      ],
      [
        "Registrar y dar seguimiento",
        "Crea una solicitud por programa de interés y evita duplicados del mismo evento. Asigna asesor, conserva preferencias de horario y detén seguimientos cuando la persona decline continuar."
      ],
      [
        "Validar la inscripción",
        "Consulta cupos y registra preinscripción, documentación y pago como estados separados. La matrícula solo se confirma cuando el centro valida los requisitos y la operación."
      ]
    ],
    "inputs": [
      "Catálogo de programas y convocatorias con responsables de actualización.",
      "Grupos, horarios, modalidad y cupos autorizados.",
      "Estados administrativos y reglas de confirmación.",
      "Procedimiento para verificar pagos y tratar cambios de grupo."
    ],
    "exceptions": "El agente no decide admisiones ni evaluaciones académicas. Si se requieren datos de menores o documentos personales, define primero un proceso adecuado de recepción y acceso con el responsable del centro; no se necesitan para responder preguntas generales sobre horarios.",
    "metrics": [
      "Consultas con programa y convocatoria identificados.",
      "Tiempo hasta una orientación válida o atención del asesor.",
      "Preinscripciones pendientes y confirmaciones corregidas."
    ],
    "pilot": "Selecciona un programa con una convocatoria abierta. Prueba cupos agotados, horarios modificados, reenvíos y cambios de grupo. Verifica que las comunicaciones antiguas se detengan cuando se actualice la solicitud.",
    "questions": [
      [
        "¿Puede atender consultas sobre distintos programas?",
        "Sí, si cada programa tiene información separada y vigente. Si la pregunta no permite identificar el curso, el asistente debe pedir aclaración antes de responder."
      ],
      [
        "¿Necesito reemplazar mi sistema académico?",
        "No necesariamente. Revisamos los accesos del sistema actual y podemos comenzar con el registro comercial y tareas de validación, sin escribir matrículas automáticamente."
      ]
    ],
    "service": "agentes-de-inteligencia-artificial",
    "article": "automatizar-inscripciones-academias-peru",
    "regions": [
      "junin",
      "lima"
    ],
    "problemHeading": "El catálogo cambia y atención conserva el dato anterior",
    "flowHeading": "De pregunta sobre un programa a validación administrativa",
    "exampleHeading": "Ejemplo: cambio de grupo después de preinscribirse",
    "example": "Una persona elige otro horario cuando ya se prepararon indicaciones. El flujo verifica el grupo solicitado, conserva la solicitud anterior y pide validación del traslado. Solo después actualiza estado, tareas y comunicaciones, sin contabilizar dos matrículas.",
    "tools": "El catálogo mantiene fichas por convocatoria; el CRM registra preferencias; el sistema académico confirma estados administrativos. n8n coordina eventos y un agente consulta contenido vigente. Si no hay acceso de escritura al sistema, la validación queda como tarea humana.",
    "acceptance": [
      "Una convocatoria cerrada deja de ofrecerse.",
      "El último cupo solicitado por dos personas requiere una reserva consistente.",
      "Reenviar un comprobante no confirma pago ni crea otra inscripción."
    ],
    "cta": "Revisar el recorrido de una inscripción",
    "ctaText": "Indica qué sistema controla grupos y cupos y quién valida los requisitos antes de confirmar."
  },
  {
    "slug": "clinicas-y-odontologia",
    "name": "Clínicas y centros dentales",
    "title": "Automatización de agenda clínica y citas en Perú",
    "description": "Conecta la agenda de tu clínica o consultorio dental con WhatsApp. Cotiza con Mavetio la automatización de confirmaciones, cambios de cita y recordatorios.",
    "intro": "¿Recepción revisa cada chat para saber quién confirmó su cita? En Mavetio conectamos WhatsApp con la agenda de clínicas y consultorios dentales en Perú para que tu equipo vea qué horarios están confirmados y qué solicitudes necesitan una llamada.",
    "problem": "Un paciente responde «el viernes por la tarde» cuando hay dos horarios disponibles. Si el sistema interpreta esa respuesta como una confirmación, recepción podría reservar el turno equivocado. El flujo debe pedir la hora exacta y volver a comprobar el cupo antes de guardar la cita.",
    "workflow": [
      [
        "Consultar horarios por sede",
        "Recoge la sede y la franja horaria preferidas. Si la agenda permite consultar disponibilidad, ofrece horarios libres. Si requiere revisión manual, asigna la solicitud a recepción.",
      ],
      [
        "Confirmar la reserva",
        "Cuando el paciente elige una hora, verifica que siga libre. Envía la fecha, hora y sede solo cuando la agenda o el responsable de recepción confirme el registro.",
      ],
      [
        "Actualizar los recordatorios",
        "Antes de cada aviso, comprueba el horario vigente y la autorización de contacto. Si la cita se canceló o cambió de fecha, descarta el recordatorio anterior.",
      ]
    ],
    "inputs": [
      "Agenda y reglas para confirmar o reprogramar.",
      "Datos mínimos que recepción puede solicitar.",
      "Permisos para recordatorios y seguimiento.",
      "Responsables clínicos y administrativos."
    ],
    "exceptions": "No recopiles diagnósticos en formularios comerciales abiertos. Las decisiones clínicas corresponden al profesional y el seguimiento requiere autorización.",
    "metrics": [
      "Tiempo hasta respuesta útil de recepción.",
      "Solicitudes pendientes de confirmación al cierre del día.",
      "Inasistencias sobre el total de citas programadas, excluidas las canceladas.",
      "Recordatorios enviados con una fecha u hora desactualizada."
    ],
    "pilot": "Empieza con una sede y una agenda. Usa citas ficticias para probar una cancelación, dos solicitudes para la misma hora y una reprogramación minutos antes del aviso. Después compara turnos de recepción con horarios y volúmenes similares para medir cuánto trabajo manual queda.",
    "questions": [
      [
        "¿Puedo mantener el software de agenda que usa mi clínica?",
        "Revisamos si permite consultar horarios, registrar citas y recibir cambios. Si solo permite leer la disponibilidad, podemos preparar la solicitud y dejar la reserva final a cargo de recepción."
      ],
      [
        "¿Cuánto cuesta automatizar las citas por WhatsApp?",
        "Para cotizar revisamos el número de sedes y agendas, el volumen mensual de citas y las opciones de integración del software. Separamos la configuración inicial de los gastos recurrentes de mensajería y soporte."
      ],
      [
        "¿Puede el asistente recomendar tratamientos?",
        "El alcance propuesto es administrativo. Las recomendaciones, urgencias y cambios de tratamiento se derivan al profesional según el procedimiento del centro."
      ],
      [
        "¿Qué ocurre si dos pacientes solicitan el mismo turno?",
        "La agenda debe aceptar una sola reserva. Si el turno ya se ocupó, se ofrecen alternativas. Si la conexión falla y no se puede verificar el resultado, recepción revisa el registro antes de repetir la operación."
      ],
      [
        "¿Se puede reactivar a todos los pacientes?",
        "Revisa finalidad y autorización. Respeta bajas y evita incluir detalles clínicos en mensajes de seguimiento."
      ]
    ],
    "service": "whatsapp-api-oficial",
    "article": "pruebas-aceptacion-automatizacion-peru",
    "regions": [
      "lima"
    ],
    "problemHeading": "Cómo evitar confusiones al agendar citas por WhatsApp",
    "flowHeading": "De la primera consulta al recordatorio de cita",
    "exampleHeading": "Cambio de cita en un consultorio dental de Lima",
    "example": "Una persona con cita el martes en Miraflores pide cambiarla al jueves en Surco. Recepción comprueba que el odontólogo atienda ese día en la segunda sede. Una vez registrado el cambio, el sistema cancela el aviso del martes y prepara el del jueves con la dirección de Surco. Si falta confirmar el nuevo horario, recepción conserva la solicitud pendiente y revisa la cita original.",
    "tools": "La agenda conserva el horario y la sede de cada cita. WhatsApp recibe las respuestas del paciente y n8n coordina los avisos. Recepción resuelve mensajes ambiguos y revisa los cambios que el sistema no puede confirmar.",
    "acceptance": [
      "Dos solicitudes para la misma hora generan una sola reserva confirmada.",
      "Una cita reprogramada deja de generar avisos del turno anterior.",
      "El seguimiento se detiene al retirarse la autorización."
    ],
    "cta": "Cotizar la automatización de citas",
    "whatsappMessage": "Hola, Mavetio. Quiero cotizar la integración de WhatsApp con la agenda de mi clínica. ¿Qué datos técnicos necesitan?",
    "ctaText": "Indícanos qué agenda utilizas, cuántas sedes tienes y cuántas citas coordinas al mes. Podemos evaluar la integración de forma remota en todo el Perú. Para esta consulta usa ejemplos ficticios y evita enviar datos de pacientes."
  },
  {
    "slug": "inmobiliarias",
    "name": "Inmobiliarias y corredoras",
    "title": "Automatización para inmobiliarias en Perú con WhatsApp y CRM",
    "description": "Conecta WhatsApp con tu CRM inmobiliario. Asigna consultas de anuncios a tus asesores, coordina visitas y da seguimiento a cada inmueble. Cotiza con Mavetio.",
    "intro": "¿Un interesado pregunta por dos departamentos y recibe llamadas de dos asesores? En Mavetio conectamos WhatsApp, tu web y el CRM para que tu equipo vea qué inmuebles le interesan, quién lo atiende y cuándo retomar la conversación.",
    "problem": "Un mensaje repetido y una segunda propiedad de interés requieren respuestas distintas. Si el portal reenvía la misma consulta, basta con un registro. Si la persona pregunta por otro departamento, conviene conservar ambos códigos de inmueble en su ficha. Así el asesor puede comparar opciones sin pedirle de nuevo su presupuesto.",
    "workflow": [
      [
        "Identificar el anuncio",
        "Recoge el enlace o código del inmueble y el canal de origen. Si llega un mensaje como «¿sigue disponible?» sin referencia, pide el enlace antes de responder sobre una propiedad.",
      ],
      [
        "Asignar la consulta en el CRM",
        "Busca si hay un asesor a cargo. Para contactos nuevos, aplica las reglas de reparto por distrito o proyecto. Registra si buscan alquilar o comprar y conserva el monto y la moneda del presupuesto.",
      ],
      [
        "Coordinar la visita y el seguimiento",
        "El asesor verifica el estado del inmueble y acuerda un horario. Con la visita confirmada, el flujo programa el aviso autorizado. Después, el asesor registra si se realizó y qué opciones pidió el interesado.",
      ]
    ],
    "inputs": [
      "Catálogo de inmuebles con estado actualizado.",
      "Origen de anuncios y referencias de consultas.",
      "Reglas de asignación y cobertura de asesores.",
      "Agenda y condiciones para confirmar visitas."
    ],
    "exceptions": "La disponibilidad y condiciones del inmueble deben verificarse. El asistente no aprueba financiamiento ni promete disponibilidad sin confirmación.",
    "metrics": [
      "Tiempo hasta primera respuesta útil por canal.",
      "Consultas con inmueble y asesor identificados.",
      "Visitas coordinadas frente a visitas realizadas.",
      "Oportunidades sin próxima acción."
    ],
    "pilot": "Elige un proyecto y un canal de entrada. Con datos ficticios, reenvía una consulta, pregunta por un segundo inmueble y cancela una visita. Comprueba qué ve el corredor en cada paso. Al pasar a consultas reales, compara semanas con un volumen de anuncios similar y revisa qué contactos quedaron sin atender.",
    "questions": [
      [
        "¿Pueden conectar los portales inmobiliarios que ya usamos?",
        "Revisamos cómo entrega las consultas cada portal y qué permite tu cuenta. Si el portal envía avisos por correo, podemos evaluar una muestra sin datos personales para comprobar si incluye el código del inmueble y una referencia de la consulta."
      ],
      [
        "¿Cuánto cuesta automatizar el seguimiento inmobiliario?",
        "Para cotizar revisamos el número de canales, las reglas de reparto entre corredores y las funciones disponibles en tu CRM. Separamos la implementación inicial de los gastos recurrentes de mensajería, herramientas y soporte."
      ],
      [
        "¿La IA puede confirmar que un inmueble está disponible?",
        "Solo puede comunicar el estado que devuelva una fuente autorizada y vigente. Si hay incertidumbre, el asesor debe confirmarlo."
      ],
      [
        "¿Cómo se evita asignar la misma consulta a dos asesores?",
        "Antes de asignar, el flujo busca el contacto y el inmueble en el CRM. Si ya hay un asesor responsable, le avisa. Si otro corredor debe intervenir, la reasignación queda registrada con fecha y motivo."
      ],
      [
        "¿Puede aprobar financiamiento?",
        "No. Puede registrar una preferencia o estado declarado y derivar al profesional correspondiente."
      ]
    ],
    "service": "whatsapp-api-oficial",
    "article": "speed-to-lead-whatsapp-peru",
    "regions": [
      "lima"
    ],
    "problemHeading": "Cómo registrar prospectos sin duplicar el seguimiento",
    "flowHeading": "Del anuncio a la visita inmobiliaria",
    "exampleHeading": "Dos departamentos en Lima y una sola visita",
    "example": "Una persona busca alquilar por hasta S/ 2 500 al mes. Consulta un anuncio de Jesús María por la web y envía por WhatsApp otro de Pueblo Libre. Tras verificar que se trata del mismo contacto, el asesor revisa ambas fichas. El primer departamento ya está reservado. El interesado elige visitar el segundo el sábado y el asesor confirma el horario. Solo esa visita genera un recordatorio.",
    "tools": "El catálogo indica qué inmuebles están disponibles. El CRM conserva las preferencias y el asesor responsable. La agenda registra el horario confirmado. Si el propietario retira el anuncio antes de una visita, el flujo pausa el recordatorio y avisa al corredor para que contacte al interesado.",
    "acceptance": [
      "Reenviar una consulta del mismo anuncio conserva un único responsable.",
      "Una segunda propiedad queda vinculada al contacto sin borrar la primera.",
      "Cancelar una visita o retirar el permiso de contacto detiene los avisos programados."
    ],
    "cta": "Cotizar mi integración inmobiliaria",
    "whatsappMessage": "Hola, Mavetio. Quiero cotizar la integración de WhatsApp y mi CRM para gestionar consultas inmobiliarias y visitas. ¿Qué información necesitan?",
    "ctaText": "Cuéntanos dónde publicas los inmuebles, qué CRM utilizas y cuántos asesores reciben consultas. Podemos revisar un anuncio de ejemplo y definir una primera prueba de forma remota en todo el Perú."
  },
  {
    "slug": "servicios-tecnicos-e-instalaciones",
    "name": "Servicios técnicos e instalaciones",
    "title": "Automatización para empresas de servicio técnico en Perú",
    "description": "Conecta WhatsApp, cotizaciones y órdenes de trabajo con Mavetio. Asigna técnicos por zona y coordina visitas de mantenimiento e instalación en Perú.",
    "intro": "¿Tu coordinador busca en los chats qué presupuesto aprobó el cliente y qué técnico quedó a cargo? En Mavetio conectamos WhatsApp con tu agenda y tu sistema de órdenes de trabajo para que ventas y operaciones consulten la misma información antes de enviar una cuadrilla.",
    "problem": "Un cliente puede aceptar la visita de diagnóstico y decidir después si autoriza la reparación. Registramos por separado qué visita confirmó, qué versión del presupuesto aceptó y qué trabajos quedan pendientes. Así, el técnico sabe qué puede ejecutar al llegar.",
    "workflow": [
      [
        "Recibir la solicitud por WhatsApp",
        "Pide el distrito, el tipo de equipo y el servicio solicitado. Si el cliente envía una foto después, vincúlala a la solicitud abierta para que el técnico reciba los datos juntos.",
      ],
      [
        "Preparar y aprobar la cotización",
        "El especialista decide si necesita una inspección. El sistema reúne materiales y mano de obra en un borrador y registra qué versión revisó el equipo y cuál aceptó el cliente.",
      ],
      [
        "Asignar la orden de trabajo",
        "Filtra técnicos por cobertura, especialidad y horario. Una vez que el coordinador verifica materiales y disponibilidad, el cliente recibe la confirmación y la cuadrilla recibe la orden.",
      ]
    ],
    "inputs": [
      "Tipos de trabajo y datos mínimos de evaluación.",
      "Catálogo de materiales y precios autorizados.",
      "Cobertura, agenda y capacidades de los técnicos.",
      "Reglas de revisión y aprobación del presupuesto."
    ],
    "exceptions": "Las fotos no sustituyen una evaluación técnica. Un profesional valida riesgos, materiales y precio antes de confirmar el trabajo.",
    "metrics": [
      "Solicitudes con información suficiente para evaluar.",
      "Tiempo hasta presupuesto revisado.",
      "Visitas reprogramadas por falta de materiales o personal.",
      "Órdenes abiertas sin responsable o sin fecha de revisión."
    ],
    "pilot": "Elige una zona y un tipo de servicio frecuente. Prueba con datos ficticios una solicitud incompleta, un presupuesto que cambia después de aprobarse y una segunda visita por falta de repuesto. Compara luego el tiempo de cotización y las reprogramaciones con un periodo de carga similar.",
    "questions": [
      [
        "¿Podemos empezar si llevamos las órdenes en Excel?",
        "Sí. Primero revisamos cómo identifican cada orden y quién actualiza la hoja. Si el archivo permite una conexión estable, podemos empezar por avisar de órdenes pendientes. Si varios técnicos necesitan editar a la vez, evaluamos cómo evitar que sobrescriban cambios."
      ],
      [
        "¿Cuánto cuesta automatizar un servicio técnico?",
        "Para cotizar revisamos cuántas órdenes gestionas al mes, cómo distribuyes las visitas y qué herramientas usas. Conectar una agenda y enviar avisos tiene un alcance distinto a desarrollar una aplicación para registrar materiales y conformidades desde el campo."
      ],
      [
        "¿Las fotos bastan para presupuestar?",
        "Depende del trabajo. El especialista determina si hace falta una visita o medición antes de confirmar precio y seguridad."
      ],
      [
        "¿El sistema confirma automáticamente la fecha de instalación?",
        "Solo cuando la fuente de agenda y los recursos están confirmados según las reglas acordadas. Una fecha solicitada no es un compromiso."
      ],
      [
        "¿Qué pasa si cambia el alcance?",
        "Genera una versión nueva del presupuesto, revisa aprobación y actualiza la orden antes de programar."
      ]
    ],
    "service": "automatizacion-con-n8n",
    "article": "cotizaciones-servicios-tecnicos-instalaciones-peru",
    "regions": [
      "lima"
    ],
    "problemHeading": "Cómo distinguir una visita de diagnóstico de una reparación aprobada",
    "flowHeading": "De la consulta por WhatsApp a la orden de trabajo",
    "exampleHeading": "Mantenimiento de aire acondicionado en Lima",
    "example": "Una oficina de San Isidro solicita mantenimiento para tres equipos. Durante la visita, el técnico identifica que uno requiere un repuesto. Registra el mantenimiento realizado y deja la reparación pendiente en la misma orden. El cliente recibe una cotización adicional. Cuando la acepta y almacén confirma el repuesto, el coordinador programa la segunda visita.",
    "tools": "WhatsApp recoge la solicitud y la agenda muestra los turnos disponibles. Con n8n podemos vincular cada visita al código de la orden, avisar a compras si falta un material y recordar al coordinador qué trabajos esperan aprobación.",
    "acceptance": [
      "Reenviar una aprobación genera una sola orden de trabajo.",
      "Una segunda visita conserva el historial de la primera intervención.",
      "Al cambiar la fecha se cancela el recordatorio anterior."
    ],
    "cta": "Cotizar mi automatización",
    "whatsappMessage": "Hola, Mavetio. Quiero automatizar las cotizaciones y órdenes de trabajo de mi empresa de servicio técnico. ¿Qué información necesitan para preparar una propuesta?",
    "ctaText": "Cuéntanos qué equipos atiendes, cuántas visitas coordinas por semana y dónde registras las órdenes. Podemos evaluar el proceso de forma remota en todo el Perú con una orden de ejemplo sin datos de clientes."
  }
] as const;
