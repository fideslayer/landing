import { DOCS_URL } from "../url/app-url";
import { LoginButton } from "../components/login-button";
import { Masthead } from "../components/masthead";
import { SectionHead } from "../components/section-head";
import { COMPETITORS } from "./competitors";
import { AS_OF, PLANNED, POSITIONING, WORKS_TODAY } from "./shared";
import { GROUPS, type Competitor } from "./types";

export const HUB_PATH = "/compare/";
export const competitorPath = (slug: string) => `${HUB_PATH}${slug}/`;

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="page compare">
      <main id="top">{children}</main>
    </div>
  );
}

function Head({ tagline }: { tagline: string }) {
  return <Masthead brandHref="/" tagline={tagline} />;
}

function StatusBlock() {
  return (
    <div className="status-grid">
      <div className="stack">
        <h3 className="subtitle">Works today</h3>
        <p className="body">{WORKS_TODAY}</p>
      </div>
      <div className="stack">
        <h3 className="subtitle">Planned</h3>
        <ul className="plain-list">
          {PLANNED.map((item) => (
            <li className="body" key={item}>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function CompareFooter({ current }: { current?: string }) {
  const others = COMPETITORS.filter((c) => c.slug !== current);
  return (
    <footer className="compare-footer">
      <nav aria-label="Other comparisons" className="stack">
        <h2 className="label">Other comparisons</h2>
        <ul className="plain-list inline-list">
          {others.map((c) => (
            <li key={c.slug}>
              <a className="text-link" href={competitorPath(c.slug)}>
                FidesLayer vs {c.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <nav aria-label="Footer" className="footer-links">
        <a className="text-link label" href="/">
          Home
        </a>
        {current === undefined ? null : (
          <a className="text-link label" href={HUB_PATH}>
            All comparisons
          </a>
        )}
        <a className="text-link label" href={DOCS_URL}>
          Docs
        </a>
      </nav>
    </footer>
  );
}

export function HubPage() {
  return (
    <Frame>
      <section className="section" aria-labelledby="hub-title">
        <Head tagline="Compare" />
        <SectionHead number="01" name="COMPARE" />
        <h1 id="hub-title" className="figure">
          FidesLayer vs the alternatives
        </h1>
        <p className="subtitle">{POSITIONING}</p>
        <p className="body">
          FidesLayer holds a team&apos;s test plans, flows and results for web
          apps. For every PR, your own agent builds the plan, tests the running
          app in a browser and submits a report with evidence. FidesLayer runs
          no LLM and no test agents. It tests product behavior, not code.
        </p>
        <div className="actions">
          <LoginButton />
          <a className="text-link label" href={DOCS_URL}>
            Read the docs
          </a>
        </div>
      </section>
      {GROUPS.map((group, index) => (
        <section
          className="section"
          aria-labelledby={`group-${group.id}`}
          key={group.id}
        >
          <SectionHead
            number={String(index + 2).padStart(2, "0")}
            name={group.name.toUpperCase()}
          />
          <h2 id={`group-${group.id}`} className="subtitle">
            {group.name}
          </h2>
          <p className="body">{group.blurb}</p>
          <ul className="card-grid">
            {COMPETITORS.filter((c) => c.group === group.id).map((c) => (
              <li className="card" key={c.slug}>
                <h3 className="subtitle">
                  <a className="text-link" href={competitorPath(c.slug)}>
                    FidesLayer vs {c.name}
                  </a>
                </h3>
                <p className="body">{c.summary}</p>
                <p className="mono">Checks: {c.checks}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section className="section" aria-labelledby="hub-status">
        <SectionHead number="06" name="STATUS" />
        <h2 id="hub-status" className="subtitle">
          What FidesLayer does today, and what is planned
        </h2>
        <StatusBlock />
        <p className="caption">
          Facts about other products are as of {AS_OF}, from their public sites
          and docs. Check each vendor for current details.
        </p>
        <CompareFooter />
      </section>
    </Frame>
  );
}

export function ComparePage({ competitor: c }: { competitor: Competitor }) {
  return (
    <Frame>
      <section className="section" aria-labelledby="page-title">
        <Head tagline="Compare" />
        <nav aria-label="Breadcrumb" className="breadcrumb label">
          <a className="text-link" href="/">
            Home
          </a>
          <span aria-hidden="true">/</span>
          <a className="text-link" href={HUB_PATH}>
            Compare
          </a>
        </nav>
        <SectionHead number="01" name="WHERE FIDESLAYER WINS" />
        <h1 id="page-title" className="figure">
          FidesLayer vs {c.name}
        </h1>
        <p className="subtitle">{c.lead}</p>
        <ul className="win-list">
          {c.wins.map((win) => (
            <li className="win" key={win.title}>
              <h2 className="subtitle">{win.title}</h2>
              <p className="body">{win.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="table-title">
        <SectionHead number="02" name="SIDE BY SIDE" />
        <h2 id="table-title" className="subtitle">
          FidesLayer and {c.name}, side by side
        </h2>
        <p className="body">{c.summary}</p>
        <table className="compare-table">
          <caption className="sr-only">
            FidesLayer compared with {c.name}
          </caption>
          <thead>
            <tr>
              <th scope="col">
                <span className="sr-only">Topic</span>
              </th>
              <th scope="col">{c.name}</th>
              <th scope="col">FidesLayer</th>
            </tr>
          </thead>
          <tbody>
            {c.rows.map(([label, them, us]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td data-label={c.name}>{them}</td>
                <td data-label="FidesLayer">{us}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="body">
          <strong>What {c.name} does well.</strong> {c.doesWell}
        </p>
        <p className="caption">
          Facts about {c.name} are as of {AS_OF}, from its public site and docs.
          Check {c.name} for current details.
        </p>
      </section>

      <section className="section" aria-labelledby="choose-title">
        <SectionHead number="03" name="WHEN TO CHOOSE FIDESLAYER" />
        <h2 id="choose-title" className="subtitle">
          When to choose FidesLayer over {c.name}
        </h2>
        <ul className="plain-list choose-list">
          {c.choose.map((item) => (
            <li className="body" key={item}>
              {item}
            </li>
          ))}
        </ul>
        <h3 className="subtitle">
          What FidesLayer does today, and what is planned
        </h3>
        <StatusBlock />
        <div className="actions">
          <LoginButton />
          <a className="text-link label" href={DOCS_URL}>
            Read the docs
          </a>
        </div>
        <p className="caption">
          Sources for {c.name}:{" "}
          {c.sources.map((source, index) => (
            <span key={source.url}>
              {index > 0 ? ", " : null}
              <a className="text-link" href={source.url} rel="noopener">
                {source.label}
              </a>
            </span>
          ))}
          .
        </p>
        <CompareFooter current={c.slug} />
      </section>
    </Frame>
  );
}
