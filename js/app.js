// Prototipo del Sistema de seguimiento académico del postulante — CEPRE UNAM Filial Ilo.
// Lógica de negocio del TO BE (CUN01 y CUN02). Las pantallas están en vistas.js. Datos ficticios.
"use strict";

const KEY = "cepre-aula-postulante-v1";
let S;
const ui = {
  vista: "postulante",         // postulante | cepre | monitor | docente
  pSec: "cursos",              // cursos | horarios | asistencia | avisos | datos
  cSec: "asistencias",         // asistencias | alertas | justif
  detalleId: null,             // postulante abierto con «Ver asistencia» en el Módulo CEPRE
  postulanteId: null, docente: null,
  grupo: "ILO-ING-01", q: "", minFaltas: 0, soloFaltas: false, verAsisHorario: true,
  matGrupo: "ILO-ING-01", matFinde: null, telefono: false,
  cursoId: null, lgU: "", lgErr: "",
};

// ------------------------------------------------------------------ utilidades
function rand() {
  let t = (S.seed = (S.seed + 0x6D2B79F5) | 0);
  t = Math.imul(t ^ (t >>> 15), 1 | t);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pad = (n) => String(n).padStart(2, "0");
const D = (x) => (typeof x === "string" && x.length === 10 ? new Date(x + "T00:00:00") : new Date(x));
const fmt = (d) => { d = D(d); return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`; };
const fmtH = (d) => { d = D(d); return `${fmt(d)} ${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "set", "oct", "nov", "dic"];
const DIAS = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];
const fmtLargo = (d) => { d = D(d); return `${DIAS[d.getDay()]}, ${d.getDate()} ${MESES[d.getMonth()]}. ${d.getFullYear()}`; };
const pct2 = (n) => (Math.round(n * 100) / 100).toLocaleString("es-PE", { maximumFractionDigits: 2 });
const celularValido = (c) => /^9\d{2} \d{3} \d{3}$/.test(c || "");

function sabado(finde) { const d = new Date(CONFIG.inicio); d.setDate(d.getDate() + 7 * (finde - 1)); return d; }
function diaLimite(finde) { const d = sabado(finde); d.setDate(d.getDate() - 2); d.setHours(23, 59); return d; }
function hoy() { const d = sabado(S.finde); d.setDate(d.getDate() + 2); d.setHours(9, 0); return d; }
function ahora() { const d = hoy(), n = new Date(); d.setHours(n.getHours(), n.getMinutes()); return d; }
const esMenor = (p, f = hoy()) => edadEn(p.nacimiento, f) < 18; // RN-011

function cuenta(p) {
  const c = { A: 0, T: 0, F: 0, J: 0 };
  p.marcas.forEach((m) => c[m]++);
  c.total = CONFIG.totalSesiones;
  c.sin = CONFIG.totalSesiones - p.marcas.length;
  c.pf = (c.F / CONFIG.totalSesiones) * 100;   // como el módulo: faltas ÷ total (9/105 = 8,57 %)
  c.pj = (c.J / CONFIG.totalSesiones) * 100;
  return c;
}
const pctF = (p) => cuenta(p).pf;
const limiteFaltas = () => Math.ceil((CONFIG.umbralPierde / 100) * CONFIG.totalSesiones);
function estadoDe(pf) { // RN-003, RN-004, RN-005
  if (pf >= CONFIG.umbralPierde) return { k: "pierde", t: "Sin derecho a examen" };
  if (pf >= CONFIG.umbralJustificaMin) return { k: "alerta", t: "En alerta · puede justificar" };
  if (pf >= CONFIG.umbralAlerta) return { k: "alerta", t: "En alerta" };
  return { k: "normal", t: "Normal" };
}
const P = (id) => S.postulantes.find((p) => p.id === id);
const cursosGrupo = (g) => CURSOS.filter((c) => c.grupo === g);
const docentes = () => [...new Set(CURSOS.map((c) => c.docente))].sort();

function guardar() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* sin almacenamiento */ } }
function cargar() { try { const r = localStorage.getItem(KEY); if (r) { S = JSON.parse(r); return true; } } catch (e) { /* ignorar */ } return false; }

// ------------------------------------------------------------------ notificaciones (RN-006, RN-008, RN-012)
function notificar(n) { S.notifs.push(Object.assign({ id: "N" + (S.notifs.length + 1), estado: "enviado" }, n)); }

function enviarAlerta(p, umbral, fecha) {
  const c = cuenta(p), pf = pct2(c.pf), nom = p.nombres.split(" ")[0];
  const txt = umbral === 25
    ? `CEPRE UNAM Filial Ilo: ${nom}, alcanzaste el ${pf} % de faltas (${c.F} de ${c.total} sesiones). Con 25 % se pierde el derecho a rendir el examen.`
    : `CEPRE UNAM Filial Ilo: ${nom}, registras ${c.F} faltas (${pf} % de ${c.total} sesiones). Al 25 % se pierde el derecho a rendir el examen.`;
  const tipo = umbral === 25 ? "Alerta 25 %" : "Alerta 10 %";
  const base = { fecha, tipo, ref: p.id };
  if (celularValido(p.celular)) notificar({ ...base, dest: "Postulante", nombre: p.nombre, celular: p.celular, canal: p.canal, texto: txt });
  else { // CUN02, flujo alternativo 5
    notificar({ ...base, dest: "Postulante", nombre: p.nombre, celular: p.celular, canal: p.canal, texto: txt, estado: "fallido" });
    notificar({ ...base, tipo: "Aviso en el portal", dest: "Postulante", nombre: p.nombre, celular: "—", canal: "Aula Virtual C.P.", texto: txt, estado: "publicado" });
  }
  if (esMenor(p, fecha)) { // RN-006
    if (p.apoderado && celularValido(p.apoderado.celular)) {
      notificar({ ...base, dest: "Apoderado", nombre: p.apoderado.nombre, celular: p.apoderado.celular, canal: "WhatsApp",
        texto: `CEPRE UNAM Filial Ilo: Estimado(a) apoderado(a), ${p.nombres} ${p.apellidos} registra ${c.F} faltas (${pf} % de ${c.total} sesiones). Al 25 % pierde el derecho a rendir el examen.` });
    } else { // CUN02, flujo alternativo 4 (RN-009)
      notificar({ ...base, tipo: "Dato faltante", dest: "Coordinación", nombre: "Coordinación académica", celular: "—", canal: "Reporte",
        texto: `Postulante menor de edad ${p.nombre} sin celular de apoderado: la alerta solo se envió al postulante (RN-009).`, estado: "publicado" });
    }
  }
  p.alertas[umbral] = D(fecha).toISOString();
}
function procesarAlertas(fecha) {
  let n = 0;
  for (const p of S.postulantes) {
    const pf = pctF(p);
    if (pf >= CONFIG.umbralPierde && !p.alertas[25]) { enviarAlerta(p, 25, fecha); p.alertas[10] = p.alertas[10] || p.alertas[25]; n++; }
    else if (pf >= CONFIG.umbralAlerta && !p.alertas[10]) { enviarAlerta(p, 10, fecha); n++; }
  }
  return n;
}

// ------------------------------------------------------------------ material docente (CUN01, RN-013)
function tasaDocente(nombre) { let h = 0; for (const ch of nombre) h = (h * 31 + ch.charCodeAt(0)) % 997; return h % 3 === 0 ? 0.55 : 0.9; }
function abrirMaterial(f, historico) {
  for (const c of CURSOS) {
    S.material[c.id] = S.material[c.id] || {};
    const temprano = rand() < tasaDocente(c.docente) * 0.65;
    const fecha = diaLimite(f); fecha.setDate(fecha.getDate() - (temprano ? 3 + Math.floor(rand() * 3) : 0)); fecha.setHours(19, 30);
    S.material[c.id][f] = temprano ? { estado: "cumplió", fecha: fecha.toISOString() } : { estado: "pendiente", fecha: null };
  }
  if (historico) {
    const r = diaLimite(f); r.setDate(r.getDate() - 1); r.setHours(10, 0);
    enviarRecordatorios(f, r);
    for (const c of CURSOS) {
      const m = S.material[c.id][f];
      if (m.estado === "pendiente" && rand() < tasaDocente(c.docente) * 0.85) { const x = diaLimite(f); x.setHours(21, 0); S.material[c.id][f] = { estado: "cumplió", fecha: x.toISOString() }; }
    }
  }
}
function enviarRecordatorios(f, fecha) {
  let n = 0;
  for (const doc of docentes()) {
    const pend = CURSOS.filter((c) => c.docente === doc && S.material[c.id]?.[f]?.estado === "pendiente");
    if (!pend.length) continue;
    // CUN01: el recordatorio se muestra dentro del sistema; WhatsApp se reserva para el % de faltas
    notificar({ fecha: D(fecha).toISOString(), tipo: "Recordatorio", ref: doc, finde: f, dest: "Docente", nombre: doc, celular: "—", canal: "Aviso en el portal", estado: "publicado",
      texto: `Falta subir al aula virtual el material del fin de semana ${f} de: ${pend.map((c) => `${c.codigo} (${c.grupo})`).join(", ")}. Plazo: ${fmt(diaLimite(f))} 23:59.` });
    n++;
  }
  return n;
}
function cerrarMaterial(f, historico) {
  let n = 0;
  for (const c of CURSOS) {
    const m = S.material[c.id]?.[f];
    if (m && m.estado === "pendiente") {
      m.estado = "incumplió"; n++;
      S.incumplimientos.push({ curso: c.id, finde: f, fecha: diaLimite(f).toISOString() });
      if (historico && rand() < 0.5) { const x = diaLimite(f); x.setDate(x.getDate() + 1); m.estado = "fuera de plazo"; m.fecha = x.toISOString(); }
    }
  }
  return n;
}

// ------------------------------------------------------------------ avance del periodo
function avanzarFinde(historico) {
  const f = S.finde + 1;
  if (f > FINES_DE_SEMANA) return null;
  const inc = cerrarMaterial(f, historico);
  const ses = SESIONES.filter((s) => s.finde === f);
  for (const p of S.postulantes) {
    for (const s of ses) { const r = rand(); p.marcas[s.i] = r < p.tasa ? "F" : r < p.tasa + p.tardanza ? "T" : "A"; }
  }
  S.finde = f;
  const alertas = procesarAlertas(hoy().toISOString());
  if (f < FINES_DE_SEMANA) abrirMaterial(f + 1, historico && f + 1 <= CONFIG.finesDeSemanaIniciales);
  return { f, alertas, inc };
}
function nuevoEstado() {
  S = { seed: 4242, finde: 0, postulantes: generarPostulantes(), notifs: [], justifs: [], incumplimientos: [], material: {} };
  abrirMaterial(1, true);
  for (let f = 1; f <= CONFIG.finesDeSemanaIniciales; f++) avanzarFinde(true);
  elegirDemo();
  crearCuentas();
}
// Accesos de prueba: tres postulantes ficticios que muestran los tres estados (RN-003 a RN-005).
const CLAVE_DEMO = "cepre2027";
// Los controles de la demo y los accesos de prueba solo aparecen con ?demo en la dirección.
const MODO_DEMO = new URLSearchParams(location.search).has("demo");
function crearCuentas() {
  const ps = S.postulantes, est = (p) => estadoDe(pctF(p));
  const justif = P(ui.postulanteId);
  const normal = ps.find((p) => est(p).k === "normal" && esMenor(p)) || ps.find((p) => est(p).k === "normal");
  const pierde = ps.find((p) => est(p).k === "pierde");
  const elegidos = [[normal, "Asistencia normal (menos de 10 % de faltas)"],
    [justif, "En alerta: ya puede justificar (entre 11 % y 25 %)"],
    [pierde, "Superó el 25 %: sin derecho a examen"]].filter(([p]) => p);
  S.cuentas = elegidos.map(([p, desc], i) => { p.codigo = "20271000" + (i + 1); return { usuario: p.codigo, clave: CLAVE_DEMO, pid: p.id, desc }; });
  S.sesion = null;
}
function elegirDemo() {
  const demo = S.postulantes.find((p) => estadoDe(pctF(p)).t.includes("justificar")) || S.postulantes[0];
  ui.postulanteId = demo.id; ui.grupo = demo.grupo; ui.matGrupo = demo.grupo; ui.docente = docentes()[0]; ui.matFinde = S.finde + 1;
}
