# AI Japanese Story Reader

Generate beginner (JLPT N5) Japanese stories, click any word to learn it, and
ask an AI tutor questions — all on one page, no account required.

> **Status:** Phase 1 (project setup) complete. This README will be filled
> out with full installation, deployment, and architecture docs in the final
> phase, once story generation, validation, and the reader UI are built.

## Tech stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- shadcn/ui-style components (hand-rolled, no external CLI dependency)
- OpenAI API (swappable — see `lib/ai.ts`)

## Quick start (development)

```bash
npm install
cp .env.local.example .env.local   # then add your OPENAI_API_KEY
npm run dev
```

Open http://localhost:3000.

## Project structure

```
/app            Next.js App Router pages and API routes
/components     UI components (ui/, story/, reader/, tutor/)
/data           Local JLPT N5 JSON database (vocabulary, grammar, kanji)
/lib            Server-side logic: AI client, prompt building, validation
/utils          Small pure helper functions
/types          Shared TypeScript types
```
