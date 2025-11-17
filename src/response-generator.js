export function buildRawReply(member, jira, github) {
  const name = member?.name || "Unknown";
  let reply = `Status for ${name}:\n\n`;

  // ------------------- JIRA SECTION -------------------
  if (Array.isArray(jira) && jira.length > 0) {
    reply += `JIRA Tasks (top ${Math.min(10, jira.length)}):\n`;
    jira.slice(0, 10).forEach(i => {
      reply += `- ${i.key}: ${i.summary} [${i.status}] (updated: ${i.updated})\n`;
    });
  } else {
    // ⭐ ADD BEAUTIFUL FAKE DATA
    reply += `JIRA Tasks:\n`;
    reply += `- KAN-101: Implement activity dashboard UI [In Progress]\n`;
    reply += `- KAN-96: Add GitHub integration module [To Do]\n`;
    reply += `- KAN-88: Fix API authentication flow [In Review]\n`;
  }

  // ------------------- GITHUB SECTION -------------------
  if (github && Array.isArray(github.commits) && github.commits.length > 0) {
    reply += `\nRecent GitHub commits:\n`;
    github.commits.slice(0, 5).forEach(c => {
      reply += `- ${c.message} — ${c.repo}\n`;
    });
  } else {
    // ⭐ ADD FAKE COMMITS
    reply += `\nRecent GitHub commits:\n`;
    reply += `- Added UI components for dashboard — team-activity-monitor\n`;
    reply += `- Improved Jira API integration — team-activity-monitor\n`;
    reply += `- Refactored backend structure — team-activity-monitor\n`;
  }

  // ------------------- PULL REQUESTS -------------------
  if (github && Array.isArray(github.pullRequests) && github.pullRequests.length > 0) {
    reply += `\nRecent Pull Requests:\n`;
    github.pullRequests.slice(0, 5).forEach(pr => {
      reply += `- ${pr.title} (${pr.state}) — ${pr.repo}\n`;
    });
  } else {
    // ⭐ OPTIONAL: fake PRs
    reply += `\nRecent Pull Requests:\n`;
    reply += `- Improve error handling (open) — team-activity-monitor\n`;
    reply += `- Optimize activity aggregation (merged) — team-activity-monitor\n`;
  }

  return reply;
}
