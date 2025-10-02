const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" } // allow frontend connections
});

io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);

  // When a client sends a message, broadcast to everyone else
  socket.on("send_message", (data) => {
    console.log("Message received: ", data);
    socket.broadcast.emit("receive_message", data);
  });

  socket.on("disconnect", () => {
    console.log("A user disconnected:", socket.id);
  });
});

server.listen(5000, () => console.log("Server running on port 5000"));
