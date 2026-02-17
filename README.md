# Azamaza Test Task (Next.js App Router)

Responsive landing page implementation with `Header + Hero + Categories + Search form` based on the provided design, using Next.js App Router and TypeScript.

## Live Links

- GitHub repository: _not set in this environment (no git remote configured)_
- Deployed project (Vercel): [https://azamaza-9lnvz448k-vlad-fronts-projects.vercel.app](https://azamaza-9lnvz448k-vlad-fronts-projects.vercel.app)

## Stack

- Next.js 16 (App Router)
- React 19 + hooks
- TypeScript
- Tailwind CSS v4
- Biome (lint/format)

## Architecture

The project is organized by responsibility:

- `src/components/layout` - header and burger menu
- `src/components/hero` - hero section
- `src/components/categories` - dynamic categories list
- `src/components/search` - form fields, dropdown, results, and form orchestration
- `src/hooks` - reusable hooks (`useClickOutside`, `useDropdownNavigation`)
- `src/lib` - mock data and validation logic
- `src/types` - API/form/result contracts
- `src/app/api/search/route.ts` - local search endpoint
- `src/app/mock/[...slug]/page.tsx` - fake destination pages for required clickable links

## Implemented Requirements

- Responsive layout for 400px / 768px / 1280px+
- Burger menu on mobile with outside-click and `Esc` close
- Dynamic categories rendered from mock data via `map`
- Clickable categories and menu links leading to fake internal URLs (`/mock/...`)
- Controlled search form with fields:
  - Destination (input)
  - Service type (custom dropdown)
  - Date of service (`input[type=date]`)
- Client-side validation
- `POST` request to local API endpoint (`/api/search`)
- Loading / success / error states
- Rendering mock search results after success
- Keyboard navigation support for dropdown (`ArrowUp/ArrowDown/Enter/Escape`)

## Why these decisions

- Native `input[type="date"]`: no extra dependencies, strong mobile support, predictable behavior.
- Mock routes (`/mock/...`) for blue-frame screens: task requested clickable navigation only, not full screen implementation.

## API Contract

`POST /api/search`

Request body:

```json
{
  "destination": "Antalya",
  "serviceType": "transfer",
  "dateOfService": "2026-03-02"
}
```

Response body:

```json
{
  "ok": true,
  "message": "Found 1 mock offer.",
  "results": [
    {
      "id": "res-1",
      "title": "City transfer premium",
      "category": "transfer",
      "location": "Antalya",
      "date": "2026-03-02",
      "price": "$35"
    }
  ]
}
```

## Run locally

```bash
bun install
bun dev
```

Open `http://localhost:3000`.

## Quality checks

```bash
bun run lint
bun run build
```
