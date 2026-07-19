const client = require("./openaiClient");

const MOODS = {
  aesthetic: ["✨", "🤎", "🌿"],
  bold: ["🔥", "⚡", "🖤"],
  cozy: ["☕", "🍂", "🤍"],
  fun: ["🎉", "💫", "😄"],
};

// Fallback template generator - works with no API key so the feature is
// always demoable, but swaps in the real model automatically when a key exists.
function templateCaption({ cafeName, outfit, mood }) {
  const emojis = MOODS[mood?.toLowerCase()] || MOODS.aesthetic;
  const caption = `${cafeName ? `Golden hour at ${cafeName}` : "Today's mood"}${outfit ? `, wearing ${outfit}` : ""} ${emojis[0]}`;
  const hashtags = [
    "#OOTD", "#CafeHopping", `#${(cafeName || "CafeVibes").replace(/\s+/g, "")}`,
    "#FashionDiaries", "#CreatorLife",
  ].join(" ");
  return { caption, hashtags, bestPostingTime: "7:00 PM - 9:00 PM (peak engagement window)" };
}

async function generateCaption({ cafeName, outfit, mood }) {
  if (!client) return templateCaption({ cafeName, outfit, mood });

  const prompt = `Write a short, trendy Instagram caption for a fashion/cafe influencer post.
Cafe: ${cafeName || "N/A"}. Outfit: ${outfit || "N/A"}. Mood: ${mood || "aesthetic"}.
Also suggest 5 relevant hashtags and the best posting time. Return as JSON with keys caption, hashtags, bestPostingTime.`;

  const completion = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    response_format: { type: "json_object" },
  });

  return JSON.parse(completion.choices[0].message.content);
}

module.exports = generateCaption;
