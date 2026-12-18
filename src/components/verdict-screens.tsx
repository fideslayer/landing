import { useLayoutEffect, useRef, type ReactNode } from "react";
import { Icon } from "./icon";
import { SectionHead } from "./section-head";
import arrowLeftIcon from "../icons/arrow-left.svg";
import arrowRightIcon from "../icons/arrow-right.svg";
import copyIcon from "../icons/copy.svg";
import logoIcon from "../icons/logo-small.svg";
import playIcon from "../icons/play.svg";
import circleCheckIcon from "../icons/circle-check.svg";
import circleNotchIcon from "../icons/circle-notch.svg";
import hourglassIcon from "../icons/hourglass-half.svg";
import liveDotIcon from "../icons/live-dot.svg";

// Decorative app screens. They are drawn at 1440x900 and scaled down by CSS,
// so they hold no interactive controls and are hidden from assistive tech.

type ProofFigureProps = {
  caption: string;
  children: ReactNode;
};

export function ProofFigure({ caption, children }: ProofFigureProps) {
  const frameRef = useRef<HTMLDivElement>(null);

  // Scale the 1440px screen to the frame width, so it fills the frame at any size.
  useLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame) {
      return;
    }
    const updateScale = () => {
      const scale = frame.getBoundingClientRect().width / 1440;
      frame.style.setProperty("--proof-scale", String(scale));
    };
    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(frame);
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <figure className="proof">
      <div className="proof-frame" ref={frameRef}>
        <div className="proof-screen" aria-hidden="true">
          {children}
        </div>
      </div>
      <figcaption className="caption">{caption}</figcaption>
    </figure>
  );
}

// Sample text from the approved Figma frame (86:1402). Static, not the live prompt.
function PromptPopover() {
  return (
    <div className="screen-popover">
      <p className="label muted">Goal</p>
      <p className="popover-body">
        Your AI agent runs the matching FidesLayer flows on PR #718 @ a1b2c3d
        and submits the result, so this check can turn green.
      </p>
      <span className="popover-rule" />
      <p className="label muted">Prompt</p>
      <p className="mono">
        {`Agent: pick the matching flows with list_flows and get_flow on the FidesLayer MCP server, create a run with create_run_for_flow (flow_id plus github {repository_id, repository, pr_number, head_sha}), run it, and submit it with submit_run_result. The check updates by itself.`}
      </p>
      <p className="caption ink">
        repository fideslayer/web · pr_number 718 · head_sha a1b2c3d
      </p>
      <p className="caption">Click to copy</p>
    </div>
  );
}

function ScreenMasthead({
  center,
  promptPreview = false,
}: {
  center: string;
  promptPreview?: boolean;
}) {
  return (
    <div className="screen-masthead">
      <span className="screen-brand">
        <Icon src={logoIcon} width={24} height={24} />
        <span className="label">FidesLayer</span>
      </span>
      <span className="label muted">{center}</span>
      <span className="screen-brand screen-copy">
        <Icon src={copyIcon} width={16} height={16} />
        <span className="label">Copy agent prompt</span>
        {promptPreview ? <PromptPopover /> : null}
      </span>
    </div>
  );
}

function ScreenButton({
  tone,
  arrow,
  children,
}: {
  tone: "go" | "nogo" | "ink";
  arrow: "left" | "right";
  children: string;
}) {
  const arrowIcon = arrow === "left" ? arrowLeftIcon : arrowRightIcon;
  return (
    <span className={`screen-button screen-button-${tone}`}>
      {arrow === "left" ? (
        <Icon src={arrowIcon} width={24} height={24} />
      ) : null}
      <span className="label">{children}</span>
      {arrow === "right" ? (
        <Icon src={arrowIcon} width={24} height={24} />
      ) : null}
    </span>
  );
}

export function GoScreen({
  promptPreview = false,
}: {
  promptPreview?: boolean;
}) {
  return (
    <div className="screen">
      <ScreenMasthead center="PR GATE VERDICT" promptPreview={promptPreview} />
      <div className="screen-rule" />
      <SectionHead number="01" name="VERDICT" />
      <p className="screen-display go">GO</p>
      <p className="subtitle">
        PR #718 · feat: hide systems intro for returning users · head a1b2c3d
      </p>
      <div className="screen-figures">
        <div className="screen-figure">
          <span className="screen-figure-value go">3/3</span>
          <span className="caption">flows passed</span>
        </div>
        <div className="screen-figure">
          <span className="screen-figure-value go">5/5</span>
          <span className="caption">required evidence</span>
        </div>
        <div className="screen-figure">
          <span className="screen-figure-value">Dana K.</span>
          <span className="caption">approved by</span>
        </div>
      </div>
      <div className="screen-spacer" />
      <ScreenButton tone="go" arrow="left">
        Back to the pull request to merge
      </ScreenButton>
    </div>
  );
}

export function NoGoScreen() {
  return (
    <div className="screen">
      <ScreenMasthead center="PR GATE VERDICT" />
      <div className="screen-rule" />
      <SectionHead number="01" name="VERDICT" />
      <p className="screen-display nogo">NO-GO</p>
      <p className="subtitle">
        PR #718 · do not merge · 1 of 3 flows failed at step 3
      </p>
      <div className="nogo-body">
        <div className="nogo-figures">
          <div className="screen-figure">
            <span className="screen-figure-small nogo">1/3</span>
            <span className="caption">flows failed</span>
          </div>
          <div className="screen-figure">
            <span className="screen-figure-small">4/5</span>
            <span className="caption">required evidence</span>
          </div>
          <div className="screen-figure">
            <span className="screen-figure-small nogo">Step 03</span>
            <span className="caption">
              Systems list: intro banner still visible
            </span>
          </div>
          <ScreenButton tone="nogo" arrow="right">
            See what failed
          </ScreenButton>
        </div>
        <div className="video">
          <div className="video-screen">
            <Icon src={playIcon} width={28.8} height={28.8} />
          </div>
          <p className="video-title">Bug found: intro banner still visible</p>
          <div className="video-track">
            <span>Expected</span>
            <span>What happened</span>
            <span>Where in code</span>
          </div>
          <span className="video-time">0:42</span>
        </div>
      </div>
      <p className="caption">
        Made by the FidesLayer agent from the run evidence.
      </p>
    </div>
  );
}

export function NotApplicableScreen() {
  return (
    <div className="screen">
      <ScreenMasthead center="PR GATE VERDICT" />
      <div className="screen-rule" />
      <div className="section-head">
        <span className="section-rule" aria-hidden="true" />
        <span className="label">VERDICT</span>
      </div>
      <p className="screen-display go screen-display-na">NOT APPLICABLE</p>
      <p className="subtitle go">
        System Shop web · acme/shop · PR #718 · head a1b2c3d
      </p>
      <div className="na-body">
        <div className="na-reason">
          <div className="screen-figure">
            <p className="label muted">Reason</p>
            <p className="screen-figure-small clamp-2">Docs-only change</p>
          </div>
          <p className="na-text">
            This pull request changes only Markdown files, and no Flow in System
            Shop web covers documentation.
          </p>
        </div>
        <div className="screen-figure">
          <p className="na-actor">
            <span className="screen-figure-small">Dana K.</span>
            <span className="label muted">· via agent</span>
          </p>
          <p className="caption">recorded by</p>
          <ScreenButton tone="ink" arrow="right">
            Open pull request
          </ScreenButton>
        </div>
      </div>
    </div>
  );
}

function RunRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="meta-row">
      <p className="label muted">{label}</p>
      <p className="meta-value">{value}</p>
    </div>
  );
}

export function RunningNowScreen() {
  return (
    <div className="screen screen-run">
      <ScreenMasthead center="PR GATE VERDICT" />
      <div className="screen-rule" />
      <div className="run-title">
        <p className="run-heading">RUNNING NOW</p>
        <span className="running">
          <Icon src={liveDotIcon} width={10} height={10} />
        </span>
        <p className="meta-value">run_8f3a21 · elapsed 1m 12s</p>
      </div>
      <div className="run-grid">
        <div className="run-col">
          <SectionHead number="01" name="AGENT" />
          <div className="meta-list">
            <RunRow label="Agent client" value="Claude Code" />
            <RunRow label="Model" value="claude-opus-5-5" />
            <RunRow label="Execution layer" value="Local agent (dev laptop)" />
            <RunRow label="MCP session" value="mcp_sess_4c91" />
            <RunRow label="Connected since" value="09:14:02" />
            <RunRow label="Trigger" value="GitHub check · validation" />
            <RunRow label="Started by" value="dev@acme.dev" />
          </div>
          <SectionHead number="02" name="TARGET" />
          <div className="meta-list">
            <RunRow label="Repo" value="fideslayer/web" />
            <RunRow label="PR" value="#718" />
            <RunRow label="Head" value="a1b2c3d" />
            <RunRow label="Branch" value="feat/hide-intro" />
            <RunRow label="Environment" value="staging" />
            <RunRow
              label="Environment URL"
              value="https://staging.fideslayer.dev"
            />
            <RunRow label="Flow version" value="login v7" />
          </div>
          <SectionHead number="05" name="EVIDENCE SO FAR" />
          <div className="meta-list">
            <RunRow label="Required evidence" value="2 of 5" />
            <RunRow label="Screenshots" value="3" />
            <RunRow label="Trace recording" value="yes" />
            <RunRow label="Console log" value="0 errors" />
            <RunRow label="Tool calls · tokens" value="37 · 48.2k" />
          </div>
        </div>
        <div className="run-col">
          <SectionHead number="03" name="PROGRESS" />
          <div className="phase-strip">
            <p className="phase done">Queued</p>
            <p className="phase done">Starting agent</p>
            <p className="phase running-phase">Running checks</p>
            <p className="phase">Collecting evidence</p>
            <p className="phase">Report ready</p>
            <p className="phase">Complete</p>
          </div>
          <div className="step-list">
            <div className="step-row">
              <span className="label go">Login</span>
              <span className="step-text">done · 58s</span>
              <span className="label">0:58</span>
              <span className="go">
                <Icon src={circleCheckIcon} width={24} height={24} />
              </span>
            </div>
            <div className="step-row">
              <span className="label muted">Systems list</span>
              <span className="step-text running">running · step 2/5</span>
              <span className="label muted">0:14</span>
              <span className="running">
                <Icon src={circleNotchIcon} width={24} height={24} />
              </span>
            </div>
            <div className="step-row">
              <span className="label muted">Sign out</span>
              <span className="step-text muted">pending</span>
              <span className="label muted">—</span>
              <span className="muted">
                <Icon src={hourglassIcon} width={24} height={24} />
              </span>
            </div>
          </div>
          <SectionHead number="04" name="LIVE" />
          <div className="meta-list">
            <RunRow label="Latest step" value="Open Systems list · click" />
            <RunRow label="Result" value="pending" />
            <RunRow label="Time" value="09:15:40 · 2s ago" />
          </div>
          <div className="run-live-row">
            <div className="run-shot">
              <p className="caption">Live screenshot (placeholder)</p>
            </div>
            <p className="mono run-log">
              09:14:03 agent connected
              {"\n"}09:14:20 login flow started
              {"\n"}09:14:58 login done 58s
              {"\n"}09:15:02 systems list step 1/5 ok
              {"\n"}09:15:40 open Systems list (running)
            </p>
          </div>
          <div className="run-links">
            <span className="run-link">Stop watching</span>
            <span className="run-link">Run report</span>
          </div>
        </div>
      </div>
    </div>
  );
}
