# Portfolio

Next.js, React, TypeScript, Tailwind CSS, Motion, React Flow and Recharts.

```bash
npm install
npm run dev      # http://localhost:3000, shows dashed markers for missing content
npm run build    # production build, hides those markers
npm start
```

Canonical URLs, the sitemap and share images need your public address. On Vercel the production domain is used automatically. Set `NEXT_PUBLIC_SITE_URL` when you host elsewhere or want a different domain, then rebuild.

## Where things live

| What | Where |
| --- | --- |
| Name, links, availability, resume path | `src/data/site.ts` |
| Employment, education, certifications | `src/data/experience.ts` |
| Project cards | `src/data/projects.ts` |
| Case study content | `src/data/case-studies/<project>.ts` |
| Technologies, their logos and where each was used | `src/data/tech.ts`, logos in `public/logos/` |
| Architecture explorers | `src/data/architecture.ts` |
| Career journey | `src/data/journey.ts` |
| Analytics questions and findings | `src/data/analytics.ts` |
| Olist results behind the Analytics section | `src/data/olist.json`, rebuilt by `scripts/olist_export.py` |
| Resume PDF | `public/resume/` |
| Project screenshots | `public/projects/` |
| Project cover artwork, drawn in code | `src/components/covers/` |
| Share images for LinkedIn, WhatsApp and others | `src/lib/share-image.tsx`, `opengraph-image.tsx` files |
| Profile photo | `public/profile/` |
| Every colour, for both themes | `src/styles/tokens.css` |
| Hero pipeline | `src/components/hero/pipeline.tsx` |

A case study is a list of sections, and each section is a list of blocks (`src/data/case-studies/types.ts`). Add content there without touching components.

Technology logos belong to their owners. They come from the Iconify Logos, Devicon and Simple Icons sets, the LF AI & Data artwork repository, and the Debezium website.
