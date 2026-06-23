# Prisca M — Developer Portfolio

A modern, responsive personal portfolio website built with HTML5, CSS3, and JavaScript.

## 🚀 Features

- **Dark / Light Mode** toggle with localStorage persistence
- **Typing animation** in the hero section
- **Smooth scroll** navigation with active link highlighting
- **AOS scroll animations** throughout
- **Skill bar animations** on scroll
- **Project filter** by technology category
- **Counter animation** for stats
- **3D tilt effect** on cards
- **Contact form** with validation
- **Glassmorphism** design
- **Fully responsive** — mobile, tablet, desktop

## 📁 Project Structure

```
prisca-portfolio/
├── index.html          — Main HTML
├── css/
│   └── styles.css      — All styles
├── js/
│   └── main.js         — All interactions
├── assets/             — Add your resume PDF here as resume.pdf
├── .vscode/
│   └── settings.json   — VS Code settings
└── README.md
```

## 🛠️ How to Run

1. Open the folder in **VS Code**
2. Install the **Live Server** extension
3. Right-click `index.html` → **Open with Live Server**

Or simply double-click `index.html` to open in your browser.

## 📄 Adding Your Resume

Place your resume PDF at: `assets/resume.pdf`

Then update the download button in `js/main.js`:
```js
// Replace the alert with:
window.open('assets/resume.pdf', '_blank');
```

## ✏️ Customization

- Update colors in `css/styles.css` under `:root` CSS variables
- Add more projects in `index.html` inside `.projects-grid`
- Update contact links throughout `index.html`

---
Built with ❤️ by **Prisca M**
