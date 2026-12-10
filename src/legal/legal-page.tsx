import ReactDOM from "react-dom/client";
import "@fontsource-variable/inter/index.css";
import "@fontsource/dm-mono/latin-400.css";
import "../styles.css";
import { DOCS_URL } from "../app-url";
import { ErrorBoundary } from "../error-boundary";
import { Icon } from "../icon";
import logoMarkIcon from "../icons/logo-mark-32.svg";
import { Masthead } from "../masthead";

type LegalPageContent = {
  title: string;
  sections: readonly string[];
};

// Placeholder copy from the approved Figma frames (224:657). Real text waits on legal review.
const BODY_PLACEHOLDER = "PLACEHOLDER — legal text needed";

const LEGAL_PAGES: Record<string, LegalPageContent> = {
  privacy: {
    title: "Privacy policy",
    sections: [
      "Data we collect",
      "Sign-in via Auth0",
      "GitHub App data",
      "AI agent run data",
      "Retention",
      "Your rights",
      "Contact",
    ],
  },
  terms: {
    title: "Terms of service",
    sections: [
      "Acceptance",
      "Accounts and sign-in",
      "Acceptable use",
      "AI agent runs",
      "Fees",
      "Termination",
      "Contact",
    ],
  },
};

function LegalPage({ content }: { content: LegalPageContent }) {
  return (
    <div className="page">
      <Masthead brandHref="/" tagline={content.title} />

      <main className="legal-columns" aria-labelledby="legal-title">
        <div className="stack">
          <p className="label muted">Legal</p>
          <h1 id="legal-title" className="figure">
            {content.title}
          </h1>
          <p className="body muted">Effective date: TBD. {BODY_PLACEHOLDER}.</p>
        </div>
        <ol className="legal-sections">
          {content.sections.map((title, index) => (
            <li className="legal-section" key={title}>
              <h2 className="subtitle">
                <span className="label muted">
                  {String(index + 1).padStart(2, "0")}
                </span>{" "}
                {title}
              </h2>
              <p className="body">{BODY_PLACEHOLDER}</p>
            </li>
          ))}
        </ol>
      </main>

      <footer className="footer">
        <Icon src={logoMarkIcon} width={32} height={32} />
        <nav className="footer-links" aria-label="Footer">
          <a className="text-link label" href="/privacy/">
            Privacy
          </a>
          <a className="text-link label" href="/terms/">
            Terms
          </a>
          <a className="text-link label" href={DOCS_URL}>
            Docs
          </a>
        </nav>
      </footer>
    </div>
  );
}

// Each legal HTML page names its content in #root[data-legal-page].
const rootElement = document.querySelector("#root");
const content =
  rootElement === null
    ? undefined
    : LEGAL_PAGES[rootElement.getAttribute("data-legal-page") ?? ""];

if (rootElement === null || content === undefined) {
  throw new Error("Legal page content was not found.");
}

ReactDOM.createRoot(rootElement).render(
  <ErrorBoundary>
    <LegalPage content={content} />
  </ErrorBoundary>,
);
