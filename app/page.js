import Link from "next/link";
import { Nav, Reveal, Footer } from "@/components/Site";
import { CASE_STUDIES } from "@/lib/case-studies";

const PRINCIPLES = [
  {
    title: "Build the evaluation before you ask anyone to trust the system.",
    why: "An agentic system that can't show its work doesn't get adopted, no matter how capable it is.",
    evidence:
      "Golden-query sets, consensus checks, and LLM-as-judge shipped alongside the agents themselves, not after.",
  },
  {
    title: "Decide platform choices with a bake-off, not a default.",
    why: "\"Agentic\" is a decision with real lock-in. It deserves the same rigor as any build-vs-buy call.",
    evidence: "Led the competitive analysis across contenders before committing to Vertex AI and Google ADK.",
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

const MOTIF_NODES = [0, 60, 120, 180, 240, 300].map((deg) => {
  const rad = (deg * Math.PI) / 180;
  return { x: 160 + 95 * Math.cos(rad), y: 160 + 95 * Math.sin(rad) };
});

export default function Home() {
  const [featured, ...rest] = CASE_STUDIES;

  return (
    <>
      <Nav />
      <main>
        <section className="hero-section">
          <div className="mx-auto max-w-5xl px-6 hero-grid">
            <div>
              <p className="eyebrow">Priyanka Maskar</p>
              <h1 className="hero-headline mt-4 text-4xl sm:text-5xl">
                I build agentic AI systems{" "}
                <span className="accent">and the evaluation layer that makes them trustworthy enough to ship.</span>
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
            <div className="hero-motif" aria-hidden="true">
              <svg viewBox="0 0 320 320" fill="none">
                <circle className="motif-ring" cx="160" cy="160" r="130" stroke="currentColor" strokeWidth="1" strokeDasharray="2 7" />
                <g className="motif-spin">
                  {MOTIF_NODES.map((n, i) => (
                    <g key={i}>
                      <line className="motif-line" x1="160" y1="160" x2={n.x} y2={n.y} strokeWidth="1" />
                      <circle className="motif-node" cx={n.x} cy={n.y} r="7" />
                    </g>
                  ))}
                </g>
                <circle className="motif-core" cx="160" cy="160" r="22" />
              </svg>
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

            <div className="work-list">
              {rest.map((c) => (
                <Link key={c.slug} href={`/work/${c.slug}`} className="work-card">
                  <div className="work-card-top">
                    <div>
                      <p className="tag">{c.tag}</p>
                      <h3>{c.title}</h3>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div className="stat-num">{c.stat.value}</div>
                      <div className="stat-label">{c.stat.label}</div>
                    </div>
                  </div>
                  <p>{c.dek}</p>
                  <span className="view-link">View case study →</span>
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
            <h2 className="section-heading">Things I built because I needed them</h2>
            <div className="work-list">
              <div className="work-card" style={{ cursor: "default" }}>
                <div className="work-card-top">
                  <div>
                    <p className="tag">AI-native team tooling</p>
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
              </div>

              <div className="work-card" style={{ cursor: "default" }}>
                <div className="work-card-top">
                  <div>
                    <p className="tag">Personal AI project · Prototype</p>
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
