# baicpachecoplan

Landing page estática para PACHECO con formulario que guarda envíos en Google Sheets y Drive.

Archivos incluidos:
- index.html
- styles.css
- script.js
- .nojekyll

Instrucciones rápidas para dejarlo funcionando:

1. Reemplaza los placeholders en `index.html`:
   - ACTION_URL_PLACEHOLDER -> pega la URL de tu Web App de Google Apps Script (p. ej. https://script.google.com/macros/s/AKfy.../exec)
   - SITE_KEY_PLACEHOLDER -> pega la site key de reCAPTCHA v2 ("I'm not a robot")
   - API_SECRET_PLACEHOLDER -> pega el API_SECRET que guardaste en Script Properties

2. Asegurate de haber desplegado el Apps Script como Web App (ver instrucciones en el deploy) y de haber puesto en Script Properties:
   - SPREADSHEET_ID = 13IHY3VM7Akwjg2zXiDJrEcz7j9E2PLOxMOvSjjbCkHo
   - RECIPIENT_EMAIL = juanferreyra978@gmail.com
   - API_SECRET = mismo valor que pegues en index.html
   - RECAPTCHA_SECRET = la secret key proporcionada por Google reCAPTCHA
   - (opcional) DRIVE_FOLDER_ID = ID de carpeta en Drive para los .txt

3. Habilitar Google reCAPTCHA para el dominio donde publiques el sitio (o agrega "localhost" para pruebas locales).

4. Activar GitHub Pages si querés el sitio público:
   - En GitHub, entra a Settings → Pages y selecciona la rama `main` y la carpeta `/ (root)` como source.
   - Guarda y espera unos minutos; la URL pública será https://<tu_usuario>.github.io/baicpachecoplan/

5. Prueba en el móvil abriendo la URL pública o sirviendo localmente y usando ngrok.

Si querés, pego los valores ACTION_URL, SITE_KEY y API_SECRET por vos y hago un commit de reemplazo para que quede listo y funcionando de inmediato.
