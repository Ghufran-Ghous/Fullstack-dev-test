const express = require("express");
const http = require("http");
const cors = require("cors");

const { init } = require("./socket");
require("./services/ruleEngine");

const alertRoutes = require("./routes/alerts");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/alerts", alertRoutes);

const server = http.createServer(app);

init(server);

server.listen(5000, () => {
  console.log("Notification server running on 5000");
});
