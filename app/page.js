import Link from "next/link";
import { Nav, Reveal, Footer } from "@/components/Site";
import { CASE_STUDIES, AGENTS } from "@/lib/case-studies";

const PRINCIPLES = [
  {
    title: "Building the agent is the easy part.",
    why: "The agent is the easy part. Discovery is the hard part — sitting with BizOps, Risk, and Finance to find out which manual workflows were actually painful enough to automate, and saying \"not with an agent\" when that was the honest answer.",
    evidence: "That's how we landed on 8 workflows, not every process that could technically carry an agent.",
  },
  {
    title: "Infrastructure is where the time actually goes.",
    why: "Data pipelines, tool and connection setup, multi-tenancy across participants, model selection, access control. None of it demos well. All of it has to work before the agent can.",
    evidence: "Access is role-scoped, PII is filtered before it reaches the model. Nobody puts that in a demo.",
  },
  {
    title: "Build the evaluation before you ask anyone to trust the system.",
    why: "A system that can't show its work doesn't get adopted, however capable it is. And evaluation isn't a gate you clear once — it runs for as long as the system is live.",
    evidence: "Golden-query sets, consensus checks, and LLM-as-judge shipped with the agents, not after. They still run on every change.",
  },
  {
    title: "Know precisely what's yours.",
    why: "Multiple PMs, overlapping surfaces. The easy failure is claiming the whole program instead of your actual slice — and that's exactly what stalls handoffs later.",
    evidence:
      "Owned wallet integrations for P2P and in-store checkout across PayPal–Venmo, WeChat, and UPI. Online checkout was someone else's — not claimed here.",
  },
  {
    title: "Turn a personal fix into a team system.",
    why: "The highest-leverage tools solve your own problem first.",
    evidence: "Team OS started inside PayPal's AI transformation work. Other PM teams forked it from there.",
  },
];

const HERO_METRICS = [
  { value: "8", label: "specialist agents in production", slug: "agentic-platform" },
  { value: "4–6 hrs → minutes", label: "manual transaction investigation, before Scout", slug: "agentic-platform" },
  { value: "$101M+", label: "moved in the first ~120 days", slug: "p2p-payments" },
  { value: "63→20 days", label: "developer integration cycle time", slug: "developer-platform" },
];

export default function Home() {
  const [featured, ...rest] = CASE_STUDIES;

  return (
    <>
      <Nav />
      <main>
        <section className="hero-section">
          <div className="mx-auto max-w-5xl px-6 hero-grid">
            <div>
              <div className="eyebrow-row">
                <img className="hero-avatar" src="/headshot.jpg" alt="" width={44} height={44} />
                <p className="eyebrow">Priyanka Maskar</p>
              </div>
              <h1 className="hero-headline mt-4 text-4xl sm:text-5xl">
                I build multi-agent AI platforms{" "}
                <span className="accent">that power business operations, customer support, and developer experience.</span>
              </h1>
              {/* TODO: pass over this paragraph in your own voice */}
              <p className="mt-6 max-w-3xl text-lg leading-8 text-muted">
                I started in data engineering, drifted into product, and kept landing on the same
                problem: agentic AI is easy to demo and hard to actually trust. Most recently that meant
                building PayPal World&rsquo;s agentic platform from 0&rarr;1 &mdash; an orchestrator that
                turns a plain-English request into a finished workflow, used daily by BizOps, Risk, and
                Finance, and extended to network partners like WeChat and UPI. The harder part was the
                evaluation layer underneath it that keeps it honest once it&rsquo;s live.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a className="btn-primary" href="#work">
                  Explore my work →
                </a>
                <a className="btn-secondary" href="mailto:priyankamaskar@gmail.com">
                  Connect
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="metrics-section">
          <div className="mx-auto max-w-5xl px-6">
            <div className="metrics-strip">
              {HERO_METRICS.map((m, i) => (
                <Link key={i} href={`/work/${m.slug}`} className="metric-card">
                  <span className="num">{m.value}</span>
                  <p className="label">{m.label}</p>
                  <span className="arrow" aria-hidden="true">→</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="band">
        <div className="mx-auto max-w-4xl px-6">
          <Reveal className="py-20">
            <p className="section-label">
              <span className="idx">01</span>Selected work
            </p>
            <h2 className="section-heading">Products shipped. Systems trusted.</h2>

            <Link href={`/work/${featured.slug}`} className="feature-card">
              <div className="feature-copy">
                <p className="tag">{featured.tag}</p>
                <h3>{featured.title}</h3>
                <p>{featured.dek}</p>
                <div className="feature-stat">
                  <span className="num font-mono">{featured.stat.value}</span>
                  <span className="label">{featured.stat.label}</span>
                </div>
                <span className="view-link">View case study →</span>
              </div>
              <div className="feature-visual" aria-hidden="true">
                <div className="agent-core">
                  <span>Orchestrator</span>
                  <small>intent → routing → evidence</small>
                </div>
                <div className="agent-grid">
                  {AGENTS.map((a) => (
                    <div key={a}>{a}</div>
                  ))}
                </div>
              </div>
            </Link>

            <div className="work-rows">
              {rest.map((c) => (
                <Link key={c.slug} href={`/work/${c.slug}`} className="work-row">
                  <div className="work-row-title">
                    <p className="tag">{c.tag}</p>
                    <h3>{c.title}</h3>
                    <p className="work-row-dek">{c.dek}</p>
                  </div>
                  <div className="work-row-stat">
                    <div className="stat-num">{c.stat.value}</div>
                    <div className="stat-label">{c.stat.label}</div>
                    <span className="work-row-arrow" aria-hidden="true">→</span>
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
        </section>

        <section className="band band-alt">
        <div className="mx-auto max-w-4xl px-6">
          <Reveal className="py-20">
            <p className="section-label">
              <span className="idx">02</span>How I think about products
            </p>
            <h2 className="section-heading">Principles, not a playbook.</h2>
            <div className="principles-grid">
              {PRINCIPLES.map((p) => (
                <div className="principle" key={p.title}>
                  <h3>{p.title}</h3>
                  <p className="why">{p.why}</p>
                  <p className="evidence">{p.evidence}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        </section>

        <section className="band">
        <div className="mx-auto max-w-4xl px-6">
          <Reveal className="py-20">
            <p className="section-label">
              <span className="idx">03</span>Experiments
            </p>
            <h2 className="section-heading">Things I build because I need them</h2>
            <div className="work-list">
              <div className="work-card" style={{ cursor: "default" }}>
                <div className="work-card-top">
                  <div>
                    <p className="tag">AI-native team tooling · Built</p>
                    <h3>Team OS</h3>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div className="stat-num">50+</div>
                    <div className="stat-label">skills</div>
                  </div>
                </div>
                <p>
                  A forkable toolkit of Claude Code skills, a team-context memory library, and
                  expert-reviewer agents &mdash; built to fix my own team&rsquo;s PRD and spec review cycle,
                  now forked by other PayPal PM teams. A draft gets an engineer/exec/skeptic pass in about
                  60 seconds. Gaps that used to surface days into a cross-functional review show up before
                  the draft even gets sent.
                </p>
                <div className="mock-terminal">
                  <div><span className="mt-prompt">$</span> team-os review prd.md</div>
                  <div><span className="mt-eng">engineer</span> — refund endpoint contract is underspecified, add an idempotency key</div>
                  <div><span className="mt-exec">exec</span> — no rollout risk section, add a rollback plan</div>
                  <div><span className="mt-skeptic">skeptic</span> — &ldquo;90% adoption&rdquo; has no baseline, define today&rsquo;s number first</div>
                  <div><span className="mt-ok">✓</span> ready for human review · 54s</div>
                </div>
                <p className="mock-terminal-caption">Illustrative — a sample run, not live output</p>
              </div>

              <div className="work-card" style={{ cursor: "default" }}>
                <div className="work-card-top">
                  <div>
                    <p className="tag">Personal AI project · Building</p>
                    <h3>Between</h3>
                  </div>
                </div>
                <p>
                  A private debrief for one partner after an argument. Not a joint tool, not therapy. A
                  safety check runs first, every time &mdash; anything involving violence, threats, or
                  self-harm gets routed to real crisis resources instead of AI coaching. Otherwise, Between
                  names the likely conflict pattern (grounded in Gottman&rsquo;s research), reframes it from
                  a neutral outside view, and writes private notes to think from &mdash; never a script to
                  send. A separate reviewer pass checks every answer for bias before you see it. Working
                  prototype, not a clinical tool &mdash; still deciding if it&rsquo;s worth taking further
                  than a personal project.
                </p>
                <p className="mt-4">
                  <a
                    className="link-ghost"
                    href="https://claude.ai/artifact/Hf5EJs7cSQXpe5yBejsHMW"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Try the live demo →
                  </a>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
        </section>

        <section id="writing" className="band band-alt">
        <div className="mx-auto max-w-4xl px-6">
          <Reveal className="py-20">
            <p className="section-label">
              <span className="idx">04</span>Writing
            </p>
            <h2 className="section-heading">Signals, Systems and Soul</h2>
            {/* TODO: swap in 2-4 specific post titles + links once you pick which ones to feature */}
            <p className="mt-4 text-muted">
              I write about AI and product on{" "}
              <a className="link-ghost" href="https://signalssystemssoul.substack.com">
                Substack
              </a>
              .
            </p>
          </Reveal>
        </div>
        </section>

        <section className="band">
        <div className="mx-auto max-w-4xl px-6">
          <Reveal className="py-20">
            <p className="section-label">
              <span className="idx">05</span>About
            </p>
            <h2 className="section-heading">Where this came from</h2>
            <p className="mt-4 max-w-2xl leading-7 text-muted">
              Started in enterprise data &mdash; SQL and Oracle migrations for telecom systems with 5M+
              subscribers. Moved into product through GiftNow and Fast, shipping B2B platform features and
              a new gift-card line. Spent two years in PayPal developer experience before moving to PayPal
              World, where the problem got harder: move money across wallets that were never built to talk
              to each other, and make an AI system trustworthy enough to touch that infrastructure. The
              agentic platform and the evaluation program came out of that, not an AI mandate. Still
              building the agentic layer for PayPal World&rsquo;s Admin and Participant Portals, writing on
              Substack, and looking for roles where the AI has to actually work, not just demo well.
            </p>
          </Reveal>
        </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
