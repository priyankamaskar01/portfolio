import Link from "next/link";
import { Nav, Reveal, Footer } from "@/components/Site";
import { CASE_STUDIES } from "@/lib/case-studies";

const PRINCIPLES = [
  {
    title: "Building the agent is the easy part.",
    why: "The hard part is the discovery underneath it — getting to the actual user problem, and being honest about whether it's really an agent problem, before reaching for an agentic workflow as the default answer.",
    evidence:
      "Scoped the platform to the 8 specific workflows BizOps, Risk, and Engineering were already stitching together by hand — not every process that could technically carry an agent.",
  },
  {
    title: "Infrastructure is where the time actually goes.",
    why: "Data pipelines that are actually agent-ready, tool and connection setup, multi-tenancy across participants, model selection, and access control — none of it demos well, and all of it is what makes the build possible.",
    evidence:
      "Access is role-scoped and PII is filtered out before anything reaches the model — the plumbing underneath every agent response, not the part anyone shows in a demo.",
  },
  {
    title: "Build the evaluation before you ask anyone to trust the system.",
    why: "An agentic system that can't show its work doesn't get adopted, no matter how capable it is — and evaluation isn't a gate you clear once, it's a feedback loop that runs for as long as the system is live.",
    evidence:
      "Golden-query sets, consensus checks, and LLM-as-judge shipped alongside the agents themselves, not after — and still run against every change since.",
  },
  {
    title: "Know precisely what's yours.",
    why: "Ambiguous ownership is where cross-functional handoffs stall — clarity on who owns what is what lets the rest of the team actually move.",
    evidence:
      "Owned wallet integrations for P2P and in-store checkout across PayPal–Venmo, WeChat, and UPI. Online checkout was in scope for the wider program — owned by another PM, not claimed here.",
  },
  {
    title: "Turn a personal fix into a team system.",
    why: "The highest-leverage tools are the ones built to solve your own problem first.",
    evidence: "Team OS started inside PayPal's AI transformation work and is now forked by other PM teams.",
  },
];

const AGENTS = ["Transactions", "Disputes", "Analytics", "SRE", "Participants", "Jira", "Docs / RAG", "Cases"];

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
                I build AI products{" "}
                <span className="accent">that turn complex enterprise systems into usable, trustworthy workflows.</span>
              </h1>
              {/* TODO: pass over this paragraph in your own voice */}
              <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
                I started in data engineering, drifted into product, and kept landing on the same
                problem: agentic AI is easy to demo and hard to actually trust. Most recently that meant
                taking an agentic platform from 0&rarr;1 &mdash; and building the evaluation layer
                underneath it that keeps it honest once it&rsquo;s live.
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
            <div className="hero-art" aria-hidden="true">
              <svg viewBox="0 0 320 320" fill="none">
                <defs>
                  <radialGradient id="artA" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" className="art-stop-a-0" />
                    <stop offset="100%" className="art-stop-a-1" />
                  </radialGradient>
                  <radialGradient id="artB" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" className="art-stop-b-0" />
                    <stop offset="100%" className="art-stop-b-1" />
                  </radialGradient>
                  <filter id="artSoft" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="16" />
                  </filter>
                </defs>
                <g className="art-drift" filter="url(#artSoft)">
                  <ellipse cx="128" cy="118" rx="95" ry="80" fill="url(#artA)" />
                  <ellipse cx="202" cy="192" rx="82" ry="96" fill="url(#artB)" />
                  <ellipse cx="168" cy="150" rx="52" ry="48" fill="url(#artA)" opacity="0.65" />
                </g>
                <circle className="art-core" cx="160" cy="160" r="5" />
              </svg>
            </div>
          </div>
        </section>

        <section className="metrics-section">
          <div className="mx-auto max-w-5xl px-6">
            <div className="metrics-strip">
              {CASE_STUDIES.map((c) => (
                <Link key={c.slug} href={`/work/${c.slug}`} className="metric-card">
                  <span className="num">{c.stat.value}</span>
                  <p className="label">{c.stat.label}</p>
                  <span className="arrow" aria-hidden="true">→</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="band">
        <div className="mx-auto max-w-3xl px-6">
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
        <div className="mx-auto max-w-3xl px-6">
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
        <div className="mx-auto max-w-3xl px-6">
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
                  A forkable toolkit of Claude Code skills, a team-context memory library, and built-in
                  expert-reviewer agents &mdash; started as a fix for my own team&rsquo;s PRD and spec review
                  cycle, now forked by other PayPal PM teams. A draft gets an engineer/exec/skeptic pass in
                  about 60 seconds, catching gaps that used to only surface days into a cross-functional
                  review &mdash; so the human review that follows starts from a stronger draft, not a first
                  one.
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
                  A private reflection agent for processing recurring conflict patterns &mdash; built to
                  help one partner notice what keeps happening before a disagreement turns into the same
                  old argument. Safety screening runs before anything resembling coaching, partner
                  participation is optional and consent-driven, and sensitive cases route to real support
                  resources rather than the agent&rsquo;s own advice. A working prototype, not a clinical
                  tool or a replacement for licensed care &mdash; still figuring out whether it&rsquo;s
                  worth taking further than a personal tool.
                </p>
                {/* TODO: confirm the technical specifics here (exactly how safety screening, consent,
                    and routing work under the hood) are accurate, and let me know if/when you want a
                    demo link added once you're comfortable sharing one. */}
              </div>
            </div>
          </Reveal>
        </div>
        </section>

        <section id="writing" className="band band-alt">
        <div className="mx-auto max-w-3xl px-6">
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
        <div className="mx-auto max-w-3xl px-6">
          <Reveal className="py-20">
            <p className="section-label">
              <span className="idx">05</span>About
            </p>
            <h2 className="section-heading">Where this came from</h2>
            {/* TODO: this is a first draft — pass it for voice/accuracy before it's final */}
            <p className="mt-4 max-w-2xl leading-7 text-muted">
              Started in enterprise data: SQL and Oracle migrations for telecom systems with 5M+
              subscribers, before product felt like the obvious next step. Moved into product through
              GiftNow and Fast, shipping B2B platform features and a new gift-card revenue line. At
              PayPal, spent two years in developer experience &mdash; partner docs, integration funnels
              &mdash; before moving to PayPal World, where the questions got more technical: how do you
              let people move money across wallets that were never built to talk to each other, and how
              do you trust an AI system enough to let it touch that infrastructure. That&rsquo;s where the
              agentic platform and the evaluation program came from &mdash; not a mandate to &ldquo;do
              AI,&rdquo; but a real operational problem that needed an answer with evidence behind it.
              Currently building the agentic layer for PayPal World&rsquo;s Admin and Participant Portals,
              writing about AI and product on Substack, and interested in product roles where the
              technical bar is high and the AI is expected to actually work, not just demo well.
            </p>
          </Reveal>
        </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
