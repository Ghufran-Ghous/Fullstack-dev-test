const express = require("express");
const router = express.Router();
const { generateText } = require("../services/openai");

// 🎯 Generate Copy (SSE Streaming)
router.post("/copy", async (req, res) => {
  const { product, tone, platform, word_limit } = req.body;

  const prompt = `
Generate advertising copy:
Product: ${product}
Tone: ${tone}
Platform: ${platform}
Word Limit: ${word_limit}

Return JSON:
{
  "headline": "",
  "body": "",
  "cta": ""
}
`;

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  const stream = await generateText(prompt, true);

  stream.on("data", (chunk) => {
    res.write(`data: ${chunk.toString()}\n\n`);
  });

  stream.on("end", () => {
    res.write("data: [DONE]\n\n");
    res.end();
  });
});

// 📱 Social captions
router.post("/social", async (req, res) => {
  const { platform, campaign_goal, brand_voice } = req.body;

  const prompt = `
Generate 5 social media captions:
Platform: ${platform}
Goal: ${campaign_goal}
Brand Voice: ${brand_voice}
`;

  const data = await generateText(prompt);

  res.json({ captions: data.choices[0].message.content });
});

// 🔥 Hashtags
router.post("/hashtags", async (req, res) => {
  const { content, industry } = req.body;

  const prompt = `
Generate 10 hashtags:
Content: ${content}
Industry: ${industry}
`;

  const data = await generateText(prompt);

  res.json({ hashtags: data.choices[0].message.content });
});

module.exports = router;
