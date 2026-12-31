# Harshdeep Pawar’s portfolio

The site uses React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide and React Router.

Run these commands from the directory containing this README.

```sh
npm ci
npm run dev
npm run typecheck
npm run lint
npm test
npm run build
npm run preview
```

Deploy the contents of `dist`. The Vercel rewrites in `vercel.json` support direct visits to `/projects` and `/certifications`. Other static hosts should serve `index.html` for those two paths.

## Content

- `src/data/profile.ts` contains the public contact links and primary navigation.
- `src/data/projects.ts` contains case studies and earlier projects. Each featured project uses two browser screenshots in `public/projects` named with the project ID and the viewport width. Only set `live` for a working public demo.
- `src/data/credentials.ts` powers the certificate gallery. The first seven credentials appear on the homepage. A credential without a file renders as text. For a PNG or PDF in `public/certificates`, include a matching WebP thumbnail in `public/thumbs`. PDFs also need a full-size WebP rendition alongside the original for mobile viewing. The Git and Java documents in `source-assets` stay outside the deployed site.
- `public/profile.png` is the source photograph. The responsive WebP encodings are referenced by both `index.html` and `Hero.tsx`. The backdrop filter and foreground mask in the hero are specific to this portrait. Recheck them and refresh `public/social.jpg` if the photo changes.
- `public/resume.pdf` is served unchanged. The contact form prepares an email draft locally. The portfolio assistant uses local answers.

## Design and hosting

`src/index.css` defines the color, type, spacing and layout tokens. Section-specific styles live under `src/styles`. Theme initialization runs in `index.html` before React renders. The site defaults to dark and remembers light, dark or system mode.

Before moving domains, update the canonical link, Open Graph image, structured data, route metadata in `src/App.tsx`, sitemap and robots file. The current hostname follows the [GitHub profile](https://github.com/harshdeep-pawar).

Fonts are self-hosted with licenses in `public/fonts`. Technology and issuer marks come from [Devicon](https://github.com/devicons/devicon) and [Simple Icons](https://simpleicons.org/) via Iconify. Trademarks belong to their respective owners.
