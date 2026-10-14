# About this app: Electrical Engineering Competency

Developer handover document. Read this before making changes.

## 1. Overview

**Electrical Engineering Competency**, subtitled *Electrical Power Engineering Visualisation*, is an interactive, educational exhibit for junior electrical trainees. It shows one **fictional** facility power network, from utility supply through transformer, breakers, switchboard and distribution down to final circuits, plus an essential-power branch made up of a standby generator, an ATS and a UPS.

Trainees can:
- See recognisable SVG drawings of industrial equipment.
- Tap any equipment to inspect it in three views: **External**, **Internal** (an educational cutaway) and **Network** (what is upstream and downstream).
- Cut the normal supply and watch the UPS bridge the gap while the generator starts and takes over the essential branch.

What it deliberately is **not**: a quiz app, a learning management system, a dashboard, an operational switching trainer, or a depiction of any real military or other infrastructure. There are no accounts and no AI chatbot.

## 2. Pages

| URL | File | Purpose |
| --- | --- | --- |
| `/` | `src/routes/index.tsx` | Home page with a short intro, three feature cards, a phone scrolling tip, and the **Enter simulation** button |
| `/lab` | `src/routes/lab.tsx` | The full simulation: header, simulation bar with the power switch, network canvas, inspection panel, system summary and footer |

In the lab, the logo in the header links back to `/`. Each route defines its own `head()` with a unique title, description and og tags. Keep it that way.

## 3. Tech stack and dependencies

- **Framework:** TanStack Start v1 (React 19, SSR, file-based routing through `@tanstack/react-router`), built with Vite. The build config comes from `@lovable.dev/vite-tanstack-config`. Do not add the plugins it already includes.
- **Runtime target:** an edge worker (Cloudflare Workers / workerd) via `nitro`. Server code must not rely on Node-only APIs. The app currently has no server logic.
- **Styling:** Tailwind CSS v4, configured entirely in `src/styles.css`. There is no `tailwind.config.js`. Most of the lab's styling is hand-written CSS classes in that same file (`.lab-header`, `.network-svg`, `.power-switch`, and so on).
- **UI kit:** shadcn/ui (Radix-based) in `src/components/ui/`. Only `Button` is used heavily. The many `@radix-ui/*`, `cmdk`, `vaul`, `recharts`, `react-hook-form`, `zod`, `date-fns`, `embla-carousel-react`, `input-otp`, `react-day-picker` and `react-resizable-panels` packages are template defaults. They are mostly unused today but safe to keep.
- **Icons:** `lucide-react`.
- **Data layer:** `@tanstack/react-query` is wired in `__root.tsx` but not used, because there is no data fetching.
- **Fonts:** Google Fonts **Barlow** (body and headings) and **IBM Plex Mono** (technical labels), loaded through a `<link>` in `src/routes/__root.tsx`. Never `@import` remote URLs in `styles.css`.
- **Testing:** Vitest with jsdom and Testing Library.
- **Tooling:** TypeScript, ESLint, Prettier. The package manager is **Bun**, and `bunfig.toml` applies a 24-hour minimum release age to new packages.

## 4. Systems and APIs

- **No backend, database, authentication, storage or third-party APIs.** Lovable Cloud is not enabled.
- All simulation state is plain React state in `src/routes/lab.tsx`. Nothing persists between visits.
- The only outside network request is the Google Fonts stylesheet.
- If you ever add persistence or server logic, use TanStack `createServerFn` (not Supabase Edge Functions) and Lovable Cloud. Keep in mind the product rules in section 8 (no accounts or progress tracking).

## 5. Architecture and file map

```text
src/
  routes/
    __root.tsx        HTML shell, fonts, global meta, 404/error pages
    index.tsx         Home page
    lab.tsx           Simulation page; owns phase, selected equipment, resetKey, info notice
  components/lab/
    NetworkCanvas.tsx SVG network (viewBox 1160x760): node positions, connection
                      paths, energy pulses, pan/drag, pinch and wheel zoom, zoom tools
    PhoneNetwork.tsx  Phone-width vertical SVG network; normal page scrolling, no canvas pan or zoom
    EquipmentArt.tsx  Reusable SVG drawing per EquipmentId (powered/running props)
    InternalView.tsx  Cutaway views with labelled internal parts
    InspectionPanel.tsx Side panel on desktop, expandable bottom sheet on phones
  lib/lab/
    equipment.ts      Typed equipment content and getPowerState()
    equipment.test.ts Logic and content tests
  styles.css          Design tokens and all lab CSS
  routeTree.gen.ts    GENERATED. Never edit by hand
```

Key types in `equipment.ts`:
- `EquipmentId`: `utility | transformer | mccb | switchboard | distribution | mcb | generator | ats | ups | cable | earth | lighting | fan | essential`
- `Equipment`: name, tag, category, type, `definition`, `appearance`, `inside`, `principle`, `purpose`, `connection`, `remember`, `parts[]`, `upstream`, `downstream`
- `SupplyPhase`: `normal | starting | backup`
- `getPowerState(phase)` returns flags (`normal`, `generator`, `ats`, `battery`, `essential`) that drive every visual state.

`cable` and `earth` are not drawn as network nodes. They open from the "Cable construction" and "Protective earthing" buttons on the canvas.

## 6. Simulation behaviour

1. **Normal:** the utility supplies everything, and the UPS runs online in double-conversion mode.
2. When the user taps the power switch ("Tap to cut power"), the phase becomes **starting**. Normal circuits go inactive, the ATS is mid-transfer, and the UPS battery keeps the essential load alive.
3. After **4.5 seconds** (a `setTimeout` in `lab.tsx`, illustrative only), the phase becomes **backup**: the generator runs and supplies the essential branch through the ATS and UPS.
4. Tapping "Tap to restore power" returns the phase to **normal**.
5. **Reset View** sets the phase back to normal, closes the inspection panel and remounts the canvas through `resetKey`, which resets zoom and pan.

The power switch is a `role="switch"` button with the `.power-switch` styles. It is intentionally large, pulsing and labelled so users understand it is the main control. Keep it obvious. On phones, the simulation bar sticks to the top of the viewport while the network scrolls, keeping the cut/restore power switch and current supply status accessible. The redundant control introduction is hidden for a compact bar. Its opaque background, safe-area padding and stacking order keep it readable above the network and inspection sheet; the sheet height is capped to leave room for the controls.

## 7. Design system

- A dark industrial engineering look: deep navy and charcoal surfaces, cyan accents, off-white text.
- Semantic state colours, always used as CSS variables: `--energized` (green), `--transitional` (amber), `--inactive` (grey), `--earth`, plus `--panel`, `--grid`, `--light-glow` and the `--art-*` palette used by the equipment drawings.
- Never hardcode colours such as `text-white` or `#hex` in components. Add a token to `styles.css` instead.
- Motion is CSS-only (energy pulses, switch pulse). `prefers-reduced-motion` turns off all animation.
- **Breakpoints:** 1100px (compact desktop) and **767px** (phone). On phones, PhoneNetwork renders a screen-width vertical SVG with readable equipment labels and live source connections. Users scroll the page normally, with no canvas pan or zoom controls. Desktop retains the original canvas. The inspection panel remains a bottom sheet (56dvh, expandable to 89dvh).

## 8. Product rules and conventions (do not break)

- The network must always be labelled **FICTIONAL TRAINING NETWORK — EDUCATIONAL VISUALISATION**, and the disclaimers ("not for operational use") must stay visible.
- Never depict real military infrastructure, feeder layouts, operating procedures, protection settings or vulnerabilities.
- Engineering accuracy: the UPS and the standby generator serve different purposes, and protective earth is **never** the normal path for load current. Energy pulses represent conceptual energy transfer, not literal electron movement.
- No quizzes, scores, progress tracking, accounts, onboarding flows or chatbots.
- Equipment content lives in `equipment.ts`, separate from the drawings and the UI. Keep that separation.
- Every route needs its own `head()` metadata. Never edit `routeTree.gen.ts`.
- `AGENTS.md` holds the architecture rules, and project memory in Lovable holds the product rules.

## 9. Running and testing

```sh
bun install
bun run dev      # dev server
bun run build    # production build
bunx vitest run  # tests
```

Tests:
- `src/lib/lab/equipment.test.ts` checks the supply logic for each phase, that the battery bridges the gap before the generator takes over, and that every piece of equipment has at least 3 internal parts and at least 60 characters of text in every content field.
- `src/test/app-routing.test.tsx` checks that `/` matches a real route.

## 10. Extending the app

**Adding a new piece of equipment:**
1. Add its id to `EquipmentId` and a full entry to `equipment` in `equipment.ts`. Every text field needs more than 60 characters and there must be at least 3 parts, otherwise the tests fail.
2. Draw it in `EquipmentArt.tsx` (viewBox `0 0 200 170`) and respect the `powered` prop.
3. If it has internal detail, add its cutaway in `InternalView.tsx`.
4. Place it in the `nodes` array in `NetworkCanvas.tsx` (x, y, width) and add `line(...)` connection paths with the right supply flag and `related` ids.
5. Add the equipment and its connections to PhoneNetwork.tsx for the phone layout.
6. Update the energised logic (`energised` in NetworkCanvas, `powered` in InspectionPanel) if its supply source is unusual.

**Adding a new supply state:** extend `SupplyPhase` and `getPowerState`, add tests, then update the switch, the status text and the system summary in `lab.tsx`, and the node state labels in `NetworkCanvas.tsx`.

## 11. Known limitations and next ideas

- The phone network uses a long vertical layout to preserve equipment readability and both supply branches. Some page scrolling is required; the entire network is not simultaneously visible.
- Transition timing is illustrative, not physical. Battery runtime is not modelled.
- Nothing is saved between visits.
- Some shadcn components and their packages are unused and could be trimmed.
