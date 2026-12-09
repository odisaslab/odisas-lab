# Fase 7 · Informe final · Web de Grupo Close Hermetic

Fecha: 08/12/2026 · Preparado por Odisas Lab

> Resumen: la web está construida, probada y lista para publicar **en cuanto el cliente facilite
> los datos de la sección 6** (sobre todo: buzón de correo para recibir solicitudes, NIF y fotos
> de trabajos). Sin esos datos funciona igualmente, con alternativas honestas y sin simular nada.

---

## 1. Qué se ha cambiado

| Antes (web actual) | Ahora |
|---|---|
| `www` con error de certificado y el dominio raíz responde 403. | Web nueva lista para desplegar con HTTPS en ambos dominios, cabeceras de seguridad y redirecciones 301 desde las URL antiguas. |
| Contenido sin actualizar desde hace ~3,7 años. | Textos nuevos, claros y orientados al cliente, sin cifras ni promesas inventadas. |
| Formulario genérico, sin fotos ni cualificación. | Asistente de presupuesto en 6 pasos con fotos, formulario de contacto con adjuntos y «que me llaméis». |
| Una página por producto, poco texto, sin FAQ. | Una página completa por servicio (problema, beneficios, aplicaciones, proceso, FAQ, CTA), más índice de servicios. |
| Sin SEO local estructurado; dirección inconsistente («Gran Canarias»). | SEO técnico y local completo (sección 5) y la inconsistencia documentada para corregirla en Google Business Profile. |
| Sin identidad visual coherente. | Dirección de arte «plano de taller»: antracita, blanco técnico y el rojo del logotipo; dibujos técnicos animados en lugar de fotos de catálogo. Logotipo vectorizado a partir del original. |

## 2. Funcionalidades desarrolladas

**Páginas (21 rutas):** inicio · servicios · pérgolas bioclimáticas · techos móviles · cortinas de
cristal · cerrajería metálica · proyectos (+ ficha de proyecto) · nosotros · contacto · preparar
mi presupuesto · aviso legal · política de privacidad · política de cookies · 404 personalizada ·
`sitemap.xml` · `robots.txt` · manifiesto · imagen para compartir · favicon e icono de Apple.

**Conversión**

- **«Preparar mi presupuesto»** (`/presupuesto`): 6 pasos (servicio → proyecto → medidas y fotos →
  plazo → contacto → revisar y enviar). Preguntas específicas por servicio, medidas opcionales o
  «no sé las medidas», color del aluminio, hasta 4 fotos o PDF (se comprimen en el móvil antes de
  enviarse), resumen editable, borrador guardado si se recarga la página. **Nunca muestra un precio.**
- Llega preconfigurado desde cada página: el botón de cada servicio abre el asistente con ese
  servicio elegido, y el configurador de techos móviles pasa además la apertura elegida (50-80 %).
- **«Quiero que me llaméis»**: nombre, teléfono, servicio y franja horaria. Está en el cierre de
  todas las páginas y en contacto. No se simula ninguna reserva: si se conecta un calendario real
  (`NEXT_PUBLIC_BOOKING_URL`), aparece además el enlace para reservar.
- **Contacto** con teléfono (los dos números), WhatsApp, email, Instagram, dirección con enlace a
  Google Maps, horarios de oficina y taller, formulario con adjuntos.
- **CTA persistente:** botón «Solicitar presupuesto» y teléfono siempre visibles en la cabecera de
  escritorio; barra inferior fija en móvil con Llamar · WhatsApp · Presupuesto (se oculta dentro
  del asistente para no estorbar).
- **Plan B si el envío falla** (sin configurar, error de red o límite de envíos): el visitante ve
  un aviso y un botón de WhatsApp con **todo lo que ha escrito ya redactado**, más teléfono y email.

**Interacción con propósito**

- Pérgola: las lamas se orientan con el puntero o con un control deslizable accesible.
- Techos móviles: configurador de módulos (2-5) que abre el techo en el dibujo y muestra el % real.
- Cortinas de cristal y cerrajería: dibujos técnicos que reaccionan al pasar el ratón.
- Proceso de trabajo con línea que avanza con el scroll (GSAP, cargado solo cuando hace falta).
- Todo respeta `prefers-reduced-motion`: sin movimiento, el contenido aparece directamente.

**Contenido real y honesto**

- Galería de proyectos preparada (rejilla asimétrica, filtros automáticos a partir de 6 proyectos,
  ficha con antes/después). Mientras no haya fotos propias muestra un estado vacío honesto que
  lleva a Instagram y a pedir ejemplos por WhatsApp. **No hay fotos de stock.**
- Testimonios preparados pero ocultos hasta que haya textos reales con permiso.
- FAQ en inicio y en cada servicio, con respuestas que no prometen plazos, precios ni garantías
  que no estén confirmados.

## 3. Ventajas comerciales

1. **Se puede volver a confiar en la web:** sin avisos de seguridad ni errores; es lo primero que
   ve quien llega desde Google, la tarjeta o Instagram.
2. **Solicitudes mejor cualificadas:** cada presupuesto llega con servicio, tipo de espacio,
   medidas, color, plazo, localidad, fotos y preferencia de contacto. Menos llamadas para
   preguntar lo básico y visitas mejor preparadas.
3. **Respuesta más rápida:** el email del equipo incluye botones de «Llamar» y «WhatsApp» al
   cliente y responder al correo escribe directamente al cliente.
4. **Tres formas de empezar** según el cliente: asistente, llamada o WhatsApp. Nadie se queda sin
   una vía, ni siquiera si falla el formulario.
5. **Diferenciación:** aluminio y hierro en la misma empresa y con taller propio, contado de forma
   clara y visual frente a competidores con webs de catálogo.
6. **Base SEO para captar búsquedas locales** de cada servicio (sección 5).
7. **Fácil de mantener:** datos, servicios, proyectos y preguntas en archivos de texto sencillos.

## 4. Integraciones

| Integración | Estado | Qué falta |
|---|---|---|
| Recepción de solicitudes por email (SMTP o Resend), con adjuntos | **Lista y probada** con un servidor de correo local | Credenciales SMTP del dominio o clave de Resend |
| Acuse de recibo al cliente con número de referencia | **Lista y probada** | Lo mismo |
| Webhook (CRM, Google Sheets, Make, Zapier, n8n) con firma opcional | **Lista y probada** | URL del destino, si se quiere |
| WhatsApp (enlaces con mensaje redactado) | **Activa** | Confirmar el número de WhatsApp |
| Google Analytics 4 con consentimiento previo | **Lista y probada** (no carga nada sin «Aceptar») | ID de medición, si se quiere analítica |
| Calendario de llamadas (Cal.com, Calendly…) | **Preparada** (solo aparece si se configura) | URL de reserva, si se quiere |
| Google Maps | Enlace externo (no instala cookies) | — |
| Instagram | Enlaces al perfil | — |

Todas se configuran con variables de entorno (ver `.env.example` y `README.md`), sin tocar código.

## 5. Mejoras SEO

- URL limpias y en español (`/servicios/pergolas-bioclimaticas`…) y **301 desde las URL antiguas**.
- Título y meta descripción únicos por página (descripciones de 140-170 caracteres) con servicio +
  zona; URL canónica en todas.
- Un único H1 por página y jerarquía de encabezados sin saltos (comprobado automáticamente).
- Datos estructurados: `HomeAndConstructionBusiness` (dirección, teléfonos, horario, zona,
  logotipo, Instagram), `WebSite`, `Service` en cada servicio, `FAQPage` y `BreadcrumbList`.
- `sitemap.xml`, `robots.txt` (bloquea solo `/api/`), Open Graph y Twitter Card con imagen propia
  en todas las páginas, manifiesto e iconos.
- Rendimiento: páginas estáticas, fuentes propias sin peticiones externas, JavaScript de
  animación cargado bajo demanda (ver sección 7).
- Contenido pensado para búsquedas locales reales (tabla de palabras clave en el documento de
  estrategia) **sin inventar localidades**: solo Humanes de Madrid y Madrid.
- Pendiente fuera de la web: unificar la dirección en Google Business Profile, directorios y web
  (ver sección 6) y pedir reseñas a clientes reales.

## 6. Datos y credenciales que debe aportar el cliente

**Imprescindible antes de publicar**

1. **Buzón para recibir solicitudes y su configuración SMTP** (servidor, puerto, usuario y
   contraseña de una cuenta del dominio, p. ej. `web@closehermetic.es`), o una cuenta de Resend con
   el dominio verificado. Sin esto la web funciona, pero las solicitudes se derivan a WhatsApp y
   teléfono.
2. **NIF del titular** (aviso legal y privacidad; aparece resaltado como `[PENDIENTE]`).
3. **Proveedores** para la política de privacidad: hosting y correo (y CRM si se usa el webhook).
4. **Plazos de conservación** de las solicitudes (propuesto: 1 año).
5. **Acceso al DNS** del dominio para publicar y corregir el certificado de `www`.

**Para sacarle todo el partido**

6. **Fotos de trabajos reales** (idealmente antes y después), con localidad y servicio. Es lo que
   más va a mejorar la conversión. Se añaden en `data/projects.ts`.
7. **Número de WhatsApp** confirmado (ahora se usa el 635 474 582).
8. **Nombre exacto de la calle** («Gran Canarias» o «Gran Canaria») tal como figura en Google
   Business Profile, para unificarlo en todas partes.
9. **Municipios a los que os desplazáis**, para ampliar las zonas de servicio sin inventarlas.
10. **Testimonios reales con permiso** o enlace a las reseñas de Google.
11. Validar el **proceso de trabajo** (6 pasos), los **colores de aluminio** habituales y el
    detalle técnico de cada servicio (motorización, tipos de vidrio, trabajos de cerrajería).
12. **Logotipo original** en vector (AI, EPS, SVG o PDF), si existe. El actual se ha redibujado a
    partir de la imagen de Instagram y coincide con ella, pero conviene usar el archivo maestro.
13. Opcional: ID de Google Analytics 4 y URL de calendario de llamadas.

Para localizar todos los puntos en el código: `grep -rn PENDIENTE data components app`.

## 7. Pruebas realizadas

**Build y código**

- `tsc --noEmit` sin errores · `next build` sin errores ni avisos · `npm audit`: 0 vulnerabilidades.

**Conversión: los datos llegan a su destino** (servidor SMTP y webhook de prueba locales)

| Prueba | Resultado |
|---|---|
| Asistente completo en escritorio y en móvil (con foto adjunta) | ✅ Email al equipo con adjunto y *reply-to* del cliente, webhook con todos los campos, acuse al cliente |
| Asistente precargado desde techos móviles con 80 % | ✅ Servicio y apertura preseleccionados |
| Formulario de contacto con adjunto | ✅ Email + webhook + acuse |
| «Que me llaméis» en móvil | ✅ Email + webhook |
| Sin consentimiento / teléfono o email inválidos / petición vacía | ✅ Rechazado (422) con mensajes claros |
| Bot que rellena el campo trampa | ✅ Respuesta neutra, no se envía nada |
| Sin ningún canal configurado | ✅ 503 `not_configured` y el visitante ve WhatsApp, teléfono y email (no se simula el envío) |
| Webhook con secreto | ✅ Llega `Authorization: Bearer …` |

**Navegación, dispositivos y accesibilidad** (Chromium con Playwright)

- 14 rutas × 3 anchos (1440, 820 y 390 px): sin errores de consola, sin desbordamiento horizontal,
  un H1 por página, sin saltos de encabezado, todas las imágenes con `alt`, todos los botones y
  enlaces con nombre accesible, 0 enlaces internos rotos. (La 404 registra su propio código 404,
  que es lo esperado.)
- Teclado: el primer Tab va a «Saltar al contenido»; las opciones del asistente se eligen con
  teclado; el foco pasa al título de cada paso solo cuando el visitante cambia de paso; el menú
  móvil bloquea el scroll, se cierra con Escape y devuelve el foco.
- `prefers-reduced-motion`: todo el contenido visible sin animaciones.
- Cookies con analítica activada: **ninguna petición a Google ni cookie `_ga` antes de aceptar**;
  al aceptar se carga; al rechazar no; la elección se recuerda.
- Contrastes de color comprobados (≥ 4,5:1 en texto normal; el rojo de marca se ha ajustado a
  `#c72a22` en botones y a `#f47a70` para texto sobre fondo oscuro).

**Lighthouse** (móvil con limitación de CPU y red simulada / escritorio)

| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO |
|---|---|---|---|---|
| Inicio | 100 / 100 | 100 / 100 | 100 / 100 | 100 / 100 |
| Servicios | 99 / 100 | 100 / 100 | 100 / 100 | 100 / 100 |
| Pérgolas bioclimáticas | 100 / 100 | 100 / 100 | 100 / 100 | 100 / 100 |
| Techos móviles | 100 / 99 | 100 / 100 | 100 / 100 | 100 / 100 |
| Cortinas de cristal | 100 / 99 | 100 / 100 | 100 / 100 | 100 / 100 |
| Cerrajería metálica | 100 / 100 | 100 / 100 | 100 / 100 | 100 / 100 |
| Proyectos | 99 / 100 | 100 / 100 | 100 / 100 | 100 / 100 |
| Nosotros | 99 / 100 | 100 / 100 | 100 / 100 | 100 / 100 |
| Contacto | 99 / 100 | 97 / 100 | 100 / 100 | 100 / 100 |
| Preparar mi presupuesto | 100 / 100 | 100 / 100 | 100 / 100 | 100 / 100 |
| Aviso legal | 100 / 100 | 100 / 100 | 100 / 100 | 100 / 100 |
| Política de privacidad | 100 / 100 | 100 / 100 | 100 / 100 | 100 / 100 |
| Política de cookies | 100 / 100 | 100 / 100 | 100 / 100 | 100 / 100 |

LCP en móvil: 0,8-0,9 s · CLS: 0 en todas las páginas · TBT en móvil: 50-130 ms. En Contacto (móvil, 97) Lighthouse marca el segundo teléfono como objetivo táctil «tapado»: es la barra fija de Llamar/WhatsApp/Presupuesto superpuesta en la primera pantalla de la prueba, no un problema de tamaño.

Errores encontrados y corregidos durante las pruebas: resumen del asistente mal alineado en
escritorio, tabla de cookies que desbordaba en móvil, imagen social ausente en subpáginas, contraste
insuficiente del naranja sobre gris (sustituido por el rojo de marca ajustado), campo de archivo
sin etiqueta, dibujo con `aria-label` sin rol, enlace del logotipo con nombre accesible incoherente, animación de entrada que
retrasaba el LCP en móvil (3,3 s → 0,9 s) y foco robado al cargar el asistente.

## 8. Revisión final desde cinco perfiles de usuario

**1. Propietaria de un chalet en Humanes que quiere usar el patio en invierno (escritorio)**
Llega por «pérgola bioclimática Humanes». Ve en el titular qué se hace y dónde, entiende la
diferencia entre pérgola, techo móvil y cortinas en el bloque de servicios, juega con las lamas y
lee las dudas frecuentes (precio, mantenimiento, lluvia). El asistente le pregunta lo que sabe
contestar y le deja decir «no sé las medidas».
*Fricción detectada:* echa en falta fotos de trabajos reales → mitigado con el estado vacío que
lleva a Instagram y a pedir ejemplos por WhatsApp; **se resuelve del todo con las fotos del cliente**.

**2. Joven que viene de Instagram desde el móvil, con prisa**
Entra en la portada, tiene a mano la barra Llamar · WhatsApp · Presupuesto. Hace el asistente con
el pulgar (botones grandes, barra de progreso, botón Continuar fijo abajo), adjunta fotos desde la
galería (se comprimen solas) y recibe un número de referencia y un email de confirmación.
*Fricción detectada:* ninguna bloqueante. Lighthouse móvil ≥ 95 en rendimiento.

**3. Persona mayor, con baja visión, que navega con teclado y zoom**
Textos de 17-18 px, alto contraste, foco visible en rojo, enlace para saltar al contenido,
mensajes de error junto a cada campo y anunciados al lector de pantalla, sin animaciones si lo
tiene configurado en el sistema. El teléfono está siempre visible para quien prefiere llamar.
*Fricción corregida:* el asistente movía el foco al cargar; ahora solo lo hace al cambiar de paso.

**4. Hostelero de Madrid que quiere cerrar la terraza del bar**
Encuentra «Hostelería» como tipo de espacio en techos móviles, cortinas y pérgolas; en el
asistente puede indicar plazo («lo antes posible») y comentar si hay comunidad de vecinos o
licencias. Puede pedir que le llamen en una franja concreta.
*Pendiente:* si la empresa trabaja habitualmente con hostelería, un proyecto real de ese tipo en
la galería sería el mejor argumento.

**5. Administrador de fincas que busca una puerta y rejas para una comunidad**
Va a cerrajería metálica: ve los tipos de trabajo (puertas, rejas, barandillas, vallados,
estructuras, forja), puede elegir varios a la vez en el asistente y adjuntar un plano en PDF.
Encuentra el aviso legal con el titular y la dirección física con taller, lo que da confianza.
*Pendiente:* el NIF en el aviso legal (dato que algunos administradores verifican).

## 9. Qué queda pendiente

1. Datos y credenciales de la sección 6 (imprescindibles los puntos 1-5).
2. **Despliegue**: crear el proyecto en el hosting (recomendado Vercel), configurar las variables,
   apuntar el DNS de `closehermetic.es` y `www`, comprobar el certificado de ambos y hacer un envío
   real de prueba al buzón del cliente.
3. Dar de alta el sitemap en Google Search Console y Bing Webmaster Tools.
4. Unificar nombre, dirección y teléfono en Google Business Profile y directorios.
5. Cargar los primeros proyectos con fotos propias y, cuando haya permiso, testimonios.
6. Lighthouse en producción (las cifras de este informe se han medido en local).

## 10. Rediseño visual (segunda versión)

La primera versión se percibía plana: bloques de color lisos y dibujos de línea fina. Sin fotos
propias del cliente, el impacto visual se ha conseguido con ilustración y materia, nunca con fotos
de catálogo:

- **Hero con escena ilustrada a color** (`components/drawings/TerraceScene.tsx`): una terraza con
  pérgola bioclimática en cuatro tiempos (sol, lluvia, frío y noche). Las lamas giran, el agua
  baja por la estructura y en frío se cierran las cortinas de cristal. Avanza sola mientras está
  en pantalla y se detiene al elegir un tiempo; con «reducir movimiento» no avanza. Lleva la
  etiqueta «Ilustración · así funciona».
- **Cinta roja de especialidades** en movimiento bajo el hero (decorativa, `aria-hidden`).
- **Servicios como fichas que se apilan** al hacer scroll (tablet y escritorio), cada una con su
  color, su material y sus aplicaciones. En móvil van una tras otra.
- **Sección «Aluminio + Hierro»** con texturas de aluminio cepillado y hierro de forja.
- **Bloque de trabajos** con acceso destacado a Instagram mientras no haya fotos propias.
- Grano sutil en los fondos oscuros y titulares más grandes.

Optimización por dispositivo:

- Los dibujos que en escritorio se animan al pasar el cursor ahora también se animan solos al
  entrar en pantalla, así que en móvil y tablet se ven en movimiento.
- En monitores de 1600 px o más el contenido se ensancha y, desde 1800 px, toda la tipografía
  escala para no quedar pequeña.
- Móviles de 320 px: logotipo compacto, botones que pueden partir línea y rejillas que no se
  desbordan. Revisadas 13 páginas en 7 anchos (320, 390, 768, 1024, 1440, 1920 y 2560 px) sin
  desbordamiento horizontal.
- La entrada del hero solo usa movimiento (sin opacidad), para no retrasar el LCP.

Lighthouse en local tras el rediseño (portada): móvil 99 de rendimiento (LCP 1,1 s, CLS 0) y
escritorio 100; accesibilidad, buenas prácticas y SEO 100 en ambos.

En cuanto el cliente facilite fotos de sus trabajos (por ejemplo, las de Instagram en alta
resolución), se cargan en `data/projects.ts` y la portada pasa a mostrar la galería real.

## 11. Tercera versión: ilustraciones en toda la web y proyectos reales

Se llevó el estilo ilustrado del hero al resto de secciones:

- **Servicios:** cada servicio tiene su propia escena animada a color (pérgola con lamas que
  giran, techo móvil que se abre bajo la lluvia, cortina de cristal que se pliega y puerta de
  forja que se abre). Las tarjetas de la portada se apilan al hacer scroll.
- **Configurador de techo móvil** redibujado a color, con la misma lógica de apertura.
- **«Cómo trabajamos»:** una sola ilustración que se construye paso a paso mientras se
  avanza por la lista (WhatsApp, opciones, medición, presupuesto, taller, instalación).
- **Aluminio y hierro:** perfil de aluminio extruido y voluta de forja dibujados.
- **CTA final** con la escena nocturna de la terraza.
- Franja roja en movimiento bajo el hero.

Proyectos: se incorporaron 3 trabajos reales sacados del Instagram de la empresa
(`data/projects.ts`, fotos en `public/proyectos/`, notas en `docs/proyectos-instagram.md`).
La portada los muestra junto a un acceso a Instagram, y `/proyectos` y sus fichas funcionan.

**Revisar con el cliente antes de la web definitiva:** los municipios y años (Getafe 2026,
Fuenlabrada 2024, Madrid 2024) son provisionales para la maqueta. La publicación del proyecto de
Getafe lleva el hashtag #Alcorcon, así que hay que confirmar la ubicación.

Lighthouse en local tras esta versión (portada): móvil 98/100/100/100 (LCP 1,2 s, CLS 0) y
escritorio 100 en las cuatro categorías.
