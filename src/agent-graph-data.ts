export type ProductGraphNode = {
  id: string;
  label: string;
  kind: "root" | "flow" | "surface" | "edge";
  discoveryChance: number;
  parentId?: string;
  fx: number;
  fy: number;
  fz: number;
  val: number;
};

type ProductGraphLink = {
  source: string;
  target: string;
  kind: "primary" | "secondary" | "edge";
};

type ProductGraphData = {
  nodes: ProductGraphNode[];
  links: ProductGraphLink[];
};

const TOTAL_PRODUCT_STATES = 1000;
const flowNames = [
  "Auth",
  "Checkout",
  "Settings",
  "Reports",
  "Billing",
  "Invite",
  "Onboarding",
  "Search",
  "Export",
  "Admin",
];
const surfaceNames = [
  "Signup",
  "SSO",
  "Payment",
  "Roles",
  "Audit",
  "Webhook",
  "Upload",
  "Filter",
  "Dashboard",
  "Notification",
];
const edgeNames = [
  "Timeout",
  "Empty cart",
  "Role drift",
  "Retry",
  "Quota",
  "Expired token",
  "No data",
  "Rollback",
  "Partial sync",
  "Rate limit",
];

function random(seed: number) {
  let value = seed;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 2 ** 32;
  };
}

function nodeKind(
  index: number,
  depth: number,
  roll: number,
): ProductGraphNode["kind"] {
  if (index === 0) return "root";
  if (depth <= 1) return "flow";
  if (roll > 0.72) return "edge";
  return "surface";
}

function labelFor(kind: ProductGraphNode["kind"], index: number, roll: number) {
  if (kind === "root") return "Product";
  const names =
    kind === "flow" ? flowNames : kind === "surface" ? surfaceNames : edgeNames;
  return `${names[Math.floor(roll * names.length) % names.length]} ${String(index).padStart(3, "0")}`;
}

function linkKind(
  kind: ProductGraphNode["kind"],
  parentId: string,
): ProductGraphLink["kind"] {
  if (parentId === "product") return "primary";
  if (kind === "edge") return "edge";
  return "secondary";
}

function buildProductGraph(): ProductGraphData {
  const next = random(42_019);
  const nodes: ProductGraphNode[] = [
    {
      id: "product",
      label: "Product",
      kind: "root",
      discoveryChance: 1,
      fx: 0,
      fy: 0,
      fz: 0,
      val: 10,
    },
  ];
  const links: ProductGraphLink[] = [];
  const depthById = new Map<string, number>([["product", 0]]);

  for (let index = 1; index < TOTAL_PRODUCT_STATES; index += 1) {
    const parentIndex =
      index < 16 ? 0 : Math.floor(next() * Math.max(1, index * 0.62));
    const parent = nodes[parentIndex] ?? nodes[0];
    const depth = (depthById.get(parent.id) ?? 0) + 1;
    const angle = next() * Math.PI * 2;
    const radius = 58 + depth * 34 + next() * 26;
    const jitter = (next() - 0.5) * 34;
    const kind = nodeKind(index, depth, next());
    const id = `state-${String(index).padStart(4, "0")}`;
    const laneLift = kind === "edge" ? -22 : kind === "surface" ? -8 : 18;
    const chanceBase =
      kind === "edge" ? 0.012 : kind === "surface" ? 0.018 : 0.034;
    const discoveryChance =
      chanceBase + next() * (kind === "flow" ? 0.05 : 0.024);

    nodes.push({
      id,
      label: labelFor(kind, index, next()),
      kind,
      discoveryChance,
      parentId: parent.id,
      fx: Math.cos(angle) * radius + jitter,
      fy: Math.sin(angle) * radius + jitter * 0.32,
      fz: laneLift + depth * 4 + (next() - 0.5) * 30,
      val: kind === "flow" ? 6 : kind === "surface" ? 4 : 3,
    });
    links.push({
      source: parent.id,
      target: id,
      kind: linkKind(kind, parent.id),
    });
    depthById.set(id, depth);
  }

  return { nodes, links };
}

export const productGraphData = buildProductGraph();
export const productGraphCrawlTarget = TOTAL_PRODUCT_STATES;
