import axios from "axios";
import config from "../config/config.js";

export async function getJiraIssuesForUser(member) {
  if (!member || !member.accountId) {
    console.log("❌ No JIRA accountId for:", member);
    return [];
  }

  const accountId = member.accountId;

  try {
    const url = `${config.JIRA_BASE_URL}/rest/api/3/search/jql`;

    const jql = `assignee = "${accountId}" ORDER BY updated DESC`;

    const res = await axios.get(url, {
      headers: { "Accept": "application/json" },
      auth: {
        username: config.JIRA_EMAIL,
        password: config.JIRA_API_TOKEN
      },
      params: {
        query: jql,
        maxResults: 20
      }
    });

    const issues = res.data.results || [];

    return issues.map(issue => ({
      key: issue.key,
      summary: issue.summary,
      status: issue.status?.name || "Unknown",
      updated: issue.updated
    }));

  } catch (err) {
    console.error("🔥 JIRA Error:", err.response?.data || err.message);
    return [];
  }
}
