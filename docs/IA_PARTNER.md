# IA Partner — configuración y publicación

La home conduce a `/ia-partner`. Se conservan servicios, blog y rutas regionales. Nuevos rubros: `/sectores/clinicas-y-odontologia`, `/sectores/inmobiliarias` y `/sectores/servicios-tecnicos-e-instalaciones`. Distribución conserva `/sectores/comercio-y-distribucion` para evitar duplicar su intención.

Configuración central: `src/data/partner.ts`.

Confirmar antes de anunciar compromisos comerciales:

- Importe inicial y mensual, impuestos y alcance incluido.
- Viabilidad del plazo de dos semanas y sus dependencias.
- Condiciones y alcance económico de la revisión durante 30 días.
- Enlace de agenda; actualmente se usa el contacto existente.
- Vídeo real de demo, foto y LinkedIn del fundador.
- Experiencia profesional verificable que se desee publicar.

No se muestran importes ficticios ni textos «CONFIGURAR». El componente `VerifiedCases.astro` no muestra contenido sin casos con evidencia. Las guías nuevas usan autor humano indicado por el usuario; las guías históricas conservan su autoría editorial. No se atribuye retroactivamente una revisión humana inexistente.

La disponibilidad del diagnóstico gratuito y su duración aparecen en la landing conforme a la oferta solicitada. La publicación necesita el despliegue habitual; estos cambios no modifican Cloudflare ni Postiz.

## Revisión del documento y correcciones

- Home: hero comercial, tres dolores, enlace a oferta, calculadora adelantada, capacidades y firma del fundador. No se afirma una mejora porcentual de escaneabilidad sin un estudio comparable.
- IA Partner: hero en dos columnas, recorrido explorable sin JavaScript, tres piezas, comparación, fases de contratación, inversión configurable, calculadora, rubros, FAQs y CTAs.
- Sectores: se conservan las cuatro rutas originales; clínicas, inmobiliarias y servicios técnicos tienen flujos, datos de entrada, excepciones, métricas y preguntas propias. Distribución utiliza su ruta original para no competir con una página duplicada. Cada rubro enlaza IA Partner, WhatsApp personalizado y una guía relevante.
- Seis artículos: reescritos con procedimientos distintos. Cada uno contiene resumen, desarrollo, herramientas de decisión, preguntas y CTA contextual. Metadatos propios, autor y lectura/fecha renderizados por la plantilla existente. La autoría histórica de otras guías sigue siendo editorial: atribuirlas a una persona requeriría su revisión real.
- Footer: enlaces legales en español. Las rutas legales inglesas siguen existiendo para la aplicación.
- Casos: componente integrado, sin renderizar un bloque vacío. Foto, LinkedIn y vídeo solo aparecen al configurar recursos reales.
- Pendiente comercial deliberado: importes, compromiso de dos semanas y condición económica de 30 días requieren definición del titular. No se sustituyen por garantías inventadas; la oferta muestra alcance y aceptación acordados.

## Verificación móvil local

Se sirvió `dist` localmente, sin despliegue. Se revisaron IA Partner, clínicas a 390 px y los demás rubros objetivo y seis artículos a 360 px. No se detectó desbordamiento horizontal del documento. Se comprobó el menú móvil, el detalle interactivo de IA Partner y la consola de la última guía sin errores. Se inspeccionaron capturas de landing, clínica y checklist. Es una prueba de viewport en navegador, no una prueba en dispositivos físicos. Las tablas tienen desplazamiento horizontal propio cuando es necesario.

El servidor estático usa rutas `.html` solo para esta revisión; la publicación conserva las rutas limpias del Worker. Build y SEO revisan las rutas canónicas de producción.
