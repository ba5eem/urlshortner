# URL Shortener

[![Next.js](https://img.shields.io/badge/Next.js-13-000000?logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![Prisma](https://img.shields.io/badge/Prisma-4-2D3748?logo=prisma&logoColor=white)](https://www.prisma.io/)

A minimal full-stack URL shortener with a Next.js / TypeScript web interface, Express REST API, and Prisma-backed persistence.

![URL Shortener UI](./urlshorty.png)

## Features

- **Instant URL Shortening** — Generates compact short links via `shortid` and persists mappings through Prisma.
- **Client & Server Validation** — Validates incoming URLs with `validator` before creating short links.
- **One-Click Copy** — Copies generated short URLs straight to the clipboard with visual confirmation.

## Architecture

- **Frontend (`pages/index.tsx`)** — Next.js + React UI for submitting URLs and copying shortened links.
- **Backend (`server.tsx`)** — Express server handling link creation and redirects:
  - `POST /shorten` — Accepts `{ "url": "https://..." }` and returns the generated short URL.
  - `GET /s/:id` — Looks up the short ID in Prisma and redirects to the original URL.

## Getting Started

### 1. Install Dependencies

```bash
git clone https://github.com/ba5eem/urlshortner.git
cd urlshortner
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env
# Update DATABASE_URL, BASE_URL, and PORT in .env
npx prisma generate
```

### 3. Run Locally

```bash
# Terminal 1: Start Express API server (default port 8080)
npm run start:server

# Terminal 2: Start Next.js frontend (default port 3000)
npm run dev
```
