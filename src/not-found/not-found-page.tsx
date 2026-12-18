import { DOCS_URL } from "../url/app-url";
import { Masthead } from "../components/masthead";
import { SectionHead } from "../components/section-head";

export function NotFoundPage() {
  return (
    <div className="page">
      <main id="top">
        <section className="section" aria-labelledby="not-found-title">
          <Masthead brandHref="/" tagline="Not found" />
          <SectionHead number="01" name="NOT FOUND" />
          <h1 id="not-found-title" className="figure">
            Page not found
          </h1>
          <p className="body">This page does not exist.</p>
          <div className="actions">
            <a className="text-link label" href="/">
              Home
            </a>
            <a className="text-link label" href={DOCS_URL}>
              Read the docs
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
