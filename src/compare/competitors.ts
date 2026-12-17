import { MANAGED } from "./data/managed";
import { QA } from "./data/qa";
import { REVIEW } from "./data/review";
import { SPEC_A } from "./data/spec-a";
import { SPEC_B } from "./data/spec-b";
import type { Competitor } from "./types";

export const COMPETITORS: Competitor[] = [
  ...REVIEW,
  ...QA,
  ...MANAGED,
  ...SPEC_A,
  ...SPEC_B,
];

export function findCompetitor(slug: string): Competitor | undefined {
  return COMPETITORS.find((competitor) => competitor.slug === slug);
}
