# Fases 2 y 3 · Estrategia y dirección de arte

## Estrategia

### Posicionamiento

> **El taller de Humanes de Madrid que convierte terrazas, patios y porches en espacio útil todo el año, y que resuelve con el mismo equipo la parte de aluminio y la de hierro.**

### Público objetivo

| Perfil | Qué busca | Qué le convence |
|---|---|---|
| Particular con terraza, ático, patio o porche | Usar el exterior en invierno y verano, protegerse de sol, lluvia y viento | Ver cómo funciona el producto, que le asesoren y un presupuesto claro |
| Cliente que compara presupuestos | Saber qué incluye cada oferta | Explicaciones concretas, interlocutor directo, taller propio |
| Comunidades y hostelería | Cubrir terrazas, cerrar accesos, rejas y puertas | Capacidad técnica en aluminio y cerrajería, respuesta rápida |
| Arquitecto o constructora | Proveedor fiable de cerrajería y cerramientos a medida | Interlocución técnica, envío de planos y documentación |
| Usuario que llega desde Google | Resolver «pérgola bioclimática Madrid», «techo móvil terraza» | Página específica, dudas resueltas, acción clara |

### Propuesta de valor (las cuatro preguntas)

1. **¿Qué consigo?** Una terraza o un patio que puedes usar los doce meses, a medida de tu espacio.
2. **¿Por qué confiar?** Oficina y taller propios en Humanes de Madrid, dirección física y teléfonos directos.
3. **¿Por qué frente a otros?** Aluminio y cerrajería metálica en un mismo equipo; te explicamos cada opción antes de presupuestar.
4. **¿Qué hago para empezar?** Preparar el presupuesto en dos minutos (con fotos), llamar, escribir por WhatsApp o pedir que te llamen.

### Mensajes comerciales

- Hero: «Terrazas y patios que se disfrutan todo el año».
- Diferencial: «Aluminio y hierro, bajo el mismo techo».
- Producto: «Más módulos, más apertura» (techo móvil), «Luz cuando quieres, sombra cuando la necesitas» (pérgola), «Cierra la terraza sin perder las vistas» (cortina de cristal).
- Cierre: «Cuéntanos tu proyecto. Te respondemos con una valoración».

Reglas de copy: sin superlativos vacíos, sin cifras inventadas, sin urgencia artificial, sin guiones largos. Cada CTA tiene una intención y una etiqueta única.

### Arquitectura

```
/                                  Inicio (conversión)
/servicios                         Índice de servicios
/servicios/pergolas-bioclimaticas  Página de servicio
/servicios/techos-moviles          Página de servicio
/servicios/cortinas-de-cristal     Página de servicio
/servicios/cerrajeria-metalica     Página de servicio (incluye forja a medida)
/proyectos                         Galería (se llena desde data/projects.ts)
/proyectos/[slug]                  Ficha de proyecto
/nosotros                          Empresa, taller y forma de trabajar
/presupuesto                       Asistente «Preparar mi presupuesto»
/contacto                          Contacto, solicitud de llamada, formulario con adjuntos
/aviso-legal, /politica-de-privacidad, /politica-de-cookies
404 personalizada
```

### Embudo de conversión

```
Google / Instagram / tarjeta
        │
   Página de servicio o Inicio ──► Entender el producto (dibujo interactivo)
        │                                   │
        ├─► Preparar mi presupuesto (asistente, lead cualificado con fotos)
        ├─► Llamar / WhatsApp (barra móvil fija y cabecera)
        └─► Quiero que me llaméis (nombre + teléfono + franja horaria)
                                            │
                    Email al equipo con todos los datos y adjuntos
                    + acuse de recibo al cliente (si hay email configurado)
```

CTAs por intención (una etiqueta por intención en toda la web):

| Intención | Etiqueta |
|---|---|
| Presupuesto | «Solicitar presupuesto» (cabecera, hero) y «Preparar mi presupuesto» dentro del asistente |
| Ver trabajos | «Conocer nuestros trabajos» |
| Llamada saliente | «Llamar» + número |
| Llamada entrante | «Quiero que me llaméis» |
| WhatsApp | «Escribir por WhatsApp» |
| Dudas | «Resolver mis dudas» (lleva a la FAQ) |

### Estrategia SEO

| Página | Palabra clave principal | Secundarias |
|---|---|---|
| Inicio | cerramientos de terraza Madrid | cerrajería metálica Humanes de Madrid, cerramientos de aluminio Madrid |
| Pérgolas | pérgolas bioclimáticas Madrid | pérgola bioclimática motorizada, pérgola de lamas orientables, precio pérgola bioclimática |
| Techos móviles | techos móviles para terrazas Madrid | techo móvil motorizado, techo corredero terraza, techo móvil hostelería |
| Cortinas | cortinas de cristal Madrid | cerramiento de terraza sin perfiles, acristalamiento de terraza |
| Cerrajería | cerrajería metálica Humanes de Madrid | rejas a medida, puertas metálicas, barandillas, forja a medida |

Intención transaccional en titles y H1. Zona: Humanes de Madrid y Madrid (las únicas confirmadas; no se han añadido municipios no verificados). Datos estructurados: `HomeAndConstructionBusiness` con NAP y horario reales, `Service`, `FAQPage`, `BreadcrumbList` y `WebSite`.

## Dirección de arte

### Concepto: «Plano de taller»

El cliente fabrica e instala a medida. La web habla ese idioma: dibujo técnico, cotas, perfiles de aluminio en sección, tipografía de gran personalidad y un único color de acento tomado del oficio.

### Paleta (validada con WCAG, todas las combinaciones de texto ≥ 4.5:1)

| Token | Hex | Origen | Uso |
|---|---|---|---|
| `ink` | `#1A1D20` | Antracita profunda | Texto, fondos oscuros |
| `graphite` | `#262A2E` | RAL 7016 oscurecido | Superficies sobre oscuro |
| `paper` | `#EDEEEB` | Blanco técnico frío | Fondo de secciones claras |
| `white` | `#F6F6F3` | RAL 9010 | Fondo principal |
| `steel` | `#565C61` / `#A9B0B5` | Aluminio | Texto secundario (claro / oscuro) |
| `minio` | `#B83A14` | Imprimación minio de cerrajería | Acento único: CTAs, cotas |
| `minio-bright` | `#E8673F` | Minio sobre oscuro | Acento sobre fondos oscuros |

### Tipografía

- **Archivo Variable** (eje de anchura 62-125 %). Titulares en ancho expandido y peso 750-800: transmiten estructura y precisión. Texto en anchura normal.
- **IBM Plex Mono** solo para cotas y datos técnicos.
- Ambas autoalojadas (sin peticiones a Google Fonts).

### Estilo fotográfico (para cuando lleguen las fotos)

Luz natural, encuadres frontales o a 3/4 que enseñen la estructura completa, un detalle de unión o perfil por proyecto, y antes/después desde el mismo punto. Nada de fotos de catálogo de fabricante presentadas como propias.

### Componentes

- Esquinas rectas en todo (radio 0): precisión, coherencia con perfiles y chapas.
- Botón primario minio con texto blanco; secundario con borde; flecha que avanza al pasar el cursor; pulsación con desplazamiento de 1 px.
- Tarjetas solo cuando hay jerarquía real; en el resto, líneas y espacio.

### Animación (cada una con un propósito)

| Momento | Qué comunica |
|---|---|
| Hero: lamas de la pérgola que giran con el cursor o solas | Cómo funciona una pérgola bioclimática, en un segundo |
| Configurador de techo móvil (2-5 módulos) | Por qué la apertura es 50, 66, 75 u 80 % |
| Proceso con línea de progreso al hacer scroll | Qué pasa desde que escribes hasta la instalación |
| Revelados de entrada y hover de galería | Jerarquía y respuesta al usuario |

Todo respeta `prefers-reduced-motion`: el contenido aparece en su estado final y las lamas quedan quietas.

### Responsive

Diseño móvil propio: barra inferior fija con Llamar, WhatsApp y Presupuesto; menú a pantalla completa; asistente a una columna con tarjetas grandes; dibujos simplificados; sin efectos de cursor en táctil.
