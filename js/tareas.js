/* =========================================================
   TAREAS.JS
   Lista de tareas y estudio personal. Las tareas se guardan
   todas juntas (no por fecha) porque pueden seguir pendientes
   varios días; cada tarea guarda su propia fecha de creación.
   ========================================================= */

const Tareas = (() => {
  const CLAVE = 'tareas';

  function getTodas() {
    return Almacenamiento.leer(CLAVE, []);
  }

  function agregar(titulo) {
    const tareas = getTodas();
    tareas.push({
      id: Date.now().toString(36),
      titulo,
      completada: false,
      fecha: Almacenamiento.fechaHoy(),
    });
    Almacenamiento.guardar(CLAVE, tareas);
  }

  function alternar(id) {
    const tareas = getTodas().map(t =>
      t.id === id ? { ...t, completada: !t.completada } : t
    );
    Almacenamiento.guardar(CLAVE, tareas);
  }

  function eliminar(id) {
    const tareas = getTodas().filter(t => t.id !== id);
    Almacenamiento.guardar(CLAVE, tareas);
  }

  function pendientesHoy() {
    return getTodas().filter(t => !t.completada);
  }

  return { getTodas, agregar, alternar, eliminar, pendientesHoy };
})();

function renderVistaTareas() {
  const el = document.getElementById('view-tareas');
  pintarTareas();

  function pintarTareas() {
    const tareas = getTodas_ordenadas();
    const completadas = tareas.filter(t => t.completada).length;

    el.innerHTML = `
      <div class="view-header">
        <div>
          <h1>📝 Tareas y estudio personal</h1>
          <p class="subtitle">${completadas} / ${tareas.length} completadas</p>
        </div>
      </div>

      <div class="card" style="margin-bottom:22px;">
        <div class="form-row">
          <input type="text" id="input-tarea" placeholder="Nueva tarea o pendiente de estudio...">
          <button class="btn" id="btn-add-tarea">Agregar</button>
        </div>
      </div>

      <div id="lista-tareas">
        ${tareas.length === 0 ? '<p class="subtitle">No tienes tareas registradas todavía.</p>' :
          tareas.map(t => `
            <div class="list-item">
              <button class="checkbox-circle ${t.completada ? 'done' : ''}" data-toggle="${t.id}">
                ${t.completada ? '✓' : ''}
              </button>
              <div class="li-main">
                <div class="li-title ${t.completada ? 'done' : ''}">${t.titulo}</div>
                <div class="li-sub">Creada: ${t.fecha}</div>
              </div>
              <button class="btn btn-danger btn-sm" data-del="${t.id}">Eliminar</button>
            </div>
          `).join('')
        }
      </div>
    `;

    document.getElementById('btn-add-tarea').addEventListener('click', agregarDesdeInput);
    document.getElementById('input-tarea').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') agregarDesdeInput();
    });

    function agregarDesdeInput() {
      const input = document.getElementById('input-tarea');
      const val = input.value.trim();
      if (!val) return;
      Tareas.agregar(val);
      input.value = '';
      pintarTareas();
      mostrarToast('Tarea agregada');
    }

    el.querySelectorAll('[data-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        Tareas.alternar(btn.dataset.toggle);
        pintarTareas();
      });
    });

    el.querySelectorAll('[data-del]').forEach(btn => {
      btn.addEventListener('click', () => {
        Tareas.eliminar(btn.dataset.del);
        pintarTareas();
      });
    });
  }

  function getTodas_ordenadas() {
    return Tareas.getTodas().slice().sort((a, b) => a.completada - b.completada);
  }
}
