# Status

Module status, current state and outstanding work for creative-lab. Moved out of
`CLAUDE.md` on 2026-11-28 so it isn't loaded into every agent session; `CLAUDE.md`
points here. The docs-steward skill keeps this file current.

## Current State

**Last updated:** April 14, 2026

### App framing
The app is positioned as "IVLA STEM Club" — student-facing. The hero shows "IVLA STEM Club" with a `DotGrid` canvas background (interactive dot field with mouse proximity) and a `RotatingText` tagline ("Where we build / discover / explore / prove"). No personal name in the student-facing UI.

### Modules (see `src/config/modules.ts`)
- **sinewaves** — **Complete.** Trigonometry; unit circle → sine/cosine. Instrument-style HUD with Eurorack design system. No panel screws. StatusStrip touch targets 44px minimum. Landscape phones use wave-only mode (phone detection via `Math.min(innerWidth, innerHeight) < 500`).
- **vector-transformations** — Implemented. Linear algebra; matrix transformations on vectors.
- **phase-portraits** — Placeholder/coming-soon.
- **rigid-motions** — **Complete (all 4 phases + ISTE visibility sprint).** Grade 8 Geometry; 8.G.A.1–3. Predict-and-reveal loop (Phase 2), coordinate layer with `FormulaReadout` (Phase 3), two-step sequence builder capstone (Phase 4). ISTE visibility sprint (March 2026) added: phase labels (`PHASE_LABELS`), `synthesis-reveal` guide state (9th state, passive reveal between Phase 3 and capstone), 12 beat-indexed earned reveals (`EARNED_REVEALS` / `RevealBeat`), coordinate rule notation in `PromptReadout`, congruence language in celebration. Target: ISTE Live 2026. See [`src/components/modules/rigid-motions/ARCHITECTURE.md`](./src/components/modules/rigid-motions/ARCHITECTURE.md).
- **dilations** — **Complete (all 4 phases).** Grade 8 Geometry; 8.G.A.3–5. Phase 1: predict-and-reveal across 5 scale-factor rounds. Phase 2: coordinate rule rounds with formula strip. Phase 3: similarity sequences via chip-rail SequenceBuilder (3 rounds). Phase 4: AA criterion discovery, non-similar confirmation, 3-pair capstone with `CapstonePairNavigator`. See [`src/components/modules/dilations/ARCHITECTURE.md`](./src/components/modules/dilations/ARCHITECTURE.md).
- **pythagorean-theorem** — **Complete (all 4 phases).** Grade 8 Geometry; 8.G.B.7–8. Phase 1: visual proof via area squares (3 rounds). Phase 2: converse with YES/NO toggle (3 rounds). Phase 3: unknown side solver with ghosted square reveal (4 rounds). Phase 4: coordinate distance with construction line interaction (3 rounds). Formula strip (`a² + b² = c²`) and converse formula earned progressively. See [`src/components/modules/pythagorean-theorem/ARCHITECTURE.md`](./src/components/modules/pythagorean-theorem/ARCHITECTURE.md).

### PWA / Offline
`vite-plugin-pwa` added with Workbox `generateSW` mode. Pre-caches all JS/CSS/HTML/woff2 assets (19 entries, ~3MB including Three.js chunk). Google Fonts cached via `CacheFirst`. App fully functional offline after first load. Config in `vite.config.ts`.

### Journey (hero → CourseHub → Constellation → module)
- All screens use `--lab-bg` warm faceplate background.
- All text uses lab tokens — no raw `gray-*` or `text-white` anywhere in the journey.
- CourseHub and Constellation use a consistent 2-row layout: `h-12 shrink-0` header (back button in flow) + `flex-1 justify-center` content area (`h-dvh`).
- CourseNode shape consistency: `SegmentArc` always renders; `total === 0` shows a dashed ghost circle so all nodes are circular.
- `Navigation.tsx` uses `from-[var(--lab-bg)]/70` gradient and lab text tokens.

### Module skeleton
Reusable hooks in `src/lib/skeleton/` (useModuleFlow, useStageUnlock, useChallengeAssist, useAccessibility, useErrorRecovery, useModuleAnalytics). `useAccessibility` now consumed by DilationsModule (screen reader announcements + haptic). Other hooks not yet used — rigid-motions built its own `useRigidMotionsState` hook directly.

### Rigid Motions — architecture notes
- **Standards:** 8.G.A.1, 8.G.A.2, 8.G.A.3 (Grade 8 Geometry)
- **Architecture doc:** [`src/components/modules/rigid-motions/ARCHITECTURE.md`](./src/components/modules/rigid-motions/ARCHITECTURE.md) — as-built reference
- **Design spec (Phase 3 & 4):** Archived — see git history for `2026-03-05-rigid-motions-design-spec-phase3-phase4-v1.1.md`
- **ISTE visibility sprint spec:** `docs/superpowers/specs/` — beat-indexed reveals, synthesis-reveal, phase labels
- **Shared types:** `TransformationParams` and related types live in `src/lib/types/transforms.ts` — imported by celebration components and rigid-motions module alike
- **Roadmap:** First module in three-module Grade 8 Geometry progression: (1) Rigid Motions ✓, (2) Dilations & Similarity, (3) Pythagorean Theorem

### Dilations — architecture notes
- **Standards:** 8.G.A.3 (dilations), 8.G.A.4 (similar figures), 8.G.A.5 (AA criterion)
- **Architecture doc:** [`src/components/modules/dilations/ARCHITECTURE.md`](./src/components/modules/dilations/ARCHITECTURE.md) — as-built reference
- **Build order:** `docs/modules/dilations/build-order-prompts.md` — 14-round sequence across 4 phases
- **All 4 phases complete:** Scale-factor (PRs #47–#49), coordinate (PRs #51–#52), solidification + drag polish (PRs #53–#54), similarity sequences (PR #56), Phase 3 polish (PRs #58, #60), Phase 4 AA Capstone (branch `feat/dilations-phase4-aa-capstone`)
- **Spec:** `docs/superpowers/specs/2026-04-04-dilations-phase4-aa-capstone-design.md` (archived)
- **Plan:** `docs/superpowers/plans/2026-04-04-dilations-phase4-aa-capstone.md` (complete)

### Pythagorean Theorem — architecture notes
- **Standards:** 8.G.B.7 (unknown sides), 8.G.B.8 (coordinate distance)
- **Architecture doc:** [`src/components/modules/pythagorean-theorem/ARCHITECTURE.md`](./src/components/modules/pythagorean-theorem/ARCHITECTURE.md) — as-built reference
- **Build order:** `docs/modules/pythagorean-theorem/build-order-prompts.md` — 13-round sequence across 4 phases
- **All 4 phases complete:** Visual proof (Prompts 1–5), converse (Prompt 6), unknown sides (Prompt 7), coordinate distance (Prompt 8), polish + QA (Prompt 9, branch `feat/pythagorean-theorem-module`)
- **Roadmap:** Third and final module in Grade 8 Geometry progression: (1) Rigid Motions ✓, (2) Dilations ✓, (3) Pythagorean Theorem ✓

## Outstanding Work

See `MARCH_AUDIT.md` for the full audit with root causes, fix strategies, and file references. All P0 and P1 issues resolved as of March 17, 2026; ISTE visibility sprint items resolved March 19, 2026. Summary of remaining work below.

### Polish (formerly P2)

- **STATE-04: Viewport resize during module interaction** — Canvas and CSS layout may desync on device rotation. Verify both modules handle resize cleanly.
- **Vertex label sizing** — Prime labels (A′/B′/C′) may clip at `planeWidth={0.55}` on small viewports. Consider zoom-aware dynamic sizing.
- **Control panel dividers inconsistent** — Standardize with `border-(--lab-border)` scored lines across all button groups in `ControlStrip.tsx`.

### Pedagogy

- **`coordinate-reveal` stage is a passive reveal** — Student presses CONTINUE without earning the formula. `synthesis-reveal` (added in sprint) is a similar pause state but after coordinate predict rounds. The original concern about `coordinate-reveal` bridge copy remains open.
- **ALD alignment audit** — Phase labels (`PHASE_02`, `PHASE_03`, `PHASE_04`) and `synthesis-reveal` pause state added in sprint help clarify progression, but a formal audit of each transition against ALDs has not been done.
- **SW-02: Unit circle mobile portrait decision** — Deliberate choice needed: hide to give wave more canvas, or keep and accept smaller wave area. Observe student sessions, then document the decision.
- **PED-04: Commitment before feedback (unblocked)** — Sinewaves can be completed by slider-sweeping. All three geometry modules are now complete; the generalized pattern is available. Decide whether to retrofit sinewaves or apply only to future modules.

### Feature ideas — Rigid Motions (not yet scheduled)
- **Per-vertex color-coded rotation arcs** — All three `RotationArcs` arcs are `#7a746a`. Color each arc to match its vertex and pulse on alignment. Requires 3 vertex color constants, per-arc alignment detection, GSAP pulse.

### Grade 8 Geometry progression — complete
All three modules (Rigid Motions, Dilations, Pythagorean Theorem) are fully implemented. Next module TBD.

### Sinewaves — lower-priority polish
- **Resize distortion:** Scene layout may desync with Canvas on viewport resize.
- **Match-success animation:** `matchSuccessSequence` in `animations.ts` exists but is not wired.
- **Mobile control spacing:** Control strip uses `gap-2` on mobile which feels cramped.

### Performance audit (medium/low priority)
See [`VERCEL-REACT-BEST-PRACTICES-AUDIT.md`](./docs/design/VERCEL-REACT-BEST-PRACTICES-AUDIT.md): localStorage versioning, conditional rendering patterns, `useTransition` for module loading.
