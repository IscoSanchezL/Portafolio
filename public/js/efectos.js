/* Efectos visuales ISKONEX (mejora progresiva). Sin dependencias; compatible con la política de contenido (solo CSSOM, nada incrustado).
   Todo lo que se mueve respeta «reducir movimiento». Si este archivo no carga, el sitio se ve y funciona igual. */
(function () {
  'use strict';
  var d = document, root = d.documentElement;
  var reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fino = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var hayIO = 'IntersectionObserver' in window;
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };

  /* ---------- 0. clips de producto: quietos con «reducir movimiento»; en pausa fuera de pantalla ---------- */
  $$('video.clip').forEach(function (v) {
    if (reducir) { v.autoplay = false; v.pause(); return; }
    if (!hayIO) return;
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause();
      });
    }).observe(v);
  });

  /* ---------- 1. barra de progreso de lectura y barra compacta ---------- */
  var progreso = d.createElement('div'); progreso.className = 'progreso'; progreso.setAttribute('aria-hidden', 'true'); d.body.appendChild(progreso);
  var cab = d.querySelector('header.top'), mini = null;
  if (cab) {
    mini = d.createElement('div'); mini.className = 'mini'; mini.setAttribute('aria-hidden', 'true');
    // se construye con nodos del DOM (sin innerHTML)
    var el = function (tag, attrs, hijos) {
      var n = d.createElement(tag); Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
      (hijos || []).forEach(function (h) { n.appendChild(typeof h === 'string' ? d.createTextNode(h) : h); }); return n;
    };
    var logoAttrs = { alt: '', width: '139', height: '26', loading: 'lazy', decoding: 'async' };
    var nav = el('nav', { class: 'mini-nav' }, $$('#menu a:not(.solo-movil)').map(function (a) {
      var at = { href: a.getAttribute('href'), tabindex: '-1' }; if (a.getAttribute('aria-current')) at['aria-current'] = 'page';
      return el('a', at, [a.textContent]);
    }));
    mini.appendChild(el('div', { class: 'mini-in' }, [
      el('a', { href: '/', tabindex: '-1' }, [
        el('img', Object.assign({ class: 'on-light', src: '/brand/ISKONEX_horizontal_color.svg' }, logoAttrs)),
        el('img', Object.assign({ class: 'on-dark', src: '/brand/ISKONEX_horizontal_blanco-fondo-oscuro.svg' }, logoAttrs))]),
      nav,
      el('a', { class: 'btn primary sm', href: '/demostracion/', tabindex: '-1' }, ['Solicitar demo'])]));
    d.body.appendChild(mini);
    if (hayIO) new IntersectionObserver(function (es) { mini.classList.toggle('visible', !es[0].isIntersecting); }).observe(cab);
  }
  var pendiente = false;
  var pintarProgreso = function () {
    pendiente = false;
    var max = root.scrollHeight - window.innerHeight;
    progreso.style.setProperty('--p', max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)).toFixed(4) : 0);
  };
  window.addEventListener('scroll', function () { if (!pendiente) { pendiente = true; window.requestAnimationFrame(pintarProgreso); } }, { passive: true });
  pintarProgreso();

  /* ---------- 2. aparición al hacer scroll ---------- */
  if (!reducir && hayIO) {
    var grupos = ['.grid-prod', '.sectores', '.confianza ul', '.pilares', '.beneficios', '.compromisos', '.tres', '.cuatro', '.pasos-lista', '.datos', '.dos-col', '.lista-fun'];
    var sueltos = ['.sec-head', '.visor', '.frame', '.caja-form', '.faq', '.bloque-info', '.pipeline', '.modelo', '.estrecho > p'];
    var objetivos = [];
    var fuera = function (el) { return el.closest('.hero, .p-hero, .sec.primera, header, footer, .mini'); };
    grupos.forEach(function (g) { $$(g).forEach(function (grp) { if (fuera(grp) || grp.classList.contains('baraja')) return; Array.prototype.forEach.call(grp.children, function (h, i) { h.style.setProperty('--d', Math.min(i, 5) * 80 + 'ms'); objetivos.push(h); }); }); });
    sueltos.forEach(function (s) { $$(s).forEach(function (el) { if (!fuera(el) && objetivos.indexOf(el) < 0 && !objetivos.some(function (o) { return o.contains(el); })) objetivos.push(el); }); });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target; io.unobserve(el); el.classList.add('visto');
        // al terminar se quita la clase: el elemento vuelve a sus estilos normales (hover, etc.)
        window.setTimeout(function () { el.classList.remove('reveal', 'visto'); el.style.removeProperty('--d'); }, 1300 + (parseInt(el.style.getPropertyValue('--d'), 10) || 0));
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    objetivos.forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  }

  /* ---------- 3. cifras que cuentan hacia arriba ---------- */
  if (!reducir && hayIO) {
    $$('.datos b').forEach(function (b) {
      var m = b.textContent.match(/^(\d+)([\s\S]*)$/); if (!m) return;
      var fin = parseInt(m[1], 10), resto = m[2], original = b.textContent;
      b.textContent = '0' + resto;
      var o = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) return; o.disconnect();
        var t0 = null, dur = 1100;
        var paso = function (t) {
          if (t0 === null) t0 = t;
          var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
          b.textContent = k < 1 ? Math.round(fin * e) + resto : original;
          if (k < 1) window.requestAnimationFrame(paso);
        };
        window.requestAnimationFrame(paso);
      }, { threshold: 0.6 });
      o.observe(b);
    });
  }

  /* ---------- 4. foco de luz que sigue al puntero + inclinación suave ---------- */
  var SEL = '.card-prod,.pilar,.beneficio,.tarj,.compromisos li,.datos li';
  if (fino) {
    d.addEventListener('pointermove', function (e) {
      var t = e.target.closest ? e.target.closest(SEL) : null; if (!t) return;
      var r = t.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      t.style.setProperty('--mx', x + 'px'); t.style.setProperty('--my', y + 'px');
      if (!reducir && t.classList.contains('card-prod')) {
        t.style.setProperty('--ry', ((x / r.width - 0.5) * 6).toFixed(2) + 'deg');
        t.style.setProperty('--rx', (-(y / r.height - 0.5) * 5).toFixed(2) + 'deg');
      }
    }, { passive: true });
    d.addEventListener('pointerout', function (e) {
      var t = e.target.closest ? e.target.closest('.card-prod') : null;
      if (t && !t.contains(e.relatedTarget)) { t.style.setProperty('--rx', '0deg'); t.style.setProperty('--ry', '0deg'); }
    }, { passive: true });
  }

  /* ---------- 5. red de conexiones de la portada ---------- */
  $$('.red-hero').forEach(function (cv) {
    if (!cv.getContext) return;
    var ctx = cv.getContext('2d'), hero = cv.parentNode;
    var W = 0, H = 0, dpr = 1, nodos = [], color = 'rgb(10,124,251)', puntero = null, activo = false, ultimo = 0, enPantalla = true;
    var leerColor = function () { color = window.getComputedStyle(cv).color || color; };
    var rgba = function (a) { return color.replace('rgb(', 'rgba(').replace(')', ',' + a + ')'); };
    var crear = function () {
      var n = Math.max(22, Math.min(80, Math.round(W * H / 15000))); nodos = [];
      for (var i = 0; i < n; i++) nodos.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4, r: 1.6 + Math.random() * 1.9 });
    };
    var medir = function () {
      var r = hero.getBoundingClientRect(); W = Math.round(r.width); H = Math.round(r.height); if (!W || !H) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2); cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      leerColor(); crear(); pintar();
    };
    var pintar = function () {
      ctx.clearRect(0, 0, W, H); var A = 165;
      for (var i = 0; i < nodos.length; i++) {
        var a = nodos[i];
        for (var j = i + 1; j < nodos.length; j++) {
          var b = nodos[j], dx = a.x - b.x, dy = a.y - b.y, dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < A) { ctx.strokeStyle = rgba(((1 - dist / A) * 0.55).toFixed(3)); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        if (puntero) {
          var px = a.x - puntero.x, py = a.y - puntero.y, pd = Math.sqrt(px * px + py * py);
          if (pd < 190) { ctx.strokeStyle = rgba(((1 - pd / 190) * 0.9).toFixed(3)); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(puntero.x, puntero.y); ctx.stroke(); }
        }
        ctx.fillStyle = rgba('0.9'); ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, 6.2832); ctx.fill();
      }
    };
    var cuadro = function (t) {
      if (!activo) return;
      window.requestAnimationFrame(cuadro);
      if (t - ultimo < 33) return; ultimo = t;          // 30 cuadros por segundo bastan
      for (var i = 0; i < nodos.length; i++) {
        var n = nodos[i]; n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1; if (n.y < 0 || n.y > H) n.vy *= -1;
      }
      pintar();
    };
    var gobernar = function () {
      var debe = !reducir && enPantalla && !d.hidden;
      if (debe && !activo) { activo = true; window.requestAnimationFrame(cuadro); } else if (!debe) { activo = false; }
    };
    var iniciar = function () {
      medir(); cv.classList.add('lista');
      if (window.ResizeObserver) new ResizeObserver(function () { medir(); }).observe(hero); else window.addEventListener('resize', medir);
      if (hayIO) new IntersectionObserver(function (es) { enPantalla = es[0].isIntersecting; gobernar(); }).observe(hero);
      d.addEventListener('visibilitychange', gobernar);
      if (!reducir) {
        // ratón o dedo: la red se conecta al punto de contacto; la ventana principal se inclina un poco
        var esc = hero.querySelector('.escaparate');
        hero.addEventListener('pointermove', function (e) {
          var r = hero.getBoundingClientRect(); puntero = { x: e.clientX - r.left, y: e.clientY - r.top };
          hero.style.setProperty('--gx', puntero.x + 'px'); hero.style.setProperty('--gy', puntero.y + 'px');
          if (esc && fino) { esc.style.setProperty('--ey', ((puntero.x / r.width - 0.5) * 7).toFixed(2) + 'deg'); esc.style.setProperty('--ex', (-(puntero.y / r.height - 0.5) * 5).toFixed(2) + 'deg'); }
        }, { passive: true });
        hero.addEventListener('pointerleave', function () { puntero = null; if (esc) { esc.style.setProperty('--ey', '0deg'); esc.style.setProperty('--ex', '0deg'); } }, { passive: true });
        hero.addEventListener('pointerup', function () { window.setTimeout(function () { puntero = null; }, 900); }, { passive: true });
      }
      // el color sigue al tema claro/oscuro
      new MutationObserver(function () { leerColor(); pintar(); }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
      gobernar();
    };
    // se arranca cuando la página ya cargó y el navegador está libre, para no competir con lo importante
    var cuandoLibre = function () { if (window.requestIdleCallback) window.requestIdleCallback(iniciar, { timeout: 1200 }); else window.setTimeout(iniciar, 300); };
    if (d.readyState === 'complete') cuandoLibre(); else window.addEventListener('load', cuandoLibre);
  });

  /* ---------- 6. escenario de productos: la pantalla cambia al recorrer la lista ---------- */
  (function () {
    var items = $$('.eco-lista li'), imgs = $$('.eco-pila img'), rot = d.querySelector('.eco-visor .barra span');
    if (!items.length || !hayIO || !imgs.length) return;
    var poner = function (i) {
      items.forEach(function (li, k) { li.classList.toggle('activo', k === i); });
      imgs.forEach(function (im, k) { im.classList.toggle('on', k === i); });
      if (rot) rot.textContent = items[i].querySelector('h3').textContent;
    };
    var o = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) poner(items.indexOf(e.target)); });
    }, { rootMargin: '-45% 0px -45% 0px' });
    items.forEach(function (li) { o.observe(li); });
  })();
})();
