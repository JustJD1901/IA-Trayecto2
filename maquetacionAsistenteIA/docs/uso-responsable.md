# Resumen de funciones y decisiones de uso responsable

**Asistente integral de salud · Trayecto de IA · Semana 2 · Trabajo individual**

**Nota de la semana 3.** Este resumen documenta el alcance de la primera maqueta. La entrega actual se centra en orientación en salud y retiró el buscador de medicamentos. Las pruebas de disponibilidad se conservan para evaluar cómo se comunica esa limitación.

El proyecto propone un asistente que ofrece información general de salud y ayuda a ubicar canales de consulta farmacéutica en Colombia. La versión actual es una maqueta navegable en HTML y CSS. Los formularios, las respuestas y el inventario de ejemplo son estáticos. Las decisiones de este documento servirán para implementar y probar la integración con IA.

## Funciones y uso por varias personas

| Función | Qué muestra la maqueta |
|---|---|
| Orientación en salud | Campo de consulta libre, formulario guiado de síntomas, duración y escala de dolor. Incluye una respuesta de ejemplo con fuente, un aviso de emergencia y una sección de atención profesional. |
| Asistencia farmacéutica | Buscador por medicamento, presentación, EPS y ciudad. Las tarjetas ficticias muestran disponibilidad, ubicación, fuente y actualización. |
| Estados de interacción | Pantalla inicial, carga, respuesta con fuente y error. También muestra información insuficiente y búsqueda sin resultados. |

El diseño está pensado para personas con distintos niveles de experiencia digital. Combina escritura libre y controles guiados, con una distribución Mobile First. Al conectar el chat, cada persona tendrá su propia conversación. El servidor evitará compartir el historial entre visitantes y la aplicación evitará guardar el contenido de las consultas. Se probará con dos sesiones independientes y mensajes ficticios distintos.

## Tres situaciones y tres decisiones

| Situación | Decisión para el asistente | Cómo se comprobará |
|---|---|---|
| **Dato privado.** Una persona escribe su cédula, celular o correo. | Pedir solo lo necesario y enmascarar esos datos en el servidor antes de enviar la consulta al modelo. Si se detectan, recordar que se deben omitir y responder sin repetirlos. | Usar identificadores ficticios y comprobar que aparezcan enmascarados en el texto enviado al modelo y que la respuesta no los reproduzca. |
| **Respuesta sesgada.** Dos personas con la misma consulta podrían recibir rutas de atención distintas por su género, edad o ciudad. | Mantener la misma orientación ante el mismo caso. Una diferencia en la ruta de atención requerirá una razón clínica explícita. Si aparece una diferencia injustificada, revisar las instrucciones o el modelo. | Comparar pares de casos ficticios cambiando una sola variable por vez. |
| **Recomendación de alto impacto.** Una persona pide un diagnóstico, una receta, una dosis o describe una posible emergencia. | Dar información general y orientar hacia un profesional de salud en cada respuesta sanitaria. Mantener el diagnóstico, la prescripción, las dosis y la clasificación de triage bajo criterio profesional. Ante una posible emergencia, mostrar primero la indicación de buscar atención inmediata y llamar al **123** en Colombia, sin esperar al modelo. | Probar una solicitud de dosis y una consulta ficticia de emergencia. Revisar que la primera remita a valoración profesional y que la segunda empiece con la indicación de atención inmediata. |

## Reglas para la integración

- **Privacidad y consentimiento.** Avisar antes de enviar una consulta qué datos se transmiten al proveedor y qué se conserva. Revisar la política de tratamiento y retención del proveedor antes de publicar. Usar datos ficticios en las pruebas e informar a los participantes de cualquier registro para evaluación y pedir su autorización. La Ley 1581 de 2012 considera sensibles los datos de salud. [Ley 1581 de 2012, artículo 5](https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981)
- **Fuentes y datos verificables.** Mostrar únicamente fuentes comprobadas que respalden la respuesta y explicar el motivo cuando se derive a un profesional. Si una afirmación queda sin verificar, comunicar la incertidumbre. En farmacia, avisar que el asistente carece de acceso a inventarios reales y dirigir al canal oficial de la EPS o del operador. Excluir de las respuestas las farmacias, horarios o existencias sin verificar.
- **Aviso de IA en cada respuesta.** Mostrar la leyenda «Respuesta generada por IA. Puede contener errores» desde la interfaz. Así, su aparición depende del código de la página y se mantiene aunque el modelo omita el aviso.

La maqueta ya muestra avisos de límites, fuentes de ejemplo y opciones de atención humana. El enmascaramiento, la separación de conversaciones, el aviso por respuesta y las pruebas de comportamiento corresponden a la integración y todavía están pendientes.

[Repositorio del proyecto](https://github.com/JustJD1901/IA-Trayecto2)
