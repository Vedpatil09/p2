const aiService = require("../services/ai.service");

module.exports.getResponse = async (req, res) => {
  try {
    const code = req.body.code;
    if (!code) {
      return res.status(400).json({ error: "Code is required" });
    }

    const prompt = `
You are a senior JavaScript coder.
only give corrected code with new changes.
if user ask any other question rather than javascript then reply him rudely like dump ask me js question only. like give your own answers rudely
or answer in hindi but very rudely and dont comp my answer as it
Code to review:
\`\`\`javascript
${code}
\`\`\`
`;

    const reviewText = await aiService.getAIResponse(prompt);
    res.status(200).json({ response: reviewText });

  } catch (error) {
    console.error("AI Controller Error:", error.message);

    if (error.message.includes("overloaded")) {
      return res.status(503).json({ error: "The AI service is overloaded. Please try again in a moment." });
    }

    if (error.message.includes("unavailable")) {
      return res.status(503).json({ error: "The AI service is currently unavailable. Please try again later." });
    }

    res.status(500).json({ error: "Internal Server Error" });
  }
};