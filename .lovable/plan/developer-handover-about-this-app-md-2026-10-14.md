# Developer handover: about-this-app.md

Create one file, `about-this-app.md`, at the project root. It gives the next developer everything they need to keep building AIRBASE POWER LAB consistently.

## Sections

1. **Overview**: what the app is (an interactive, educational electrical power network exhibit for a fictional facility), who it is for, and what it deliberately is not (not a quiz app, not a learning platform, not an operational switching trainer).
2. **Pages**: the home page (`/`) with its "Enter simulation" button, and the simulation itself (`/lab`).
3. **Tech stack and dependencies**: TanStack Start v1 (React 19, Vite 7, file-based routing), Tailwind v4 configured in `src/styles.css`, shadcn/ui, lucide-react icons, Google Fonts (Barlow and IBM Plex Mono), and Vitest for tests. The full dependency list is read from `package.json`, with what each package is used for. Bun is the package manager.
4. **Systems and APIs**: no backend, no database, no login, no outside APIs, and no data saved anywhere. All simulation state lives in the browser. Fonts are the only outside network request. The app deploys to an edge worker (Cloudflare-style) runtime.
5. **Architecture and file map**:
   - `src/lib/lab/equipment.ts`: equipment content, network layout and the `getPowerState` supply logic (phases: normal, starting, backup).
   - `src/components/lab/`: NetworkCanvas (the SVG network with pan and zoom), EquipmentArt (the SVG equipment drawings), InternalView (the cutaways) and InspectionPanel (the details panel, which becomes a slide-up sheet on phones).
   - Routes, `__root.tsx`, and the generated route tree, which must not be edited by hand.
6. **Simulation behaviour**: what happens when the user cuts power. The UPS bridges the gap while the generator starts, which takes 4.5 seconds and is illustrative only; the generator then supplies the essential branch. This section also covers how the power switch, reset and inspection views work.
7. **Design system**: the semantic colour tokens (energized, transitional, inactive, earth, panel, and others), the dark technical look, the font choices, the rule against hardcoded colours, and support for reduced motion. It also covers the phone breakpoint at 767px and the bottom-sheet behaviour on phones.
8. **Conventions and rules**: from AGENTS.md and project memory, including the safety disclaimers and features that are deliberately left out, plus a reminder that each route needs its own page title and description.
9. **Testing and running**: how to run the app (`bun install`, `bun run dev`) and the tests (`bunx vitest run`), and what the existing tests cover.
10. **Extending the app**: step-by-step instructions for adding a new piece of equipment (data entry, drawing, network position, connection lines, internal parts) and for adding a new supply state.
11. **Known limitations and next ideas**: the phone layout of the network is still dense, the timings are illustrative, and nothing is saved between visits.

## Technical details
- Before writing, read `package.json`, `AGENTS.md`, the project memory, `equipment.ts` and `styles.css` so that every claim in the document is accurate.
- Documentation only. No code changes.
