# Chatbot flotante del sitio empresarial

## Objetivo

Mostrar un acceso flotante al asistente de SmartPet dentro del sitio web empresarial, con consultas escritas o dictadas por voz.

## Requisitos

- Aparecer en las páginas públicas empresariales.
- No aparecer en la landing independiente para establecimientos (`/establecimientos`) ni en los portales autenticados.
- Permitir abrir y cerrar una vista previa del chat.
- Enviar la conversación al asistente empresarial de SmartPet.
- Permitir dictar una consulta con el reconocimiento de voz disponible en el navegador.
- Solicitar acceso al micrófono únicamente cuando el visitante active el dictado.
- Convertir la voz en texto editable y requerir que el visitante pulse enviar para consultar al asistente.
- Mantener disponible la escritura cuando el navegador no admita reconocimiento de voz o el visitante rechace el permiso.
- No enviar ni almacenar archivos de audio en SmartPet.
- Adaptarse a escritorio y móvil sin provocar desbordamiento horizontal.
- Permitir cerrar el panel con su botón o con la tecla `Escape`.
- Exponer etiquetas accesibles y el estado abierto/cerrado en el botón flotante.

## Criterios de aceptación

1. En `/` se muestra un botón flotante de asistencia.
2. Al activarlo aparece un panel con una bienvenida y un campo para consultar al asistente.
3. El panel puede cerrarse y devuelve el foco al botón flotante.
4. En `/establecimientos` no se renderiza el chatbot.
5. La interfaz cabe en una pantalla móvil de 390 px sin desbordamiento horizontal.
6. El frontend compila y pasa ESLint.
7. Al pulsar el micrófono, un navegador compatible solicita permiso y transcribe la consulta en el campo de texto.
8. Rechazar el permiso o usar un navegador incompatible muestra una alternativa comprensible y conserva la entrada escrita.
