# Recipe Sharing App - SvelteKit

A full-stack recipe sharing application built with SvelteKit.

## Features

- Recipe creation and sharing
- Ingredient management
- User profiles
- Recipe search and filtering
- Modern, responsive UI

## Installation

```bash
npm install
```

## Configuration

Set up your database:

```bash
export DATABASE_URL="postgresql://user:password@localhost:5432/recipe_sharing"
npx prisma migrate dev
```

## Running

```bash
# Development
npm run dev

# Production
npm run build
npm run preview
```

## Tech Stack

- SvelteKit
- TypeScript
- Prisma
- PostgreSQL
- Vite
