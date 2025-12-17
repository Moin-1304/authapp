## CI/CD Status

[![CI/CD](https://github.com/[your-username]/quiznation/actions/workflows/ci.yml/badge.svg)](https://github.com/[your-username]/quiznation/actions/workflows/ci.yml)

## Overview

This repository is now a frontend-only Next.js boilerplate. All backend code (API routes, MongoDB models, and database utilities) has been removed. The app ships with authentication screens and Redux state management that can talk to an external API, or optionally use mock responses in development.

## Features

- User Authentication UI (Register/Login)
- Pluggable API base URL for real backends
- Optional mock mode for local development
- Redux Toolkit + Redux-Saga for state/effects
- Form Validation with Zod + React Hook Form
- Responsive UI with Tailwind CSS
- Motion/animation with Framer Motion

## Tech Stack

- **Framework**: Next.js + TypeScript
- **State**: Redux Toolkit, Redux-Saga
- **Forms**: React Hook Form, Zod
- **Styling**: Tailwind CSS, Framer Motion

## Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

## Getting Started

1) Clone and install

```bash
git clone https://github.com/yourusername/quiznation.git
cd quiznation
npm install
```

2) Environment setup

Create a `.env.local` in the project root. You can either point to a real backend or enable mock mode:

```env
# Option A: Use a real backend (preferred when available)
# Example: https://api.example.com or http://localhost:4000
NEXT_PUBLIC_API_BASE_URL=

# Option B: Use mock responses (handy for frontend-only local dev)
NEXT_PUBLIC_API_USE_MOCKS=true
```

Notes:
- When `NEXT_PUBLIC_API_BASE_URL` is provided, the auth sagas will call:
  - `${NEXT_PUBLIC_API_BASE_URL}/login`
  - `${NEXT_PUBLIC_API_BASE_URL}/register`
- When `NEXT_PUBLIC_API_USE_MOCKS=true` and no base URL is set, the app will return mock success responses for login/register.

3) Run the dev server

```bash
npm run dev
```

Open http://localhost:3000

## Project Structure

```
quiznation/
├── public/              # Static assets
├── src/
│   ├── lib/             # Shared utilities and validations
│   │   └── validations/ # Zod schemas
│   ├── pages/           # Next.js pages (frontend only)
│   ├── store/           # Redux store, slices, sagas
│   ├── ui/              # Reusable UI components
│   └── styles/          # Global styles
├── .env.local           # Environment variables (not committed)
└── ...                  # Config files
```

## Scripts

- `npm run dev`: Start development server
- `npm run build`: Create production build
- `npm start`: Start production server
- `npm run lint`: Run ESLint
- `npm test`: Run unit tests (Jest + React Testing Library)

## Environment Variables

| Variable                    | Description                             | Example                  |
| -------------------------- | --------------------------------------- | ------------------------ |
| NEXT_PUBLIC_API_BASE_URL   | Base URL of your backend API            | http://localhost:4000    |
| NEXT_PUBLIC_API_USE_MOCKS  | Use mock responses when no base URL set | true                     |

## Testing

Unit tests use Jest and React Testing Library. End-to-end tests with Playwright are optional; sample backend-dependent tests have been removed.

```bash
npm test
```

## Git Hooks

Husky is configured for pre-commit formatting and linting, and commit message linting via commitlint.

## CI/CD

GitHub Actions runs linting, unit tests, and build checks on pull requests. You can extend it as needed for deployment.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feat/your-feature`)
3. Commit using conventional commits
4. Push and open a Pull Request
