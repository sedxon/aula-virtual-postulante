// Datos FICTICIOS del prototipo (restricción R-06: no se usan datos reales de CEPRE).
// La estructura (periodo, grupos de Ilo, 105 sesiones, cursos por área, columnas de asistencia)
// sigue lo observado en las pantallas mostradas en la entrevista del 24/09/2026.
"use strict";

const CONFIG = {
  periodo: "2027 I FASE I",
  sedeSemestre: "ILO 2027-I",
  inicio: new Date(2026, 8, 19),   // sáb 19/09/2026: primera sesión vista en el módulo
  totalSesiones: 105,              // columna TOTAL del módulo de asistencia
  sesionesPorDia: 5,
  umbralAlerta: 10,                // RN-004
  umbralJustificaMin: 11,          // RN-005
  umbralPierde: 25,                // RN-003
  finesDeSemanaIniciales: 4,       // 19-20/09, 26-27/09, 03-04/10 y 10-11/10 ya dictados al 12/10/2026
  diaLimiteTexto: "jueves 23:59 previo al fin de semana (supuesto, por confirmar con CEPRE)",
};

const BLOQUES = ["07:30 – 10:00", "10:00 – 12:30", "14:10 – 15:50", "15:50 – 17:30", "17:30 – 19:10"];
// Franjas de 50 minutos como en "Mis Horarios" de SIGEUN; cada bloque = [franja inicial, número de franjas].
const FRANJAS = ["07:30 am", "08:20 am", "09:10 am", "10:00 am", "10:50 am", "11:40 am", "12:30 pm", "13:20 pm",
  "14:10 pm", "15:00 pm", "15:50 pm", "16:40 pm", "17:30 pm", "18:20 pm", "19:10 pm", "20:00 pm"];
const BLOQUE_FRANJA = [[0, 3], [3, 3], [8, 2], [10, 2], [12, 2]];

const AREAS = {
  ING: ["ING-MAT1|Aritmética - Álgebra", "ING-MAT2|Geometría - Trigonometría", "ING-RM|Razonamiento Matemático",
    "ING-RV|Razonamiento Verbal", "ING-FIS|Física", "ING-QUI|Química", "ING-BIO|Biología", "ING-LEN|Lenguaje",
    "ING-HIS|Historia", "ING-GEO|Geografía"],
  SOCI: ["SOC-MAT1|Aritmética - Álgebra", "SOC-MAT2|Geometría - Trigonometría", "SOC-RM|Razonamiento Matemático",
    "SOC-RV|Razonamiento Verbal", "SOC-LEN|Lenguaje", "SOC-LIT|Literatura", "SOC-HIS|Historia", "SOC-GEO|Geografía",
    "SOC-ECO|Economía", "SOC-PSI|Psicología"],
  SAL: ["SAL-MAT1|Aritmética - Álgebra", "SAL-MAT2|Geometría - Trigonometría", "SAL-RM|Razonamiento Matemático",
    "SAL-RV|Razonamiento Verbal", "SAL-BIO|Biología", "SAL-QUI|Química", "SAL-FIS|Física", "SAL-LEN|Lenguaje",
    "SAL-PSI|Psicología", "SAL-HIS|Historia"],
};
const GRUPOS = [
  { id: "ILO-ING-01", area: "ING", aula: "Aula 101" }, { id: "ILO-ING-02", area: "ING", aula: "Aula 102" },
  { id: "ILO-SOCI-01", area: "SOCI", aula: "Aula 201" }, { id: "ILO-SOCI-02", area: "SOCI", aula: "Aula 202" },
  { id: "ILO-SAL-01", area: "SAL", aula: "Aula 103" },
];
// Docentes ficticios: uno por nombre de curso (Lenguaje y Literatura comparten docente).
const DOCENTES_POR_CURSO = {
  "Aritmética - Álgebra": "QUISPE MAMANI, ELENA ROSA", "Geometría - Trigonometría": "SALAS PONCE, RAÚL ANDRÉS",
  "Razonamiento Matemático": "VARGAS CHURA, ARTURO", "Razonamiento Verbal": "CORNEJO LAURA, HUGO MARTÍN",
  "Física": "PAREDES APAZA, GLORIA INÉS", "Química": "ZAPATA CUTIPA, VÍCTOR", "Biología": "LLERENA ROJAS, KARINA",
  "Lenguaje": "BENAVIDES PARI, SILVIA", "Literatura": "BENAVIDES PARI, SILVIA", "Historia": "BEGAZO FLORES, ÓSCAR",
  "Geografía": "NÚÑEZ CONDORI, PATRICIA", "Economía": "HERRERA CHOQUE, JULIO", "Psicología": "TALAVERA HUANCA, MÓNICA",
};
const COLORES = ["#e8b4b4", "#d9a6e5", "#b9c7f7", "#e3b9f7", "#a8d6f2", "#e9f0c4", "#f4a9c9", "#9fc8bb", "#b2aca4", "#9fd9cd"];

const NOMBRES = ["LUIS", "MARÍA", "JOSÉ", "ANA", "CARLOS", "LUCÍA", "JORGE", "ROSA", "MIGUEL", "CARMEN", "DIEGO",
  "VALERIA", "KEVIN", "FIORELLA", "BRAYAN", "CAMILA", "JHON", "MILAGROS", "RENZO", "ANDREA", "PIERO", "DANIELA",
  "ANTHONY", "XIMENA", "SEBASTIÁN", "NICOLE", "JOEL", "KIARA", "FRANCO", "ALEXANDRA", "GABRIEL", "MAYRA", "ALDAIR",
  "YESENIA", "IVÁN", "SOFÍA", "MARCO", "GIANELLA", "BRUNO", "LUANA"];
const APELLIDOS = ["QUISPE", "MAMANI", "FLORES", "CONDORI", "HUANCA", "RAMOS", "CHURA", "APAZA", "VARGAS", "CUTIPA",
  "CHOQUE", "GUTIÉRREZ", "PARI", "COAQUIRA", "ROJAS", "MENDOZA", "CALIZAYA", "LAURA", "PONCE", "ZEBALLOS"];

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function celularFicticio(rnd) {
  let s = "9";
  for (let i = 0; i < 8; i++) s += Math.floor(rnd() * 10);
  return s.slice(0, 3) + " " + s.slice(3, 6) + " " + s.slice(6);
}
function edadEn(nac, fecha) {
  const n = typeof nac === "string" ? new Date(nac + "T00:00:00") : nac;
  fecha = new Date(fecha);
  let e = fecha.getFullYear() - n.getFullYear();
  const m = fecha.getMonth() - n.getMonth();
  if (m < 0 || (m === 0 && fecha.getDate() < n.getDate())) e--;
  return e;
}

// Sesiones del periodo: 5 por día, sábado y domingo, hasta completar 105.
function construirSesiones() {
  const ses = [];
  let fin = 0;
  while (ses.length < CONFIG.totalSesiones) {
    for (let k = 0; k < 2 && ses.length < CONFIG.totalSesiones; k++) {
      const fecha = new Date(CONFIG.inicio);
      fecha.setDate(fecha.getDate() + 7 * fin + k);
      for (let b = 0; b < CONFIG.sesionesPorDia && ses.length < CONFIG.totalSesiones; b++) {
        ses.push({ i: ses.length, finde: fin + 1, dia: k, bloque: b, fecha: fecha.toISOString().slice(0, 10) });
      }
    }
    fin++;
  }
  return ses;
}
const SESIONES = construirSesiones();
const FINES_DE_SEMANA = Math.max(...SESIONES.map((s) => s.finde));

// Cursos de un grupo con su ubicación en el horario (día 0 = sábado, 1 = domingo).
function cursosDeGrupo(g, gi) {
  return AREAS[g.area].map((x, j) => {
    const [codigo, nombre] = x.split("|");
    const slot = (j + gi * 3) % 10;
    return { id: `${g.id}|${codigo}`, codigo, nombre, grupo: g.id, docente: DOCENTES_POR_CURSO[nombre],
      dia: Math.floor(slot / 5), bloque: slot % 5, color: COLORES[j] };
  });
}
const CURSOS = GRUPOS.flatMap((g, gi) => cursosDeGrupo(g, gi));
const cursoEnSesion = (grupo, s) => CURSOS.find((c) => c.grupo === grupo && c.dia === s.dia && c.bloque === s.bloque);

function generarPostulantes(seed = 20261012) {
  const rnd = mulberry32(seed);
  const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
  const tasas = [];
  for (let i = 0; i < 40; i++) tasas.push(i < 25 ? 0.03 : i < 32 ? 0.14 : i < 37 ? 0.33 : i < 39 ? 0.45 : 0.75);
  for (let i = tasas.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [tasas[i], tasas[j]] = [tasas[j], tasas[i]]; }
  const usados = new Set();
  const ps = [];
  for (let i = 0; i < 40; i++) {
    let ap, no;
    do { ap = `${pick(APELLIDOS)} ${pick(APELLIDOS)}`; no = `${pick(NOMBRES)} ${pick(NOMBRES)}`; } while (usados.has(ap + no));
    usados.add(ap + no);
    const edad = 16 + Math.floor(rnd() * 5);
    const nac = new Date(2026 - edad, Math.floor(rnd() * 12), 1 + Math.floor(rnd() * 27));
    const menor = edadEn(nac, new Date(2026, 9, 12)) < 18;
    ps.push({
      id: "P" + String(i + 1).padStart(3, "0"),
      codigo: "2027" + String(10000 + Math.floor(rnd() * 89999)),
      dni: String(70000000 + Math.floor(rnd() * 9999999)),
      apellidos: ap, nombres: no, nombre: `${ap}, ${no}`,
      grupo: GRUPOS[i % GRUPOS.length].id,
      nacimiento: nac.toISOString().slice(0, 10),
      celular: celularFicticio(rnd),
      canal: rnd() < 0.8 ? "WhatsApp" : "SMS",
      apoderado: menor ? { nombre: `${pick(NOMBRES)} ${ap.split(" ")[0]}`, celular: celularFicticio(rnd) } : null,
      tasa: tasas[i], tardanza: 0.04,
      marcas: [],   // por sesión: "A" asistió, "T" tardanza, "F" falta, "J" justificado
      alertas: {},  // RN-012: una alerta por umbral y por periodo
    });
  }
  const conFaltas = ps.filter((p) => p.tasa >= 0.33);
  const invalido = conFaltas.find((p) => !p.apoderado) || conFaltas[0];
  invalido.celular = "95 123";                       // número inválido → aviso dentro del portal
  const menorSinApo = conFaltas.find((p) => p.apoderado && p !== invalido);
  if (menorSinApo) menorSinApo.apoderado.celular = ""; // menor sin celular de apoderado (RN-009)
  return ps;
}
