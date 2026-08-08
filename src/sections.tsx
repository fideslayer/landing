import { useState } from "react";
import { AgentGraphAnimation } from "./agent-graph";
import { APP_URL } from "./app-url";
import { workflowLoopParts } from "./content";

export function ProofBand() {
  return (
    <section className="proof-band" aria-label="Product positioning">
      <div>
        <strong>Agents validate</strong>
        <span>Run real release-critical paths before production opens.</span>
      </div>
      <div>
        <strong>Blockers surface</strong>
        <span>
          Capture the uncertainty and failures a release owner needs to see.
        </span>
      </div>
      <div>
        <strong>Humans decide</strong>
        <span>
          Prepare sign-off instead of pretending automation owns the call.
        </span>
      </div>
    </section>
  );
}

export function ProductCrawlSection() {
  return (
    <section className="section product-crawl-section" id="product-crawl">
      <div className="section-heading crawl-heading">
        <p className="eyebrow">Product crawl</p>
        <h2>Agents discover the product graph probabilistically.</h2>
        <p>
          FidesLayer does not assume every path is known up front. The crawl
          starts from the product, randomly discovers critical flows and edge
          cases over time, and keeps expanding toward a thousand observed
          product states.
        </p>
      </div>
      <div className="crawl-section-visual">
        <AgentGraphAnimation />
      </div>
    </section>
  );
}

export function BlockingRegressionsSection() {
  const regressionSignals = [
    { label: "Login flow", status: "clear" },
    { label: "Checkout", status: "clear" },
    { label: "API contract", status: "clear" },
    { label: "Mobile layout", status: "clear" },
    { label: "Report generation", status: "clear" },
  ];

  return (
    <section className="section regression-section" id="regressions">
      <div className="section-heading regression-heading">
        <p className="eyebrow">Regression blocking</p>
        <h2>Catch the change that should not ship.</h2>
        <p>
          FidesLayer compares every release candidate against the trusted
          baseline, closes the gate when a flow regresses, then reopens
          production only after a replacement flow passes.
        </p>
      </div>
      <svg
        className="regression-svg"
        role="img"
        viewBox="0 0 920 600"
        aria-labelledby="regression-svg-title regression-svg-desc"
      >
        <title id="regression-svg-title">
          Regression gate blocks a failed flow and opens for the passing
          replacement
        </title>
        <desc id="regression-svg-desc">
          A permissions flow fails and reaches a closed production gate. The
          failed flow is replaced by a passing permissions flow, then the gate
          opens.
        </desc>
        <defs>
          <pattern
            id="regression-grid"
            width="44"
            height="44"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M44 0H0V44"
              fill="none"
              stroke="rgba(247,243,234,0.07)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect className="regression-svg-bg" width="920" height="600" />
        <rect width="920" height="600" fill="url(#regression-grid)" />
        <rect
          className="regression-inner-frame"
          x="34"
          y="34"
          width="852"
          height="532"
        />
        <g className="svg-baseline-card">
          <rect width="270" height="92" x="62" y="54" />
          <text x="82" y="88">
            Baseline loaded
          </text>
          <text className="svg-card-strong" x="82" y="122">
            Trusted behavior
          </text>
          <text className="svg-green" x="82" y="142">
            v0.1.5
          </text>
        </g>
        <g className="svg-release-lane">
          <rect x="62" y="192" width="788" height="214" />
          <text x="84" y="228">
            Release candidate
          </text>
          <line x1="94" x2="824" y1="306" y2="306" />
          <line className="svg-tripwire" x1="670" x2="670" y1="232" y2="384" />
          <rect
            className="svg-gate-post"
            x="812"
            y="244"
            width="28"
            height="126"
          />
          <rect
            className="svg-gate-arm"
            x="682"
            y="268"
            width="150"
            height="16"
            rx="8"
          />
          <text className="svg-gate-label is-closed" x="714" y="395">
            Gate closed
          </text>
          <text className="svg-gate-label is-open" x="714" y="395">
            Gate opened
          </text>
          {regressionSignals.map((signal, index) => (
            <g
              className={`svg-flow-card is-clear flow-card-${String(index + 1)}`}
              key={signal.label}
            >
              <rect width="170" height="58" rx="0" />
              <circle cx="28" cy="29" r="14" />
              <text className="svg-flow-icon" x="28" y="34">
                ✓
              </text>
              <text className="svg-flow-label" x="52" y="34">
                {signal.label}
              </text>
            </g>
          ))}
          <g className="svg-flow-card is-blocked failed-flow-svg">
            <rect width="188" height="58" rx="0" />
            <circle cx="28" cy="29" r="14" />
            <text className="svg-flow-icon" x="28" y="34">
              ×
            </text>
            <text className="svg-flow-label" x="52" y="34">
              Permissions failed
            </text>
          </g>
          <g className="svg-flow-card is-fixed fixed-flow-svg">
            <rect width="188" height="58" rx="0" />
            <circle cx="28" cy="29" r="14" />
            <text className="svg-flow-icon" x="28" y="34">
              ✓
            </text>
            <text className="svg-flow-label" x="52" y="34">
              Permissions fixed
            </text>
          </g>
        </g>
        <g className="svg-review-stack">
          <rect width="290" height="132" x="62" y="438" />
          <text x="92" y="474">
            Baseline compared
          </text>
          <text x="92" y="510">
            Regression blocked
          </text>
          <text x="92" y="546">
            Replacement flow passed
          </text>
          <circle cx="78" cy="470" r="4" />
          <circle cx="78" cy="506" r="4" />
          <circle cx="78" cy="542" r="4" />
        </g>
        <g className="svg-blocker-panel">
          <rect width="360" height="142" x="490" y="428" />
          <text className="svg-blocked-copy" x="514" y="462">
            Regression blocked
          </text>
          <text className="svg-fixed-copy" x="514" y="462">
            Replacement passed
          </text>
          <text className="svg-panel-title" x="514" y="502">
            Permissions flow
          </text>
          <text x="514" y="534">
            Failed owner-only behavior is replaced
          </text>
          <text x="514" y="556">
            with a passing check, then the gate opens.
          </text>
        </g>
      </svg>
    </section>
  );
}

export function WorkflowSection() {
  return (
    <section className="section workflow-section" id="workflow">
      <div className="section-heading workflow-heading">
        <p className="eyebrow">TrustOps workflow</p>
        <h2>An infinite release learning loop.</h2>
        <p>
          TrustOps does not end at sign-off. Every validated release becomes the
          baseline for the next set of critical flows.
        </p>
      </div>
      <div
        className="infinity-workflow"
        aria-label="TrustOps infinity workflow"
      >
        <svg
          className="infinity-symbol"
          viewBox="0 0 720 360"
          role="img"
          aria-labelledby="trust-ops-loop-title trust-ops-loop-desc"
        >
          <title id="trust-ops-loop-title">TrustOps infinity workflow</title>
          <desc id="trust-ops-loop-desc">
            Critical flows move through evidence gathering, edge case analysis,
            change report, human approval, setting a baseline, release,
            progress, and back to critical flows.
          </desc>
          <defs>
            <linearGradient
              id="trust-ops-route-gradient"
              x1="120"
              x2="600"
              y1="180"
              y2="180"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" stopColor="#f59e0b" stopOpacity="0.18" />
              <stop offset="0.5" stopColor="#f59e0b" stopOpacity="0.9" />
              <stop offset="1" stopColor="#f59e0b" stopOpacity="0.18" />
            </linearGradient>
          </defs>
          <path
            className="infinity-track-shadow"
            d="M132 180 C132 92 258 92 360 180 C462 268 588 268 588 180 C588 92 462 92 360 180 C258 268 132 268 132 180"
          />
          <path
            className="infinity-track"
            d="M132 180 C132 92 258 92 360 180 C462 268 588 268 588 180 C588 92 462 92 360 180 C258 268 132 268 132 180"
          />
          <path
            className="infinity-progress"
            d="M132 180 C132 92 258 92 360 180 C462 268 588 268 588 180 C588 92 462 92 360 180 C258 268 132 268 132 180"
          />
          <circle className="infinity-center" cx="360" cy="180" r="7" />
          <g className="infinity-core-card">
            <rect x="243" y="136" width="234" height="88" rx="0" />
            <path d="M260 154H460" />
            <path d="M260 206H460" />
            <text className="infinity-core" x="360" y="174">
              TrustOps
            </text>
            <text className="infinity-core sub" x="360" y="199">
              continuous release confidence
            </text>
          </g>
        </svg>
        <div className="loop-labels">
          {workflowLoopParts.map((part, index) => (
            <article
              className={`loop-node loop-node-${String(index + 1)}`}
              key={part.label}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{part.label}</h3>
                <p>{part.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const evidenceDetailByItem: Record<string, string> = {
  "Agent notes": "agent note",
  Screenshots: "screen capture",
  Logs: "runtime log",
  Traces: "trace span",
  Blockers: "release risk",
  "Sign-off summary": "review packet",
};

function evidenceDetailFor(item: string): string {
  return evidenceDetailByItem[item] ?? "review packet";
}

export function EvidenceSection() {
  const [scannerPaused, setScannerPaused] = useState(false);
  const scannerOrder = [
    "Agent notes",
    "Screenshots",
    "Blockers",
    "Logs",
    "Traces",
    "Sign-off summary",
  ];
  const evidenceRecords = scannerOrder.map((item) => ({
    item,
    verdict: item === "Blockers" ? "disapprove" : "approve",
    detail: evidenceDetailFor(item),
  }));
  const scannerRows = [...evidenceRecords, ...evidenceRecords];

  return (
    <section className="section evidence-section" id="evidence">
      <div className="evidence-copy">
        <p className="eyebrow">Release evidence</p>
        <h2>Every open gate leaves a decision trail.</h2>
        <p>
          FidesLayer turns agent validation into the release context humans
          need: what passed, what blocked, what remains uncertain, and why the
          sign-off is ready.
        </p>
        <button
          aria-pressed={scannerPaused}
          className="scanner-control"
          type="button"
          onClick={() => {
            setScannerPaused((current) => !current);
          }}
        >
          {scannerPaused ? "Resume scanner" : "Pause scanner"}
        </button>
      </div>
      <svg
        className={`evidence-scanner-svg${scannerPaused ? " is-paused" : ""}`}
        role="img"
        viewBox="0 0 760 430"
        aria-labelledby="evidence-scanner-title evidence-scanner-desc"
      >
        <title id="evidence-scanner-title">
          Evidence artifacts scanned for release sign-off
        </title>
        <desc id="evidence-scanner-desc">
          Evidence artifacts scroll vertically while a magnifying glass scans
          them, marking approvals and blockers before updating the sign-off
          packet.
        </desc>
        <defs>
          <pattern
            id="evidence-grid"
            width="38"
            height="38"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M38 0H0V38"
              fill="none"
              stroke="rgba(247,243,234,0.05)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect className="evidence-svg-bg" width="760" height="430" />
        <rect width="760" height="430" fill="url(#evidence-grid)" />
        <g className="svg-scanner-rail">
          {scannerRows.map((record, index) => {
            const y = 36 + index * 74;
            return (
              <g
                className={`svg-scanner-item is-${record.verdict}`}
                key={`${record.item}-${String(index)}`}
                transform={`translate(40 ${String(y)})`}
              >
                <rect width="680" height="56" />
                <text className="svg-scanner-kind" x="22" y="21">
                  {record.detail}
                </text>
                <text className="svg-scanner-title" x="22" y="43">
                  {record.item}
                </text>
                <circle cx="560" cy="28" r="15" />
                <text className="svg-scanner-mark" x="560" y="33">
                  {record.verdict === "approve" ? "✓" : "×"}
                </text>
                <text className="svg-scanner-verdict" x="590" y="34">
                  {record.verdict === "approve" ? "Approved" : "Disapproved"}
                </text>
              </g>
            );
          })}
        </g>
        <g className="svg-scanner-lens">
          <circle cx="438" cy="238" r="54" />
          <line x1="480" x2="552" y1="280" y2="352" />
        </g>
        <g className="svg-scanner-signoff">
          <rect width="250" height="38" x="472" y="360" />
          <text x="494" y="384">
            Sign-off packet updating
          </text>
        </g>
      </svg>
    </section>
  );
}

export function CtaSection() {
  return (
    <section className="cta" id="early-access">
      <p className="eyebrow">Early access</p>
      <h2>Bring one release gate you do not trust yet.</h2>
      <p>
        FidesLayer is being shaped around teams that already know which manual
        release checks slow them down. Share the flow you want agents to
        validate first.
      </p>
      <div
        className="contact-actions"
        aria-label="FidesLayer application access"
      >
        <a className="button primary" href={APP_URL}>
          Login / Register
        </a>
      </div>
    </section>
  );
}
