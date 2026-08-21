// script.js - interactividad y envío del formulario a Google Apps Script Web App via iframe

document.addEventListener('DOMContentLoaded', function(){
  const nav = document.getElementById('mainNav');
  const toggle = document.getElementById('navToggle');
  if (toggle) toggle.addEventListener('click', () => {
    if (nav.style.display === 'block') nav.style.display = '';
    else nav.style.display = 'block';
  });

  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Form handling (submit to hidden iframe)
  const form = document.getElementById('contactForm');
  const note = document.getElementById('formNote');
  const submit = document.getElementById('submitBtn');
  const iframe = document.getElementById('hidden_iframe');
  let timeoutId;

  if (!form) return;

  form.addEventListener('submit', function(e){
    e.preventDefault();

    // Ensure grecaptcha is available and validated
    if (typeof grecaptcha === 'undefined') {
      note.textContent = 'reCAPTCHA no cargó. Recarga la página e intenta de nuevo.';
      return;
    }
    const token = grecaptcha.getResponse();
    if (!token) {
      note.textContent = 'Por favor, completa el reCAPTCHA antes de enviar.';
      return;
    }

    submit.disabled = true;
    note.textContent = 'Enviando tu mensaje...';

    // Submit the form to the hidden iframe (action should point to your Web App URL)
    form.submit();

    timeoutId = setTimeout(() => {
      note.textContent = 'Tu mensaje fue enviado. Si no ves confirmación, revisa la conexión.';
      submit.disabled = false;
      form.reset();
      if (typeof grecaptcha !== 'undefined') grecaptcha.reset();
    }, 3000);
  });

  // When the iframe loads, assume the request finished
  if (iframe) {
    iframe.addEventListener('load', function(){
      clearTimeout(timeoutId);
      note.textContent = 'Gracias — tu consulta fue recibida.';
      submit.disabled = false;
      form.reset();
      if (typeof grecaptcha !== 'undefined') grecaptcha.reset();
    });
  }
});
