---
name: creative-lab-conventions
description: Conventions, pedagogy core, and implementation patterns for Creative Lab interactive math modules (R3F/GSAP, Eurorack design system, discovery-first pedagogy). Use this skill whenever working on creative-lab in any way — building or extending a module, writing module code, scene work, state machines, copy files, design/styling decisions, planning discussions that touch pedagogy or ALDs, or reviewing module PRs. Also use when other skills (module-planning-pipeline, educational-copywriter) reference docs/philosophy.md or docs/product.md and those files aren't available — references/pedagogy.md here is the portable stand-in. Trigger on mentions of creative-lab, earned reveal, predict-and-reveal, ghost triangle, Eurorack/lab design system, guide states, IVLA STEM Club modules, or Grade 8 geometry modules, even if the user doesn't name this skill.
---

# Creative Lab Conventions

Portable single source for Creative Lab's pedagogy core and implementation conventions. Works in two contexts:

- **Inside the repo (Claude Code):** `CLAUDE.md` remains the authority on *current state* (module status, outstanding work). This skill adds the procedural build workflow and the distilled pedagogy/design references. If this skill and repo docs conflict, the repo wins — and flag the drift.
- **Outside the repo (claude.ai / Cowork):** this skill IS the source. The bundled references replace `docs/philosophy.md`, `docs/product.md`, and the design-system section of `CLAUDE.md`.

**Relationship to sibling skills:** `module-planning-pipeline` owns planning (PRD → UX spec → build-order prompts). `educational-copywriter` owns in-module copy voice. This skill owns the shared pedagogy core both depend on, plus everything implementation-side. When those skills cite `docs/philosophy.md` or `docs/product.md`, read `references/pedagogy.md` here instead.

## References — when to read what

| File | Read when |
|------|-----------|
| `references/pedagogy.md` | Any pedagogy, ALD, copy-voice, or "is this interaction right?" question. The shared core. |
| `references/design-system.md` | Any styling, layout, color, font, or Tailwind decision. |
| `references/module-architecture.md` | Writing or reviewing module code: file structure, state machines, scene patterns, tests. |
| `references/lessons-learned.md` | **Before writing ANY scene, animation, or reveal-system code.** Cross-module battle scars: WebGL constraints, React batching traps, GSAP state hygiene, camera rules. Non-negotiable. |
| `references/canonical-facts.md` | Need exact values: fixtures, grid ranges, tolerances, standards mapping, module registry. |

## Build workflow — new module or new phase

Follow in order. Do not skip step 2.

1. **Plan first.** New module → run `module-planning-pipeline` (PRD → UX spec → build-order prompts). Extending a module → confirm the change against the module's `ARCHITECTURE.md` and the learning target before coding.
2. **Visual spec block before first pixel.** Before ANY layout, camera, or container code, write a spec covering **exactly four sections**: container fill across viewports, camera/world size (orthographic frustum, world-unit range, center — derived from the round fixture family), grid/axis bounds per breakpoint, z-layer map (with implementation bindings from `references/lessons-learned.md` where a layer is animated or dashed). Nothing else — state design does not belong here. This rule exists because camera iteration and ghost regressions burned whole sessions in M1/M2. Spec lives in the plan or design doc, not in your head.
3. **State architecture is convention, not decision.** New modules inherit the M2/M3 shape by default (useReducer machine, RoundState lifecycle, `startRound()` resets, one-way flags, earned-reveal wiring with batching-safe recording — see `references/module-architecture.md`). The planning pipeline's State Design pass documents **deviations only**: novel states, scoring taxonomies, interaction gates this module needs that the convention doesn't cover. Do not restate or relitigate the defaults.
4. **Scaffold per conventions.** File structure, naming, and separation rules in `references/module-architecture.md`. Rigid Motions is the reference implementation for predict-and-reveal modules.
5. **State machine, not flags.** Guide-state sequence drives progression (see architecture reference). Rounds are deterministic config objects, not generated at runtime.
6. **Copy lives in `<module>-copy.ts`.** All user-facing strings in one file. Voice rules: `educational-copywriter` skill (or the copy-voice section of `references/pedagogy.md` if that skill isn't loaded).
7. **Tests are colocated and math is pure.** `__tests__/` next to source; transformation/scoring math in pure `.ts` files with no React imports so it's trivially testable.
8. **Write the as-built `ARCHITECTURE.md`** in the module folder when a phase completes. It's the reference for the next module.
9. **Register and lazy-load.** Add to `src/config/modules.ts`, implement `ModuleProps` (`onComplete(values, meta?)`, `isVisible?`, `onBack?`), lazy-load via dynamic import.
10. **Update sync points in the same session.** If a user-facing string, module name, coordinate, or URL changed, every affected spoke (iste-26, demos, portfolio, Steel) gets updated before the session ends. No premature monorepo; discipline instead.

## Hard rules (never violate)

- **Pedagogy:** No quizzes, no multiple choice, no "Incorrect/Wrong" messaging, no formula before demonstrated understanding. Matching IS verification. See `references/pedagogy.md`.
- **Separation:** 3D inside the R3F Canvas; HTML controls outside it. Never mix.
- **Design system:** Lab tokens only — no hardcoded hex, no raw `gray-*`, no rounded corners or glow on module UI. See `references/design-system.md`.
- **Git:** Feature branch always; never commit to `main`. Outline multi-step plans and get approval before implementing.
- **Performance:** 60fps or instant — no jank. R3F for continuous/synchronized motion; SVG for static/simple.
- **Scene code:** read `references/lessons-learned.md` first. In particular: no drei `<Text>`/`<Html>`, no `new THREE.X()` in JSX, no `<line>` in JSX, reveal-recording never in the same React batch as the match state.

## Known drift to resolve (as of 2026-06-11)

`dilations/utils/constants.ts` claims "Same scalene triangle as M1: A(1,1) B(4,2) C(2,4)" but rigid-motions ships A(−3,−2) B(1,−1) C(−2,1) — different shapes (edge vectors (3,1)/(1,3) vs (4,1)/(1,3)). The profile README's "one invariant fixture" claim is therefore aspirational, not literal. When touching either module's fixture, raise this with Randall before assuming either triangle is canonical. Details in `references/canonical-facts.md`.
