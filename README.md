# PowerLab Visualizer

# BUILD A NEW PROJECT FROM SCRATCH: AIRBASE POWER LAB
## An Interactive Electrical Engineering Visualisation Laboratory

# 1. PROJECT OVERVIEW

Build a completely new, standalone, production-quality interactive web application called:

**AIRBASE POWER LAB**

Subtitle:

**Electrical Power Engineering Visualisation**

This is a new project. Do not assume any existing code, pages, assets, components, or previous application architecture.

The application is an interactive electrical engineering visualisation laboratory designed to supplement traditional engineering training.

Its intended audience is junior electrical engineering trainees who have received classroom instruction but need a more intuitive understanding of how electrical equipment physically looks, how it functions internally, and how multiple components operate together as an interconnected electrical power system.

The application may be accessed through a QR code placed on a physical Electrical Power Engineering information board.

**The central objective is not to test knowledge. It is to make electrical engineering concepts visually understandable.**

The core learning philosophy is:

**SEE → INSPECT → UNDERSTAND → VISUALISE → CONNECT**

A trainee should be able to open the application and immediately interact with a functioning visual representation of an electrical power system.

The application must resemble a virtual engineering laboratory, not a conventional educational website.

---

# 2. NON-NEGOTIABLE PRODUCT REQUIREMENTS

The entire application must revolve around ONE integrated electrical engineering simulation.

Do not build:

- Landing pages.
- Welcome screens.
- Onboarding sequences.
- Home dashboards.
- Explore pages.
- Challenge pages.
- Separate simulation pages.
- Quizzes.
- Assessments.
- Knowledge checks.
- Learning progress trackers.
- Completion percentages.
- Progress bars.
- Achievements or badges.
- Student profiles.
- Instructor dashboards.
- Learning management systems.
- Authentication systems.
- Databases.
- AI chatbots.
- Decorative features unrelated to engineering visualisation.

When the user opens the website, they must immediately see the electrical power simulation.

There should be no introductory step between entering the website and interacting with the system.

The simulation is the application.

---

# 3. PRIMARY USER EXPERIENCE

Imagine a junior engineer scanning a QR code using a smartphone.

The website opens directly into an interactive electrical power network.

The trainee immediately sees physically recognisable equipment connected through electrical cables.

For example:

A realistic transformer is connected to a main switchboard.

The main switchboard connects to a distribution board.

The distribution board supplies lighting, ventilation equipment, and other fictional facility loads.

An alternate power supply system is represented through a generator, automatic transfer arrangement, and UPS.

Electrical power is visually represented through animated paths.

The trainee taps the transformer.

The transformer becomes highlighted.

An information panel opens, showing a realistic enlarged view of the transformer.

The trainee can inspect its external appearance, internal construction, and underlying operating principle.

The trainee can then return to the network and understand how that transformer connects to the rest of the electrical system.

This experience should apply consistently to every major electrical component.

**The trainee must learn by observing and interacting, not by navigating between text-heavy pages.**

---

# 4. ELECTRICAL NETWORK ARCHITECTURE

Create a fictional, simplified industrial facility electrical distribution network.

The primary conceptual network should follow:

**UTILITY SUPPLY → TRANSFORMER → MAIN SWITCHBOARD → DISTRIBUTION BOARD → ELECTRICAL LOADS**

Include representative protective switching devices at appropriate conceptual locations.

Provide a separate simplified emergency-power branch containing:

**STANDBY GENERATOR → AUTOMATIC TRANSFER ARRANGEMENT → DESIGNATED ESSENTIAL LOADS**

Include a UPS connected to a designated suitable load to demonstrate temporary uninterrupted power continuity.

The UPS and generator must serve distinct educational purposes.

The network must demonstrate the relationship between:

- Electrical power sources.
- Voltage transformation.
- Electrical distribution.
- Circuit protection.
- Electrical loads.
- Alternate electrical supply.
- Uninterruptible power supply.
- Electrical cables.
- Protective earthing.

The system must be technically coherent.

Do not place components in arbitrary arrangements simply to make the diagram visually attractive.

Use a fictional industrial facility, not an actual military installation.

Clearly identify the network as:

**FICTIONAL TRAINING NETWORK — EDUCATIONAL VISUALISATION**

Do not reproduce actual airbase layouts, feeder configurations, operational procedures, protection settings, SCADA interfaces, or infrastructure vulnerabilities.

---

# 5. MOST IMPORTANT REQUIREMENT: REALISTIC ELECTRICAL EQUIPMENT

The application's greatest priority is the physical realism of its electrical equipment.

**Do not use generic boxes with component names written inside them.**

Do not use simplistic Lucide icons as substitutes for electrical equipment.

Do not create cartoon-like representations.

Each component must resemble an identifiable piece of industrial electrical equipment.

Use accurate representative visual references.

Prefer detailed SVG illustrations or high-quality equipment images where appropriate.

Where internal structures are shown, use technically credible educational cutaways.

Avoid fabricated internal mechanisms or misleading mechanical details.

Every major component must have three visual perspectives:

1. External equipment appearance.
2. Internal construction and working principle.
3. Relationship with the overall electrical network.

The following components must be implemented.

## A. MINIATURE CIRCUIT BREAKER (MCB)

Create a realistic visual representation of a typical DIN-rail-mounted miniature circuit breaker.

External visual characteristics:

- Narrow rectangular insulated housing.
- Realistic modular proportions.
- Front operating toggle.
- ON/OFF identification.
- Upper and lower terminal connection areas.
- Terminal screw positions.
- Manufacturer-style information label.
- Representative current rating.
- DIN-rail mounting feature.
- Single-pole configuration as the primary example.

Use an accurate industrial appearance.

Do not represent the MCB as a generic electrical switch.

### Internal visualisation

Provide a simplified educational cross-section showing:

- Fixed electrical contact.
- Moving electrical contact.
- Mechanical operating mechanism.
- Thermal trip element.
- Magnetic trip element.
- Arc chute.
- Incoming and outgoing terminals.

Provide an animated conceptual illustration showing the difference between an open and closed contact.

Explain:

- What a circuit breaker is.
- Why circuit breakers are used.
- How current passes through the device.
- What happens when the contacts separate.
- The difference between switching and protective tripping.
- Why arc interruption matters.

Do not include actual trip settings or operational instructions.

## B. MOULDED CASE CIRCUIT BREAKER (MCCB)

Provide a separate realistic MCCB illustration.

External characteristics:

- Larger moulded insulating enclosure.
- Wider body than an MCB.
- Multiple pole arrangement.
- Prominent front operating handle.
- Identification label.
- Incoming and outgoing connection terminals.
- Representative trip-unit area.

Explain the differences between an MCB and MCCB, including typical application and physical construction.

The trainee should be able to visually distinguish these two types of circuit breakers.

## C. INDUSTRIAL DIESEL GENERATOR

Create a realistic industrial diesel generator set.

External view:

- Rectangular acoustic enclosure or exposed generator assembly.
- Metal housing.
- Ventilation grilles.
- Access panels.
- Cooling radiator.
- Exhaust arrangement.
- Base frame.
- Control panel.
- Realistic industrial proportions.

Internal view:

- Diesel engine.
- Crankshaft and mechanical drive.
- Alternator.
- Rotor.
- Stator.
- Cooling system.
- Simplified control equipment.

### Animated operating principle

Illustrate:

**Fuel energy → engine rotation → alternator rotation → electrical output**

Show mechanical rotation conceptually.

Provide an internal alternator animation demonstrating electromagnetic induction.

Explain how mechanical energy is converted into electrical energy.

Distinguish a generator from a battery or UPS.

Avoid representing an industrial generator as a simple lightning-bolt icon.

## D. POWER TRANSFORMER

Create a realistic three-phase industrial transformer.

Choose a clearly identified representative transformer type.

External appearance should include applicable features such as:

- Main enclosure or tank.
- Cooling fins or radiator assemblies.
- Terminal connection areas.
- Bushings where appropriate.
- Nameplate.
- Mounting base.
- Earthing connection.

### Internal view

Show:

- Magnetic core.
- Primary winding.
- Secondary winding.
- Magnetic flux path.
- Electrical terminals.

### Animated operating principle

Illustrate alternating magnetic flux linking the primary and secondary windings.

Explain:

- Electromagnetic induction.
- Voltage transformation.
- Turns ratio.
- Why transformers are used in power distribution.
- The difference between step-up and step-down transformation.

Make clear that transformers transfer electrical energy between circuits rather than generate electrical energy.

## E. MAIN LOW-VOLTAGE SWITCHBOARD

Create a realistic industrial low-voltage switchboard lineup.

External appearance:

- Multiple adjacent metal cubicles.
- Industrial cabinet doors.
- Incoming section.
- Outgoing feeder sections.
- Status indicators.
- Equipment labels.
- Ventilation features.
- Realistic panel proportions.

### Internal view

Show a simplified sectional illustration containing:

- Incoming protective device.
- Main busbars.
- Outgoing protective devices.
- Feeder connections.
- Supporting insulation.

Explain how the main switchboard receives and distributes electrical power.

Demonstrate the role of busbars.

Animate the conceptual distribution of electrical energy from the incoming section toward multiple outgoing feeders.

## F. DISTRIBUTION BOARD

Create a realistic wall-mounted distribution board.

External appearance:

- Rectangular metal or insulated enclosure.
- Hinged access door.
- Identification label.
- Appropriate industrial proportions.

Internal appearance:

- Incoming protective device.
- Multiple MCBs.
- DIN rails.
- Busbar arrangement.
- Neutral bar.
- Protective earth bar.
- Organised outgoing conductors.
- Circuit identification labels.

Explain how electrical power is distributed to final circuits.

Show the relationship between the distribution board and its connected loads.

## G. UNINTERRUPTIBLE POWER SUPPLY (UPS)

Create a realistic industrial UPS cabinet.

External appearance:

- Industrial enclosure.
- Ventilation grilles.
- Control display.
- Status indicators.
- Representative battery subsystem.

### Internal operating principle

Create a simplified functional illustration showing:

**AC INPUT → RECTIFIER → DC LINK → INVERTER → AC OUTPUT**

Include battery energy storage connected appropriately to the DC subsystem in the chosen illustrative UPS architecture.

Explain:

- AC-to-DC conversion.
- DC-to-AC conversion.
- Battery energy storage.
- Temporary electrical continuity.
- The difference between UPS support and standby generator supply.

Use a clearly identified representative online double-conversion UPS concept.

Do not imply all UPS designs operate identically.

## H. ELECTRICAL CABLES

Show a representative industrial power cable.

Provide a realistic external cable illustration and a layered cross-sectional view.

Show applicable layers such as:

- Conductor.
- Electrical insulation.
- Protective or screening layers.
- Outer sheath.

Explain the purpose of each layer.

Include a simple representation of cable connections between major equipment.

## I. PROTECTIVE EARTHING

Create a simplified educational illustration of protective earthing.

Show:

- Protective earth conductor.
- Equipment enclosure bonding.
- Representative earthing connection.

Explain why protective earthing is important for electrical safety.

Do not depict the protective earth conductor as the normal return path for load current.

---

# 6. MAIN NETWORK VISUALISATION

The main simulation must use a visually structured network canvas.

Each major equipment illustration should be positioned logically within the fictional electrical network.

Equipment should be visually large enough to recognise.

Electrical connections should be clearly drawn.

Use smooth connection paths and restrained animated effects.

### Animated power-flow behaviour

When a network path is energised:

- Highlight the connected electrical path.
- Display moving light pulses along the connection.
- Use a subtle glow to indicate energised status.
- Show the downstream equipment responding appropriately.

When a path is de-energised:

- Remove moving pulses.
- Dim the connection.
- Change relevant status indicators.
- Stop corresponding load animations.

The animation is a conceptual representation of electrical energy transfer, not a literal depiction of electrons moving through an AC network.

Do not animate disconnected paths as though they remain energised.

---

# 7. PHYSICAL EFFECTS AT THE LOAD

The simulation should demonstrate what electrical energy accomplishes.

Include three representative fictional facility loads.

### Lighting

Use a realistic industrial LED lighting fixture.

When the connected circuit is energised, the light illuminates.

When de-energised, it turns off.

### Ventilation motor

Use a realistic industrial fan or motor-driven ventilation unit.

When energised, the fan rotates.

When de-energised, the fan stops.

### Essential equipment cabinet

Use a generic electrical equipment cabinet.

Include an energised-state indicator.

This equipment should demonstrate the conceptual role of designated alternate or UPS-supported electrical supply.

The electrical network must visibly influence the behaviour of the connected loads.

---

# 8. COMPONENT INSPECTION SYSTEM

When a trainee selects any major component, open a detailed inspection panel.

Do not navigate to a separate page.

On desktop, display a right-side panel.

On mobile, display an expandable bottom sheet.

The panel must include three views.

### VIEW 1 — EXTERNAL

Show a large, realistic illustration of the selected component.

Provide a detailed explanation of its physical appearance and common identifying features.

### VIEW 2 — INTERNAL

Show a technically credible internal cutaway.

Allow the trainee to select highlighted internal elements.

Each selected element displays an explanation of its function.

Use simple animations where they help demonstrate the working principle.

### VIEW 3 — NETWORK

Highlight the selected component's position within the main electrical system.

Show its upstream and downstream relationships.

Explain how it interacts with connected equipment.

The trainee should be able to move between these views without losing their selected component.

---

# 9. ENGINEERING EXPLANATION STANDARD

Every major component must contain substantial educational content.

Do not provide only a short definition.

Use the following structure:

**WHAT IS IT?**

Define the component.

**WHAT DOES IT LOOK LIKE?**

Describe its characteristic external appearance.

**WHAT IS INSIDE IT?**

Explain its major internal parts.

**HOW DOES IT WORK?**

Explain the engineering principle.

**WHY IS IT NECESSARY?**

Explain the engineering problem it solves.

**HOW DOES IT CONNECT TO OTHER EQUIPMENT?**

Explain its role within the electrical power system.

**WHAT SHOULD A TRAINEE REMEMBER?**

Provide a concise summary of the most important engineering concept.

Use progressive disclosure so the initial panel remains readable.

Provide deeper explanations through expandable sections.

Use appropriate engineering terminology, but explain technical terms in accessible language.

The goal is genuine conceptual understanding rather than memorising definitions.

---

# 10. CONCEPTUAL INTERACTIVE DEMONSTRATIONS

Include only a few meaningful interactions.

Do not turn the application into an operational switching trainer.

### Interaction 1 — Normal supply availability

Allow trainees to compare the fictional network when normal supply is available and unavailable.

Show the corresponding downstream visual changes.

### Interaction 2 — Circuit breaker mechanism

Provide an isolated educational animation of a circuit breaker's open and closed contact states.

This should demonstrate the physical interruption of an electrical path.

### Interaction 3 — Transformer induction

Animate the simplified magnetic-flux relationship between the primary and secondary windings.

### Interaction 4 — Generator energy conversion

Animate the relationship between engine rotation, alternator operation, and electrical output.

### Interaction 5 — UPS energy conversion

Show how the representative UPS processes electrical energy and provides temporary continuity to its designated load.

Each interaction must directly support an engineering concept.

Avoid complex controls, configuration menus, or operational procedures.

---

# 11. MINIMAL USER INTERFACE

Create a professional dark-themed engineering visualisation environment.

### Top bar

Display:

**AIRBASE POWER LAB**

Subtitle:

**Electrical Power Engineering Visualisation**

Include a small Reset View button.

### Main canvas

Occupy the majority of the screen.

Display the interconnected electrical equipment and animated paths.

### Inspection panel

Appears only when a component is selected.

Contains realistic illustrations and detailed explanations.

### Compact controls

Provide only essential conceptual simulation controls.

Avoid excessive menus.

### Mobile behaviour

The application must be mobile-first.

Support:

- Tap-to-select equipment.
- Pinch-to-zoom.
- Pan.
- Expandable information sheet.
- Readable technical explanations.
- Large touch targets.
- Responsive equipment illustrations.

Do not force users to navigate through multiple pages.

---

# 12. VISUAL IDENTITY

Use a professional industrial engineering aesthetic.

Recommended palette:

- Deep navy background.
- Charcoal technical panels.
- Cyan highlights.
- Green energised-state indicators.
- Amber transitional indicators.
- Grey inactive connections.
- Off-white text.

Equipment illustrations should use realistic industrial colours rather than being recoloured entirely in neon blue.

Use subtle shadows, highlights, and depth.

The equipment must remain the visual centrepiece.

Do not allow decorative effects to overpower the technical content.

The interface should resemble a premium interactive science or engineering exhibit.

---

# 13. TECHNOLOGY STACK

Use:

- React.
- TypeScript.
- Tailwind CSS.
- Reusable React components.
- SVG for scalable network diagrams.
- CSS or lightweight animation techniques.
- Structured data objects for equipment information.

Use the standard Lovable development environment.

Avoid:

- Heavy 3D engines.
- Unnecessary backend services.
- Databases.
- Authentication.
- Large third-party dependencies.
- Complicated state-management libraries unless required.

Implement a centralised simulation state so the electrical network and visual animations remain consistent.

Optimise detailed equipment images for mobile performance.

Lazy-load secondary illustrations where practical.

Respect reduced-motion accessibility preferences.

---

# 14. DEVELOPMENT PRIORITIES

Lovable development credits are limited.

Prioritise the following deliverables.

**FIRST — REALISTIC EQUIPMENT**

The circuit breakers, transformer, generator, switchboard, distribution board, and UPS must look physically recognisable.

**SECOND — INTERCONNECTED NETWORK**

Create one coherent fictional electrical power system.

**THIRD — DYNAMIC VISUALISATION**

Animate conceptual electrical energy flow and connected load behaviour.

**FOURTH — INTERNAL COMPONENT VISUALISATION**

Provide meaningful educational cutaways and internal explanations.

**FIFTH — IN-DEPTH ENGINEERING CONTENT**

Explain the working principles and interrelationships of the components.

**SIXTH — RESPONSIVE USER EXPERIENCE**

Make the application intuitive on desktop and mobile.

If development complexity becomes excessive, reduce decorative effects and secondary animations before reducing engineering accuracy.

Do not create additional learning features.

---

# 15. FINAL ACCEPTANCE CRITERIA

The application must satisfy the following:

1. Opening the website immediately displays the electrical power network.

2. There is no landing page, onboarding, quiz, challenge, or completion tracker.

3. Major electrical equipment is visually recognisable.

4. Circuit breakers resemble real circuit breakers, with appropriate physical details.

5. The generator resembles a real industrial generator set.

6. Transformers, switchboards, distribution boards, and UPS equipment have credible external appearances.

7. Trainees can inspect simplified internal constructions.

8. Trainees can understand the working principle of each major component.

9. Animated electrical paths reflect the simulated network state.

10. Connected loads respond visually to changes in electrical supply.

11. Component explanations are detailed, accurate, and accessible.

12. The simulation functions on desktop and mobile.

13. All equipment and network arrangements remain fictional and educational.

14. No actual military infrastructure or operational control information is represented.

15. The finished application feels like an interactive engineering laboratory rather than a collection of educational pages.

---

# 16. FINAL BUILD INSTRUCTION

Create this application from scratch as a completely new Lovable project.

Do not attempt to import, refactor, migrate, or depend on any previous Airbase Power Lab implementation.

The entire project should be designed around one question:

**How can we make invisible electrical engineering processes visible, physically understandable, and intuitively interactive?**

Every feature must contribute directly to answering that question.

Prioritise equipment realism, engineering accuracy, dynamic power-flow visualisation, and detailed explanations.

Do not build a learning management platform.

Do not build a quiz application.

Do not build a static information board.

**Build a virtual electrical engineering laboratory where trainees can see the equipment, inspect its construction, understand its function, and observe how the entire electrical system works together.**

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/53925cc1-fe8d-4354-af61-0794ef975f79).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
