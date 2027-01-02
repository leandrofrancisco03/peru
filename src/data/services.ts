export const services = [
  {
    "slug": "automatizacion-con-n8n",
    "summary": "Conecta formularios, CRM y reportes con n8n. Reduce la copia manual de datos y deja visibles las tareas que requieren revisión.",
    "number": "01",
    "label": "Automatización de procesos",
    "title": "Automatización de procesos con n8n para empresas en Perú",
    "description": "Conecta formularios, Google Sheets y tu CRM con n8n. Mavetio automatiza cotizaciones, reportes y compras. Cotiza tu primer flujo para tu empresa en Perú.",
    "intro": "¿Tu equipo copia cada pedido del correo a una hoja de cálculo y después al sistema de ventas? En Mavetio diseñamos flujos con n8n para registrar la solicitud una sola vez, comprobar los datos y avisar a quien debe aprobarla.",
    "cases": [
      [
        "Asignar consultas de ventas",
        "Cuando entra un formulario, n8n busca al cliente en el CRM y asigna la consulta al vendedor de su zona. Si el formulario se reenvía por error, el equipo conserva una sola oportunidad.",
      ],
      [
        "Consolidar ventas por sede",
        "Al cierre del día, el flujo reúne los reportes de cada sede y separa los importes en soles y dólares. Si falta un archivo, avisa al responsable y marca el total como parcial.",
      ],
      [
        "Gestionar aprobaciones de compra",
        "El monto y el área determinan quién revisa la solicitud. Si cambia el precio después de la aprobación, el flujo vuelve a pedir autorización antes de emitir la orden.",
      ]
    ],
    "deliverables": [
      "Diagrama con entradas, salidas y condiciones de aceptación.",
      "Flujos y transformaciones incluidos en el alcance, con credenciales separadas del contenido.",
      "Registro de estados, reintentos limitados y procedimiento ante resultados inciertos.",
      "Pruebas de operación normal y fallos, más instrucciones para el responsable."
    ],
    "requirements": "Prepara una muestra anonimizada, las herramientas de origen y destino, el volumen habitual y una excepción frecuente. Revisaremos operaciones disponibles en las APIs y quién mantendrá cada fuente.",
    "cost": "Separamos el costo inicial de diseño, conexiones y pruebas de los gastos recurrentes de alojamiento, herramientas y soporte. Para comparar propuestas, verifica si incluyen alertas, recuperación de tareas pendientes y capacitación para quien operará el flujo.",
    "faq": [
      [
        "¿Puedo empezar con Google Sheets y pasar a un CRM después?",
        "Sí. Podemos asignar un código estable a cada solicitud y registrar su estado, responsable y fecha en la hoja. Al incorporar el CRM, ese código permite comprobar qué solicitudes ya se importaron y cuáles siguen pendientes."
      ],
      [
        "¿Qué pasa si mi sistema de gestión no tiene API?",
        "Revisamos si admite exportaciones e importaciones programadas. Por ejemplo, n8n puede preparar un archivo para que administración lo revise e importe. Si el sistema no devuelve una confirmación, dejamos esa verificación a cargo del responsable."
      ],
      [
        "¿Qué aporta Python junto a n8n?",
        "Permite resolver transformaciones específicas cuando los pasos disponibles no bastan. Se incluye solo si simplifica el proceso y queda documentado para su mantenimiento."
      ],
      [
        "¿Qué pasa con las solicitudes mientras falla una API?",
        "El diseño debe conservar su estado y definir una recuperación. Según los accesos del destino, se consulta la referencia antes de repetir una escritura o se solicita revisión humana."
      ]
    ],
    "posts": [
      "automatizar-leads-n8n-crm",
      "automatizar-reportes-ventas-peru",
      "automatizar-cotizaciones-seguimiento-peru",
      "orquestacion-n8n-vs-zapier",
      "cuanto-cuesta-automatizar-procesos-peru"
    ],
    "source": "https://docs.n8n.io/",
    "sourceName": "Documentación oficial de n8n",
    "caseHeading": "¿Qué procesos puedes automatizar con n8n?",
    "deliveryHeading": "Qué recibe tu equipo al implementar n8n",
    "cta": "Cotizar mi flujo con n8n",
    "ctaTitle": "¿Cuánto costaría automatizar tu proceso?",
    "ctaText": "Cuéntanos qué tarea repites, cuántas veces al mes y qué herramientas usas. Por ejemplo, «recibimos 40 solicitudes semanales por correo y preparamos cotizaciones en Google Sheets». Con esos datos podemos definir una primera prueba. Atendemos de forma remota en todo el Perú.",
    "fit": "Empieza por una tarea frecuente con reglas claras y un resultado fácil de comprobar. Si cada venta requiere negociar condiciones, puedes automatizar la preparación de la propuesta y dejar el precio final en manos del vendedor.",
    "example": "Una distribuidora de Arequipa recibe por correo una solicitud de 12 cajas. El catálogo expresa el precio por unidad. n8n busca el código del producto y comprueba cuántas unidades contiene cada caja. Si falta esa equivalencia, pide una revisión. Si está disponible, calcula la cantidad, prepara el borrador en soles y lo envía al vendedor para su aprobación.",
    "architecture": "n8n conecta las aplicaciones y ejecuta los pasos que definimos contigo. Por ejemplo, puede leer una fila de Google Sheets, consultar el catálogo y guardar la propuesta en el CRM. Si la conexión se interrumpe, el flujo comprueba el código de la propuesta antes de volver a crearla."
  },
  {
    "slug": "agentes-de-inteligencia-artificial",
    "summary": "Atiende consultas con información aprobada, clasifica solicitudes y entrega al asesor lo que necesita para continuar.",
    "number": "02",
    "label": "Agentes de IA",
    "title": "Agentes de inteligencia artificial para empresas en Perú",
    "description": "Cotiza un asesor de IA para WhatsApp o tu web. Mavetio conecta tu catálogo y CRM para responder consultas, preparar ventas y derivar casos a tu equipo.",
    "intro": "¿Tus vendedores pasan buena parte del día explicando los mismos servicios por WhatsApp? En Mavetio diseñamos agentes de IA que consultan tu catálogo, preguntan por los datos que faltan y dejan la solicitud lista en tu CRM para que el vendedor pueda cotizar.",
    "cases": [
      [
        "Orientar una compra en la web",
        "El cliente describe lo que necesita. El agente compara las opciones del catálogo y explica qué incluye cada una. Si falta un dato decisivo, pide una aclaración antes de recomendar.",
      ],
      [
        "Preparar una cotización por WhatsApp",
        "El asesor de IA reúne cantidades, distrito y fecha solicitada. Busca una oportunidad abierta en el CRM y entrega al vendedor un resumen con las condiciones pendientes de confirmar.",
      ],
      [
        "Consultar pendientes por Telegram",
        "Un vendedor pregunta qué propuestas debe retomar hoy. El sistema comprueba su identidad y muestra solo los registros que tiene permiso para consultar.",
      ]
    ],
    "deliverables": [
      "Catálogo de intenciones permitidas y rutas de derivación.",
      "Fuentes de conocimiento con responsables de actualización.",
      "Herramientas con validación de argumentos, identidad y ámbito de acceso.",
      "Conjunto de conversaciones de evaluación, límites de uso y procedimiento de pausa."
    ],
    "requirements": "Necesitamos respuestas correctas de referencia, documentos que puedan usarse y ejemplos de consultas difíciles. Antes de conectar datos de clientes, se definen identidad, permisos y separación entre usuarios.",
    "cost": "El presupuesto inicial depende de cuántas fuentes hay que preparar, qué canales se conectan y qué acciones debe ejecutar el agente. Para estimar el gasto mensual revisamos el volumen de conversaciones, el consumo del modelo, los costos del canal y el tiempo de supervisión.",
    "faq": [
      [
        "¿Cuál es la diferencia entre un chatbot de menú y un asesor de IA?",
        "Un menú guía al usuario por opciones fijas. Un asesor de IA puede interpretar una petición como «necesito lo mismo que el mes pasado, pero para otra sede». Para recuperar ese pedido debe comprobar la identidad y los permisos del cliente y pedirle que confirme los cambios."
      ],
      [
        "¿Podemos empezar sin tener un CRM?",
        "Sí. Podemos probar la atención con un catálogo vigente y una bandeja que revise tu equipo. El agente prepara el resumen y lo entrega al responsable. Para consultar pedidos o actualizar oportunidades hace falta conectar el sistema que guarda esos datos."
      ],
      [
        "¿Puede aprobar descuentos o comprometer fechas?",
        "Solo podría ejecutar acciones expresamente permitidas y validadas por reglas del negocio. El modelo no tiene autoridad para inventar condiciones o saltarse una aprobación."
      ],
      [
        "¿Cómo sabemos si está respondiendo bien?",
        "Se compara una muestra de conversaciones con respuestas y salidas esperadas. Se revisan exactitud, derivación, acceso y resultado operativo antes de ampliar el uso."
      ]
    ],
    "posts": [
      "agentes-ia-atencion-cliente",
      "automatizar-reservas-turismo-peru",
      "agente-ia-telegram-n8n",
      "whatsapp-api-oficial-coexistencia-peru"
    ],
    "source": "https://docs.n8n.io/advanced-ai/",
    "sourceName": "Documentación de IA en n8n",
    "caseHeading": "¿Qué puede hacer un asesor de IA por tu equipo comercial?",
    "deliveryHeading": "Lo que debe quedar definido antes de activarlo",
    "cta": "Cotizar un agente de IA",
    "ctaTitle": "¿Qué consulta quieres resolver primero?",
    "ctaText": "Envíanos una pregunta frecuente sin datos personales, la respuesta que daría tu mejor asesor y el número aproximado de consultas al día. Con eso podemos proponerte una primera prueba y estimar el costo de implementarla. Atendemos de forma remota en todo el Perú.",
    "fit": "Revisa tus últimas consultas. Si casi todas se resuelven con un horario o un enlace, una respuesta rápida puede bastar. Si el cliente mezcla varias preguntas y el asesor necesita revisar un catálogo o una ficha técnica, elige ese caso para probar un agente con información aprobada por tu empresa.",
    "example": "Una empresa de mantenimiento en Lima recibe este mensaje: «¿Pueden revisar seis equipos en Surco este viernes?». El agente comprueba la cobertura en la ficha de servicio y pregunta por el tipo de equipo. Si la agenda no está disponible, deja la fecha pendiente y asigna la solicitud al coordinador. El cliente sabe qué falta confirmar y el coordinador ya tiene los datos para preparar la visita.",
    "architecture": "Con n8n conectamos el canal de atención con las fuentes que autorices. El agente interpreta la consulta y cada integración verifica los permisos antes de entregar datos. Cuando un asesor toma el caso, la automatización se pausa y el equipo recibe el historial y la siguiente acción."
  },
  {
    "slug": "integraciones-y-apis",
    "summary": "Sincroniza tu CRM, web y sistemas de gestión para que ventas y operaciones trabajen con datos coherentes.",
    "number": "03",
    "label": "Integraciones y sistemas",
    "title": "Integración de sistemas y APIs para empresas en Perú",
    "description": "Conecta tu CRM, ERP y tienda online con Mavetio. Sincroniza pedidos, clientes y stock por API. Cotiza la integración de tus sistemas en Perú.",
    "intro": "¿Tu vendedor tiene que llamar al almacén para saber si un pedido ya salió? En Mavetio conectamos tu CRM con el sistema de gestión (ERP) y tu tienda online para que ventas pueda consultar el estado del pedido sin volver a ingresar los datos.",
    "cases": [
      [
        "Del formulario web al CRM",
        "La integración busca al cliente antes de crear un contacto. Si vuelve a pedir una cotización, conserva la nueva solicitud y la vincula con su historial.",
      ],
      [
        "De la cotización al pedido en el ERP",
        "Cuando ventas aprueba la cotización, el ERP recibe los productos, cantidades y precios acordados. El número de pedido vuelve al CRM para que el asesor pueda seguir la entrega.",
      ],
      [
        "Del almacén a la tienda online",
        "La tienda recibe las unidades disponibles para venta una vez descontadas las reservas. Si un producto carece de código equivalente, el equipo recibe un aviso para revisar la ficha.",
      ]
    ],
    "deliverables": [
      "Mapa de campos, propietario de cada dato y reglas de transformación.",
      "Conectores con permisos mínimos y configuración documentada.",
      "Referencias únicas y tratamiento de errores o resultados inciertos.",
      "Guion de conciliación y revisión de cambios del proveedor."
    ],
    "requirements": "Indica los nombres y versiones de tus sistemas, qué dato necesitas compartir y con qué frecuencia cambia. Una muestra con datos ficticios nos ayuda a revisar los campos. Para la consulta inicial basta con la documentación disponible, sin contraseñas ni claves de API.",
    "cost": "Consultar el estado de un pedido requiere menos pasos que crear la orden, reservar stock y procesar cancelaciones. Para cotizar revisamos cada operación, el volumen de registros y los controles ante fallos. Separamos la implementación de los gastos recurrentes de alojamiento, soporte y acceso a las APIs.",
    "faq": [
      [
        "¿Cómo sé si la API de mi CRM permite conectarlo con mi ERP?",
        "Revisamos los permisos de tu plan y probamos una operación concreta con datos de prueba. Para mostrar el despacho en el CRM, por ejemplo, el ERP debe permitir consultar el envío y el CRM debe permitir actualizar el campo que verá el vendedor."
      ],
      [
        "¿Cómo se evita crear dos pedidos si se corta la conexión?",
        "Cada envío lleva una referencia única. Si el ERP tarda en responder, primero buscamos esa referencia. Cuando el sistema no permite verificar el resultado, dejamos la orden pendiente de revisión antes de reenviarla."
      ],
      [
        "¿Una conexión bidireccional siempre es mejor?",
        "No. Si ambos sistemas modifican el mismo campo, necesitas reglas de conflicto. En muchos procesos conviene asignar un propietario por dato y sincronizar en una sola dirección."
      ],
      [
        "¿Qué pasa si no hay API?",
        "Se revisan archivos o exportaciones autorizadas y un procedimiento de actualización. Si no existe un acceso fiable, se comunica la limitación antes de comprometer el resultado."
      ]
    ],
    "posts": [
      "automatizar-leads-n8n-crm",
      "conectar-crm-almacen-codigos-producto",
      "preparar-datos-crm-automatizacion-peru",
      "stock-disponible-pedidos-automatizacion-peru",
      "desarrollo-web-moderno-nextjs"
    ],
    "source": "https://developer.mozilla.org/es/docs/Web/HTTP",
    "sourceName": "Referencia de HTTP de MDN",
    "caseHeading": "Tres integraciones por API para ventas y operaciones",
    "deliveryHeading": "Qué entregamos con la integración",
    "cta": "Cotizar mi integración",
    "ctaTitle": "¿Qué sistemas necesitas conectar?",
    "ctaText": "Cuéntanos qué haces hoy a mano. Por ejemplo, «copiamos 30 pedidos diarios de la tienda al ERP y queremos ver el despacho en el CRM». Revisaremos qué se puede conectar y cómo probarlo. Atendemos de forma remota en todo el Perú.",
    "fit": "Empieza por el dato que más correcciones provoca. Si ventas promete entregas con un archivo de stock desactualizado, conviene conectar primero la consulta de disponibilidad. Si el problema aparece al transcribir pedidos, prioriza el envío de órdenes aprobadas al ERP.",
    "example": "Una distribuidora de Lima vende por cajas y su almacén despacha por unidad. Un cliente de Arequipa compra 8 cajas de 12 unidades. La integración consulta la equivalencia del catálogo y envía 96 unidades al ERP. Si solo hay 80 disponibles, el asesor recibe la diferencia de 16 unidades y puede acordar una entrega parcial antes de confirmar el pedido.",
    "architecture": "Una API permite que una aplicación consulte o actualice datos de otra. Definimos qué sistema controla cada dato y comprobamos los permisos. Si el ERP puede avisar de un cambio mediante un webhook, usamos ese aviso para actualizar el CRM. En otros casos programamos consultas según la frecuencia que admita el proveedor."
  },
  {
    "slug": "whatsapp-api-oficial",
    "summary": "Organiza consultas por WhatsApp, registra oportunidades en tu CRM y combina respuestas automáticas con atención humana.",
    "number": "04",
    "label": "WhatsApp para empresas",
    "title": "WhatsApp Business API oficial para empresas en Perú",
    "description": "Conecta WhatsApp con tu CRM y asigna consultas a tus vendedores. Cotiza con Mavetio la integración de la API oficial en Perú, con o sin chatbot.",
    "intro": "Cuando dos vendedores responden al mismo cliente y otra consulta queda sin atender, ¿cómo decides quién sigue cada venta? En Mavetio integramos la API oficial de WhatsApp Business con tu CRM para asignar conversaciones, registrar pedidos y avisar al asesor cuando toca retomar una cotización.",
    "cases": [
      [
        "Asignar consultas por sede",
        "Si el cliente indica su ciudad, el flujo busca al equipo que cubre esa zona. Si faltan datos o nadie acepta la consulta, queda en una bandeja de pendientes.",
      ],
      [
        "Pasar del chatbot a un asesor",
        "El bot recoge el producto y la cantidad. Cuando el cliente pide un descuento, el asesor recibe esos datos y el bot deja de responder en esa conversación.",
      ],
      [
        "Retomar una cotización",
        "Antes de recordar una propuesta al vendedor, el flujo consulta el CRM. Si el cliente ya compró o pidió detener el seguimiento, cancela la tarea.",
      ]
    ],
    "deliverables": [
      "Inventario del canal y verificación de opciones de alta.",
      "Recepción de eventos y relación con registros comerciales.",
      "Procedimiento de transferencia, pausa y contingencia operativa.",
      "Pruebas de mensajes, estados, duplicados y caída de la conexión al CRM."
    ],
    "requirements": "Necesitamos identificar administradores, herramientas conectadas y recorrido actual de atención. Las autorizaciones se gestionan por mecanismos acordados; no pedimos contraseñas en una consulta inicial.",
    "cost": "Cotizamos por separado la configuración inicial, las integraciones y las pruebas. Para estimar el gasto mensual revisamos el volumen y tipo de mensajes, la bandeja de atención, el proveedor y el consumo de IA si eliges un chatbot. Verificamos las tarifas vigentes al preparar la propuesta.",
    "faq": [
      [
        "¿Pueden conectar el CRM sin añadir IA?",
        "Sí. Registrar, asignar y dar visibilidad a pendientes puede ser el primer alcance. La interpretación con IA se incorpora cuando existe una necesidad y fuentes adecuadas."
      ],
      [
        "¿Puedo conservar mi número y seguir usando la app WhatsApp Business?",
        "Primero revisamos cómo está registrado el número y si tu cuenta admite la coexistencia de la aplicación y la API. Si esa opción no está disponible, evaluamos contigo las alternativas antes de hacer cambios en el canal."
      ]
    ],
    "posts": [
      "whatsapp-api-oficial-coexistencia-peru",
      "automatizar-ventas-whatsapp-peru",
      "agentes-ia-atencion-cliente"
    ],
    "source": "https://developers.facebook.com/docs/whatsapp/",
    "sourceName": "Documentación oficial de WhatsApp",
    "caseHeading": "Tres tareas de ventas que puedes automatizar por WhatsApp",
    "deliveryHeading": "Preparación del canal y pruebas de atención",
    "cta": "Cotizar la integración",
    "ctaTitle": "¿Cuánto costaría integrar WhatsApp en tu empresa?",
    "ctaText": "Indica cuántos asesores atienden, cuántas consultas reciben al día y dónde registran las ventas. Con esos datos podemos delimitar una primera integración y estimar sus costos. La atención es remota para todo el Perú.",
    "fit": "Si una persona atiende las consultas y puede hacer seguimiento desde la aplicación WhatsApp Business, quizá le baste con organizar las conversaciones por etiquetas. La API cobra sentido cuando varios asesores necesitan compartir el historial, consultar el sistema de pedidos o actualizar el CRM sin copiar cada mensaje.",
    "example": "Una ferretería de Arequipa pide a su distribuidor 30 cajas de tornillos por WhatsApp. El sistema encuentra una cotización abierta para esa ferretería y avisa al vendedor responsable. Si el almacén registra solo 20 cajas disponibles, el asesor puede proponer una entrega parcial. El pedido se registra cuando el comprador acepta y almacén confirma la reserva.",
    "architecture": "La plataforma oficial entrega eventos a una integración validada; n8n relaciona conversación y contacto, evita reenvíos repetidos y actualiza el CRM. La bandeja y el procedimiento de transferencia deben acordarse para que una persona pueda retomar el caso."
  },
  {
    "slug": "desarrollo-de-software",
    "summary": "Portales de pedidos, órdenes de trabajo y aprobaciones conectadas a los sistemas de tu empresa.",
    "number": "05",
    "label": "Desarrollo de software",
    "title": "Desarrollo de software para empresas en Perú",
    "description": "Mavetio desarrolla software a medida para empresas en Perú. Cotiza un portal de pedidos, un sistema de órdenes de servicio o una aplicación conectada a tu CRM.",
    "intro": "Desarrollamos aplicaciones web a medida para que ventas, almacén y administración trabajen con el mismo pedido. Definimos contigo qué puede hacer cada usuario, conectamos el sistema con tu CRM o ERP y probamos el primer módulo con tu equipo.",
    "cases": [
      [
        "Portal de pedidos B2B",
        "Cada cliente consulta su catálogo y el estado de sus pedidos. Ventas revisa cambios y almacén registra entregas parciales."
      ],
      [
        "Sistema de órdenes de servicio",
        "Coordinación asigna visitas por zona. El técnico registra materiales y evidencia desde el celular. El supervisor decide si corresponde cerrar o programar otra visita."
      ],
      [
        "Aplicación de compras internas",
        "Cada área solicita materiales y consulta su aprobación. Si cambia el importe, la solicitud vuelve al responsable que puede autorizar la nueva versión."
      ]
    ],
    "deliverables": [
      "Requisitos y recorrido de usuario con criterios de aceptación.",
      "Interfaz responsive y lógica de negocio del alcance acordado.",
      "Validación, permisos e integraciones documentadas.",
      "Pruebas, instrucciones de despliegue y mantenimiento acordado."
    ],
    "requirements": "Necesitamos conocer usuarios, operaciones permitidas, estructura de datos y sistemas que deben integrarse. Una muestra anonimizada ayuda a delimitar el primer recorrido.",
    "cost": "El alcance depende de pantallas, reglas, roles, integraciones y operación posterior. Se separa desarrollo de alojamiento, servicios externos y mantenimiento.",
    "faq": [
      [
        "¿Cuánto cuesta desarrollar software a medida en Perú?",
        "Para estimar la inversión en soles revisamos el proceso, los perfiles de usuario, las integraciones y el volumen de datos que se migrará. Conviene separar la implementación de los pagos recurrentes por alojamiento, licencias y soporte para comparar propuestas."
      ],
      [
        "¿Cómo se define el plazo de entrega?",
        "Primero delimitamos una tarea que el equipo pueda completar de principio a fin. Acordamos los hitos de diseño, conexión y pruebas con un responsable de tu empresa. El calendario depende también de los accesos al sistema existente y de la disponibilidad de datos de prueba."
      ],
      [
        "¿Pueden trabajar con equipos de distintas ciudades del Perú?",
        "Sí. Coordinamos de forma remota con responsables de cada sede. Durante las pruebas verificamos qué pedidos puede ver cada oficina y cómo se reasigna una tarea entre sedes."
      ],
      [
        "¿Pueden mejorar una aplicación existente?",
        "Sí, después de revisar su código, dependencias, accesos y posibilidades de mantenimiento. Se delimita qué conservar y qué necesita cambios."
      ],
      [
        "¿Incluye una aplicación móvil nativa?",
        "No se presupone. Primero distinguimos una web responsive de una aplicación nativa y evaluamos cuál responde a la necesidad."
      ]
    ],
    "posts": [
      "portal-pedidos-distribuidores",
      "software-interno-pymes-hojas-calculo-peru",
      "pruebas-aceptacion-automatizacion-peru"
    ],
    "source": "https://developer.mozilla.org/es/docs/Web/HTTP",
    "sourceName": "Referencia de HTTP de MDN",
    "caseHeading": "Qué software podemos desarrollar para tu empresa",
    "deliveryHeading": "De los requisitos a una entrega mantenible",
    "cta": "Cotizar software a medida",
    "ctaTitle": "¿Qué proceso quieres resolver primero?",
    "ctaText": "Cuéntanos qué tarea se retrasa, quién la realiza y qué sistema usas hoy. Con eso podemos identificar el primer módulo y las conexiones que habría que cotizar.",
    "fit": "Si dos sedes editan la misma hoja y cuesta saber quién aprobó un cambio, empieza por identificar qué información debe ver cada sede. Cuando tu herramienta actual ya permite separar permisos y conservar el historial, podemos evaluar su configuración antes de cotizar una aplicación.",
    "example": "Una distribuidora recibe una solicitud de diez cajas. Almacén confirma siete y el comprador acepta una entrega parcial. El portal conserva la cantidad original, registra las siete cajas para despacho y deja las tres restantes a cargo del asesor. Así el equipo puede consultar el saldo sin reconstruir la conversación por WhatsApp.",
    "architecture": "Revisamos qué datos se pueden leer y actualizar en tu CRM o ERP. Por ejemplo, el portal puede tomar los precios del ERP y devolver el número de pedido al CRM. Si la conexión se interrumpe, el equipo necesita ver qué envío quedó pendiente y cómo retomarlo."
  }
] as const;
