---
title: "Compras internas: del pedido urgente a una aprobación trazable"
description: "Organiza solicitudes de compra, presupuestos y aprobaciones sin perder versiones ni duplicar pedidos. Una guía de automatización para empresas de Perú."
excerpt: "Organiza solicitudes de compra, presupuestos y aprobaciones sin perder versiones ni duplicar pedidos. Una guía de automatización para empresas de Perú."
category: "Operación y sistemas"
tags: ["automatización", "procesos", "Perú"]
datePublished: "2026-12-06"
image: "/og/procesos.png"
imageAlt: "Tarjeta editorial de Mavetio sobre organización y automatización empresarial."
relatedPosts: ["automatizar-documentos-administrativos-peru", "documentar-procesos-antes-automatizar-peru"]
relatedServices: ["automatizacion-con-n8n", "integraciones-y-apis"]
ctaTitle: "Convirtamos el recorrido en una prueba"
ctaText: "Comparte herramientas, responsables y un ejemplo anonimizado para delimitar una automatización útil."
ctaLabel: "Evaluar mi proceso"
dateModified: "2026-12-29"
---

El área de operaciones pide materiales por un chat. Administración recibe una captura, el responsable aprueba otra cantidad y alguien vuelve a solicitar lo mismo por correo. Al final existen dos pedidos y ninguna evidencia clara de qué se autorizó.

Automatizar compras internas empieza por convertir esas conversaciones en solicitudes reconocibles. Este ejemplo de diseño está pensado para empresas de Perú que coordinan varias áreas; no representa un caso de cliente ni sustituye los controles contables del negocio.

## Matriz de aprobación para copiar

| Condición interna | Quién revisa | Qué obliga a revisar de nuevo |
| --- | --- | --- |
| Dentro del límite delegado y presupuestado | Responsable del área | Cambio de importe o moneda |
| Supera el límite delegado | Responsable con facultad superior | Aumento o cambio de proveedor |
| Fuera de presupuesto | Administración y titular del presupuesto | Cambio de partida o alcance |

Completa los límites en soles con administración. Prueba un pedido exactamente en el límite y otro un sol por encima antes de activar avisos.

## Distingue solicitud, aprobación y pedido

Una necesidad interna todavía no es una compra autorizada. Conserva registros separados para la solicitud, su revisión y el pedido emitido. Así puedes atender parcialmente una necesidad sin declarar que toda la operación terminó.

Define un identificador estable y registra solicitante, área, artículo o servicio, cantidad, unidad y motivo. «Diez cajas» y «diez unidades» no deben considerarse equivalentes sin una regla del catálogo.

## Acuerda quién puede aprobar cada cambio

| Momento | Decisión necesaria |
| --- | --- |
| Solicitud completa | Confirmar especificación y necesidad |
| Revisión presupuestal | Verificar disponibilidad según reglas internas |
| Selección de alternativa | Validar equivalencias y condiciones |
| Autorización | Aprobar una versión concreta |
| Emisión del pedido | Comprobar que no existe otro pedido vigente |
| Recepción | Registrar lo recibido y lo que queda pendiente |

Una modificación de cantidad, moneda o alcance puede requerir nueva aprobación. El sistema no debería trasladar una autorización antigua a una versión con condiciones distintas.

## Evita que la urgencia borre los controles

Una solicitud urgente necesita una ruta explícita: quién la revisa, qué información sigue siendo obligatoria y cómo queda registrada la excepción. Una etiqueta de urgencia no debería conceder permisos adicionales por sí sola.

Si el aprobador no está disponible, utiliza una delegación acordada. No selecciones automáticamente a cualquier persona con acceso a la hoja. El permiso para leer no equivale a la facultad de autorizar.

## Mantén moneda y condiciones visibles

Cuando una alternativa está en soles y otra en dólares, conserva los importes y monedas originales. Cualquier comparación requiere un supuesto de conversión autorizado. Los impuestos y condiciones de pago deben venir de las fuentes y responsables correspondientes.

La [captura de documentos administrativos](/blog/automatizar-documentos-administrativos-peru) puede preparar información de una propuesta, pero la extracción automática no constituye aprobación de compra.

## Comprueba el estado antes de emitir

Si el proveedor no responde a una consulta técnica, no asumas que el pedido fracasó. Primero verifica si fue recibido o creado. Un reintento sin comprobación puede producir dos compras.

Registra recepciones parciales con relación al pedido original. Un aviso de entrega no demuestra que todas las cantidades hayan sido recibidas y revisadas.

## Prueba con un circuito pequeño

Ensaya una solicitud completa, otra sin unidad de medida, un cambio posterior a la aprobación y una respuesta ambigua al emitir el pedido. Incluye una cancelación antes de la compra y comprueba que las tareas antiguas no continúen.

Mide solicitudes esperando información, aprobaciones sin responsable y pedidos duplicados evitados mediante verificación. Usa la [ficha de diagnóstico](/recursos) para acordar reglas con administración antes de evaluar una [automatización con n8n](/servicios/automatizacion-con-n8n).
