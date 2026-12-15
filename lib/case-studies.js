export const CASE_STUDIES = [
  {
    slug: "agentic-platform",
    tag: "Agentic AI in Production",
    title: "PayPal World's agentic platform, 0→1",
    dek: "A headless, agentic-first console so internal teams can investigate a transaction, a dispute, or a system issue without hopping across four other tools.",
    stat: { value: "8", label: "specialist agents in production" },
    sections: {
      context:
        "PayPal World connects global wallet participants — WeChat, UPI, and others — through a single operational layer. The Admin and Participant Portals exist because participants and internal teams asked for them, not because of a top-down AI mandate.",
      problem:
        "Investigating a failed transaction, a dispute, or a balance question meant switching across Splunk, Datadog, BigQuery, and Jira — 4–5 tool switches and 4–6 hours a day of manual context assembly, by BizOps's own account.",
      strategy:
        "Go headless and agentic-first: no custom UI, just intelligence grounded in context, skills, and hooks. Built the orchestration on Google ADK rather than a single-model chatbot, after leading a competitive bake-off against the other contenders.",
      solution:
        "An orchestrator classifies each query's intent and routes it to one of 8 specialist agents — one for each of the workflows BizOps, Risk, and Engineering were already stitching together by hand: transactions, disputes, analytics, SRE, participant directory, Jira, docs/RAG, and cases. Access is role-scoped, PII is filtered out before anything reaches the model, and every tool call is logged as an auditable event. The model routes and explains — it never touches data or APIs directly. The transaction-investigation agent — I call it Scout — is the one I point to most: give it a transaction ID and it either confirms the simple answer or runs a full root-cause pass across the same tools a person used to check by hand.",
      execution:
        "Shipped the same context/skills/hooks architecture twice: once internally for the Admin Portal, then extended outward for the Participant Portal, used directly by network participants like WeChat and UPI.",
      results:
        "In daily use across BizOps, Risk, Finance, and Network Governance since launch — next milestone is getting to 90% of eligible internal workflows running through it.",
      decision:
        "Go headless and agentic-first — specialized agents behind an API, not a custom UI or one general-purpose chatbot — and build the orchestration on Google ADK after a competitive bake-off against the alternatives, rather than defaulting to whatever was already in-house.",
      invite:
        "Happy to walk through the specific agent boundaries and what got cut from v1 — that's easier in conversation than in a case study.",
    },
  },
  {
    slug: "retrieval-evaluation",
    tag: "Evaluation & Trust",
    title: "The evaluation layer that makes an AI-built platform safe to ship",
    dek: "The layer that makes the agentic platform's answers something people can actually trust.",
    stat: { value: "3", label: "independent checks every answer must pass" },
    sections: {
      context:
        "An estimated 95–99% of the platform's codebase is AI-generated. That's an efficiency story until an ungoverned retrieval layer confidently returns the wrong thing — mapping \"latency\" to the wrong metric, or \"corridor\" to a currency instead of a payment corridor.",
      problem:
        "Speed of generation and trustworthiness of output are two different problems, and only one of them was being solved by default.",
      strategy:
        "Treat evaluation as a first-class part of the build, not a QA pass at the end. Move system prompts into the retrieval layer itself instead of hardcoding them, so grounding is explicit and auditable.",
      solution:
        "A golden-query set catches answers that drift from a known-correct baseline; a consensus check catches cases where independent passes disagree with each other; LLM-as-judge scoring layers on top of automated regression checks. No single check catches everything on its own — the combination is what closes the gap any one of them would miss — run across two separate corpora: external developer docs and internal admin SOPs/runbooks.",
      execution:
        "Answers are grounded and source-cited by design — an unsourced answer doesn't ship — which is what makes the rest of the platform usable in a regulated payments environment.",
      results:
        "Built to catch retrieval errors before a BizOps or Risk user ever sees them, rather than after.",
      decision:
        "Build the evaluation layer alongside the agents from day one — golden-query sets, consensus checks, LLM-as-judge — rather than treating it as a QA pass bolted on at the end, and move system prompts into the retrieval layer itself instead of hardcoding them elsewhere, so grounding stays explicit and auditable.",
      invite:
        "I can share specific examples of errors the consensus check caught — ask me.",
    },
  },
  {
    slug: "p2p-payments",
    tag: "Payments Infrastructure",
    title: "Instant money movement between PayPal and Venmo",
    dek: "Took PayPal-to-Venmo transfers from pilot to production, then opened the first cross-border corridors.",
    stat: { value: "$101M+", label: "moved in the first ~120 days" },
    sections: {
      context:
        "PayPal and Venmo are both PayPal products but functioned as separate wallets, with no instant way to move money between them in either direction.",
      problem:
        "Customers holding both wallets had no fast path to move their own money — a gap for a company that owns both sides of it.",
      strategy:
        "Scope precisely and ship the core flow first: I owned wallet integrations for P2P and in-store checkout across PayPal–Venmo, PayPal–WeChat, and PayPal–UPI. Online checkout was in scope for the wider program but owned by another PM — not claimed here.",
      solution:
        "Led the product from pilot to production, enabling instant, bidirectional transfers between the two wallets.",
      execution:
        "Followed the domestic launch with cross-border corridors into Canada and the UK.",
      results:
        "$101M+ in payments in roughly 120 days at a 97% success rate; Venmo-originated volume drove 60%+ of the new international P2P traffic.",
      decision:
        "Scope to P2P and in-store checkout wallet integrations first and ship that core flow — rather than taking on the full surface area including online checkout, which stayed in scope for the wider program under another PM.",
      invite:
        "The corridor sequencing and what we deliberately held back from v1 are worth a conversation — ask me.",
    },
  },
  {
    slug: "developer-platform",
    tag: "Developer Platforms",
    title: "Turning fragmented partner docs into a funnel",
    dek: "Self-serve documentation and an integration funnel that took lead-to-conversion from 22% to 55%+.",
    stat: { value: "63→20 days", label: "developer integration cycle time" },
    sections: {
      context:
        "Partner-facing documentation and process lived in pieces across GMS, Partnerships, Inside Sales, Marketing, DevRel, and engineering — nobody owned the whole developer journey.",
      problem:
        "Developers trying to integrate hit a fragmented, slow, support-ticket-heavy path instead of a self-serve one.",
      strategy:
        "Treat the documentation and the funnel as one product, owned end to end, rather than a docs project separate from a growth project.",
      solution:
        "Overhauled Connected/Managed Path documentation into a self-serve knowledge system and rebuilt the developer-portal lead-gen funnel alongside it.",
      execution:
        "Built and ran the partner developer strategy across all six functions that touch a developer's path to production.",
      results:
        "195 integrations since 2023, contributing to $1.5MM in long-tail revenue at a 73% gross transaction margin across the broader partner program — the funnel and documentation rework specifically cut integration cycles from 63 to 20 days and pushed lead-to-conversion from 22% to 55%+.",
      decision:
        "Treat partner documentation and the lead-gen funnel as one product owned end to end — rather than running them as a docs project and a separate growth project, which is how the six functions touching a developer's path had been operating.",
      invite:
        "Happy to get into which funnel changes actually moved the conversion number versus which just felt like they should.",
    },
  },
];

export function getCaseStudy(slug) {
  return CASE_STUDIES.find((c) => c.slug === slug);
}

export const AGENTS = ["Transactions", "Disputes", "Analytics", "SRE", "Participants", "Jira", "Docs / RAG", "Cases"];
