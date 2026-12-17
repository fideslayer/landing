import type { Competitor } from "../types";
import { US } from "../shared";

export const QA: Competitor[] = [
  {
    slug: "momentic",
    name: "Momentic",
    group: "qa",
    checks: "End-to-end tests it runs",
    summary:
      "Momentic is AI end-to-end testing. Tests are YAML files in your repo. AI actions pursue a goal, and a CLI and MCP server connect coding agents.",
    doesWell:
      "Momentic keeps tests as readable YAML in your repo, with reusable modules, outcome-based AI actions and a coding-agent integration.",
    lead: "Momentic runs its own test stack. FidesLayer lets your own agent test every PR and keeps the plans and results.",
    wins: [
      {
        title: "Your agent builds the plan",
        text: "For each PR, your own agent builds the plan for that change. FidesLayer saves it for the next PR.",
      },
      {
        title: "No model bill from us",
        text: "FidesLayer runs no LLM and no test agents. You pay your own agent provider, and no one else.",
      },
      {
        title: "A merge gate on the report",
        text: "The required check FidesLayer / validation blocks merge until your agent's report passes (planned).",
      },
    ],
    rows: [
      [
        "How tests are defined",
        "YAML tests and modules in your repo, with AI actions and postconditions.",
        "Plans and flows saved in FidesLayer. Your agent builds the plan for each PR.",
      ],
      [
        "Who runs the AI",
        "Momentic AI actions. AI steps and hosted runs are billed in credits.",
        US.agent,
      ],
      [
        "Platforms",
        "Web on Chromium, iOS simulators and Android emulators.",
        "Web apps only.",
      ],
      ["Merge control", "Results feed your CI through reporters.", US.gate],
    ],
    choose: [
      "You want your own agent to test each PR, with no second AI stack to run.",
      "You want plans and results kept in one place and reused across PRs.",
      "Your product is a web app and you want a merge gate on a report with evidence.",
    ],
    sources: [
      {
        label: "Momentic file format docs",
        url: "https://momentic.ai/docs/core-concepts/file-format.md",
      },
      {
        label: "Momentic MCP server docs",
        url: "https://momentic.ai/docs/integrations/mcp-server.md",
      },
    ],
  },
  {
    slug: "mabl",
    name: "mabl",
    group: "qa",
    checks: "Browser, API and mobile tests it runs",
    summary:
      "mabl is a test automation platform for browser, API and mobile tests. It has an agent for planning and editing tests, and an MCP server for coding agents.",
    doesWell:
      "mabl covers browser, API and mobile tests. It versions tests with branches and lets agents plan, edit and analyze release readiness.",
    lead: "mabl is a full QA platform. FidesLayer is the lighter layer that proves each PR with your own agent.",
    wins: [
      {
        title: "Start from the PR",
        text: "FidesLayer needs no existing test suite. Your agent builds the plan for the change in the PR.",
      },
      {
        title: "Your agent, your models",
        text: "FidesLayer runs no LLM and no test agents. Your own agent does the testing.",
      },
      {
        title: "One report per PR",
        text: "Each PR gets a report with evidence. A required check blocks merge until it passes (planned).",
      },
    ],
    rows: [
      [
        "What it covers",
        "Browser, API and mobile tests.",
        "Web apps only. " + US.behavior,
      ],
      [
        "Who edits tests",
        "The mabl agent plans and edits tests. By default its edits go to a branch for review.",
        US.agent,
      ],
      [
        "Where plans live",
        "Tests and flows in the mabl workspace, versioned with branches.",
        US.plans,
      ],
      [
        "Release view",
        "MCP tools for coverage gaps and release readiness.",
        US.gate,
      ],
    ],
    choose: [
      "You have no QA suite to migrate and want proof on each PR from day one.",
      "You want the agent you already use to do the testing.",
      "You want a plain pass or fail on the PR, backed by evidence.",
    ],
    sources: [
      {
        label: "mabl cloud MCP tools",
        url: "https://help.mabl.com/hc/en-us/articles/47047431915284-mabl-cloud-MCP-tools",
      },
      {
        label: "mabl branches and version control",
        url: "https://help.mabl.com/hc/en-us/articles/17783159608468-Branches-and-version-control",
      },
    ],
  },
  {
    slug: "autify",
    name: "Autify",
    group: "qa",
    checks: "Tests built from requirements or code",
    summary:
      "Autify sells Genesis, Nexus and Aximo. Genesis builds QA artifacts from requirements or code, with review. Nexus runs test scenarios.",
    doesWell:
      "Autify turns requirements into reviewed QA artifacts. Nexus can run on your own machines and export Playwright code on some plans.",
    lead: "Autify builds QA artifacts with its own tools. FidesLayer has your own agent prove each PR.",
    wins: [
      {
        title: "No new authoring tool",
        text: "Your agent already knows your code and your ticket. It builds the plan, and FidesLayer saves it.",
      },
      {
        title: "Your own agent",
        text: "FidesLayer runs no LLM and no test agents. Your environments and test accounts stay with you.",
      },
      {
        title: "Built around the PR",
        text: "Each PR gets one report with evidence. The check blocks merge until it passes (planned).",
      },
    ],
    rows: [
      [
        "Starting point",
        "Requirements or code, turned into testing viewpoints and cases.",
        "The PR. Your agent builds the plan for the change.",
      ],
      [
        "Who runs the AI",
        "Autify Genesis AI Agent blocks, with tools and review steps.",
        US.agent,
      ],
      [
        "Hosting",
        "Nexus can run on customer-provided machines.",
        "Your agent tests your environment. Your test accounts stay with you.",
      ],
      [
        "Merge control",
        "A GitHub Actions guide gates on a run result.",
        US.gate,
      ],
    ],
    choose: [
      "You want your coding agent, not a second AI product, to test each PR.",
      "You want one saved plan and one report per change.",
      "You want test accounts and environments to stay with your team.",
    ],
    sources: [
      {
        label: "Autify Genesis",
        url: "https://autify.com/products/autify-genesis",
      },
      {
        label: "Autify Nexus",
        url: "https://autify.com/products/autify-nexus",
      },
    ],
  },
  {
    slug: "functionize",
    name: "Functionize",
    group: "qa",
    checks: "Tests it creates and runs",
    summary:
      "Functionize is an AI test platform with Studio, test orchestration, debugging and self-healing. It connects to Jenkins, GitLab, Jira and Slack.",
    doesWell:
      "Functionize bundles test assets, orchestration, debugging and maintenance, so a QA team buys them instead of assembling them.",
    lead: "Functionize gives a QA team a test platform. FidesLayer gives your own agent a place to keep plans and prove each PR.",
    wins: [
      {
        title: "Your agent does the work",
        text: "FidesLayer runs no LLM and no test agents. The agent you already trust builds the plan and runs the tests.",
      },
      {
        title: "Plans that build up",
        text: "Plans, flows and results are saved and reused across PRs.",
      },
      {
        title: "Proof on the PR",
        text: "Each report has evidence. A required check blocks merge until it passes (planned).",
      },
    ],
    rows: [
      [
        "Core job",
        "Reusable test assets, orchestration, debugging and maintenance.",
        "Holds plans, flows and results for web apps, and proves each PR.",
      ],
      ["Who runs the AI", "Functionize Studio and its self-healing.", US.agent],
      [
        "Evidence",
        "Screenshots, run history, comparison with earlier runs and optional video.",
        US.evidence,
      ],
      [
        "Integrations",
        "Jenkins, GitLab, Jira, Slack and webhooks.",
        "The FidesLayer MCP server and a GitHub check.",
      ],
    ],
    choose: [
      "You want your own agent to test every PR, with no separate test platform to run.",
      "You want the report on the PR, not in another dashboard.",
      "You want a person to review plans first, per environment (planned).",
    ],
    sources: [{ label: "functionize.com", url: "https://functionize.com/" }],
  },
];
