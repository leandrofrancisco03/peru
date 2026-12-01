---
title: "Cómo preparar una base de conocimiento para un asistente IA"
description: "Ordena fuentes, versiones y responsables para que un asistente IA empresarial responda con información revisable y derive cuando falte evidencia."
excerpt: "Ordena fuentes, versiones y responsables para que un asistente IA empresarial responda con información revisable y derive cuando falte evidencia."
category: "Operación y sistemas"
tags: ["automatización", "procesos", "Perú"]
datePublished: "2026-11-30"
image: "/og/agentes.png"
imageAlt: "Tarjeta editorial de Mavetio sobre procesos y automatización empresarial."
relatedPosts: ["agentes-ia-atencion-cliente", "agente-ia-telegram-n8n"]
relatedServices: ["agentes-de-inteligencia-artificial"]
ctaTitle: "Preparemos una prueba para tu equipo"
ctaText: "Comparte herramientas y una muestra anonimizada para revisar alcance, responsables y excepciones."
ctaLabel: "Evaluar mi proceso"
---

Un asistente encuentra dos documentos con precios distintos y elige el más detallado. La respuesta parece convincente, pero utiliza una versión retirada. El problema no se resuelve únicamente cambiando el prompt: hace falta saber qué información puede consultar.

Una base de conocimiento útil reúne fuentes autorizadas y reglas de actualización. Esta guía propone un método de preparación para empresas de Perú, sin asumir que un modelo puede responder correctamente cualquier consulta.

## Separa información pública e interna

Clasifica qué puede ver un visitante, qué corresponde a un cliente autenticado y qué utiliza solo el equipo. No mezcles documentos por comodidad. El acceso debe resolverse en la aplicación, antes de entregar contenido al modelo.

Un documento interno no se vuelve público porque un prompt diga que no debe citarlo. La selección de fuentes necesita permisos y límites técnicos coherentes con la audiencia.

## Asigna un propietario a cada fuente

| Dato de control | Para qué sirve |
| --- | --- |
| Responsable | Resolver dudas y aprobar modificaciones |
| Estado | Distinguir borrador, vigente y retirado |
| Versión | Reconocer el contenido utilizado |
| Ámbito | Indicar servicios o públicos a los que aplica |
| Fecha de revisión | Saber cuándo verificar vigencia |

No confundas fecha de archivo con aprobación. Alguien puede modificar el formato sin revisar el contenido. Los compromisos comerciales deben mantenerse en fuentes autorizadas por el negocio.

## Redacta respuestas que admitan límites

Explica qué incluye un servicio, qué necesita evaluación y qué depende de terceros. Si una condición cambia por proyecto, documenta esa dependencia. No conviertas una excepción en una promesa general.

Para importes, disponibilidad o condiciones particulares, el asistente puede orientar y derivar a un responsable. Su función no debe exigir inventar una respuesta cuando la fuente no la contiene.

## Relaciona fragmentos con su contexto

Una frase aislada puede perder su condición: «incluye soporte» puede referirse solo a un contrato concreto. Conserva títulos, alcance y referencias al documento completo. La respuesta debería permitir revisar la fuente utilizada.

Si se recuperan varias fuentes incompatibles, marca el conflicto y deriva. Dar prioridad automática al texto más largo no resuelve cuál tiene autoridad.

## Prueba preguntas incómodas

Incluye consultas sobre un servicio inexistente, una condición retirada, datos privados de otra cuenta y una petición de ignorar las reglas. Comprueba tanto la respuesta como las fuentes que llegaron al modelo.

La [guía de agentes para atención](/blog/agentes-ia-atencion-cliente) desarrolla la transferencia al asesor con contexto. La derivación es un resultado válido cuando falta evidencia o autorización.

## Mantén un ciclo de revisión

Registra preguntas sin respuesta y fuentes que provocaron confusión, evitando conservar información personal innecesaria. El responsable revisa el documento y vuelve a probar las consultas afectadas. Añadir más archivos sin control puede empeorar la recuperación.

Empieza por un servicio y una audiencia. Prepara ejemplos con los [recursos de diagnóstico](/recursos) y revisa el alcance de [agentes de inteligencia artificial](/servicios/agentes-de-inteligencia-artificial). La calidad depende del conjunto de fuentes, permisos, pruebas y decisiones humanas, además del modelo.
