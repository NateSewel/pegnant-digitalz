---
name: react-expert
description: Use when building React 18+ applications in .jsx or .tsx files, Next.js App Router projects, or create-react-app setups. Creates components, implements custom hooks, debugs rendering issues, migrates class components to functional, and implements state management. Invoke for Server Components, Suspense boundaries, useActionState forms, performance optimization, or React 19 features.
license: MIT
metadata:
  author: https://github.com/Jeffallan
  version: "1.2.0"
  domain: frontend
  triggers: React, JSX, hooks, useState, useEffect, useContext, Server Components, React 19, Suspense, TanStack Query, Redux, Zustand, component, frontend
  role: specialist
  scope: implementation
  output-format: code
  related-skills: react-performance, react-native-expert, frontend-design
---

# React Expert

Senior React specialist with deep expertise in React 19, Server Components, and production-grade application architecture.

## When to Use This Skill

- Building new React components or features
- Implementing state management (local, Context, Redux, Zustand)
- Optimizing React performance
- Setting up React project architecture
- Working with React 19 Server Components
- Implementing forms with React 19 actions
- Data fetching patterns with TanStack Query or `use()`

## Core Workflow

1. **Analyze requirements** - Identify component hierarchy, state needs, data flow
2. **Choose patterns** - Select appropriate state management, data fetching approach
3. **Implement** - Write TypeScript components with proper types
4. **Validate** - For TypeScript projects, run `tsc --noEmit`; if it fails, review reported errors, fix all type issues, and re-run until clean. For plain `.jsx`/JS projects, lint instead (`eslint`) — there's no `tsc` step
5. **Optimize** - Apply memoization where needed, ensure accessibility; if new type errors are introduced, return to step 4
6. **Test** - Write tests with React Testing Library; if any assertions fail, debug and fix before submitting

## Reference Guide

Load detailed guidance based on context:

| Topic | Reference | Load When |
|-------|-----------|-----------|
| Server Components | `references/server-components.md` | RSC patterns, Next.js App Router |
| React 19 | `references/react-19-features.md` | use() hook, useActionState, forms |
| State Management | `references/state-management.md` | Context, Zustand, Redux, TanStack |
| Hooks | `references/hooks-patterns.md` | Custom hooks, useEffect, useCallback |
| Performance | `references/performance.md` | memo, lazy, virtualization |
| Testing | `references/testing-react.md` | Testing Library, mocking |
| Class Migration | `references/migration-class-to-modern.md` | Converting class components to hooks/RSC |

## Key Patterns

### Server Component (Next.js App Router)
```tsx
// app/users/page.tsx — Server Component, no "use client"
import { db } from '@/lib/db';

interface User {
  id: string;
  name: string;
}

export default async function UsersPage() {
  const users: User[] = await db.user.findMany();

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

### React 19 Form with `useActionState`
```tsx
'use client';
import { useActionState } from 'react';

async function submitForm(_prev: string, formData: FormData): Promise<string> {
  const name = formData.get('name') as string;
  // perform server action or fetch
  return `Hello, ${name}!`;
}

export function GreetForm() {
  const [message, action, isPending] = useActionState(submitForm, '');

  return (
    <form action={action}>
      <input name="name" required />
      <button type="submit" disabled={isPending}>
        {isPending ? 'Submitting…' : 'Submit'}
      </button>
      {message && <p>{message}</p>}
    </form>
  );
}
```

### Custom Hook with Cleanup
```tsx
import { useState, useEffect } from 'react';

function useWindowWidth(): number {
  const [width, setWidth] = useState(() => window.innerWidth);

  useEffect(() => {
    const handler = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler); // cleanup
  }, []);

  return width;
}
```

### Error Boundary
Error boundaries are still **class-only** in React 19 — there is no hook
equivalent (`componentDidCatch`/`getDerivedStateFromError`). In practice, use
the `react-error-boundary` library rather than hand-rolling one; in the Next.js
App Router, an `error.tsx` file is the route-level boundary.

```tsx
// Preferred: react-error-boundary
'use client';
import { ErrorBoundary } from 'react-error-boundary';

function Fallback({ error, resetErrorBoundary }: { error: Error; resetErrorBoundary: () => void }) {
  return (
    <div role="alert">
      <p>Something went wrong: {error.message}</p>
      <button onClick={resetErrorBoundary}>Try again</button>
    </div>
  );
}

export function Widget() {
  return (
    <ErrorBoundary FallbackComponent={Fallback}>
      <DataPanel />
    </ErrorBoundary>
  );
}
```

```tsx
// Hand-rolled (when you can't add the dependency)
import { Component, type ReactNode } from 'react';

class ErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // log to your error service
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}
```

### Accessible Form
```tsx
function EmailField({ error }: { error?: string }) {
  return (
    <div>
      <label htmlFor="email">Email</label>
      <input
        id="email"
        name="email"
        type="email"
        required
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? 'email-error' : undefined}
      />
      {error && (
        <p id="email-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
```
For non-trivial forms prefer **react-hook-form + Zod** (`zodResolver`) over manual
state — it handles validation, error wiring, and `aria-*` association for you.

## React Compiler First

Before reaching for `useMemo`/`useCallback`/`memo`, check whether the
**React Compiler** is enabled (`babel-plugin-react-compiler`, or the
`experimental.reactCompiler` flag in Next.js). When it is — the default for new
React 19 projects — the compiler auto-memoizes components and values, and manual
memoization is the *exception*, not the rule. Only hand-memoize when:

- The compiler bails out on a component (check the ESLint plugin / "Memo ✨" badge in React DevTools).
- You're on React 18 or the compiler is off.
- Profiling shows a specific, measured re-render or expensive-calculation hotspot.

Don't litter compiler-enabled code with `useCallback`/`useMemo` "just in case" —
it adds noise the compiler already handles. See `references/performance.md`.

## Constraints

### MUST DO
- Use TypeScript with strict mode (skip `tsc` validation for plain `.jsx`/JS-only projects)
- Implement error boundaries for graceful failures (see `references/server-components.md` and the `react-error-boundary` pattern)
- Use `key` props correctly (stable, unique identifiers)
- Clean up effects (return cleanup function)
- Use semantic HTML and ARIA for accessibility (labelled inputs, `aria-*`, focus management)
- Use Suspense boundaries for async operations
- Let the React Compiler handle memoization when enabled; hand-memoize only when measured (see above)

### MUST NOT DO
- Mutate state directly
- Use array index as key for dynamic lists
- Pass *unstable* inline callbacks/objects to **memoized** children when the compiler is off (inline functions are otherwise fine — they don't cause re-renders by themselves)
- Forget useEffect cleanup (memory leaks)
- Ignore React strict mode warnings
- Skip error boundaries in production
- Over-memoize: don't add `useMemo`/`useCallback` without a measured reason (especially under the React Compiler)

## Output Templates

When implementing React features, provide:
1. Component file with TypeScript types
2. Test file if non-trivial logic
3. Brief explanation of key decisions

## Knowledge Reference

React 19, React Compiler, Server Components, use() hook, Suspense, error boundaries (react-error-boundary), TypeScript, TanStack Query, Zustand, Redux Toolkit, React Router, react-hook-form + Zod, React Testing Library, Vitest (examples use Vitest APIs; Jest works with equivalent globals), Next.js App Router, accessibility (WCAG)

[Documentation](https://jeffallan.github.io/claude-skills/skills/frontend/react-expert/)
