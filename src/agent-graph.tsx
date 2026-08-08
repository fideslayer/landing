import { useEffect, useMemo, useState } from "react";
import {
  productGraphCrawlTarget,
  productGraphData,
  type ProductGraphNode,
} from "./agent-graph-data";

const MAX_RENDERED_NODES = 360;
const VIEW_BOX_WIDTH = 1000;
const VIEW_BOX_HEIGHT = 620;

function projectNode(node: ProductGraphNode): { x: number; y: number } {
  return {
    x: 500 + (node.fx - node.fy) * 0.78,
    y: 300 + (node.fx + node.fy) * 0.3 - node.fz * 1.25,
  };
}

function useDiscoveredCount(): number {
  const [count, setCount] = useState(42);

  useEffect(() => {
    if (globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(productGraphCrawlTarget);
      return undefined;
    }

    const timer = globalThis.setInterval(() => {
      setCount((current) => {
        if (current >= productGraphCrawlTarget) return 42;
        const increment = 9 + Math.floor(Math.random() * 18);
        return Math.min(productGraphCrawlTarget, current + increment);
      });
    }, 520);

    return () => {
      globalThis.clearInterval(timer);
    };
  }, []);

  return count;
}

export function AgentGraphAnimation() {
  const discoveredCount = useDiscoveredCount();
  const renderedCount = Math.min(discoveredCount, MAX_RENDERED_NODES);
  const visibleNodes = useMemo(
    () => productGraphData.nodes.slice(0, renderedCount),
    [renderedCount],
  );
  const visibleIds = useMemo(
    () => new Set(visibleNodes.map((node) => node.id)),
    [visibleNodes],
  );
  const positions = useMemo(
    () => new Map(visibleNodes.map((node) => [node.id, projectNode(node)])),
    [visibleNodes],
  );
  const visibleLinks = useMemo(
    () =>
      productGraphData.links.filter(
        (link) => visibleIds.has(link.source) && visibleIds.has(link.target),
      ),
    [visibleIds],
  );
  const labeledNodes = visibleNodes.filter(
    (node, index) =>
      node.kind === "root" || (node.kind === "flow" && index < 90),
  );

  return (
    <div
      className="agent-graph-shell"
      aria-label="Agents crawl product flows to map edge cases"
    >
      <div className="graph-header">
        <span>agent crawl map</span>
        <strong>Product understanding expands outward</strong>
      </div>
      <svg
        aria-hidden="true"
        className="graph-svg-stage"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        viewBox={`0 0 ${String(VIEW_BOX_WIDTH)} ${String(VIEW_BOX_HEIGHT)}`}
      >
        <defs>
          <pattern
            id="crawl-grid"
            width="64"
            height="64"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M64 0H0V64"
              fill="none"
              stroke="rgba(8,9,11,0.08)"
              strokeWidth="1"
            />
          </pattern>
          <radialGradient id="crawl-glow" cx="50%" cy="45%" r="62%">
            <stop offset="0" stopColor="rgba(245,158,11,0.2)" />
            <stop offset="1" stopColor="rgba(245,158,11,0)" />
          </radialGradient>
        </defs>
        <rect width="1000" height="620" fill="url(#crawl-grid)" />
        <rect width="1000" height="620" fill="url(#crawl-glow)" />
        <g className="graph-link-layer">
          {visibleLinks.map((link, index) => {
            const source = positions.get(link.source);
            const target = positions.get(link.target);
            if (source === undefined || target === undefined) return null;
            return (
              <line
                className={`svg-graph-link is-${link.kind}`}
                key={`${link.source}-${link.target}`}
                style={{ animationDelay: `${String((index % 18) * 70)}ms` }}
                x1={source.x}
                x2={target.x}
                y1={source.y}
                y2={target.y}
              />
            );
          })}
        </g>
        <g className="graph-node-layer">
          {visibleNodes.map((node, index) => {
            const position = positions.get(node.id);
            if (position === undefined) return null;
            return (
              <g
                className={`svg-graph-node is-${node.kind}${index >= renderedCount - 16 ? " is-active" : ""}`}
                key={node.id}
                style={{ animationDelay: `${String((index % 24) * 45)}ms` }}
                transform={`translate(${String(position.x)} ${String(position.y)})`}
              >
                <polygon points="0,-9 15,0 0,9 -15,0" />
                <circle
                  r={node.kind === "root" ? 8 : node.kind === "flow" ? 5 : 3}
                />
              </g>
            );
          })}
        </g>
        <g className="graph-label-layer">
          {labeledNodes.slice(0, 14).map((node) => {
            const position = positions.get(node.id);
            if (position === undefined) return null;
            return (
              <text
                key={`label-${node.id}`}
                x={position.x + 14}
                y={position.y - 10}
              >
                {node.label}
              </text>
            );
          })}
        </g>
      </svg>
      <div className="graph-crawl-readout">
        Crawling product map {String(discoveredCount).padStart(4, "0")}/1000 ·
        SVG probabilistic discovery
      </div>
      <div className="graph-footer">
        <span>critical paths</span>
        <span>hidden states</span>
        <span>edge cases</span>
      </div>
    </div>
  );
}
