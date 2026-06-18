# Walkthrough - Vishnu Vardhan Pingali Portfolio (Viktoriia Koshyl Style)

A premium, high-performance developer portfolio website for **Vishnu Vardhan Pingali** has been successfully written to your local workspace `s:\portfolio`, matching the exact **light, clean, and minimalist design aesthetic** of [Viktoriia Koshyl's portfolio](https://viktoriiakoshyl.com/).

---

## 🛠️ Stack and Core Configurations

- **Core Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS (v3) - Light theme variables
- **Icons:** Lucide React
- **Animations:** Framer Motion (v11)

---

## ⚠️ Action Required: Clean up and Run Commands Correctly

You previously ran `npm run dev` in the `s:\portfolio\src` directory which failed, and then ran `npm install next.js` which initialized a separate package file inside the source folder.

To clean this up and run your project successfully, please open your terminal and run the following commands:

### Step 1: Clean Up Duplicate Configs
Remove the accidental config files and packages inside `src`:
```bash
# Windows PowerShell commands:
Remove-Item -Recurse -Force s:\portfolio\src\node_modules
Remove-Item -Force s:\portfolio\src\package.json
Remove-Item -Force s:\portfolio\src\package-lock.json
```

### Step 2: Navigate to the Root Directory
Change your terminal's directory to the root directory `s:\portfolio` (where `package.json` is located):
```bash
cd s:\portfolio
```

### Step 3: Install Core Dependencies
Install Next.js, React, Tailwind, and Framer Motion:
```bash
npm install
```

### Step 4: Run the Development Server
```bash
npm run dev
```

### Step 5: View the Site
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📂 File Directory Map

The codebase structure:
```
s:\portfolio\
├── package.json                   # Root packages (next, react, framer-motion, lucide-react)
├── postcss.config.js              # PostCSS config
├── tailwind.config.js             # Custom layout keyframes, transitions, and theme
├── jsconfig.json                  # Path aliases (@/* mapping)
├── src\
│   └── app\
│       ├── globals.css            # Light theme variables, white glassmorphic components, and thin borders
│       ├── layout.js              # Inter & Outfit font optimization, dark text default, and SEO tags
│       └── page.js                # Core landing page orchestrating the portfolio
└── src\components\
    ├── Navbar.js                  # Floating white glass navbar with scrollspy indicator
    ├── Hero.js                    # Minimal text greeting, call-to-actions, and light SVG node diagram
    ├── Stats.js                   # Sleek metrics cards (pruning, air traffic route optimization, GCP scaling)
    ├── Expertise.js               # Service cards featuring deep learning, MPC, and multi-agent coordination
    ├── Skills.js                  # Filterable skills tags (ML/AI, Frameworks, Deployment, Languages)
    ├── Experience.js              # Timeline with zinc connectors and emerald hover highlights
    ├── Projects.js                # Dynamic cards displaying custom simulation canvases with interactive water/physics effects
    ├── ProjectCanvas.js           # HTML5 Canvas physics engines for GNC orbit, Radar ATC sweep, and DME signal propagation
    ├── Publications.js            # IEEE ESCI 2026, Sadhana Springer Journal, and GSEACT 2026 cards
    └── Footer.js                  # Neutral matching footer
```

---

## 🎨 Interactive Physics & Scroll Transitions

To elevate the visual layout and user experience, we integrated high-end, responsive animations:

### 🪐 Interactive 3D Particle Sphere (Hero)
* **Visual:** A uniform 3D sphere of 200 points built on a Fibonacci lattice rotating in 3D space.
* **Physics:** Interactive mouse drag with momentum and inertia for rotation. No distracting lines or overlays, keeping it extremely clean and modern.

### 🌊 Real-Time Physics Simulations (Projects)
Instead of static images or basic icons, each project now features a high-performance 2D Canvas simulator widget with real-time hover/water ripple effects:
1. **Spacecraft GNC Simulation:** Renders orbital mechanics with trails, planetary gravitational fields, space debris, collision alerts, and a mouse-based gravitational attraction/pull force.
2. **Air Traffic Control (Radar Sweep):** Features a sweeping radar beam with aircraft blips, fading target trails, conflict/overlap detection rings, and mouse-based trajectory deflection (water ripple effect).
3. **RNAV Navigation (DME/DME Signals):** A complete 2D height-field wave simulation of DME signal propagation waves, with custom transmitter tower stations, signal triangulation lines, an aircraft RNP containment circle, and mouse hover causing physical water ripples in the height-field.

### 🎭 Section Transitions
Every section dynamically reveals itself upon scroll:
* **Metrics/Stats:** Reveals with a subtle scale-up + fade effect.
* **Content Sections:** Slide up (`y: 48 → 0`) and fade in smoothly using a custom bezier ease (`[0.16, 1, 0.3, 1]`) once they enter `-80px` of the viewport.

---

## 🔬 Integrated Resume & Publications Metadata

All details from your resume **[Vishnu_Resume .pdf](file:///s:/portfolio/Vishnu_Resume%20.pdf)** and your custom academic inputs are fully integrated:
1. **IEEE ESCI 2026** - *\"Hybrid-DAF-AOTL: A Three-Pathway Fusion Framework for Underwater Image Enhancement...\"* (Published).
2. **Sadhana Journal (Springer)** - *\"Forecasting Skin Disease Progression Using Multi-Stage Image Regression and Dual-Input Deep Learning with Attention Mechanisms\"* (Under Peer Review).
3. **GSEACT 2026** - *\"1st International Conference on Global Symposium on Emerging and Communication Technologies (GSEACT 2026)\"* (Published).

