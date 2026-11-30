# Canonical Facts — snapshot 2026-06-11

⚠️ **Steel (the Obsidian agentic-OS vault) is the living canonical source.** This file is a dated snapshot extracted from shipped code so the facts travel with the skill. Inside the repo or with Steel access, verify against those before relying on anything time-sensitive here. If shipped code disagrees with this file, the code wins — and flag the drift.

## Fixtures (the triangle situation)

| Module | Triangle | Source |
|---|---|---|
| rigid-motions | A(−3,−2) B(1,−1) C(−2,1) — scalene, centroid ≈ (−1.33,−0.67), spans Q2/Q3 | `rigid-motions/constants.ts` `PRE_IMAGE_VERTICES` |
| dilations | A(1,1) B(4,2) C(2,4) — scalene | `dilations/utils/constants.ts` `CANONICAL_TRIANGLE` |
| pythagorean-theorem | Right triangles by round (3-4-5, 5-12-13, 6-8-10, 8-15-17) — necessarily not the scalene fixture | `pythagorean-theorem/constants.ts` |

**Known drift:** the dilations comment claims "Same scalene triangle as M1" and the profile README claims one invariant fixture across the arc, but the two scalene triangles differ (edge vectors (4,1)/(1,3) vs (3,1)/(1,3)). Do not silently "fix" either module to match the other — surface the question. The *pedagogical intent* (one familiar shape so learners deepen a single mental model) stands; the literal coordinates need a ruling.

## Grid & tolerance constants

- Rigid motions: `GRID_RANGE = 9` (canvas shows −9..+9), `CONTENT_RANGE = 6` (vertices/labels clamped −6..+6), `WORLD_SCALE = 1` (math coords = world coords), ghost initial offset `(3,−3)` placing it in Q4.
- Dilations: `PREDICTION_TOLERANCE = 0.75` grid units (ghost centroid vs target centroid), `SCALE_FACTORS = [2, 3, 0.5, 0.333]`.
- Vertex labels: `A B C`; ghost/image primes use `\u2032` (A′ B′ C′), not apostrophes.

## Module registry (src/config/modules.ts)

| id | Title | Domain | Course | Status (2026-06) |
|---|---|---|---|---|
| sinewaves | Sinewaves | Trigonometry | advanced-math | Complete |
| rigid-motions | Rigid Motions | Geometry | geometry | Complete (4 phases + ISTE visibility sprint) |
| dilations | Dilations & Similarity | Geometry | geometry | Complete (4 phases) |
| pythagorean-theorem | Pythagorean Theorem | Geometry | geometry | Complete (4 phases) |
| vector-transformations | (linear algebra) | — | — | Implemented |
| phase-portraits | — | — | — | Placeholder / coming soon |

Module descriptions are questions by convention ("What stays the same when a shape moves?").

## Standards map (Grade 8 Geometry arc)

rigid-motions → 8.G.A.1–3 · dilations → 8.G.A.3–5 · pythagorean-theorem → 8.G.B.6–8. Full ALD mapping in `references/pedagogy.md`.

## Ecosystem (the four spokes + hub)

| Repo | Role | Live |
|---|---|---|
| creative-lab | Flagship student modules (R3F/GSAP) | creative-lab-five.vercel.app |
| iste-26 | Dual-mode lab guides (teacher config + student log) | iste-26.vercel.app |
| creative-lab-demos | SSR demo host (RR7, Docker) | creative-lab-demos.vercel.app |
| portfolio | Live module previews, design tokens mirrored oklch ↔ Three.js hex | randalllapointjr.dev |
| steel | Obsidian agentic-OS hub: canonical facts, sync registry, sprint docs | (private) |

**Sync discipline:** when a user-facing string/name/coordinate/URL changes, update every affected spoke in the same session. No monorepo until after the deadline ships.

## Framing & deadline

App is student-facing as **"IVLA STEM Club"** — no personal name in student UI. Everything converges on **ISTE LIVE 2026, Orlando, June 28 – July 1, 2026**.
