/* ==========================================================
   APP COMÚN: base de datos de la maqueta, sesión, carrito,
   cabecera y pie. Todo vive en el navegador (localStorage):
   es una DEMOSTRACIÓN, en el sistema real esto va en un servidor.
   ========================================================== */

var CLAVE_DB = 'ismontmar-demo-v1';
var CONTACTO = { correo: 'contacto@ismontmar.cl', fono: '+56 9 4578 0474', wa: '56945780474', ig: 'ismontmar', lugar: 'Villa Mininco, La Araucanía' };

/* ---------- utilidades ---------- */
function $(s, r) { return (r || document).querySelector(s); }
function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function clp(n) { return '$' + Math.round(n).toLocaleString('es-CL'); }
function nota(n) { return n == null ? '—' : n.toFixed(1).replace('.', ','); }
function param(k) { return new URLSearchParams(location.search).get(k); }
function hoy() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }
function diaRel(n) { var d = hoy(); d.setDate(d.getDate() + n); return d; }
function fecha(d) { if (typeof d === 'number') d = diaRel(d); if (typeof d === 'string') d = new Date(d + 'T12:00:00'); return d.toLocaleDateString('es-CL', { day: '2-digit', month: '2-digit', year: 'numeric' }); }
function curso(id) { for (var i = 0; i < CURSOS.length; i++) if (CURSOS[i].id === id) return CURSOS[i]; return null; }
function normRut(r) { return String(r || '').replace(/[^0-9kK]/g, '').toUpperCase(); }
function fmtRut(r) {
  r = normRut(r); if (r.length < 2) return r;
  var dv = r.slice(-1), c = r.slice(0, -1).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return c + '-' + dv;
}
function mezclar(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

/* Escala chilena 1,0 a 7,0 con exigencia (60% = 4,0) */
function calcularNota(buenas, total, exig) {
  var e = exig * total, n;
  if (buenas >= e) n = 4 + 3 * (buenas - e) / (total - e);
  else n = 1 + 3 * buenas / e;
  return Math.round(n * 10) / 10;
}

/* ---------- base de datos ---------- */
var DB = {
  leer: function () {
    var d = null;
    try { d = JSON.parse(localStorage.getItem(CLAVE_DB)); } catch (e) {}
    if (!d) { d = JSON.parse(JSON.stringify(DATOS_INICIALES)); d.folio = 160; d.venta = 1046; DB.guardar(d); }
    return d;
  },
  guardar: function (d) { try { localStorage.setItem(CLAVE_DB, JSON.stringify(d)); } catch (e) {} },
  reiniciar: function () {
    try { localStorage.removeItem(CLAVE_DB); localStorage.removeItem('ismontmar-sesion'); localStorage.removeItem('ismontmar-carro'); } catch (e) {}
  }
};
function alumno(d, rut) { for (var i = 0; i < d.alumnos.length; i++) if (normRut(d.alumnos[i].rut) === normRut(rut)) return d.alumnos[i]; return null; }
function empresa(d, id) { for (var i = 0; i < d.empresas.length; i++) if (d.empresas[i].id === id || d.empresas[i].usuario === id) return d.empresas[i]; return null; }
function vence(ins) { var c = curso(ins.curso); return ins.inicio + c.plazoDias; } /* día relativo */
function diasRestantes(ins) { return vence(ins); }
function nuevoFolio(d) { d.folio++; return 'IM-' + new Date().getFullYear() + '-' + String(d.folio).padStart(4, '0'); }

/* Busca un folio en certificados digitales y en papel */
function buscarFolio(folio) {
  var d = DB.leer(), f = String(folio || '').trim().toUpperCase();
  for (var i = 0; i < d.inscripciones.length; i++) {
    var ins = d.inscripciones[i];
    if (ins.folio && ins.folio.toUpperCase() === f) {
      var a = alumno(d, ins.rut), c = curso(ins.curso);
      return { folio: ins.folio, nombre: a.nombre, rut: a.rut, curso: c.nombre, horas: c.horas, fecha: fecha(ins.aprobado != null ? ins.aprobado : ins.inicio + 3), nota: ins.nota, tipo: 'Digital' };
    }
  }
  for (var j = 0; j < d.papel.length; j++) {
    var p = d.papel[j];
    if (p.folio.toUpperCase() === f) return { folio: p.folio, nombre: p.nombre, rut: p.rut, curso: p.curso, fecha: fecha(p.fecha), nota: null, tipo: 'Papel (registro histórico)' };
  }
  return null;
}

/* ---------- sesión ---------- */
var Sesion = {
  get: function () { try { return JSON.parse(localStorage.getItem('ismontmar-sesion')); } catch (e) { return null; } },
  set: function (s) { try { localStorage.setItem('ismontmar-sesion', JSON.stringify(s)); } catch (e) {} },
  salir: function () { try { localStorage.removeItem('ismontmar-sesion'); } catch (e) {} location.href = 'index.html'; },
  exigir: function (tipo) {
    var s = Sesion.get();
    if (!s || s.tipo !== tipo) { location.href = 'ingresar.html?tipo=' + tipo + '&volver=' + encodeURIComponent(location.pathname.split('/').pop() + location.search); return null; }
    return s;
  }
};

/* ---------- carrito ---------- */
var Carro = {
  get: function () { try { return JSON.parse(localStorage.getItem('ismontmar-carro')) || []; } catch (e) { return []; } },
  set: function (c) { try { localStorage.setItem('ismontmar-carro', JSON.stringify(c)); } catch (e) {} pintarBadge(); },
  agregar: function (id, cant) {
    var c = Carro.get(), item = null;
    c.forEach(function (x) { if (x.id === id) item = x; });
    if (item) item.cant += cant || 1; else c.push({ id: id, cant: cant || 1 });
    Carro.set(c);
  },
  total: function () { return Carro.get().reduce(function (s, x) { return s + curso(x.id).precio * x.cant; }, 0); },
  cantidad: function () { return Carro.get().reduce(function (s, x) { return s + x.cant; }, 0); }
};
function pintarBadge() { var b = $('#badge'); if (!b) return; var n = Carro.cantidad(); b.textContent = n; b.classList.toggle('on', n > 0); }

/* ---------- avisos (toast) ---------- */
function avisar(txt) {
  var t = document.createElement('div'); t.className = 'toast'; t.textContent = txt;
  document.body.appendChild(t);
  setTimeout(function () { t.classList.add('fuera'); }, 2600);
  setTimeout(function () { t.remove(); }, 3100);
}

/* ---------- cabecera y pie ---------- */
function htmlCuenta() {
  var s = Sesion.get();
  if (s && s.tipo === 'alumno') return '<a href="alumno.html" class="btn">Mis cursos</a>';
  if (s && s.tipo === 'empresa') return '<a href="empresa.html" class="btn">Panel empresa</a>';
  if (s && s.tipo === 'admin') return '<a href="panel.html" class="btn">Panel Ismontmar</a>';
  return '<a href="ingresar.html?tipo=empresa" class="btn linea">Acceso empresas</a><a href="ingresar.html" class="btn">Ingresar</a>';
}
function refrescarCuenta() { var a = $('.acceso'); if (a) a.innerHTML = htmlCuenta(); }

function pintarCabecera() {
  var cuenta = htmlCuenta();

  var h = document.createElement('header');
  h.innerHTML =
    '<nav class="nav" id="nav">' +
      '<a href="index.html" class="logo"><img src="img/logo.png" alt="Ismontmar Capacitaciones"></a>' +
      '<ul>' +
        '<li><a href="index.html#cursos">Cursos</a></li>' +
        '<li><a href="index.html#como">Cómo funciona</a></li>' +
        '<li><a href="verificar.html">Verificar certificado</a></li>' +
        '<li><a href="index.html#empresas">Empresas</a></li>' +
      '</ul>' +
      '<div class="acceso">' + cuenta + '</div>' +
      '<a href="carrito.html" class="cart-ico" aria-label="Ver carrito">' +
        '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>' +
        '<span class="badge" id="badge">0</span></a>' +
      '<button class="menu-btn" id="menu-btn" aria-label="Abrir menú" aria-expanded="false">' +
        '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>' +
    '</nav>';
  document.body.insertBefore(h, document.body.firstChild);

  var demo = document.createElement('div');
  demo.className = 'aviso';
  demo.innerHTML = 'Maqueta de demostración · Precios, preguntas y personas son de ejemplo · <button type="button" id="reiniciar">Reiniciar datos</button>';
  document.body.insertBefore(demo, h);
  $('#reiniciar').onclick = function () { DB.reiniciar(); location.href = 'index.html'; };

  var nav = $('#nav'), b = $('#menu-btn');
  b.onclick = function () { var a = nav.classList.toggle('abierto'); b.setAttribute('aria-expanded', a); };
  pintarBadge();
}

function pintarPie() {
  var f = document.createElement('footer');
  f.innerHTML =
    '<div class="foot-grid">' +
      '<div><a href="index.html" class="logo logo-pie"><img src="img/logo.png" alt="Ismontmar Capacitaciones"></a>' +
      '<p class="desc">OTEC de Villa Mininco. Capacitación en prevención de riesgos para los rubros industrial, forestal y de construcción. Cumplimos la norma NCh 2728:2015.</p></div>' +
      '<div><h5>Cursos</h5><ul>' + CURSOS.map(function (c) { return '<li><a href="curso.html?id=' + c.id + '">' + esc(c.nombre) + '</a></li>'; }).join('') + '</ul></div>' +
      '<div><h5>Contacto</h5><ul>' +
        '<li><a href="mailto:' + CONTACTO.correo + '">' + CONTACTO.correo + '</a></li>' +
        '<li><a href="https://wa.me/' + CONTACTO.wa + '">' + CONTACTO.fono + '</a></li>' +
        '<li><a href="https://instagram.com/' + CONTACTO.ig + '">@' + CONTACTO.ig + '</a></li>' +
        '<li>' + CONTACTO.lugar + '</li>' +
        '<li><a href="ingresar.html?tipo=admin">Acceso Ismontmar</a></li>' +
      '</ul></div>' +
    '</div>' +
    '<div class="foot-bajo"><span>© ' + new Date().getFullYear() + ' Ismontmar Capacitaciones SpA</span><span>Sitio por SpecStudio</span></div>';
  document.body.appendChild(f);
}

/* Tarjeta de curso reutilizable */
function tarjetaCurso(c) {
  var img = c.foto ? '<img src="' + c.foto + '" alt="" loading="lazy">' : '<div class="sin-foto"><span>IM</span></div>';
  return '<article class="curso">' +
    '<a href="curso.html?id=' + c.id + '" class="img">' + img + '<span class="et">' + esc(c.etiqueta) + '</span></a>' +
    '<div class="cuerpo">' +
      '<h3><a href="curso.html?id=' + c.id + '">' + esc(c.nombre) + '</a></h3>' +
      '<div class="meta"><span>◷ ' + c.horas + ' horas</span><span>' + esc(c.modalidad) + '</span></div>' +
      '<p class="desc">' + esc(c.resumen) + '</p>' +
      '<div class="pie"><div class="precio">' + clp(c.precio) + '<small>Por persona</small></div>' +
      '<button class="btn agregar" data-id="' + c.id + '">Agregar</button></div>' +
    '</div></article>';
}
function activarAgregar(raiz) {
  $$('.agregar', raiz).forEach(function (b) {
    b.onclick = function () { Carro.agregar(b.dataset.id, 1); avisar('Agregado al carrito: ' + curso(b.dataset.id).nombre); };
  });
}

document.addEventListener('DOMContentLoaded', function () {
  if (!document.body.hasAttribute('data-sin-marco')) { pintarCabecera(); pintarPie(); }
});
