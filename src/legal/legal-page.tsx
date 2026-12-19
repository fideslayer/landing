import ReactDOM from "react-dom/client";
import "@fontsource-variable/inter/index.css";
import "@fontsource/dm-mono/latin-400.css";
import "../styles.css";
import { DOCS_URL } from "../url/app-url";
import { ErrorBoundary } from "../entry/error-boundary";
import { Icon } from "../components/icon";
import logoMarkIcon from "../icons/logo-mark-32.svg";
import { Masthead } from "../components/masthead";
import { LAST_UPDATED } from "./legal-details";
import type { LegalBlock, LegalPageContent } from "./legal-types";
import { PRIVACY_CONTENT } from "./privacy-content";
import { SECURITY_CONTENT } from "./security-content";
import { TERMS_CONTENT } from "./terms-content";

const LEGAL_PAGES: Record<string, LegalPageContent> = {
  privacy: PRIVACY_CONTENT,
  security: SECURITY_CONTENT,
  terms: TERMS_CONTENT,
};

function LegalBlockView({ block }: { block: LegalBlock }) {
  if (typeof block === "string") return <p className="body">{block}</p>;
  return (
    <ul className="body legal-list">
      {block.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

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
          <p className="body muted">Last updated: {LAST_UPDATED}</p>
        </div>
        <ol className="legal-sections">
          {content.sections.map(({ title, blocks }, index) => (
            <li className="legal-section" key={title}>
              <h2 className="subtitle">
                <span className="label muted">
                  {String(index + 1).padStart(2, "0")}
                </span>{" "}
                {title}
              </h2>
              {blocks.map((block) => (
                <LegalBlockView key={String(block)} block={block} />
              ))}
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
          <a className="text-link label" href="/security/">
            Security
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
