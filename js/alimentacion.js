/* =========================================================
   ALIMENTACION.JS
   Meta de proteína (configurable), registro de comidas por
   fecha, y lista de alimentos de referencia.

   Todo esto se presenta como una META ORIENTATIVA y
   PERSONALIZABLE, no como una indicación médica.
   ========================================================= */

const Alimentacion = (() => {
  const CLAVE_META = 'meta_proteina';
  const META_DEFECTO = 120; // gramos/día (rango orientativo 110-120 g)

  // Referencia de distribución por comida (editable aquí mismo).
  const DISTRIBUCION_REFERENCIA = [
    { comida: 'Desayuno', rango: '25–30 g', emoji: '🍳' },
    { comida: 'Almuerzo', rango: '30–35 g', emoji: '🍛' },
    { comida: 'Merienda / snack', rango: '20–25 g', emoji: '🥪' },
    { comida: 'Cena', rango: '30–35 g', emoji: '🍽️' },
  ];

  const ALIMENTOS_PROTEINA = [
    { nombre: 'Huevos', emoji: '🥚' },
    { nombre: 'Pollo', emoji: '🍗' },
    { nombre: 'Carne', emoji: '🥩' },
    { nombre: 'Pescado', emoji: '🐟' },
    { nombre: 'Queso cottage', emoji: '🧀' },
    { nombre: 'Yogur alto en proteína', emoji: '🥛' },
    { nombre: 'Legumbres', emoji: '🫘' },
    { nombre: 'Atún', emoji: '🥫' },
  ];

  function getMeta() {
    return Almacenamiento.leer(CLAVE_META, META_DEFECTO);
  }

  function setMeta(valor) {
    Almacenamiento.guardar(CLAVE_META, Math.max(0, Math.round(valor)));
  }

  function claveComidas(fecha = Almacenamiento.fechaHoy()) {
    return Almacenamiento.claveConFecha('comidas', fecha);
  }

  function getComidas(fecha = Almacenamiento.fechaHoy()) {
    return Almacenamiento.leer(claveComidas(fecha), []);
  }

  function addComida({ tipo, nombre, proteina, calorias, notas }, fecha = Almacenamiento.fechaHoy()) {
    const comidas = getComidas(fecha);
    comidas.push({
      id: Date.now().toString(36),
      tipo,
      nombre: nombre || '',
      proteina: Number(proteina) || 0,
      calorias: calorias ? Number(calorias) : null,
      notas: notas || '',
      hora: new Date().toTimeString().slice(0, 5),
    });
    Almacenamiento.guardar(claveComidas(fecha), comidas);
  }

  function eliminarComida(id, fecha = Almacenamiento.fechaHoy()) {
    const comidas = getComidas(fecha).filter(c => c.id !== id);
    Almacenamiento.guardar(claveComidas(fecha), comidas);
  }

  function totalProteina(fecha = Almacenamiento.fechaHoy()) {
    return getComidas(fecha).reduce((sum, c) => sum + (c.proteina || 0), 0);
  }

  return {
    getMeta, setMeta, getComidas, addComida, eliminarComida, totalProteina,
    DISTRIBUCION_REFERENCIA, ALIMENTOS_PROTEINA,
  };
})();

const TIPOS_COMIDA = [
  { key: 'desayuno', emoji: '🍳', label: 'Desayuno' },
  { key: 'almuerzo', emoji: '🍛', label: 'Almuerzo' },
  { key: 'merienda', emoji: '🥪', label: 'Merienda/Snack' },
  { key: 'cena', emoji: '🍽️', label: 'Cena' },
];

function renderVistaAlimentacion() {
  const el = document.getElementById('view-alimentacion');
  pintarAlimentacion();

  function pintarAlimentacion() {
    const meta = Alimentacion.getMeta();
    const total = Alimentacion.totalProteina();
    const pct = Math.min(100, Math.round((total / meta) * 100));
    const comidas = Alimentacion.getComidas();

    el.innerHTML = `
      <div class="view-header">
        <div>
          <h1>🍗 Alimentación</h1>
          <p class="subtitle">Peso de referencia: 60 kg · Meta orientativa y configurable, no es una prescripción médica</p>
        </div>
      </div>

      <div class="card" style="margin-bottom:22px;">
        <div class="stat-top">🍗 PROTEÍNA DIARIA</div>
        <div class="stat-value">${total} / ${meta} g</div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%; background:var(--c-comida);"></div></div>
        <div class="form-row" style="margin-top:14px;">
          <input type="number" id="input-meta" placeholder="Cambiar meta (g)" value="${meta}" min="0" style="max-width:180px;">
          <button class="btn btn-secondary btn-sm" id="btn-guardar-meta">Guardar meta</button>
        </div>
      </div>

      <div class="section">
        <div class="section-title">📋 Registrar comida</div>
        <div class="card">
          <div class="form-row">
            <select id="sel-tipo">
              ${TIPOS_COMIDA.map(t => `<option value="${t.key}">${t.emoji} ${t.label}</option>`).join('')}
            </select>
            <input type="text" id="input-nombre" placeholder="Nombre de la comida">
          </div>
          <div class="form-row">
            <input type="number" id="input-proteina" placeholder="Proteína aprox. (g)" min="0">
            <input type="number" id="input-calorias" placeholder="Calorías (opcional)" min="0">
          </div>
          <div class="form-row">
            <textarea id="input-notas" placeholder="Notas (opcional)"></textarea>
          </div>
          <button class="btn" id="btn-add-comida">Agregar comida</button>
        </div>
      </div>

      <div class="section">
        <div class="section-title">🍽️ Comidas de hoy</div>
        <div id="lista-comidas">
          ${comidas.length === 0 ? '<p class="subtitle">Todavía no has registrado comidas hoy.</p>' :
            comidas.map(c => {
              const t = TIPOS_COMIDA.find(x => x.key === c.tipo) || TIPOS_COMIDA[0];
              return `
                <div class="list-item">
                  <div class="li-main">
                    <div class="li-title">${t.emoji} ${c.nombre || t.label} — ${c.proteina} g proteína${c.calorias ? ` · ${c.calorias} kcal` : ''}</div>
                    <div class="li-sub">${t.label} · ${c.hora}${c.notas ? ` · ${c.notas}` : ''}</div>
                  </div>
                  <button class="btn btn-danger btn-sm" data-id="${c.id}">Eliminar</button>
                </div>`;
            }).join('')
          }
        </div>
      </div>

      <div class="section">
        <div class="section-title">📊 Distribución de proteína (referencia)</div>
        <div class="card">
          ${Alimentacion.DISTRIBUCION_REFERENCIA.map(d => `
            <div class="exercise-item">
              <div class="ex-name">${d.emoji} ${d.comida}</div>
              <div class="ex-sets">${d.rango}</div>
            </div>
          `).join('')}
          <div class="note-box">Referencia editable en <code>js/alimentacion.js</code> según tus necesidades.</div>
        </div>
      </div>

      <div class="section">
        <div class="section-title">🥗 Alimentos con proteína</div>
        <div class="food-chip-row">
          ${Alimentacion.ALIMENTOS_PROTEINA.map(a => `<span class="food-chip">${a.emoji} ${a.nombre}</span>`).join('')}
        </div>
        <p class="subtitle" style="margin-top:8px;">Los valores exactos dependen de la cantidad, la marca y la preparación.</p>
      </div>
    `;

    document.getElementById('btn-guardar-meta').addEventListener('click', () => {
      const val = Number(document.getElementById('input-meta').value);
      if (val > 0) {
        Alimentacion.setMeta(val);
        pintarAlimentacion();
        mostrarToast('Meta de proteína actualizada');
      }
    });

    document.getElementById('btn-add-comida').addEventListener('click', () => {
      const tipo = document.getElementById('sel-tipo').value;
      const nombre = document.getElementById('input-nombre').value.trim();
      const proteina = document.getElementById('input-proteina').value;
      const calorias = document.getElementById('input-calorias').value;
      const notas = document.getElementById('input-notas').value.trim();
      if (!proteina) {
        mostrarToast('Indica la proteína aproximada');
        return;
      }
      Alimentacion.addComida({ tipo, nombre, proteina, calorias, notas });
      pintarAlimentacion();
      mostrarToast('Comida registrada');
    });

    el.querySelectorAll('[data-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        Alimentacion.eliminarComida(btn.dataset.id);
        pintarAlimentacion();
      });
    });
  }
}
