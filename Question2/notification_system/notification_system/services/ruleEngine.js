const pool = require("../db");
const { sendAlert } = require("../socket");
const axios = require("axios");

// simulate pulling campaign metrics from Task 2.1 API
async function checkCampaigns() {
  const campaigns = await axios.get("http://localhost:3000/campaigns", {
    headers: { Authorization: "Bearer YOUR_TOKEN" }
  });

  const rules = await pool.query("SELECT * FROM alert_rules");

  for (let campaign of campaigns.data) {
    for (let rule of rules.rows) {
      if (campaign.id !== rule.campaign_id) continue;

      let value = 0;

      // calculate metrics
      if (rule.metric === "ctr") {
        value = campaign.clicks / (campaign.impressions || 1);
      }

      if (rule.metric === "budget") {
        value = campaign.budget;
      }

      // evaluate
      let triggered = false;
      if (rule.operator === "<" && value < rule.threshold) triggered = true;
      if (rule.operator === ">" && value > rule.threshold) triggered = true;

      if (triggered) {
        const message = `Campaign ${campaign.name}: ${rule.metric} alert triggered`;

        const result = await pool.query(
          "INSERT INTO alerts (campaign_id, message) VALUES ($1,$2) RETURNING *",
          [campaign.id, message]
        );

        sendAlert(result.rows[0]);
      }
    }
  }
}

// run every 10 seconds
setInterval(checkCampaigns, 10000);

module.exports = {};
