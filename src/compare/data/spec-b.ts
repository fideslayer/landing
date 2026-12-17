import type { Competitor } from "../types";
import { US } from "../shared";

export const SPEC_B: Competitor[] = [
  {
    slug: "openspec",
    name: "OpenSpec",
    group: "spec",
    checks: "Specs and change proposals",
    summary:
      "OpenSpec is an open source spec project. It keeps behavior specs in your repo, and it tracks each change as a proposal that merges into the specs.",
    doesWell:
      "OpenSpec keeps current behavior specs apart from proposed changes. Its verify step checks completeness, correctness and scenario coverage.",
    lead: "OpenSpec keeps your specs in order. FidesLayer proves the web app works, with your own agent, on every PR.",
    wins: [
      {
        title: "Proof, not only a spec check",
        text: "Your agent tests the running web app in a browser. The report carries evidence.",
      },
      {
        title: "Your own agent",
        text: "FidesLayer runs no LLM and no test agents. Plans and results stay with your team.",
      },
      {
        title: "A gate on the PR",
        text: "A required check blocks merge until the report passes (planned).",
      },
    ],
    rows: [
      [
        "What it holds",
        "Behavior specs and change proposals in your repo.",
        "Plans, flows and results for web apps.",
      ],
      [
        "What it checks",
        "The change against the spec, with an agent-run verify step.",
        US.behavior,
      ],
      [
        "Who does the work",
        "Your coding agent, through OpenSpec workflows.",
        US.agent,
      ],
      ["Merge control", "Git review of specs and code.", US.gate],
    ],
    choose: [
      "You keep specs and want a browser test of the feature on every PR.",
      "You want evidence a reviewer can open.",
      "You want plans to grow from your PRs.",
    ],
    sources: [
      {
        label: "Fission-AI/OpenSpec",
        url: "https://github.com/Fission-AI/OpenSpec",
      },
    ],
  },
  {
    slug: "tessl",
    name: "Tessl",
    group: "spec",
    checks: "Specs linked to code and tests",
    summary:
      "Tessl has a spec-driven development tile and a Framework. Specs are .spec.md files with approved requirements, code targets and links to tests.",
    doesWell:
      "Tessl ties each spec to its code targets and tests. Its tile guides your agent to run the linked tests and fix drift between spec and tests.",
    lead: "Tessl ties specs to code and tests. FidesLayer proves the feature works in the running web app, with your own agent.",
    wins: [
      {
        title: "A browser, not only linked tests",
        text: "Your agent tests the running web app and submits a report with evidence.",
      },
      {
        title: "Your own agent",
        text: "FidesLayer runs no LLM and no test agents.",
      },
      {
        title: "A gate on the PR",
        text: "A required check blocks merge until the report passes (planned).",
      },
    ],
    rows: [
      [
        "What it holds",
        "Specs with approved requirements, code targets and test links.",
        "Plans, flows and results for web apps.",
      ],
      [
        "What it checks",
        "Linked tests and code targets after each change.",
        US.behavior,
      ],
      ["Who does the work", "Your agent, guided by the Tessl tile.", US.agent],
      ["Merge control", "PR-triggered review guidance.", US.gate],
    ],
    choose: [
      "You want behavior proved in a browser, beyond the tests linked to a spec.",
      "You want plans and results saved across PRs.",
      "You want a required check on every PR.",
    ],
    sources: [
      { label: "tessl.io", url: "https://tessl.io/" },
      {
        label: "Tessl spec-driven development tile",
        url: "https://tessl.io/registry/tessl-labs/spec-driven-development",
      },
    ],
  },
  {
    slug: "braingrid",
    name: "BrainGrid",
    group: "spec",
    checks: "Requirements and PR acceptance",
    summary:
      "BrainGrid offers planning, building, verification and hosting. A planning agent collects acceptance criteria. A CLI reviews a PR against them.",
    doesWell:
      "BrainGrid puts planning, sign-off, build and hosting in one flow. It also works with an external coding agent over MCP and a CLI.",
    lead: "BrainGrid plans and builds with you. FidesLayer only proves it works, with your own agent, on every PR.",
    wins: [
      {
        title: "Fits the repo you have",
        text: "FidesLayer does not build or host your app. It adds the proof step to the repo and agent you use now.",
      },
      {
        title: "Tested in a browser",
        text: "Your agent opens the running web app and submits a report with evidence.",
      },
      {
        title: "A gate on the PR",
        text: "A required check blocks merge until the report passes (planned).",
      },
    ],
    rows: [
      [
        "Core job",
        "Plan, build, verify and host.",
        "Prove each PR works. FidesLayer builds and hosts nothing.",
      ],
      [
        "What it checks",
        "A PR against acceptance criteria, through the CLI.",
        US.behavior,
      ],
      [
        "Who does the work",
        "BrainGrid's agents, or an external agent over MCP and CLI.",
        US.agent,
      ],
      ["Plans and results", "Requirements and tasks.", US.plans],
    ],
    choose: [
      "You already have a repo, a host and a coding agent, and need the proof step.",
      "You want one required check on every PR.",
      "You want plans and results to build up across PRs.",
    ],
    sources: [{ label: "braingrid.ai", url: "https://www.braingrid.ai/" }],
  },
  {
    slug: "augment-cosmos",
    name: "Augment Cosmos",
    group: "spec",
    checks: "Design, code, review and runtime",
    summary:
      "Augment Cosmos plans work from a design, dispatches workers that author PRs, reviews them, and has a Verifier that runs the change in a test environment.",
    doesWell:
      "Cosmos covers design, build, review and a runtime Verifier in one PR workflow, with approval policies a team can turn on.",
    lead: "Cosmos is a platform for building and checking PRs. FidesLayer is the proof step for the agent you already use.",
    wins: [
      {
        title: "Keep your own agent",
        text: "FidesLayer works with Claude Code, Cursor and Codex. You do not move your build flow to a new platform.",
      },
      {
        title: "Your environments stay yours",
        text: "Your agent tests on your environment. Your test accounts stay with you.",
      },
      {
        title: "A gate on the PR",
        text: "A required check blocks merge until the report passes (planned).",
      },
    ],
    rows: [
      [
        "Core job",
        "Plan, author, review and verify PRs.",
        "Prove each PR works. FidesLayer authors no code.",
      ],
      [
        "Runtime check",
        "A Verifier serves the change in a test environment and reports evidence and gaps.",
        US.behavior,
      ],
      ["Who does the work", "Cosmos workers and experts.", US.agent],
      ["Plans and results", "Files and snapshots kept by Cosmos.", US.plans],
    ],
    choose: [
      "You build with the agent you chose and want a separate proof step.",
      "You want plans and results kept by a layer that runs no agents.",
      "You want a person to review plans per environment (planned).",
    ],
    sources: [
      {
        label: "Cosmos runtime Verifier",
        url: "https://docs.augmentcode.com/cosmos/experts-verifier.md",
      },
      {
        label: "Cosmos Project Builder",
        url: "https://docs.augmentcode.com/cosmos/experts-project-builder.md",
      },
    ],
  },
];
