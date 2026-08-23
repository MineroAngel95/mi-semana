/* =========================================================
   ALMACENAMIENTO.JS
   Funciones genéricas para guardar y leer datos con localStorage.
   Todos los datos "diarios" (agua, proteína, tareas del día) se
   guardan con una clave que incluye la fecha, para mantener un
   historial separado por día sin necesidad de borrar nada.
   ========================================================= */

const Almacenamiento = (() => {
  const PREFIJO = 'misemana_';

  /** Devuelve la fecha de hoy en formato YYYY-MM-DD (hora local). */
  function fechaHoy() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  /** Índice de día de la semana donde 0 = Lunes ... 6 = Domingo. */
  function indiceDiaHoy() {
    const jsDay = new Date().getDay(); // 0 = Domingo ... 6 = Sábado
    return jsDay === 0 ? 6 : jsDay - 1;
  }

  function guardar(clave, valor) {
    try {
      localStorage.setItem(PREFIJO + clave, JSON.stringify(valor));
      return true;
    } catch (e) {
      console.error('Error al guardar en localStorage:', e);
      return false;
    }
  }

  function leer(clave, valorPorDefecto = null) {
    try {
      const raw = localStorage.getItem(PREFIJO + clave);
      if (raw === null) return valorPorDefecto;
      return JSON.parse(raw);
    } catch (e) {
      console.error('Error al leer de localStorage:', e);
      return valorPorDefecto;
    }
  }

  function eliminar(clave) {
    localStorage.removeItem(PREFIJO + clave);
  }

  /** Construye una clave con fecha, ej: claveConFecha('agua') -> 'agua_2026-08-23' */
  function claveConFecha(base, fecha = fechaHoy()) {
    return `${base}_${fecha}`;
  }

  return { guardar, leer, eliminar, fechaHoy, indiceDiaHoy, claveConFecha };
})();
