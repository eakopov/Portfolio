# 🌿 Portfolio

A whimsical, nature-themed personal portfolio built with **React + Vite + Tailwind CSS**.
Colorful, playful, and employer-ready — with an animated hero, a "garden" of projects,
a career timeline, skills, and a contact section.

## Quick start

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Edit your content

Everything you'll want to change lives in **one place**: the `DATA` object at the top of
`src/Portfolio.jsx`. Update your name, role, tagline, about text, projects, experience,
education, skills, email, social links, and your hosted résumé URL there — no need to touch
the layout.

```js
const DATA = {
  name: "Your Name",
  role: "Software Engineer",
  resumeUrl: "https://link-to-your-resume.pdf",
  email: "you@example.com",
  socials: { github: "...", linkedin: "..." },
  // ...projects, experience, skills
};
```

## Build for production

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build locally
```

## Deploy

### Vercel
1. Push this folder to a GitHub repo.
2. Go to vercel.com → New Project → import the repo.
3. Framework preset: **Vite**. Build command `npm run build`, output dir `dist`. Deploy.

### Netlify
1. Push to GitHub.
2. Netlify → Add new site → import the repo.
3. Build command `npm run build`, publish directory `dist`. Deploy.

### GitHub Pages
```bash
npm run build
# then publish the dist/ folder (e.g. with the gh-pages package)
```
If hosting under a subpath, set `base: "/your-repo-name/"` in `vite.config.js`.

## Tech
- React 18
- Vite 5
- Tailwind CSS 3
- lucide-react (icons)
- Google Fonts: Nunito (body) + Fredoka (display)

## Accessibility
Animations respect `prefers-reduced-motion`, all icon-only links have `aria-label`s,
and color contrast is tuned for readability.
