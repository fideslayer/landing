export const workflowLoopParts = [
  {
    label: "Critical flows",
    detail: "Choose the paths that can block a release.",
  },
  {
    label: "Evidence gathering",
    detail: "Capture traces, screenshots, logs, and agent notes.",
  },
  {
    label: "Edge case analysis",
    detail: "Probe the unhappy paths and ambiguous states.",
  },
  {
    label: "Change report",
    detail: "Summarize what changed, what failed, and what is uncertain.",
  },
  {
    label: "Human approval",
    detail: "Prepare the sign-off context for the release owner.",
  },
  {
    label: "Setting a baseline",
    detail: "Turn the approved run into the next comparison point.",
  },
  { label: "Release", detail: "Open the gate when the decision is clear." },
  {
    label: "Progress",
    detail: "Feed the shipped change back into the next TrustOps loop.",
  },
];
