# Claude Code Prompt Logger

A [Claude Code](https://docs.anthropic.com/en/docs/claude-code) hook that automatically logs every prompt you submit, organized by project name and date.

## Features

- 📝 Automatically records every prompt you send to Claude Code
- 📁 Organized by **project name** → **date** → **session**
- 📄 Markdown format, easy to read and search
- ⚡ Zero dependencies — pure Node.js
- 🔧 Customizable storage path via command line argument
- 🛡️ Silent failure — never blocks your Claude Code workflow

## Directory Structure

```
<base-dir>/
  └── <project-name>/        ← e.g. my-app
      └── <date>/            ← e.g. 2026-06-29
          └── <session-id>.md  ← one file per conversation
```

## File Format

Each session file is a Markdown document:

```markdown
# Claude Code Session - 2026-06-29
# Project: my-app

## 2026-06-29 14:30:05

Help me refactor the auth module

---

## 2026-06-29 14:35:12

Also add unit tests for the login function

---
```

## Installation

### 1. Clone this repo

```bash
git clone https://github.com/<your-username>/claude-code-prompt-logger.git
cd claude-code-prompt-logger
```

### 2. Add the hook to Claude Code settings

Edit your Claude Code settings file:

- **Global** (all projects): `~/.claude/settings.json`
- **Project-level** (single project): `.claude/settings.json` in your project root

Add the `UserPromptSubmit` hook:

```json
{
  "hooks": {
    "UserPromptSubmit": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "node /path/to/claude-code-prompt-logger/log_prompt.js"
          }
        ]
      }
    ]
  }
}
```

### 3. Customize storage path (optional)

By default, prompts are saved to `D:\project\claude-prompt`. You can specify a custom path as the first argument:

```json
{
  "hooks": {
    "UserPromptSubmit": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "node /path/to/claude-code-prompt-logger/log_prompt.js /your/custom/path"
          }
        ]
      }
    ]
  }
}
```

### 4. Restart Claude Code

The hook takes effect after restarting Claude Code.

## Testing

Run the built-in test to verify everything works:

```bash
npm test
```

This will create a test output at `./test-output/`. You can also test manually:

```bash
echo '{"prompt": "Hello Claude", "session_id": "test-001"}' | node log_prompt.js ./test-output
```

Then check the generated file:

```bash
cat ./test-output/*/2026-*/test-001.md
```

## How It Works

1. Claude Code triggers the `UserPromptSubmit` event each time you submit a prompt
2. The hook receives a JSON object via **stdin** containing:
   - `prompt` — the text you submitted
   - `session_id` — the current session identifier
3. The script writes the prompt to a Markdown file organized by project and date
4. If the file already exists (same session), the new prompt is appended

## Requirements

- [Node.js](https://nodejs.org/) >= 12
- [Claude Code](https://docs.anthropic.com/en/docs/claude-code) CLI

## License

[MIT](LICENSE)
