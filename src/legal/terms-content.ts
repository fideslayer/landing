import {
  CONTACT_EMAIL,
  COURTS,
  GOVERNING_LAW,
  LEGAL_ENTITY,
  LIABILITY_CAP,
} from "./legal-details";
import type { LegalPageContent } from "./legal-types";

export const TERMS_CONTENT: LegalPageContent = {
  title: "Terms of service",
  sections: [
    {
      title: "Acceptance",
      blocks: [
        `These terms are an agreement between you and ${LEGAL_ENTITY} ("FidesLayer", "we", "us"). They apply when you use fideslayer.com, the FidesLayer app, the FidesLayer GitHub App or the FidesLayer MCP server. Together we call these "the service".`,
        "If you use the service for a company or team, you confirm that you can accept these terms for it. If you do not accept the terms, do not use the service.",
        "Our privacy policy explains how we handle personal data. It is part of these terms.",
      ],
    },
    {
      title: "The service",
      blocks: [
        "FidesLayer is a quality control service for software. You describe product flows. An AI agent runs them and submits evidence. FidesLayer records a verdict for each pull request, and the FidesLayer GitHub App can post it as a check.",
        "The service is in beta. Features can change, break or go away.",
      ],
    },
    {
      title: "Accounts and sign-in",
      blocks: [
        "You sign in with your email address, through Auth0. You must give a real email address that you control.",
        "You are responsible for what happens under your account. Keep your sign-in emails and your MCP access tokens secret. Tell us at once if someone else uses them.",
        "You may use the service only if you are old enough to enter a binding contract, and at least 16.",
      ],
    },
    {
      title: "Acceptable use",
      blocks: [
        "You agree not to do any of the following.",
        [
          "Break the law, or use the service to harm other people.",
          "Run an agent against a system, account or website that you do not own and are not allowed to test.",
          "Put secrets, personal data or other content into the service when you have no right to do so.",
          "Try to get into another workspace, or into our systems, without permission.",
          "Overload, scan or attack the service, or get around its limits and access controls.",
          "Copy or reverse engineer the service, unless the law allows it.",
        ],
      ],
    },
    {
      title: "Your content",
      blocks: [
        "Your content is what you or your agent put into the service. This includes Systems, Flows, prompts, Runs, reports and evidence. You keep all rights in your content.",
        "You give us a worldwide, non-exclusive license to host, store, copy, process and display your content. We use this license only to run and secure the service for you, and to improve it. It includes the right to pass your content to the providers named in the privacy policy, such as the model provider behind the assistant.",
        "You are responsible for your content. You confirm that you have the rights and permissions to submit it.",
      ],
    },
    {
      title: "AI agent runs",
      blocks: [
        "AI agents run your Flows. AI output can be wrong, incomplete or not repeatable. A GO or NO-GO verdict is evidence for your decision. It is not a guarantee that your software is correct or safe.",
        "You decide whether to merge or release. We are not responsible for what an agent does in your systems, or for the decisions you make from a verdict.",
        "Agents that you connect act with the access you gave them. Give them only the access that they need.",
      ],
    },
    {
      title: "GitHub and other services",
      blocks: [
        "You choose whether to install the FidesLayer GitHub App. You must be allowed to install it on the repositories you pick. You can remove it in GitHub at any time.",
        "The service works with third-party services, such as GitHub, Auth0 and the model provider. Their own terms apply when you use them. We do not control them and are not responsible for them.",
      ],
    },
    {
      title: "Beta and availability",
      blocks: [
        "We try to keep the service running, but we give no promise of uptime, speed or support. We can change, limit or stop any part of the service, for example for maintenance or to end the beta. We will try to give notice when a change affects you in a big way.",
      ],
    },
    {
      title: "Fees",
      blocks: [
        "The beta has no fees. If we add paid plans, we will tell you first. A new fee applies only if you accept it.",
      ],
    },
    {
      title: "Intellectual property",
      blocks: [
        "We and our licensors own the service. This includes the software, the design and the FidesLayer name and logos. These terms give you a limited, non-exclusive right to use the service, only for as long as you may use it. They give you no other right.",
        "If you send us feedback, we may use it without limit and without paying you.",
      ],
    },
    {
      title: "Disclaimers",
      blocks: [
        'The service is provided "as is" and "as available". To the extent the law allows, we give no warranty of any kind. This includes warranties of quality, fitness for a particular purpose, accuracy and non-infringement. We do not promise that the service is free of errors or interruptions, or that it finds every defect.',
      ],
    },
    {
      title: "Limitation of liability",
      blocks: [
        "To the extent the law allows, we are not liable for indirect, incidental, special or consequential loss, or for lost profit, lost data or lost business.",
        `To the extent the law allows, our total liability for all claims about the service is limited to ${LIABILITY_CAP}.`,
        "Nothing in these terms limits liability that the law does not allow us to limit.",
      ],
    },
    {
      title: "Termination",
      blocks: [
        "You can stop using the service at any time. You can ask us to delete your account and your content.",
        "We can suspend or end your access if you break these terms, if your use puts the service or other people at risk, or if we end the service or the beta. When access ends, your right to use the service ends.",
        "Sections that by their nature should continue will continue after termination. These include intellectual property, disclaimers, limitation of liability and governing law.",
      ],
    },
    {
      title: "Governing law",
      blocks: [
        `These terms are governed by the law of ${GOVERNING_LAW}. Disputes go to ${COURTS}. If you are a consumer, you also keep the rights that mandatory law in your country gives you.`,
      ],
    },
    {
      title: "Changes",
      blocks: [
        "We may change these terms. We will change the date at the top of this page. If a change is important, we will tell account holders in the app or by email before it takes effect. If you keep using the service after the change, you accept the new terms.",
      ],
    },
    {
      title: "Contact",
      blocks: [`Questions about these terms? Write to ${CONTACT_EMAIL}.`],
    },
  ],
};
