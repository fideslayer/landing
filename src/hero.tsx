import { useEffect } from "react";
import { APP_URL } from "./app-url";

function ParkingGateSvg() {
  return (
    <svg
      className="parking-gate-svg"
      viewBox="0 0 680 360"
      role="img"
      aria-labelledby="parking-gate-title parking-gate-desc"
    >
      <title id="parking-gate-title">Parking gate opening</title>
      <desc id="parking-gate-desc">
        A parking barrier arm opens upward as release validation completes.
      </desc>
      <defs>
        <clipPath id="gate-arm-clip">
          <rect x="0" y="-14" width="300" height="28" rx="14" />
        </clipPath>
      </defs>
      <rect x="40" y="300" width="600" height="12" fill="#8a8f98" />
      <rect x="40" y="312" width="600" height="8" fill="#6b7078" />
      <rect x="150" y="150" width="60" height="150" rx="6" fill="#4a4f57" />
      <rect x="156" y="156" width="48" height="138" rx="4" fill="#5a606a" />
      <circle cx="180" cy="180" r="10" fill="#7a2020" />
      <circle id="warningLight" cx="180" cy="180" r="7" fill="#ff5252" />
      <g id="gateArm" transform="translate(180,215) rotate(0)">
        <g clipPath="url(#gate-arm-clip)">
          <rect x="0" y="-14" width="300" height="28" fill="#e8e8e8" />
          <rect
            x="30"
            y="-14"
            width="40"
            height="28"
            fill="#e03535"
            transform="skewX(-20)"
          />
          <rect
            x="110"
            y="-14"
            width="40"
            height="28"
            fill="#e03535"
            transform="skewX(-20)"
          />
          <rect
            x="190"
            y="-14"
            width="40"
            height="28"
            fill="#e03535"
            transform="skewX(-20)"
          />
          <rect
            x="270"
            y="-14"
            width="40"
            height="28"
            fill="#e03535"
            transform="skewX(-20)"
          />
        </g>
        <rect
          x="0"
          y="-14"
          width="300"
          height="28"
          rx="14"
          fill="none"
          stroke="#3a3f46"
          strokeWidth="2"
        />
        <circle cx="0" cy="0" r="18" fill="#3a3f46" />
        <circle cx="0" cy="0" r="7" fill="#9aa0a8" />
      </g>
      <circle cx="470" cy="330" r="0.1" fill="none" />
    </svg>
  );
}

export function HeroSection() {
  useEffect(() => {
    const root = document.documentElement;
    const scene = document.querySelector<HTMLElement>(".release-gate-scene");
    const arm = document.querySelector<SVGGElement>("#gateArm");
    const light = document.querySelector<SVGCircleElement>("#warningLight");
    const state = document.querySelector<HTMLElement>("#releaseGateState");

    if (scene === null || arm === null || light === null || state === null) {
      return () => {
        root.style.removeProperty("--gate-progress");
      };
    }

    const updateGate = () => {
      const range = Math.max(
        1,
        (scene.offsetHeight - window.innerHeight) * 0.34,
      );
      const progress = Math.max(
        0,
        Math.min(1, (window.scrollY - scene.offsetTop) / range),
      );
      const angle = -Math.round(
        Math.max(0, Math.min(86, ((progress - 0.03) / 0.24) * 86)),
      );
      const cleared = progress > 0.24;

      root.style.setProperty("--gate-progress", String(progress));
      root.style.setProperty("--gate-light", cleared ? "#22c55e" : "#ff5252");
      arm.setAttribute(
        "transform",
        `translate(180,215) rotate(${String(angle)})`,
      );
      light.setAttribute("fill", cleared ? "#22c55e" : "#ff5252");
      light.style.opacity = String(0.55 + progress * 0.45);
      state.textContent = cleared ? "READY FOR SIGN-OFF" : "AGENTS VALIDATING";
    };

    updateGate();
    window.addEventListener("scroll", updateGate, { passive: true });
    window.addEventListener("resize", updateGate);

    return () => {
      window.removeEventListener("scroll", updateGate);
      window.removeEventListener("resize", updateGate);
      root.style.removeProperty("--gate-progress");
      root.style.removeProperty("--gate-light");
    };
  }, []);

  return (
    <section
      className="release-gate-scene"
      aria-label="FidesLayer release gate"
    >
      <div className="release-gate-stage">
        <div className="hero-copy">
          <p className="eyebrow">Agentic Trust Layer / TrustOps</p>
          <h1>Production opens after validation.</h1>
          <p className="hero-text">
            FidesLayer is the parking gate between agent-built software and
            production: coordinated QA agents validate release readiness,
            surface blockers, and prepare the human sign-off.
          </p>
          <div className="hero-actions">
            <a className="button primary" href={APP_URL}>
              Login / Register
            </a>
            <a className="button secondary" href="#product-crawl">
              Watch agents crawl
            </a>
          </div>
        </div>

        <div
          className="gate-visual"
          aria-label="Parking barrier release gate visualization"
        >
          <div className="status-card">
            <span>validation status</span>
            <div className="status-bar" aria-hidden="true">
              <i />
            </div>
            <strong id="releaseGateState">AGENTS VALIDATING</strong>
          </div>
          <div className="gate-plate">
            <ParkingGateSvg />
          </div>
        </div>
      </div>
    </section>
  );
}
