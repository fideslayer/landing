export const AS_OF = "December 2026";

export const POSITIONING =
  "They review the code your agents write. FidesLayer proves the feature works, with your own agent, on every PR.";

export const WORKS_TODAY =
  "Flows, runs, reports, evidence, and MCP tools that your own agent calls. Your agent submits results, and the GitHub check FidesLayer / validation runs on every PR and blocks merge when a repo requires it.";

export const PLANNED = [
  "The verdict posted on the PR",
  "Plan history",
  "Plan review, per environment",
];

/** Shared FidesLayer cells, so every table says the same true thing. */
export const US = {
  agent:
    "Your own agent (Claude Code, Cursor, Codex) does the work. FidesLayer runs no LLM and no test agents.",
  behavior:
    "The running web app, in a browser. It tests product behavior, not code.",
  gate: "A required GitHub check, FidesLayer / validation, blocks merge until the report passes.",
  plans:
    "Plans, flows and results are saved and reused across PRs. Plan history is planned.",
  evidence:
    "Every report carries evidence. The verdict is posted on the PR (planned).",
  review: "A person can review plans first, per environment (planned).",
};
