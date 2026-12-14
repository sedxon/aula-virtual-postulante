// Pantallas del prototipo. Reproducen el aspecto de SIGEUN (Aula Virtual C.P. y "Mis Horarios" del módulo
// del estudiante) y del Módulo CEPRE tal como se vieron en las capturas; lo nuevo de la propuesta va marcado NUEVO.
"use strict";

// ------------------------------------------------------------------ íconos
const IC = {
  libro: '<path d="M6 3h11a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm1 2v8l2.5-1.5L12 13V5H7z"/>',
  calendario: '<path d="M7 2v2H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2H7zm-2 7h14v10H5V9zm7 3v5h5v-5h-5z"/>',
  campana: '<path d="M12 22a2.5 2.5 0 0 0 2.4-2h-4.8A2.5 2.5 0 0 0 12 22zm7-6V11a7 7 0 0 0-5-6.7V3a2 2 0 1 0-4 0v1.3A7 7 0 0 0 5 11v5l-2 2v1h18v-1l-2-2z"/>',
  datos: '<path d="M10 2h4v3h5a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5V2zm2 8a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zm-5 8h10c0-2-2.2-3-5-3s-5 1-5 3z"/>',
  recursos: '<path d="M3 5a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5zm9 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm-4 8h8c0-1.7-1.8-2.5-4-2.5S8 15.3 8 17z"/>',
  usuario: '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 4a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7zm0 14a8 8 0 0 1-6-2.7c.6-2 3-3.3 6-3.3s5.4 1.3 6 3.3A8 8 0 0 1 12 20z"/>',
  salir: '<path d="M5 3h8v2H5v14h8v2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm11.6 4.6L21 12l-4.4 4.4-1.4-1.4 2-2H9v-2h8.2l-2-2 1.4-1.4z"/>',
  menu: '<path d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z"/>',
  monitor: '<path d="M3 4h18a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-7v2h3v2H7v-2h3v-2H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zm2 3v2h14V7H5zm0 4v2h9v-2H5z"/>',
  whatsapp: '<path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.8 4.9-1.3A10 10 0 1 0 12 2zm5.2 13.9c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1z"/>',
  buscar: '<path d="M10 3a7 7 0 1 0 4.2 12.6l5.1 5.1 1.4-1.4-5.1-5.1A7 7 0 0 0 10 3zm0 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10z"/>',
  alerta: '<path d="M12 2 1 21h22L12 2zm0 5 7.5 13h-15L12 7zm-1 4v4h2v-4h-2zm0 5v2h2v-2h-2z"/>',
};
const ico = (n, c = "") => `<svg class="ico ${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
const nuevo = '<span class="tag-nuevo">NUEVO</span>';
Object.assign(IC, {
  cursos: '<path d="M4 3h13a1 1 0 0 1 1 1v17l-4-2-4 2-4-2-2 1V4a1 1 0 0 1 1-1zm3 4v2h7V7H7zm0 4v2h7v-2H7z"/>',
  lista: '<path d="M4 4h16v16H4V4zm2 2v12h12V6H6zm2 2h3v3H8V8zm5 0h3v1.5h-3V8zm0 2h3v1h-3v-1zm-5 4h8v1.5H8V14zm0 2.5h8V18H8v-1.5z"/>',
  editar: '<path d="M4 17.2V20h2.8l8.3-8.3-2.8-2.8L4 17.2zM19.7 7.3a1 1 0 0 0 0-1.4l-1.6-1.6a1 1 0 0 0-1.4 0l-1.3 1.3 2.8 2.8 1.5-1.1z"/>',
  pin: '<path d="M14 3l7 7-2 1-3 3 1 5-2 2-4-4-5 5-1-1 5-5-4-4 2-2 5 1 3-3 1-2z"/>',
  chev: '<path d="M7 9l5 5 5-5H7z"/>',
  check2: '<path d="M7 3h10a2 2 0 0 1 2 2v15a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V5a2 2 0 0 1 2-2zm1 2v1h8V5H8zm7.3 6.3-4.3 4.3-2.3-2.3-1.4 1.4 3.7 3.7 5.7-5.7-1.4-1.4z"/>',
});

let LOGO_OK = false;
(function () { const i = new Image(); i.onload = () => { LOGO_OK = true; render(); }; i.src = "img/logo-unam.png"; })();
const LOGO_SVG = `<svg viewBox="0 0 230 205" aria-hidden="true"><g stroke="#fff" stroke-width="13" stroke-linejoin="round" paint-order="stroke">
  <path d="M14 86 84 62v76H14z" fill="#62c6bf"/>
  <path d="M84 138V70C84 46 98 32 118 28h24l14 0h44l18 110z" fill="#4b2d70"/>
  <path d="M104 40c-8 12-10 30-8 48 2 22 12 34 28 34 18 0 28-14 28-36V30h-16v54c0 12-4 20-12 20-9 0-14-10-14-26 0-14 4-28 12-40z" fill="#62c6bf"/>
  <path d="M122 38c-8 10-11 24-10 38 1 14 5 22 12 22 5 0 8-6 8-16V38z" fill="#4b2d70" stroke="none"/>
  <text x="117" y="194" text-anchor="middle" font-family="Arial Black, 'Segoe UI Black', Arial, sans-serif" font-weight="900" font-size="56" fill="#4b2d70">UNAM</text></g></svg>`;
const logo = (cls = "") => `<span class="logo ${cls}">${LOGO_OK ? '<img src="img/logo-unam.png" alt="UNAM">' : LOGO_SVG}</span>`;

// Ilustraciones de portada como las del Aula Virtual (planeta con estelas, imagen negra, piscina).
function portada(tipo) {
  if (tipo === "negro") return `<svg class="portada" viewBox="0 0 404 228" preserveAspectRatio="xMidYMid slice"><rect width="404" height="228" fill="#000"/>
    <g transform="translate(4 4)"><rect width="14" height="16" rx="1" fill="#f1f1f1"/><path d="M2 12l3-4 2 3 2-2 3 3z" fill="#4caf50"/><circle cx="10" cy="5" r="1.6" fill="#2196f3"/></g></svg>`;
  if (tipo === "piscina") return `<svg class="portada" viewBox="0 0 404 228" preserveAspectRatio="xMidYMid slice">
    <rect width="404" height="228" fill="#9fd3c7"/><rect width="404" height="228" fill="url(#ruido)" opacity=".25"/>
    <defs><pattern id="ruido" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="#fff"/><circle cx="4" cy="4" r=".6" fill="#6aa99b"/></pattern></defs>
    <path d="M70 175 200 120l150 50-130 58z" fill="#efe6d2"/><path d="M70 175l150 53v6L70 181z" fill="#d6c7a9"/>
    <path d="M110 166 205 128l105 36-95 40z" fill="#3aa3c2"/><path d="M130 165l75-30 85 30-80 32z" fill="#62c1dc" opacity=".8"/>
    <path d="M95 168 120 60l170-24 40 120" fill="none" stroke="#c94b3d" stroke-width="7" stroke-linejoin="round"/>
    <path d="M120 60l15 108M290 36l20 128" stroke="#c94b3d" stroke-width="4"/>
    <g fill="#26323a"><ellipse cx="180" cy="160" rx="5" ry="2"/><ellipse cx="225" cy="150" rx="5" ry="2"/><ellipse cx="250" cy="172" rx="5" ry="2"/><ellipse cx="200" cy="182" rx="5" ry="2"/></g>
    <circle cx="330" cy="40" r="26" fill="#f6efe0" opacity=".7"/><path d="M40 228c20-40 30-60 60-70" stroke="#2e7d6b" stroke-width="6" fill="none"/></svg>`;
  return `<svg class="portada" viewBox="0 0 404 228" preserveAspectRatio="xMidYMid slice">
    <defs><radialGradient id="pl" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#fff"/><stop offset=".7" stop-color="#eef0f3"/><stop offset="1" stop-color="#cdd3db"/></radialGradient></defs>
    <rect width="404" height="228" fill="#1f3b58"/><circle cx="372" cy="292" r="200" fill="url(#pl)"/>
    <path d="M232 228l14-22 8 12 9-16 7 10 6-8 10 24z" fill="#1f3b58" opacity=".85"/>
    <g stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"><path d="M0 22 160 100"/><path d="M0 40 184 124"/><path d="M0 62 128 106" stroke-width="1.6"/></g>
    <g fill="#fff"><path d="M160 100l-9-1 5-6z"/><path d="M184 124l-9-1 5-6z"/></g></svg>`;
}
const TIPOS_PORTADA = ["planeta", "negro", "negro", "planeta", "piscina", "negro", "planeta", "negro", "planeta", "negro"];
const seccion = (g) => ({ "01": "A", "02": "B" }[g.slice(-2)] || "A");
const grupoAV = (g) => { const [, a, n] = g.split("-"); return `G${Number(n)} - ${a.charAt(0) + a.slice(1).toLowerCase()}`; };

// ------------------------------------------------------------------ SIGEUN: cabecera y menú
function sgCabecera(nombre, version) {
  return `<header class="sg-top"><div class="sg-logocol">${logo("sg-logo")}</div>
    <button class="sg-ham" data-act="ham" aria-label="Mostrar u ocultar el menú lateral" title="Mostrar u ocultar el menú"><svg viewBox="0 0 60 34" aria-hidden="true"><rect x="0" y="2" width="60" height="4" rx="2"/><rect x="8" y="15" width="52" height="4" rx="2"/><rect x="16" y="28" width="44" height="4" rx="2"/></svg></button>
    <span class="sg-title">Aula Virtual</span><span class="sg-period">${CONFIG.sedeSemestre}</span>
    <span class="grow"></span><span class="sg-user">${esc(nombre)}</span>${ico("usuario", "sg-uico")}<button class="sg-out" data-act="logout" aria-label="Cerrar sesión" title="Cerrar sesión">${ico("salir")}</button></header>`;
}
function sgMenu(items, activo, act) {
  return `<nav class="sg-side">${items.map(([k, i, t, extra]) =>
    `<button class="sg-item ${activo === k ? "on" : ""}" ${act ? `data-act="${act}" data-v="${k}"` : ""}>${ico(i)}<span>${t}</span>${extra || ""}</button>`).join("")}</nav>`;
}
const sgTitulo = (t, extra = "") => `<div class="sg-h">${ico("lista")}<h2>${t}</h2>${extra}</div>`;
const nuevoMini = '<i class="sg-new">NUEVO</i>';

// ------------------------------------------------------------------ portal del postulante
function vistaPostulante() {
  const p = P(ui.postulanteId) || S.postulantes[0];
  const nAv = S.notifs.filter((n) => n.ref === p.id && n.dest === "Postulante").length;
  const items = [["cursos", "libro", "Mis Cursos"], ["horarios", "calendario", "Mis Horarios", nuevoMini], ["asistencia", "check2", "Mi Asistencia", nuevoMini],
    ["avisos", "campana", "Avisos", (nAv ? `<b class="sg-badge">${nAv}</b>` : "") + nuevoMini], ["datos", "datos", "Mis Datos", nuevoMini]];
  const secciones = { cursos: secCursos, curso: secCurso, horarios: secHorarios, asistencia: secAsistencia, avisos: secAvisos, datos: secDatos };
  if (!secciones[ui.pSec]) ui.pSec = "cursos";
  const body = secciones[ui.pSec](p);
  return `<div class="sg">${sgCabecera(`${p.nombres} ${p.apellidos.split(" ")[0]}`, "v1.41")}
    <div class="sg-body">${sgMenu(items, ui.pSec === "curso" ? "cursos" : ui.pSec, "psec")}<main class="sg-main">${body}</main></div></div>`;
}

function franjaAsis(p) { // tarjeta de asistencia que el postulante ve en todo el portal
  const c = cuenta(p), e = estadoDe(c.pf);
  const rest = Math.max(0, limiteFaltas() - c.F - 1);
  const msg = e.k === "pierde" ? "Alcanzaste el 25 % de faltas: pierdes el derecho a rendir el examen (RN-003)."
    : `Puedes faltar como máximo <b>${rest}</b> ${rest === 1 ? "vez" : "veces"} más sin llegar al 25 %.${c.pf >= CONFIG.umbralJustificaMin ? " Ya puedes justificar tus faltas." : ""}`;
  return `<section class="asis-card">
    <div class="ac-l"><span>Mi porcentaje de faltas ${nuevoMini}</span><b class="t-${e.k}">${pct2(c.pf)}%</b><small>${c.F} faltas de ${c.total} sesiones · ${chip(e.k, e.t)}</small></div>
    <div class="ac-m"><div class="meter"><div class="fill fill-${e.k}" style="width:${Math.min(100, (c.pf / 30) * 100)}%"></div>
      <span class="tick" style="left:${(10 / 30) * 100}%"><em>10 % alerta</em></span><span class="tick red" style="left:${(25 / 30) * 100}%"><em>25 % pierde</em></span></div><p>${msg}</p></div>
    ${ui.pSec !== "asistencia" ? `<button class="sg-pill" data-act="psec" data-v="asistencia">Ver mi asistencia</button>` : ""}</section>`;
}

function tarjetaCurso(c, j, pie) {
  return `<article class="ccard clic" data-act="curso" data-v="${c.id}" tabindex="0" title="Abrir el contenido del curso"><div class="ccard-img">${portada(TIPOS_PORTADA[j % TIPOS_PORTADA.length])}
      <span class="ccard-e">P</span><span class="ccard-g">"${seccion(c.grupo)}"</span></div>
    <div class="ccard-b"><h3>${esc(c.nombre.toUpperCase())}</h3><p class="ccard-d">${esc(c.docente)}</p>${pie}</div></article>`;
}
function secCursos(p) {
  const f = S.finde + 1, n = S.postulantes.filter((x) => x.grupo === p.grupo).length;
  return `${sgTitulo("Mis Cursos")}${franjaAsis(p)}
  <div class="cards">${cursosGrupo(p.grupo).map((c, j) => {
    const m = S.material[c.id]?.[f] || { estado: "pendiente" };
    const ok = m.estado === "cumplió" || m.estado === "fuera de plazo";
    return tarjetaCurso(c, j, `<p class="ccard-p">${n} participantes</p><p class="ccard-m ${ok ? "ok" : ""}">${ok ? "● Material de la semana disponible" : "○ Material de la semana pendiente"}</p>`);
  }).join("")}</div>`;
}

function secHorarios(p) {
  const dias = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
  const cs = cursosGrupo(p.grupo), aula = GRUPOS.find((g) => g.id === p.grupo).aula.replace("Aula ", "");
  const ultimo = SESIONES.filter((s) => s.finde === S.finde);
  const filas = [];
  for (let r = 0; r < FRANJAS.length - 1; r++) {
    let celdas = "";
    for (let d = 0; d < 7; d++) {
      if (d < 5) { celdas += "<td></td>"; continue; }
      const dia = d - 5;
      const c = cs.find((x) => x.dia === dia && BLOQUE_FRANJA[x.bloque][0] === r);
      const dentro = cs.find((x) => x.dia === dia && r > BLOQUE_FRANJA[x.bloque][0] && r < BLOQUE_FRANJA[x.bloque][0] + BLOQUE_FRANJA[x.bloque][1]);
      if (dentro) continue;
      if (!c) { celdas += "<td></td>"; continue; }
      const s = ultimo.find((x) => x.dia === dia && x.bloque === c.bloque), m = s ? p.marcas[s.i] : null;
      const pill = ui.verAsisHorario && m ? `<i class="hb-st st-${m}">${{ A: "✓ Asistió", T: "Tardanza", F: "✕ Falta", J: "Justificado" }[m]}</i>` : "";
      celdas += `<td rowspan="${BLOQUE_FRANJA[c.bloque][1]}" class="hcell"><div class="hblock" style="--c:${c.color}" title="${esc(c.nombre)} · ${esc(c.docente)} · ${BLOQUES[c.bloque]}">
        <b>${esc(c.nombre.toUpperCase())}</b><span>${c.codigo} - ${aula} - ${esc(c.docente.split(",")[0])}</span>${pill}<em class="hb-ic">⌘</em></div></td>`;
    }
    filas.push(`<tr><td class="hor-h">${FRANJAS[r]}<br>${FRANJAS[r + 1]}</td>${celdas}</tr>`);
  }
  return `<div class="mh-panel"><h3>Mis Horarios</h3><div class="mh-search"><span>Selecciona un semestre</span><div class="mh-in"><input value="${CONFIG.sedeSemestre}" readonly aria-label="Semestre"></div><button class="mh-btn" type="button">Buscar</button></div></div>
  ${franjaAsis(p)}
  <label class="tgl"><input type="checkbox" data-in="verAsisHorario" ${ui.verAsisHorario ? "checked" : ""}> Ver en el horario mi asistencia del último fin de semana (${fmt(sabado(S.finde))}) ${nuevoMini}</label>
  <div class="hor-wrap"><table class="horario"><thead><tr><th colspan="8" class="hor-cap">Horarios</th></tr>
    <tr><th class="hh">Horas/Dias</th>${dias.map((d) => `<th>${d}</th>`).join("")}</tr></thead><tbody>${filas.join("")}</tbody></table></div>
  <p class="sg-hint">${MODO_DEMO ? "Horario ficticio (ciclo de sábado y domingo). " : ""}La asistencia la registra el módulo de asistencia que CEPRE ya usa; el portal solo la muestra.</p>`;
}

function secAsistencia(p) {
  const c = cuenta(p), e = estadoDe(c.pf);
  const puede = c.pf >= CONFIG.umbralJustificaMin && c.pf < CONFIG.umbralPierde;
  const filas = p.marcas.map((m, i) => ({ m, s: SESIONES[i] })).filter((x) => x.m && (!ui.soloFaltas || x.m === "F" || x.m === "J")).reverse();
  const stat = (t, v, k) => `<div class="stat"><span>${t}</span><b class="${k}">${v}</b></div>`;
  return `${sgTitulo("Mi Asistencia", nuevoMini)}
  <div class="stats">${stat("Total", c.total, "")}${stat("Asistió", c.A, "c-a")}${stat("Tardanza", c.T, "c-t")}${stat("Falta", c.F, "c-f")}
    ${stat("Justificado", c.J, "c-j")}${stat("Sin marcar", c.sin, "c-s")}${stat("% Faltas", pct2(c.pf) + "%", "t-" + e.k)}${stat("% Justificado", pct2(c.pj) + "%", "")}</div>
  ${franjaAsis(p)}
  <div class="two">
    <section class="sg-card"><h3>¿Cómo justificar una falta?</h3>
      <p class="just-estado ${puede ? "ok" : ""}">${e.k === "pierde" ? "Con 25 % o más de faltas ya no se admiten justificaciones (RN-005)." : puede ? "Tu porcentaje está entre el 11 % y el 25 %: puedes justificar tus faltas." : "Podrás justificar cuando tus faltas estén entre el 11 % y el 25 % (RN-005)."}</p>
      <ol class="pasos">
        <li>Llena el <b>FUT</b> (Formulario Único de Trámite).</li>
        <li>Adjunta tu <b>receta médica</b> o la constancia que sustente la falta.</li>
        <li>Preséntalo <b>en persona</b> en la oficina del CEPRE, donde lo verifican y sellan.</li>
        <li>Cuando el CEPRE lo registre, verás la falta como <span class="pill st-J">Justificado</span> en esta página.</li>
      </ol>
      <p class="sg-hint">La justificación no se tramita por internet: el CEPRE necesita verificar y sellar el documento original.</p>
    </section>
    <section class="sg-card"><h3>Detalle por sesión <label class="tgl in"><input type="checkbox" data-in="soloFaltas" ${ui.soloFaltas ? "checked" : ""}> solo faltas</label></h3>
      <div class="tbl"><table><thead><tr><th>Fecha</th><th>Horario</th><th>Curso</th><th>¿Asistió?</th></tr></thead><tbody>
      ${filas.map(({ m, s }) => `<tr><td>${fmtLargo(s.fecha)}</td><td>${BLOQUES[s.bloque].replace(" – ", " - ")}</td><td>${esc(cursoEnSesion(p.grupo, s).nombre)}</td><td>${pillMarca(m)}</td></tr>`).join("") || `<tr><td colspan="4" class="empty">Sin registros.</td></tr>`}
      </tbody></table></div></section>
  </div>`;
}
const pillMarca = (m) => m ? `<span class="pill st-${m}">${{ A: "✓ Asistió", T: "Tardanza", F: "✕ Falta", J: "Justificado" }[m]}</span>` : '<span class="pill st-S">• Sin marcar</span>';

function secAvisos(p) {
  const av = S.notifs.filter((n) => n.ref === p.id && n.dest === "Postulante").slice().reverse();
  return `${sgTitulo("Avisos", nuevoMini)}
  <p class="sg-hint">Las alertas de tu porcentaje de faltas (10 % y 25 %) también llegan a tu celular por ${p.canal}${esMenor(p) ? " y al de tu apoderado (RN-006)" : ""}; nunca por correo (RN-008). Los demás avisos, como las faltas que el CEPRE registra como justificadas, solo se muestran aquí.</p>
  ${av.length ? `<div class="avisos">${av.map((n) => `<article class="aviso ${n.estado === "fallido" ? "fail" : ""}">${ico(n.tipo.includes("25") ? "alerta" : "campana")}<div><b>${esc(n.tipo)}</b> <span class="sub">${fmtH(n.fecha)} · ${esc(n.canal)}${n.estado === "fallido" ? " · no se pudo entregar al celular" : ""}</span><p>${esc(n.texto)}</p></div></article>`).join("")}</div>` : `<p class="empty">Aún no tienes avisos.</p>`}`;
}

// ------------------------------------------------------------------ contenido de un curso (como «Contenido del curso» de SIGEUN)
function secCurso(p) {
  const c = CURSOS.find((x) => x.id === ui.cursoId && x.grupo === p.grupo);
  if (!c) { ui.pSec = "cursos"; return secCursos(p); }
  const semanas = [];
  for (let f = Math.min(S.finde + 1, FINES_DE_SEMANA); f >= 1; f--) {
    const m = S.material[c.id]?.[f] || { estado: "pendiente" };
    const txt = {
      "cumplió": `Disponible · subido el ${m.fecha ? fmtH(m.fecha) : ""}`,
      "fuera de plazo": `Disponible · subido fuera de plazo (${m.fecha ? fmtH(m.fecha) : ""})`,
      "incumplió": "El docente no subió el material de esta semana",
      pendiente: `Pendiente · plazo ${fmt(diaLimite(f))} 23:59`,
    }[m.estado];
    const ok = m.estado === "cumplió" || m.estado === "fuera de plazo";
    semanas.push(`<li class="sem ${ok ? "ok" : m.estado === "incumplió" ? "no" : ""}">${ico(ok ? "lista" : "alerta")}
      <div><b>Semana ${f} · ${fmt(sabado(f))} y ${fmt(new Date(sabado(f).getTime() + 864e5))}</b><span>Material de clase y separata de ${esc(c.nombre)}</span><em>${txt}</em></div>
      ${ok ? `<button class="sg-pill sm" data-act="material" data-v="${f}">Ver material</button>` : ""}</li>`);
  }
  const ses = p.marcas.map((m, i) => ({ m, s: SESIONES[i] })).filter((x) => x.m && cursoEnSesion(p.grupo, x.s)?.id === c.id).reverse();
  const k = { A: 0, T: 0, F: 0, J: 0 }; ses.forEach((x) => k[x.m]++);
  return `<div class="crumb">${ico("recursos")}<button data-act="psec" data-v="cursos">MIS CURSOS</button><i>/</i><b>${esc(c.nombre.toUpperCase())}</b><i>/</i><span>CONTENIDO DEL CURSO</span></div>
  <div class="curso-grid">
    <section class="sg-card"><h3>${ico("libro")} Contenido del curso</h3>
      <p class="sg-hint">Docente: <b>${esc(c.docente)}</b> · ${c.codigo} · ${["Sábado", "Domingo"][c.dia]} ${BLOQUES[c.bloque]} · ${GRUPOS.find((g) => g.id === p.grupo).aula}</p>
      <ul class="semanas">${semanas.join("")}</ul></section>
    <section class="sg-card"><h3>${ico("check2")} Mi asistencia en este curso ${nuevoMini}</h3>
      <div class="mini-stats"><span><b class="c-a">${k.A}</b>Asistió</span><span><b class="c-t">${k.T}</b>Tardanza</span><span><b class="c-f">${k.F}</b>Falta</span><span><b class="c-j">${k.J}</b>Justificado</span></div>
      <div class="tbl"><table><thead><tr><th>Fecha</th><th>¿Asistió?</th></tr></thead><tbody>
      ${ses.map(({ m, s }) => `<tr><td>${fmtLargo(s.fecha)}</td><td>${pillMarca(m)}</td></tr>`).join("") || `<tr><td colspan="2" class="empty">Sin registros.</td></tr>`}</tbody></table></div>
      <p class="sg-hint">El porcentaje que cuenta para el examen es el total de todas tus sesiones (ver «Mi Asistencia»).</p></section>
  </div>`;
}

// ------------------------------------------------------------------ mis datos
function secDatos(p) {
  const g = GRUPOS.find((x) => x.id === p.grupo), menor = esMenor(p);
  const area = { ING: "Ingenierías", SOCI: "Sociales", SAL: "Salud" }[g.area];
  return `${sgTitulo("Mis Datos", nuevoMini)}
  <div class="two">
    <section class="sg-card"><h3>${ico("usuario")} Datos del postulante</h3><table class="kv">
      <tr><th>Apellidos y nombres</th><td>${esc(p.nombre)}</td></tr>
      <tr><th>Código</th><td>${esc(p.codigo)}</td></tr><tr><th>DNI</th><td>${esc(p.dni)}</td></tr>
      <tr><th>Edad</th><td>${edadEn(p.nacimiento, hoy())} años${menor ? " (menor de edad)" : ""}</td></tr>
      <tr><th>Periodo</th><td>${CONFIG.periodo} · ${CONFIG.sedeSemestre}</td></tr>
      <tr><th>Grupo · Área · Aula</th><td>${p.grupo} · ${area} · ${g.aula}</td></tr></table></section>
    <section class="sg-card"><h3>${ico("whatsapp")} ¿A dónde llegan mis alertas?</h3><table class="kv">
      <tr><th>Mi celular</th><td>${celularValido(p.celular) ? esc(p.celular) : `<span class="t-pierde">${esc(p.celular) || "—"} · número no válido</span>`}</td></tr>
      <tr><th>Canal</th><td>${esc(p.canal)}</td></tr>
      ${menor ? `<tr><th>Apoderado</th><td>${p.apoderado ? esc(p.apoderado.nombre) : "—"}</td></tr>
      <tr><th>Celular del apoderado</th><td>${p.apoderado && celularValido(p.apoderado.celular) ? esc(p.apoderado.celular) : '<span class="t-pierde">No registrado</span>'}</td></tr>` : ""}</table>
      <p class="sg-hint">Solo las alertas del % de faltas (10 % y 25 %) salen por ${esc(p.canal)}${menor ? ", también a tu apoderado porque eres menor de edad (RN-006)" : ""}. Si tu número está mal, actualízalo en la oficina del CEPRE: si no, la alerta solo aparecerá en «Avisos».</p></section>
  </div>`;
}

// ------------------------------------------------------------------ inicio de sesión
function vistaLogin() {
  const cuentas = S.cuentas.map((u) => { const p = P(u.pid), e = estadoDe(pctF(p));
    return `<tr><td><button class="lg-fill" data-act="fill" data-v="${u.usuario}">${u.usuario}</button></td><td>${u.clave}</td><td>${esc(u.desc)}<br><span class="sub">${esc(p.nombres)} ${esc(p.apellidos.split(" ")[0])} · ${pct2(pctF(p))} % · ${e.t}</span></td></tr>`; }).join("");
  return `<div class="lg">
    <img class="lg-fondo" src="img/fondo-login.svg?v=11" alt="" aria-hidden="true">
    <div class="lg-col">
      <form class="lg-card" data-form="login" autocomplete="off">
        <div class="lg-head">${logo("lg-logo")}
          <small>Universidad Nacional de Moquegua</small>
          <h1>Aula Virtual del Postulante</h1>
          <span class="lg-sede">CEPRE UNAM · Filial Ilo</span></div>
        ${ui.lgAviso === false ? "" : `<div class="lg-aviso"><button type="button" class="lg-x" data-act="lg-aviso" aria-label="Cerrar aviso">✕</button>
          <b>¡Importante!</b> Ingresa con tu código de postulante. Aquí ves tu porcentaje de faltas: al 10&nbsp;% recibes una alerta y al 25&nbsp;% pierdes el derecho a rendir el examen.</div>`}
        <hr>
        <label>Usuario<input name="u" value="${esc(ui.lgU)}" placeholder="Ingrese su código de postulante" required></label>
        <label>Clave<span class="lg-clave"><input name="c" type="password" placeholder="••••••••" required><button type="button" data-act="lg-ver" aria-label="Mostrar clave"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zm10 4a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"/><path class="tacha" d="M4 4l16 16"/></svg></button></span></label>
        ${ui.lgErr ? `<p class="lg-err">${esc(ui.lgErr)}</p>` : ""}
        <button class="lg-btn" type="submit">Ingresar <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5z" fill="#26a69a"/><path d="M12 7l1.5 3.2 3.5.4-2.6 2.4.7 3.5-3.1-1.8-3.1 1.8.7-3.5L7 10.6l3.5-.4z" fill="#fff"/></svg></button>
        <button type="button" class="lg-olvide" data-act="lg-olvide">Olvidé mi contraseña</button>
      </form>
      <div class="lg-card lg-mini"><button type="button" class="lg-pill" data-act="lg-reglas">¿Cómo se calcula mi % de faltas?</button></div>
    </div>
    <div class="lg-col lg-der">
      ${MODO_DEMO ? `<section class="lg-card lg-acc"><h3>Accesos de prueba</h3>
        <p class="sub">Datos ficticios (restricción R-06). Pulsa un usuario para completarlo.</p>
        <table class="kv lg-t"><thead><tr><th>Usuario</th><th>Contraseña</th><th>Caso que muestra</th></tr></thead><tbody>${cuentas}</tbody></table>
      </section>` : ""}
      <section class="lg-card lg-dir"><h2>¿Tienes dudas?</h2>
        <table><thead><tr><th>Tienes duda sobre...</th><th>Acércate a:</th></tr></thead><tbody>
          <tr class="lg-dest"><td>¿Tu porcentaje de faltas no coincide con tu asistencia?<br>¿Quieres justificar una falta?<br>¿Cuándo vence tu plazo para justificar?</td>
            <td>Oficina del CEPRE UNAM, Filial Ilo.<br>Presenta tu FUT con el documento que sustenta la falta, mientras estés entre el 11&nbsp;% y el 25&nbsp;%.</td></tr>
          <tr><td>¿Cambió tu celular o el de tu apoderado?<br>¿No te llegan las alertas por WhatsApp?</td>
            <td>Oficina del CEPRE UNAM, Filial Ilo, para actualizar tus datos de contacto.</td></tr>
          <tr><td>¿Dudas sobre tu horario, tu grupo o tu aula?</td>
            <td>Coordinación académica del CEPRE.</td></tr>
          <tr><td>¿No recuerdas tu clave?<br>¿El aula virtual no funciona bien?</td>
            <td>Oficina del CEPRE UNAM, Filial Ilo, con tu DNI.</td></tr>
        </tbody></table></section>
    </div>
    ${ui.lgModal ? `<div class="lg-modal" data-act="lg-cerrar"><div class="lg-card" role="dialog" aria-label="Cómo se calcula el porcentaje de faltas">
      <button type="button" class="lg-x" data-act="lg-cerrar" aria-label="Cerrar">✕</button>
      <h3>¿Cómo se calcula mi % de faltas?</h3>
      <p>Es el número de faltas entre el total de sesiones del ciclo. Las tardanzas no cuentan como falta y las faltas justificadas tampoco.</p>
      <ul><li><b>Menos de 10&nbsp;%:</b> asistencia normal.</li><li><b>Al llegar al 10&nbsp;%:</b> recibes una alerta por WhatsApp o SMS (y tu apoderado, si eres menor de edad).</li>
      <li><b>Entre 11&nbsp;% y 25&nbsp;%:</b> todavía puedes justificar tus faltas con un FUT en la oficina del CEPRE.</li><li><b>Al llegar al 25&nbsp;%:</b> pierdes el derecho a rendir el examen.</li></ul></div></div>` : ""}
  </div>`;
}

// ------------------------------------------------------------------ comunes
function chip(k, t) { return `<span class="chip chip-${k}">${esc(t)}</span>`; }

function vistaTelefono() {
  const ns = S.notifs.filter((n) => (n.canal === "WhatsApp" || n.canal === "SMS") && n.ref === S.sesion).slice(-40).reverse();
  return `<div class="phone"><div class="phone-top"><b>${ico("whatsapp")} Mensajes enviados</b><span>alertas de este postulante y su apoderado${MODO_DEMO ? " · simulación" : ""}</span><button data-act="tel" aria-label="Cerrar">✕</button></div>
    <div class="bubbles">${ns.length ? ns.map((n) => `<div class="bubble ${n.estado === "fallido" ? "fail" : ""}"><div class="bh"><b>${esc(n.nombre)}</b><span>${esc(n.dest)} · ${esc(n.canal)} · ${esc(n.celular)}</span></div>
      <div>${esc(n.texto)}</div><div class="bt">${fmtH(n.fecha)} ${n.estado === "fallido" ? "· ✕ no entregado" : "· ✓✓"}</div></div>`).join("") : `<p class="empty">Sin mensajes.</p>`}</div></div>`;
}

function render() {
  if (!S) return;
  const logueado = !!P(S.sesion);
  document.body.classList.toggle("en-login", !logueado);
  document.getElementById("demo-fecha").textContent = `Fin de semana ${S.finde} de ${FINES_DE_SEMANA} · hoy: ${fmtLargo(hoy())}`;
  if (logueado) ui.postulanteId = S.sesion;
  document.getElementById("app").innerHTML = logueado ? vistaPostulante() : vistaLogin();
  const tel = document.getElementById("tel");
  if (!logueado) ui.telefono = false;
  tel.classList.toggle("open", ui.telefono);
  tel.innerHTML = ui.telefono ? vistaTelefono() : "";
  document.querySelector(".wa-fab").style.display = logueado ? "" : "none";
  guardar();
}
// Abre o cierra la ventana de ayuda del login sin perder lo que ya se escribió.
function renderLogin(modal) {
  const u = document.querySelector('input[name="u"]'), c = document.querySelector('input[name="c"]');
  const cv = c ? c.value : "", tipo = c ? c.type : "password";
  if (u) ui.lgU = u.value;
  ui.lgModal = modal; render();
  const n = document.querySelector('input[name="c"]'); if (n) { n.value = cv; n.type = tipo; document.querySelector('[data-act="lg-ver"]')?.classList.toggle("on", tipo === "text"); }
}
function toast(t) {
  const el = document.getElementById("toast");
  el.textContent = t; el.classList.add("show");
  clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.remove("show"), 4200);
}

// ------------------------------------------------------------------ eventos
document.addEventListener("submit", (ev) => {
  if (ev.target.dataset.form !== "login") return;
  ev.preventDefault();
  const f = new FormData(ev.target), u = String(f.get("u")).trim(), c = String(f.get("c"));
  const cta = S.cuentas.find((x) => x.usuario === u && x.clave === c);
  ui.lgU = u;
  if (!cta) { ui.lgErr = "Usuario o contraseña incorrectos."; render(); return; }
  ui.lgErr = ""; S.sesion = cta.pid; ui.pSec = "cursos"; ui.cursoId = null;
  render(); window.scrollTo(0, 0);
});
document.addEventListener("click", (ev) => {
  const b = ev.target.closest("[data-act]");
  if (!b) return;
  const act = b.dataset.act, v = b.dataset.v, p = P(S.sesion);
  if (act === "psec") { ui.pSec = v; ui.cursoId = null; }
  else if (act === "curso") { ui.pSec = "curso"; ui.cursoId = v; window.scrollTo(0, 0); }
  else if (act === "material") { toast(`Material de la semana ${v}: en el sistema real se abre el archivo que subió el docente.`); return; }
  else if (act === "tel") ui.telefono = !ui.telefono;
  else if (act === "ham") { document.body.classList.toggle("side-off"); return; }
  else if (act === "lg-ver") { const n = document.querySelector('input[name="c"]'); if (n) { n.type = n.type === "password" ? "text" : "password"; b.classList.toggle("on", n.type === "text"); b.setAttribute("aria-label", n.type === "text" ? "Ocultar clave" : "Mostrar clave"); n.focus(); } return; }
  else if (act === "lg-aviso") { ui.lgAviso = false; b.closest(".lg-aviso")?.remove(); return; }
  else if (act === "lg-olvide") { toast("Acércate a la oficina del CEPRE UNAM, Filial Ilo, con tu DNI para restablecer tu clave."); return; }
  else if (act === "lg-reglas") { renderLogin(true); return; }
  else if (act === "lg-cerrar") { if (ev.target.classList.contains("lg-modal") || ev.target.closest(".lg-x")) renderLogin(false); return; }
  else if (act === "fill") { ui.lgU = v; ui.lgErr = ""; render(); const c = document.querySelector('input[name="c"]'); if (c) { c.value = S.cuentas.find((x) => x.usuario === v).clave; c.focus(); } return; }
  else if (act === "logout") { S.sesion = null; ui.lgErr = ""; ui.telefono = false; }
  else if (act === "demo-off" || act === "demo-on") { const off = act === "demo-off"; document.body.classList.toggle("demo-off", off); try { localStorage.setItem("cepre-demo-off", off ? "1" : ""); } catch (e) { /* sin almacenamiento */ } return; }
  else if (act === "finde") {
    const r = avanzarFinde(false);
    if (!r) { toast("Ya terminó la Fase I: no quedan fines de semana por simular."); return; }
    const mio = p ? S.notifs.filter((n) => n.ref === p.id && n.dest === "Postulante" && D(n.fecha) >= sabado(r.f)).length : 0;
    toast(`El CEPRE registró la asistencia del fin de semana ${r.f}.${p ? ` Tu % de faltas ahora es ${pct2(pctF(p))} %${mio ? " y recibiste una alerta nueva" : ""}.` : ""}`);
  } else if (act === "justificar") {
    if (!p) { toast("Primero ingresa con un usuario de prueba."); return; }
    const c = cuenta(p);
    if (c.pf >= CONFIG.umbralPierde) { toast("Con 25 % o más de faltas el CEPRE ya no admite justificaciones (RN-005)."); return; }
    if (c.pf < CONFIG.umbralJustificaMin) { toast("Este postulante aún no puede justificar: sus faltas están por debajo del 11 % (RN-005)."); return; }
    const i = p.marcas.lastIndexOf("F");
    if (i < 0) { toast("No hay faltas por justificar."); return; }
    p.marcas[i] = "J";
    const s = SESIONES[i];
    notificar({ fecha: ahora().toISOString(), tipo: "Falta justificada", ref: p.id, dest: "Postulante", nombre: p.nombre, celular: "—", canal: "Aviso en el portal", estado: "publicado",
      texto: `Tu falta del ${fmtLargo(s.fecha)} (${cursoEnSesion(p.grupo, s).nombre}) fue registrada como «Justificado» tras verificar tu FUT.` });
    toast("El CEPRE verificó el FUT: la falta ahora figura como «Justificado» y hay un aviso nuevo.");
  } else if (act === "reset") {
    if (!confirm("¿Reiniciar la demo con los datos ficticios iniciales? Se cerrará la sesión.")) return;
    nuevoEstado(); ui.pSec = "cursos"; ui.cursoId = null; ui.lgU = ""; toast("Demo reiniciada.");
  } else return;
  render();
});
document.addEventListener("input", (ev) => {
  const k = ev.target.dataset.in;
  if (k === "verAsisHorario" || k === "soloFaltas") { ui[k] = ev.target.checked; render(); }
});
if (!cargar()) nuevoEstado();
if (MODO_DEMO) document.body.classList.add("con-demo");
try { if (localStorage.getItem("cepre-demo-off")) document.body.classList.add("demo-off"); } catch (e) { /* sin almacenamiento */ }
// Enlaces directos (después de ingresar): #cursos, #horarios, #asistencia, #avisos, #datos
(function () {
  const sec = decodeURIComponent(location.hash.slice(1)).split("/").pop();
  if (["cursos", "horarios", "asistencia", "avisos", "datos"].includes(sec)) ui.pSec = sec;
})();
render();
