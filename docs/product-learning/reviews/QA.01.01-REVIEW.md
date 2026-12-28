# QA.01.01 — Independent review: What is Thunderbolt?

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
