const client = require("./openaiClient");

function templateEmail({ brandName, campaign, rate, creatorName }) {
  return `Subject: Collaboration Proposal - ${campaign}

Hi ${brandName} team,

I hope you're doing well! I'm ${creatorName || "a content creator"}, and I'd love to collaborate with you on "${campaign}".

I create content that resonates with an engaged, aesthetic-driven audience, and I think this partnership would be a great fit for your brand. My proposed rate for this collaboration is ${rate ? `₹${rate}` : "to be discussed"}.

I'd be happy to share my portfolio and past brand work. Looking forward to hearing your thoughts!

Best regards,
${creatorName || "Your Name"}`;
}

async function generateEmail({ brandName, campaign, rate, creatorName }) {
  if (!client) return templateEmail({ brandName, campaign, rate, creatorName });

  const prompt = `Write a short, professional brand collaboration email from an influencer named ${creatorName} to ${brandName} about a "${campaign}" campaign at a rate of ${rate}. Keep it warm but professional, under 150 words.`;

  const completion = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
  });

  return completion.choices[0].message.content;
}

module.exports = generateEmail;
