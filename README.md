# Portfolio

Next.js, React, TypeScript, Tailwind CSS, Motion, React Flow and Recharts.

```bash
npm install
npm run dev      # http://localhost:3000, shows dashed markers for missing content
npm run build    # production build, hides those markers
npm start
```

Set `NEXT_PUBLIC_SITE_URL` to your domain before the production build. Canonical URLs, the sitemap and social cards use it.

## Where things live

| What | Where |
| --- | --- |
| Name, links, availability, resume path | `src/data/site.ts` |
| Employment, education, certifications | `src/data/experience.ts` |
| Project cards | `src/data/projects.ts` |
| Case study content | `src/data/case-studies/<project>.ts` |
| Olist results behind the Analytics section | `src/data/olist.json`, rebuilt by `scripts/olist_export.py` |
| Resume PDF | `public/resume/` |
| Project screenshots | `public/projects/` |
| Every colour, for both themes | `src/styles/tokens.css` |
| Hero pipeline | `src/components/hero/pipeline.tsx` |

A case study is a list of sections, and each section is a list of blocks (`src/data/case-studies/types.ts`). Add content there without touching components.
