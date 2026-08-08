import {
  ErrorBoundary as ReactErrorBoundary,
  type FallbackProps,
} from "react-error-boundary";
import type { ReactNode } from "react";
import placeholderIconUrl from "../assets/logos/fideslayer-placeholder.svg";

type ErrorBoundaryProperties = {
  children: ReactNode;
};

function ErrorFallback({ resetErrorBoundary }: FallbackProps) {
  return (
    <main
      className="error-boundary"
      role="alert"
      aria-labelledby="error-boundary-title"
    >
      <div className="error-boundary-card">
        <img
          src={placeholderIconUrl}
          alt=""
          className="brand-mark"
          aria-hidden="true"
        />
        <p className="eyebrow">FidesLayer</p>
        <h1 id="error-boundary-title">This page hit an unexpected error.</h1>
        <p>
          The page could not load correctly. Refresh to try again, or return to
          the top of the site.
        </p>
        <div className="hero-actions">
          <button
            className="button primary"
            type="button"
            onClick={() => {
              globalThis.location.reload();
            }}
          >
            Refresh page
          </button>
          <button
            className="button secondary"
            type="button"
            onClick={resetErrorBoundary}
          >
            Try again
          </button>
          <a className="button secondary" href="#top">
            Return to top
          </a>
        </div>
      </div>
    </main>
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
