import type { Competitor } from "../types";
import { US } from "../shared";

export const MANAGED: Competitor[] = [
  {
    slug: "qa-wolf",
    name: "QA Wolf",
    group: "managed",
    checks: "Tests its team writes and runs",
    summary:
      "QA Wolf offers a platform and a managed service. Tests are Playwright or Appium code that you own. In the managed offer, QA Wolf creates, runs, investigates and maintains them.",
    doesWell:
      "QA Wolf can do the whole job for you. Its managed offer investigates failures and sends human-verified bug reports. The code is standard Playwright.",
    lead: "QA Wolf can run QA for you. FidesLayer lets your own agent do it on every PR, with plans that stay with your team.",
    wins: [
      {
        title: "No outside team in the loop",
        text: "Your own agent builds the plan and tests the PR. Your team keeps the plans and results.",
      },
      {
        title: "Tested on every PR",
        text: "FidesLayer is built around the PR. Each PR gets a report with evidence.",
      },
      {
        title: "No test code to own",
        text: "Your agent works from saved plans and flows, not from a suite of scripts.",
      },
    ],
    rows: [
      [
        "Who does the work",
        "In the managed offer, QA Wolf's team creates, runs and maintains the tests.",
        US.agent,
      ],
      [
        "What you get",
        "Playwright or Appium code that you own, run in parallel on managed infrastructure.",
        "Saved plans, flows, reports and evidence for web apps.",
      ],
      ["CI link", "A deployment webhook and a greenlight API.", US.gate],
      ["Plans and results", "Coverage outline and test code.", US.plans],
    ],
    choose: [
      "You want to keep the work with your own team and your own agent.",
      "You want a check on every PR, not a coverage service.",
      "You want plans and results to build up where you can read them.",
    ],
    sources: [
      {
        label: "QA Wolf docs",
        url: "https://docs.qawolf.com/qawolf/Welcome-to-QA-Wolf.md",
      },
      { label: "QA Wolf pricing", url: "https://qawolf.com/pricing" },
    ],
  },
  {
    slug: "playwright",
    name: "Playwright (DIY)",
    group: "managed",
    checks: "Tests your team writes",
    summary:
      "Playwright is an open source test runner (Apache-2.0). It has Test Agents (planner, generator and healer), an MCP server, and a Trace Viewer. Your team wires them into CI.",
    doesWell:
      "Playwright is free, open source and well built. Its Trace Viewer, multi-user browser contexts and Test Agents are real strengths.",
    lead: "Playwright gives you a runner. FidesLayer gives your agent the plans, results, evidence and merge gate around it.",
    wins: [
      {
        title: "No layer to build",
        text: "With Playwright you wire up plan storage, approvals, evidence and the merge gate. FidesLayer holds that layer for you.",
      },
      {
        title: "Plans that build up",
        text: "Plans, flows and results are saved in one place and reused across PRs.",
      },
      {
        title: "One verdict on the PR",
        text: "A required check blocks merge until the report passes, and the verdict is posted on the PR (both planned).",
      },
    ],
    rows: [
      [
        "What it is",
        "A runner, Test Agents and an MCP server.",
        "A layer that holds plans, flows and results for web apps.",
      ],
      [
        "Where plans live",
        "Markdown plans and test code in your repo.",
        US.plans,
      ],
      [
        "Evidence",
        "Trace Viewer. You choose capture, upload and retention.",
        US.evidence,
      ],
      ["Merge control", "You build it in CI.", US.gate],
    ],
    choose: [
      "You do not want to build and keep a plan, evidence and approval layer.",
      "You want your agent to test the running app without a suite of scripts to own.",
      "You want one report and one verdict per PR.",
    ],
    sources: [
      {
        label: "Playwright Test Agents",
        url: "https://playwright.dev/docs/test-agents",
      },
      {
        label: "Playwright Trace Viewer",
        url: "https://playwright.dev/docs/trace-viewer",
      },
    ],
  },
];
