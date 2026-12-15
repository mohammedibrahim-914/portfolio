# Personal Portfolio

A responsive, industry neutral portfolio starter. Built with Next.js App Router and React, ready to deploy on Vercel.

## Quick start

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Before publishing

Edit `src/data/portfolio.ts` to tailor the site to any profession, industry, or kind of work. Replace the visible prompts with your own information before publishing:

- Your role, introduction, about text, principles, and project summaries.
- Your email and LinkedIn URL. The GitHub profile link is set to `mohammedibrahim-914`.
- Project titles, categories, and links.
- The `metadataBase` URL in `src/app/layout.tsx`.

The starter copy is generic and deliberately includes prompts. Replace it with accurate details; no metrics or achievements are assumed.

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
- D3 Motion springs for pointer-follow interactions, plus a deterministic `window.d3Motion.renderAt(t)` hook
- Responsive CSS with reduced-motion support and keyboard-visible focus styles
