# Diseño

## Integración

- `PublicLayout` decide si debe renderizar el chatbot según la ruta actual.
- `BusinessChatbot` mantiene el estado local de apertura, conversación, envío y dictado.
- `assistantService` envía hasta doce mensajes recientes al asistente empresarial.
- El dictado usa `SpeechRecognition` o `webkitSpeechRecognition` cuando el navegador lo ofrece. El audio es procesado por el servicio de reconocimiento del navegador y SmartPet recibe únicamente el texto cuando el visitante decide enviarlo.

## Componente

`src/features/chatbot/components/BusinessChatbot.tsx`

- Botón circular fijo en la esquina inferior derecha.
- Panel no modal anclado sobre el botón.
- Encabezado con identidad SmartPet y control de cierre.
- Mensaje introductorio que explica el alcance del asistente.
- Entrada, botón de dictado y botón de envío.
- Estado visible mientras escucha y mensajes comprensibles para permiso rechazado, ausencia de voz o falta de compatibilidad.
- El texto transcrito puede corregirse antes de enviarse.
- Gestión de `Escape` y retorno de foco al control que abrió el panel.

## Rutas

Se muestra en todas las rutas de `PublicLayout`, excepto `/establecimientos`. Las pantallas de autenticación y los paneles de administrador y encargado usan otros layouts y quedan fuera automáticamente.
