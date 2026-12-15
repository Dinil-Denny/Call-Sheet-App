# Call Sheet App

A small web app for planning film shoot days. Create a call sheet with the shoot date, location, scenes and cast, then open a clean, phone-friendly view that lists everything in time order. Built as a test task for a Product Engineering Intern role.

**Live app:** https://call-sheet-app-six.vercel.app (no sign-in needed)

## Features

- **Shoot days list:** all call sheets on the home page, sorted by date.
- **Create and edit:** one form for the shoot day (date, location, general call time), scenes (number, description, time) and cast (actor, character, call time), with add and remove rows.
- **Call sheet view:** header with date, location and general call, then scenes and cast sorted by time. Built mobile-first so it reads well on a phone.
- **Print:** a Print button on the call sheet; the buttons and header are hidden on paper.
- **Validation:** required fields, valid `HH:MM` times, no past dates, one call sheet per date, and no digits in actor names or characters.
- **Saved in the browser:** data persists in `localStorage`, so no sign-in or backend is needed.
- **Real URLs:** each page has its own route and the browser back button works.

| Route | Page |
|---|---|
| `/` | Shoot days list |
| `/new` | Create a call sheet |
| `/sheet/:id` | View a call sheet |
| `/edit/:id` | Edit a call sheet |

## Tech stack

- React + TypeScript + Vite
- Tailwind CSS and shadcn/ui (Button, Input, Label)
- React Hook Form with Zod for form validation
- React Router for navigation
- Deployed on Vercel

## Getting started

Requires Node.js 20 or newer.

```bash
git clone https://github.com/Dinil-Denny/Call-Sheet-App.git
cd Call-Sheet-App
npm install
npm run dev
```

Other scripts:

```bash
npm run build     # type-check and build for production
npm run preview   # serve the production build locally
npm run lint      # run ESLint
```

## Project structure

```
src/
  App.tsx                  route table; owns the call sheet data
  types.ts                 CallSheet, Scene, Cast
  lib/
    time.ts                time sorting, validation and formatting helpers
    schemas.ts             Zod schemas for the form and for stored data
    storage.ts             safe load/save to localStorage
  hooks/
    useCallSheets.ts       state + auto-save + add/update/delete
  components/
    Header.tsx
    HomePage.tsx
    CallSheetForm.tsx      shared by create and edit
    CallSheetView.tsx
    ui/                    shadcn components
  pages/                   route-level wrappers (New, Edit, Sheet, NotFound)
vercel.json                rewrites all paths to index.html so refresh works on any route
```

## How it works

- **One source of truth.** `useCallSheets` lives in `App`, above the routes, so the data survives page changes. A `useEffect` writes the whole list to `localStorage` whenever it changes, and state is updated immutably (new arrays and objects, never mutation).
- **Times are strings.** Times are stored as 24-hour `"HH:MM"` strings, which is exactly what `<input type="time">` returns and which sort correctly with `localeCompare`. Dates are stored as `"YYYY-MM-DD"` for the same reason.
- **Local dates.** "Today" is computed from the user's local date, not from `toISOString()`, which is UTC and would give the wrong day in India before 5:30 AM. Display formatting adds `T00:00:00` so the date isn't shifted by a timezone.
- **Two kinds of validation.** The form uses a strict Zod schema (no past dates, no duplicate dates, no digits in names). Data read back from `localStorage` is only checked for its shape. Otherwise one old record that breaks a newer rule would make the whole list look corrupt and be wiped on the next save.
- **Corrupt storage is safe.** Invalid JSON, a wrong shape or blocked storage all fall back to an empty list instead of crashing.
- **Editing keeps its own date.** The duplicate-date check ignores the sheet being edited, and an older sheet whose date has passed can still be saved without changing its date.

