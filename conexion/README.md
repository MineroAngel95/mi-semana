# conexion/

Esta carpeta está reservada para una futura conexión a una API o base de datos externa.

Actualmente **no se usa**: toda la aplicación funciona 100% en local con `localStorage`, sin enviar datos a ningún servidor.

## Idea para el futuro

Si más adelante quieres sincronizar tus datos entre dispositivos, podrías:

1. Crear un pequeño backend (Node/Express, Firebase, Supabase, etc.).
2. Añadir aquí un archivo `api.js` con funciones como `guardarEnServidor()` y `leerDesdeServidor()`.
3. Modificar `js/almacenamiento.js` para que, además de `localStorage`, también llame a esas funciones.

Mientras eso no exista, puedes ignorar por completo esta carpeta.
