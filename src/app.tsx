import placeholderIconUrl from "../assets/logos/fideslayer-placeholder.svg";
import { APP_URL, DOCS_URL } from "./app-url";
import {
  BlockingRegressionsSection,
  CtaSection,
  EvidenceSection,
  ProductCrawlSection,
  ProofBand,
  WorkflowSection,
} from "./sections";
import { HeroSection } from "./hero";

function App() {
  return (
    <div className="page-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="FidesLayer home">
          <img
            src={placeholderIconUrl}
            alt=""
            className="brand-mark"
            aria-hidden="true"
          />
          <span>FidesLayer</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#product-crawl">Product crawl</a>
          <a href="#regressions">Regressions</a>
          <a href="#workflow">TrustOps</a>
          <a href="#evidence">Evidence</a>
          <a href={DOCS_URL}>Docs</a>
          <a href={APP_URL}>Login / Register</a>
        </nav>
      </header>

      <main id="top">
        <HeroSection />
        <ProofBand />
        <ProductCrawlSection />
        <BlockingRegressionsSection />
        <WorkflowSection />
        <EvidenceSection />
        <CtaSection />
      </main>
    </div>
  );
}

export default App;
