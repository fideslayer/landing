import { DOCS_URL, MCP_DOCS_URL } from "../url/app-url";
import { CopyAgentPrompt, MCP_URL } from "../components/copy-prompt";
import { Icon } from "../components/icon";
import { LoginButton } from "../components/login-button";
import { Masthead } from "../components/masthead";
import { SectionHead } from "../components/section-head";
import {
  GoScreen,
  NoGoScreen,
  NotApplicableScreen,
  ProofFigure,
  RunningNowScreen,
} from "../components/verdict-screens";
import logoMarkIcon from "../icons/logo-mark-32.svg";

const GITHUB_APP_URL = "https://github.com/apps/fideslayer";
const GATE_DOCS_URL = `${DOCS_URL}/gate-pull-requests/`;

const TOOLS = [
  ["list_flows", "List the Flows."],
  ["get_flow", "Read one Flow."],
  ["create_run_for_flow", "Create a run for a Flow."],
  ["submit_run_result", "Send step results and evidence."],
  ["record_review_decision", "Record the review."],
];

function App() {
  return (
    <div className="page">
      <main id="top">
        <section className="section" aria-labelledby="hero-title">
          <Masthead brandHref="#top" tagline="Agentic trust layer" />
          <SectionHead number="01" name="PR GATE" />
          <div className="hero-grid">
            <div className="stack">
              <h1 id="hero-title" className="figure">
                <span className="go">GO</span> or{" "}
                <span className="nogo">NO-GO</span> on every pull request.
              </h1>
              <p className="body">
                A Flow is a list of steps. Your AI agent runs each step on the
                pull request and records the result. The GitHub check shows the
                verdict.
              </p>
              <p className="body">
                This page is in English: your browser can translate it.
              </p>
              <div className="actions">
                <LoginButton />
                <a className="text-link label" href={DOCS_URL}>
                  Read the docs
                </a>
              </div>
              <p className="body">
                Sign in with an email code first. No password. Then follow the{" "}
                <a className="text-link" href="#setup">
                  three setup steps
                </a>
                .
              </p>
              <p className="body">
                Free during the design-partner pilot. There is no price for now.
              </p>
              <div className="actions">
                <a className="button button-secondary" href="/pricing/">
                  <span className="label">See pricing</span>
                </a>
              </div>
            </div>
            <ProofFigure caption="The GO verdict screen in the FidesLayer app.">
              <GoScreen />
            </ProofFigure>
          </div>
        </section>

        <section className="section" aria-labelledby="steps-title">
          <SectionHead number="02" name="HOW IT WORKS" />
          <h2 id="steps-title" className="figure">
            Three steps. One check.
          </h2>
          <div className="spacer" />
          <ol className="steps">
            <li className="step">
              <span className="display" aria-hidden="true">
                01
              </span>
              <h3 className="subtitle">Your agent runs the Flows</h3>
              <p className="body">
                It picks the Flows that cover the change and runs them in your
                own environment.
              </p>
              <p className="body">
                Your agent runs each Flow and reports the results to FidesLayer,
                which posts the GO or NO-GO check on GitHub.
              </p>
              <p className="tool-names">
                Tools: list_flows · get_flow · create_run_for_flow
              </p>
            </li>
            <li className="step">
              <span className="display" aria-hidden="true">
                02
              </span>
              <h3 className="subtitle">Evidence comes back</h3>
              <p className="body">
                Each step is passed, failed or skipped, with evidence and a
                report.
              </p>
              <p className="tool-names">
                Tools: submit_run_result · record_review_decision
              </p>
            </li>
            <li className="step">
              <span className="display" aria-hidden="true">
                03
              </span>
              <h3 className="subtitle">GitHub shows GO or NO-GO</h3>
              <p className="body">
                FidesLayer posts the validation check. Require it before merge.
              </p>
              <p className="tool-names">Check: validation</p>
            </li>
          </ol>
          <div className="spacer" />
          <nav id="setup" className="stack" aria-label="Set up FidesLayer">
            <p className="body">Set up in three steps.</p>
            <ol className="body">
              <li>
                <a className="text-link label" href={GATE_DOCS_URL}>
                  Install the GitHub App and require the check
                </a>
              </li>
              <li>
                <a className="text-link label" href={MCP_DOCS_URL}>
                  Connect your agent to the FidesLayer MCP server
                </a>
              </li>
              <li>
                <a className="text-link label" href="#prompt-title">
                  Copy the prompt for your agent
                </a>
              </li>
            </ol>
          </nav>
        </section>

        <section className="section" aria-labelledby="verdict-title">
          <SectionHead number="03" name="THE VERDICT" />
          <h2 id="verdict-title" className="figure">
            One word. With evidence.
          </h2>
          <div className="spacer" />
          <div className="proof-pair">
            <ProofFigure caption="GO. Every Flow passed. Merge.">
              <GoScreen promptPreview />
            </ProofFigure>
            <ProofFigure caption="NO-GO. See what failed, with a bug-summary video from the run evidence.">
              <NoGoScreen />
            </ProofFigure>
          </div>
          <div className="proof-pair">
            <ProofFigure caption="NOT APPLICABLE. The reason is shown in full, with who recorded it.">
              <NotApplicableScreen />
            </ProofFigure>
            <ProofFigure caption="RUNNING NOW. Live steps, evidence and the agent log while a run is in progress.">
              <RunningNowScreen />
            </ProofFigure>
          </div>
          <p className="body">When Flows disagree, the worst verdict wins.</p>
        </section>

        <section className="section" aria-labelledby="prompt-title">
          <SectionHead number="04" name="FOR YOUR AGENT" />
          <div className="split">
            <div className="stack split-left">
              <h2 id="prompt-title" className="figure">
                One prompt for your agent.
              </h2>
              <p className="body">
                Give your agent one prompt. It uses the FidesLayer MCP server to
                run the gate.
              </p>
              <div className="spacer" />
              <div className="stack">
                <CopyAgentPrompt />
                <p className="mono">{MCP_URL}</p>
                <p className="caption">
                  Your environments and test accounts stay with you.
                </p>
              </div>
            </div>
            <dl className="tools">
              {TOOLS.map(([name, description]) => (
                <div className="tool-row" key={name}>
                  <dt className="mono">{name}</dt>
                  <dd className="body">{description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="section" aria-labelledby="access-title">
          <SectionHead number="05" name="EARLY ACCESS" />
          <h2 id="access-title" className="figure">
            Bring one release gate you do not trust yet.
          </h2>
          <p className="body">
            Share the flow you want agents to validate first.
          </p>
          <div className="actions">
            <LoginButton />
            <a className="text-link label" href={DOCS_URL}>
              Read the docs
            </a>
          </div>
          <div className="spacer" />
          <footer className="footer">
            <Icon src={logoMarkIcon} width={32} height={32} />
            <nav className="footer-links" aria-label="Footer">
              <a className="text-link label" href={DOCS_URL}>
                Docs
              </a>
              <a className="text-link label" href={GITHUB_APP_URL}>
                GitHub App
              </a>
              <a className="text-link label" href={MCP_DOCS_URL}>
                MCP
              </a>
              <a className="text-link label" href="/compare/">
                Compare
              </a>
              <a className="text-link label" href="/pricing/">
                Pricing
              </a>
              <a className="text-link label" href="/privacy/">
                Privacy
              </a>
              <a className="text-link label" href="/security/">
                Security
              </a>
            </nav>
          </footer>
        </section>
      </main>
    </div>
  );
}

export default App;
