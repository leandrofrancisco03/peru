export const sectors = [
  {
    "slug": "comercio-y-distribucion",
    "name": "Comercio y distribuciÃ³n",
    "title": "Pedidos y almacÃ©n conectados para comercio en PerÃº",
    "description": "Coordina venta, reserva y despacho sin confundir stock disponible con confirmado. DiseÃ±o de integraciÃ³n para comercios y distribuidores en PerÃº.",
    "intro": "La prioridad es entregar a almacÃ©n un pedido que pueda preparar: producto reconocido, unidad correcta y compromiso validado. DiseÃ±amos el traspaso desde ventas para que las incidencias vuelvan al responsable adecuado.",
    "problem": "Una conversaciÃ³n atendida no equivale a un pedido registrado. Cuando catÃ¡logo, stock y despacho estÃ¡n separados, el asesor puede ofrecer un producto agotado o duplicar un pedido al reenviar el mensaje. La soluciÃ³n empieza por identificar cuÃ¡l es el sistema autorizado para cada dato.",
    "workflow": [
      [
        "Recibir y clasificar",
        "Registra canal, producto, cantidad y destino. Si el cliente utiliza un nombre distinto al del catÃ¡logo, solicita validaciÃ³n antes de convertirlo en un cÃ³digo de producto."
      ],
      [
        "Consultar y reservar",
        "Lee precio y existencias desde la fuente definida. Reserva solo si el sistema admite esa operaciÃ³n con control de concurrencia; de lo contrario, solicita confirmaciÃ³n al almacÃ©n."
      ],
      [
        "Confirmar y seguir",
        "Crea el pedido con un identificador Ãºnico, registra su aceptaciÃ³n y comunica el estado confirmado. Cancelaciones y devoluciones deben tener una ruta separada."
      ]
    ],
    "inputs": [
      "CatÃ¡logo con cÃ³digos y unidades de venta.",
      "Sistema fuente de stock, reservas y precios.",
      "Zonas de entrega y responsables de despacho.",
      "Reglas para cambios, anulaciones y revisiÃ³n de pagos."
    ],
    "exceptions": "Una captura de transferencia no confirma un abono. El flujo puede registrar el comprobante como pendiente, pero el estado pagado debe venir de una fuente autorizada o de conciliaciÃ³n humana. Tampoco se debe descontar stock dos veces por un reintento.",
    "metrics": [
      "Pedidos recibidos frente a pedidos registrados.",
      "Correcciones por producto, cantidad o direcciÃ³n.",
      "Tiempo desde confirmaciÃ³n hasta preparaciÃ³n."
    ],
    "pilot": "Empieza con un canal, un catÃ¡logo pequeÃ±o y una zona de entrega. Antes de ampliar, prueba pedidos simultÃ¡neos del Ãºltimo producto, cancelaciones y reenvÃ­os del mismo evento.",
    "questions": [
      [
        "Â¿Puedo empezar con una hoja de cÃ¡lculo?",
        "Puede servir para un piloto con volumen y concurrencia controlados. Si varios usuarios modifican existencias, revisamos primero los riesgos de conflicto y la necesidad de un sistema con reservas."
      ],
      [
        "Â¿Necesito IA para gestionar los pedidos?",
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
    "problemHeading": "El pedido cambia mientras almacÃ©n lo prepara",
    "flowHeading": "De solicitud comercial a orden verificable",
    "exampleHeading": "Ejemplo: entrega parcial con saldo pendiente",
    "example": "Un distribuidor recibe un pedido de varias referencias y solo puede despachar parte. El diseÃ±o conserva cantidades solicitadas, aprobadas y entregadas por lÃ­nea. Ventas valida la alternativa con el cliente; operaciones registra el saldo sin abrir una segunda venta ficticia. Una devoluciÃ³n debe enlazarse a la entrega correspondiente.",
    "tools": "El CRM conserva la negociaciÃ³n; catÃ¡logo y almacÃ©n controlan cÃ³digos, unidades y disponibilidad; n8n intercambia eventos y concilia referencias. Si el transportista no ofrece API, un registro manual con responsable puede mantener el estado sin simular rastreo automÃ¡tico.",
    "acceptance": [
      "Un pedido repetido conserva una Ãºnica orden.",
      "Un cambio de cantidad despuÃ©s de preparar genera revisiÃ³n de almacÃ©n.",
      "Una entrega parcial conserva saldo y comunicaciÃ³n aprobada."
    ],
    "cta": "Revisar el traspaso a almacÃ©n",
    "ctaText": "Trae un ejemplo de pedido corregido y explica quÃ© sistema confirma existencia, reserva y despacho."
  },
  {
    "slug": "turismo-y-reservas",
    "name": "Turismo y reservas",
    "title": "Consultas y cambios de reserva para turismo en PerÃº",
    "description": "Conecta asesor, disponibilidad y operaciÃ³n turÃ­stica. Automatiza el seguimiento de opciones y cambios con confirmaciones rastreables por servicio.",
    "intro": "Una reserva debe mantenerse coherente despuÃ©s de cambiar fecha, viajeros o proveedor. Conectamos atenciÃ³n y coordinaciÃ³n para conservar quÃ© estÃ¡ confirmado, quÃ© falta y quÃ© instrucciones siguen vigentes.",
    "problem": "El viajero puede consultar distintas fechas o servicios antes de decidir. Si cada mensaje se trata como una reserva nueva, se duplican tareas y se pierde el contexto. Conviene separar persona, solicitud de viaje, cotizaciÃ³n y reserva para conservar los cambios sin confundirlos.",
    "workflow": [
      [
        "Completar la solicitud",
        "Recoge fechas, viajeros, idioma y servicio. Comprueba ambigÃ¼edades de fecha y conserva la consulta original para el asesor."
      ],
      [
        "Validar el servicio",
        "Consulta cupos, condiciones y proveedor. Cuando la respuesta depende de una persona, crea una tarea pendiente y evita presentar el servicio como confirmado."
      ],
      [
        "AcompaÃ±ar la reserva",
        "Tras la aprobaciÃ³n, registra la confirmaciÃ³n y prepara indicaciones desde los datos vigentes. Las reprogramaciones deben actualizar las tareas y detener recordatorios antiguos."
      ]
    ],
    "inputs": [
      "CatÃ¡logo y condiciones aprobadas por servicio.",
      "Fuente de disponibilidad y procedimiento de confirmaciÃ³n.",
      "Calendario operativo y datos de contacto del responsable.",
      "Reglas de cambios y contenido revisado por idioma."
    ],
    "exceptions": "Las preguntas que impliquen condiciones especiales o informaciÃ³n no documentada deben pasar al asesor. Un agente no debe inventar cupos, prometer una aprobaciÃ³n de terceros ni improvisar condiciones de cancelaciÃ³n.",
    "metrics": [
      "Solicitudes con datos suficientes para cotizar.",
      "Tiempo hasta una cotizaciÃ³n validada.",
      "Confirmaciones corregidas y recordatorios cancelados a tiempo."
    ],
    "pilot": "Elige un servicio y un idioma. Prueba solicitudes sin fecha, cambios de nÃºmero de viajeros, cupos agotados y una reprogramaciÃ³n despuÃ©s de haber preparado las indicaciones.",
    "questions": [
      [
        "Â¿Puede integrarse con mi sistema de reservas?",
        "Primero revisamos las operaciones disponibles y sus permisos. Si solo permite lectura, el flujo puede consultar y crear una tarea de confirmaciÃ³n sin escribir reservas."
      ],
      [
        "Â¿Puede responder fuera del horario de la agencia?",
        "Puede recibir solicitudes y responder con informaciÃ³n aprobada. Debe dejar claro cuÃ¡ndo una confirmaciÃ³n estÃ¡ pendiente de revisiÃ³n del equipo."
      ]
    ],
    "service": "agentes-de-inteligencia-artificial",
    "article": "automatizar-reservas-turismo-peru",
    "regions": [
      "cusco",
      "lima"
    ],
    "problemHeading": "Una opciÃ³n parcial se comunica como reserva completa",
    "flowHeading": "Confirmaciones que viajan entre asesor y operaciÃ³n",
    "exampleHeading": "Ejemplo: cambio de fecha con dos proveedores",
    "example": "Una agencia coordina dos componentes de un viaje. El primero acepta la nueva fecha y el segundo sigue pendiente. El flujo muestra ambas confirmaciones por separado, conserva la opciÃ³n anterior segÃºn el procedimiento acordado y evita enviar un itinerario definitivo hasta resolver el conjunto.",
    "tools": "La ficha de producto describe condiciones; el sistema de reservas o el proveedor acredita disponibilidad; el CRM conserva la solicitud. n8n coordina pendientes y versiones. Un agente puede orientar desde documentos aprobados, sin sustituir la confirmaciÃ³n del operador.",
    "acceptance": [
      "Una fecha ambigua solicita aclaraciÃ³n.",
      "Un cambio cancela recordatorios de la versiÃ³n anterior.",
      "Una respuesta tardÃ­a de proveedor no sobrescribe una revisiÃ³n posterior."
    ],
    "cta": "Revisar mis confirmaciones de reserva",
    "ctaText": "Elige un servicio turÃ­stico y explica quiÃ©n confirma disponibilidad y cÃ³mo se coordinan modificaciones."
  },
  {
    "slug": "servicios-profesionales",
    "name": "Servicios profesionales y B2B",
    "title": "Propuestas y agenda para servicios profesionales en PerÃº",
    "description": "Organiza solicitudes B2B, revisiÃ³n de alcance y entrega de trabajo con CRM y n8n. Conserva propuestas aprobadas y cambios separados por proyecto.",
    "intro": "El especialista necesita recibir una solicitud que pueda evaluar. Automatizamos preparaciÃ³n, asignaciÃ³n y seguimiento para que alcance, aprobaciÃ³n y entrega no dependan de localizar el Ãºltimo mensaje.",
    "problem": "Una empresa de servicios necesita entender el alcance antes de cotizar. Responder rÃ¡pido con una propuesta equivocada genera retrabajo. Un flujo Ãºtil completa la informaciÃ³n, ordena los adjuntos y distingue las solicitudes estÃ¡ndar de las que requieren evaluaciÃ³n tÃ©cnica.",
    "workflow": [
      [
        "Calificar la consulta",
        "Registra necesidad, plazo y datos mÃ­nimos de contacto. Clasifica por especialidad y solicita los datos faltantes sin descartar automÃ¡ticamente una consulta poco clara."
      ],
      [
        "Preparar una propuesta",
        "Genera un borrador desde una plantilla aprobada con alcance, exclusiones y condiciones. Asigna revisiÃ³n de precios y plazos antes de enviar."
      ],
      [
        "Coordinar el trabajo",
        "Cuando la propuesta se acepta, crea tareas y responsables. Conserva la versiÃ³n aceptada y registra cambios de alcance como aprobaciones separadas."
      ]
    ],
    "inputs": [
      "Servicios y criterios para evaluar solicitudes.",
      "Plantillas de propuesta con versiones identificadas.",
      "Agenda y responsables por especialidad.",
      "Estados del CRM y reglas de seguimiento comercial."
    ],
    "exceptions": "Los documentos de un cliente no deben mezclarse con los de otro. Limita el acceso por proyecto y evita que un asistente consulte todas las carpetas sin comprobar identidad y permisos. Los cambios comerciales necesitan aprobaciÃ³n.",
    "metrics": [
      "Tiempo hasta asignar un especialista.",
      "Propuestas que requieren correcciÃ³n de alcance.",
      "Oportunidades abiertas sin prÃ³xima acciÃ³n."
    ],
    "pilot": "Prueba un tipo de solicitud frecuente. Conecta formulario, registro comercial y borrador de propuesta; conserva la aprobaciÃ³n humana. Incluye solicitudes duplicadas y cambios de requerimientos en las pruebas.",
    "questions": [
      [
        "Â¿La IA puede calcular el precio del servicio?",
        "Puede organizar la informaciÃ³n para cotizar, pero el precio debe derivarse de reglas y tarifas aprobadas. Los trabajos fuera de catÃ¡logo pasan a evaluaciÃ³n."
      ],
      [
        "Â¿Se integra con nuestro CRM actual?",
        "Depende de las funciones y permisos de su API. Revisamos creaciÃ³n de oportunidades, campos personalizados y asignaciÃ³n antes de definir el alcance."
      ]
    ],
    "service": "automatizacion-con-n8n",
    "article": "automatizar-cotizaciones-seguimiento-peru",
    "regions": [
      "arequipa",
      "lima"
    ],
    "problemHeading": "El trabajo empieza con un alcance que nadie cerrÃ³",
    "flowHeading": "Del requerimiento al proyecto con versiÃ³n aceptada",
    "exampleHeading": "Ejemplo: ampliaciÃ³n despuÃ©s de aceptar una propuesta",
    "example": "Un cliente acepta el alcance inicial y luego agrega una visita tÃ©cnica. El flujo registra el cambio como solicitud separada, identifica su efecto en agenda y prepara revisiÃ³n comercial. La versiÃ³n aceptada se conserva; el nuevo trabajo no se incorpora silenciosamente a las tareas originales.",
    "tools": "El CRM mantiene la oportunidad; el repositorio autorizado guarda versiones; calendario y gestor de tareas coordinan la entrega. n8n conecta estados y Python puede transformar formatos. Los permisos por proyecto se verifican antes de recuperar documentos.",
    "acceptance": [
      "Un adjunto sin referencia no se asigna al proyecto equivocado.",
      "Un cambio de alcance vuelve a revisiÃ³n antes de generar compromisos.",
      "El equipo recibe la versiÃ³n aceptada y sus exclusiones."
    ],
    "cta": "Revisar cÃ³mo aprobamos propuestas",
    "ctaText": "Comparte la estructura de una propuesta y el paso donde suelen aparecer cambios o documentos contradictorios."
  },
  {
    "slug": "academias-y-formacion",
    "name": "Academias y formaciÃ³n",
    "title": "Convocatorias e inscripciones conectadas para academias",
    "description": "Relaciona programas, grupos e interesados en tu academia de PerÃº. Automatiza orientaciÃ³n y pendientes sin anticipar matrÃ­culas ni confirmaciones de pago.",
    "intro": "El interÃ©s de una persona puede cambiar de programa o grupo antes de inscribirse. DiseÃ±amos un registro que conserve esa decisiÃ³n y detenga seguimientos antiguos cuando se modifica la solicitud.",
    "problem": "Un interesado puede consultar varios programas, cambiar de horario o esperar una nueva convocatoria. Si solo se conserva su telÃ©fono en una hoja, es difÃ­cil saber quÃ© se le ofreciÃ³ y quÃ© sigue pendiente. La automatizaciÃ³n debe relacionar contacto, programa, grupo y estado administrativo.",
    "workflow": [
      [
        "Orientar con informaciÃ³n vigente",
        "Consulta la ficha del programa y de su convocatoria. Distingue modalidad, sede, fechas y horarios; los cambios deben actualizar la fuente antes de que el asistente vuelva a responder."
      ],
      [
        "Registrar y dar seguimiento",
        "Crea una solicitud por programa de interÃ©s y evita duplicados del mismo evento. Asigna asesor, conserva preferencias de horario y detÃ©n seguimientos cuando la persona decline continuar."
      ],
      [
        "Validar la inscripciÃ³n",
        "Consulta cupos y registra preinscripciÃ³n, documentaciÃ³n y pago como estados separados. La matrÃ­cula solo se confirma cuando el centro valida los requisitos y la operaciÃ³n."
      ]
    ],
    "inputs": [
      "CatÃ¡logo de programas y convocatorias con responsables de actualizaciÃ³n.",
      "Grupos, horarios, modalidad y cupos autorizados.",
      "Estados administrativos y reglas de confirmaciÃ³n.",
      "Procedimiento para verificar pagos y tratar cambios de grupo."
    ],
    "exceptions": "El agente no decide admisiones ni evaluaciones acadÃ©micas. Si se requieren datos de menores o documentos personales, define primero un proceso adecuado de recepciÃ³n y acceso con el responsable del centro; no se necesitan para responder preguntas generales sobre horarios.",
    "metrics": [
      "Consultas con programa y convocatoria identificados.",
      "Tiempo hasta una orientaciÃ³n vÃ¡lida o atenciÃ³n del asesor.",
      "Preinscripciones pendientes y confirmaciones corregidas."
    ],
    "pilot": "Selecciona un programa con una convocatoria abierta. Prueba cupos agotados, horarios modificados, reenvÃ­os y cambios de grupo. Verifica que las comunicaciones antiguas se detengan cuando se actualice la solicitud.",
    "questions": [
      [
        "Â¿Puede atender consultas sobre distintos programas?",
        "SÃ­, si cada programa tiene informaciÃ³n separada y vigente. Si la pregunta no permite identificar el curso, el asistente debe pedir aclaraciÃ³n antes de responder."
      ],
      [
        "Â¿Necesito reemplazar mi sistema acadÃ©mico?",
        "No necesariamente. Revisamos los accesos del sistema actual y podemos comenzar con el registro comercial y tareas de validaciÃ³n, sin escribir matrÃ­culas automÃ¡ticamente."
      ]
    ],
    "service": "agentes-de-inteligencia-artificial",
    "article": "automatizar-inscripciones-academias-peru",
    "regions": [
      "junin",
      "lima"
    ],
    "problemHeading": "El catÃ¡logo cambia y atenciÃ³n conserva el dato anterior",
    "flowHeading": "De pregunta sobre un programa a validaciÃ³n administrativa",
    "exampleHeading": "Ejemplo: cambio de grupo despuÃ©s de preinscribirse",
    "example": "Una persona elige otro horario cuando ya se prepararon indicaciones. El flujo verifica el grupo solicitado, conserva la solicitud anterior y pide validaciÃ³n del traslado. Solo despuÃ©s actualiza estado, tareas y comunicaciones, sin contabilizar dos matrÃ­culas.",
    "tools": "El catÃ¡logo mantiene fichas por convocatoria; el CRM registra preferencias; el sistema acadÃ©mico confirma estados administrativos. n8n coordina eventos y un agente consulta contenido vigente. Si no hay acceso de escritura al sistema, la validaciÃ³n queda como tarea humana.",
    "acceptance": [
      "Una convocatoria cerrada deja de ofrecerse.",
      "El Ãºltimo cupo solicitado por dos personas requiere una reserva consistente.",
      "Reenviar un comprobante no confirma pago ni crea otra inscripciÃ³n."
    ],
    "cta": "Revisar el recorrido de una inscripciÃ³n",
    "ctaText": "Indica quÃ© sistema controla grupos y cupos y quiÃ©n valida los requisitos antes de confirmar."
  },
  {
    "slug": "clinicas-y-odontologia",
    "name": "Clínicas y centros dentales",
    "title": "Agenda y seguimiento para clínicas y centros dentales en Perú",
    "description": "Una agenda confirmada sin perder el contexto del paciente. Captación, vista de pendientes y seguimiento con Mavetio IA Partner en Perú.",
    "intro": "Conecta captación, agenda y seguimiento para clínicas y centros dentales. Cada solicitud conserva responsable, estado y próxima acción.",
    "problem": "Una consulta por WhatsApp puede perderse entre horarios, presupuestos y confirmaciones. El objetivo es que recepción sepa qué cita espera respuesta y qué presupuesto puede seguir, sin mezclar atención comercial con decisiones clínicas.",
    "workflow": [
      [
        "Recepción de consulta y disponibilidad",
        "Registra origen, referencia y los datos mínimos para atender."
      ],
      [
        "Confirmación de cita y revisión del equipo",
        "El equipo revisa la información y confirma las condiciones aplicables."
      ],
      [
        "Seguimiento de presupuesto autorizado",
        "Conserva el acuerdo, responsable y siguiente contacto."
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
      "Citas confirmadas y reprogramadas sobre citas elegibles.",
      "Inasistencias registradas, sin atribuir reducción por defecto.",
      "Presupuestos con seguimiento autorizado completado."
    ],
    "pilot": "Define una línea de base antes de comenzar. En los primeros 30 días acordados, revisa estos indicadores con volumen y horarios comparables; incluye correcciones y supervisión antes de ampliar.",
    "questions": [
      [
        "¿Puede el asistente recomendar tratamientos?",
        "El alcance propuesto es administrativo. Las recomendaciones, urgencias y cambios de tratamiento se derivan al profesional según el procedimiento del centro."
      ],
      [
        "¿Cómo se confirma una cita?",
        "La confirmación debe venir de la agenda autorizada. Una conversación o una preferencia horaria no bloquea un espacio por sí sola."
      ],
      [
        "¿Se puede reactivar a todos los pacientes?",
        "Revisa finalidad y autorización. Respeta bajas y evita incluir detalles clínicos en mensajes de seguimiento."
      ]
    ],
    "service": "automatizacion-con-n8n",
    "article": "reactivar-clientes-inactivos-sin-spam-peru",
    "regions": [
      "lima"
    ],
    "problemHeading": "La consulta atendida necesita continuidad",
    "flowHeading": "Entrada, revisión y siguiente acción",
    "exampleHeading": "Flujo de referencia",
    "example": "Una persona solicita una cita. Recepción valida disponibilidad y datos mínimos, confirma la reserva y registra si requiere recordatorio autorizado. Un presupuesto pendiente vuelve al responsable clínico si cambia el tratamiento; el asistente no modifica indicaciones.",
    "tools": "Captación por WhatsApp y web, vista de trabajo con responsables y contador de indicadores. El sistema fuente conserva las decisiones confirmadas.",
    "acceptance": [
      "Cada solicitud tiene responsable.",
      "Un caso incompleto solicita revisión.",
      "El seguimiento se detiene al retirarse la autorización."
    ],
    "cta": "Evaluar el recorrido de clínicas y centros dentales",
    "ctaText": "Revisemos un ejemplo anonimizado y las decisiones de tu equipo."
  },
  {
    "slug": "inmobiliarias",
    "name": "Inmobiliarias y corredoras",
    "title": "Seguimiento de leads y visitas para inmobiliarias en Perú",
    "description": "Cada consulta de inmueble con asesor y siguiente visita. Captación, vista de pendientes y seguimiento con Mavetio IA Partner en Perú.",
    "intro": "Conecta captación, agenda y seguimiento para inmobiliarias y corredoras. Cada solicitud conserva responsable, estado y próxima acción.",
    "problem": "Una consulta de anuncio llega sin referencia de inmueble o queda repartida entre dos asesores. El cliente repite presupuesto y distrito mientras nadie confirma disponibilidad. La integración debe relacionar origen, inmueble y responsable.",
    "workflow": [
      [
        "Consulta de anuncio y propiedad de interés",
        "Registra origen, referencia y los datos mínimos para atender."
      ],
      [
        "Presupuesto, distrito y requisitos de búsqueda",
        "El equipo revisa la información y confirma las condiciones aplicables."
      ],
      [
        "Visita coordinada con el asesor responsable",
        "Conserva el acuerdo, responsable y siguiente contacto."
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
    "pilot": "Define una línea de base antes de comenzar. En los primeros 30 días acordados, revisa estos indicadores con volumen y horarios comparables; incluye correcciones y supervisión antes de ampliar.",
    "questions": [
      [
        "¿La IA puede confirmar que un inmueble está disponible?",
        "Solo puede comunicar el estado que devuelva una fuente autorizada y vigente. Si hay incertidumbre, el asesor debe confirmarlo."
      ],
      [
        "¿Cómo se evita asignar la misma consulta a dos asesores?",
        "Relaciona contacto y oportunidad, conserva origen y aplica una regla explícita de propietario; las reasignaciones deben dejar historial."
      ],
      [
        "¿Puede aprobar financiamiento?",
        "No. Puede registrar una preferencia o estado declarado y derivar al profesional correspondiente."
      ]
    ],
    "service": "automatizacion-con-n8n",
    "article": "speed-to-lead-whatsapp-peru",
    "regions": [
      "lima"
    ],
    "problemHeading": "La consulta atendida necesita continuidad",
    "flowHeading": "Entrada, revisión y siguiente acción",
    "exampleHeading": "Flujo de referencia",
    "example": "Un interesado pregunta por un anuncio. El sistema relaciona la propiedad y solicita preferencias de distrito, presupuesto y modalidad de búsqueda si faltan. El asesor confirma disponibilidad y agenda una visita. El estado de financiamiento se registra como dato declarado, sin simular una evaluación crediticia.",
    "tools": "Captación por WhatsApp y web, vista de trabajo con responsables y contador de indicadores. El sistema fuente conserva las decisiones confirmadas.",
    "acceptance": [
      "Cada solicitud tiene responsable.",
      "Un caso incompleto solicita revisión.",
      "El seguimiento se detiene al retirarse la autorización."
    ],
    "cta": "Evaluar el recorrido de inmobiliarias y corredoras",
    "ctaText": "Revisemos un ejemplo anonimizado y las decisiones de tu equipo."
  },
  {
    "slug": "servicios-tecnicos-e-instalaciones",
    "name": "Servicios técnicos e instalaciones",
    "title": "Cotizaciones y visitas para servicios técnicos e instalaciones en Perú",
    "description": "De las fotos del problema a una visita bien preparada. Captación, vista de pendientes y seguimiento con Mavetio IA Partner en Perú.",
    "intro": "Conecta captación, agenda y seguimiento para servicios técnicos e instalaciones. Cada solicitud conserva responsable, estado y próxima acción.",
    "problem": "El técnico recibe fotos incompletas, ventas promete un precio y la agenda no refleja los recursos disponibles. El recorrido debe separar consulta, evaluación, presupuesto aprobado y orden lista para ejecutar.",
    "workflow": [
      [
        "Solicitud con ubicación y fotografías pertinentes",
        "Registra origen, referencia y los datos mínimos para atender."
      ],
      [
        "Revisión técnica y alcance de visita",
        "El equipo revisa la información y confirma las condiciones aplicables."
      ],
      [
        "Presupuesto aprobado y orden asignada",
        "Conserva el acuerdo, responsable y siguiente contacto."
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
      "Presupuestos corregidos después del envío.",
      "Visitas confirmadas con técnico y recursos."
    ],
    "pilot": "Define una línea de base antes de comenzar. En los primeros 30 días acordados, revisa estos indicadores con volumen y horarios comparables; incluye correcciones y supervisión antes de ampliar.",
    "questions": [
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
    "problemHeading": "La consulta atendida necesita continuidad",
    "flowHeading": "Entrada, revisión y siguiente acción",
    "exampleHeading": "Flujo de referencia",
    "example": "Llega una solicitud con fotografías y zona. El equipo detecta que falta una medida y pide aclaración. El especialista define si corresponde visita y valida el presupuesto; al aceptarse, operaciones confirma técnico, materiales y horario antes de comunicar la fecha.",
    "tools": "Captación por WhatsApp y web, vista de trabajo con responsables y contador de indicadores. El sistema fuente conserva las decisiones confirmadas.",
    "acceptance": [
      "Cada solicitud tiene responsable.",
      "Un caso incompleto solicita revisión.",
      "El seguimiento se detiene al retirarse la autorización."
    ],
    "cta": "Evaluar el recorrido de servicios técnicos e instalaciones",
    "ctaText": "Revisemos un ejemplo anonimizado y las decisiones de tu equipo."
  }
] as const;
