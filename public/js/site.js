(function () {
  // Menú móvil
  var b = document.getElementById('mb'), n = document.getElementById('menu');
  if (b && n) {
    b.addEventListener('click', function () { var o = n.classList.toggle('open'); b.setAttribute('aria-expanded', o); });
    n.addEventListener('click', function (e) { if (e.target.tagName === 'A') { n.classList.remove('open'); b.setAttribute('aria-expanded', false); } });
  }

  // Capturas del producto: miniaturas
  document.querySelectorAll('[data-visor]').forEach(function (v) {
    var main = v.querySelector('.frame > img'), label = v.querySelector('.frame .bar span');
    v.querySelectorAll('.thumbs button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        v.querySelectorAll('.thumbs button').forEach(function (x) { x.classList.remove('on'); });
        btn.classList.add('on');
        main.classList.add('fade');
        var next = new Image();
        next.onload = function () { main.src = btn.dataset.src; main.alt = btn.dataset.alt; label.textContent = btn.dataset.label; main.classList.remove('fade'); };
        next.src = btn.dataset.src;
      });
    });
  });

  // Solicitar demo: preselecciona el producto (?demo=slug)
  var sel = document.getElementById('interes'), q = new URLSearchParams(location.search).get('demo');
  var sinTilde = function (t) { return t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); };
  if (sel && q) Array.prototype.forEach.call(sel.options, function (o) { if (sinTilde(o.text).indexOf('· ' + sinTilde(q)) > -1) sel.value = o.text; });

  // Formulario de contacto: envía a admin@iskonex.com (FormSubmit); si falla, ofrece el correo directo
  var form = document.getElementById('form'), status = document.getElementById('status');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.className = 'status';
    if (!form.checkValidity()) { status.textContent = 'Revisa nombre, correo, mensaje y la autorización de datos.'; status.classList.add('err'); form.reportValidity(); return; }
    var btn = form.querySelector('button[type=submit]');
    btn.disabled = true; status.textContent = 'Enviando…';
    var data = {}; new FormData(form).forEach(function (v, k) { data[k] = v; });
    fetch('https://formsubmit.co/ajax/admin@iskonex.com', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data)
    }).then(function (r) {
      // Solo se da por enviado si el servicio confirma de forma explícita. Una respuesta vacía, ambigua,
      // con error o que pide activar el formulario NO cuenta como envío.
      return r.json().then(function (j) {
        var confirmado = r.ok && (j.success === true || j.success === 'true') && !/activ/i.test(String(j.message || ''));
        if (!confirmado) throw new Error('sin confirmación');
      });
    })
      .then(function () { form.reset(); status.textContent = 'Mensaje enviado. Te responderemos pronto.'; status.classList.add('ok'); })
      .catch(function () {
        var body = encodeURIComponent(data.mensaje + '\n\n— ' + data.nombre + (data.empresa ? ' · ' + data.empresa : '') + '\n' + data.email + ' ' + (data.telefono || ''));
        status.innerHTML = 'No se pudo enviar desde aquí. <a href="mailto:admin@iskonex.com?subject=Contacto%20desde%20iskonex.com&body=' + body + '">Escríbenos por correo</a>.';
        status.classList.add('err');
      })
      .then(function () { btn.disabled = false; });
  });
})();
