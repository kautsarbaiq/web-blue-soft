# Architecture

Feature-Based Architecture + TypeScript + Clean Architecture principles + TanStack Query + Redux Toolkit.

## Folder structure

Maintain this structure. New code goes in the matching location; don't introduce file-type-based folders (e.g. a top-level `pages/` or `styles/`) outside of this layout.

```
my-react-app/
│
├── public/
│
├── src/
│   ├── app/
│   │   ├── App.tsx
│   │   ├── router.tsx
│   │   ├── store.ts
│   │   └── providers/
│   │       ├── AuthProvider.tsx
│   │       └── ThemeProvider.tsx
│   │
│   ├── assets/
│   │   ├── images/
│   │   ├── icons/
│   │   └── styles/
│   │
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button/
│   │   │   ├── Input/
│   │   │   ├── Modal/
│   │   │   └── Loader/
│   │   └── layout/
│   │       ├── Header.tsx
│   │       ├── Sidebar.tsx
│   │       └── Footer.tsx
│   │
│   ├── features/
│   │   ├── auth/
│   │   │   ├── components/
│   │   │   ├── pages/
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   ├── types/
│   │   │   └── index.ts
│   │   │
│   │   ├── users/
│   │   │   ├── components/
│   │   │   ├── pages/
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   ├── types/
│   │   │   └── index.ts
│   │   │
│   │   └── dashboard/
│   │       ├── components/
│   │       ├── pages/
│   │       ├── hooks/
│   │       └── services/
│   │
│   ├── services/
│   │   ├── api/
│   │   │   ├── axiosInstance.ts
│   │   │   └── apiEndpoints.ts
│   │   └── storage/
│   │
│   ├── hooks/
│   │   ├── useDebounce.ts
│   │   └── useAuth.ts
│   │
│   ├── utils/
│   │   ├── constants.ts
│   │   ├── helpers.ts
│   │   └── validators.ts
│   │
│   ├── types/
│   │   └── common.types.ts
│   │
│   ├── config/
│   │   └── environment.ts
│   │
│   └── main.tsx
│
├── .env
├── .env.development
├── .env.production
├── package.json
└── tsconfig.json
```

New domains go under `src/features/<name>/` with the same internal shape (`components/`, `pages/`, `hooks/`, `services/`, plus `types/` and a barrel `index.ts` when the feature exposes a public API). Import path alias `@/*` maps to `src/*` (configured in `tsconfig.json` and `vite.config.ts`).

## Rules

1. Keep components small and reusable.
2. Never put all API calls inside components — isolate data fetching in dedicated modules/hooks.
3. Keep business logic separate from UI.
4. Use TypeScript interfaces and types.
5. Use feature-based modules instead of organizing everything by file type.
6. Avoid unnecessary global state — use Redux Toolkit only for genuinely shared/global state, not local component state.
7. Use TanStack Query for API caching and server state.
8. Implement lazy loading for large modules.
9. Use environment variables for configuration (no hardcoded secrets/URLs).
10. Write unit and integration tests.
