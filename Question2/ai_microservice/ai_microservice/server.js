require("dotenv").config();
const express = require("express");

const app = express();

const logger = require("./middleware/logger");
const requestId = require("./utils/requestId");
const generateRoutes = require("./routes/generate");

app.use(express.json());
app.use(requestId);
app.use(logger);

app.use("/generate", generateRoutes);

app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    model: process.env.MODEL,
    uptime: process.uptime()
  });
});

app.listen(process.env.PORT, () =>
  console.log(`AI service running on port ${process.env.PORT}`)
);
