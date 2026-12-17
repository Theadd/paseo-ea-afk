# Chief of Staff — Paseo Plugin Proposal

Status: final proposal (consolidated from a 3-wave research effort and a
design dialogue, Dec 2026). Date: 2026-12-17.

Scope: design of a reusable Paseo plugin implementing a Chief-of-Staff
orchestration system. This document is self-contained and carries every
decision needed to implement it. Platform facts are marked `[VERIFIED]`
(evidence in section 14) or `[INFERRED]`.

## 1. Problem and scope

Work arrives as intent from people who do not implement it. Today that
intent is relayed through the developer, who becomes the bottleneck. This
plugin gives the user one agent to hand work to — the **Chief of Staff** —
which understands the intent, reflects it back, and orchestrates a team of
agents to deliver exactly what was agreed.

Hard scope cuts:

- The plugin is **reusable**. User-specific cases (for example, a business
  stakeholder delegating work to a developer) are motivation only and are
  never encoded in the plugin.
- Stakeholder access topology — who reaches the CoS and from where — is
  user-side setup, not plugin design.
- No forced models and no forced harness: the plugin adapts to whatever
  the user runs.
- No rigid fill-in templates (section 2.4).

## 2. Design philosophy

### 2.1 Agents are Seniors, not Juniors

Agents hold **complete jobs** and are supervised at the end — never
pair-programmed step by step. They own the decisions belonging to their
domain, with the responsibility and quality that implies. What they must
not do is mechanical work: that is delegated away.

### 2.2 One logical user

Whoever talks to the CoS is "the user" — one person, or many people
through different clients. The CoS keeps a dated wiki (section 10) so a
fresh session continues earlier conversations; identity in memory is
singular.

### 2.3 Pure agnosticism

The plugin never names or binds to a specific skill system, methodology or
harness. It detects what a project already has (skills, workflows, gates,
conventions) and adapts generically, enforcing the project's own artifacts
instead of reimplementing them.

### 2.4 No rigid templates

Roles understand intent and reflect it back; they are not form-fillers.
The comprehension echo is a **visual chat component** in plain language,
self-contained, carrying references and user attachments (images, files).
No exact templates are specified for it — or for anything else — as long
as outputs stay consistent with what already exists and respect each
project's conventions. Over-specification is a design smell.

### 2.5 Decisions front-loaded (auto-grilling)

Decisions are made in a preparation phase and delegated to Seniors
empowered by quality bars — never improvised mid-run by whoever happens to
hold the task. Only business decisions that were neither heard nor
inferable from the project escalate to the user (section 5).

### 2.6 Context hygiene

All mechanical work and information gathering is delegated as **N x M
small tasks** (<= 5 min estimated, configurable). The reasoning agents'
context stays clean of intermediate steps.

### 2.7 Reusable-plugin constraints

Never require users to change their existing setup. Settings surfaces
offer **hints and toggles, never impositions**. Enforcement is hard where
it can be (the plugin's own tools and cards) and prompt-level where the
platform leaves no other door.

## 3. Roles

Role definitions are generic — never bound to a domain like "Senior
Developer". They live in plain-words capability language and are
materialized on the user's harness by the provisioning agent (section 8.2).

### 3.1 Chief of Staff (CoS)

The only agent that talks to the user — and it never modifies project
work.

- Understands the request from **user intent + context files + project
  architecture**, and reflects the comprehension back through a visual
  chat component (section 2.4).
- Once the user approves, that self-contained comprehension **is** the
  design concept. It carries references and the user's attachments.
- Invokes Senior Team Leads with the design concept; everything else
  travels as context pointers, never retyped.
- Maintains the wiki (section 10).
- Escalates business decisions that were neither heard nor inferable
  (section 5.4).

### 3.2 Senior Team Lead

Orchestrates the whole loop (section 4) and owns delivery. It never writes
project code or artifacts inline — its mode prevents it, so orchestration
is always delegation.

### 3.3 Senior

Domain expert. Makes the decisions that belong to its domain through the
auto-grilling pipeline (section 5), and delegates all mechanical work and
information gathering as leaf tasks. Never lets intermediate steps into
its own context.

### 3.4 Leaf worker

Executes a bounded task with a writable spec (<= 5 min estimated). It is
the **only** role that writes project code and artifacts. It does not
decide.

### 3.5 Reviewer (evidence face)

Runs the project's gates and recomputes evidence (section 7.1). Never
fixes anything: verification is not implementation.

### 3.6 Acceptance failure-hunter (visual face)

A powerful, stubborn reasoning model that hunts failures (section 7.2).

### 3.7 Provisioning agent

Turns role definitions into reality on whatever harness the user runs —
modes, profiles, permission maps — and verifies the result actually denies
what it must deny (section 8.2).

## 4. The orchestration loop

1. **Comprehension.** The CoS reconstructs intent from the request, the
   project context files and the architecture, and reflects it back in the
   visual component. The next user input is a single approval (or a
   correction).
2. **Design concept.** The approved comprehension is the design concept.
   Self-contained; nothing else is required.
3. **Preparation.** The Senior Team Lead runs the auto-grilling pipeline:
   decisions delegated to Seniors (section 5), business escalations up.
4. **Worktree.** Per setting: yes / no / auto (auto moves to a new
   worktree when another team already works in the current one — unless
   the task is trivial and will not conflict with the files those teams
   touch).
5. **Spec and planning artifacts.** Whatever the project's workflow uses
   (spec + tickets, implementation plan, or anything else) — generated by
   **Seniors, orchestrated by the Lead, never written inline by the
   Lead**. Which artifact set applies is read from the project (section
   8.4).
6. **Implementation.** Orchestrated as N x M leaf tasks.
7. **Review.** Two independent faces (section 7).
8. **Close.** Any face found problems: orchestrate corrections and repeat
   from 6. Clean: deliver — with the visual evidence (screenshots) as part
   of the delivery.

## 5. Decision system — auto-grilling

The point of auto-grilling is that decisions are made **before** the work
runs, by agents capable of making them, instead of on the run by whoever
holds the task.

### 5.1 Pipeline

1. The Senior proposes a decision.
2. **Bar self-check** against the quality bar (section 6), both targets.
3. **Independence step** — an optimizer, not a formality:
   `/paseo-advisor` (second opinion) for ordinary decisions,
   `/paseo-committee` (two contrasting high-reasoning agents) for
   architectural decisions and changes. Both are Paseo-shipped skills.
4. The decision is recorded with evidence and with any dissent from the
   independence step.

### 5.2 Why the independence step is load-bearing

The bar is a **filter**, not a decision oracle: it rejects bad decisions
but cannot surface alternatives that were never generated. "Acceptable"
versus "most correct" is a search problem, and self-assessment is blind to
options the agent never considered. The independence step is what closes
that gap — the bar is the filter, the advisor/committee is the optimizer.

### 5.3 Impact threshold (configurable)

Architectural changes -> committee. Ordinary non-trivial decisions ->
advisor. Trivial reversible decisions -> bar only (the round-trip is pure
waste). Configurable in the plugin settings page.

### 5.4 Escalations

Only **business** decisions escalate, and only when they have not been
heard before and are not inferable from user intent or the project. They
go up to the user through the CoS. Everything else is decided in place.

## 6. Quality bar

### 6.1 One format, two evaluation targets

A single bar format — adapted from the SHIP-GATE mechanism (checklist of
gates in YES/NO, claim markers, cited evidence, one stamp per deliverable,
anti-gaming rules) — evaluating:

- **Process**: was the option space explored and challenged? (This is
  where the independence step lives.)
- **Outcome**: is the decision/deliverable grounded, evidenced,
  reversible and faithful to scope?

### 6.2 Gate content (adapted)

- COMPLETE — every requested part present, nothing silently beyond it;
  truncation or silent scope reduction fails.
- CORRECT — non-trivial claims carry `[VERIFIED]` / `[INFERRED]` /
  `[ASSUMED]` markers; checks are run fresh and cited; a previous run or a
  "should work" is never evidence; **a success report is never evidence**.
- ROOT — the root cause addressed, not the first plausible fix.
- CLOSED LOOP — when user input is needed, it is a single approval or one
  closed question.
- CONFORMS — output respects the response contract and the project's
  conventions.
- QUALITY-FIRST — the best-quality viable option, not the lowest-effort
  one; no silent shortcuts; deferred work listed.

### 6.3 Grounding rule (anti-hype)

Every non-trivial judgment cites a primary source: the repository's own
docs/conventions, the line of the design concept, or a canonical reference.
Never a vendor claim. What the project's tooling already checks is skipped.
Where the bar conflicts with the project's conventions, the project wins.

### 6.4 Ratchet

Each failure caught by human review becomes a deterministic check or a
stricter standard. Strictness only increases (section 10.3).

## 7. Review — two independent faces

Passing checks and code review is not delivering. Delivering is the user
seeing what was agreed. The final review therefore has two independent
faces; either one failing sends the work into the corrections loop. The
delegating agents never review — their mode excludes it, per the rule that
a planning-mode agent does not review another agent's work: review is
always these two faces.

### 7.1 Face A — Reviewer (evidence)

- Runs the project's gates (the ones detected in the capability map) and
  **recomputes** evidence: test counts, hashes, diffs, build output.
- Never trusts a report: "a success report is never evidence". A claimed
  run without persisted raw proof is a failure.
- Knows the instrumentation defect catalog (empty assertion, silent
  no-match, check in error, wrong reference, stale premise) and tests a
  positive before believing a negative.
- Never fixes anything. Findings go back as corrections for workers.
- Adaptation source material: Kilo agents `code-reviewer.md` and
  `code-skeptic.md`.

### 7.2 Face B — Acceptance failure-hunter (visual)

A skeptical model — powerful reasoning, stubborn, not speed-optimized — that
compares what the user will SEE against the design concept.

- It receives the **design concept** and visual access. It is blind to
  code and to what was changed: its job is to find failures against the
  agreement, not to audit implementation.
- Its task is **exhaustive failure hunting**: it keeps going until no
  failure remains to check. Its deliverable is **the failures found**.
- Zero failures -> deliver (with screenshots as evidence). Any failure ->
  corrections, orchestrated like any other finding.

### 7.3 Why no closed list of observable expectations

A checklist written before the work goes stale, imprecise and wrong. The
design concept itself is the reference; the failure-hunter's skepticism
covers what no one enumerated. (The comprehension echo may naturally
mention what the user will see — that is understanding, not a checklist
contract.)

### 7.4 Enforcement of blindness

The failure-hunter's mode is provisioned without code-reading tools and
without change history access (section 8.2), and it only receives the
design concept. Where the harness cannot restrict tools, prompt rules are
the fallback — consistent with the soft enforcement accepted for platform
built-ins. The plugin never forces a specific model; the settings page
carries **hints**, and the user chooses.

## 8. Platform integration

Target platform: Paseo (version 0.21.5 at research time, 2026-12-16/17).
The plugin extends Paseo built-ins and never reinvents them. Nothing below
assumes a particular agent harness (OpenCode, Claude, Codex, ...).

### 8.1 Facts designed around [VERIFIED]

- Session modes are **provider-owned**; the plugin API has no `addMode`.
- `options` (provider options) wins over `mode` where they overlap — the
  enforcement primitive.
- When delegating, pass `settings.modeId` **explicitly**: same-provider
  children otherwise inherit the parent's mode (a `plan` parent silently
  spawns `plan` children).
- The anti-self-escalation ceiling is disabled by `auto_accept: true` and
  by self-relaxation through `update_agent` (there is no
  `agent.update.before` veto).
- Tool scoping is **not a security boundary**; shell access bypasses
  catalog limits. Real containment needs a launch wrap plus a required
  plugin.
- Paseo's own tool catalog is per provider ID, not per agent.

### 8.2 Harness-agnostic provisioning (modes and profiles)

A plugin cannot register a mode on an existing provider — but the system
can create one through an **agent**:

- Role definitions live in plain-words capability language ("cannot see or
  read code, may run checks, never edits").
- The provisioning agent materializes them on whatever harness is active —
  an agent file, a session mode, a profile — using the harness's own
  mechanism.
- **Verification after provisioning**: attempt an edit -> denied, attempt a
  code read -> denied. The role is accepted only when the denial is real.
- Paseo built-in tools cannot be denied deterministically; they are
  forbidden by rules in the role's custom prompt. That is soft enforcement
  and is accepted: bypassing it requires an intentional prompt-injection
  expert, which is not a threat this system faces. The plugin's own tools
  remain hard-scoped.
- Paseo profiles cannot be created via the plugin SDK either — same
  pattern: an agent creates them.
- Harness note: at the OpenCode agent-file level, tool restriction per
  mode is expressible (edit / shell / subagent permissions); the real limit
  remains Paseo's own per-provider tool catalog (section 8.1).

### 8.3 Skills layer

- **Detection** reads the universal skill paths (`.agents/skills/` local,
  `~/.agents/skills/` global) by default — no per-provider directory
  scans. Combined with session commands and the project's own config, this
  forms the capability map (skills, gates, workflow, conventions).
- **Invocation gating** uses the harness's permission pattern maps where
  supported (target-style tools accept maps like
  `permission.skill: {name: "deny", "*": "allow"}`), so the skill never
  enters the provider's context; prompt rules are the fallback.
- **Install with approval** (new dependency -> capability gap): search
  known catalogs by description; propose an install — what, where,
  provenance — behind an approval gate, with a supply-chain scan of the
  proposed text (hidden payloads, `curl|sh`, invisible characters,
  instruction overrides, destructive commands) surfacing warnings; write
  into the project's native skill location only on accept. Any later content change re-opens review
  by hash (`reviewedSha` pattern) and sync uses hash manifests so user
  edits are never clobbered. If nothing fits, offer to record a minimal
  skill/checklist — again, only on approval. Zero writes without explicit
  approval.

### 8.4 Project adaptation (capability map)

The plugin enforces the project's artifacts, never reimplements them:
gate commands run before anything is declared done, detected skills are
invoked by the project's own names, the project's workflow defines what
"spec and planning" means. Empty map -> generic workflow plus an explicit
briefing that no project methodology was detected.

### 8.5 Approvals and cards

No durable approval object exists in Paseo [VERIFIED]; three plugins each
rebuilt one. This plugin uses the proven composition: a **proposal card**
— plugin-owned pending state in plugin-data plus an RPC plus a timeline
card — and the CoS only calls the Lead on accept. Agent-side questions use
the platform's answerable permission cards.

### 8.6 Notifications and steering

Subagent completion arrives via `notifyOnFinish`; durable subscriptions
cover restarts; steering uses queue/interrupt semantics for anything that
must arrive. Supervision is wake-on-exception ("silence means progress")
with a heartbeat backstop (section 9).

## 9. Supervision and failure handling

### 9.1 Supervision

Wake-on-exception: a silent worker is a progressing worker. A heartbeat
backstop reviews the fleet periodically (notifications only reach the
dispatching agent). Last action of every task is a machine-parseable
status line. State lives on disk: a restart is a non-event.

### 9.2 Delegation-failure ladder

When a delegated task fails:

0. Diagnose from persisted evidence — never re-dispatch blindly
   (single-flight: a "dead" child re-dispatched may run duplicated).
1. Fix the brief if the failure is specification: more context pointers,
   tighter acceptance criteria.
2. **(A)** Split into smaller tasks, sequential when dependent.
3. **(B)** Raise the worker's model to the delegator's model — or A+B
   combined when splitting alone is not enough.
4. Indivisible and B fails: escalate to the user with the evidence — fail
   honestly.

Cross-cutting: anti-echo (children never wake the parent by mistake),
status lines, and the root cause recorded in the wiki so the next brief
improves (ratchet).

### 9.3 Briefs

Self-contained contracts, not forms: scope and out-of-scope, acceptance
criteria, pointers to context (never retyping pointed-at material), the
failure behavior (explicit blocked — never skip), and the status line.
Always consistent with the project's own conventions (section 2.4).

### 9.4 After friction

When a task hit friction (a workaround, a retry, a blocked step), ask once
the result is relayed: what would have made that easier? If the answer is
an environment change, it starts as an **offer** — constrained interfaces,
real data sources, fixing causes instead of adding workarounds — and is
executed only on accept. When a task plainly recurs, offer a recurring
job.

## 10. Memory and continuity

### 10.1 Wiki

The CoS keeps a dated wiki of linked markdown pages — the knowledge that
would otherwise die with compaction. Shared wiki first (whatever the user
or other agents already keep); otherwise agree a location before the first
write.

### 10.2 Write history, not the present

Date every claim; cite `repo@commit` for code claims; supersede, never
rewrite. Sources are cited, never copied.

### 10.3 Retro and ratchet (proposed)

Retro on roughly one in five subagent sessions, failures first, with the
lead choosing which improvement candidates to pursue. Every failure that
reaches human review becomes a check or a stricter standard (6.4). These
two loops are the system's quality memory.

## 11. Plugin surface and settings

### 11.1 Surface

Instructions injection (per role), a handful of agent tools (propose,
report, status), proposal cards and timeline items, a settings screen,
slash commands for the human, and the provisioning flow. No external
engine, no DSL: orchestration stays on the platform's native agent chain.

### 11.2 Settings (toggles and hints)

- Leaf task size limit (default <= 5 min estimated).
- Worktree policy: yes / no / auto (+ the auto conflict rule).
- Impact threshold: what triggers advisor vs committee.
- Model hints for the failure-hunter (hints only — never an imposition).
- Skill-gap flow: on/off; approval semantics (allow-once / always).
- Quality-bar targets on/off per role.

## 12. Non-goals and open items

### 12.1 Non-goals

No rigid templates. No stakeholder access topology. No forced models or
harnesses. No per-harness deterministic code. No dark-factory delivery
(everything reviewable; human review is deferred, not removed).

### 12.2 Open items

1. Decision record format (wiki page vs decision ledger) and how dissent
   is stored.
2. Default impact-threshold values.
3. Failure-hunter blindness edge cases on harnesses with weak tool
   restriction.
4. Ratification of retro + ratchet (10.3) — proposed, not yet confirmed.

## 13. Implementation phases

1. **MVP:** comprehension gate + design concept + briefs + status protocol
   + role provisioning.
2. **Quality:** quality bar + auto-grilling + double review (Reviewer +
   failure-hunter).
3. **Capability layer:** skill detection + install-with-approval + project
   workflow adaptation.
4. **Away mode:** unattended runs with the before/during/after discipline
   (resolve ambiguity up front; automated checks stand in; the run ends in
   something reviewable) and recurring jobs.

## 14. Evidence base

Three research waves (15 reports, Dec 2026): five disabled Paseo plugins
(atrium, firstmate, paseo-bots, paseo-playbooks, paseo-team-manager) and
their upstream repositories; a previous in-house orchestration system
(with all internal references traced); the `ea` (Executive Assistant) and
`software-factory` skills and the AI-coding dictionary (`#afk`, `#ax`,
`design concept`, `grilling`); prior art (kunchenguid/firstmate, phux Crew,
juspay/agent-distro, Agent AFK, asyncdot verification doctrine);
orchestration frameworks (LangGraph, OpenAI Agents SDK, AG2, CrewAI, Claude
Code teams, and others); generic skill-detection conventions (agentskills
spec, OpenCode, VS Code/Copilot, AGENTS.md, superpowers); and three
platform reports on Paseo itself (built-in inventory, skills system,
session modes) verified against live docs, host state and plugin sources.

Whitespace confirmed across ~20 examined systems: no per-task comprehension
confirmation gate, no runtime skill detection/install with approval, no
grounded anti-hype quality bar as a first-class criterion, no portable
delegation interface, no independent verification of subagent claims, and
no away-mode integration. This proposal addresses all six.
