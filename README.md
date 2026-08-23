# 🗓️ Mi Semana

Aplicación web personal (PWA) para organizar tu horario semanal, estudio, trabajo, ejercicio, alimentación, hidratación, tareas y descanso — pensada para usarse en computadora y, sobre todo, instalada en tu iPhone desde Safari.

Construida con **HTML, CSS y JavaScript puro (vanilla)** — sin frameworks, sin backend, sin cuentas. Todos tus datos se guardan localmente en tu dispositivo con `localStorage`.

---

## 📁 Estructura del proyecto

```
horario-semanal/
│
├── index.html            → Estructura principal de la app (SPA con rutas por hash)
├── manifest.json          → Configuración de la PWA
├── service-worker.js      → Caché para funcionamiento offline
├── README.md
│
├── css/
│   └── styles.css         → Todo el diseño: colores, tipografía, layout, responsive
│
├── js/
│   ├── almacenamiento.js  → Funciones genéricas de localStorage (base de todo)
│   ├── horario.js         → Datos del horario semanal + render de "Horario" e "Inicio"
│   ├── ejercicio.js       → Rutina de recomposición + render de "Ejercicio"
│   ├── alimentacion.js    → Meta de proteína + registro de comidas
│   ├── agua.js             → Meta de hidratación + tomas de agua
│   ├── tareas.js           → Lista de tareas (crear, completar, eliminar)
│   └── app.js              → Router, navegación, panel "Mi día", instalación PWA
│
├── conexion/
│   └── README.md           → Carpeta reservada para una futura API/base de datos
│
└── assets/
    ├── icons/               → Íconos de la PWA (192, 512, apple-touch-icon, favicons)
    └── images/               → Carpeta libre para imágenes futuras
```

---

## 🚀 Cómo abrirlo en Visual Studio Code

1. Descomprime el archivo `.zip`.
2. Abre la carpeta `horario-semanal` en VS Code (`Archivo → Abrir carpeta...`).
3. Listo — no necesitas instalar dependencias ni ejecutar `npm install`. Es HTML/CSS/JS puro.

## ▶️ Cómo ejecutarlo con Live Server

1. Instala la extensión **Live Server** de Ritwick Dey desde el marketplace de VS Code.
2. Haz clic derecho sobre `index.html` → **"Open with Live Server"**.
3. Se abrirá en tu navegador en una dirección como `http://127.0.0.1:5500`.

> ⚠️ El Service Worker (necesario para el modo offline y la instalación como PWA) solo funciona correctamente sobre `http://localhost` o `https://`. Live Server cumple con esto sin problema.

---

## ✏️ Cómo personalizar la app

### Modificar el horario
Edita el objeto `HORARIO_SEMANAL` en `js/horario.js`. Cada día es una lista de bloques:

```js
{ inicio: '16:00', fin: '17:00', tipo: 'ejercicio', emoji: '🏋️', titulo: 'Entrenamiento: Torso A' }
```

- `tipo` debe ser una de las categorías definidas en `CATEGORIAS` (estudio, trabajo, ejercicio, sueno, comida, tareas, postres, descanso) para que tome el color correcto.
- Para un bloque que termina después de medianoche (ej. trabajo hasta la 01:00), agrega `finSiguienteDia: true`.

### Modificar los ejercicios
Edita el objeto `RUTINA` en `js/ejercicio.js`. Cada día tiene un `titulo`, una lista de `ejercicios` (con `nombre`, `series` y `nota` opcional), y `descanso: true` para los días sin entrenamiento.

### Modificar la meta de proteína
Desde la app: ve a **🍗 Alimentación** y cambia el número en el campo "Cambiar meta (g)". También puedes cambiar el valor por defecto (`META_DEFECTO`) en `js/alimentacion.js`. La referencia de distribución por comida (desayuno, almuerzo, merienda, cena) se edita en el arreglo `DISTRIBUCION_REFERENCIA` del mismo archivo.

### Modificar la meta de agua
Desde la app: ve a **💧 Agua** y cambia los litros/día. También puedes editar `META_DEFECTO_ML` en `js/agua.js`. Los horarios sugeridos de cada toma están en `HORAS_SUGERIDAS`.

### Modificar las comidas
Las comidas se registran directamente desde la pantalla **🍗 Alimentación** (tipo, nombre, proteína, calorías opcionales, notas). Se guardan por fecha automáticamente.

### Modificar las tareas
Se crean y eliminan desde la pantalla **📝 Tareas**. No necesitas tocar código para esto.

### Cambiar los colores
Todos los colores están centralizados como variables CSS al inicio de `css/styles.css`, en `:root`. Por ejemplo:

```css
--c-ejercicio: #FF6B6B;
--c-ejercicio-bg: #FFECEC;
```

Cambia estos valores y se actualizan en toda la aplicación automáticamente.

---

## 💾 Cómo funciona `localStorage`

Toda la información (comidas, agua, tareas, metas) se guarda en el navegador con `localStorage`, mediante las funciones de `js/almacenamiento.js`. No se envía ningún dato a internet.

- Los datos **diarios** (agua, comidas) se guardan con una clave que incluye la fecha (ej. `misemana_agua_2026-08-23`), así cada día tiene su propio registro y el contador se "reinicia" automáticamente al cambiar de día sin borrar el historial de días anteriores.
- Las **tareas** se guardan todas juntas (pueden quedar pendientes varios días), cada una con su fecha de creación.
- Si borras el caché del navegador o los datos del sitio, se pierde la información guardada — no hay respaldo en la nube (ver carpeta `conexion/` si más adelante quieres agregar uno).

---

## 🔧 Cómo funciona el Service Worker

`service-worker.js` guarda en caché los archivos esenciales de la app (HTML, CSS, JS, manifest e íconos) la primera vez que la abres. Así, si vuelves a abrirla sin conexión, puede mostrarse igualmente usando la copia guardada. Usa una estrategia **cache-first con actualización en segundo plano**: sirve la copia local al instante y, si hay conexión, actualiza el caché para la próxima vez.

Los datos personales (comidas, tareas, agua) **no** se guardan en el Service Worker — esos siempre viven en `localStorage`.

---

## 📱 Cómo instalarlo en iPhone

1. Publica la app en un enlace `https://` (ver sección siguiente) — Safari en iOS no permite instalar PWAs abiertas solo en `http://localhost`.
2. Abre ese enlace en **Safari**.
3. Presiona el botón **Compartir** (el ícono del cuadro con la flecha hacia arriba).
4. Selecciona **"Añadir a pantalla de inicio"**.
5. Confirma el nombre y presiona **"Añadir"**.

La app quedará con su propio ícono, sin la barra de Safari, y funcionará en modo standalone. Esto también está explicado dentro de la app en la pantalla de **Inicio**, sección "📱 Instalar Mi Semana".

---

## ☁️ Cómo publicarlo (GitHub Pages, Netlify o Vercel)

### GitHub Pages
1. Sube la carpeta `horario-semanal` a un repositorio de GitHub.
2. Ve a **Settings → Pages**.
3. En "Source", selecciona la rama principal (`main`) y la carpeta raíz.
4. Guarda — GitHub te dará una URL como `https://tuusuario.github.io/tu-repo/`.

### Netlify
1. Crea una cuenta en [netlify.com](https://netlify.com).
2. Arrastra la carpeta `horario-semanal` directamente al panel de Netlify ("Deploy manually"), o conecta tu repositorio de GitHub.
3. Netlify te da automáticamente una URL `https://...netlify.app` con HTTPS.

### Vercel
1. Crea una cuenta en [vercel.com](https://vercel.com).
2. Importa el repositorio o sube la carpeta con la CLI (`vercel deploy`).
3. Obtendrás una URL `https://...vercel.app` con HTTPS.

Cualquiera de las tres opciones sirve el sitio por HTTPS, que es un requisito para que el Service Worker funcione y para poder instalar la PWA en iPhone.

---

## ⚠️ Limitaciones de una PWA en iOS

- Safari en iOS **no soporta** el evento `beforeinstallprompt`; por eso en iPhone no aparece un botón de "Instalar" automático — hay que usar "Compartir → Añadir a pantalla de inicio" manualmente.
- El almacenamiento (`localStorage`) en iOS puede borrarse si Safari libera espacio y la app no se ha abierto en mucho tiempo (política de "retención de datos" del sistema). Ábrela de vez en cuando para conservar tu historial.
- Las notificaciones push no funcionan igual que en Android; esta app no las utiliza, así que no es un problema aquí.
- El modo offline solo cubre lo que el Service Worker guardó en caché (HTML, CSS, JS, íconos); necesitas abrir la app con conexión al menos una vez.
- Algunas animaciones o efectos visuales avanzados pueden comportarse distinto en Safari vs. Chrome — el diseño de esta app usa CSS estándar y ampliamente compatible para evitar problemas.

---

## ✅ Validación

Antes de la entrega se verificó que:

- No hay errores de sintaxis en ningún archivo JavaScript.
- El `manifest.json` es JSON válido.
- Las clases 07:00–13:00 (L–V) están fijas y ningún otro bloque las pisa.
- El trabajo de viernes y sábado (19:00–01:00) y domingo (19:00–00:00) está correctamente representado, incluyendo los bloques que cruzan la medianoche.
- El miércoles es descanso total de entrenamiento.
- El entrenamiento del viernes ocurre antes del turno de trabajo (14:30–15:30).
- El sueño prioriza ~7h30 de lunes a jueves, y se ajusta de forma realista los días de trabajo nocturno.
- La meta de agua es de 4 L (configurable) y la de proteína es de 110–120 g (configurable).
- Las comidas y tareas se pueden registrar, marcar y eliminar, guardando el progreso por fecha.
- La app es responsive (barra lateral en escritorio, barra inferior en móvil).

---

Hecho con 💜 para organizar mejor la semana.
