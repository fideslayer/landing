import {
  ErrorBoundary as ReactErrorBoundary,
  type FallbackProps,
} from "react-error-boundary";
import type { ReactNode } from "react";
import honeycombDark from "../assets/illustrations/fideslayer-broken-honeycomb-reversed.svg";
import honeycombLight from "../assets/illustrations/fideslayer-broken-honeycomb.svg";
import { Icon } from "./icon";
import { Masthead } from "./masthead";
import arrowRightIcon from "./icons/arrow-right.svg";

type ErrorBoundaryProperties = {
  children: ReactNode;
};

// FallbackProps is unused: the one action reloads the whole page.
function ErrorFallback(_properties: FallbackProps) {
  return (
    <div className="error-page">
      <Masthead tagline="Release gate" />
      <main
        className="error-body"
        role="alert"
        aria-labelledby="error-boundary-title"
      >
        <div className="error-text">
          <h1 id="error-boundary-title" className="error-title">
            Something broke.
          </h1>
          <p className="error-lead">
            Reload the page. If it fails again, try later.
          </p>
          <div>
            <button
              className="button error-button"
              type="button"
              onClick={() => {
                globalThis.location.reload();
              }}
            >
              <span className="label">Reload page</span>
              <Icon src={arrowRightIcon} width={24} height={24} />
            </button>
          </div>
        </div>
        <picture className="error-art">
          <source media="(prefers-color-scheme: dark)" srcSet={honeycombDark} />
          <img src={honeycombLight} alt="" width={400} height={400} />
        </picture>
      </main>
    </div>
  );
}

export function ErrorBoundary({ children }: ErrorBoundaryProperties) {
  return (
    <ReactErrorBoundary
      FallbackComponent={ErrorFallback}
      onError={(error, info) => {
        console.error("FidesLayer landing page failed to render.", error, info);
      }}
    >
      {children}
    </ReactErrorBoundary>
  );
}
