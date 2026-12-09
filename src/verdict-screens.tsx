import { useLayoutEffect, useRef, type ReactNode } from "react";
import { Icon } from "./icon";
import { SectionHead } from "./section-head";
import arrowLeftIcon from "./icons/arrow-left.svg";
import arrowRightIcon from "./icons/arrow-right.svg";
import copyIcon from "./icons/copy.svg";
import logoIcon from "./icons/logo-small.svg";
import playIcon from "./icons/play.svg";

// Decorative app screens. They are drawn at 1440x900 and scaled down by CSS, so they hold no interactive controls and are hidden from assistive tech.

type ProofFigureProperties = {
  caption: string;
  children: ReactNode;
};

export function ProofFigure({ caption, children }: ProofFigureProperties) {
  const frameReference = useRef<HTMLDivElement>(null);

  // Scale the 1440px screen to the frame width, so it fills the frame at any size.
  useLayoutEffect(() => {
    const frame = frameReference.current;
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
      <div className="proof-frame" ref={frameReference}>
        <div className="proof-screen" aria-hidden="true">
          {children}
        </div>
      </div>
      <figcaption className="caption">{caption}</figcaption>
    </figure>
  );
}

function ScreenMasthead({ center }: { center: string }) {
  return (
    <div className="screen-masthead">
      <span className="screen-brand">
        <Icon src={logoIcon} width={24} height={24} />
        <span className="label">FidesLayer</span>
      </span>
      <span className="label muted">{center}</span>
      <span className="screen-brand">
        <Icon src={copyIcon} width={16} height={16} />
        <span className="label">Copy agent prompt</span>
      </span>
    </div>
  );
}

function ScreenButton({
  tone,
  arrow,
  children,
}: {
  tone: "go" | "nogo";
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

export function GoScreen() {
  return (
    <div className="screen">
      <ScreenMasthead center="PR GATE VERDICT" />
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
