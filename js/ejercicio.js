/* =========================================================
   EJERCICIO.JS
   Rutina de recomposición corporal (4 días por semana) y
   plan de acción para las primeras 4 semanas.
   ========================================================= */

const RUTINA = {
  lunes: {
    titulo: 'Torso A',
    descanso: false,
    ejercicios: [
      { nombre: 'Prensa de pecho en máquina', series: '3 × 10' },
      { nombre: 'Jalón al pecho en polea', series: '3 × 12' },
      { nombre: 'Press de hombros sentado con mancuernas', series: '3 × 10' },
      { nombre: 'Remo en máquina o polea baja', series: '3 × 12' },
      { nombre: 'Extensión de tríceps en polea', series: '3 × 12' },
    ],
    nota: 'Más seguro que la barra para principiantes.',
  },
  martes: {
    titulo: 'Pierna A',
    descanso: false,
    ejercicios: [
      { nombre: 'Prensa de piernas (Leg Press)', series: '3 × 10', nota: 'Cuida la posición y el movimiento de las rodillas.' },
      { nombre: 'Curl femoral acostado en máquina', series: '3 × 12' },
      { nombre: 'Extensiones de cuádriceps en máquina', series: '3 × 12' },
      { nombre: 'Elevación de talones en máquina', series: '3 × 15' },
      { nombre: 'Plancha abdominal', series: '3 × 20–30 seg' },
    ],
  },
  miercoles: {
    titulo: 'Descanso total',
    descanso: true,
    ejercicios: [],
  },
  jueves: {
    titulo: 'Torso B',
    descanso: false,
    ejercicios: [
      { nombre: 'Remo con apoyo en el pecho', series: '3 × 10' },
      { nombre: 'Press de pecho inclinado con mancuernas', series: '3 × 10' },
      { nombre: 'Elevaciones laterales con mancuernas', series: '3 × 12–15', nota: 'Utilizar poco peso y priorizar la técnica.' },
      { nombre: 'Curl de bíceps con mancuernas', series: '3 × 12' },
    ],
  },
  viernes: {
    titulo: 'Pierna B',
    descanso: false,
    ejercicios: [
      { nombre: 'Sentadilla de copa (Goblet Squat)', series: '3 × 10', nota: 'Sostener una mancuerna pegada al pecho. Ideal para aprender correctamente el movimiento.' },
      { nombre: 'Peso muerto rumano con mancuernas', series: '3 × 10', nota: 'Enfocarse en llevar la cadera hacia atrás y mantener una buena postura.' },
      { nombre: 'Zancadas estáticas', series: '3 × 10 por pierna' },
      { nombre: 'Abdominales tradicionales (Crunches)', series: '3 × 15' },
    ],
  },
  sabado: { titulo: 'Sin entrenamiento programado', descanso: true, ejercicios: [] },
  domingo: { titulo: 'Sin entrenamiento programado', descanso: true, ejercicios: [] },
};

function renderVistaEjercicio() {
  const el = document.getElementById('view-ejercicio');
  const idxHoy = Almacenamiento.indiceDiaHoy();

  const diasConEntreno = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes'];

  el.innerHTML = `
    <div class="view-header">
      <div>
        <h1>🏋️ Mi rutina de recomposición</h1>
        <p class="subtitle">4 entrenamientos por semana + 1 día de descanso total (miércoles)</p>
      </div>
    </div>

    <div class="section">
      ${diasConEntreno.map(key => {
        const dia = RUTINA[key];
        const i = DIAS.indexOf(key);
        const esHoy = i === idxHoy;
        if (dia.descanso) {
          return `
            <div class="exercise-day">
              <div class="exercise-day-head">
                <h3>${DIAS_LABEL[i]} ${esHoy ? '<span class="pill">Hoy</span>' : ''}</h3>
              </div>
              <div class="rest-banner">😴 DESCANSO TOTAL</div>
            </div>`;
        }
        return `
          <div class="exercise-day">
            <div class="exercise-day-head">
              <h3>${DIAS_LABEL[i]} — ${dia.titulo} ${esHoy ? '<span class="pill">Hoy</span>' : ''}</h3>
            </div>
            ${dia.ejercicios.map(ej => `
              <div class="exercise-item">
                <div>
                  <div class="ex-name">${ej.nombre}</div>
                  ${ej.nota ? `<div class="ex-note">${ej.nota}</div>` : ''}
                </div>
                <div class="ex-sets">${ej.series}</div>
              </div>
            `).join('')}
            ${dia.nota ? `<div class="note-box">${dia.nota}</div>` : ''}
          </div>`;
      }).join('')}
    </div>

    <div class="section">
      <div class="section-title">📋 Plan para las primeras 4 semanas</div>
      <div class="card">
        <h3>Técnica antes que peso</h3>
        <p>Durante el primer mes, el objetivo principal es aprender a realizar correctamente los movimientos, no levantar el máximo peso posible.</p>
        <p>Si un peso hace que pierda el equilibrio, la postura o la técnica, debo reducir el peso.</p>
      </div>
      <div class="card" style="margin-top:12px;">
        <h3>🚶 Cardio complementario</h3>
        <p>Después de las rutinas de pesas: caminata rápida en caminadora durante 15–20 minutos con una ligera inclinación, como complemento del entrenamiento de fuerza.</p>
      </div>
    </div>
  `;
}
