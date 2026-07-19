const OpenAI = require("openai");

// Reads OPENAI_API_KEY from env. If not set, calling code should fall back
// to the template-based generator so the app still works without a key.
const client = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

module.exports = client;
