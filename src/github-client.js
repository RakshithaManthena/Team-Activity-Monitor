import axios from "axios";
import config from "../config/config.js";

export async function getGithubActivity(username) {
  if (!config.GITHUB_TOKEN) {
    console.warn("GITHUB token not set. Skipping GitHub fetch.");
    return { commits: [], pullRequests: [] };
  }
  try {
    const headers = {
      Authorization: `Bearer ${config.GITHUB_TOKEN}`,
      Accept: "application/vnd.github+json"
    };

    // Use events API (public + authenticated) to get recent activity
    const eventsRes = await axios.get(`https://api.github.com/users/${username}/events`, {
      headers, params: { per_page: 100 }
    });

    const commits = [];
    const pullRequests = [];

    for (const event of eventsRes.data) {
      if (event.type === "PushEvent" && event.payload && Array.isArray(event.payload.commits)) {
        for (const c of event.payload.commits) {
          commits.push({
            message: c.message,
            repo: event.repo ? event.repo.name : "",
            url: c.url || null,
            date: event.created_at || null
          });
        }
      }
      if (event.type === "PullRequestEvent" && event.payload && event.payload.pull_request) {
        const pr = event.payload.pull_request;
        pullRequests.push({
          title: pr.title,
          repo: event.repo ? event.repo.name : "",
          state: pr.state,
          url: pr.html_url,
          updated_at: pr.updated_at
        });
      }
    }

    return { commits, pullRequests };
  } catch (err) {
    console.error("GitHub error:", err && err.response ? err.response.data : err.message);
    return null;
  }
}
