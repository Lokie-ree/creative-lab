# Lessons Learned — Cross-Module Battle Scars

Hard-won constraints extracted from the as-built ARCHITECTURE.md docs of all three geometry modules (M1 rigid-motions, M2 dilations, M3 pythagorean-theorem). Anything listed as appearing in 2+ modules was independently rediscovered — treat those as **load-bearing rules**, and as extraction candidates when shared packages get reconsidered post-deadline.

## WebGL / R3F hard constraints (all three modules)

- **drei `<Text>` is forbidden.** It uses troika-three-text, which creates a secondary offscreen WebGL context. React StrictMode double-mounts in dev; together they exhaust Chromium's ~8-context limit and the *main scene context gets killed on load* (`THREE.WebGLRenderer: Context Lost`). Use **SpriteLabel**: render text to a 2D `<canvas>` → `THREE.CanvasTexture` → `PlaneGeometry` mesh. Zero extra contexts. Same rule for drei `<Html>`.
- **No `<primitive object={new THREE.X()}>` in JSX** — creates a new GPU object every render. Geometries in `useMemo`/`useRef`, disposed in `useEffect` cleanup.
- **No `<line>` in JSX** — React resolves it to `SVGLineElement`, not a Three.js line. Use `<lineSegments>` or `<lineLoop>`.
- **GSAP-animated geometry must be imperative.** If GSAP/`useFrame` drives vertex positions, the reconciler must not own the geometry: create `BufferGeometry` in `useRef`, attach once in `useEffect`, update via `attr.setXYZ` + `attr.needsUpdate = true` in `useFrame`, and **never put JSX geometry children on the same mesh** — the two owners fight.
- **Dashed lines:** build manual paired segments (M3's `buildDashedConnector` pure function), not `LineDashedMaterial` — it requires `computeLineDistances()` and misbehaves in R3F.
- Include `ContextRecovery` (webglcontextlost/restored) in every Canvas.

## React timing traps (bit M1 and M3 independently)

- **React 18 batching silently kills earned reveals.** If `setShownReveals`/`RECORD_REVEAL` runs in the same handler as the state change that sets match/completion, both render together — the component sees `isMatch=true` AND `shownReveals.has(key)=true` simultaneously, so `firstMatch` is always false and reveal copy never displays. Fix: the student earns on CHECK; the key is **recorded on NEXT/advance** (M1: in `handleNext`, not `handleCheck`; M3: `RECORD_REVEAL` dispatched before `ADVANCE_ROUND`). Whichever direction, the recording and the reveal-render must not land in the same batch.
- **Transition detection needs a prev ref.** A `useEffect` keyed on `state === 'visible'` fires on *every* render in that state, re-triggering animations. Store the previous value in a `useRef` and act only on the actual transition (M3 `prevSquareStateRef`).
- **Every new guide/round state must be audited against ControlStrip.** Adding `synthesis-reveal` without a ControlStrip case shipped a screen with *no buttons*. Rule: a state isn't done until it maps to a button set (or CONTINUE).
- **Input planes must be gated by state.** M1's `DragPlane` mounting in capstone let pointer events target a ghost that doesn't exist in that state. Gate interaction surfaces explicitly (`guideState !== 'capstone'`), don't rely on the draggable thing being absent.

## GSAP state hygiene (M3, generalizes)

- **Tweened material values don't reset on re-render.** GSAP-animated `material.opacity` carries over when a component re-renders with new geometry/round. When the driving flag flips back (round advance), write initial values **synchronously** — not via a tween — or the next round starts with stale visible state.
- **Callback refs for mount-time animation.** For elements animating on mount, `ref={(node) => { if (node) gsap.to(...) }}` fires synchronously on mount — simpler and more reliable than `useEffect` + `useImperativeHandle`.
- **Animate color and opacity in one timeline** when they communicate together (M3's right/non-right flash) — separate tweens desync by a frame.

## Camera rules (M1, adopted by M2/M3)

- **`useFrame`, not `useEffect`,** for zoom/frustum from viewport size — `useEffect` lags one frame on resize, briefly showing the wrong zoom.
- **Update BOTH zoom and frustum planes.** Orthographic zoom alone is insufficient; on instant aspect flips (Android Chrome 90° rotation) stale pixel-unit frustum planes clip content. Keep planes in pixel units (`±size.width/2`, `±size.height/2`) matching R3F defaults; `zoom = shorterSide / (worldRange × 2)`.
- **Deadband the updates** (`>0.001` zoom, `>0.5px` per plane) to avoid `updateProjectionMatrix` every frame.
- **Camera offsets rot.** M1's Y=2 offset was right for a Q1 pre-image, merely "tolerable" after the fixture moved to Q2/Q3. When a fixture or target range changes, re-derive the camera center — it's part of the visual spec block, re-spec it.

## Layout & DOM animation

- **Height reveals: `grid-template-rows: 0fr → 1fr`** with inner `overflow-hidden min-h-0` (300ms ease-out). Conditional `return null` destroys transition state and causes layout shift; animating `height` triggers reflow. Pattern used for FormulaReadout and formula strips in M1 and M3.
- **Math notation is DOM, not Three.js.** FormulaReadout is a DOM overlay in the layout grid — typographic content (kerning, superscripts) is free in the DOM and miserable on SpriteLabel canvases.
- **Watch axis-label collision zones** (M1: ±1 labels at y=−0.7 / x=−0.65 must not tighten). Document the no-go zone in the spec block.

## Math & composition models

- **Two composition models exist; never conflate them.** Centroid-relative composition (M1 `computeGhostVertices`: translate → find translated centroid → flip/rotate around *that* centroid — order is load-bearing) serves the draggable ghost. Origin-based composition (`applySequence`: each transform applied to the previous result) serves scoring and sequence previews. Wrong order/model produces *visually plausible but geometrically wrong* results — the worst failure class. Comment the order, test it.
- **Local transforms are a pedagogy decision.** FLIP/ROTATE act around the ghost's own centroid precisely so one button-press can't jump to the answer — the student must position first. If a control could solve the task in one press, redesign it as local.
- **`-0` breaks Vitest deep equality** (`Object.is(-0, 0)` is false). Pure math negating `+0` returns `-0`; use `toBeCloseTo(0)` for zero-coordinate cases.

## Scoring & feedback shape

- **Match scoring varies by stage on purpose.** Translate gets a `close` state (centroid near, vertices off); reflect and capstone deliberately don't — reflect's orientation error is visually obvious and gap lines teach better, and capstone's live preview means the student already sees proximity before CHECK. When adding a stage, *decide* whether `close` earns its place rather than inheriting it.
- Tolerances are per-concern constants (0.5 vertex match in M1, 0.75 centroid in M2) — declare in `constants.ts`, never inline.

## Accessibility conventions (M3, the standard going forward)

- Phase transitions: `announce(label, 'polite')`. Correct answers: `announce(revealText, 'assertive')` + `navigator.vibrate(80)`. Incorrect: polite.
- Progress dots: `aria-label="Round N of M"` on the container, dots `aria-hidden`.
- Toggle groups: `role="radiogroup"`/`role="radio"`/`aria-checked`.
- Collapsed-but-mounted reveals: `aria-hidden` tied to the visibility flag.
