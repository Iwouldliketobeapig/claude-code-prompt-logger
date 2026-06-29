/**
 * Claude Code Hook: Log user prompt input
 * Event: UserPromptSubmit
 *
 * Usage: node log_prompt.js [base-dir]
 *   base-dir  - Optional. Root directory for prompt logs.
 *               Defaults to "D:\project\claude-prompt"
 *
 * Directory structure: <base-dir>/<project-name>/<date>/<session-id>.md
 * Each file records all prompts from one conversation session.
 */

const fs = require("fs");
const path = require("path");

// Support custom base dir via command line argument
const BASE_DIR = process.argv[2] || "D:\\project\\claude-prompt";

function getProjectName() {
  // Use the folder name of cwd as project name
  return path.basename(process.cwd());
}

function getDateDir() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getTimestamp() {
  const now = new Date();
  const y = now.getFullYear();
  const mo = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const h = String(now.getHours()).padStart(2, "0");
  const mi = String(now.getMinutes()).padStart(2, "0");
  const s = String(now.getSeconds()).padStart(2, "0");
  return `${y}-${mo}-${d} ${h}:${mi}:${s}`;
}

function main() {
  let data = "";
  process.stdin.setEncoding("utf8");

  process.stdin.on("data", (chunk) => {
    data += chunk;
  });

  process.stdin.on("end", () => {
    try {
      const parsed = JSON.parse(data);
      const prompt = parsed.prompt || "";
      if (!prompt) {
        process.exit(0);
      }

      const projectName = getProjectName();
      const dateStr = getDateDir();
      const sessionId = parsed.session_id || new Date().toISOString().replace(/[:.]/g, "-");

      // Build directory path: <base-dir>/<project>/<date>/
      const dirPath = path.join(BASE_DIR, projectName, dateStr);
      fs.mkdirSync(dirPath, { recursive: true });

      // Build file path: one file per session
      const filePath = path.join(dirPath, `${sessionId}.md`);

      // If file doesn't exist, write header
      let content = "";
      if (!fs.existsSync(filePath)) {
        content = `# Claude Code Session - ${dateStr}\n`;
        content += `# Project: ${projectName}\n\n`;
      }

      // Append the prompt
      const timestamp = getTimestamp();
      content += `## ${timestamp}\n\n${prompt}\n\n---\n\n`;

      fs.appendFileSync(filePath, content, "utf8");
      process.exit(0);
    } catch (e) {
      // Silently fail - don't block Claude Code
      process.exit(0);
    }
  });
}

main();
