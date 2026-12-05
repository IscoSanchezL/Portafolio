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

  var sinTilde = function (t) { return t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); };
  var params = new URLSearchParams(location.search);

  // Enlaces antiguos: /contacto/?demo[=producto] ahora vive en /demostracion/
  if (location.pathname.indexOf('/contacto') === 0 && params.has('demo')) {
    var antiguo = params.get('demo');
    location.replace('/demostracion/' + (antiguo ? '?producto=' + encodeURIComponent(antiguo) : ''));
    return;
  }

  // Demostración: el producto se elige con los logos o con la lista, y se conserva el de ?producto=slug
  var sel = document.getElementById('interes'), elige = document.querySelectorAll('.elige a[data-producto]');
  var marcar = function () {
    var opt = sel && sel.selectedOptions[0], slug = opt ? opt.getAttribute('data-slug') : null;
    elige.forEach(function (a) { if (a.getAttribute('data-producto') === slug) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  };
  if (sel && elige.length) {
    var q = params.get('producto');
    if (q) Array.prototype.forEach.call(sel.options, function (o) { if (o.getAttribute('data-slug') && sinTilde(o.getAttribute('data-slug')) === sinTilde(q)) sel.value = o.value || o.text; });
    marcar();
    sel.addEventListener('change', marcar);
    elige.forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        Array.prototype.forEach.call(sel.options, function (o) { if (o.getAttribute('data-slug') === a.getAttribute('data-producto')) sel.value = o.value || o.text; });
        marcar();
        if (window.matchMedia('(max-width: 1000px)').matches) { var f = document.getElementById('formulario'); if (f) f.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      });
    });
  }

  // Formulario de contacto: envía a admin@iskonex.com (FormSubmit); si falla, ofrece el correo directo
  var form = document.getElementById('form'), status = document.getElementById('status');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.className = 'status';
    if (!form.checkValidity()) { status.textContent = 'Revisa los campos obligatorios y la autorización de datos.'; status.classList.add('err'); form.reportValidity(); return; }
    var btn = form.querySelector('button[type=submit]');
    btn.disabled = true; status.textContent = 'Enviando…';
    var data = {}; new FormData(form).forEach(function (v, k) { data[k] = String(v).slice(0, 4000); });
    // Trampa para robots: si el campo oculto viene lleno, no se envía nada y se responde igual que un envío normal
    if (data._honey) { form.reset(); status.textContent = form.dataset.ok || 'Mensaje enviado. Te responderemos pronto.'; status.classList.add('ok'); btn.disabled = false; return; }
    // Asunto propio de cada formulario (contacto o demostración) para distinguirlos en la bandeja
    if (form.dataset.campoAsunto && data[form.dataset.campoAsunto]) data._subject = form.dataset.asunto + ' · ' + data[form.dataset.campoAsunto];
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
      .then(function () { form.reset(); status.textContent = form.dataset.ok || 'Mensaje enviado. Te responderemos pronto.'; status.classList.add('ok'); marcar(); })
      .catch(function () {
        var body = encodeURIComponent(data.mensaje + '\n\n— ' + data.nombre + (data.empresa ? ' · ' + data.empresa : '') + '\n' + data.email + ' ' + (data.telefono || ''));
        // Se arma con nodos del DOM (sin innerHTML) para que nada de lo escrito por el usuario se interprete como código
        var enlace = document.createElement('a');
        enlace.href = 'mailto:admin@iskonex.com?subject=' + encodeURIComponent(data._subject || 'Contacto desde iskonex.com') + '&body=' + body;
        enlace.textContent = 'Escríbenos por correo';
        status.textContent = 'No se pudo enviar desde aquí. ';
        status.appendChild(enlace); status.appendChild(document.createTextNode('.'));
        status.classList.add('err');
      })
      .then(function () { btn.disabled = false; });
  });
})();
