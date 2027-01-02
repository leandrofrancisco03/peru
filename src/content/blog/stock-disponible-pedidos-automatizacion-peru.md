---
title: "Qué significa stock disponible y cómo calcularlo antes de vender"
description: "Aprende a calcular cuántas unidades puedes vender hoy. Un ejemplo con reservas, productos dañados y cajas completas para coordinar ventas y almacén."
excerpt: "Aprende a calcular cuántas unidades puedes vender hoy. Un ejemplo con reservas, productos dañados y cajas completas para coordinar ventas y almacén."
category: "Operación comercial"
tags: ["automatización", "procesos", "Perú"]
datePublished: "2026-12-06"
image: "/og/ventas-peru.png"
imageAlt: "Tarjeta editorial de Mavetio sobre organización y automatización empresarial."
relatedPosts: ["automatizar-ventas-whatsapp-peru", "automatizar-reportes-ventas-peru"]
relatedServices: ["integraciones-y-apis", "automatizacion-con-n8n"]
ctaTitle: "¿Ventas y almacén muestran cantidades distintas?"
ctaText: "Trae un pedido anonimizado y el saldo de almacén del mismo momento. Revisaremos dónde se registra la reserva y cuándo se libera."
ctaLabel: "Evaluar mi proceso"
dateModified: "2027-01-02"
---

El **stock disponible** es la cantidad de un producto que puedes comprometer en un pedido nuevo en este momento. Un almacén puede tener 20 piezas en sus estantes y solo 12 disponibles para vender.

## Cómo calcular el stock disponible

Parte del conteo físico del mismo producto, almacén y momento. En este ejemplo, las piezas reservadas y las dañadas son grupos distintos:

| Concepto | Piezas | Qué ocurre con ellas |
| --- | ---: | --- |
| Existencias físicas | 20 | Incluyen todas las piezas contadas |
| Reservadas para otro pedido | 6 | Ya tienen un compromiso |
| Dañadas y separadas | 2 | Almacén las ha bloqueado para venta |
| Disponibles para un pedido nuevo | **12** | **20 − 6 − 2** |

Si tu sistema ya muestra 18 piezas aptas, resta solo las 6 reservadas. Descontar otra vez las dañadas dejaría dos piezas vendibles fuera del catálogo.

### ¿Y si el cliente compra por caja?

Supón que cada caja contiene cinco piezas y vendes cajas cerradas. Con 12 piezas disponibles puedes ofrecer **dos cajas completas** si están listas para despachar. Sobran dos piezas sueltas. Si el cliente pide tres cajas, deja la tercera pendiente de reposición y confirma con él si acepta una entrega parcial. En un [portal de pedidos para distribuidores](/blog/portal-pedidos-distribuidores), muestra la presentación junto a la cantidad para que el asesor pueda tomar esa decisión.

## El inventario necesita más de una cifra

Distingue existencias registradas, cantidades reservadas y unidades no utilizables. Un artículo en revisión o separado para otro pedido no debería aparecer automáticamente como vendible.

Las reglas pueden variar por almacén, presentación y estado. Si la unidad comercial es una caja, conserva la conversión autorizada a unidades. No conviertas referencias parecidas en el mismo producto sin validación.

## Define una fuente responsable

| Dato | Pregunta que debe resolverse |
| --- | --- |
| Existencia | ¿Qué sistema registra los movimientos? |
| Reserva | ¿Qué evento compromete una cantidad? |
| Liberación | ¿Qué condición cancela ese compromiso? |
| Transferencia | ¿Cuándo cambia de almacén la disponibilidad? |
| Corrección | ¿Quién puede ajustar y con qué evidencia? |

Una hoja comercial puede mostrar información de apoyo sin convertirse en la fuente definitiva. Indica cuándo se actualizó y qué almacén cubre. Una copia atrasada no debería presentarse como confirmación en tiempo real.

## Consultar no equivale a reservar

Una consulta informa; una reserva cambia el estado de la operación. Si dos asesores actúan a la vez, el sistema que gestiona inventario debe resolver si ambas solicitudes pueden aceptarse.

No basta con leer la cifra y escribir una resta desde dos flujos independientes. La [integración de sistemas y APIs](/servicios/integraciones-y-apis) debe revisar qué operaciones admite la herramienta de inventario y cómo representa los conflictos.

## La fecha de entrega requiere otros datos

Tener unidades no demuestra capacidad de despacho ni cobertura. Conserva condiciones de preparación, zona atendida y confirmación logística. El departamento o distrito importa cuando modifica esa operación, no como sustituto de una evaluación.

El recorrido de [pedidos y distribución en La Libertad](/peru/la-libertad) desarrolla el control de unidades y entregas parciales. Una parte despachada debe dejar visible lo que sigue pendiente.

## Recupera fallos sin crear otra reserva

Guarda el identificador de la solicitud y la respuesta de reserva. Si se corta la conexión después de enviar, consulta el resultado antes de repetir. También define qué sucede si el pedido se cancela o cambia de cantidad.

Una reserva vencida debe liberarse conforme a reglas acordadas. No establezcas una duración universal sin conocer el proceso comercial y las capacidades del sistema.

## Prueba antes de conectar la conversación de ventas

Incluye dos solicitudes simultáneas, un cambio de unidad, un almacén sin datos y una cancelación posterior. El resultado aceptable puede ser «requiere confirmación» si no existe evidencia suficiente.

Mide pedidos que necesitaron corregirse por disponibilidad y reservas sin operación vigente. Consulta la [guía de ventas por WhatsApp](/blog/automatizar-ventas-whatsapp-peru) para separar orientación comercial de confirmación del pedido. Si solo puedes atender parte de una compra, revisa cómo [coordinar pedidos y entregas parciales en una distribuidora](/sectores/comercio-y-distribucion) sin duplicar la venta.
