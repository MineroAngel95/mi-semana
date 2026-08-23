/* =========================================================
   APP.JS
   Enrutador simple por hash, navegación, panel "Mi día" y
   registro del Service Worker.
   ========================================================= */

const RUTAS = [
  { id: 'inicio', icon: '🏠', label: 'Inicio' },
  { id: 'horario', icon: '📅', label: 'Horario' },
  { id: 'ejercicio', icon: '🏋️', label: 'Ejercicio' },
  { id: 'alimentacion', icon: '🍗', label: 'Alimentación' },
  { id: 'agua', icon: '💧', label: 'Agua' },
  { id: 'tareas', icon: '📝', label: 'Tareas' },
];

function mostrarToast(mensaje) {
  const toast = document.getElementById('toast');
  toast.textContent = mensaje;
  toast.classList.add('show');
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => toast.classList.remove('show'), 2200);
}

function irARuta(id) {
  window.location.hash = id;
}

function renderNav() {
  const html = RUTAS.map(r => `
    <button class="nav-link ${r.id === rutaActual() ? 'active' : ''}" data-route="${r.id}">
      <span class="icon">${r.icon}</span> ${r.label}
    </button>
  `).join('');
  document.getElementById('sidenav-links').innerHTML = html;
  document.getElementById('bottomnav-links').innerHTML = html;

  document.querySelectorAll('[data-route]').forEach(btn => {
    btn.addEventListener('click', () => irARuta(btn.dataset.route));
  });
}

function rutaActual() {
  const hash = window.location.hash.replace('#', '');
  return RUTAS.some(r => r.id === hash) ? hash : 'inicio';
}

function renderVistaActiva() {
  const actual = rutaActual();
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById(`view-${actual}`).classList.add('active');
  renderNav();

  // Renderiza el contenido de la vista correspondiente.
  if (actual === 'inicio') renderVistaInicio();
  if (actual === 'horario') renderVistaHorario();
  if (actual === 'ejercicio') renderVistaEjercicio();
  if (actual === 'alimentacion') renderVistaAlimentacion();
  if (actual === 'agua') renderVistaAgua();
  if (actual === 'tareas') renderVistaTareas();

  window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
}

/* ---------------------------------------------------------
   VISTA: INICIO ("Mi día")
   --------------------------------------------------------- */

function renderVistaInicio() {
  const el = document.getElementById('view-inicio');
  const idxHoy = Almacenamiento.indiceDiaHoy();
  const diaKey = DIAS[idxHoy];
  const bloquesHoy = HORARIO_SEMANAL[diaKey];

  const metaProteina = Alimentacion.getMeta();
  const totalProteina = Alimentacion.totalProteina();
  const metaAguaL = Agua.getMetaMl() / 1000;
  const consumidoAgua = Agua.litrosConsumidosHoy();
  const tareas = Tareas.getTodas();
  const tareasCompletadas = tareas.filter(t => t.completada).length;
  const ejercicioHoy = ejercicioDelDia(diaKey);
  const rutinaHoy = RUTINA[diaKey];
  const horasSueno = horasSuenoDelDia(diaKey);
  const trabajoHoy = bloquesHoy.find(b => b.tipo === 'trabajo');

  el.innerHTML = `
    <div class="view-header">
      <div>
        <h1>Mi día — ${DIAS_LABEL[idxHoy]}</h1>
        <p class="subtitle">Resumen automático de hoy, ${new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long' })}</p>
      </div>
    </div>

    <div class="week-ribbon" id="inicio-ribbon"></div>

    <div class="cards-grid">
      <div class="card stat-card">
        <div class="stat-top">😴 Sueño</div>
        <div class="stat-value">${horasSueno.toFixed(1)} h</div>
        <div class="stat-sub">Meta: 7.5 h</div>
      </div>
      <div class="card stat-card">
        <div class="stat-top">📚 Estudio</div>
        <div class="stat-value">${bloquesHoy.some(b => b.tipo === 'estudio') ? '07:00–13:00' : 'Sin clases'}</div>
        <div class="stat-sub">${bloquesHoy.some(b => b.tipo === 'estudio') ? 'Horario fijo' : 'Fin de semana'}</div>
      </div>
      <div class="card stat-card">
        <div class="stat-top">🏋️ Ejercicio</div>
        <div class="stat-value">${rutinaHoy.descanso ? 'Descanso' : rutinaHoy.titulo}</div>
        <div class="stat-sub">${ejercicioHoy ? `${ejercicioHoy.inicio} – ${ejercicioHoy.fin}` : 'Sin entrenamiento'}</div>
      </div>
      <div class="card stat-card">
        <div class="stat-top">💼 Trabajo</div>
        <div class="stat-value">${trabajoHoy ? `${trabajoHoy.inicio}–${formatoHora(trabajoHoy.fin, trabajoHoy.finSiguienteDia)}` : 'Libre'}</div>
        <div class="stat-sub">${trabajoHoy ? 'Horario fijo' : 'Sin turno hoy'}</div>
      </div>
      <div class="card stat-card">
        <div class="stat-top">🍗 Proteína</div>
        <div class="stat-value">${totalProteina} / ${metaProteina} g</div>
        <div class="progress-track"><div class="progress-fill" style="width:${Math.min(100, totalProteina / metaProteina * 100)}%; background:var(--c-comida);"></div></div>
      </div>
      <div class="card stat-card">
        <div class="stat-top">💧 Agua</div>
        <div class="stat-value">${consumidoAgua.toFixed(1)} / ${metaAguaL} L</div>
        <div class="progress-track"><div class="progress-fill" style="width:${Math.min(100, consumidoAgua / metaAguaL * 100)}%; background:var(--c-agua);"></div></div>
      </div>
      <div class="card stat-card">
        <div class="stat-top">📝 Tareas</div>
        <div class="stat-value">${tareasCompletadas} / ${tareas.length}</div>
        <div class="stat-sub">completadas</div>
      </div>
    </div>

    <div class="section">
      <div class="section-title">📆 Planificación de hoy</div>
      <div class="timeline" id="inicio-timeline"></div>
    </div>

    <div class="section" id="instalar-section">
      <div class="section-title">📱 Instalar Mi Semana</div>
      <div class="install-steps">
        <div class="card">
          <h3>🍎 iPhone (Safari)</h3>
          <ol>
            <li>Abre esta página desde Safari.</li>
            <li>Presiona el botón Compartir.</li>
            <li>Selecciona "Añadir a pantalla de inicio".</li>
            <li>Confirma.</li>
          </ol>
        </div>
        <div class="card">
          <h3>🤖 Android</h3>
          <ol>
            <li>Abre esta página desde Chrome.</li>
            <li>Toca el menú (⋮) en la esquina superior.</li>
            <li>Selecciona "Instalar aplicación" o "Añadir a pantalla de inicio".</li>
            <li>Confirma.</li>
          </ol>
        </div>
        <div class="card">
          <h3>💻 Computadora</h3>
          <p style="font-size:13px; color:var(--ink-soft);">Si tu navegador lo permite, aparecerá un ícono de instalación en la barra de direcciones.</p>
          <div class="install-btn-wrap">
            <button class="btn btn-secondary" id="btn-instalar-pwa" style="display:none;">Instalar aplicación</button>
          </div>
        </div>
      </div>
    </div>
  `;

  renderRibbon(document.getElementById('inicio-ribbon'), idxHoy, (i) => {
    window.location.hash = 'horario';
  });
  renderTimelineDia(diaKey, document.getElementById('inicio-timeline'));

  const btnInstalar = document.getElementById('btn-instalar-pwa');
  if (window._deferredInstallPrompt) {
    btnInstalar.style.display = 'inline-block';
    btnInstalar.addEventListener('click', async () => {
      window._deferredInstallPrompt.prompt();
      await window._deferredInstallPrompt.userChoice;
      window._deferredInstallPrompt = null;
      btnInstalar.style.display = 'none';
    });
  }
}

/* ---------------------------------------------------------
   INICIALIZACIÓN
   --------------------------------------------------------- */

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  window._deferredInstallPrompt = e;
  if (rutaActual() === 'inicio') {
    const btn = document.getElementById('btn-instalar-pwa');
    if (btn) btn.style.display = 'inline-block';
  }
});

window.addEventListener('hashchange', renderVistaActiva);

document.addEventListener('DOMContentLoaded', () => {
  renderVistaActiva();

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('service-worker.js').catch(err => {
        console.error('No se pudo registrar el Service Worker:', err);
      });
    });
  }
});
