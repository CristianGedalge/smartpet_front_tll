# Design: planes y propuesta corporativa

- `publicPlansService` consulta `/pagos/planes/publicos`.
- `LandingPage` incorpora secciones `para-quienes`, `ofrecemos`, `planes` y una FAQ ampliada con `details` nativos.
- Los planes usan tarjetas editoriales con precio, periodo, descripcion y cupos. Cero se presenta como Gratis y los limites nulos como Sin limite.
- Durante carga se muestran tarjetas discretas. Ante error se conserva el contenido corporativo y se invita a consultar el valor desde la app.
- Header y footer incluyen acceso directo a Planes.

