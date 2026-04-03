const axios = require("axios");

const generateText = async (prompt, stream = false) => {
  const response = await axios.post(
    "https://api.openai.com/v1/chat/completions",
    {
      model: process.env.MODEL,
      messages: [{ role: "user", content: prompt }],
      stream
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      responseType: stream ? "stream" : "json"
    }
  );

  return response.data;
};

module.exports = { generateText };
