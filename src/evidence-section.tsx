import { useState } from "react";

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
