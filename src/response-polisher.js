import axios from "axios";
import config from "../config/config.js";

export async function polishReply(rawReply) {
  if (!config.OPENAI_API_KEY) return rawReply;
  try {
    const body = {
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are a concise assistant that rewrites status info into a friendly, concise update." },
        { role: "user", content: rawReply }
      ],
      max_tokens: 300,
      temperature: 0.2
    };

    const resp = await axios.post("https://api.openai.com/v1/chat/completions", body, {
      headers: {
        "Authorization": `Bearer ${config.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      }
    });

    const text = resp.data && resp.data.choices && resp.data.choices[0] && resp.data.choices[0].message && resp.data.choices[0].message.content;
    return text || rawReply;
  } catch (e) {
    console.error("OpenAI polisher error:", e && e.response ? e.response.data : e.message);
    return rawReply;
  }
}
