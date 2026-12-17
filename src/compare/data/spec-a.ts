import type { Competitor } from "../types";
import { US } from "../shared";

export const SPEC_A: Competitor[] = [
  {
    slug: "cucumber",
    name: "Cucumber",
    group: "spec",
    checks: "Scenarios your team automates",
    summary:
      "Cucumber runs business-readable specifications written in Gherkin. Your team writes the step definitions that make each scenario run.",
    doesWell:
      "Cucumber puts behavior in plain text that product and engineering can both read. The files sit in Git and go through normal review.",
    lead: "Cucumber keeps behavior in readable scenarios that your team automates. FidesLayer has your own agent test the running app.",
    wins: [
      {
        title: "No step code to write",
        text: "Your agent reads the plan and tests the web app in a browser. There is no glue code to build first.",
      },
      {
        title: "Evidence and a verdict",
        text: "Each report has evidence. The verdict goes on the PR, and a required check blocks merge (planned).",
      },
      {
        title: "Plans that build up",
        text: "Your agent builds the plan for each PR. FidesLayer saves plans and results for the next one.",
      },
    ],
    rows: [
      [
        "What you write",
        "Gherkin scenarios plus step definitions in code.",
        "A plan. Your agent builds it for each PR.",
      ],
      ["Who runs the tests", "Your test code, in your CI.", US.agent],
      [
        "Evidence",
        "Reports from formatters and attachments you set up.",
        US.evidence,
      ],
      ["Merge control", "You build it in CI.", US.gate],
    ],
    choose: [
      "You want behavior checked in a real browser without writing step definitions.",
      "You want evidence and a verdict on every PR.",
      "You want plans to grow with each PR instead of being written by hand first.",
    ],
    sources: [
      {
        label: "Gherkin reference",
        url: "https://cucumber.io/docs/gherkin/reference",
      },
      {
        label: "Cucumber step definitions",
        url: "https://cucumber.io/docs/cucumber/step-definitions/",
      },
    ],
  },
  {
    slug: "specmatic",
    name: "Specmatic",
    group: "spec",
    checks: "API and event contracts",
    summary:
      "Specmatic turns API specifications into executable contracts. Its Arazzo workflows join OpenAPI and AsyncAPI calls and run against your services.",
    doesWell:
      "Specmatic is strong for API and event-heavy systems. It runs happy and unhappy paths from your own contracts and writes HTML reports.",
    lead: "Specmatic tests your APIs against contracts. FidesLayer tests what a user does in your web app, with your own agent.",
    wins: [
      {
        title: "The user's view",
        text: "FidesLayer opens the web app in a browser and checks the journey a user takes.",
      },
      {
        title: "Your own agent",
        text: "Your agent builds the plan and runs it. FidesLayer runs no LLM and no test agents.",
      },
      {
        title: "A verdict on the PR",
        text: "Each report has evidence. A required check blocks merge until it passes (planned).",
      },
    ],
    rows: [
      [
        "What it checks",
        "API and event contracts, run against service URLs.",
        US.behavior,
      ],
      [
        "Where definitions live",
        "OpenAPI, AsyncAPI and Arazzo files in contract repositories.",
        US.plans,
      ],
      [
        "Who runs the tests",
        "The Specmatic CLI. Arazzo workflows are in the Enterprise edition.",
        US.agent,
      ],
      ["Merge control", "You set it up in CI.", US.gate],
    ],
    choose: [
      "Your risk is in the user journey in the web app, not only in the API.",
      "You want your agent to test the product the way a user would.",
      "You can use both: contracts for services, FidesLayer for behavior.",
    ],
    sources: [
      {
        label: "Specmatic Arazzo docs",
        url: "https://docs.specmatic.io/supported_protocols/arazzo",
      },
      {
        label: "Specmatic open source vs Enterprise",
        url: "https://docs.specmatic.io/references/open-source-vs-enterprise",
      },
    ],
  },
  {
    slug: "kiro",
    name: "Kiro",
    group: "spec",
    checks: "Specs, tasks and property tests",
    summary:
      "Kiro is a spec-driven development tool with an IDE and a CLI. It keeps feature and bugfix specs in version control and runs tasks in order.",
    doesWell:
      "Kiro writes requirements, design and tasks before code. It can derive property-based tests from requirements and keep specs in sync with the code.",
    lead: "Kiro helps you build from specs. FidesLayer proves, on every PR, that the web app works.",
    wins: [
      {
        title: "Keep your own agent",
        text: "FidesLayer works with Claude Code, Cursor and Codex. You do not change your editor.",
      },
      {
        title: "The running app",
        text: "Your agent tests the web app in a browser and submits a report with evidence.",
      },
      {
        title: "A gate on the PR",
        text: "A required check blocks merge until the report passes (planned).",
      },
    ],
    rows: [
      [
        "Starting point",
        "Specs for features and bugfixes, written before code.",
        "The PR. Your agent builds the plan for the change.",
      ],
      [
        "Who does the work",
        "Kiro's agent runs the spec tasks in its IDE or CLI.",
        US.agent,
      ],
      [
        "What it checks",
        "Tasks against the spec. Property tests are optional by default.",
        US.behavior,
      ],
      ["Merge control", "Your own review process.", US.gate],
    ],
    choose: [
      "You build with any agent and want the same proof step for all of them.",
      "You want a browser check of the running app on every PR.",
      "You want results and plans saved outside the editor.",
    ],
    sources: [
      { label: "Kiro specs docs", url: "https://kiro.dev/docs/specs/" },
      {
        label: "Kiro correctness docs",
        url: "https://kiro.dev/docs/specs/correctness/",
      },
    ],
  },
  {
    slug: "github-spec-kit",
    name: "GitHub Spec Kit",
    group: "spec",
    checks: "Specs, plans and tasks",
    summary:
      "GitHub Spec Kit is an open source toolkit for spec-driven development. It keeps a spec as the contract, derives plans and tasks, and runs through supported coding agents.",
    doesWell:
      "Spec Kit keeps specs as living artifacts in Git. Its converge step compares the code to the spec and adds the remaining tasks.",
    lead: "Spec Kit helps your agent build from a spec. FidesLayer proves, with your own agent, that the running app works.",
    wins: [
      {
        title: "Code versus behavior",
        text: "Converge compares code to the spec files. FidesLayer opens the running web app and tests it.",
      },
      {
        title: "Evidence on the PR",
        text: "Each report has evidence, and the verdict goes on the PR (planned).",
      },
      {
        title: "A merge gate",
        text: "A required check blocks merge until the report passes (planned).",
      },
    ],
    rows: [
      [
        "What it holds",
        "A spec as the contract, with plans and tasks.",
        "Plans, flows and results for web apps.",
      ],
      ["What it checks", "The code against the spec artifacts.", US.behavior],
      [
        "Who does the work",
        "Your coding agent, through Spec Kit commands.",
        US.agent,
      ],
      ["Merge control", "Branch and diff review in Git.", US.gate],
    ],
    choose: [
      "You already use Spec Kit and want proof that the built feature works in a browser.",
      "You want evidence, not only a spec match.",
      "You want one required check across all PRs.",
    ],
    sources: [
      { label: "github/spec-kit", url: "https://github.com/github/spec-kit" },
    ],
  },
];
