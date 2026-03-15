# ✦ Sai Gagan | High-Luxury Portfolio ✦

![Portfolio Banner](https://img.shields.io/badge/Status-Active-success?style=for-the-badge&logo=react)
![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react)
![Three.js](https://img.shields.io/badge/Three.js-Fiber-black?style=for-the-badge&logo=three.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)

A high-performance, visually immersive 3D portfolio designed for **Sai Gagan**, featuring fluid glass distortions, ASCII art aesthetics, and interactive WebGL elements.

---

## 🏗 Architecture & Tech Stack

This project is built using a modern component-based architecture without a traditional build step (using native ES modules via CDN for instant deployment capability).

### Core Libraries
*   **React 18:** Core UI library.
*   **Three.js / @react-three/fiber:** For the high-fidelity 3D scenes (Unicorn Scene & Fluid Intro).
*   **Framer Motion:** For complex, physics-based animations (Dock, Parallax, Reveal effects).
*   **Tailwind CSS:** For utility-first, responsive styling.
*   **Lucide React:** For consistent, lightweight iconography.
*   **UnicornStudio React:** For the WebGL hero particle effects.
*   **jsPDF:** For generating the dynamic downloadable resume.
*   **GSAP:** For high-performance timeline animations (Bubble Menu, Pill Nav).
*   **Lenis:** For silky smooth scroll interpolation.

---

## ✨ Key Features

### 1. 3D Fluid Glass Intro
Located in `components/FluidIntro.tsx`.
*   Uses a **MeshTransmissionMaterial** to create a refractive, glass-like distortion effect over text.
*   Implements an **FBO (Frame Buffer Object)** technique to render the scene into a texture, allowing the "lens" to distort the content behind it in real-time based on mouse position.

### 2. Interactive macOS-style Dock
Located in `components/Dock/Dock.tsx`.
*   A physics-based navigation dock that magnifies items on hover.
*   Uses `framer-motion`'s `useSpring` and `useTransform` to calculate distance from the mouse cursor and adjust icon scale dynamically.

### 3. ASCII Art Text Effect
Located in `components/ASCIIText.tsx`.
*   A custom WebGL shader that converts a canvas texture into ASCII characters.
*   Features a "wave" uniform that creates a liquid motion effect within the text characters themselves.

### 4. Dynamic Resume Generation
Located in `components/ResumeGenerator.ts`.
*   Parses the JSON data from `constants.ts`.
*   Generates a professional, print-ready PDF resume on the fly using `jspdf`.
*   Automatically calculates page breaks and layout based on content length.

### 5. Text Pressure Effect
Located in `components/TextPressure.tsx`.
*   A variable font interaction where text weight and width adjust based on cursor proximity.
*   Simulates "pressure" being applied to the typography.

---

## 📂 Directory Structure

```
├── index.html              # Entry point & Import Maps (Dependency Management)
├── index.tsx               # React Root
├── App.tsx                 # Main Application Layout & Logic
├── types.ts                # TypeScript Interfaces for Portfolio Data
├── constants.ts            # Configuration: ALL Content data lives here
├── metadata.json           # Application Metadata
│
└── components/             # UI Components
    ├── ASCIIText.tsx       # WebGL ASCII Shader
    ├── FluidIntro.tsx      # Three.js Glass Distortion
    ├── TextPressure.tsx    # Variable Font Interaction
    ├── LuxuryNavbar.tsx    # (Optional) Alternative Nav
    ├── ResumeGenerator.ts  # PDF Generation Logic
    │
    ├── Dock/               # Interactive Dock Component
    │   ├── Dock.tsx
    │   └── Dock.css
    │
    ├── CurvedLoop/         # SVG Path Text Animation
    │   ├── CurvedLoop.tsx
    │   └── CurvedLoop.css
    │
    ├── BubbleMenu/         # GSAP Mobile Menu
    │   ├── BubbleMenu.tsx
    │   └── BubbleMenu.css
    │
    └── PillNav/            # Pill Navigation Component
        ├── PillNav.tsx
        └── PillNav.css
```

---

## 🛠 Customization

All personal data (Experience, Projects, Skills, Contact Info) is decoupled from the UI logic.

**To update the portfolio content:**
1.  Open `constants.ts`.
2.  Modify the `PORTFOLIO_DATA` object.
3.  The changes will automatically reflect across:
    *   The "About" section.
    *   The "Experience" timeline.
    *   The "Projects" grid.
    *   The downloadable PDF Resume.

### Example Data Structure
```typescript
export const PORTFOLIO_DATA: PortfolioData = {
  basics: {
    name: "Sai Gagan",
    title: "Full Stack Developer",
    // ...
  },
  // ...
};
```

---

## 🎨 Aesthetics

The design language follows a **"Luxury Tech"** theme:
*   **Colors:** Deep Black (`#050505`), Luxurious Gold (`#d4af37`), and Muted Silver (`#c0c0c0`).
*   **Typography:**
    *   *Serif:* Cormorant Garamond (Headers, elegant touches).
    *   *Mono:* IBM Plex Mono (Technical details, code, ASCII).
    *   *Sans:* Inter (Body text, readability).
*   **Motion:** High-damping springs for heavy, premium feel; loose springs for playful interactive elements.

---

## 🚀 Installation & Setup

Since this project uses ES Modules via CDN (no build step required for dev), you can simply serve the files.

**Requirements:**
*   Any static file server (e.g., Live Server, Python SimpleHTTPServer, or `serve`).

**To run locally:**
1.  Clone the repository.
2.  Run a local server in the root directory.
    ```bash
    npx serve .
    ```
3.  Open `http://localhost:3000`.

---

## 📜 License
This project is open-source. Feel free to use it as a template for your own portfolio.

**Credits:**
*   Original design inspiration from [Juan Fuentes](https://codepen.io/JuanFuentes).
*   Refined and expanded by Sai Gagan.
