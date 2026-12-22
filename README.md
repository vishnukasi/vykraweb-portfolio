# VYKRA Web Studio | Portfolio Website

Official showcase website for **VYKRA Web Studio** ([www.vykraweb.in](https://www.vykraweb.in/)), founded by **K. Vishnu** in Chennai, India.

Built with a bold, high-contrast editorial design system pairing **Deep Obsidian (`#0B0B0E`)**, **Warm Alabaster (`#F4F1EA`)**, and **Electric Royal Cobalt (`#2B45FF`)** with **Bricolage Grotesque**, italic **Instrument Serif**, and **DM Sans**.

---

## ✨ Key Features & Motion

- **Split-Curtain Preloader**: Animated reveal with sweeping progress bar and `00 → 100` counter.
- **Editorial Hero Stage**: Masked headline reveals, atmospheric cobalt aura mesh, and a 3D floating showcase stage with pointer parallax.
- **Kinetic Industry Marquee**: Continuous looping cobalt ribbon highlighting target business industries.
- **Asymmetric Selected Work Gallery**:
  - Sliding-pill industry filter rail (`All Works`, `Fashion`, `Beauty & Spa`, `Hospitality`, `Interiors`, `Brand & Studio`)
  - Exact pixel-computed full-page **hover scroll-pan previews**
  - **8 curated builds** including My Love Fashion (MLF) Boutique, Serenity Spa, Mansion Decorators Chennai, Foodie's Restaurant, LUXEWEAR, Sensoria Spa & Salon, Glow Spa, and VYKRA Earlier Edition
- **Case-Study Modal**: Toggle between **Hero View** and scrollable **Full Page** preview, craft highlights, tech stack chips, keyboard Prev/Next navigation, and live site / GitHub links.
- **Interactive Capabilities Index**: Hover or tap rows `01`–`06` to expand deliverables and cross-fade a sticky matching project preview.
- **Scroll-Linked Process Roadmap**: Four-step workflow with a filling cobalt scroll progress line and three studio manifesto pillars.
- **Founder Atelier Spotlight**: Framed portrait of K. Vishnu, live **Chennai IST clock**, downloadable resume, and GitHub link.
- **Client Voices Carousel & Smooth FAQ Accordion**: Cross-fading pull quotes with progress bar and animated grid-row FAQ disclosures.
- **Inquiry Studio**: Business-type selector chips, EmailJS dispatch, direct WhatsApp launcher, and confirmation dialog — with no fixed pricing displayed anywhere on the site.
- **Micro-Interactions**: Custom magnetic cursor (desktop), magnetic buttons, top scroll hairline, floating WhatsApp dock, SVG scroll-progress back-to-top ring, and full `prefers-reduced-motion` support.

---

## 📁 Project Structure

```text
vykraweb/
├── assets/
│   ├── docs/
│   │   └── K_Vishnu_Resume.docx
│   ├── icons/
│   │   └── vykra-icon.png
│   └── images/
│       ├── founder.jpg
│       └── projects/            # Optimized cover & full-page scroll JPEGs
├── css/
│   └── styles.css               # Design tokens, layout, animations & responsive rules
├── js/
│   └── app.js                   # Interactive UI, motion engine & EmailJS/WhatsApp flow
├── index.html                   # Semantic accessible HTML5 & structured data
├── robots.txt
├── sitemap.xml
└── README.md
```

---

## 🛠️ Tech Stack

- **HTML5**: Semantic structure, OpenGraph metadata, and JSON-LD Schema
- **CSS3**: Custom properties, Grid, Flexbox, fluid `clamp()` typography, and GPU-friendly motion
- **JavaScript (ES6+)**: Vanilla DOM interactivity, `IntersectionObserver`, `requestAnimationFrame`
- **External Integrations**: [EmailJS](https://www.emailjs.com/) for serverless inquiry emails and WhatsApp click-to-chat

---

## 💻 Local Development

```bash
python -m http.server 3000
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📬 Contact

- **Studio**: VYKRA Web Studio
- **Founder & Lead Developer**: K. Vishnu
- **Email**: [contact@vykraweb.in](mailto:contact@vykraweb.in)
- **WhatsApp**: [+91 7904753462](https://wa.me/917904753462)
- **Location**: Chennai, Tamil Nadu, India
- **Website**: [www.vykraweb.in](https://www.vykraweb.in)
