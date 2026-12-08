# Poojya Rajvanshi — Portfolio Website

A light-only editorial personal portfolio built with **React + Vite** for **Poojya Rajvanshi**.

> *"A little bit of art, a little bit of logic."*

---

## Project Structure

```text
d:\UI UX\Portfolio\
├── assets/                    # Original supplied artwork, portraits, 3D renders & posters (untouched)
├── _legacy-static/            # Archived earlier static HTML/CSS/JS version
├── public/
│   └── favicon.svg
├── src/
│   ├── components/            # Navbar, SectionHeading, CaseStudyModal, LightboxModal, Footer
│   ├── data/                  # assets.js (imports untouched originals) & portfolioData.js (editable content)
│   ├── sections/              # HeroSection, AboutSection, ToolkitSection, WorkSection, GallerySection, ContactSection
│   ├── styles/                # tokens.css & global.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## Running Locally

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
```

---

## Editing Content

All copy, links, toolkit items, case studies (**Miora** and **MindStride**), and gallery entries live in `src/data/portfolioData.js`.

- **Resume Link:** Add your hosted resume PDF URL to `CONTACT_DATA.resumeUrl` in `src/data/portfolioData.js` to replace the Resume placeholder card.
- **Original Assets:** Every file in `assets/` is imported directly without retouching, recoloring, or destructive cropping.
