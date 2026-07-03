# GateLabs

Interactive digital logic learning app for students exploring logic gates, combinational/sequential circuits, and TTL ICs. Runs entirely in the browser — no installation required.

Built with React 19 + TypeScript + Vite 6. [Live demo](https://gatelabs.vercel.app)

## Modules

| Module | Contents |
|--------|----------|
| **Logic Gates** | AND, OR, NOT, NAND, NOR, XOR, XNOR — with interactive input toggles, truth tables, circuit diagrams, Boolean expressions, and mnemonics |
| **Combinational Circuits** | Half/Full Adder, Half/Full Subtractor, MUX, DEMUX, Decoder, Encoder — with block diagrams and Boolean equations |
| **Sequential Circuits** | SR Latch, D Flip-Flop, JK Flip-Flop, T Flip-Flop — clock-aware simulation and state tables |
| **TTL ICs** | 7400, 7402, 7404, 7408, 7432, 7486, 74266 — interactive DIP pinout diagrams with datasheet links |

## Tech Stack

- **Framework:** React 19, TypeScript
- **Build:** Vite 6
- **Styling:** Tailwind CSS 4
- **Animations:** Motion (Framer Motion)
- **Icons:** Lucide React
- **Fonts:** Inter, JetBrains Mono, Geist
- **Images:** Cloudinary CDN

## Getting Started

```bash
git clone https://github.com/Md-Zainulabdin/gatelabs.git
cd gatelabs
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start dev server on port 3000 |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build |
| `npm run lint` | TypeScript type-check (`tsc --noEmit`) |

## Project Structure

```
src/
├── main.tsx           # App entry point
├── App.tsx            # Root component with routing
├── index.css          # Global styles + Tailwind
├── libs/
│   ├── types.ts       # Shared TypeScript types
│   └── constants.tsx  # Gate, IC, circuit definitions
├── hooks/
│   ├── useSequential.ts
│   ├── useCombinational.ts
│   └── useImageLoader.ts
└── components/
    ├── views/         # Page-level views (LogicGates, Combinational, Sequential, ICs)
    ├── ui/            # Reusable UI (Navbar, Hero, Footer, TruthTable, SidebarSelection, OptimizedImage)
    ├── svg/           # SVG node components
    └── diagrams/      # Circuit diagram renderers
```

## Contributing

Contributions are welcome. Please keep pull requests focused — one feature or fix per PR.

1. Fork the repo
2. Create a feature branch (`git checkout -b feat/your-feature`)
3. Commit your changes
4. Push and open a PR

If you're planning a large feature (like the v2 Playground canvas), open an issue first to discuss.

## Roadmap

- **v1 (current):** Logic gates, combinational circuits, sequential circuits, IC pinouts
- **v2 (planned):** Drag-and-drop playground canvas, real-time circuit simulation, Boolean equation generation, K-map simplification, export tools

## License

MIT — see [LICENSE](LICENSE).
