import type { LegalPageContent } from "./legal-types";

const VULNERABILITY_REPORT_URL =
  "https://github.com/fideslayer/landing/security/advisories/new";

export const SECURITY_CONTENT: LegalPageContent = {
  title: "Security",
  sections: [
    {
      title: "Who can see your evidence",
      blocks: [
        "Runs, reports and evidence stay in your workspace. Only members with access can see them.",
        "Your team sets roles and access grants.",
      ],
    },
    {
      title: "Where data goes",
      blocks: [
        "Our services run in Google Cloud, in the us-east4 region (Virginia, USA).",
        "Our databases run on Neon, in AWS us-east-1 (USA). PostHog analytics data is stored in the EU.",
        "Read the full list of providers in our Privacy policy.",
      ],
    },
    {
      title: "What the GitHub App and your agent can access",
      blocks: [
        "The GitHub App asks for read access to pull requests and write access to checks. It does not read your source code.",
        "The App stores the repository ID and name, the pull request number and the head commit SHA.",
        [
          "The MCP gateway checks your access token.",
          "The MCP gateway keeps no session of its own.",
          "Your agent submits Flow results and evidence to your workspace.",
        ],
      ],
    },
    {
      title: "How we protect data",
      blocks: [
        "We use HTTPS, access control by workspace and role, brute-force protection on sign-in, and a secret manager for credentials.",
        "No system is perfectly secure.",
      ],
    },
    {
      title: "Report a vulnerability",
      blocks: [
        `Use GitHub private vulnerability reporting: ${VULNERABILITY_REPORT_URL}`,
        "Do not open a public issue for a vulnerability. We read reports in English.",
      ],
    },
  ],
};
