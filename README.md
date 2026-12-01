# Posts Dashboard

A responsive posts management dashboard built with **Next.js 15 (App Router), React 19, and TypeScript**. The application retrieves posts from the [JSONPlaceholder API](https://jsonplaceholder.typicode.com), displays them in a paginated dashboard, and allows users to create new posts.

**Live Application:** https://atod-tech-assessment.vercel.app/  
**GitHub Repository:** https://github.com/OgbonnaBlessed/atod-tech-assessment

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
  - [1. Clone the Repository](#1-clone-the-repository)
  - [2. Navigate to the Project Directory](#2-navigate-to-the-project-directory)
  - [3. Install Dependencies](#3-install-dependencies)
  - [4. Configure Environment Variables](#4-configure-environment-variables)
  - [5. Start the Development Server](#5-start-the-development-server)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Architecture and Implementation Decisions](#architecture-and-implementation-decisions)
- [Accessibility](#accessibility)
- [Assumptions](#assumptions)
- [Deployment](#deployment)
- [Potential Improvements](#potential-improvements)
- [UI Components](#ui-components)

---

## Overview

Posts Dashboard provides a responsive interface for viewing and creating posts using the JSONPlaceholder API.

The dashboard includes a responsive navigation layout, post listing, client-side search and pagination, and a form for creating posts. It also incorporates loading, error, and empty states to provide clear feedback throughout the user experience.

The application is structured around reusable components, a separate API layer, and TanStack Query for server-state management.

## Features

### Core Features

- **Responsive Dashboard:** Fixed sidebar navigation on larger screens and a slide-out navigation drawer on smaller screens.
- **Posts Listing:** Displays posts with their ID, User ID, title, and body preview.
- **Pagination:** Client-side pagination with 10 posts per page.
- **Create Post:** A dialog-based form for creating posts, implemented with Formik and Yup.
- **Loading State:** Skeleton loader displayed while posts are being fetched.
- **Error Handling:** Clear error state with a Retry action when a request fails.
- **Empty State:** Provides feedback when no posts are available.
- **Form Validation:** Validates user input and displays field-specific error messages.
- **Mutation Feedback:** Displays success or error feedback when creating a post.

### Additional Features

- **Search:** Search posts by title, with automatic pagination reset and a dedicated no-results state.
- **Dark Mode:** Supports system theme detection and manual theme switching.
- **New Post Highlighting:** Newly created posts appear at the top of the list and are marked with a New badge.
- **Responsive Post Display:** Uses a table layout on larger screens and a card-based layout on smaller screens.
- **Unit Tests:** Includes tests for validation rules and utility functions.

## Tech Stack

| Concern | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| UI Library | React 19 |
| Language | TypeScript (Strict Mode) |
| Styling | Tailwind CSS v4 |
| UI Components | shadcn/ui-style components and Radix UI primitives |
| Data Fetching and Caching | TanStack Query v5 |
| HTTP Client | Axios |
| Form Management | Formik |
| Form Validation | Yup |
| Icons | Lucide React |
| Theme Management | next-themes |
| Testing | Vitest |

## Prerequisites

Before setting up the project, ensure you have the following installed:

- **Node.js:** Version 20 or newer.
- **npm:** A compatible version of npm, included with Node.js.
- **Git:** Required to clone the repository.

You can verify your installations by running:

```bash
node -v
npm -v
git --version
```

## Getting Started

Follow the instructions below to set up and run the application locally.

### 1. Clone the Repository

Clone the project from GitHub:

```bash
git clone https://github.com/OgbonnaBlessed/atod-tech-assessment.git
```

### 2. Navigate to the Project Directory

Move into the cloned project directory:

```bash
cd atod-tech-assessment
```

### 3. Install Dependencies

Install the project dependencies using npm:

```bash
npm install
```

This installs the dependencies defined in the project's `package.json`.

### 4. Configure Environment Variables

The application uses the JSONPlaceholder API by default, so no environment variables are required for the standard setup.

If you want to configure the API base URL manually, copy the example environment file:

```bash
cp .env.example .env.local
```

Then update `.env.local`:

```env
NEXT_PUBLIC_API_BASE_URL=https://jsonplaceholder.typicode.com
```

The `NEXT_PUBLIC_API_BASE_URL` variable specifies the base URL used by the application for API requests.

If you are using Windows PowerShell, you can copy the example file with:

```powershell
Copy-Item .env.example .env.local
```

**Note:** If you do not need to change the API endpoint, you can skip this step.

### 5. Start the Development Server

Run the following command:

```bash
npm run dev
```

Once the development server starts, open the application in your browser:

http://localhost:3000

The development server supports hot reloading, so changes made to the source files will automatically reflect in the browser.

## Available Scripts

The following scripts are available in the project:

| Command | Description |
|---|---|
| `npm run dev` | Starts the Next.js development server. |
| `npm run build` | Creates an optimized production build. |
| `npm run start` | Starts the production server. |
| `npm run lint` | Runs ESLint to identify code quality issues. |
| `npm run typecheck` | Runs TypeScript type checking without generating output files. |
| `npm test` | Runs the unit test suite using Vitest. |

### Running Tests

To execute the unit tests:

```bash
npm test
```

### Running a Production Build

To verify that the application builds successfully:

```bash
npm run build
```

After a successful build, start the production server locally:

```bash
npm run start
```

The production application will be available at:

http://localhost:3000

## Project Structure

The project follows a modular structure that separates application routes, reusable UI components, feature components, API operations, hooks, and utility functions.

```text
src/
├── app/
│   ├── (dashboard)/             # Dashboard route group and pages
│   ├── layout.tsx               # Root application layout
│   └── globals.css              # Global styles and theme variables
│
├── components/
│   ├── ui/                      # Reusable UI primitives
│   ├── form/                    # Formik-connected form components
│   ├── layout/                  # Dashboard shell and navigation
│   └── posts/                   # Post-related feature components
│
├── hooks/
│   └── use-posts.ts             # React Query hooks for posts
│
├── lib/
│   ├── api/
│   │   └── posts.ts             # Post API functions
│   ├── validation/
│   │   └── post.ts              # Yup validation schema
│   ├── axios.ts                 # Shared Axios instance
│   ├── posts.ts                 # Post utility functions
│   ├── pagination.ts            # Pagination helpers
│   └── errors.ts                # Error handling utilities
│
├── providers.tsx                # Application-level providers
│
└── types/
    └── post.ts                  # Post-related TypeScript types
```

### Directory Responsibilities

| Directory/File | Responsibility |
|---|---|
| `app/` | Application routes, layouts, and global styles. |
| `components/ui/` | Reusable interface components and UI primitives. |
| `components/form/` | Reusable form components integrated with Formik. |
| `components/layout/` | Dashboard layout, navigation, and theme controls. |
| `components/posts/` | Components responsible for displaying and managing posts. |
| `hooks/` | Custom React hooks for data fetching and mutations. |
| `lib/api/` | API functions separated from presentation logic. |
| `lib/validation/` | Form validation schemas and related types. |
| `lib/` | Shared utilities, Axios configuration, and helper functions. |
| `types/` | Shared TypeScript type definitions. |
| `providers.tsx` | Application-level context providers. |

## Architecture and Implementation Decisions

### 1. Separation of API and UI Logic

API communication is separated from React components to improve maintainability and keep responsibilities clearly defined.

- `lib/axios.ts` contains the shared Axios instance and base URL configuration.
- `lib/api/posts.ts` contains the asynchronous functions responsible for communicating with the posts API.
- `hooks/use-posts.ts` exposes React Query hooks for fetching and creating posts.

This structure ensures that components do not communicate directly with Axios and keeps API operations independent of the presentation layer.

### 2. Server-State Management with TanStack Query

TanStack Query manages server state, including:

- Fetching posts.
- Caching API responses.
- Managing loading and error states.
- Handling post creation mutations.
- Updating cached data after successful mutations.

This reduces unnecessary state management within individual components and provides a consistent approach to handling asynchronous operations.

### 3. Cache Updates After Post Creation

JSONPlaceholder simulates POST requests but does not permanently persist newly created posts.

To ensure that users can immediately see posts they create, the mutation's `onSuccess` callback updates the existing posts query cache using `setQueryData`.

The newly created post is added to the beginning of the cached list without requiring a page reload.

### 4. Query Cache Configuration

The posts query uses `staleTime: Infinity`.

This prevents automatic background refetching from replacing the cached list with the original API response, which would otherwise cause newly created posts to disappear because JSONPlaceholder does not persist them.

Users can still manually retry a failed request through the Retry action.

### 5. Handling Duplicate IDs

JSONPlaceholder returns `id: 101` for simulated post creation requests.

Repeated submissions could therefore result in duplicate IDs and React keys.

To prevent this, the application checks whether the returned ID already exists and assigns the next available ID when necessary.

For example:

- First created post: `101`
- Second created post: `102`
- Third created post: `103`

### 6. Post Creation Availability

The Create Post action is disabled until the initial posts request has completed successfully.

This ensures that the existing posts are available in the query cache before a new post is added, preventing newly created data from being overwritten or lost during the initial loading process.

### 7. Search and Pagination

Search and pagination are implemented on the client side using the posts retrieved from the API.

- Users can search posts by title.
- Changing the search query resets the current page to page one.
- The dashboard displays 10 posts per page.
- Newly created posts are displayed at the top of the list.
- After a successful creation, the search query is cleared and the view returns to page one.

### 8. Form Management and Validation

Formik manages form state, while Yup handles validation.

The form validates:

- Post title.
- Post body.
- User ID.

The User ID field uses a number input to enforce the requirement for a whole number between 1 and 10.

Additional form behaviours include:

- Field-specific validation feedback.
- Validation messages displayed after a field is touched or the form is submitted.
- `aria-invalid` and `aria-describedby` for accessible validation feedback.
- `noValidate` to prevent browser validation popups from conflicting with custom validation.
- Automatic focus on the first invalid field after an unsuccessful submission.
- A loading indicator while the request is being processed.
- Disabled submission and dismissal controls while a request is in progress.
- Preservation of user input when a request fails.

### 9. Responsive Navigation and Post Display

The dashboard adapts its layout based on screen size.

- Screens at or above the `lg` breakpoint (1024px) display the fixed sidebar.
- Smaller screens use a top navigation bar with a slide-out drawer.
- Larger screens display posts in a semantic table.
- Smaller screens display posts using a card-based layout for better readability.

Pagination also adapts to smaller screens, displaying Previous and Next controls alongside the current page information.

## Accessibility

Accessibility considerations are incorporated throughout the application.

- Every form control has a visible label.
- Validation hints and error messages are associated with their respective fields using `aria-describedby`.
- Invalid fields use `aria-invalid`.
- The posts table uses semantic HTML, including a screen-reader-only caption and appropriate header scopes.
- Interactive elements have visible focus indicators.
- A Skip to Main Content link is provided.
- Active navigation links and pagination controls use `aria-current` where appropriate.
- The create-post dialog and mobile navigation drawer use Radix Dialog primitives to support focus management, keyboard interaction, and focus restoration.
- Loading, success, and error messages are announced using appropriate live-region roles.

## Assumptions

The following assumptions guided the implementation:

- JSONPlaceholder is the external API used for retrieving and creating posts.
- The body preview is shortened to 90 characters, with line breaks collapsed.
- Client-side search and pagination operate on the full list retrieved from `GET /posts`.
- JSONPlaceholder does not permanently persist newly created posts.
- Newly created posts are maintained in the client-side query cache.
- The navigation currently contains only the Posts section, but the layout is structured to accommodate additional sections.

## Deployment

The application is deployed on Vercel.

**Live Application:** https://atod-tech-assessment.vercel.app/

### Deploying Your Own Instance

You can deploy your own instance using Vercel or another hosting provider that supports Next.js.

#### Using Vercel

1. Push the project to a GitHub repository.
2. Sign in to [Vercel](https://vercel.com/).
3. Select **Add New Project**.
4. Import the GitHub repository.
5. Configure the environment variables if you are using a custom API endpoint.
6. Keep the default Next.js build settings.
7. Click **Deploy**.

The application does not require authentication or server-side secrets for its current functionality.

## Potential Improvements

With additional development time, the following improvements could be introduced:

- **Post Details:** Add a dedicated post details page using `GET /posts/:id`.
- **Post Management:** Implement editing and deleting posts with optimistic updates and rollback handling.
- **Expanded Testing:** Add component and integration tests using React Testing Library, covering table states and the post creation flow.
- **End-to-End Testing:** Introduce Playwright tests to validate important user journeys.
- **URL-Based State:** Persist the current page and search query in the URL so users can share views and retain their state after refreshing.
- **Scalability:** Introduce server-side or virtualized pagination for larger datasets.
- **Notifications:** Implement a centralized toast notification system for global success and error feedback.
- **Sorting:** Add sortable columns to improve post organization.

## UI Components

The components in `src/components/ui` follow the shadcn/ui component structure.

They use Radix UI primitives, `class-variance-authority` variants, the `cn` utility, and CSS-variable-based theme tokens.

The project also includes a `components.json` configuration file, allowing additional components to be introduced using the shadcn CLI:

```bash
npx shadcn@latest add <component>
```

For example:

```bash
npx shadcn@latest add dropdown-menu
```