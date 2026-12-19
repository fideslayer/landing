import { DOCS_URL } from "../url/app-url";
import { LoginButton } from "../components/login-button";
import { Masthead } from "../components/masthead";
import { SectionHead } from "../components/section-head";

export const PRICING_PATH = "/pricing/";

export function PricingPage() {
  return (
    <div className="page">
      <main id="top">
        <section className="section" aria-labelledby="pricing-title">
          <Masthead brandHref="/" tagline="Pricing" />
          <SectionHead number="01" name="PRICING" />
          <h1 id="pricing-title" className="figure">
            Pricing
          </h1>
          <p className="subtitle">
            FidesLayer is free during the design-partner pilot.
          </p>
          <p className="body">
            There is no price for now. A free tier comes later.
          </p>
          <p className="body">
            Pilot partners are told before the pilot ends. The free tier&apos;s
            limits will be listed on this page.
          </p>
          <div className="actions">
            <LoginButton />
            <a className="text-link label" href={DOCS_URL}>
              Read the docs
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
