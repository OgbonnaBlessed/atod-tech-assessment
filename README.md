# Posts Dashboard

A responsive dashboard built with **Next.js (App Router) + TypeScript** that lists posts from the [JSONPlaceholder](https://jsonplaceholder.typicode.com) API in a paginated table and lets you create new posts.

- **Live app:** _https://atod-tech-assessment.vercel.app/_
- **Repository:** _https://github.com/OgbonnaBlessed/atod-tech-assessment_

## Tech stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router), React 19, TypeScript (strict) |
| Styling | Tailwind CSS v4 + shadcn/ui-style components (Radix primitives) |
| Data fetching | TanStack Query v5 + Axios |
| Forms | Formik + Yup |
| Icons / theming | lucide-react, next-themes |
| Tests | Vitest |

## Getting started

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build
npm run start      # serve the production build
npm run lint       # ESLint (includes a ban on `any`)
npm run typecheck  # tsc --noEmit
npm test           # Vitest unit tests
```

No environment variables are required. To point at a different API, copy `.env.example` to `.env.local` and change `NEXT_PUBLIC_API_BASE_URL`.

### Deploying

The app has no server-side secrets or sign-in. Import the repository into Vercel (or Netlify) and deploy with the default Next.js settings.

## Features

**Required**

- Responsive dashboard layout: fixed sidebar on large screens, top bar with a slide-out menu below `lg`.
- Posts table (ID, User ID, Title, Body preview) with loading skeleton, error state with **Retry**, and empty state.
- Client-side pagination, 10 posts per page.
- **Create post** dialog using Formik + Yup, submitted with a React Query mutation. On success the dialog closes, a success message appears, and the new post is placed at the top of the table. On failure a clear error message is shown inside the dialog and the user's input is kept.

**Bonus**

- Search by title (resets to page 1, has its own "no results" state).
- Dark mode (follows the system setting, with a manual toggle).
- Skeleton loader that mirrors the table layout.
- Unit tests for the validation rules and the helper logic.

## Project structure

```
src/
  app/                      Routes. (dashboard)/ is a route group that wraps pages in the shell.
  components/
    ui/                     shadcn/ui-style primitives: button, input, textarea, label,
                            dialog, sheet, table, alert, card, skeleton
    form/                   Formik-connected, accessible field components
    layout/                 Dashboard shell, sidebar, mobile drawer, theme toggle
    posts/                  Feature components: table, states, pagination, search,
                            stats, create-post form and dialog
    providers.tsx           QueryClientProvider + ThemeProvider
  hooks/use-posts.ts        usePosts (useQuery) and useCreatePost (useMutation)
  lib/
    axios.ts                The single shared Axios instance (base URL set once)
    api/posts.ts            API functions, kept separate from React
    validation/post.ts      Yup schema and form value types
    posts.ts, pagination.ts, errors.ts   Small pure helpers (all unit tested)
  types/post.ts             Post and NewPostInput types
```

## Main decisions

- **API layer is separate from React.** `lib/axios.ts` owns the base URL, `lib/api/posts.ts` holds plain async functions, and `hooks/use-posts.ts` wraps them with React Query. Components never import Axios.
- **Cache update after creating a post.** JSONPlaceholder doesn't persist writes, so the mutation's `onSuccess` prepends the returned post to the `["posts"]` cache with `setQueryData`.
- **`staleTime: Infinity` for the posts query.** Because the server never saves new posts, a background refetch (for example on reconnect) would overwrite the cache and the new post would disappear. The Retry button still refetches on demand.
- **Unique IDs for repeated creates.** The API always answers with `id: 101`. Creating a second post would give two rows with the same ID (and duplicate React keys), so the mutation hands out the next free ID when the returned one is already taken. First create keeps `101`, second becomes `102`, and so on.
- **"Create post" is disabled until the list has loaded.** The new post is merged into the cached list, so creating before it exists would lose it.
- **After creating, the view jumps to page 1 and clears the search** so the new row is always visible, and highlights it with a "New" badge.
- **User ID is a number input** (not a select) so the "whole number from 1 to 10" rule is actually exercised and users get specific messages (required, whole number, range).
- **Form behaviour.** Fields are validated with Yup; errors show under each field once touched or on submit. `noValidate` is set so the browser's own popups don't compete with ours. After a failed submit, focus moves to the first invalid field. The submit button is disabled and shows a spinner while the request runs, and the dialog can't be dismissed mid-request.
- **Mobile table.** The table keeps its semantics and scrolls horizontally inside a labelled, keyboard-focusable region (so keyboard users can scroll it too). Pagination collapses to Previous / "Page x of y" / Next on phones.
- **Navigation breakpoint is `lg` (1024px).** Phones and portrait tablets get the drawer; landscape tablets and desktops get the sidebar.

## Accessibility

- Every form control has a visible `<label>`; hints and errors are linked with `aria-describedby`, and invalid fields get `aria-invalid`.
- Semantic table: `<caption>` (screen-reader only), `scope` on header cells, and the ID column is a row header.
- Visible focus rings on all interactive elements; a "Skip to main content" link; `aria-current` on the active nav link and current page.
- The create dialog and mobile drawer use Radix Dialog: focus is trapped inside, Escape closes, and focus returns to the trigger.
- Loading, success and error messages are announced via `role="status"` / `role="alert"`.

## Assumptions

- Body preview is shortened to 90 characters, with line breaks collapsed.
- Client-side pagination and search operate on the full list fetched once from `GET /posts`.
- Only the "Posts" section exists in the navigation; the layout is ready for more.

## What I would improve with more time

- Post details page (`GET /posts/:id`) and edit / delete actions with optimistic updates and rollback.
- Component and integration tests (React Testing Library) for the table states and the create flow, plus a Playwright smoke test against the deployed URL.
- Persist the page and search term in the URL so views are shareable and survive a refresh.
- Server-side or virtualised pagination for large datasets.
- A toast system for global notifications instead of the inline success banner.
- Sortable columns.

## A note on the UI components

The files in `src/components/ui` follow the shadcn/ui structure (Radix primitives, `cva` variants, the `cn` helper, CSS-variable theme tokens), and `components.json` is configured so `npx shadcn@latest add <component>` works against this project.
