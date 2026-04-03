const { Server } = require("socket.io");

let io;

function init(server) {
  io = new Server(server, {
    cors: { origin: "*" }
  });

  io.on("connection", (socket) => {
    console.log("Client connected:", socket.id);
  });
}

function sendAlert(alert) {
  if (io) {
    io.emit("new_alert", alert);
  }
}

module.exports = { init, sendAlert };
