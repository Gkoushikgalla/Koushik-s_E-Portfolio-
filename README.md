# ✨ Koushik's E-Portfolio

A **cinematic, storytelling-driven** personal portfolio website built with modern web technologies. The experience begins with an animated envelope that opens to reveal a handwritten-style letter, guiding visitors through a premium, immersive journey.

---

## 🎬 Live Experience

The portfolio unfolds like a story:

1. **Landing** — An elegant envelope with a wax seal awaits. Click to begin.
2. **Letter** — A personal, handwritten-style letter introduces who Koushik is.
3. **About** — Background, education timeline, and personal journey.
4. **Projects** — Showcase of key projects with descriptions and links.
5. **Skills** — Technical skills and proficiencies.
6. **Experience** — Professional experience and career timeline.
7. **Certifications** — Achievements and certifications earned.
8. **Contact** — Get in touch via a sleek contact form.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** | UI framework |
| **Vite 8** | Build tool & dev server |
| **Tailwind CSS 4** | Utility-first styling |
| **Framer Motion** | Cinematic page transitions & animations |
| **React Router v7** | Client-side routing |
| **React Icons** | Icon library |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or later)
- **npm** (v9 or later)

### Installation

```bash
# Clone the repository
git clone https://github.com/Gkoushikgalla/Koushik-s_E-Portfolio-.git

# Navigate to the project
cd Koushik-s_E-Portfolio-

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be running at `http://localhost:5173`.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
koushik-portfolio/
├── public/                  # Static assets (favicon, icons)
├── src/
│   ├── assets/              # Images and media
│   ├── components/          # Reusable UI components
│   │   ├── BackToLetter.jsx
│   │   ├── Layout.jsx
│   │   ├── Navbar.jsx
│   │   ├── PageTransition.jsx
│   │   └── SectionHeader.jsx
│   ├── pages/               # Route pages
│   │   ├── Landing.jsx      # Envelope animation entry
│   │   ├── Letter.jsx       # Personal letter page
│   │   ├── About.jsx        # About & education
│   │   ├── Projects.jsx     # Project showcase
│   │   ├── Skills.jsx       # Technical skills
│   │   ├── Experience.jsx   # Work experience
│   │   ├── Certifications.jsx
│   │   └── Contact.jsx      # Contact form
│   ├── App.jsx              # Route definitions
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles & animations
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

---

## ✨ Key Features

- 🎭 **Cinematic Envelope Opening** — Interactive landing with 3D perspective, wax seal, and morph transitions
- 🖋️ **Handwritten Letter Feel** — Personal storytelling approach to portfolio navigation
- 🌟 **Smooth Page Transitions** — Framer Motion powered animations between all pages
- 🎨 **Premium Dark Theme** — Elegant color palette with gold accents (`#c9a96e`)
- ✨ **Floating Particles & Cursor Glow** — Ambient visual effects for immersion
- 📱 **Fully Responsive** — Optimized for mobile, tablet, and desktop
- ⚡ **Lazy Loading** — Code-split pages for fast initial load

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

> *"Want to know who I am? Click the envelope to begin."*
