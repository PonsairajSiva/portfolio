# Ponsairaj S: Portfolio

Personal portfolio built with React (Create React App) and Tailwind CSS. Live at https://PonsairajSiva.github.io/portfolio

## Scripts

| Command          | What it does                                      |
| ---------------- | ------------------------------------------------- |
| `npm start`      | Dev server at http://localhost:3000               |
| `npm test`       | Runs the test suite                               |
| `npm run build`  | Production build into `build/`                    |
| `npm run deploy` | Builds and publishes `build/` to GitHub Pages     |

## Editing content

Profile and portfolio data live in [`src/data/content.js`](src/data/content.js): profile, about, projects and skills.

To add a live demo or source link to a project, fill in its `links` field:

```js
links: { live: 'https://example.com', repo: 'https://github.com/PonsairajSiva/repo' }
```

The buttons appear automatically once a URL is present.

## Structure

```
src/
  data/content.js      all site copy
  components/          Nav, Hero, PipelineDemo, About, Projects, Skills, Contact, Footer
  hooks/               useActiveSection, useInView, useReducedMotion
  index.css            design tokens (CSS variables) + Tailwind layers
tailwind.config.js     colour / font tokens mapped to the CSS variables
```

## Design notes

- Palette: petrol background, signal amber for actions, mint for "approved" states.
- Type: Bricolage Grotesque (display) and IBM Plex Sans (body), self-hosted via Fontsource, so there are no third-party font requests.
- Motion: one orchestrated hero entrance, a scroll-triggered reveal, and hover/click feedback. All of it is disabled under `prefers-reduced-motion`.
- The Projects section includes an expandable, manually controlled approval demo with sample data.
