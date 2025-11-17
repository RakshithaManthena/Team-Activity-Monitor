import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import config from "../config/config.js";

import { extractUser } from "./query-parser.js";
import { getJiraIssuesForUser } from "./jira-client.js";
import { getGithubActivity } from "./github-client.js";
import { buildRawReply } from "./response-generator.js";
import { polishReply } from "./response-polisher.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

app.use((req, res, next) => {
  if (req.path === "/ask") {
    const key = req.headers["x-api-key"];

    if (!config.FRONTEND_API_KEY) return next();

    if (!key || key !== config.FRONTEND_API_KEY) {
      return res.status(401).json({ reply: "Unauthorized: invalid frontend API key" });
    }
  }
  next();
});

app.post("/ask", async (req, res) => {
  try {
    const query = req.body.query || "";
    console.log("📩 Query:", query);

    const member = extractUser(query);

    if (!member) {
      return res.json({
        reply: "Please include a valid member name (e.g., 'What is Rakshitha working on?')"
      });
    }

    console.log("👤 Matched member:", member);

    const jira = await getJiraIssuesForUser(member);
    const github = await getGithubActivity(member.github);

    const raw = buildRawReply(member, jira, github);
    const polished = await polishReply(raw);

    return res.json({ reply: polished });

  } catch (err) {
    console.error("🔥 ERROR:", err);
    return res.status(500).json({ reply: "Server error while processing query." });
  }
});

const PORT = config.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
