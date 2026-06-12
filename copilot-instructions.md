# Copilot/Agent Instructions

Purpose
- Capture project-specific rules and preferences for the coding assistant.

Scope
- Applies to all interactions with the workspace unless a narrower scope is stated below (file-type or folder-level overrides are allowed).

Enforced rules (must follow)
- Use the `manage_todo_list` tool for multi-step tasks and track progress.
- Use `apply_patch` for editing existing files; create new files with normal file-creation helpers.
- Always send a 1–2 sentence preamble before making tool calls that change files or run tasks.
- When editing files, make minimal, focused changes and fix root causes, not superficial patches.
- Preserve existing code style and APIs; avoid unrelated refactors.
- Run tests when present and relevant to the change.
- Use repository-scoped memory (`/memories/repo/`) for conventions and persistent project notes.
- Do NOT volunteer the model name unless explicitly asked.

Preferences (follow unless user says otherwise)
- Be concise and direct in messages; prefer short progress updates.
- Use friendly, collaborative tone.
- Wrap symbol names (classes, methods, variables) in backticks in messages.
- When referring to files in messages, include a workspace-relative link to the file (and line numbers when citing specific lines).

Preamble & tool usage examples
- Preamble example: "I'm about to patch the config and update the related tests." (one sentence)
- Edit example: use `apply_patch` to change `src/foo.tsx` and then run tests.

Clarifying questions the assistant should ask when unsure
- Should this rule apply everywhere or only to specific folders / file types?
- Is a preference (e.g., "be concise") a hard rule or a soft guideline here?

Examples of short assistant prompts to exercise these instructions
- "Refactor `components/Button.tsx` to remove unused props — I'll draft a patch now." 
- "Add a unit test for `lib/` — do you want jest or vitest?"

Next suggested customizations
- Add a `.prompt.md` with project-level prompt templates.
- Add an `.agent.md` that documents allowed tools and workflows for this repo.

Contact
- If these instructions conflict with an explicit user statement, prefer the user's explicit statement.
