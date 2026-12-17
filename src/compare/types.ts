export type GroupId = "review" | "qa" | "managed" | "spec";

export type Win = { title: string; text: string };
export type Source = { label: string; url: string };

export type Competitor = {
  slug: string;
  name: string;
  group: GroupId;
  /** One short phrase: what the product checks. */
  checks: string;
  /** What the product is, in one or two plain sentences. */
  summary: string;
  /** One honest line on what the competitor does well. */
  doesWell: string;
  /** The line under the page title. */
  lead: string;
  wins: Win[];
  /** [row label, competitor cell, FidesLayer cell] */
  rows: [string, string, string][];
  choose: string[];
  sources: Source[];
};

export const GROUPS: { id: GroupId; name: string; blurb: string }[] = [
  {
    id: "review",
    name: "Code review and bug fixing",
    blurb: "They read the diff. FidesLayer opens the running app.",
  },
  {
    id: "qa",
    name: "AI test platforms",
    blurb: "They run their own test stack. FidesLayer uses your agent.",
  },
  {
    id: "managed",
    name: "Managed QA and do-it-yourself",
    blurb: "A service or a toolkit. FidesLayer is the layer around your agent.",
  },
  {
    id: "spec",
    name: "Spec-driven and contract tools",
    blurb: "They start from a spec. FidesLayer proves the web app works.",
  },
];
