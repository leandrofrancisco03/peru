---
title: "Cómo conectar CRM y almacén cuando los códigos de producto son distintos"
description: "Construye una tabla de equivalencias entre el catálogo comercial y almacén. Valida unidades, cambios de presentación y pedidos ambiguos antes de reservar."
category: "Operación y sistemas"
tags: ["CRM", "distribución", "integraciones"]
datePublished: "2026-12-29"
image: "/og/procesos.png"
relatedPosts: ["automatizar-leads-n8n-crm", "portal-pedidos-distribuidores"]
relatedServices: ["integraciones-y-apis"]
ctaTitle: "Revisemos un pedido de tu operación"
ctaText: "Trae una muestra anonimizada del catálogo y del pedido para evaluar alcance y excepciones."
ctaLabel: "Evaluar mi proyecto"
---

Si ventas identifica un producto como CAJA-A y almacén lo conoce como A12, conecta los sistemas mediante una tabla de equivalencias revisada por quien administra el catálogo. La descripción comercial puede ayudar a buscar candidatos, pero una coincidencia de texto es insuficiente para reservar existencias.

## Define una equivalencia por presentación

| Código CRM | Unidad de venta | Código de almacén | Unidades por presentación | Estado |
| --- | --- | --- | ---: | --- |
| A-CAJA | Caja | A12 | 12 | Aprobada |
| A-PIEZA | Pieza | A12 | 1 | Aprobada |
| A-PROMO | Paquete mixto | Pendiente | — | Requiere revisión |

En este ejemplo dos códigos comerciales apuntan a la misma referencia física. Si entran dos cajas y tres piezas, la solicitud equivale a 27 piezas. Conserva las líneas originales junto con el cálculo para poder explicar una devolución o una entrega parcial.

## Qué hace el flujo al recibir un pedido

1. Identifica catálogo de origen, código, presentación y fecha del pedido.
2. Busca una equivalencia aprobada vigente en esa fecha. Cero coincidencias o dos coincidencias vigentes generan una tarea para catálogo.
3. Convierte la cantidad y consulta disponibilidad en almacén. La equivalencia por sí sola no confirma una reserva.
4. Vincula la respuesta de almacén con pedido y línea originales. Si la respuesta se pierde, consulta la referencia antes de repetir la escritura.

## Cómo cambiar de caja de doce a caja de diez

Cierra la vigencia de la equivalencia anterior y crea una nueva. Un pedido histórico de dos cajas de doce sigue representando 24 piezas aunque hoy el proveedor venda cajas de diez. Prueba una devolución del pedido antiguo después del cambio. Si aparecen 20 piezas, el sistema está recalculando con el catálogo equivocado.

## Preguntas frecuentes

### ¿Conviene sincronizar todos los productos de una vez?

Empieza con artículos que representen las excepciones reales: venta por unidad y caja, producto descontinuado y paquete sin correspondencia. Amplía el catálogo cuando almacén pueda revisar la cola de excepciones.

### ¿Quién corrige una equivalencia?

Asigna un responsable del catálogo y guarda quién aprobó la versión. Ventas puede proponer una correspondencia desde la bandeja del [portal de pedidos](/blog/portal-pedidos-distribuidores), pero una sugerencia no debe ajustar existencias por sí sola.

Para [evaluar la integración de CRM y almacén](/servicios/integraciones-y-apis), comparte dos filas anonimizadas de cada catálogo y un pedido que hoy requiera conversión manual.
