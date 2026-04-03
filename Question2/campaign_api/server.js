require("dotenv").config();
const express = require("express");
const app = express();

const rateLimiter = require("./middleware/rateLimiter");
const authRoutes = require("./routes/auth");
const campaignRoutes = require("./routes/campaigns");

app.use(express.json());
app.use(rateLimiter);

app.use("/auth", authRoutes);
app.use("/campaigns", campaignRoutes);

app.use((err, req, res, next) => {
  res.status(500).json({ error: "Internal Server Error" });
});

app.listen(3000, () => console.log("Server running on port 3000"));
