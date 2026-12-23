# Revature Food Delivery — Developer Guide

## Project Overview

This is a React 19 + TypeScript food delivery application built with Create React App. The frontend is a work in progress; the backend has not yet been integrated.

- **Root directory:** `food-delivery/`
- **Build tool:** Create React App (`react-scripts`)
- **Language:** TypeScript (strict mode enabled)
- **Styling:** Plain CSS — each component ships with its own `.css` file
- **UI framework:** React Bootstrap 5
- **Routing:** React Router DOM v6

## Getting Started

```bash
cd food-delivery
npm install
npm start          # Development server at http://localhost:3000
npm run build      # Production build to food-delivery/build/
npm test           # Run tests in watch mode
```

## Project Structure

```
food-delivery/
├── public/                  # Static assets (favicon, manifest, service worker)
├── src/
│   ├── components/          # Feature-based component folders
│   │   ├── Cart/            # Shopping cart display
│   │   ├── Home/            # Landing page
│   │   ├── Login/           # Login form
│   │   ├── NotFound/        # 404 page
│   │   ├── Restaurants/     # Restaurant listing, search, and filters
│   │   └── menu/            # Menu page and dish cards
│   ├── context/             # React context providers
│   │   └── AuthContext.tsx  # Authentication state & actions
│   ├── models/              # Shared TypeScript interfaces
│   │   └── User.ts          # User, AuthUser, LoginRequest, etc.
│   ├── services/            # API service functions
│   │   └── authService.ts   # Auth service (mock until backend is ready)
│   ├── App.tsx              # Root component with routing
│   ├── index.tsx            # Entry point (ReactDOM.createRoot)
│   └── index.css            # Global styles
└── tsconfig.json
```

## Routing

| Route                | Component        | Notes                                      |
|----------------------|------------------|--------------------------------------------|
| `/`                  | `Home`           | Landing page; greets logged-in users       |
| `/login`             | `Login`          | Login form                                 |
| `/restaurants`       | `MenuPage`       | Restaurant listing page                    |
| `/restaurant/:id`    | `MenuPage`       | Placeholder for per-restaurant menu        |
| `*`                  | `NotFound`       | Catch-all 404 page                         |

Routes are defined in `src/App.tsx` inside a `<BrowserRouter>`. The `AuthProvider` wraps the router so that auth state is available everywhere.

## Authentication

Auth state is managed through React Context (`AuthContext`) and persisted in `localStorage` under the key `food-delivery-auth`.

**Stored payload shape:**

```ts
{
  token: string;   // Auth token (currently a mock value)
  user: AuthUser | null;
}
```

**`AuthUser`** (from `src/models/User.ts`):

```ts
interface AuthUser {
  id: number;
  firstName: string;
  surname: string;
  address: string;
  phoneNumber: string;
  username: string;
}
```

**Key API:**

| Property/Method | Description                                    |
|-----------------|------------------------------------------------|
| `user`          | Current user object, or `null` if not logged in |
| `token`         | Auth token string                               |
| `login(req)`    | Sends credentials to the auth service; persists result |
| `logout()`      | Clears localStorage and resets state            |

Access via the `useAuth()` hook. Always wrap components that use it with `<AuthProvider>` (done at the root level).

**Auth service (`src/services/authService.ts`)** currently returns a hardcoded mock response. Replace this function with a real API call once the backend is ready.

## Data Layer & Services

### Restaurants

Restaurant data flows through a service layer that supports both a **mock API** (json-server) and a **real backend** (Spring Boot).

- **Toggle mock API:** Set environment variable `REACT_APP_USE_MOCK_API=false` to use the real API.
- **Override API base URL:** Set `REACT_APP_API_BASE_URL` (defaults to `http://localhost:3001` for mock, `http://localhost:8080/api` for real).

**Service function:**

```ts
// src/components/Restaurants/restaurantService.ts
getRestaurants(filters: RestaurantFilters, signal?: AbortSignal): Promise<Restaurant[]>
```

**`Restaurant` type:**

```ts
interface Restaurant {
  id: number | string;
  name: string;
  cuisine: string;
  rating: number;
  description?: string;
  imageUrl?: string;
}
```

**`RestaurantFilters` type:**

```ts
interface RestaurantFilters {
  q?: string;          // Search query
  cuisine?: string;    // Cuisine type filter
  minRating?: number;  // Minimum rating filter
}
```

**Custom hook — `useRestaurants`:**

```ts
// src/components/Restaurants/useRestaurants.ts
const { restaurants, loading, error } = useRestaurants(filters, enabled);
```

The hook handles loading states, error handling, and request cancellation via `AbortController`.

### Menu Items

Menu items (`Dish` type) are currently hardcoded in `src/components/menu/menuData.ts`. This should be replaced with a real API call when the backend is ready.

**`Dish` type:**

```ts
interface Dish {
  id: string;
  name: string;
  price: number;       // Price in USD
  description: string;
  imageUrl: string;
  restaurant?: string; // Restaurant name for grouping
}
```

### Cart

The cart (`src/components/Cart/Cart.tsx`) currently manages items in local component state only. Items are grouped by restaurant name for display. Checkout is a placeholder that navigates to a non-existent page.

## Component Conventions

- **File naming:** PascalCase for components (`RestaurantCard.tsx`), kebab-case for CSS (`RestaurantCard.css`).
- **Component pattern:** All components are functional components using TypeScript interfaces for props.
- **CSS:** Each component has a co-located `.css` file. BEM-style naming is used for class names (e.g., `restaurant-card__image`).
- **Custom hooks:** Data-fetching logic lives in custom hooks (e.g., `useRestaurants`, `useAuth`) to keep components lean.
- **Generated components:** The `generate-react-cli` tool is configured to scaffold new components with TypeScript, CSS, tests, and lazy loading. Run:
  ```bash
  npx generate-react-cli component ComponentName
  ```

## TypeScript Configuration

- `tsconfig.json` is in `food-delivery/` with strict mode enabled.
- Module resolution: `nodenext`.
- JSX: `react-jsx` (automatic runtime).
- JSON modules are supported (`resolveJsonModule: true`).

## Environment Variables

| Variable                | Default                        | Description                              |
|-------------------------|--------------------------------|------------------------------------------|
| `REACT_APP_USE_MOCK_API`| `true`                         | Set to `false` to use the real backend   |
| `REACT_APP_API_BASE_URL`| `http://localhost:3001` (mock) | Override the API base URL                |

Create a `.env.local` file in `food-delivery/` to set these. The file is git-ignored.

## Testing

Tests are set up with React Testing Library. Run them with:

```bash
npm test
```

A sample test exists for `App.tsx` (`App.test.tsx`).

## Backend Integration Notes

When the backend is ready:

1. **Auth:** Replace the mock implementation in `src/services/authService.ts` with a real `fetch`/`axios` call to the authentication endpoint.
2. **Restaurants:** The `restaurantService.ts` already supports a real API — just set `REACT_APP_USE_MOCK_API=false` and ensure the backend runs on `localhost:8080/api`.
3. **Menu items:** Replace the hardcoded `menuData.ts` with a data fetch, likely tied to a restaurant ID.
4. **Cart & Checkout:** The cart currently has no persistence. Consider adding a backend order endpoint and localStorage/cookie persistence for cart state.
5. **User registration:** The `RegisterRequest` type exists in `User.ts` but no registration UI or service is implemented yet.

## Key Files to Know

| File                                          | Purpose                                    |
|-----------------------------------------------|--------------------------------------------|
| `food-delivery/src/App.tsx`                   | Root component, routing, providers         |
| `food-delivery/src/index.tsx`                 | App entry point                            |
| `food-delivery/src/context/AuthContext.tsx`   | Auth state management                      |
| `food-delivery/src/services/authService.ts`   | Auth service (mock → real)                 |
| `food-delivery/src/models/User.ts`            | User-related TypeScript types              |
| `food-delivery/src/components/Restaurants/restaurantService.ts` | Restaurant data fetching     |
| `food-delivery/src/components/Restaurants/useRestaurants.ts`   | Restaurant data custom hook  |
| `food-delivery/src/components/menu/menuData.ts` | Hardcoded menu items (→ API)             |
| `food-delivery/tsconfig.json`                 | TypeScript configuration                   |
