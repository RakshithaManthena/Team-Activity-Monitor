import fs from "fs";
import path from "path";

const membersPath = path.join(path.resolve(), "config", "members.json");

// Load members.json
let members = [];
try {
  members = JSON.parse(fs.readFileSync(membersPath, "utf-8"));
} catch (e) {
  console.error("Failed to load members.json:", e);
  members = [];
}

// Extract user by matching "name" field (case-insensitive)
export function extractUser(query) {
  if (!query) return null;

  const lower = query.toLowerCase();

  // Check each member
  for (const m of members) {
    if (lower.includes(m.name.toLowerCase())) {
      return m;  // return WHOLE OBJECT (name, accountId, github)
    }
  }

  return null;
}
