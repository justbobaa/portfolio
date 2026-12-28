# Owoeye Bobatife | Frontend Developer Portfolio

My personal portfolio: who I am, what I work with and the projects I've built.

## Built with

- React and TypeScript
- Vite
- Plain CSS (CSS Grid, `clip-path` for the angled hero), with no UI library
- Playfair Display and Poppins from Google Fonts

## Sections

- **Hero:** introduction, links to my CV and projects
- **About and skills:** short bio and the tools I work with
- **Portfolio:** project cards with code and live demo links
- **Contact:** email, GitHub and LinkedIn

## Run it locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build locally
```

## How it's organised

```
src/
  components/
    Hero.tsx       About.tsx       Portfolio.tsx       Contact.tsx
    (each with its own .css file)
  App.tsx          # puts the sections in order
public/            # photo, favicon and CV
```

Content lives at the top of each component (the `profile` object in `Hero.tsx`, the `projects` list in `Portfolio.tsx`), so updating the site means editing data, not layout.

## Design notes

- **Responsive:** the angled hero stacks into a single column below 800px.
- **Accessible:** semantic HTML, alt text on the photo, labelled navigation and visible keyboard focus styles.
- **Lightweight:** no runtime dependencies beyond React.

Layout inspired by the "Portfolio - Tomasz Gajda" file in the Figma Community.

## Contact

[LinkedIn](https://www.linkedin.com/in/bobatife-owoeye-4b6588237) · [GitHub](https://github.com/justbobaa) · owoeyeboba@gmail.com