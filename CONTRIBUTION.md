# Contributing to GateLabs

Thanks for helping make GateLabs better. This guide covers everything you need to set up, understand, and contribute to the project.

## Requirements

- Node.js 20+
- npm 10+

## Local Setup

```bash
git clone https://github.com/Md-Zainulabdin/gatelabs.git
cd gatelabs
npm install
npm run dev
```

The dev server runs at `http://localhost:3000`.

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start the dev server on port 3000 |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Type-check the project (`tsc --noEmit`) |
| `npm run clean` | Remove the `dist/` directory |

Always run `npm run lint` before opening a pull request.

## Project Structure

```
src/
├── main.tsx                    # App entry point
├── App.tsx                     # Root component and tab routing
├── index.css                   # Global styles
├── libs/
│   ├── types.ts                # Shared TypeScript types
│   ├── constants.tsx           # Gate, circuit, and IC definitions
│   └── navigation.ts           # Tab registry
├── hooks/
│   ├── useCombinational.ts     # Combinational state
│   ├── useSequential.ts        # Sequential state + clock handling
│   └── useImageLoader.ts       # Image loading helper
└── components/
    ├── views/                  # Page-level views
    ├── ui/                     # Shared UI (Navbar, Hero, TruthTable, ...)
    ├── svg/                    # SVG node primitives
    └── diagrams/               # Circuit diagram renderers
```

## How Circuits Are Defined

All circuit data lives in `src/libs/constants.tsx`, typed by `src/libs/types.ts`.

- **Primitive gates**: `GATES` maps each `GateType` to its expression, truth table, and symbol.
- **Combinational circuits**: `COMBINATIONAL_CIRCUITS` entries implement `evaluate(inputs)` and expose `inputs`, `outputs`, `expression`, `truthTable`, and a `blockDiagram` renderer.
- **Sequential circuits**: `SEQUENTIAL_CIRCUITS` entries implement `evaluate(inputs, prevState, isRisingEdge)` and keep memory through `prevState`.
- **TTL ICs**: `ICS` entries describe each chip's pinout and datasheet link.

To add a new circuit, add a definition to the relevant map and register its block diagram in `src/components/diagrams/`. Views pick up new entries automatically.

## Coding Conventions

- TypeScript everywhere; use the existing types in `src/libs/types.ts`.
- Match the existing component style and Tailwind class conventions.
- Keep simulation logic pure and inside `evaluate` functions.
- Do not introduce new dependencies without discussing it in an issue first.
- Keep UI text concise and accurate for students.

## Adding a Circuit

1. Define the circuit in `src/libs/constants.tsx` under the correct map.
2. Add a `blockDiagram` renderer in `src/components/diagrams/CircuitDiagrams.tsx`.
3. Verify the truth/state table matches the `evaluate` logic.
4. Run `npm run lint` and test the circuit in the browser.

## Pull Request Guidelines

- One feature or fix per PR.
- Write a clear title and description of what changed and why.
- Reference any related issue.
- Confirm `npm run lint` passes.
- For large features (like the planned Playground canvas), open an issue first.

## Workflow

1. Fork the repo.
2. Create a branch: `git checkout -b feat/your-feature`.
3. Make your changes and run `npm run lint`.
4. Commit with a clear message.
5. Push and open a pull request.

## Roadmap

- **v1 (current):** Logic gates, combinational circuits, sequential circuits, IC pinouts.
- **v2 (planned):** Drag-and-drop playground, real-time simulation, Boolean equation generation, K-map simplification, export tools.

## Questions

Open an issue to discuss ideas, report bugs, or ask questions.
