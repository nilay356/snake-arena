# Snake Arena — Multiplayer Snake (server only)

Express + Socket.IO multiplayer snake game server (`server/server.js`):
tracks players, handles movement input, broadcasts game state at 10 ticks/sec.

> Status: **server-only / incomplete.** The client source was never in this
> folder (its `client/` held only a stray `node_modules`, now deleted), so
> the server has no frontend to serve yet (`express.static("../client")`).
> `npm start` runs the server; a client still needs to be written.

```bash
npm install
npm start   # node server/server.js
```
