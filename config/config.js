import dotenv from "dotenv";
dotenv.config();

export default {
  JIRA_BASE_URL: process.env.JIRA_BASE_URL || "",
  JIRA_EMAIL: process.env.JIRA_EMAIL || "",
  JIRA_API_TOKEN: process.env.JIRA_API_TOKEN || "",
  GITHUB_TOKEN: process.env.GITHUB_TOKEN || "",
  OPENAI_API_KEY: process.env.OPENAI_API_KEY || "",
  FRONTEND_API_KEY: process.env.FRONTEND_API_KEY || "",
  PORT: process.env.PORT || 5000
};
