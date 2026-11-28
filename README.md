# Dhruv Kashiv — Developer Portfolio

A responsive React portfolio for Dhruv Kashiv, a BTech CSE student and content creator. The content follows the six portfolio sections in **S&AI Project Portfolio Guidelines**: About, Skills, S&AI open-source contributions, Projects, Education and achievements, and Contact.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`; preview it locally with `npm run preview`.

## Publish

The project is a Vite single-page site and can be deployed to Vercel, Netlify, or another static host. Use `npm run build` as the build command and `dist` as the output directory. The public GitHub Pages deployment path can also be configured in `vite.config.js` if that host is preferred.

## Content and assets

- Section copy, technology stacks, project details, links and contribution records live in `src/data.js` and `src/App.jsx`.
- Replace the labeled hero portrait artwork in `Hero` with a personal image if desired.
- The supplied Hacktoberfest certificate is preserved at `public/assets/hacktoberfest-2026-certificate.png` and opens in a larger accessible dialog.
- S&AI pull request states were checked on 28 November 2026. Each status card links to the GitHub pull request for the live state.

The project artwork is built with CSS and SVG accents; it does not imply project screenshots or features beyond the linked project descriptions.
