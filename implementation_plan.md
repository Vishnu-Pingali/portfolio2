# Implementation Plan - Vishnu Vardhan Pingali Portfolio (Viktoriia Koshyl Style)

Create a premium, high-performance, and visually stunning developer portfolio website for Vishnu Vardhan Pingali (Machine Learning & Reinforcement Learning Engineer) using Next.js, Tailwind CSS, and Framer Motion. 

Based on our analysis of [Viktoriia Koshyl's portfolio](https://viktoriiakoshyl.com/), the site will use a **premium light theme**, clean high-contrast sans-serif typography, responsive grids, and subtle entry transitions.

---

## ⚠️ Terminal Commands Warning

> [!IMPORTANT]
> **Correct Workspace Directory:** You previously ran `npm run dev` in `s:\portfolio\src` which failed. The project root is **`s:\portfolio`** (where `package.json` is located). 
> Before running the server, please clean up the accidental files inside `s:\portfolio\src` and run the install commands from **`s:\portfolio`**:
> ```bash
> # In s:\portfolio (NOT s:\portfolio\src):
> rm -rf src/node_modules src/package-lock.json src/package.json
> npm install
> npm run dev
> ```

---

## Proposed Changes

We will modify the styling and layout from dark mode to a high-end minimalist **light theme** matching the Framer aesthetic:

### 1. Color Palette & Typography
*   **Background:** Clean light grey/off-white (`#F9F9FB`).
*   **Cards:** Pure white (`#FFFFFF`) with thin borders (`border-neutral-200/70`) and micro-drop shadows.
*   **Text:** Charcoal/off-black (`#1A1A1E` or `text-zinc-900`) for headers, and slate/zinc (`text-zinc-500`) for body copy to ensure clean hierarchy.
*   **Accents:** Emerald/cyan gradient highlights (`from-emerald-600 to-cyan-500`) used sparingly for active elements and indicators.
*   **Typography:** Outfit (Display sans-serif) for heavy titles and headings, and Inter (Text sans-serif) for body and lists.

### 2. Layout Structure & Components
*   [MODIFY] [globals.css](file:///s:/portfolio/src/app/globals.css) - Change background variables to light theme, custom light scrollbars, white-based glassmorphic panels, and light-mode grids.
*   [MODIFY] [Navbar.js](file:///s:/portfolio/src/components/Navbar.js) - Transition to white backdrop-blur navbar (`bg-white/70 backdrop-blur-md shadow-sm border-zinc-200/50`).
*   [MODIFY] [Hero.js](file:///s:/portfolio/src/components/Hero.js) - Clean, large typography hero with light neural network node diagram in background.
*   [MODIFY] [Stats.js](file:///s:/portfolio/src/components/Stats.js) - White background stats cards with subtle borders.
*   [MODIFY] [Expertise.js](file:///s:/portfolio/src/components/Expertise.js) - Clean layout cards highlighting AI services.
*   [MODIFY] [Skills.js](file:///s:/portfolio/src/components/Skills.js) - White pills with clean light grey hover fills.
*   [MODIFY] [Experience.js](file:///s:/portfolio/src/components/Experience.js) - Clean vertical timeline with grey line and emerald indicators.
*   [MODIFY] [Projects.js](file:///s:/portfolio/src/components/Projects.js) - Selected Works grid layout.
*   [MODIFY] [Publications.js](file:///s:/portfolio/src/components/Publications.js) - Publications layout with academic research notes.
*   [MODIFY] [Contact.js](file:///s:/portfolio/src/components/Contact.js) - Minimal contact form with white inputs, thin borders, active validation, and success notification banner.
*   [MODIFY] [Footer.js](file:///s:/portfolio/src/components/Footer.js) - Simple clean light footer.

---

## Verification Plan

### Manual Verification
1. Clean up duplicate configuration files from `s:\portfolio\src`.
2. Open terminal in `s:\portfolio`.
3. Run `npm install` and `npm run dev`.
4. Open `http://localhost:3000` to review the light-theme portfolio, confirming it matches the Framer look-and-feel.
