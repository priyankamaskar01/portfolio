import { notFound } from "next/navigation";
import { Nav, Reveal, Footer, BackLink } from "@/components/Site";
import { CASE_STUDIES, getCaseStudy, AGENTS } from "@/lib/case-studies";

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) return { title: "Not found" };
  return {
    title: `${c.title} — Priyanka Maskar`,
    description: c.dek,
  };
}

const SECTION_ORDER = [
  ["context", "Context"],
  ["problem", "Problem"],
  ["strategy", "Strategy"],
  ["solution", "Solution"],
  ["execution", "Execution"],
  ["results", "Results"],
];

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) notFound();

  return (
    <>
      <Nav />
      <main>
        <div className="mx-auto max-w-4xl px-6">
          <Reveal className="py-16">
            <BackLink />
            <p className="section-label mt-6">{c.tag}</p>
            <h1 className="hero-headline mt-3 text-3xl sm:text-4xl">{c.title}</h1>
            <p className="mt-4 max-w-xl text-lg leading-7 text-muted">{c.dek}</p>
            <div className="detail-stat mt-7">
              <span className="num font-mono">{c.stat.value}</span>
              <span className="label">{c.stat.label}</span>
            </div>
            {c.slug === "agentic-platform" && (
              <div className="architecture-card mt-9" aria-hidden="true">
                <p className="architecture-label">Orchestrator → 8 specialist agents</p>
                <div className="feature-visual">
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
              </div>
            )}
            <nav className="case-toc mt-9" aria-label="Jump to section">
              {SECTION_ORDER.map(([key, label]) => (
                <a key={key} href={`#${key}`}>{label}</a>
              ))}
              {c.sections.decision && <a href="#decision">The decision</a>}
              {c.sections.invite && <a href="#ask">Ask me</a>}
            </nav>
          </Reveal>

          <Reveal className="pb-20">
            {SECTION_ORDER.map(([key, label]) => (
              <div className="case-section" id={key} key={key}>
                <p className="kicker">{label}</p>
                <p>{c.sections[key]}</p>
                {key === "strategy" && c.sections.decision && (
                  <div className="decision-callout" id="decision">
                    <p className="decision-label">The decision I made</p>
                    <p>{c.sections.decision}</p>
                  </div>
                )}
              </div>
            ))}
            {c.sections.invite && (
              <div className="invite-callout" id="ask">
                <p className="invite-label">Worth a conversation</p>
                <p>{c.sections.invite}</p>
              </div>
            )}
          </Reveal>
        </div>
        <Footer />
      </main>
    </>
  );
}
