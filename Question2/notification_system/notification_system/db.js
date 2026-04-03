const { Pool } = require("pg");

module.exports = new Pool({
  user: "postgres",
  host: "localhost",
  database: "campaign_db",
  password: "password",
  port: 5432
});
