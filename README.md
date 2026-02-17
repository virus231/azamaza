# Azamaza Test Task

Responsive landing page built with Next.js App Router and TypeScript.

## Links

- GitHub repository: _add repository URL after push_
- Deployed app (Vercel): [https://azamaza-9lnvz448k-vlad-fronts-projects.vercel.app](https://azamaza-9lnvz448k-vlad-fronts-projects.vercel.app)

## Tech Stack

- Next.js 16 (App Router)
- React 19 + hooks
- TypeScript
- Tailwind CSS v4
- Biome (format/lint)

## Requirement Coverage (TZ)

- Header + hero + search block implemented and adapted to provided design
- Blue-frame screens are not fully implemented, but required clickable navigation to fake URLs is implemented
- Categories section is rendered from mock data via `map` and routes to fake URLs
- Search form is functional (not only markup):
  - destination field
  - custom service type dropdown
  - date field
  - submit with validation
  - `POST` request to local API route
  - loading, success, error states
  - mock results rendering after success
- Dropdown behavior:
  - open/close state
  - click outside handling
  - `Esc` close
  - keyboard navigation (`ArrowUp`, `ArrowDown`, `Enter`, `Escape`)
  - adaptive dropdown placement (opens up/down based on viewport space)
- Mobile behavior:
  - burger menu in header
  - vertical form layout on small screens
  - fixed responsive issues for logo/button/header spacing
- Breakpoints considered: `400px`, `768px`, `1280px+`

## Architecture

Project is split by responsibility:

- `src/app`
  - `page.tsx` - page composition
  - `api/search/route.ts` - local API endpoint
  - `mock/[...slug]/page.tsx` - fake destination routes
- `src/components/layout`
  - `Header.tsx`, `HeaderSelect.tsx`, `BurgerMenu.tsx`
- `src/components/hero`
  - `HeroSection.tsx`
- `src/components/categories`
  - `CategoriesSection.tsx`
- `src/components/search`
  - `SearchForm.tsx`
  - `DestinationField.tsx`
  - `ServiceTypeDropdown.tsx`
  - `DateField.tsx`
  - `SearchResults.tsx`
- `src/hooks`
  - `useClickOutside.ts`
  - `useDropdownNavigation.ts`
- `src/lib`
  - `mock-data.ts`
  - `validation.ts`
- `src/types`
  - `search.ts`

## Key Implementation Decisions

- Native `input[type="date"]` is used for stable mobile behavior and no extra dependencies
- Dropdown is custom and controlled to satisfy task requirements (outside click, keyboard support, dynamic placement)
- Fake screens requested in TZ are handled through internal placeholder routes (`/mock/...`)
- Mock data is centralized in `src/lib/mock-data.ts` for categories, menu links, dropdown options, and response seeds

## API Contract

### `POST /api/search`

Request body:

```json
{
  "destination": "Antalya",
  "serviceType": "transfer",
  "dateOfService": "2026-03-02"
}
```

Success response:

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

Error response:

```json
{
  "ok": false,
  "message": "Validation failed. Please check your input fields.",
  "results": []
}
```

## Local Run

Prerequisites:

- Node.js `>= 20.9.0`
- Bun installed

Install and start:

```bash
bun install
bun dev
```

Open [http://localhost:3000](http://localhost:3000)

## Validation Commands

```bash
bun run format
bun run lint
bun run build
```

## Notes

- Build requires modern Node runtime (`>= 20.9.0`) because project uses Next.js 16
- If GitHub remote is not configured yet, add it and push branch/main to publish repository link in this README
