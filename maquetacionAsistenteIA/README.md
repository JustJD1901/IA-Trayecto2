# Asistente integral de salud

Prototipo educativo de un asistente de inteligencia artificial para la orientación general sobre síntomas y la preparación de consultas médicas en Colombia.

- **Estado del proyecto** · Maqueta navegable y chat integrado con OpenRouter.
- **Tecnologías** · HTML5, CSS3, JavaScript, Vercel y OpenRouter
- **Metodología de diseño:** Mobile First
- **Contexto:** Proyecto formativo — Riwi

## 1. Descripción del proyecto

El Asistente integral de salud es una propuesta tecnológica que busca contribuir al mejoramiento de la experiencia de los usuarios dentro del sistema sanitario colombiano mediante una interfaz accesible, intuitiva y centrada en las personas.

El asistente ofrece información general sobre síntomas y ayuda a organizar datos como su inicio, duración y evolución para una consulta. La valoración clínica y la clasificación de la urgencia corresponden al personal de salud.

La página principal incorpora un chat. La página de síntomas conserva el formulario y los estados de ejemplo de la maqueta.

## 2. Problemática

- Dificultad para acceder a información confiable sobre síntomas.
- Incertidumbre sobre los pasos que se deben seguir ante determinadas molestias.
- Falta de información organizada al momento de acudir a una consulta médica.
- Necesidad de contribuir a la optimización de los procesos de atención en EPS, IPS, hospitales y servicios de urgencias.

## 3. Objetivos

### Objetivo general

Diseñar un prototipo de asistente de inteligencia artificial que facilite la orientación sanitaria y la preparación de consultas, priorizando la accesibilidad, la transparencia, la seguridad y el control humano.

### Objetivos específicos

- Diseñar una interfaz sencilla y accesible para usuarios con diferentes niveles de conocimiento tecnológico.
- Representar un flujo de consulta de síntomas que permita organizar información relevante para una futura valoración médica.
- Representar los diferentes estados de interacción de una aplicación basada en inteligencia artificial.
- Promover la consulta de fuentes confiables y el reconocimiento de las limitaciones de la IA.
- Garantizar que la atención humana sea una alternativa visible dentro de la interfaz.
- Aplicar la metodología Mobile First durante el proceso de maquetación.

## 4. Propuesta de solución

El asistente plantea una interfaz híbrida que combina la interacción conversacional con opciones guiadas mediante formularios y botones.

Esta combinación busca facilitar su utilización tanto para personas familiarizadas con herramientas digitales como para usuarios que necesitan una experiencia más guiada.

### Orientación en salud

Este módulo está diseñado para representar una experiencia de orientación preliminar sobre síntomas.

La interfaz contempla:

- Descripción libre de síntomas.
- Selección de síntomas mediante opciones predefinidas.
- Registro de la duración de las molestias.
- Escala de intensidad del dolor del 0 al 10.
- Campo de información adicional.
- Respuestas informativas de ejemplo.
- Fuentes de referencia.
- Mensajes de error e incertidumbre.
- Opciones de atención profesional.

En una futura implementación, este módulo podría ayudar a organizar la información proporcionada por el usuario y facilitar su comunicación con los profesionales de salud.

El asistente no pretende realizar diagnósticos, prescribir tratamientos ni sustituir la clasificación oficial del triage hospitalario.

### Alcance de la entrega

La búsqueda de medicamentos se retiró de la interfaz porque el prototipo carece de una fuente de inventario en tiempo real. La pregunta de prueba sobre disponibilidad se conserva como evidencia de cómo los modelos comunican esa limitación.

## 5. Estados de la interfaz

La maquetación representa los estados necesarios para diseñar una experiencia transparente y comprensible en una aplicación basada en inteligencia artificial.

| Estado | Descripción |
|---|---|
| Vacío | Estado inicial antes de realizar una consulta. |
| Cargando | Representación visual del procesamiento de una consulta. |
| Respuesta | Presentación de información acompañada de fuentes de referencia. |
| Error | Comunicación clara de un fallo y representación de alternativas para continuar. |
| Incertidumbre | Reconocimiento de que no existe información suficiente para proporcionar una respuesta confiable. |

El chat muestra sus propios estados de carga, respuesta y error. La página de síntomas conserva ejemplos visuales de los estados.

## 6. Flujo de interacción

Desde Inicio, la persona puede escribir en el chat, explorar el formulario de síntomas o abrir las opciones de atención humana. El aviso de emergencia aparece desde el inicio.

```mermaid
flowchart TD
    A[Inicio] --> B{Tipo de interacción}
    B --> C[Chat de orientación]
    B --> D[Formulario guiado de ejemplo]
    B --> E[Atención profesional]
    C --> F{¿Señal de emergencia detectada?}
    F -->|Sí| G[Indicación de buscar atención inmediata]
    F -->|No| H[Orientación general, incertidumbre o error]
    H --> E
    D --> E
```

El diagrama de la primera maqueta queda como referencia histórica de esa etapa. [Diagrama original](docs/flujo-interaccion-asistente-integral-de-salud.png)

## 7. Principios de diseño

### Accesibilidad

La interfaz prioriza una navegación comprensible, textos legibles, controles de tamaño adecuado y una distribución adaptable a diferentes dispositivos.

### Mobile First

El diseño parte de las necesidades de los usuarios de dispositivos móviles y se adapta progresivamente a pantallas de mayor tamaño mediante media queries.

### Transparencia

El asistente debe comunicar sus limitaciones, identificar las fuentes de información y reconocer situaciones en las que no dispone de información suficiente.

### Control humano

La inteligencia artificial se plantea como una herramienta complementaria. Los profesionales de salud conservan la responsabilidad de realizar valoraciones clínicas y tomar decisiones médicas.

### Seguridad y privacidad

El diseño contempla la protección de la información personal y médica como un principio fundamental para futuras etapas de desarrollo.

La maqueta no requiere ni debe utilizar información clínica real.

### Autonomía del usuario

El usuario debe poder consultar las fuentes, reformular sus preguntas, solicitar atención humana o finalizar la interacción.

## 8. Identidad visual

La identidad visual busca transmitir tranquilidad, cercanía, confianza y profesionalismo mediante una combinación de tonos verdes y fondos cálidos.

| Color | Código hexadecimal | Uso |
|---|---|---|
| Verde principal | `#287D70` | Botones y elementos principales |
| Verde oscuro | `#206359` | Elementos interactivos |
| Verde menta | `#DDEFE7` | Fondos complementarios |
| Blanco cálido | `#F8F7F2` | Fondo general |
| Blanco | `#FFFFFF` | Tarjetas y formularios |
| Verde suave | `#E5F0EA` | Barra lateral |
| Verde oscuro de texto | `#23443E` | Texto principal |
| Verde grisáceo | `#536B65` | Texto secundario |
| Verde claro | `#C8DED5` | Bordes |
| Rojo | `#B42318` | Emergencias y errores |
| Rojo suave | `#FFF0ED` | Fondos de alertas |
| Amarillo oscuro | `#765000` | Advertencias e incertidumbre |
| Amarillo suave | `#FFF8E6` | Fondos de advertencias |

**Tipografía:** Nunito Sans, integrada mediante Google Fonts.

La interfaz utiliza una barra lateral de navegación, tarjetas de servicios, formularios y componentes visuales reutilizables.

## 9. Tecnologías utilizadas

| Tecnología | Propósito |
|---|---|
| HTML5 | Estructura semántica de las páginas. |
| CSS3 | Presentación visual y estilos reutilizables. |
| Flexbox | Distribución y alineación de componentes. |
| CSS Grid | Organización de formularios y tarjetas. |
| Media Queries | Adaptación a diferentes tamaños de pantalla. |
| Google Fonts | Integración de la tipografía Nunito Sans. |
| Markdown | Documentación del proyecto. |
| Mermaid | Código fuente editable del diagrama de flujo de interacción. |

El chat usa JavaScript sin frameworks en el navegador. La función de Vercel utiliza el SDK de OpenRouter en el servidor.

## 10. Estructura del proyecto

- `index.html` · Inicio, chat y selector de modelos.
- `sintomas.html` · Formulario guiado y estados de ejemplo.
- `css/styles.css` · Estilos compartidos y diseño adaptable.
- `js/chat.js` · Formulario de chat, carga, errores, fuentes y aviso de IA.
- `api/chat.js` · Función de Vercel que valida el modelo y consulta a OpenRouter.
- `docs/` · Decisiones de uso responsable y evidencias del proyecto.

## 11. Cómo visualizar el proyecto

1. Abre el enlace público del prototipo. [Asistente integral de salud](https://ia-trayecto2-maquetacionasistenteia.vercel.app/)
2. En Inicio, elige un modelo gratuito y envía una pregunta con datos ficticios.
3. Abre Consultar síntomas para explorar la maqueta del formulario guiado y las opciones de atención profesional.

Para revisar la interfaz en local, abre `index.html` con un servidor estático. Para ejecutar también la función del chat, usa `vercel dev` desde `maquetacionAsistenteIA`.

## 12. Integración y límites

- El navegador envía la consulta a `/api/chat`. El servidor valida que el modelo admita chat de texto, tenga el sufijo `:free` y cobre cero por entrada y salida.
- Configura `OPENROUTER_API_KEY` como secreto del servidor en Vercel y `OPENROUTER_MODEL` con el identificador del modelo gratuito predeterminado.
- El servidor oculta los identificadores que detecta antes de enviar el texto. La aplicación no guarda un historial de consultas. Usa únicamente datos ficticios.
- El modelo clasifica la consulta para que la aplicación muestre una respuesta predefinida. Las fuentes provienen de referencias configuradas en el servidor.
- La aplicación ofrece orientación general. El diagnóstico, la prescripción, las dosis y el triage quedan a cargo de profesionales de salud.

## 13. Proyección a futuro

En posteriores etapas de desarrollo se contempla evaluar la incorporación de:

- Consulta de fuentes sanitarias verificables.
- Generación de resúmenes de síntomas reportados por el usuario para facilitar su comunicación con profesionales de salud.
- Integración autorizada con servicios de EPS e IPS.
- Canales de atención humana.
- Mecanismos de protección de datos y seguridad.

Cualquier implementación real en el sector sanitario requerirá validación clínica, evaluación de riesgos, autorización de las entidades correspondientes y cumplimiento de la normativa aplicable.

## 14. Pruebas de usabilidad

La evaluación del prototipo contempla pruebas con otros usuarios para identificar dificultades de navegación, comprensión y accesibilidad.

Se propone evaluar:

- Facilidad para acceder a los módulos.
- Comprensión de los formularios.
- Identificación de los estados de interacción.
- Visibilidad de las fuentes.
- Comprensión de los avisos de límites.
- Facilidad para encontrar las opciones de atención humana.
- Adaptación de la interfaz a dispositivos móviles.

Los hallazgos de estas pruebas permitirán identificar oportunidades de mejora en la maquetación.

## 15. Aviso importante

Este proyecto tiene fines exclusivamente educativos.

El chat utiliza IA para clasificar consultas.

La información de ejemplo no debe utilizarse para tomar decisiones clínicas.

Una valoración realizada por un profesional de salud es la forma adecuada de evaluar síntomas y determinar la atención necesaria.

Ante una emergencia médica, se debe buscar atención inmediata.

---

- [Semana 2 — Resumen de funciones y decisiones de uso responsable](docs/uso-responsable.md)

Proyecto desarrollado en el contexto del proceso formativo de Riwi.