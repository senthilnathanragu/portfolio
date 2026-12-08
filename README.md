# Senthilnathan R — Portfolio

A two-column developer portfolio built with **React + TypeScript + Vite** (no UI libraries).

- Sticky left column with name, tagline, section nav (highlights as you scroll) and social links
- Mouse-following spotlight glow
- Hover cards for experience and projects (others dim while one is hovered)
- Fully responsive — single column with sticky section labels on mobile

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build for production

```bash
npm run build    # outputs to dist/
npm run preview  # preview the production build
```

Deploy the `dist/` folder to Vercel, Netlify or GitHub Pages
(on Vercel/Netlify just import the repo — build command `npm run build`, output `dist`).

## Edit your content

Everything you'd want to change is in **`src/data.ts`**:

| What | Where |
| --- | --- |
| Name, title, tagline, email | `profile` |
| LinkedIn / GitHub / other links | `socials` (icons live in `src/components/Icons.tsx`) |
| About paragraphs (`**text**` = highlighted) | `about` |
| Jobs | `experience` |
| Projects (add `url` to make a card clickable) | `projects` |
| Skills, education, certifications | `skills`, `credentials` |

Your résumé is served from `public/resume.pdf` — replace that file to update the "View Full Résumé" link.
Colors are CSS variables at the top of `src/index.css`.

## Structure

```
src/
  App.tsx              layout, scroll-spy, spotlight
  data.ts              all site content
  types.ts             TypeScript interfaces for the content
  index.css            styles
  components/
    Header.tsx         left column
    Sections.tsx       About, Experience, Projects, Skills, Footer
    Card.tsx           shared hover card + tags
    Icons.tsx          inline SVG icons
```
