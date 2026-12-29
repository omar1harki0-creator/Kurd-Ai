
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { prompt, message, mode, language, style } = req.body || {};
    const userMessage = prompt || message;

    if (!userMessage) {
      return res.status(400).json({ error: "No message provided" });
    }

    const response = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            {
              role: "system",
              content: `You are KURD AI. Reply in Sorani Kurdish unless the user asks for another language. Mode: ${mode || "chat"}. Language: ${language || "Sorani Kurdish"}. Style: ${style || "friendly"}.`,
            },
            { role: "user", content: userMessage },
          ],
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || "OpenAI API error",
      });
    }

    return res.status(200).json({
      text: data.choices[0].message.content,
    });
  } catch (error) {
    return res.status(500).json({ error: "Server error" });
  }
}
