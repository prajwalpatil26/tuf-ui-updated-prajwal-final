# Interactive Premium Wall Calendar

A highly aesthetic, completely custom interaction dashboard styled like a premium physical calendar. Built for an international-level hackathon/competition, this layout embraces minimalist design principles, raw geometric scale, and buttery smooth mathematical physics to simulate an elegant interactive experience.

## Tech Stack & Choices

*   **Vite + React + TypeScript:** Selected for optimal developer experience, incredibly fast HMR, and uncompromised type safety.
*   **Vanilla CSS + Custom Properties:** We avoided utility frameworks (like Tailwind) to demonstrate strong fundamental CSS system architecture. The color system uses CSS custom variables configured to an elegant 'slate' palette perfectly suited for competition-level designs.
*   **Framer Motion:** Specifically utilized for its `layoutId` physics engine. This enables the "Magic Hover Nodes" and smoothly staggered entrance animations, establishing a deeply interactive feel akin to top-tier enterprise or Apple product landing pages.
*   **Date-FNS:** Included to keep the internal calendar math footprint light and declarative without bulky OOP wrappers like Moment.js.
*   **Lucide React:** Chosen to provide sharp, infinitely scalable SVG UI icons.

## Distinctive Architectural Highlights

1.  **Immersive Edge-to-Edge Split View:** The application completely abandons typical rounded bordered boxes in favor of a modern 50/50 dual-pane scale. It pins a massive, cinematically-breathing Hero visual on the left (or on the top via mobile constraints) and leaves rich, spacious white space on the right for the tools.
2.  **Contextual Thematic Magic:** Not only does the background image change based on the month, but there's a specialized underlying glowing "ambient orb" effect that washes the entire UI in a color representing the selected month (e.g., icy blue for January, emerald for May, autumn amber for September) to give deep subconscious feedback.
3.  **Advanced Mobile Rendering (`100dvh`):** A custom layout designed to handle true bottom-up scaling for mobile devices, using dynamic viewport heights so users don't have to suffer from iOS/Android bottom navigation bars clipping their components.

## How to Run Locally

You must have **Node.js** installed on your machine.

**1. Clone the environment and navigate inside the directory:**
```bash
cd TUF_UI_UPDATED
```

**2. Install all necessary dependencies:**
```bash
npm install --legacy-peer-deps
```

**3. Fire up the development server:**
```bash
npm run dev
```

**4. View it in action:**
Open your browser and navigate to `http://localhost:5173`. We highly recommend using `F12` and enabling device emulation (responsive views) to watch the layout intelligently snap.
