---
title: "Cómo diseñar un portal de pedidos para distribuidores"
description: "Diseña tres pantallas para recibir pedidos B2B, resolver faltantes y coordinar almacén. Incluye un ejemplo de entrega parcial y pruebas para aceptar el portal."
category: "Operación y sistemas"
tags: ["CRM", "distribución", "integraciones"]
datePublished: "2026-12-29"
image: "/og/procesos.png"
relatedPosts: ["stock-disponible-pedidos-automatizacion-peru", "conectar-crm-almacen-codigos-producto"]
relatedServices: ["desarrollo-de-software"]
ctaTitle: "Revisemos un pedido de tu operación"
ctaText: "Trae una muestra anonimizada del catálogo y del pedido para evaluar alcance y excepciones."
ctaLabel: "Evaluar mi proyecto"
---

Para diseñar un portal de pedidos, empieza por el momento en que almacén acepta preparar una cantidad concreta. Trabaja hacia atrás hasta la solicitud del cliente. Así podrás decidir qué debe mostrar cada pantalla y quién tiene permiso para confirmar el pedido.

## Tres pantallas para probar con el equipo

| Pantalla | Qué ve la persona | Qué acción puede realizar |
| --- | --- | --- |
| Pedido del cliente | Catálogo acordado, unidad de venta, cantidad y destino | Enviar una solicitud y recibir una referencia |
| Bandeja comercial | Diferencias de precio, dirección incompleta y artículos sin disponibilidad | Pedir aclaración o proponer una entrega parcial |
| Preparación en almacén | Líneas aceptadas, cantidades reservadas y saldo pendiente | Registrar lo preparado y devolver una incidencia |

## Sigue una línea de pedido

Imagina una ferretería que solicita tres cajas de doce piezas. Hay treinta piezas disponibles. Si se vende por caja cerrada, almacén solo puede comprometer dos cajas. La tercera queda pendiente hasta que el cliente acepte esperar, cambiar de presentación o anular esa línea.

Conserva las tres cantidades. Si ventas reemplaza «3 solicitadas» por «2 preparadas», el cliente pierde el rastro del saldo. Si el sistema conserva la solicitud original, el asesor puede explicar qué cambió y cuándo. Consulta el [cálculo de stock disponible](/blog/stock-disponible-pedidos-automatizacion-peru) antes de definir la reserva.

## Qué probar antes de dar acceso a clientes

- Envía dos veces el mismo pedido. El cliente debe poder consultar una sola referencia.
- Haz que dos compradores soliciten la última caja. Solo una reserva puede quedar confirmada.
- Abre el portal con una cuenta de otra empresa. Cada comprador debe ver exclusivamente sus pedidos y precios.
- Cancela una entrega parcial. Verifica que se libere solo el saldo reservado que todavía corresponda.

## Preguntas de alcance

### ¿El cliente necesita ver el stock exacto?

Depende del compromiso comercial. Si la fuente se actualiza por lotes, muestra la disponibilidad sujeta a confirmación y deja claro cuándo termina la revisión.

### ¿Qué entregaría en una primera versión?

Un catálogo acotado, las tres pantallas y el recorrido de una entrega parcial. La integración de facturación puede presupuestarse después si ya existe una forma fiable de identificar el pedido confirmado.

Para [evaluar el desarrollo del portal](/servicios/desarrollo-de-software), prepara una orden anonimizada con una diferencia entre lo solicitado y lo entregado.
