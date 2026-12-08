# Fase 1 · Auditoría de Grupo Close Hermetic

Fecha: 08/12/2026 · Preparado por Odisas Lab

## 1. Cómo se ha investigado (y qué no se ha podido ver)

| Fuente | Resultado |
|---|---|
| `https://www.closehermetic.es/` | **Error de certificado.** El certificado SSL solo cubre `closehermetic.es`, no `www`. Cualquier navegador muestra «La conexión no es privada». |
| `https://closehermetic.es/` | **403 Forbidden** (página de error por defecto del hosting, servidor nginx). Desde nuestra conexión no se sirve ninguna web. Puede ser un bloqueo a conexiones de centro de datos o que la web esté caída: hay que comprobarlo desde un navegador normal. |
| Índice de Google/Bing de `closehermetic.es` | Accesible. Hay indexadas la portada, `/contacto/`, `/cortina-cristal/`, `/techo-movil/` y `/aviso-legal/`. El buscador las fecha hace unos 1.360-1.390 días (≈ 3,7 años sin cambios). |
| Instagram `@grupo_closehermetic` | **Requiere iniciar sesión** (redirige al login, HTTP 429). Solo se ha podido leer lo que indexa el buscador del perfil. |

No se han descargado fotografías ni textos literales de testimonios. **Nada de eso se ha inventado** en la nueva web. El logotipo lo facilitó el cliente (captura del perfil de Instagram) y se ha vectorizado para la web.

## 2. Datos verificados de la empresa

Extraídos de las páginas indexadas de la web actual y del perfil de Instagram:

- **Marca:** Close Hermetic / Grupo Close Hermetic (Instagram).
- **Titular (aviso legal):** Francisco Gutiérrez García (nombre comercial y denominación social coinciden: autónomo). NIF no visible.
- **Actividad declarada:** «Empresa de Cerrajería Metálica Madrid · Cerramientos Aluminio». «Empresa especializada en cerrajería metálica y cerramientos con aluminio». «Estamos especializados en acondicionar espacios abiertos».
- **Líneas de producto en el menú:** cortina de cristal, techos móviles y pérgola bioclimática (lamas de aluminio motorizadas).
- **Techos móviles:** presentados como el tipo de cerramiento más demandado; apertura manual o automática; grados de apertura del 50 %, 66 %, 75 % u 80 %; color del aluminio a elegir.
- **Prueba social existente:** un testimonio de un cliente que encargó una pérgola bioclimática para su patio y destaca el cumplimiento de plazos (no se ha podido leer el texto literal ni el nombre).
- **Instagram:** bio sobre construcción y reforma de viviendas y locales y diseño de muebles de forja a medida. Unas 81 publicaciones y ~180 seguidores.
- **Contacto:** C/ Gran Canarias 7, 28970 Humanes de Madrid · 635 474 582 / 638 012 904 · info@closehermetic.es · formulario y WhatsApp.
- **Horario:** oficina L-J 8:00-18:00 y V 7:30-15:00 · **taller** L-J 7:30-18:00 y V 7:30-15:00.

## 3. Diagnóstico

### Problemas críticos (cuestan clientes hoy)

1. **La web no se puede visitar con garantías.** `www` da error de seguridad y el dominio raíz devuelve 403. Un cliente que llega desde Google o desde la tarjeta de visita ve un aviso de peligro o una página de error. Es la peor señal de confianza posible para una empresa que vende seguridad (cerrajería) y cierres herméticos.
2. **Contenido congelado desde hace ~3,7 años.** Sin trabajos recientes visibles en la web, mientras Instagram sí tiene actividad.
3. **Sin captación estructurada.** Formulario genérico, sin forma de enviar fotos o medidas, sin solicitar llamada, sin cualificar el proyecto.
4. **Posicionamiento confuso.** El título mezcla «cerrajería metálica» y «cerramientos de aluminio» sin explicar qué gana el cliente. «Close Hermetic» en inglés no dice nada en búsquedas locales.

### Problemas de SEO

- Calle publicada como «Gran Canarias»; en los directorios de empresas del Polígono Los Llanos aparece como **«Calle Gran Canaria»**. El nombre, dirección y teléfono (NAP) deben coincidir exactamente con la ficha de Google Business Profile.
- Solo 3 páginas de servicio, sin contenido específico por intención de búsqueda (precio, tipos, dudas).
- Sin datos estructurados conocidos, sin sitemap ni robots accesibles (404).

### Puntos fuertes reales (para construir encima)

- **Taller propio en Humanes de Madrid**, con horario de taller desde las 7:30. Es una prueba de solidez que las webs de intermediarios no pueden ofrecer.
- **Dos oficios bajo un mismo techo:** aluminio (cerramientos) y hierro/acero (cerrajería). Pueden resolver un espacio completo (estructura, cerramiento, barandilla, puerta) con un solo proveedor.
- **Productos de ticket medio-alto y alta demanda** en Madrid: pérgolas bioclimáticas, techos móviles y cortinas de cristal.
- **Contacto muy directo:** dos móviles, WhatsApp y horario amplio.
- **Material visual en Instagram** (81 publicaciones) que puede alimentar la galería en cuanto el cliente lo facilite en alta resolución.

## 4. Competencia y oportunidad

El buscador devuelve para estas búsquedas a instaladores y distribuidores de Madrid (cerramientos y pérgolas en Boadilla, Móstoles, Arroyomolinos, cristalerías con blog de precios, cerrajerías metálicas con catálogos de rejas y vallados). Patrones comunes:

- Webs de plantilla con fotos de catálogo del fabricante, iguales entre competidores.
- Listados de productos sin explicar qué problema resuelve cada uno.
- Formularios de «pide presupuesto» sin cualificar.
- Mucho contenido genérico de precios.

**Oportunidad de diferenciación:**

1. **Explicar el producto mejor que nadie** con dibujo técnico propio e interactivo (cómo giran las lamas, por qué un techo móvil abre un 50 % o un 80 %). Convierte la duda técnica en confianza.
2. **Asistente de presupuesto con fotos**: el cliente envía medidas aproximadas y fotos desde el móvil en dos minutos; la empresa recibe un lead cualificado.
3. **«Aluminio y hierro, un solo equipo»** como posicionamiento: pocos competidores combinan cerramientos y cerrajería metálica.
4. **SEO local honesto** desde Humanes de Madrid, con páginas por servicio y datos estructurados completos.

## 5. Datos que debe aportar el cliente

Están marcados en el código como `PENDIENTE` y resumidos en `docs/04-informe-final.md`:

- Logotipo original (SVG o PNG grande).
- Fotografías de trabajos (ideal: 3-6 por proyecto, con antes/después si existen), del taller y del equipo.
- Testimonios reales con nombre y permiso, o enlace a la ficha de Google.
- NIF para el aviso legal.
- Confirmar el número de WhatsApp, las zonas de servicio y el alcance exacto de cerrajería, forja y reformas.
- Confirmar nombre oficial de la calle («Gran Canaria» o «Gran Canarias») y que coincide con Google Business Profile.
- Credenciales de correo (SMTP) o webhook para recibir las solicitudes, y opcionalmente un calendario (Cal.com o Calendly) y Google Analytics.
