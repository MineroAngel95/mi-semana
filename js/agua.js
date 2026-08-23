/* =========================================================
   AGUA.JS
   Meta de hidratación (configurable, 4 L por defecto) dividida
   en tomas de 500 ml distribuidas durante el día. Progreso
   guardado por fecha para reiniciarse automáticamente cada día
   sin borrar el historial de días anteriores.
   ========================================================= */

const Agua = (() => {
  const CLAVE_META_ML = 'meta_agua_ml';
  const META_DEFECTO_ML = 4000; // 4 litros
  const TOMA_ML = 500;

  // Horarios sugeridos para distribuir las tomas a lo largo del día.
  const HORAS_SUGERIDAS = ['07:00', '09:30', '11:30', '13:30', '15:30', '17:30', '19:30', '21:30'];

  function getMetaMl() {
    return Almacenamiento.leer(CLAVE_META_ML, META_DEFECTO_ML);
  }

  function setMetaMl(ml) {
    Almacenamiento.guardar(CLAVE_META_ML, Math.max(500, Math.round(ml)));
  }

  function numTomas() {
    return Math.round(getMetaMl() / TOMA_ML);
  }

  function claveHoy(fecha = Almacenamiento.fechaHoy()) {
    return Almacenamiento.claveConFecha('agua', fecha);
  }

  /** Devuelve un array de booleanos, uno por toma, para el día dado. */
  function getEstadoTomas(fecha = Almacenamiento.fechaHoy()) {
    const n = numTomas();
    const guardado = Almacenamiento.leer(claveHoy(fecha), []);
    // Ajusta el tamaño del array si la meta cambió.
    const estado = new Array(n).fill(false);
    for (let i = 0; i < Math.min(n, guardado.length); i++) estado[i] = guardado[i];
    return estado;
  }

  function toggleToma(index, fecha = Almacenamiento.fechaHoy()) {
    const estado = getEstadoTomas(fecha);
    estado[index] = !estado[index];
    Almacenamiento.guardar(claveHoy(fecha), estado);
    return estado;
  }

  function reiniciarHoy() {
    Almacenamiento.guardar(claveHoy(), new Array(numTomas()).fill(false));
  }

  function litrosConsumidosHoy() {
    const estado = getEstadoTomas();
    return (estado.filter(Boolean).length * TOMA_ML) / 1000;
  }

  return {
    getMetaMl, setMetaMl, numTomas, getEstadoTomas, toggleToma, reiniciarHoy,
    litrosConsumidosHoy, HORAS_SUGERIDAS, TOMA_ML,
  };
})();

function renderVistaAgua() {
  const el = document.getElementById('view-agua');
  pintarAgua();

  function pintarAgua() {
    const metaL = Agua.getMetaMl() / 1000;
    const consumido = Agua.litrosConsumidosHoy();
    const pct = Math.min(100, Math.round((consumido / metaL) * 100));
    const estado = Agua.getEstadoTomas();

    el.innerHTML = `
      <div class="view-header">
        <div>
          <h1>💧 Hidratación</h1>
          <p class="subtitle">Meta personal configurable — no es una recomendación médica universal</p>
        </div>
      </div>

      <div class="card" style="margin-bottom:22px;">
        <div class="stat-top">💧 AGUA DE HOY</div>
        <div class="stat-value">${consumido.toFixed(1)} / ${metaL} L</div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%; background:var(--c-agua);"></div></div>
        <div class="form-row" style="margin-top:14px; align-items:center;">
          <input type="number" id="input-meta-agua" value="${metaL}" min="0.5" step="0.5" style="max-width:140px;">
          <span class="subtitle">litros/día</span>
          <button class="btn btn-secondary btn-sm" id="btn-guardar-meta-agua">Guardar meta</button>
          <button class="btn btn-ghost btn-sm" id="btn-reiniciar-agua">Reiniciar hoy</button>
        </div>
      </div>

      <div class="section">
        <div class="section-title">Tomas del día (${Agua.TOMA_ML} ml c/u)</div>
        <div class="water-grid" id="water-grid">
          ${estado.map((llena, i) => `
            <button class="water-cup ${llena ? 'filled' : ''}" data-i="${i}" aria-pressed="${llena}">
              💧<span>${Agua.HORAS_SUGERIDAS[i] || ''}</span>
            </button>
          `).join('')}
        </div>
        <p class="subtitle">Toca un vaso para marcarlo como completado. Los horarios son sugerencias, ajústalos a tu día.</p>
      </div>
    `;

    document.querySelectorAll('.water-cup').forEach(btn => {
      btn.addEventListener('click', () => {
        Agua.toggleToma(Number(btn.dataset.i));
        pintarAgua();
      });
    });

    document.getElementById('btn-guardar-meta-agua').addEventListener('click', () => {
      const val = Number(document.getElementById('input-meta-agua').value);
      if (val > 0) {
        Agua.setMetaMl(val * 1000);
        pintarAgua();
        mostrarToast('Meta de agua actualizada');
      }
    });

    document.getElementById('btn-reiniciar-agua').addEventListener('click', () => {
      Agua.reiniciarHoy();
      pintarAgua();
      mostrarToast('Progreso de agua reiniciado');
    });
  }
}
