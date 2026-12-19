const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Serve frontend files
app.use(express.static("../client"));

let players = {};

// When someone connects
io.on("connection", async (socket) => {
  console.log("Player connected:", socket.id);

  try {
    // Create new player
    const playerId = socket.id;
    const player = createPlayer(playerId);
    players[playerId] = player;

    // Send updated players list
    io.emit("playersUpdate", players);

    // Listen for movement input
    socket.on("move", handleMove);

    // Handle disconnect
    socket.on("disconnect", handleDisconnect);
  } catch (error) {
    console.error(error);
  }
});

// Game loop (10 ticks/sec)
setInterval(async () => {
  try {
    updatePlayers();
    // Send updated player list
    io.emit("playersUpdate", players);
  } catch (error) {
    console.error(error);
  }
});

// Helper functions

function createPlayer(id) {
  return {
    x: Math.floor(Math.random() * 20),
    y: Math.floor(Math.random() * 20),
    dir: "right",
    score: 0,
  };
}

function handleMove(socket, dir) {
  if (players[socket.id]) {
    players[socket.id].dir = dir;
  }
}

function handleDisconnect(socket) {
  console.log("Player left:", socket.id);
  delete players[socket.id];
  io.emit("playersUpdate", players);
}

async function updatePlayers() {
  for (const id in players) {
    const p = players[id];

    if (p.dir === "up") p.y--;
    if (p.dir === "down") p.y++;

    // Update other player properties here
  }
}