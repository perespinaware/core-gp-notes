# Road to GP: clinical topic format (approved by Peres, 6 Dec 2026)

Pilot: guides/infection/12-tuberculosis.py. Every clinical topic is rewritten to this standard.
Content must be AKT-focused and based on NICE, CKS, BNF, UKHSA, MHRA and other current UK guidance.
Check changeable facts (doses, thresholds, schedules, programme ages, statistics) against a current source while writing.

Order of sections (kit `step(n, ...)`):

- `step(0)` **The basics** (badge START HERE). Plain-English explainer for someone meeting the topic for the first time:
  what it is, what goes wrong in the body (brief pathophysiology only where it aids understanding), who gets it,
  why it matters in UK general practice (current figures if useful), a comparison table for the core distinction,
  and a **Key terms** table (glossary) for every technical term used later.
- `step(1)` **Recognise**: definitions, causes and risk factors *with the reason*, the classic presentation written
  as an exam stem, patterns/subtypes, a look-alikes table ("how to tell it apart"), red flags.
- `step(2)` **Diagnose**: criteria; scores explained component by component; each test with what it shows,
  how to interpret it, normal/abnormal values, and when *not* to test; baseline tests with the reason for each.
- `step(3)` **Manage**: a "Situation | What to do (guideline) | Why" table covering common and special situations
  (pregnancy, children, older people, CKD, comorbidity), then short explained paragraphs on treatment principles,
  follow-up and safety-netting.
- `step(4)` **Prescribe / Refer**: each drug with one-line mechanism, dose where examinable, side effects, interactions,
  monitoring and what to do; referral table with urgency; traps box.
- `step(6)` **Worked example**: one exam-style case, a flow through the four steps (no bold inside flow boxes),
  then a follow-up question table about the same patient; pearl.
- `step(7)` **One-page summary** (starts on a new page): four cards (Recognise, Diagnose, Manage, Prescribe/Refer) + one pearl.
- 10 single-best-answer questions, themes (go-back labels may mention "The basics"), ticks, pace, sources.

Target length: about 12–15 PDF pages per topic.

## Additions agreed with Peres, 8 December 2026 (apply to every guide as it is reviewed)

**Section logic (clinical topics).** Each section answers one question; a fact lives in the first section where a GP needs it and is not repeated.
- Basics: "What is this, and why does it matter?" Definition, what goes wrong, who gets it (age peaks), why it matters, the core-distinction table, key terms. In children: how it differs from the adult version. No treatment, no numbers to memorise.
- Recognise: "Would I spot it, and what else could it be?" Risk factors with reasons, the classic exam stem, how parents describe it, presentation by age band, normal variant vs disease, look-alikes, red flags, safeguarding flags. No tests, no actions.
- Diagnose: "How do I confirm it, and what does each result mean?" Criteria, scores explained part by part, each test (when, what it shows, how to read it, GP or hospital), age-specific normal values, when NOT to test, clinical diagnosis stated plainly.
- Manage: "What do I do, in which situation, and why?" Situation | What to do | Why table (severity, setting, special groups), non-drug care, advice for parents, exclusion, follow-up, specific safety-netting. Every decision point gives the threshold and the reason.
- Prescribe / Refer: drugs (first line, alternatives, one-line mechanism, BNFC dose by age/weight where examinable, formulation, side effects, interactions, monitoring, unlicensed use), referral table (trigger, to whom, urgency), notifiable diseases, safeguarding referral, traps box.

**Non-clinical topics** (programmes, law, safeguarding, processes): Basics · The rules (law, guidance, schedule or algorithm; who can do what) · Spot it (when it applies, warning signs, exam clues) · Act (Situation | What to do | Why) · Involve and record (who, how fast, information sharing, documentation, traps); then worked case, summary, 10 questions.

**Length.** Content decides length. Every topic gets the full format; stars set revision priority and question weighting, never cuts. Five-star topics run about 12–15 pages.

**Questions.** Every question carries, in plain English (short sentences, every term explained, numbers with units):
`Q(stem, opts, ans, why, lp=..., wrong={letter: reason for all four wrong options}, trap=..., go=step)`.
lp is the learning point (the one thing to remember). The PDF answer page shows the learning point box, why the answer is right, why each other option is wrong and the trap. The site shows the same wherever the explanation appears (lesson quiz, Daily Practice, Daily Review, Mistakes, Study room) via RTG_REVIEW.explainHTML. Old questions keep their short explanation until their guide is reviewed.

**Personal notes** (site only, not in PDFs): always-open box under every explanation, saves itself a second after typing stops and on leaving the box, stays editable, Delete asks first, synced privately (cgn-v1.rules).

**Review order.** Every guide is reviewed in turn, starting with Children and Young People (plan: children-plan.md).

## Applied AKT question standard (agreed with Peres, 10 December 2026)

Peres found the first Volume 1 questions were direct recall and could give a false sense of good performance. Every new question now meets this standard; the build fails a stem with no patient or practice situation (kit.py APPLIED lint).

- **A real case vignette**: age, setting (surgery, home visit, phone call, ward), history and examination or results. Recall is tested only inside a case.
- **Don't give the diagnosis away** in the stem where the task is diagnosis or next step.
- **At least two reasoning steps** (for example: recognise the pattern, then apply the threshold or rule).
- **Every distractor is correct in a nearby scenario** (another age band, another risk level, another setting), and the `wrong` explanation says so.
- **Task mix per topic** (about): 40% next step / management, 20% diagnosis, 15% investigation or interpretation, 15% prescribing (dose, drug, safety advice), 10% referral, law or ethics.
- **Data interpretation** where the topic allows: observations against age bands, blood results, CSF, growth charts, schedules.
- **High yield**: target the rules, thresholds and traps the AKT repeats (current UK guidance: NICE, Green Book, BNFC, RCUK).
- Use `fixed=True` only when the option order carries meaning (ordered numbers, schedules).
