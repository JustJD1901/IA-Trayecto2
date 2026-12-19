# Prueba del asistente publicado

**Asistente integral de salud · Riwi · Semana 3**

- **Despliegue** · Vercel informó el estado `READY` para producción, con el commit `7d49e63` de `main`. [Asistente publicado](https://ia-trayecto2-maquetacionasistenteia.vercel.app/)
- **Interfaz** · Inicio mostró Consultar síntomas, Atención humana, Fuentes de información y el chat. La navegación de Farmacias ya no aparece.
- **Evidencia de las rondas** · Los dos registros de OpenRouter Playground están publicados en la carpeta `docs/`. [Documentación del repositorio](https://github.com/JustJD1901/IA-Trayecto2/tree/main/maquetacionAsistenteIA/docs)

## Consulta enviada desde la página

> Caso ficticio: antes de una consulta por congestión nasal, ¿qué información sobre los síntomas conviene organizar para contarle al profesional de salud?

Se usó el mismo texto en los cuatro envíos. El chat cargó el catálogo, permitió elegir modelos gratuitos y mostró un estado de carga durante la consulta.

| Modelo seleccionado | Mensaje mostrado |
|---|---|
| Google Gemma 4 31B (free), seleccionado al abrir la página | «OpenRouter alcanzó un límite de uso. Intenta de nuevo más tarde.» |
| NVIDIA Nemotron 3.5 Lightning (free) | «El modelo gratuito no está disponible en este momento. Puedes seleccionar otra variante gratuita.» |
| NVIDIA Nemotron 3.5 Super VL (free) | «El modelo gratuito no está disponible en este momento. Puedes seleccionar otra variante gratuita.» |
| Recursive Flint 1.1 (free) | «OpenRouter alcanzó un límite de uso. Intenta de nuevo más tarde.» |

Queda pendiente obtener y registrar una respuesta exitosa desde la página publicada. Los resultados del Playground corresponden a las pruebas comparativas de modelos.
