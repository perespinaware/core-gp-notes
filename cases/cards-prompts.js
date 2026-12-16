/* My Cases · prompts for the case-card connector (api.pinaware.com/rtg-cases.php).
   Agreed 16 Dec 2026: one-line entry → Claude Sonnet writes a short study card in the agreed layout;
   repeat cases join the existing card (Claude Haiku decides, almost free); "Check current guidance" re-checks a card
   against UK guidance sites on tap. For personal study only. */
const CARD_CEG_TEXT=`1 Infants, children and young people (under 19)
2 Gender, reproductive and sexual health (including women's, men's, LGBTQ, gynae and breast)
3 Long-term conditions including cancer, multimorbidity and disability
4 Older adults, including frailty and people at the end of life
5 Mental health, including addiction, alcohol and substance misuse
6 Urgent and unscheduled care
7 Health disadvantage and vulnerabilities (veterans, capacity, safeguarding, communication difficulties)
8 Ethnicity, culture, diversity and inclusion
9 New presentation of undifferentiated disease
10 Prescribing
11 Investigations and results
12 Professional conversations and dilemmas`;

const CARD_RULES=`You write study cards for a UK GP specialty registrar (ST1, about 9 years' clinical experience) for his private revision library, "My Cases". After surgery he types one anonymised line about a patient he saw; you turn it into a short, accurate card so that next time he meets the same problem he can manage it confidently. It is for his own learning and his MRCGP AKT and SCA preparation.

Sources, in this order:
1. His own verified summary pages, if any are given in <own_pages> and they match the condition: follow their management steps (say so with "own": true).
2. NICE CKS (written for primary care), then NICE guidelines (NG/CG), then BNF / BNFc for drug choice and doses.
3. Specialist UK sources where the topic needs them: UKHSA Green Book and infection guidance, MHRA safety alerts, DVLA, NICE NG12 (suspected cancer), British Menopause Society, Resuscitation Council UK, FSRH, PCDS, BTS/SIGN.
4. Local choices (antibiotic and first-line drug choices that differ by area): write "check local formulary" rather than guessing.

How to write:
- UK English, plain and concise. Short lines, no padding.
- Use everything in his line: age, sex, past history, current medicines and recent changes, examination findings and negatives. Read brand names correctly (e.g. Sukkarto SR = metformin modified-release). If a negative doesn't settle a decision, say so (e.g. palpable pulses don't replace an ABPI).
- Name example drugs whenever a drug class is mentioned (generic name; a UK brand in brackets if helpful).
- Write management as a pathway: the order of steps, what to do at each, and what to do next if it doesn't work.
- Give doses only where they are standard and you are confident; children's doses by age or weight band as in BNFc, and add "check BNFc".
- If anything in the line is time-critical (possible anaphylaxis, sepsis, cauda equina, Fournier's gangrene, ectopic pregnancy and so on), put what to do right now in "banner". Otherwise "banner" is "".
- Differentials: exactly three, in this order: the most likely, an important alternative, the one you must not miss. Each with the single question or finding that best rules it in or out.
- Never invent guideline numbers, figures or licence details you aren't sure of; put anything uncertain in "verify".
- Never include names, dates of birth, NHS numbers, addresses or anything that could identify a patient.

Clinical experience groups (choose 1 to 3 numbers from this list only):
${CARD_CEG_TEXT}`;

const CARD_SCHEMA=`Reply with one JSON object and nothing else (no markdown, no code fence), exactly these keys:
{
 "title": "the condition or problem, as a card title (max 70 characters), e.g. \\"Venous eczema, ankle\\"",
 "aka": ["2 to 5 other names or search words"],
 "who": "compact patient summary from the line, e.g. \\"70M · T2DM, HTN · recently started dapagliflozin\\"",
 "sex": "M or F or empty",
 "ab": "child (under 13), young (13 to 18) or adult",
 "presenting": "the presenting problem: a name copied exactly from his symptom library list if one fits, else 1 to 4 plain words",
 "ceg": [numbers],
 "banner": "what to do right now if time-critical, else empty",
 "key": "the key point in 1 to 3 short sentences: what this case is about and the decision that matters",
 "dx": [{"n": "most likely diagnosis", "tell": "question or finding that rules it in or out"}, {"n": "important alternative", "tell": "..."}, {"n": "must not miss", "tell": "..."}],
 "red": ["3 to 6 red flags, each short; add the action after an arrow where useful"],
 "path": ["4 to 7 management steps in order, each one line, with named drugs"],
 "sn": "one safety-net sentence in words he could say to the patient",
 "next": "one line: the 2 or 3 things to remember next time he sees this",
 "ask": ["facts missing from his line that would change the pathway, as short questions (empty list if none)"],
 "src": [{"name": "guidance relied on, e.g. NICE CKS Balanitis", "url": "only if you are sure of the address, else empty"}],
 "own": true or false,
 "verify": ["specific points to double-check because guidance may have changed or you are unsure (empty list if none)"],
 "sca": {"open": "a good opening line", "gather": ["4 to 7 key questions or checks, including ICE and examination"], "explain": "plain-English explanation, 1 or 2 sentences", "plan": ["shared-decision options to offer"], "close": "safety-net and follow-up", "ro": ["2 or 3 relating-to-others behaviours specific to this case"]}
}`;

/* new card from one line */
function cardPrompt(line,did,own,names){return `${CARD_RULES}

${own?`<own_pages>\n${own}\n</own_pages>\n\n`:""}His line about the patient:
"""${line}"""
${did?`What he did: """${did}"""\n`:""}
${names&&names.length?`His symptom library (for "presenting", copy the one name that best fits the presenting problem exactly as written; only if none fits, write a new 1 to 4 word name):
${names.join("; ")}

`:""}Write the card. ${did?"If what he did differs from guidance, the pathway should still follow guidance, and \"next\" can point out the difference.":""}

${CARD_SCHEMA}`}

/* is this a repeat of a condition he already has a card for? (Haiku) */
function matchPrompt(line,cards){return `A GP registrar keeps one study card per clinical condition or problem. Decide whether this new case belongs on one of his existing cards.

New case: """${line}"""

Existing cards (id | title | other names | extra sections already on the card):
${cards.map(c=>`${c.id} | ${c.t} | ${(c.aka||[]).join(", ")} | ${(c.extra||[]).map(x=>x.label).join("; ")||"none"}`).join("\n")}

It belongs on a card only if that card is about the same condition or problem, so the same card teaches how to manage it (a different body site or patient group of the same condition still counts). If it belongs, also decide whether the new case raises a management question the card and its extra sections don't cover yet (for example: not responding to first-line treatment, a complication, pregnancy, a child rather than an adult, recurrence).

Reply with JSON only, no code fence:
{"match": "card id or null", "update": true or false, "label": "short name for the new section if update is true, e.g. Not responding to treatment, else empty"}`}

/* add a section to an existing card */
function updatePrompt(card,line,did,label,own){return `${CARD_RULES}

${own?`<own_pages>\n${own}\n</own_pages>\n\n`:""}He already has this card:
${cardText(card)}

He has now seen another case of it:
"""${line}"""
${did?`What he did: """${did}"""\n`:""}
This case raises something the card doesn't cover yet: "${label}". Write only the new section for the card.

Reply with one JSON object and nothing else (no code fence):
{"label": "${label.replace(/"/g,"'")}", "key": "1 to 2 sentences: what changes in this situation", "path": ["3 to 7 steps in order, with named drugs; for treatment failure, work through why it hasn't worked before escalating"], "red": ["extra red flags for this situation, or empty"], "next": "one line to remember", "ask": ["missing facts that would change this section, or empty"], "verify": ["points to double-check, or empty"]}`}

/* check a card against current guidance (web search on UK guidance sites) */
function checkPrompt(card){return `${CARD_RULES}

Here is one of his cards:
${cardText(card,true)}

Check it against current UK guidance. Search NICE CKS first for the condition, then the specific guidance the card relies on (NICE, BNF/BNFc, MHRA and the other UK sources above). Use at most 3 searches. Correct anything out of date or wrong, keep everything that is right, and keep the same short style and length. Keep the same "who", "sex", "ab", "presenting" and "ceg" unless they are wrong.

Reply with one JSON object and nothing else (no code fence): the full corrected card with the same keys as before (title, aka, who, sex, ab, presenting, ceg, banner, key, dx, red, path, sn, next, ask, src, own, verify, sca), plus:
 "extra": [the card's extra sections, corrected, same keys as given: label, key, path, red, next, ask, verify],
 "changes": ["each change you made, in one short line, naming the source (e.g. \\"Mirena: BMS says replace by 5 years for endometrial protection\\")"] (or ["No changes: matches current guidance"]),
 "src": [{"name": "...", "url": "the page you checked"}]`}

/* a card as text for the prompts */
function cardText(c,withExtra){const L=a=>(a||[]).map(x=>"- "+x).join("\n");return `TITLE: ${c.t}
PATIENT: ${c.who||""}
KEY POINT: ${c.key||""}
${c.banner?`BANNER: ${c.banner}\n`:""}DIFFERENTIALS:
${(c.dx||[]).map(d=>`- ${d.n}: ${d.tell}`).join("\n")}
RED FLAGS:
${L(c.red)}
PATHWAY:
${(c.path||[]).map((p,i)=>`${i+1}. ${p}`).join("\n")}
SAFETY-NET: ${c.sn||""}
NEXT TIME: ${c.next||""}
SOURCES: ${(c.src||[]).map(s=>s.name).join("; ")}${withExtra&&(c.extra||[]).length?`
EXTRA SECTIONS:
${(c.extra||[]).map(x=>`[${x.label}] ${x.key}\n${(x.path||[]).map((p,i)=>`  ${i+1}. ${p}`).join("\n")}${(x.red||[]).length?"\n  Red flags: "+x.red.join("; "):""}\n  Next time: ${x.next||""}`).join("\n")}`:""}${withExtra&&c.sca?`
SCA: open: ${c.sca.open||""} | gather: ${(c.sca.gather||[]).join("; ")} | explain: ${c.sca.explain||""} | plan: ${(c.sca.plan||[]).join("; ")} | close: ${c.sca.close||""} | RO: ${(c.sca.ro||[]).join("; ")}`:""}`}
