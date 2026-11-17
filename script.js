(() => {
  document.getElementById('year').textContent = new Date().getFullYear();

  // Número de WhatsApp que recibe los mensajes (formato internacional, solo dígitos, sin "+").
  const WHATSAPP_NUMERO = '595981571001';

  const form = document.getElementById('form');
  const status = document.getElementById('status');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validación de campos obligatorios
    form.querySelectorAll('[required]').forEach((f) => {
      const bad = !f.value.trim() || (f.type === 'email' && !f.checkValidity());
      f.classList.toggle('invalid', bad);
    });
    const firstBad = form.querySelector('.invalid');
    if (firstBad) {
      status.textContent = 'Revisa los campos marcados en naranja.';
      firstBad.focus();
      return;
    }

    // Mensaje con los datos cargados (los asteriscos ponen el título en negrita en WhatsApp)
    const d = new FormData(form);
    const texto = [
      'Hola equipo Recap!, estoy interesado en sus servicios',
      '',
      `*Nombre:* ${d.get('nombre').trim()}`,
      `*Correo:* ${d.get('correo').trim()}`,
      `*Servicio:* ${d.get('servicio')}`,
      `*Mensaje:* ${d.get('mensaje').trim()}`
    ].join('\n');

    const url = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`;

    // Sin la opción "noopener": con ella window.open siempre devuelve null y
    // el código creía que el navegador bloqueó la ventana (redirigía siempre).
    const win = window.open(url, '_blank');
    if (!win) {
      // Ventana emergente bloqueada: se abre en la misma pestaña.
      window.location.href = url;
      return;
    }
    try { win.opener = null; } catch {}
    status.textContent = 'Abriendo WhatsApp. Pulsa "Enviar" allí para completar el mensaje.';
    form.reset();
  });
})();