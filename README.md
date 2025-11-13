# Display GitHub Users

A responsive React app that lists public GitHub accounts, lets you drill into a single profile, and showcases loading/empty/error states with polished UI primitives based on the Shadcn design system.

## Project Structure
```
src/
 ├─ assets/              # Static SVGs and branding
 ├─ components/
 │   └─ ui/              # Shadcn-inspired primitives & composed widgets
 ├─ layout/              # Shell layout (header, preloader, etc.)
 ├─ lib/                 # Reusable utilities (class name helpers)
 ├─ router/              # App router definitions
 ├─ services/            # GitHub API + mock data adapter
 ├─ types/               # Shared TypeScript types
 └─ views/
     └─ users/           # Feature modules, hooks, screens, constants
```

## Features
- Paginated user directory with avatars, tooltips, and quick access to GitHub profiles.
- Detail screen with mocked metrics for faster demos and offline exploration.
- Loading skeletons and graceful error/empty handling for every state transition.
- Switchable data source: live GitHub REST API calls or local mock fixtures.
- Accessible UI primitives (table, buttons, tooltips, pagination) tailored from Shadcn recipes.

## Tech Stack
- React 19 with TypeScript and React Router 7 for routing.
- Vite 7 for dev server, build tooling, and environment variables.
- Tailwind CSS (v4) with `class-variance-authority`, `tailwind-merge`, and custom Shadcn-inspired components.
- Radix UI primitives (`@radix-ui/react-slot`, `@radix-ui/react-tooltip`) and `lucide-react` icons.
- ESLint 9 + TypeScript ESLint for static analysis.


### Environment Variables
Create a `.env` (or `.env.local`) in the project root.

| Variable | Description | Default |
| --- | --- | --- |
| `VITE_USE_MOCK_DATA` | Set to `"false"` to use the bundled mock users (great for demos without an API key). Any other value falls back to live GitHub API calls. | *(unset → live API)* |

### Run Locally
```bash
npm run dev
```
Visit the printed URL (usually `http://localhost:5173`).

### Lint & Build
```bash
npm run lint
npm run build
```


Notable UI components include:
- `UserList` – renders the paginated table of users via the Shadcn table primitive.
- `PaginationControls` – Shadcn-styled pagination actions with icon buttons.
- `DataTableSkeleton` & `UserDetail` – skeletons and cards for loading states.

## Development Notes
- Hooks under `views/users/hooks` wrap the service layer and manage loading/error state.
- Mock data lives in `views/users/constants`; toggle it through `VITE_USE_MOCK_DATA`.
- Tailwind utility classes stay close to Shadcn defaults; global styles reside in `src/index.css`.

## Roadmap Ideas
- Add search/filtering on the user list.
- Cache or paginate beyond the initial page via the GitHub API.
- Introduce Storybook stories for UI primitives to document states.

Feel free to fork, extend, or adapt this project for your own GitHub explorer or UI playground. Contributions are welcome! 🚀
