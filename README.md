# Flow 2.0 — MCP and agent skill

Use Google Flow from Codex or Claude Code to generate and edit videos and images. This is a community adaptation of [GTAI-1/flow-mcp](https://github.com/GTAI-1/flow-mcp), updated for the Omni 1.2 Flash duration slider. It is not an official Google product.

## Quick start

Requirements: Git, Node.js 22 or newer, Google Chrome, an interactive desktop, a Google account with access to Flow, and sufficient Flow credits for paid generations. Optional audio and assembly features require FFmpeg; captions may require additional tools. Model availability, duration and credit prices depend on Flow and your account.

```bash
git clone https://github.com/leoz233/Flow-2.0.git
cd Flow-2.0
```

Open Codex or Claude Code **from this directory**. Trust the project and enable its MCP server when prompted. The first time the server starts, it runs `npm ci` and `npm run build` automatically; this requires network access and may take a few minutes. The project contains a `flow-2` skill for each client. Start a new session if the skill or MCP does not appear.

Ask the assistant to check your Flow session. In the dedicated Chrome window that opens, sign in to Google yourself and open or create a Flow project. The server does not enter credentials. Then ask, for example: “Use Flow 2.0 to make an 11-second, 360p video of monkeys with Omni 1.2 Flash.”

Alternatively, prepare the dependencies and open the login window explicitly:

```bash
npm ci
npm run build
npm run login
```

The first-time bootstrap is local to this clone. Do not commit the Chrome profile, tokens, generated media, or `node_modules`; the browser profile and outputs are stored outside the repository.

## How it works

The skill directs the agent to the local MCP server. In Codex, use only the Flow 2.0 MCP tools for Flow tasks; do not invoke Dot. If the MCP is unavailable, report the issue and fix its connection instead of switching to Dot. The server controls a dedicated Chrome profile and the Flow interface, so Chrome and the machine must remain running. `flow_status` checks the session, `flow_generate` queues media, and `flow_wait` returns progress and downloaded files. Other tools cover Flow assets, edits, characters, captions, narration, and local assembly. Use `max_credits` to cap each generation; the server checks Flow's current quote before submitting.

Video length accepts whole seconds from 4 through 15; actual support is determined by the selected model and Flow interface. The slider value is checked before generation, with a fallback for older duration buttons. Veo and other models may have fixed lengths.

## Troubleshooting

- **MCP or skill missing:** open a new Codex or Claude Code session in the cloned directory, trust the project, and enable its MCP server. Check that Node and npm are on PATH.
- **Setup times out:** run `npm ci` and `npm run build` manually, then restart the client.
- **No project open:** in the Flow Chrome window, sign in manually and open or create a project.
- **Flow UI changed:** the integration controls the web interface and may require maintenance when Google changes it.
- **Credit limit:** inspect the quote and set `max_credits` to a suitable limit before retrying.

The source is based on the upstream project linked above. This repository does not claim an open-source license for upstream code; check the upstream project for reuse terms.
