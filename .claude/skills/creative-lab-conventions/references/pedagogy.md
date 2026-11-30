# Pedagogy Core

Portable distillation of `docs/philosophy.md` + `docs/product.md`. This is the shared foundation that `module-planning-pipeline` and `educational-copywriter` reference. If you're inside the creative-lab repo, the full docs exist there; outside it, this file is authoritative.

## The thesis

**Understanding precedes notation.** Traditional math instruction is notation-first: formulas appear before students grasp what they represent, so students mimic mathematics instead of reasoning mathematically. Discovery-first inverts the sequence: manipulate → observe patterns → formalize. Formulas arrive as confirmation of something already understood.

## Four design principles (drive every interaction)

1. **Discovery before formula** — students engage the phenomenon before the shorthand.
2. **Manipulation before explanation** — learning starts with tactile/visual movement of mathematical objects, building a mental model before verbal definitions.
3. **The earned reveal** — formal notation is granted only after conceptual grounding is demonstrated.
4. **Visual confirmation over multiple choice** — feedback comes from the success of a construction or manipulation, never from selecting a static answer.

## The earned reveal — three-phase design

1. **Manipulation** — direct interaction with mathematical properties (dragging vertices, predicting transformation outputs, resizing squares on triangle sides).
2. **Pattern recognition** — repeated interaction surfaces consistent behaviors (distances preserved, areas sum predictably, distances scale by a constant factor).
3. **Formalization** — notation appears as confirmation: "What you just discovered — here's the rule."

Lowering the entry barrier this way is what makes high-stakes topics (congruence, similarity, Pythagorean Theorem) accessible to students entering at Basic / Approaching Basic.

## Visual confirmation vs traditional assessment

| Visual confirmation | Traditional assessment |
|---|---|
| Active manipulation of properties | Passive selection from pre-defined answers |
| Real-time, visually apparent feedback | Delayed feedback after submission |
| Competence demonstrated by construction | Competence inferred from recognition |

Canonical examples: students don't select "reflection over y-axis" — they drag the ghost and flip it. They don't pick a scale factor — they resize until the image snaps. They don't recall a² + b² = c² — they resize squares until two areas visibly sum to the third, then the equation labels what they tested.

## ALD progression (Louisiana Achievement Level Descriptors)

Modules are designed to move students Level 3 → Level 5 by requiring demonstration, not recognition.

| Level | Performance | Module design strategy |
|---|---|---|
| **3 (Basic)** | Identify components, recognize patterns, basic spatial reasoning | Entry: observe and manipulate without formal notation |
| **4 (Mastery)** | Describe transformations with coordinates, determine congruence, apply theorems | Coordinate reveal: formalization after spatial understanding is demonstrated; connecting representations (reflection over y-axis ↔ (x,y)→(−x,y)) |
| **5 (Advanced)** | Describe/compose transformation sequences to justify congruence, derive distance formula | Capstones: multi-step sequences or derivations of relationships already manipulated |

Derive each module's stage flow from the learning target and ALD progression — the reference flow (Observe → Manipulate → Discover → Celebrate) is a starting point, not a constraint.

## LSSM rigor mapping

Rigor = intentional balance of three components (Louisiana "Guide to Rigor"), not difficulty:

| Principle | Rigor component | Why it satisfies it |
|---|---|---|
| Earned reveal | **Conceptual understanding** | The "why" before the "how" — no symbolic manipulation without meaning |
| Manipulation-first | **Procedural skill & fluency** | Fluency rooted in visual logic before formalized steps |
| Visual confirmation | **Application** | Formulate → test against visual feedback → refine, mirroring real modeling cycles |

## Grade 8 Geometry standards coverage (shipped arc)

| Standard | Interaction | ALD reached |
|---|---|---|
| 8.G.A.1 — properties preserved by rigid motions | Repeated prediction tasks reveal distance/angle preservation | 3 |
| 8.G.A.2 — congruence through rigid motions | Predict image positions; coordinate rules arrive as algebra for mastered space | 4 |
| 8.G.A.3 — transformation sequences | 2-step sequence capstone justifies congruence by construction | 5 |
| 8.G.A.4 — similarity through dilations | Scale spatially first; similarity earned by composing rigid motion + dilation | 5 |
| 8.G.B.6 — Pythagorean proof | Manipulate squares on triangle sides; areas sum visibly | 3 |
| 8.G.B.7 — applying the theorem | Multi-step application after the equation is earned | 4 |
| 8.G.B.8 — coordinate distance | Distance formula discovered as the theorem on a grid — a second earned reveal | 5 |

## Copy voice essentials

(Full rules in the `educational-copywriter` skill; this is the minimum that must hold even without it.)

- Warm, supportive, celebrates discovery. Never "Incorrect" or "Wrong" — "Not quite — try again." Amber for learning moments, never error red.
- Setup text directs **observation** ("Watch how…", "Notice what…") and never explains the concept.
- Hints invite closer looking; they never diagnose which property is wrong.
- Challenge stages don't reveal what changed — they invite diagnosis.
- Progressive feedback bands: 0–50% "Keep exploring…" → 50–80% "Getting closer…" → 80–95% "Almost there…" → 95%+ "That's it!"
- Celebration structure: "You built:" (agency) → "Through exploration, not explanation" → parameter reveals with the student's discovered values.

## Validation philosophy

Built *with* users, not tested *on* them. The IVLA STEM Club (twice weekly) hits every build as learners first. The metric is **observable understanding, not survey scores** — it shows in how they interact, not what they self-report. When a student calls a high-rigor reasoning task "sick," the pedagogy has succeeded.
