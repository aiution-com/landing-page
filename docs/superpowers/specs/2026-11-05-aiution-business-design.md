# Aiution — Business Design

**Date:** 2026-11-05
**Status:** Draft for approval. Core assumption unvalidated.
**Author:** Shivam Maurya, with Claude Code

---

## 1. Intent

Aiution exists to help law and consulting firms in India answer one question they cannot currently answer: *where is AI being used in this firm, on what client data, under what terms, and what should we fix first?*

The business is being started to generate revenue with recurring potential. This document resolves a specific unresolved question — whether Aiution should be a services business, a SaaS product, or both — and defines the path from here to a first paying client.

### The honest starting position

**Nothing here is validated.** No firm has been contacted. The prospect list exists (10 firms, researched), the outreach tracker exists, and every row in it reads "Not contacted." The founder's doubt — "will anyone actually pay?" — is explicitly a hunch, not the result of a pitch that failed.

Every conclusion in this document is therefore a *hypothesis to test*, not a finding. Section 9 defines how each one gets tested, and what evidence would falsify it.

---

## 2. What Aiution Is

**A one-person AI governance practice for law and consulting firms in India.**

Not an agency. Not a SaaS company. Not an AI pentesting firm. The business sells expertise and accountability — a named person who will look at a firm's AI use and stand behind what they say about it.

### Why this shape

The founder's genuine, defensible advantage is knowledge of how regulated professional-services firms operate: what confidentiality means to them, how they buy, what happens under deadline pressure. That advantage is real, specific, and not replicable by a generalist consultancy or a security vendor.

It is also the reason a software-first or indie-developer strategy is a poor fit: both would spend the founder's advantage on markets that do not value it (see Section 10, Rejected Directions).

---

## 3. Goals, Non-Goals, Anti-Goals

### Goals

1. Convert a researched prospect list into a paying client.
2. Establish the audit as a repeatable, sellable, fixed-scope product.
3. Build toward remediation and re-attestation work as the source of recurrence.
4. Capture the audit process in enough detail that it can later be productized.

### Non-goals (now)

- Building an app. See Section 7.
- Selling to indie developers or individual users.
- Competing in AI penetration testing / red-teaming.
- A subscription SaaS product.
- Hiring.

### Anti-goals — what would make this a failure even if it technically works

- **Dozens of unfocused conversations leading nowhere.** Outreach must be to the researched list, not to everyone.
- **Building software before selling the service.** A quarter spent on an app that no client asked for, with no revenue.
- **Pricing below value to win the first deal.** A cheap audit sets a cheap ceiling and cannot be raised later.
- **Delivering an audit that the client experiences as a questionnaire.** If the client feels they did the work, there is no product.
- **Drifting into adjacent markets** (pentesting, general AI consulting, tooling for developers) because the core market felt slow to respond.

---

## 4. What Is Being Sold

### The product: AI Readiness & Waste Audit

A fixed-scope engagement. The client receives four deliverables:

1. **Inventory** — every AI tool in use and the workflows it sits inside.
2. **Findings** — waste (duplicate or unused spend), confidentiality exposure, control gaps.
3. **Priorities** — three ranked improvement opportunities, with reasoning.
4. **Roadmap** — a practical 90-day plan for the first workflow to improve.

### What they are actually buying

Not documents. They are buying a **defensible answer** to "are we exposed, and what do we do first" — signed by a named person they can point to. That signature is the product. No internal tool provides it, which is precisely why the firm cannot simply build this themselves (Section 6).

### The three worries that open the conversation

Used one at a time, matched to the firm. Never as a list.

1. **Confidentiality exposure they cannot currently see.** People use AI on client work; the firm has no real inventory of which tools, on what data, under what terms.
2. **DPDP Act obligations landing on AI workflows.** Consent, purpose limitation, breach notification — and the unresolved question of whether attorney-client privilege shields any of this processing.
3. **Spend with no visibility.** Overlapping tools, unused seats, no single owner.

### Positioning against the nearest comparable

Astra Security (`getastra.com/pentesting/ai`) sells adversarial testing of AI systems to CTOs/CISOs at AI-*building* companies: prompt injection, RAG poisoning, MCP path traversal. 8–15 business days, $5,000–$50,000+, deliverable is a pentest report and a verifiable certificate.

Aiution is a different exam:

| | Astra | Aiution |
|---|---|---|
| What is examined | The AI system's security | The firm's AI *usage* and governance |
| Who buys | CTO / CISO at an AI builder | KM lead, practice partner, ops lead at an AI consumer |
| What they buy | Insurance / risk transfer | Clarity and a decision |
| Recurrence | Continuous (software changes) | Per-engagement, then remediation |

**Useful borrowings from Astra:** their named 5-stage process with a duration and a defined artifact at the end, and their certificate as a marketable output. The latter is the seed of Aiution's own recurring product (Section 5).

**Explicit caution:** do not drift into their market. It is crowded and credential-heavy, and Aiution's real advantage would go unused there.

---

## 5. Revenue Model

### The honest correction

An audit is **one-time per engagement**. Forcing it into a monthly retainer is how you end up selling something nobody renews. Recurrence has to be designed honestly or not at all.

The revenue path, in sequence:

1. **Audit** — entry product, one-time, fixed fee. This is the wedge.
2. **Remediation** — the natural continuation. The firm had six findings; they fix two; four remain. This repeats *per client*, driven by the audit's own output rather than by a renewal date. This is the primary near-term source of continuing revenue.
3. **Ongoing compliance operations** — optional, later, only after two delivered engagements have earned trust. Monthly control checks as regulation and tool spread move. The only true retainer, and not to be sold early.

### The long-term recurring asset: re-attestation

A standard "AI usage reviewed" attestation that a firm can show a client who asks. This is the closest thing to a moat identified in this design.

It is not available now. It requires (a) completed audits, (b) a methodology that reads consistently, and (c) market recognition of the standard. If achieved, it recurs annually and by design — tools change, regulation moves, and the attestation requires refresh.

### Pricing

**Model: fixed-scope, fixed-price, with a defined ceiling.** Example framing: "up to X people, up to Y tools; additional scope quoted separately."

Why fixed: it closes faster and is easier to explain. The ceiling is what protects against the scope blowout that fixed pricing otherwise invites.

Why not per-firm scoping from the start: slower to close, and the founder cannot yet estimate reliably.

**What "5-day" means.** Five working days of *effort* — roughly 35–40 hours. Not five calendar days. In real time it spreads over two to three weeks, because the audit depends on client access, documents, and interview availability. The website's "FIVE-DAY REVIEW" is marketing language; internally it must be understood as effort, or the first engagement will disappoint.

The five days break down roughly as:

| Phase | Effort |
|---|---|
| Inventory — tools, location, owners | 1–1.5 days |
| Findings — waste, exposure, control gaps | 1.5–2 days |
| Priorities and roadmap | 1–1.5 days |
| Interviews and working session | ~1 day |
| Write-up | ~1 day |

This holds for roughly 200 people / four tools. An 800-person firm with widespread shadow AI does not fit — which is discovered at Stage 3, *before* quoting. **Price the audit you found, not the audit you advertised.**

---

## 6. Why They Cannot Easily Build This Themselves

The founder asked for the product to be hard enough to build in-house that firms buy instead. The correct place for that moat is *not* the integration.

**What is not defensible:** read-only API access to a firm's Microsoft or Google AI tenant. Any competent IT team can wire that up.

**What is defensible:**

1. **Interpretation** — what a finding means for *this* firm's regulatory exposure and client obligations.
2. **Standard** — a repeatable methodology, so the audit reads the same way every time and is defensible to a client or a regulator.
3. **Benchmark** — what comparable firms do, and what "normal" looks like.
4. **Accountability** — a named person who says "this is the right call." No internal tool can provide this, and it is the real product.

Firms do not pay for software that reports the contents of their own systems. They pay for someone to say what it means and to stand behind it.

---

## 7. The App Question

**Decision: no app now. Revisit after three completed audits.**

### Reasoning

The founder has no picture of what the app should be. That is not a failure of imagination — it is accurate. The inputs required to specify it do not exist yet.

Building now would mean guessing at all four of:

- what inputs firms will actually provide (spreadsheet, API access, verbal list)
- which step is genuinely repetitive versus which needs human judgment
- what the report must look like to be accepted
- where errors originate

Those four answers *are* the product spec, and every one of them comes from doing the work by hand.

### Two further reasons

**An app is a liability before it has clients.** It costs money to host and maintain, and it creates a security surface that must be answerable for. Aiution sells confidentiality to firms that self-host specifically to avoid third-party exposure. Being "the AI governance guy with an unvetted app" is worse than being "the AI governance guy with a methodology."

**The app is a margin play, not a revenue play.** It does not win clients; it makes the fourth audit cheaper than the first. Gross margin is optimized after revenue exists.

### What happens instead

1. **Now** — outreach, calls, close audit #1, deliver it manually with spreadsheets and documents.
2. **After #1** — record what was tedious. Do not build; just record.
3. **After #3** — the repetition is now visible and provable. Build the one thing that removes it.

**Expectation:** the eventual app is most likely smaller than imagined — probably a report generator or a collection tool, not a platform. Neither one replaces the founder; both make the founder faster.

### Required now: light process capture

If the first audits are not documented as they are performed, the pattern will not be visible later and productization restarts from zero. Capture steps and decisions as they happen. No tooling required.

---

## 8. How a Client Is Won

The sequence. Note that the audit is named at Stage 4, never earlier.

### Stage 1 — Outreach email

**What is being sold: a conversation. Not the audit.**

If email one sells the audit, the recipient must evaluate a purchase in order to reply. Most will not. If it sells a 20-minute conversation about something they already worry about, replying is cheap.

Structure (~120 words):

1. **Why them** — something specific and true (a public AI initiative, a sector signal, a hiring signal). Proves it is not a blast.
2. **The worry, named plainly** — one sentence, in their language, framed as a question rather than an assertion.
3. **What Aiution does, in one line** — "I help firms get a clear picture of where AI is in use and what's exposed." Not "audit." Not "governance framework."
4. **The ask** — 20 minutes. Low commitment, no deck.
5. **Who you are** — one line. A practitioner, not a vendor.

**Deliberately omitted from email one:** the word "audit" (it sounds like a purchase, and it sounds like something their IT team could do), and any attachment.

**Falsifiable prediction:** this email produces at least one reply from five sends.

### Stage 2 — First call

**Correct the central assumption:** they will share almost nothing, and that is correct behaviour rather than resistance. The founder is an unknown outsider asking a law firm about client-data handling. The first call establishes that he is safe to talk to.

Expect: generalities, questions about what he has seen elsewhere, and tests of whether he understands their world. Passing leads to a second conversation with the person who actually knows — KM lead, IT, or a practice partner.

**Expect detail to arrive over two to three conversations, not one.**

**The ask on this call is small:** a short conversation to see whether there is something worth looking at.

The strongest version of this call is *not* interrogation. It is: "Here is the pattern I keep seeing at firms like yours — does that match?" They correct him. Their corrections are the information, volunteered rather than extracted.

### Stage 3 — Detail with the inside person

Where real detail arrives: tools, owners, what is approved, what is shadow.

**Format is call, email, or both.** In practice it is usually a call plus a document exchange — a tool list, an AI policy draft, a vendor contract. If they would rather send a spreadsheet, take the spreadsheet: faster and more accurate than memory.

### Stage 4 — Priced proposal

**Only now is the audit named and priced.** Quoting earlier means guessing at scope, and guessing low.

**It is a proposal, not a number.** One page: scope, deliverables, timeline, price, and what is required from them. A bare price invites haggling; a defined scope invites a yes.

Do not send it from the conversation the information was gathered in. Take a day and send it deliberately.

### Stage 5 — Delivery

Manual. Spreadsheets, documents, interviews, a written report. Process captured as it happens (Section 7).

---

## 9. Validation Plan — How This Gets Tested

The entire design rests on untested assumptions. Each is stated with what would falsify it.

| # | Assumption | Test | Falsified if |
|---|---|---|---|
| 1 | Firms will reply to a specific, worry-led outreach email | Send 5 | Zero replies from 5 sends |
| 2 | The buyer is a KM/practice/ops lead | Ask on the call who owns AI decisions | Buyer is uniformly IT/security only |
| 3 | Firms will pay for an audit rather than build in-house | Quote at Stage 4 | They consistently say "we'll do it internally" |
| 4 | Fixed-scope fixed-price is acceptable | Quote that way | Every conversation demands custom scoping |
| 5 | Remediation is a real continuation | Ask after delivering #1 | Clients treat the audit as terminal |

**Critical:** assumptions 1 and 3 are the ones that decide whether this business exists. Both are answered by outreach, at a cost of roughly an hour. There is no substitute for this, and no further design work reduces the uncertainty.

**The founder's stated doubt ("nobody will pay") is a hunch that has never been tested.** A failed pitch yields data. This document yields none until it is acted on.

---

## 10. Rejected Directions

Recorded so they are not re-litigated.

### Self-serve SaaS audit tool

Rejected as a first move. It is an attempt to answer "will anyone pay" without asking anyone. Also fails commercially: the stricter a firm is about confidentiality, the less willing it is to put its tool inventory into a third party's app — so the best-qualified clients are the least likely to use it.

Revisitable after three audits, as an internal delivery tool. Not as a standalone product.

### Indie developer / individual developer market

Rejected. It misallocates the founder's only real advantage — knowledge of regulated professional-services buyers — onto a market that does not value confidentiality, is price-sensitive, and will use a free tool.

The stated rationale ("learn how they work, then upsell to enterprise") does not hold: indie developer workflows teach nothing about law-firm governance. It would produce the wrong lessons faster.

### AI penetration testing

Rejected. Competing against established security vendors (Astra and similar) on credentials and engineering capacity, with none of their advantages and none of the founder's. Adjacent, not the same business.

### Subscription SaaS / monthly retainer as the initial offer

Rejected. An audit is a project. Selling recurrence before delivering the project produces a retainer that is not renewed.

---

## 11. Open Decisions

Carried forward. These do not block outreach.

1. **Actual price point** for the fixed-scope audit. Not set. Should be informed by what Indian law firms pay for comparable governance or compliance work. Deliberately not guessed here — guessing low anchors the whole business low.
2. **The scope ceiling numbers** (how many people, how many tools) that define "fixed scope."
3. **The audit's own standardized template** — the artifact that eventually becomes the product. Starts as a working document from audit #1.
4. **Whether the re-attestation product is viable** — cannot be assessed before audits exist.
5. **Ownership of the DPDP privilege question.** The unresolved legal question (does attorney-client privilege shield AI processing from DPDP obligations) is currently a conversation opener. Whether it becomes a service line depends on what firms say.

---

## 12. Immediate Next Steps

In order.

1. **Choose the first firm** from the researched list of ten.
2. **Identify the route in** — a name to address, or a mutual contact to reference.
3. **Send email one.** One firm. Then four more.
4. **Take the calls.** Expect generalities; do not push for detail.
5. **Get to the inside person.** This is where the audit becomes scoped and sellable.
6. **Scope and price the first audit** — fixed, with a ceiling.
7. **Deliver it manually, capturing process as it happens.**

Steps 1–3 are the only ones that matter until one of them produces a reply.

---

## 13. Constraints

- **One person.** No delivery capacity for parallel engagements. The second audit sells before the first finishes at your peril.
- **No case studies yet.** The homepage references anonymized case studies; there are no completed engagements behind them. Do not overstate this on a call — in a market that runs on trust, being caught inflating credentials is terminal.
- **India-specific regulation.** DPDP Act, 2023 is the regulatory hook. Bar Council of India guidance on AI is under discussion but not issued.
- **Existing website.** Astro site at `/Users/shivam-mac/landing-page` already carries the audit offer and service lines. No rebuild needed; the copy is aligned with this design.
- **Uncommitted work.** The prospect research, sample deliverable component, and site edits are currently uncommitted in the repository.

---

## 14. What Is Left to the Builder

This document defines a business, not software. If an app is built after audit #3, the builder will need:

- the actual audit inputs observed across three engagements
- the steps that proved repetitive
- the report structure clients accepted
- the error patterns encountered

None of that exists yet, by design. Nothing should be built from this document alone.
