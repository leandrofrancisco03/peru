---
title: "Conciliar cobros sin perseguir capturas: transferencias y billeteras en Perú"
description: "Cómo ordenar referencias, importes y comprobaciones para conciliar cobros por transferencia o billetera digital sin confirmar pagos solo por una captura."
excerpt: "Una captura puede iniciar la revisión, pero la confirmación del cobro necesita una fuente verificable y un estado claro."
primaryKeyword: "conciliar cobros en Perú"
category: "Operación financiera"
tags: ["conciliación", "automatización", "Perú"]
datePublished: "2026-12-19"
image: "/og/procesos.png"
imageAlt: "Ilustración editorial sobre procesos y automatización de Mavetio."
relatedPosts: ["automatizar-ventas-whatsapp-peru", "automatizar-reportes-ventas-peru"]
relatedServices: ["automatizacion-con-n8n", "integraciones-y-apis"]
ctaTitle: "Diseñemos una conciliación que se pueda revisar"
ctaText: "Comparte un flujo anonimizado de pedido, aviso de pago y confirmación para identificar la fuente y las excepciones."
ctaLabel: "Evaluar mi proceso"
---

El cliente envía una captura y pregunta si su pedido ya está confirmado. Ventas responde que sí, pero administración todavía no encuentra el movimiento. La confusión empieza cuando el aviso se trata como prueba definitiva.

En una empresa peruana que cobra por transferencia o billetera digital, la automatización puede ordenar avisos y acelerar búsquedas. La confirmación debe basarse en el registro autorizado de la cuenta o del proveedor de cobros, según los accesos reales del negocio. Esta guía es un ejemplo de diseño, no una afirmación de que una captura valide un pago.

## Separa el aviso del dinero recibido

Define al menos cuatro estados: **pago informado**, **movimiento localizado**, **conciliado** y **en revisión**. El primero puede activarse cuando el cliente envía una imagen o referencia. Los demás dependen de una comprobación independiente.

Una captura puede estar recortada, repetida o referirse a otra operación. Aunque se lea automáticamente, su texto no debe convertirse por sí solo en el estado «pagado» del pedido.

## Decide qué datos identifican una operación

Para cada pedido conserva identificador, importe, moneda, fecha, cliente y método de pago esperado. En el aviso registra los datos que el cliente facilita: referencia, hora, importe y comprobante, sin pedir más información personal de la necesaria.

En la fuente de cobros busca una coincidencia verificable. No supongas que dos operaciones del mismo importe pertenecen al mismo pedido. Si falta una referencia fiable, deja el caso en revisión.

| Situación | Acción útil |
| --- | --- |
| Referencia e importe coinciden con un único movimiento | Preparar confirmación para el flujo autorizado |
| Importe distinto | Revisar pago parcial, comisión o error antes de cerrar |
| Dos avisos para un movimiento | Evitar confirmar dos pedidos sin investigación |
| Pago recibido sin pedido identificado | Crear una excepción para administración |
| Fuente bancaria temporalmente inaccesible | Mantener el estado pendiente; no inferir aprobación |

## Automatiza la búsqueda, conserva el control

Un flujo puede recibir avisos desde formulario, CRM o [WhatsApp integrado](/blog/automatizar-ventas-whatsapp-peru), normalizar importes y proponer coincidencias. La escritura del estado final debe respetar los permisos del sistema de ventas y el procedimiento del área financiera.

Si el sistema de cobros no ofrece una API autorizada, un archivo exportado puede servir para una conciliación periódica. En ese caso muestra fecha y alcance del archivo: una exportación de ayer no prueba que hoy no haya llegado el dinero.

## Prueba las excepciones antes de usarlo

Ensaya dos pedidos por el mismo importe, un pago parcial, un aviso duplicado y una referencia equivocada. Comprueba si el flujo evita confirmar de más y si explica por qué dejó un caso pendiente.

Después mide tiempo hasta conciliación, casos sin identificar y correcciones manuales. Relaciona esos resultados con el [reporte de ventas](/blog/automatizar-reportes-ventas-peru), que debe distinguir pedidos creados de cobros verificados. Si compartes tu recorrido anonimizado, podemos delimitar una [automatización con n8n](/servicios/automatizacion-con-n8n) que trate los avisos como pistas y los movimientos como evidencia.
