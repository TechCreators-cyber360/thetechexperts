// ===============================
// NoNet-Comms Local Chat Server
// ===============================

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Serve frontend files
app.use(express.static(path.join(__dirname, "public")));

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.broadcast.emit("system", "🔵 A new user joined");

  socket.on("chat-message", (msg) => io.emit("chat-message", msg));

  socket.on("file-upload", (data) => io.emit("file-receive", data));

  socket.on("disconnect", () => io.emit("system", "🔴 A user left"));
});

const PORT = 3000;
server.listen(PORT, () =>
  console.log(`🚀 Server running at http://localhost:${PORT}`)
);
