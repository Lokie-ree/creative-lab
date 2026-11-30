# Module Architecture

Rigid Motions is the **reference implementation** for predict-and-reveal modules; Dilations and Pythagorean Theorem follow its patterns. In-repo, each module's `ARCHITECTURE.md` is the as-built truth.

## Stack

React 19 + TypeScript + Vite · React Three Fiber + @react-three/drei · GSAP + Motion · Tailwind 4 + shadcn/ui · Vitest (dual env: node + browser/Storybook). Path alias `@/` → `./src/`. pnpm.

## Top-level component layout

```
src/components/
├── modules/<name>/     # Module-specific (lazy-loaded)
├── hero/               # Landing
├── controls/           # HTML controls (OUTSIDE Canvas)
├── feedback/           # Banners, prompts, formula reveals
├── celebration/        # Success modals with tabs
├── shared/             # Reusable animated components
├── dialogs/ transitions/ ui/
```

**The separation rule:** `Scene.tsx` (or `<Name>Scene.tsx`) owns the R3F Canvas and ALL 3D. Control panels and other HTML live outside. Never put HTML controls inside Canvas or 3D inside control components.

**State flow:** App.tsx manages view state (hero vs module), celebration modals, parameter tracking — passed down as props. Modules call `onComplete(values, meta?)` when done. `ModuleProps` = `{ onComplete, isVisible?, onBack? }`.

## Module file structure (reference pattern, from rigid-motions)

```
src/components/modules/<name>/
├── <Name>Module.tsx / InstrumentModule.tsx   # Entry: layout grid + full state wiring
├── constants.ts          # Grid range, content range, fixtures, labels
├── types.ts              # GuideState, FeedbackState, Round; re-export shared types
├── <domain>-math.ts      # PURE math, no React imports (transform-math, scene-math)
├── match-scoring.ts      # scoreGuess — behavior varies by stage
├── round-generator.ts    # Deterministic ROUNDS config + lookup helpers
├── guide-state.ts        # GUIDE_STATE_SEQUENCE, nextGuideState, stage mapping
├── animations.ts         # GSAP interpolateReveal, t=0→1 per type
├── <name>-copy.ts        # ALL user-facing strings (see copy conventions)
├── hooks/use<Name>State.ts   # All state + actions in one hook
├── scene/                # Canvas shell + 3D components + scene __tests__
├── components/           # Module-specific DOM UI (PromptReadout etc.)
├── controls/             # ControlStrip, SequenceBuilder (HTML, outside Canvas)
├── __tests__/
└── ARCHITECTURE.md       # As-built doc, written when phase completes
```

## State machine pattern

Progression is a **guide-state sequence**, not boolean flags:

```ts
export const GUIDE_STATE_SEQUENCE: GuideStateConfig[] = [
  { state: 'predict-translate', index: 0, transformationType: 'translate', successesRequired: 2 },
  // ... predict states → 'coordinate-reveal' (pause, 0 successes) →
  // predict-with-coordinates states → 'synthesis-reveal' (pause) → 'capstone' (3 successes)
]
```

- Pause/reveal states (`coordinate-reveal`, `synthesis-reveal`) have `successesRequired: 0` and a CONTINUE control. Known pedagogy caveat: passive reveals are a compromise — prefer earned transitions when designing new ones.
- `nextGuideState(current)` walks the sequence; map guide state → round stage via a dedicated function. Export stage-group predicates (`isCoordinateStage` + `COORDINATE_STAGES`) as the single source of truth — never check state names inline.
- Feedback is a separate small state: `match` / `miss` / `close` etc., driving which scene elements render (ImageShape on match, GapLines on miss, ghost hidden on match).

**Convention for new modules (inherit by default; document deviations only in the UX spec):** M1 used a single `useState`-based hook (`useRigidMotionsState`); M2 and M3 moved to **`useReducer` state machines** with explicit actions (`ADVANCE_ROUND`, `CHECK_ANSWER`, `COMPLETE_ROUND`, …) and a `RoundState` lifecycle per round:

```
entry → active → [check] → reveal (correct) → completion
                         → active (incorrect, input cleared)
```

(Variants: M2 ghost-drag adds a `prediction` state between active and reveal; pause rounds skip straight to completion via CONTINUE; multi-step rounds gate `active` with a confirm action.)

- A `startRound()` helper resets per-round fields (inputs, toggles, confirmation flags, feedback) on every advance.
- **One-way visibility flags** (`formulaVisible`, `coordinatesVisible`, `angleLabelsVisible`, …) represent permanent unlock milestones: OR-gated in `startRound()`, flipped `true` at their milestone round, **never reverted within a session**.

## Earned reveal system (shared shape, M1–M3)

```ts
interface EarnedReveal { text: string; notation?: string; notationStyle?: 'rule' | 'congruence' | 'equation' }
EARNED_REVEALS: Partial<Record<RoundId, EarnedReveal>>   // M1 uses beat-indexed keys instead
shownReveals: Set<string>   // session-persistent; never re-show
isFirstReveal = roundState === 'completion' && !!earnedReveal && !shownReveals.has(key)
```

First reveal renders as: prompt label → `DISCOVERED`, amber tone, notation in `lab-data-font`, screen-reader announce + 80ms haptic. Repeat matches show plain "Match." **Recording timing is a known trap — see `references/lessons-learned.md` before wiring this.**

## Rounds pattern

Rounds are **deterministic config objects**, declared up front — never generated at runtime:

```ts
export const ROUND_CONFIGS: Record<RoundId, RoundConfig> = {
  'dilate-k2': { id, phase, label, scaleFactor: 2, hasGhostDrag: true,
                 hasSequenceBuilder: false, coordinatesVisible: false, angleLabelsVisible: false },
  // ...
}
export const ROUND_SEQUENCE: readonly RoundId[] = [ /* explicit order */ ]
```

Capability flags on the config (`hasGhostDrag`, `coordinatesVisible`, …) drive what renders — components read config, they don't branch on phase names.

## The four-phase shape (geometry modules)

1. **Predict-and-reveal core** — spatial prediction loop, no notation.
2. **Coordinate layer** — same interactions with coordinates visible; FormulaReadout formalizes.
3. **Composition/solidification** — sequences, properties, generalization.
4. **Capstone** — multi-step construction (SequenceBuilder pattern: slot-based, validated against `applySequence`), ALD Level 5 target.

Derive actual stage flow from the learning target (see pedagogy reference) — four phases is the proven shape, not a mandate.

## Scene conventions

- Orthographic camera; zoom derived from viewport in a `scene-layout.ts` hook (`use<Name>Layout`); frustum synced via `useFrame`.
- `ContextRecovery` component handles `webglcontextlost`/`restored` — include it in every Canvas.
- `SpriteLabel` + `makeTriangleShape` style primitives live in `scene-primitives.tsx`, shared across scene files.
- Ghost = dashed, `--lab-ghost` color, draggable (clamped, not snapped — free-drag won the design). Pre-image = static white. Confirmed image = GSAP-animated reveal, prime labels (A′B′C′) after animation.
- Constraint visuals per transformation type: TranslationVector (dashed centroid arrow), ReflectionAxisTicks (green when equidistant), RotationArcs (origin-fixed sweeps).
- **Visual spec block is mandatory before any of this** — see SKILL.md workflow step 2.

## Skeleton hooks — current reality

`src/lib/skeleton/` (useModuleFlow, useStageUnlock, useChallengeAssist, useAccessibility, useErrorRecovery, useModuleAnalytics) exists but adoption is partial: only `useAccessibility` is consumed (DilationsModule — screen reader + haptic). Rigid-motions built its own `useRigidMotionsState` directly. **Default to following the reference implementation's concrete pattern; adopt a skeleton hook only when it clearly fits, and say so in the plan.**

## Testing conventions

- Vitest, colocated `__tests__/` directories at both module root and `scene/`.
- Pure math files get exhaustive tests (rigid-motions: 45 transform-math, 16 match-scoring, 19 round-generator, 20 scene-math). Keep math pure so this stays cheap.
- Test the state machine: sequence order, transitions, stage mapping.
- Test copy files too (`dilations-copy.test.ts` precedent) — copy is data.
- `pnpm vitest run src/components/modules/<name>` for a single module; `pnpm vitest --browser` for Storybook/browser tests.

## Bundle & PWA

- Manual chunks in `vite.config.ts`: `three`, `gsap`, `radix`. Heavy 3D lazy-loaded via React.lazy.
- vite-plugin-pwa (Workbox generateSW): app must remain fully functional offline after first load — keep new assets within the precache pattern.
