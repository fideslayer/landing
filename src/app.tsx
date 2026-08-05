import { BlockingRegressionsSection, CtaSection, EvidenceSection, ProductCrawlSection, ProofBand, WorkflowSection } from "./sections";
import { APP_URL } from "./app-url";
import { HeroSection } from "./hero";

function App() {
  return (
    <div className="page-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="FidesLayer home">
          <span className="brand-mark">F</span>
          <span>FidesLayer</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#product-crawl">Product crawl</a>
          <a href="#regressions">Regressions</a>
          <a href="#workflow">TrustOps</a>
          <a href="#evidence">Evidence</a>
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
