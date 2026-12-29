# QA.01.01 — Independent review: What is Thunderbolt?

> **Historical.** Copied from PR #24 at `cefaf2b`. PL.00.04 proposes replacing the lesson this approved and retiring its scoring method, pending owner approval. The "APPROVE" below is not an owner approval. See [supersession](../SUPERSESSION-PR-23-24.md).

**Verdict: REVISE.** Reviewed 2026-12-28 against PR #23 head `3059f9a5fb4181a556b94d0f335ac3d423fbc6ae` and PR #22 rubric at `a22d70437898865fc3c8060f831fda6689e3aeee`. Qualified ID: `session-01/module-01/lesson-1.1`; source: `learning/session-01/01-product-identity.md`. This is a conceptual lesson, not a runtime walkthrough. No independent novice participant or installed Thunderbolt product was tested.

## Independent acceptance rubric

The [six dimensions](../LESSON-ACCEPTANCE-CHECKLIST.md) score 0–3; approval requires 14/18, every dimension at least 2, and no critical failure. The author provisionally scored 17/18. My score is **14/18**, with corrections required before approval.

| Dimension | Score | Evidence and reason |
|---|---:|---|
| Accuracy and boundaries | 3 | The distinction among workspace, inference, local storage, cloud provider and external agent is accurate and qualified. The [Introduction](https://www.thunderbolt.io/docs/), [Using](https://www.thunderbolt.io/docs/using/), [Connections](https://www.thunderbolt.io/docs/using/connections/) and [FAQ](https://www.thunderbolt.io/docs/faq/) support the main claims. The FAQ qualifies direct desktop/mobile, proxy and web routes. The rendered figure has a separate pedagogical defect below. |
| Educational substance | 2 | The fictional packing list and the desk analogy give a causal trace and explain the analogy's limit. The prose supplies many terms at once (client, model, inference, provider, agent, tool, backend), and the figure after it does not depict that trace. A novice may remember roles but not which path is chosen. |
| Source validity | 3 | Relevant official links appear near claims; the evidence boundary dates the review, pins upstream source `b9a7973`, expressly disclaims firsthand execution, and identifies the Introduction/FAQ encryption discrepancy. The source-code observation does not establish an installed release. |
| Practical usefulness | 2 | The learner can use a harmless fixture to ask which system receives a prompt and separately check an omitted item. It is a paper decision exercise; there is no actual product run or route check. That is sufficient for this conceptual lesson, but the decision procedure could be shorter and more explicit. |
| Assessment and feedback | 2 | The colleague scenario tests two misconceptions and gives reasons and remediation pointers; the independent teach-back asks for a fresh harmless example. The stated outcome of **classifying documented versus observed capability** is requested in the teach-back but has no separate classification item with an answer and reasoning. The answer is immediately visible below the question in the rendered lesson. |
| Progression and compatibility | 2 | Definitions precede the trace; the existing heading, module location and Exercise 01 remain. The rendered lesson retains next-lesson navigation and a completion control. The old figure's client/workspace split and unconditional parallel arrows contradict the route-dependent teaching, and Exercise 01 still asks homepage first impressions rather than assessing the new objective. |
| **Total** | **14/18** | Numerically meets the threshold; educational corrections remain necessary. |

A learner could **probably explain that Thunderbolt is a workspace rather than a model, and that an external agent controls its own model**. I would not yet say a novice could confidently explain the backend's role and classify evidence without prompting: the figure suggests one generic route and the assessment does not explicitly score the evidence classification outcome. This is an inference from content, not a learner study.

## Specific passage review

- Effective: “Free software and free inference are different claims” prevents a consequential billing inference. The FAQ's cost table distinguishes own-key, local and system-managed paths.
- Effective: the predicted packing-list sentence is expressly labelled hand-written, and the missing-charger check makes correctness independent of a successful-looking chat.
- Effective: “It stops working if you imagine paper staying on the desk” gives the analogy a meaningful data boundary.
- Confusing in the rendered experience: after “a picture of one universal wire would mislead you,” the fixed **FIG. 01** still shows You/client → workspace → models, agents and tools as parallel routes. It has no backend, permission, inference destination or route condition; “You” is labelled “CLIENT,” though the prose says the client is an app the user operates. The small caption calls it conceptual but cannot repair that mismatch. The figure appears after the evidence boundary instead of beside the trace. This is the highest priority revision.
- Overloaded: the first explanatory section introduces seven defined roles before the numbered example. The glossary affordances help, but a first-time reader has to hold too many labels in memory. In particular, “provider or local model performs inference” makes a provider sound like the thing generating text; the model generates it, while the provider hosts or serves it.
- Superficial relative to the stated outcome: the teach-back says “Mark which parts are documented and which you have personally observed,” but the worked answer contains no short sample classification of a new statement. A learner can copy the caution without demonstrating classification.
- The encryption discrepancy is responsibly disclosed but belongs to a later privacy lesson; a brief pointer would preserve the caveat without making the closing paragraph compete with the core identity outcome.

## Critical-failure gate

No materially false central product claim, unqualified security/billing promise, unsafe exercise, fabricated product test or accidental ID change was found. Official Introduction and FAQ disagree on whether encryption is optional or always on; the lesson explicitly calls this unresolved and avoids an encryption-default conclusion. The rendered figure is misleading enough to require correction, but its “conceptual, not official” caption and the accurate prose keep it below the rubric's unusable-renderer or materially false-assertion critical gate. **Critical failure: none identified.** If a revised figure asserts a universal request route, reassess this gate.

## Required corrections for author

1. Reconcile the rendered FIG. 01 with the prose. Replace the legacy mapped figure with a conditional request/data-boundary figure or remove it through an appropriately bounded follow-up; distinguish **person from client**, built-in inference from optional external agent, optional tool use, and backend/proxy conditions. Give equivalent text and identify assumptions. Do not treat this QA branch as authorization to modify app code.
2. Add a distinct fresh evidence-classification prompt and a reasoned answer, e.g. classify a documentation statement, a hypothetical response screenshot and a planned feature; explain what each proves. Preserve the introductory lesson's scope and the source/observation distinction. Consider putting the answer in a collapsible disclosure or separately linked review if the existing renderer supports it, rather than requiring new application code.
3. Smooth the provider/local-model sentence and introduce the roles in smaller groups around the packing-list trace. Keep the route qualification: desktop/mobile direct by default, optional proxy, web generally through backend with documented loopback exception. Do not turn this into a deployment tutorial.
4. Recheck the figure, lesson ID, next link, progress control and Exercise 01 after revision. If the exercise remains a module-wide first-impressions task, say explicitly that it is not the lesson's evidence-classification assessment.

## Optional improvements

- Place a compact “who supplies what” table next to the example and let the narrative unfold one route at a time.
- Offer a sample two-sentence novice teach-back, then a distinct case for independent transfer.
- Link the FAQ's specific cost and network subsections with anchors if stable; current whole-page links resolve but are long.
- Keep the source revision note in a small expandable evidence note when the renderer permits, so the last visible thought is the learner's own explanation.
- Ask an actual beginner and a technical reader to explain the roles without looking; document their errors before claiming learner confidence.

## Before and after

| Baseline at PR #22 head | PR #23 rewrite | Remaining gap |
|---|---|---|
| One sentence named workspace, models, agents and tools without defining their roles. | Defines terms and uses a synthetic packing-list request with predicted output and independent item check. | Reduce first-section term load; align the rendered figure. |
| A Mermaid fan-out labelled conceptual, without backend or data boundary. | Prose explains platform/proxy variations and analogy limit. | The Learning Hub still renders an older mapped fan-out after the lesson, with a misleading “CLIENT / You” label. |
| Homepage exploration and first impressions were the only exercise. | Adds a misconception question, answer, remediation and teach-back inside 1.1. | Explicitly assess evidence classification; Exercise 01 remains unchanged and broader. |
| General homepage source and “verify before publishing” instruction. | Links claim-relevant documentation, dates evidence and distinguishes source inspection from execution. | Installed release and actual product behavior remain unverified. |

## Verification record and limits

- **GitHub observed:** PR #23 targets `docs/pl-00-03-quality-standards`; head `3059f9a`. Its diff changes only `learning/session-01/01-product-identity.md`, replacing the Lesson 1.1 body. The original `## Lesson 1.1`, Lesson 1.2, Lesson 1.3 and Exercise 01 text remain at their former positions. The existing exercise association is therefore preserved in source; no exercise completion was performed.
- **Protected preview observed:** [PR #23 preview](https://thunderbolt-learning-hub-git-feat-pl-01-93119e-jenozus-projects.vercel.app/#lesson/session-01/module-01/lesson-1.1) opened and rendered the new body, active “1.1,” “0 of 3 lessons,” “Mark lesson complete,” the relative link to Lesson 1.4, and “Next lesson → Three pillars.” The mapped figure remained visible. Desktop viewport inspected; no mobile viewport or actual completion click, persistence/reload, or cross-account progress migration test was performed. Presence of a control is not a proof of persisted progress compatibility.
- **CI observed:** [Learning Hub run 52362044341](https://github.com/jenozu/thunderbolt/actions/runs/52362044341) completed successfully at `3059f9a`. The quality job reports successful lint, unit tests, validation, build, npm audit, loopback HTTP smoke and browser acceptance. The documentation-preview-privacy job was **skipped**. Vercel commit status is success and the PR comment shows a Ready preview. These checks establish build/renderer health, not Thunderbolt runtime behavior or educational comprehension.
- **Official documentation read 2026-12-28:** [Introduction](https://www.thunderbolt.io/docs/), [Using](https://www.thunderbolt.io/docs/using/), [Connections](https://www.thunderbolt.io/docs/using/connections/), [FAQ](https://www.thunderbolt.io/docs/faq/). FAQ says local database plus a synced server copy after sign-in, own-key/local/system-managed cost paths, and different client/proxy routes. Introduction says optional encryption while FAQ says always on; V01 remains open. No installed release, upstream code execution, model call, permission test or live cost check was performed.
- **Source-only:** The author's upstream `connectToAgent` reference is cited in the lesson; I did not run or independently build that revision. The QA verdict does not depend on an inferred runtime path from that source.
- **Reassessment:** After the bounded corrections, review a new rendered preview and use a new scenario to test whether a learner can distinguish workspace/model/provider, route/backend and documented versus observed evidence.

## Owner study and feedback checklist

- [ ] Read 1.1 once without notes; explain Thunderbolt to a friend in two sentences.
- [ ] Draw where the fictional prompt goes for a chosen built-in route; say what changes with an external agent.
- [ ] State which part you learned from documentation and which part you actually tested, if any.
- [ ] Say whether the figure helps or gives you a different impression from the text.
- [ ] Record any term that made you stop, plus the sentence where you got stuck. Do not mark product-use practice complete from this paper exercise.


---

# Final reassessment — LS.01.01 Revision 02

**Final verdict: APPROVE for the introductory conceptual lesson at `8622fcdf2d29a9f36204cd905f43b3a9e80c9f7c`.** This reassessment supersedes the REVISE verdict and required-correction status above while retaining the original review as an audit trail. PR #23 still needs coordinator approval and ordinary merge decisions. Review conducted 2026-12-28 against its revised source, SVG, session manifest, diff, official documentation previously cited, hosted CI and protected desktop preview. No installed Thunderbolt runtime or independent learner was tested.

## Previous versus revised rubric

Same PR #22 gate: at least 14/18, each dimension at least 2, no critical failure. The score is an editorial judgment of the lesson, not proof that a novice learned it.

| Dimension | Original | Revision 02 | Reassessment evidence |
|---|---:|---:|---|
| Accuracy and boundaries | 3 | 3 | “The selected model performs inference … a provider, if used, serves that model” correctly assigns generation. Desktop/mobile direct, optional proxy and web usual backend route with loopback exception remain qualified against the [FAQ](https://www.thunderbolt.io/docs/faq/). External agent model ownership matches [Using](https://www.thunderbolt.io/docs/using/) and [Connections](https://www.thunderbolt.io/docs/using/connections/). |
| Educational substance | 2 | 2 | The person/client/model concepts now precede agent/tool/backend in shorter sections, and the choice map depicts alternatives. The figure's long lower box and crossing diagonal branches are still harder to scan than the prose, so I do not award 3 for effective transferable visual teaching without a learner trial. |
| Source validity | 3 | 3 | Claim-level links and dated evidence boundary remain; the unresolved Introduction/FAQ encryption discrepancy is flagged without asserting a default. The upstream code observation is pinned and explicitly source-only. |
| Practical usefulness | 2 | 2 | The synthetic trace, missing-charger independent check and route-dependent cost/data question support a conceptual decision. No configured route, live reply or reproducible product walkthrough was performed or needed for this lesson type. |
| Assessment and feedback | 2 | 3 | A new A/B/C item distinguishes documented FAQ claim, conditional named-build observation and planned roadmap feature, explains screenshot limits and corrects two likely misconceptions. A separate colleague scenario and independent teach-back transfer the role distinction. |
| Progression and compatibility | 2 | 3 | New manifest mapping selects the revised SVG only for Lesson 1.1. Heading-derived ID, later lesson text, module Exercise 01 and next link are preserved; preview shows original ID, completion control, module navigation and new content. Persisted completion was not clicked or reloaded. |
| **Total** | **14/18** | **16/18** | All dimensions ≥2; no critical failure identified. |

A reader now has enough explained roles, a route-dependent example, two answered transfer questions and a teach-back to *attempt* a confident explanation of Thunderbolt. Whether a novice actually can do so remains untested. Do not upgrade this editorial conclusion to evidence of product proficiency.

## Four required corrections: independent verification

| Original required correction | Source/diff check | Rendered/other observation | Result |
|---|---|---|---|
| 1. Replace the misleading legacy figure and distinguish person/client, agent alternatives, optional tools and backend/proxy. | `learning/session-01/session.json` maps `lesson-1.1` to `product-identity-route.svg`; new SVG has a titled `<desc>`, separate Person and Thunderbolt client, a built-in/external choice and route-dependent backend box. The lesson supplies equivalent prose and “conceptual choice map” qualification. | Protected preview visibly displays that new figure, no old “CLIENT / You” fan-out. Figure caption says conceptual, not verified architecture. | **Met.** Residual crossing lines and compact lower text are optional visual polish; they do not assert concurrent recipients in combination with the explicit choice labels and explanation. |
| 2. Add a fresh classification prompt with reasoned answer. | “Classify the evidence” asks A FAQ / B named-build screenshot / C proposed roadmap and asks whether B generalizes. Answer distinguishes documented, conditional observed and planned with wrong-inference guidance. | Question and answer render with “Check after answering” label, though the answer is immediately below, not mechanically hidden. | **Met.** Self-discipline is needed to pause before reading. |
| 3. Pace terminology and clarify provider/model roles and route conditions. | Sections “Start with the question and the app” and “Who supplies the answer?” introduce client/model before provider/agent/tool/backend. Model generates; provider hosts or serves. Network conditions retain the FAQ's platform distinctions. | Prose and glossary buttons rendered. | **Met.** Seven terms still appear in one introductory lesson but have brief explanations in context; no deployment procedure is imposed. |
| 4. Recheck compatibility and exercise relationship. | Diff changes lesson 1.1, the mapped SVG, `session.json`, and asset-specific checks in existing workflow/tests. Lesson 1.2 onward and six-question Exercise 01 remain unchanged. Text expressly calls Exercise 01 module-wide first impressions. | Preview title/URL is `session-01/module-01/lesson-1.1`, “0 of 3,” “Mark lesson complete,” link to 1.4 and Next lesson → Three pillars. | **Met for structural compatibility.** Actual completion/persistence and legacy-progress migration were not exercised; source/test evidence supports preservation of ID and association. |

## Fresh independent assessment scenario and regression check

**Fresh case (reviewer-designed, not inserted into the lesson):** A learner uses the web client to ask a configured built-in assistant to summarize a fictional grocery list. They then select a separate coding agent for another chat. A promotional roadmap page mentions a future offline mode, while a screenshot shows one successful summary. Explain who supplied the interface, who generated each answer, whether the web request necessarily avoids the backend, and classify the roadmap statement and screenshot.

**Expected transfer:** Thunderbolt client supplies the interface and local record; the selected built-in model generates the first answer through its configured route/provider. The external agent chooses its own model for the other chat. The [FAQ](https://www.thunderbolt.io/docs/faq/) says web generally routes through the backend, with a documented loopback exception, so local storage alone proves no network privacy claim. A future roadmap item is planned, while an authentic named-run screenshot is limited observation, not general proof of every route or answer correctness. Each component is taught in the revised lesson; no learner actually answered this fresh case.

**Regressions sought:** No new universal backend route, automatic tool permission, free-inference or subscription-entitlement promise found. The author did not infer a live product result from the packing-list prediction. The encryption-default conflict remains explicitly unresolved. Exercise 01 and later headings have no content changes in the PR diff. A broad “built-in assistant” description is appropriate at this conceptual level; the later request-path lesson carries deeper implementation detail.

## Remaining issues and critical-failure gate

No required correction remains. Optional polish: simplify crossed branch connectors, increase the route box's type size, place the figure nearer its explanatory paragraph if the renderer supports it without broad redesign, and separate feedback from questions more clearly if a future bounded UI change is authorized. The current answer text is visible directly beneath each prompt; that reduces self-test friction but is not a critical failure. The source-pinned code/encryption evidence paragraph remains dense for a novice; it is accurately labelled.

**Critical failure: none identified.** No materially false central product/security/billing/permission claim, unsafe exercise, fabricated firsthand run, accidental lesson ID change or unusable renderer was observed. V01 remains unresolved and is not silently treated as verified.

## Verification and limitations

- **GitHub source observed:** PR #23 head exactly `8622fcdf2d29a9f36204cd905f43b3a9e80c9f7c`, base `docs/pl-00-03-quality-standards`. PR patch includes the Lesson 1.1 body, `assets/diagrams/product-identity-route.svg`, `learning/session-01/session.json`, and targeted asset assertions in `learning-app/tests/content.test.mjs`, `learning-app/tests/design_checks.py`, and `.github/workflows/learning-hub.yml`. No unrelated lesson or renderer changes shown. The session manifest's module-01 file and diagram key still associate this lesson with the existing module Exercise 01.
- **Rendered preview observed:** [Revision 02 protected preview](https://thunderbolt-learning-hub-git-feat-pl-01-93119e-jenozus-projects.vercel.app/#lesson/session-01/module-01/lesson-1.1) loaded the new body, classification answer, diagram and navigation in a desktop browser. The diagram displays separate person/client and built-in/external boxes, optional-tool labels and conditional backend text. The screenshot and accessibility tree showed completion control and 0/3 module count. I did not click completion, reload to test persistence, inspect a mobile viewport, submit an exercise or verify another user's stored progress.
- **Hosted CI observed:** [Learning Hub run 52401338077](https://github.com/jenozu/thunderbolt/actions/runs/52401338077) at the revised head completed **success**. The quality job's lint, unit, validate, build, npm audit, loopback HTTP smoke and browser acceptance steps each report success. The documentation-preview-privacy job was **skipped**. Automated browser acceptance and asset assertions support renderer and ID stability but do not prove genuine novice understanding or live Thunderbolt model behavior.
- **Documentation/source boundary:** [Introduction](https://www.thunderbolt.io/docs/), [Using](https://www.thunderbolt.io/docs/using/), [Connections](https://www.thunderbolt.io/docs/using/connections/) and [FAQ](https://www.thunderbolt.io/docs/faq/) were checked in the original review on 2026-12-28; the revised route and role claims were compared to those same official passages. No installed upstream build, actual model request, external-agent permission flow, billing or release-specific encryption behavior was tested.

## Owner study and feedback checklist for Revision 02

- [ ] Explain in your own words what Thunderbolt supplies and what a model and provider supply, without reading the lesson.
- [ ] Use a different harmless question to trace person → client → chosen agent → model, and state when a backend or external provider may receive it.
- [ ] Explain why choosing an external agent does not change its model through the built-in picker.
- [ ] Classify one official documentation claim, one personally witnessed test and one roadmap statement. Say what the test cannot establish.
- [ ] Tell the coordinator whether the crossing arrows, small backend box or immediately visible answers impeded your understanding; note the first unfamiliar term.
- [ ] Keep conceptual completion distinct from a successful Thunderbolt product run.
