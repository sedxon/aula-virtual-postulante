# Aula Virtual del Postulante · CEPRE UNAM Filial Ilo

Prototipo del **Sistema de seguimiento académico del postulante** (Análisis y Diseño de Sistemas I, UNAM 2026-II).
Muestra la situación propuesta (TO BE) desde el lado del postulante, con el aspecto del Aula Virtual de SIGEUN.

Funciona con **datos ficticios** (restricción R-06). La vinculación con el Módulo CEPRE se hará con el usuario de prueba, cuando se entregue.

## Accesos de prueba

| Usuario | Contraseña | Caso que muestra |
|---|---|---|
| 202710001 | cepre2027 | Asistencia normal (menos de 10 % de faltas) |
| 202710002 | cepre2027 | En alerta: ya puede justificar (entre 11 % y 25 %); menor de edad sin celular de apoderado |
| 202710003 | cepre2027 | Superó el 25 %: sin derecho a examen |

En la pantalla de ingreso, pulsar un usuario lo completa solo.

## Pantallas

| Sección | Qué hace |
|---|---|
| Mis Cursos | Cursos del grupo, % de faltas con los límites de 10 % y 25 %, y si el material de la semana está disponible |
| Contenido del curso | Material por semana (disponible, pendiente o no subido) y la asistencia del postulante en ese curso |
| Mis Horarios | El horario de SIGEUN con la asistencia del último fin de semana en cada bloque |
| Mi Asistencia | Contadores del módulo (Total 105, Asistió, Tardanza, Falta, Justificado), detalle por sesión y cómo justificar en persona con FUT |
| Avisos | Alertas del 10 % y 25 % y faltas justificadas |
| Mis Datos | Datos del postulante y a qué celular llegan las alertas (y al apoderado si es menor) |

El botón de WhatsApp (abajo a la derecha) muestra los mensajes que el sistema envió al postulante y a su apoderado.

## Barra amarilla de la demo

Simula lo que hace el CEPRE, que el postulante no controla:

- **Registrar siguiente fin de semana:** el módulo marca la asistencia y el sistema envía las alertas que correspondan.
- **Aprobar justificación (FUT):** el CEPRE verifica el FUT y la última falta pasa a «Justificado» (solo entre 11 % y 25 %, RN-005).
- **Reiniciar demo:** vuelve a los datos iniciales y cierra la sesión.

## Reglas de negocio que aplica

RN-003 (25 % pierde el derecho a examen), RN-004 (alerta al 10 %), RN-005 (justificación entre 11 % y 25 %), RN-006 (alerta también al apoderado del menor), RN-008 (alertas por WhatsApp o SMS, nunca por correo), RN-009 (menor sin celular de apoderado), RN-011 (menor de edad), RN-012 (una alerta por umbral).

## Cómo abrirlo sin internet

Doble clic en `index.html`. No necesita servidor.

## Archivos

- `index.html`: la página y la barra de la demo.
- `css/styles.css`: estilos.
- `js/data.js`: datos ficticios, periodo, grupos, cursos y horario.
- `js/app.js`: reglas de negocio, alertas, cuentas de prueba y simulación.
- `js/vistas.js`: las pantallas.
