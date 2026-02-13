# AGENTS.md - Coding Agent Guidelines

This document provides guidelines for AI coding agents working in this Nx monorepo with Module Federation.

## Project Overview

- **Type**: Nx monorepo with React micro-frontends
- **Purpose**: Blades in the Dark RPG resource manager and NPC creator
- **Framework**: React 19 with TypeScript
- **Build Tool**: Rspack with Module Federation
- **Package Manager**: pnpm
- **Styling**: Tailwind CSS
- **Router**: React Router DOM v6

### Current Apps

| App         | Port | Description                |
| ----------- | ---- | -------------------------- |
| host        | 4200 | Main shell with navigation |
| npc-creator | 4201 | NPC creation and editing   |
| npc-list    | 4202 | NPC browser and manager    |

### Current Libraries

| Library    | Description                                   |
| ---------- | --------------------------------------------- |
| bitd-types | TypeScript interfaces for BITD entities       |
| bitd-data  | Static game data (playbooks, heritages, etc.) |
| storage    | LocalStorage + JSON export/import             |

## Build/Lint/Test Commands

### Development

```bash
# Serve a specific app
pnpm exec nx serve host         # port 4200
pnpm exec nx serve npc-creator  # port 4201
pnpm exec nx serve npc-list     # port 4202

# Serve all remotes for local development (run in separate terminals)
pnpm exec nx serve npc-creator & pnpm exec nx serve npc-list & pnpm exec nx serve host
```

### Build

```bash
# Build a single app
pnpm exec nx build host
pnpm exec nx build npc-creator
pnpm exec nx build npc-list

# Build all apps (production, sequential due to dependencies)
pnpm build
```

### Lint

```bash
# Lint all projects
pnpm lint

# Lint a specific project
pnpm exec nx lint host
pnpm exec nx lint npc-creator
```

### Typecheck

```bash
# Typecheck all projects
pnpm typecheck

# Typecheck a specific project
pnpm exec nx typecheck host
pnpm exec nx typecheck npc-creator
```

### Lint + Typecheck

```bash
# Run both lint and typecheck on all projects
pnpm check
```

### Testing

```bash
# No tests currently exist in this project
# When tests are added, run with:
pnpm exec nx test <project-name>

# Run a single test file
pnpm exec nx test <project-name> --testPathPattern="path/to/test.spec.ts"
```

### Utility Commands

```bash
# View project graph
pnpm exec nx graph

# Show project details
pnpm exec nx show project host

# Reset Nx cache
pnpm run reset
```

## Code Style Guidelines

### Formatting (from .prettierrc and .editorconfig)

- **Quotes**: Single quotes for strings
- **Indentation**: 2 spaces
- **Semicolons**: Required (TypeScript default)
- **Trailing commas**: As needed (ES5 compatible)
- **Charset**: UTF-8
- **Final newline**: Required
- **Trim trailing whitespace**: Yes (except in markdown)

### Imports

```tsx
// Group imports in this order:
// 1. React and React-related imports
import * as React from 'react';
import { StrictMode } from 'react';

// 2. Third-party libraries
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';

// 3. Local imports (relative paths)
import NxWelcome from './nx-welcome';
import App from './app/app';

// Use * as React pattern for namespace imports when using React.*
import * as React from 'react';
```

### TypeScript

- **Strict mode**: Enabled
- **No unused locals**: Error
- **No implicit returns**: Error
- **Target**: ES2022
- **Module**: ESNext with bundler resolution
- **JSX**: react-jsx (automatic runtime)

```tsx
// Prefer explicit return types for exported functions
export function App(): JSX.Element {
  // ...
}

// Use named exports for components
export function MyComponent() {}
export default MyComponent;

// Use lazy loading for module federation remotes
const NpcCreator = React.lazy(() => import('npc-creator/Module'));
```

### React Components

```tsx
// Component structure
export function ComponentName() {
  return <div>{/* content */}</div>;
}

export default ComponentName;

// Use React.lazy for remote components
const RemoteComponent = React.lazy(() => import('remote-name/Module'));

// Wrap lazy components in Suspense
<React.Suspense fallback={null}>
  <RemoteComponent />
</React.Suspense>;
```

### Naming Conventions

- **Files**: kebab-case (`nx-welcome.tsx`, `remote-entry.ts`)
- **Components**: PascalCase (`App`, `NxWelcome`)
- **Functions**: camelCase (`myFunction`)
- **Constants**: SCREAMING_SNAKE_CASE for true constants
- **Types/Interfaces**: PascalCase with descriptive names

### Error Handling

```tsx
// Use .catch() for import errors in entry points
import('./bootstrap').catch((err) => console.error(err));

// Use error boundaries for component errors (add as needed)
// Type assertions with 'as' for DOM elements
const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
```

### Module Federation

```tsx
// Host configuration (module-federation.config.ts)
const config = {
  name: 'host',
  remotes: ['npc-creator', 'npc-list'],
};

// Remote configuration
const config: ModuleFederationConfig = {
  name: 'npc-creator',
  exposes: {
    './Module': './src/remote-entry.ts',
  },
};

// Declare remote modules for TypeScript
// In remotes.d.ts:
declare module 'npc-creator/Module';
declare module 'npc-list/Module';
```

### File Structure

```
apps/
  host/
    src/
      app/
        app.tsx          # Main component
        nx-welcome.tsx   # Sub-components
      main.ts            # Entry point (imports bootstrap)
      bootstrap.tsx      # React initialization
      remote-entry.ts    # Module federation entry
      styles.css         # Global styles (Tailwind)
      remotes.d.ts       # Remote type declarations
    rspack.config.ts     # Development config
    rspack.config.prod.ts # Production config
    module-federation.config.ts
    project.json         # Nx project config
    tsconfig.app.json    # App-specific TypeScript config
```

## Best Practices

1. **Module Boundaries**: Respect Nx module boundaries (enforced by ESLint)
2. **Buildable Libs**: Use buildable libraries when sharing code between apps
3. **Type Safety**: Always declare module federation remotes in `remotes.d.ts`
4. **Lazy Loading**: Use `React.lazy` for remote components
5. **Suspense**: Always wrap lazy-loaded components in `React.Suspense`
6. **Production Builds**: Run `pnpm build` before deployment

## Notes for Agents

**CRITICAL**: Before committing any changes, you MUST:

1. Run `pnpm check` to verify no lint errors or type errors
2. Fix all warnings and errors before committing
3. Do not commit if `pnpm check` shows any problems

Other notes:

- Remote apps must be built/running before the host can load them
- Tailwind CSS is configured - use utility classes for styling
- No comments in code unless explicitly requested

## Feature Planning & Progress Tracking

### Feature Documentation Structure

All feature plans are stored in `docs/features/`:

- `{feature-name}.md` - Feature plan with architecture, data models, and implementation steps
- `{feature-name}-progress.md` - Detailed progress tracking with checkboxes

### Progress Tracking Rules

**CRITICAL**: When working on a feature, you MUST:

1. **Before starting work**: Update the progress file's status to "In Progress" and set the started date
2. **During work**: Update task checkboxes as you complete them
3. **After each step**: Mark the step as completed and add relevant notes
4. **When blocked**: Add entries to the Blockers/Issues table
5. **When making decisions**: Add entries to the Decisions Log
6. **Always**: Update the "Last Updated" timestamp

### Progress File Format

```markdown
# {Feature Name} - Progress Tracking

**Status**: Not Started | In Progress | Completed | Blocked
**Started**: YYYY-MM-DD or empty
**Last Updated**: YYYY-MM-DD
```

### Task Checkbox Format

```markdown
- [ ] Not started task
- [x] Completed task
- [~] Skipped/inapplicable task
```

## Deployment

This project uses Zephyr for Module Federation deployment:

- All apps must include `withZephyr()` in both `rspack.config.ts` and `rspack.config.prod.ts`
- Build with `pnpm build` - Zephyr handles deployment automatically
- Each remote is deployed independently
