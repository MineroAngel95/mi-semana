/* =========================================================
   HORARIO.JS
   Datos del horario semanal y funciones para renderizarlo.

   Cada día es una lista de "bloques" con:
     inicio, fin      -> "HH:MM"
     tipo              -> categoría (usada para colores/íconos)
     titulo, emoji      -> lo que se muestra
     nota (opcional)    -> texto adicional
     finSiguienteDia    -> true si el bloque termina después
                           de medianoche (ej: trabajo hasta la 01:00)

   Prioridades respetadas al construir este horario:
   1) Dormir ~7h30, 2) Estudio L-V 07:00-13:00 (fijo),
   3) Trabajo (fijo), 4) Alimentación y descanso,
   5) Entrenamiento, 6) Tareas/estudio personal,
   7) Postres, 8) Tiempo libre.
   ========================================================= */

const CATEGORIAS = {
  estudio:   { emoji: '📚', label: 'Estudio' },
  trabajo:   { emoji: '💼', label: 'Trabajo' },
  ejercicio: { emoji: '🏋️', label: 'Ejercicio' },
  sueno:     { emoji: '😴', label: 'Sueño' },
  comida:    { emoji: '🍽️', label: 'Alimentación' },
  tareas:    { emoji: '📝', label: 'Tareas' },
  postres:   { emoji: '🍰', label: 'Postres' },
  descanso:  { emoji: '☕', label: 'Descanso' },
};

const DIAS = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo'];
const DIAS_LABEL = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
const DIAS_CORTO = ['LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB', 'DOM'];

const HORARIO_SEMANAL = {
  lunes: [
    { inicio: '06:30', fin: '07:15', tipo: 'descanso', emoji: '🪥', titulo: 'Despertar y prepararse' },
    { inicio: '07:15', fin: '13:00', tipo: 'estudio', emoji: '📚', titulo: 'Instituto (horario fijo)' },
    { inicio: '13:00', fin: '14:00', tipo: 'comida', emoji: '🍽️', titulo: 'Almuerzo' },
    { inicio: '14:00', fin: '15:00', tipo: 'estudio', emoji: '📖', titulo: 'Estudios' },
    { inicio: '15:00', fin: '16:00', tipo: 'postres', emoji: '🍰', titulo: 'Preparar postres con un amigo' },
    { inicio: '16:00', fin: '16:40', tipo: 'ejercicio', emoji: '🏋️', titulo: 'Entrenamiento: Torso A' },
    { inicio: '16:40', fin: '17:00', tipo: 'descanso', emoji: '🚿', titulo: 'Tiempo libre / preparación' },
    { inicio: '17:00', fin: '19:00', tipo: 'tareas', emoji: '📝', titulo: 'Tareas y estudio personal' },
    { inicio: '19:00', fin: '20:00', tipo: 'comida', emoji: '🍽️', titulo: 'Cena' },
    { inicio: '20:00', fin: '22:30', tipo: 'descanso', emoji: '☕', titulo: 'Tiempo libre' },
    { inicio: '22:30', fin: '23:00', tipo: 'descanso', emoji: '🌙', titulo: 'Preparación para dormir' },
    { inicio: '23:00', fin: '06:30', tipo: 'sueno', emoji: '😴', titulo: 'Sueño (7h 30min)', finSiguienteDia: true },
  ],
  martes: [
    { inicio: '06:30', fin: '07:15', tipo: 'descanso', emoji: '🪥', titulo: 'Despertar y prepararse' },
    { inicio: '07:15', fin: '13:00', tipo: 'estudio', emoji: '📚', titulo: 'Instituto (horario fijo)' },
    { inicio: '13:00', fin: '14:00', tipo: 'comida', emoji: '🍽️', titulo: 'Almuerzo' },
    { inicio: '14:00', fin: '15:00', tipo: 'estudio', emoji: '📖', titulo: 'Estudios' },
    { inicio: '15:00', fin: '16:00', tipo: 'postres', emoji: '🍰', titulo: 'Preparar postres con un amigo' },
    { inicio: '16:00', fin: '16:40', tipo: 'ejercicio', emoji: '🏋️', titulo: 'Entrenamiento: Pierna A' },
    { inicio: '16:40', fin: '17:00', tipo: 'descanso', emoji: '🚿', titulo: 'Tiempo libre / preparación' },
    { inicio: '17:00', fin: '19:00', tipo: 'tareas', emoji: '📝', titulo: 'Tareas y estudio personal' },
    { inicio: '19:00', fin: '20:00', tipo: 'comida', emoji: '🍽️', titulo: 'Cena' },
    { inicio: '20:00', fin: '22:30', tipo: 'descanso', emoji: '☕', titulo: 'Tiempo libre' },
    { inicio: '22:30', fin: '23:00', tipo: 'descanso', emoji: '🌙', titulo: 'Preparación para dormir' },
    { inicio: '23:00', fin: '06:30', tipo: 'sueno', emoji: '😴', titulo: 'Sueño (7h 30min)', finSiguienteDia: true },
  ],
  miercoles: [
    { inicio: '06:30', fin: '07:15', tipo: 'descanso', emoji: '🪥', titulo: 'Despertar y prepararse' },
    { inicio: '07:15', fin: '13:00', tipo: 'estudio', emoji: '📚', titulo: 'Instituto (horario fijo)' },
    { inicio: '13:00', fin: '14:00', tipo: 'comida', emoji: '🍽️', titulo: 'Almuerzo' },
    { inicio: '14:00', fin: '15:00', tipo: 'estudio', emoji: '📖', titulo: 'Estudios' },
    { inicio: '15:00', fin: '16:00', tipo: 'postres', emoji: '🍰', titulo: 'Preparar postres con un amigo' },
    { inicio: '16:00', fin: '16:40', tipo: 'descanso', emoji: '☕', titulo: 'Descanso total' },
    { inicio: '16:40', fin: '17:00', tipo: 'descanso', emoji: '🚿', titulo: 'Tiempo libre / preparación' },
    { inicio: '17:00', fin: '19:00', tipo: 'tareas', emoji: '📝', titulo: 'Tareas y estudio personal' },
    { inicio: '19:00', fin: '20:00', tipo: 'comida', emoji: '🍽️', titulo: 'Cena' },
    { inicio: '20:00', fin: '22:30', tipo: 'descanso', emoji: '☕', titulo: 'Tiempo libre' },
    { inicio: '22:30', fin: '23:00', tipo: 'descanso', emoji: '🌙', titulo: 'Preparación para dormir' },
    { inicio: '23:00', fin: '06:30', tipo: 'sueno', emoji: '😴', titulo: 'Sueño (7h 30min)', finSiguienteDia: true },
  ],
  jueves: [
    { inicio: '06:30', fin: '07:15', tipo: 'descanso', emoji: '🪥', titulo: 'Despertar y prepararse' },
    { inicio: '07:15', fin: '13:00', tipo: 'estudio', emoji: '📚', titulo: 'Instituto (horario fijo)' },
    { inicio: '13:00', fin: '14:00', tipo: 'comida', emoji: '🍽️', titulo: 'Almuerzo' },
    { inicio: '14:00', fin: '15:00', tipo: 'estudio', emoji: '📖', titulo: 'Estudios' },
    { inicio: '15:00', fin: '16:00', tipo: 'postres', emoji: '🍰', titulo: 'Preparar postres con un amigo' },
    { inicio: '16:00', fin: '16:40', tipo: 'ejercicio', emoji: '🏋️', titulo: 'Entrenamiento: Torso B' },
    { inicio: '16:40', fin: '17:00', tipo: 'descanso', emoji: '🚿', titulo: 'Tiempo libre / preparación' },
    { inicio: '17:00', fin: '19:00', tipo: 'tareas', emoji: '📝', titulo: 'Tareas y estudio personal' },
    { inicio: '19:00', fin: '20:00', tipo: 'comida', emoji: '🍽️', titulo: 'Cena' },
    { inicio: '20:00', fin: '22:30', tipo: 'descanso', emoji: '☕', titulo: 'Tiempo libre' },
    { inicio: '22:30', fin: '23:00', tipo: 'descanso', emoji: '🌙', titulo: 'Preparación para dormir' },
    { inicio: '23:00', fin: '06:30', tipo: 'sueno', emoji: '😴', titulo: 'Sueño (7h 30min)', finSiguienteDia: true },
  ],
  viernes: [
    { inicio: '07:00', fin: '13:00', tipo: 'estudio', emoji: '📚', titulo: 'Clases (horario fijo)' },
    { inicio: '13:00', fin: '14:00', tipo: 'comida', emoji: '🍽️', titulo: 'Almuerzo' },
    { inicio: '14:00', fin: '14:30', tipo: 'descanso', emoji: '☕', titulo: 'Descanso breve' },
    { inicio: '14:30', fin: '15:30', tipo: 'ejercicio', emoji: '🏋️', titulo: 'Entrenamiento: Pierna B', nota: 'Temprano, antes del trabajo' },
    { inicio: '15:30', fin: '16:00', tipo: 'descanso', emoji: '🚿', titulo: 'Ducha y descanso' },
    { inicio: '16:00', fin: '17:00', tipo: 'tareas', emoji: '📝', titulo: 'Tareas y estudio personal' },
    { inicio: '17:00', fin: '18:00', tipo: 'comida', emoji: '🍽️', titulo: 'Cena temprana' },
    { inicio: '18:00', fin: '19:00', tipo: 'descanso', emoji: '🚗', titulo: 'Preparación / traslado al trabajo' },
    { inicio: '19:00', fin: '01:00', tipo: 'trabajo', emoji: '💼', titulo: 'Trabajo (horario fijo)', finSiguienteDia: true },
    { inicio: '01:00', fin: '01:30', tipo: 'descanso', emoji: '🚗', titulo: 'Traslado y relajación', finSiguienteDia: true },
    { inicio: '01:30', fin: '08:30', tipo: 'sueno', emoji: '😴', titulo: 'Sueño (~7h)', nota: 'Ajustado por el trabajo nocturno', finSiguienteDia: true },
  ],
  sabado: [
    { inicio: '08:30', fin: '09:30', tipo: 'descanso', emoji: '🪥', titulo: 'Despertar, desayuno y descanso' },
    { inicio: '09:30', fin: '12:00', tipo: 'tareas', emoji: '📝', titulo: 'Tareas / estudio personal', nota: 'Bloque más pequeño de fin de semana' },
    { inicio: '12:00', fin: '13:00', tipo: 'comida', emoji: '🍽️', titulo: 'Almuerzo' },
    { inicio: '13:00', fin: '15:00', tipo: 'descanso', emoji: '☕', titulo: 'Tiempo libre' },
    { inicio: '15:00', fin: '16:30', tipo: 'postres', emoji: '🍰', titulo: 'Postres con un amigo', nota: 'Sesión semanal (1.5h)' },
    { inicio: '16:30', fin: '17:30', tipo: 'descanso', emoji: '☕', titulo: 'Descanso / preparación' },
    { inicio: '17:30', fin: '18:30', tipo: 'comida', emoji: '🍽️', titulo: 'Cena temprana' },
    { inicio: '18:30', fin: '19:00', tipo: 'descanso', emoji: '🚗', titulo: 'Traslado al trabajo' },
    { inicio: '19:00', fin: '01:00', tipo: 'trabajo', emoji: '💼', titulo: 'Trabajo (horario fijo)', finSiguienteDia: true },
    { inicio: '01:00', fin: '01:30', tipo: 'descanso', emoji: '🚗', titulo: 'Traslado y relajación', finSiguienteDia: true },
    { inicio: '01:30', fin: '09:00', tipo: 'sueno', emoji: '😴', titulo: 'Sueño (7h 30min)', finSiguienteDia: true },
  ],
  domingo: [
    { inicio: '09:00', fin: '10:00', tipo: 'descanso', emoji: '🪥', titulo: 'Despertar y desayuno' },
    { inicio: '10:00', fin: '12:30', tipo: 'tareas', emoji: '📝', titulo: 'Tareas / estudio personal', nota: 'Preparar la semana' },
    { inicio: '12:30', fin: '13:30', tipo: 'comida', emoji: '🍽️', titulo: 'Almuerzo' },
    { inicio: '13:30', fin: '16:00', tipo: 'descanso', emoji: '☕', titulo: 'Tiempo libre' },
    { inicio: '16:00', fin: '17:00', tipo: 'descanso', emoji: '☕', titulo: 'Descanso / preparación' },
    { inicio: '17:00', fin: '18:00', tipo: 'comida', emoji: '🍽️', titulo: 'Cena temprana' },
    { inicio: '18:00', fin: '19:00', tipo: 'descanso', emoji: '🚗', titulo: 'Traslado al trabajo' },
    { inicio: '19:00', fin: '00:00', tipo: 'trabajo', emoji: '💼', titulo: 'Trabajo (horario fijo)' },
    { inicio: '00:00', fin: '00:15', tipo: 'descanso', emoji: '🚗', titulo: 'Traslado y relajación', finSiguienteDia: true },
    { inicio: '00:15', fin: '06:30', tipo: 'sueno', emoji: '😴', titulo: 'Sueño (~6h)', nota: 'Día más corto de sueño: el trabajo termina tarde y hay clases el lunes a las 07:00. Se recupera durante la semana.', finSiguienteDia: true },
  ],
};

/** Convierte "HH:MM" a minutos para poder calcular duraciones. */
function _minutos(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function duracionBloqueHoras(bloque) {
  let ini = _minutos(bloque.inicio);
  let fin = _minutos(bloque.fin);
  // Solo se suma un día completo cuando el horario realmente "da la
  // vuelta" al reloj (ej: 19:00 -> 01:00). Bloques que ya empiezan
  // después de medianoche (ej: 01:00 -> 01:30) no necesitan este ajuste.
  if (fin <= ini) fin += 24 * 60;
  return (fin - ini) / 60;
}

/** Suma de horas de sueño programadas que EMPIEZAN en un día dado. */
function horasSuenoDelDia(diaKey) {
  return HORARIO_SEMANAL[diaKey]
    .filter(b => b.tipo === 'sueno')
    .reduce((sum, b) => sum + duracionBloqueHoras(b), 0);
}

/** Devuelve el bloque de ejercicio del día, o null si es descanso. */
function ejercicioDelDia(diaKey) {
  return HORARIO_SEMANAL[diaKey].find(b => b.tipo === 'ejercicio') || null;
}

function formatoHora(hhmm, finSiguienteDia) {
  return finSiguienteDia ? `${hhmm} (+1)` : hhmm;
}

/** Renderiza la línea de tiempo de un día dentro de un contenedor dado. */
function renderTimelineDia(diaKey, contenedorEl) {
  const bloques = HORARIO_SEMANAL[diaKey];
  contenedorEl.innerHTML = bloques.map(b => {
    const cat = CATEGORIAS[b.tipo];
    return `
      <div class="timeline-block cat-${b.tipo}">
        <div class="tb-time">${b.inicio} – ${formatoHora(b.fin, b.finSiguienteDia)}</div>
        <div class="tb-body">
          <div class="tb-title">
            <span>${b.emoji}</span> ${b.titulo}
            <span class="tb-tag tag-${b.tipo}">${cat.label}</span>
          </div>
          ${b.nota ? `<div class="tb-note">${b.nota}</div>` : ''}
        </div>
      </div>`;
  }).join('');
}

/** Renderiza la vista completa de "Horario" con selector de día. */
function renderVistaHorario() {
  const el = document.getElementById('view-horario');
  const idxHoy = Almacenamiento.indiceDiaHoy();
  let diaSeleccionado = idxHoy;

  function pintar() {
    const key = DIAS[diaSeleccionado];
    el.innerHTML = `
      <div class="view-header">
        <div>
          <h1>📅 Horario semanal</h1>
          <p class="subtitle">Toca un día para ver su planificación completa</p>
        </div>
      </div>
      <div class="week-ribbon" id="horario-ribbon"></div>
      <div class="section">
        <div class="section-title">${DIAS_LABEL[diaSeleccionado]}
          ${diaSeleccionado === idxHoy ? '<span class="pill">Hoy</span>' : ''}
        </div>
        <div class="timeline" id="horario-timeline"></div>
      </div>
    `;
    renderRibbon(document.getElementById('horario-ribbon'), diaSeleccionado, (i) => {
      diaSeleccionado = i;
      pintar();
    });
    renderTimelineDia(key, document.getElementById('horario-timeline'));
  }

  pintar();
}

/** Cinta de la semana reutilizable: 7 botones con mini barra de progreso. */
function renderRibbon(contenedorEl, diaActivo, onSelect) {
  const idxHoy = Almacenamiento.indiceDiaHoy();
  contenedorEl.innerHTML = DIAS.map((key, i) => {
    const horasSueno = horasSuenoDelDia(key);
    const pct = Math.min(100, Math.round((horasSueno / 7.5) * 100));
    const esHoy = i === idxHoy;
    const esSel = i === diaActivo;
    return `
      <button data-i="${i}" class="${esHoy ? 'today' : ''} ${esSel ? 'selected' : ''}" aria-label="${DIAS_LABEL[i]}">
        <span class="wr-day">${DIAS_CORTO[i]}</span>
        <span class="wr-bar"><span class="wr-bar-fill" style="width:${pct}%; background:${esHoy ? 'var(--c-ejercicio)' : 'var(--brand)'}"></span></span>
        <span class="wr-label">${esHoy ? 'Hoy' : ''}</span>
      </button>`;
  }).join('');
  contenedorEl.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => onSelect(Number(btn.dataset.i)));
  });
}
