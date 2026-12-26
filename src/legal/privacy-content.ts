import { PRIVACY_CONTACT_URL } from "./legal-details";
import type { LegalPageContent } from "./legal-types";

export const PRIVACY_CONTENT: LegalPageContent = {
  title: "Privacy policy",
  sections: [
    {
      title: "Who is responsible",
      blocks: [
        `FidesLayer ("we", "us") runs FidesLayer. We decide why and how we process the personal data in this policy. In data protection terms, we are the controller.`,
        `You can reach us at ${PRIVACY_CONTACT_URL}.`,
        "Your team may put its own content into FidesLayer, such as Flows, Runs and evidence. For that content, your team decides what goes in, and we process it on your team's behalf.",
        "This policy covers fideslayer.com, the FidesLayer app, the FidesLayer GitHub App and the FidesLayer MCP server.",
      ],
    },
    {
      title: "Data we collect",
      blocks: [
        "We collect the following data.",
        [
          "Account data: your email address and your Auth0 user ID. Auth0 can also pass a name or profile picture if your profile has one.",
          "Workspace data: workspace names, who belongs to a workspace, their roles, and the access grants you set.",
          "Content you or your agent submit: Systems, Flows, environment prompts, Runs, reports, and the evidence an agent captures during a Run, such as screenshots. Runs also record how many tool calls and tokens they used.",
          "GitHub App data: the repository ID and name, the pull request number and the head commit SHA. We do not read your source code.",
          "Assistant data: your conversations with the FidesLayer assistant, including threads, messages and saved state.",
          "MCP data: the access token your MCP client sends, and which tool it calls. We do not store the tool arguments or results in analytics.",
          "Usage data: pages you view and actions you take in the app, page views on fideslayer.com, and recordings of app sessions with text and inputs masked.",
          "Technical data: request details, logs and traces that our services produce, such as repository names and pull request numbers.",
          "Sign-in emails: we send you a one-time code or link by email when you sign in.",
        ],
        "Please do not put personal data of other people into Flows, Runs or evidence unless you need to. Use test accounts where you can.",
      ],
    },
    {
      title: "Why we use data and our legal bases",
      blocks: [
        "We use personal data only for these purposes.",
        [
          "To run the service: sign you in, keep your workspace, run Flows, post the validation check on your pull requests, answer your assistant questions, and serve MCP clients. The legal basis is our contract with you (GDPR Article 6(1)(b)).",
          "To keep the service secure and working: logs, traces, abuse prevention and debugging. The legal basis is our legitimate interest (Article 6(1)(f)).",
          "To understand and improve the product: usage analytics for the app, page-view counts for fideslayer.com, and session recordings in the app. The legal basis is our legitimate interest (Article 6(1)(f)). You can opt out of app and website analytics with a browser signal, as described under Analytics and cookies, or by writing to us.",
          "To follow the law and answer legal requests. The legal basis is a legal obligation (Article 6(1)(c)).",
          "To answer your messages to us. The legal basis is our legitimate interest (Article 6(1)(f)) or your contract.",
        ],
        "We do not sell personal data. We do not use it for advertising.",
      ],
    },
    {
      title: "Sign-in via Auth0",
      blocks: [
        "You sign in with your email address. FidesLayer has no passwords. Auth0 sends a one-time code or a sign-in link to your email. A code is valid for five minutes.",
        "Auth0 handles your sign-in. Auth0 gives our services your user ID and your email address. Our email provider, Resend, delivers the sign-in email for Auth0.",
        "Your browser keeps your Auth0 session tokens in local storage, so you stay signed in.",
      ],
    },
    {
      title: "GitHub App data",
      blocks: [
        "You choose to install the FidesLayer GitHub App on a repository, and you can remove it in GitHub at any time.",
        "The App receives pull request events from GitHub: opened, updated, reopened and ready for review. It asks GitHub for read access to pull requests, so it can read the head commit of a pull request. It asks for write access to checks, so it can post the validation check.",
        "We store the repository ID and name, the pull request number and the head commit SHA with the Run that checked that commit. The check text on your pull request shows the result, and links to the Run. We do not read your source code through the App.",
      ],
    },
    {
      title: "AI agent run data",
      blocks: [
        "An AI agent that you connect, or the FidesLayer runner, executes Flows and submits results. We store the Runs, reports and evidence that come back. They stay in your workspace and only members with access can see them.",
        "The FidesLayer assistant uses a large language model. Your messages, and the tool results the assistant needs to answer, go to the model provider, OpenAI, to produce each answer. The assistant stores your threads and messages in our database, so you can come back to them. You can ask us to delete a thread.",
        "When you connect an MCP client, the gateway checks your access token and passes your requests to the right FidesLayer service. The gateway keeps no session of its own. In its sign-in flow, it holds an authorization request in memory for up to ten minutes while you approve it.",
      ],
    },
    {
      title: "Analytics and cookies",
      blocks: [
        "The FidesLayer app uses PostHog, hosted in the EU. It records page views, clicks and session recordings. The app masks all text and all input fields in recordings and in click data. It removes query strings and fragments from the URLs it sends. It links usage to your Auth0 user ID and your email address, so we can tell who is using the product.",
        "The app does not start tracking if your browser sends Do Not Track or Global Privacy Control. This is the way to opt out of app analytics without writing to us.",
        "When you call an MCP tool, the gateway sends one event to PostHog with your user ID, the tool name, whether the call worked, how long it took, and whether you can write. It does not send arguments or results. A server cannot see browser signals, so this event does not depend on Do Not Track or Global Privacy Control.",
        "The app stores these items in your browser: Auth0 session tokens, your theme and language, cached Flows, Runs, Systems and environment prompts, your last assistant thread, and a developer-mode switch. PostHog sets its own cookie and local storage entries. The MCP gateway can set one short-lived cookie, valid for ten minutes, while you approve a connection.",
        "The public website, fideslayer.com, counts one page view per visit with a script that sends data to PostHog, hosted in the EU. The script stores nothing in your browser and sets no cookie. Each page view sends the page address without query string or fragment, a new random ID for that view, and the IP address and browser type that any request carries. PostHog does not derive a location from the IP address for these events. The script does not run if your browser sends Do Not Track or Global Privacy Control. The legal basis is our legitimate interest (GDPR Article 6(1)(f)). We do not rely on consent for this.",
      ],
    },
    {
      title: "Who processes data for us",
      blocks: [
        "We use these providers to run FidesLayer.",
        [
          "Google Cloud: hosts the app and the services.",
          "Neon: managed PostgreSQL databases.",
          "Auth0: sign-in and access tokens.",
          "Resend: delivery of sign-in emails.",
          "GitHub: the platform for the GitHub App.",
          "OpenAI: the model behind the assistant.",
          "PostHog: product analytics and session recordings for the app, page-view counts for fideslayer.com, EU cloud.",
          "Grafana Cloud: traces and logs for operating the service.",
          "Cloudflare: DNS, and hosting of this website and the documentation site.",
        ],
        "These providers process data for us under their own terms.",
      ],
    },
    {
      title: "Where data goes",
      blocks: [
        "Our services run in Google Cloud in the us-east4 region (Virginia, USA). Our databases run on Neon in AWS us-east-1 (USA). Our email provider runs in us-east-1 (USA). PostHog data is stored in the EU. The other providers may process data in the USA and elsewhere.",
        "If you are in the European Economic Area, the United Kingdom or Switzerland, your data is therefore transferred to the USA. For these transfers we rely on a legal transfer mechanism, such as the EU-US Data Privacy Framework or standard contractual clauses.",
      ],
    },
    {
      title: "How long we keep data",
      blocks: [
        [
          "Sign-in codes: valid for five minutes.",
          "MCP authorization requests: held in memory for up to ten minutes.",
          "Assistant threads: until you ask us to delete them. Deleting a thread also removes its saved state.",
          "Runs and Systems: when you delete one in the app, we mark it deleted and stop showing it. We remove it completely if you ask us to.",
          "Account, workspace and content data: while your account or workspace exists. After that, we delete or anonymize it unless the law requires us to keep it.",
          "Analytics, logs and traces: as long as needed for the purposes above, then deleted.",
        ],
      ],
    },
    {
      title: "Your rights",
      blocks: [
        "You have the right to access your data, correct it, delete it, restrict its use, receive it in a portable format, and object to our use of it.",
        `To use a right, write to us at ${PRIVACY_CONTACT_URL}. We answer within one month. We may ask you to prove who you are.`,
        "You can also complain to your local data protection authority.",
      ],
    },
    {
      title: "Security",
      blocks: [
        "We protect data with HTTPS, access control by workspace and role, brute-force protection on sign-in, and a secret manager for credentials. No system is perfectly secure.",
        "If a breach affects your personal data, we tell you and the authorities as the law requires.",
      ],
    },
    {
      title: "Children",
      blocks: [
        "FidesLayer is a tool for software teams. It is not for children and not for anyone under 16. If you think a child gave us personal data, contact us and we delete it.",
      ],
    },
    {
      title: "Changes",
      blocks: [
        "We may change this policy. We will change the date at the top of this page. If a change is important, we will tell account holders in the app or by email before it takes effect.",
      ],
    },
    {
      title: "Contact",
      blocks: [
        `Questions about this policy or your data? Write to us at ${PRIVACY_CONTACT_URL}. This is a private GitHub channel that only FidesLayer maintainers can read.`,
      ],
    },
  ],
};
