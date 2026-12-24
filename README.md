# Rummikub · Marcador

Web: **https://rummikub-marcador.web.app**

Página para apuntar las partidas de Rummikub de cada día y quién las gana (Luisa, Jose María u otro jugador),
y una cuenta atrás por turnos.

## Marcador
- Elige el día (por defecto, hoy) y pulsa el botón del ganador de cada partida. Con «Otro» puedes escribir el nombre.
- Marcador del día, total general e historial por días (pulsa un día para verlo).
- Los datos se guardan en Firebase (Cloud Firestore, colección `partidas`): todo el que abra la web ve lo mismo
  y se actualiza en tiempo real.

## Cuenta atrás
- Número de jugadores (2–6), nombres y orden de turnos (▲▼ para reordenar o «Al azar»), y segundos por turno (60 por defecto).
- Al llegar a 0 suena un aviso y pasa automáticamente al siguiente jugador. «Siguiente» salta de turno a mano.

## Estructura
- `public/` — la web (`index.html` y `firebase-config.js`).
- `firestore.rules` — reglas de seguridad de la base de datos.
- `firebase.json`, `.firebaserc` — configuración de Firebase (proyecto `rummikub-marcador`).

Para publicar cambios: `firebase deploy --only hosting,firestore`.
