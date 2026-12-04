# Gestalt Deck (course platform)

A small platform for interactive, self-paced courses. Today it hosts one course, "The Gestalt Deck": an interactive reference to the nine Gestalt principles of visual perception, where each principle can be broken with a control and put back. Each principle has a live example, practice mocks, real-world screens and teardowns, quizzes, and a local tutor chat. Started from v0.

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS v4 (`app/globals.css`), shadcn/ui (`components.json`, style `base-nova`) on `@base-ui/react`, lucide-react icons
- Fonts via `next/font/google`: Fraunces (display), Inter (body)
- `@vercel/analytics`
- pnpm (`pnpm-lock.yaml`)

## Commands

```bash
pnpm install
pnpm dev      # next dev on :3000
pnpm build    # next build
pnpm start    # serve the production build
pnpm lint     # eslint . (eslint is not in devDependencies and there is no eslint config yet, so this likely fails)
```

`next.config.mjs` sets `typescript.ignoreBuildErrors: true`, so `pnpm build` does not catch type errors. There is no typecheck or test script.

## Folder map

- `app/page.tsx`: course catalog (`components/course-catalog/`)
- `app/courses/[slug]/page.tsx`: course page; maps a course slug to its component in `COURSE_COMPONENTS`
- `lib/courses.ts`: `COURSES` metadata (slug, title, cover, lesson slugs)
- `lib/progress.ts`: per-course progress in `localStorage` (`gd:progress:<slug>`)
- `lib/local-tutor.ts`, `lib/gestalt-knowledge.ts`: retrieval-based tutor, fully local (no API, no key, no network)
- `components/gestalt-deck/`: the Gestalt course. Content data in `data.ts`, `quizzes.ts`, `case-studies.ts`, `gallery.ts`, `real-screens.ts`, `eli10-points.ts`; UI in the `.tsx` files (`gestalt-deck.tsx` is the entry, `mocks.tsx` draws the SVG practice mocks)
- `components/ui/`: shadcn components
- `public/covers/`, `public/screens/`: course covers and real-world screenshots

## Conventions

- A new course needs an entry in `COURSES` (`lib/courses.ts`) and its component in `COURSE_COMPONENTS` (`app/courses/[slug]/page.tsx`), otherwise the page 404s.
- Visual style is the "Primer Schools" look defined as CSS variables in `app/globals.css` (`--paper`, `--ink`, `--line`, accents `--ochre` and `--mark`: ink on paper with hairline black rules). Use those tokens instead of new colors.
- SVG mocks in `mocks.tsx` use the shared `SAFE` area and `PAD` insets: content never sits closer than `PAD.chrome` (16px) to its bar or card edge.
- Interactive toggles expose their state to screen readers (`aria-pressed`, `aria-live` in the tutor chat). Keep that when adding controls.
- `.agents/skills/refero-design/` is a third-party design skill pinned by hash in `skills-lock.json`. Update it from upstream rather than editing it in place.
