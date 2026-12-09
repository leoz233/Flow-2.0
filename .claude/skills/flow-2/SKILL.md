---
name: flow-2
description: Generate and edit Google Flow videos or images using the local Flow 2.0 MCP. Use when asked to create Flow media or manage its assets.
---

# Flow 2.0

Use only the `flow_2_0` MCP tools for Flow tasks. In Codex, do not invoke Dot. If the MCP is unavailable, explain the issue and restore its connection instead of switching to Dot. Read the repository README for setup if they are unavailable. The first start installs dependencies and builds the server; Node.js, Google Chrome, an interactive display, and a signed-in Google Flow project are required. Ask the user to sign in manually; never enter their credentials.

Check `flow_status` and resolve any login/project issue. For generation, use `flow_generate`, pass the model, aspect ratio, resolution and duration requested by the user, and set a suitable credit cap. The current Omni slider supports durations requested in whole seconds from 4 to 15, subject to Flow's available options. Flow's quote is authoritative. Poll `flow_wait` until the job finishes, and report the result and actual cost. Never re-submit a still-running job; check status before retrying an uncertain result.

Use the available MCP tools for edits, assets, downloads, narration or assembly as appropriate. Reference images and first/last frames are mutually exclusive in the composer. Preserve the user's specifications and avoid charging credits for unrequested variants.
