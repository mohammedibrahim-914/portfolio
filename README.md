# Personal Portfolio

A responsive, industry neutral portfolio starter. Built with Next.js App Router and React, ready to deploy on Vercel.

## Quick start

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Personalize

Edit `src/data/portfolio.ts` to update the role, introduction, About copy, project summaries, dates, experience, education, certifications, research, tools, and social links. The About portrait uses `public/mohammed-ibrahim.jpg`, first drawing the subject as a red and gold biometric mesh, then constructing the photo from the center outward; `public/mohammed-ibrahim-sketch.jpg` is available as an alternate. Replace `metadataBase` in `src/app/layout.tsx` with the final site domain before launch.

## Production build

```bash
npm run build
npm run start
```

## Deploy to Vercel

Import this repository in [Vercel](https://vercel.com/new). Vercel detects Next.js automatically; no environment variables are needed. Each push to the connected branch triggers a deployment. You can also run `npx vercel` from the project directory.

## Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Three.js WebGL hero scene with a static fallback
- Simple Icons technology and social marks
- D3 Motion springs for pointer-follow interactions, plus a deterministic `window.d3Motion.renderAt(t)` hook
- Responsive CSS with reduced-motion support and keyboard-visible focus styles
