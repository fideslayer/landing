import type { Competitor } from "../types";
import { US } from "../shared";

export const REVIEW: Competitor[] = [
  {
    slug: "logicstar",
    name: "LogicStar",
    group: "review",
    checks: "The code diff",
    summary:
      "LogicStar sells agent-led bug fixing and code review. It sets up its agents with your team on a real repo.",
    doesWell:
      "LogicStar covers more ground: bug fixes with a failing test, a review agent measured on your own history, and auto-merge for low-risk changes.",
    lead: "LogicStar reviews the code your agents write. FidesLayer proves the feature works, with your own agent, on every PR.",
    wins: [
      {
        title: "Behavior, not code",
        text: "FidesLayer checks that the running web app does what the ticket asked. The evidence goes on the PR.",
      },
      {
        title: "Your own agent",
        text: "FidesLayer runs no LLM. No code goes to a new AI vendor, and FidesLayer adds no model cost.",
      },
      {
        title: "Plans that build up",
        text: "Test plans and results stay. The next PR reuses them.",
      },
    ],
    rows: [
      [
        "What it checks",
        "The code, through a review agent and bug-fix PRs.",
        US.behavior,
      ],
      [
        "Who runs the AI",
        "LogicStar's agents, set up with your team on your repos.",
        US.agent,
      ],
      [
        "How you start",
        'Hands-on setup: "we set it up with your team on a real repo".',
        "Connect your agent to the FidesLayer MCP server.",
      ],
      ["Merge control", "Auto-merge for low-risk changes.", US.gate],
    ],
    choose: [
      "You need proof that a feature works for a user, not only that the diff looks right.",
      "You want your own agent to do the work, with no new AI vendor.",
      "You want plans and results to stay with your team and build up over time.",
    ],
    sources: [{ label: "logicstar.ai", url: "https://logicstar.ai/" }],
  },
  {
    slug: "coderabbit",
    name: "CodeRabbit",
    group: "review",
    checks: "The pull request diff",
    summary:
      "CodeRabbit is AI code review for pull requests. It reviews the diff with context from your repos, and it also ranks and routes your PR queue.",
    doesWell:
      "CodeRabbit reviews the diff with wide context, learns your team's preferences, and loops with your coding agents on review feedback.",
    lead: "CodeRabbit reviews the code your agents write. FidesLayer proves the feature works, with your own agent, on every PR.",
    wins: [
      {
        title: "A different question",
        text: "A review asks if the code looks right. FidesLayer asks if the feature works, and shows evidence.",
      },
      {
        title: "Real browser proof",
        text: "Your agent opens the running web app and tests it. The report lists what passed and what failed.",
      },
      {
        title: "Your own agent",
        text: "FidesLayer runs no LLM. Plans and results stay with your team and are reused on later PRs.",
      },
    ],
    rows: [
      [
        "What it checks",
        "The code in the pull request, with context from linked repos and learned team preferences.",
        US.behavior,
      ],
      ["Who runs the AI", "CodeRabbit's review harness.", US.agent],
      [
        "Merge control",
        "Pre-merge checks that enforce your standards.",
        US.gate,
      ],
      [
        "Feedback loop",
        "Loops with your coding agents on review comments.",
        US.evidence,
      ],
    ],
    choose: [
      "You already review the code and now need proof that the feature works in a browser.",
      "You want a merge gate based on behavior, not on the diff.",
      "You want to keep your own agent and your own models.",
    ],
    sources: [{ label: "coderabbit.ai", url: "https://www.coderabbit.ai/" }],
  },
];
