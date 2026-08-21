Hecho: removido reCAPTCHA del frontend.

Cambios realizados:
- Eliminé el widget y el script de reCAPTCHA del index.html.
- Mantengo el campo hidden "secret" con el API_SECRET ya insertado (p4ch3c0-9fT7xqL2mZ).
- Actualicé script.js para que no verifique grecaptcha y envíe el form directamente al Web App URL.

Siguiente paso: pegá aquí tu ACTION_URL (la URL del Web App de Google Apps Script) y hago un commit final reemplazando ACTION_URL_PLACEHOLDER por esa URL para que el formulario funcione.
