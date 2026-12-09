# Automation-n8n

Automation-n8n is a visual workflow automation application built with Next.js 16 and React 19. It provides authenticated workflow management, a React Flow workflow editor, execution views, credentials, background task processing, and subscription support.

## Features

- Email and password authentication with verification and password reset
- Protected dashboard routes
- Workflow creation and management
- Visual workflow editor with React Flow
- Manual trigger and HTTP request nodes
- Workflow execution history
- Credential management
- Inngest-powered background task processing
- Resend email delivery
- Polar sandbox checkout and customer portal support
- PostgreSQL storage through Prisma

## Tech Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Prisma 7 with PostgreSQL
- Better Auth
- tRPC and TanStack React Query
- React Flow
- Inngest
- Tailwind CSS
- Resend
- Polar
- Google Generative AI SDK

## Prerequisites

- Node.js 20 or newer
- npm
- A PostgreSQL database
- Accounts and credentials for the integrations you intend to use:
  - Resend
  - Polar
  - Google Generative AI
  - Inngest

## Installation

```bash
npm install
```

Create a `.env.local` file in the project root and configure the variables described below. Do not commit real API keys or database credentials.

### Required environment variables

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string |
| `BETTER_AUTH_SECRET` | Secret used to sign Better Auth tokens and sessions |
| `BETTER_AUTH_URL` | Public application URL used by Better Auth |
| `BETTER_AUTH_TRUSTED_ORIGINS` | Comma-separated trusted origins |
| `NEXT_PUBLIC_BETTER_AUTH_URL` | Better Auth base URL exposed to the client |
| `RESEND_API_KEY` | Resend API key for authentication emails |

### Optional environment variables

| Variable | Purpose |
| --- | --- |
| `APP_NAME` | Application name shown in authentication emails; defaults to `Our App` |
| `RESEND_FROM_EMAIL` | Sender address used by Resend |
| `POLAR_ACCESS_TOKEN` | Polar API access token |
| `POLAR_ENVIRONMENT` | Polar environment, typically `sandbox` or `production` |
| `POLAR_PRODUCT_ID` | Polar product ID used for checkout |
| `GEMINI_API_KEY` | Google Gemini API key |
| `GOOGLE_GENERATIVE_AI_API_KEY` | Google Generative AI API key |
| `INNGEST_DEV` | Enables the local Inngest development setup |

Example local configuration:

```dotenv
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE"

BETTER_AUTH_SECRET="generate-a-long-random-secret"
BETTER_AUTH_URL="http://localhost:3000"
BETTER_AUTH_TRUSTED_ORIGINS="http://localhost:3000"
NEXT_PUBLIC_BETTER_AUTH_URL="http://localhost:3000"
APP_NAME="Auto"

RESEND_API_KEY="your-resend-api-key"
RESEND_FROM_EMAIL="Auto <onboarding@resend.dev>"

POLAR_ACCESS_TOKEN="your-polar-access-token"
POLAR_ENVIRONMENT="sandbox"
POLAR_PRODUCT_ID="your-polar-product-id"

GEMINI_API_KEY="your-gemini-api-key"
GOOGLE_GENERATIVE_AI_API_KEY="your-gemini-api-key"

INNGEST_DEV="1"
```

If a `.env` file already exists, copy it to `.env.local` before changing it and keep the original `.env` out of source control. Since `.env` files are ignored by the repository, real credentials should still be rotated if they have been shared or committed elsewhere.

## Database Setup

Generate the Prisma client and push the schema to PostgreSQL:

```bash
npm run db:all
```

This runs:

```bash
npx prisma generate
npx prisma db push
```

The Prisma schema defines users, sessions, accounts, verification records, JWT keys, workflows, nodes, and node connections.

## Running Locally

Start the Next.js development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

For local Inngest development, run this in a second terminal:

```bash
npm run inngest
```

The application exposes its Inngest endpoint at `/api/inngest`.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLLint |
| `npm run db:all` | Generate Prisma Client and push the database schema |
| `npm run inngest` | Start the Inngest development CLI |

## Production Build

```bash
npm run build
npm run start
```

Set production values for `DATABASE_URL`, `BETTER_AUTH_URL`, `BETTER_AUTH_TRUSTED_ORIGINS`, `NEXT_PUBLIC_BETTER_AUTH_URL`, `BETTER_AUTH_SECRET`, and `RESEND_API_KEY`. Configure production Polar variables only when subscriptions are enabled.

## Project Structure

```text
src/
  app/                 Routes, API handlers, dashboard, and authentication pages
  components/          Shared application and UI components
  config/              Node and application configuration
  features/            Workflow, editor, execution, trigger, and subscription features
  inngest/             Inngest client and task functions
  lib/                 Auth, database, and shared utilities
  trpc/                tRPC router, server, and client setup
prisma/
  schema.prisma        Database and workflow data models
public/                Static assets
```
