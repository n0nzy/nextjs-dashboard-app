# App Architecture

## What it is

This is the **Next.js App Router Course** starter: a **Next.js 15** (App Router) app that implements an **Acme** dashboard for managing **invoices** and **customers**. It’s the base project for the [Next.js Learn](https://nextjs.org/learn/) dashboard lessons.

---

## What it does

### 1. **Public landing**
- **`/`** – Marketing-style home page with Acme branding, hero images (desktop/mobile), and a “Log in” link to `/login`. There is no `/login` route yet; only the `LoginForm` component exists.

### 2. **Dashboard (authenticated area)**
- **`/dashboard`** – Wrapped in a layout with a **side nav** and main content area.
- **Side nav** (`sidenav.tsx`): Acme logo (links to `/`), nav links, and a “Sign Out” button (no auth wired yet).
- **Nav links** (`nav-links.tsx`): **Home** (`/dashboard`), **Invoices** (`/dashboard/invoices`), **Customers** (`/dashboard/customers`).
- **Dashboard home** currently only shows “Dashboard Page”. The **cards** component (revenue/invoices/customers summary) is present but commented out, ready for the course step that fetches and displays card data.

### 3. **Data layer**
- **Postgres** via the `postgres` npm package; connection uses `POSTGRES_URL` from env.
- **Types** in `app/lib/definitions.ts`: `User`, `Customer`, `Invoice`, `Revenue`, and table/form variants.
- **Data functions** in `app/lib/data.ts`: e.g. `fetchRevenue`, `fetchLatestInvoices`, `fetchCardData`, `fetchFilteredInvoices`, `fetchInvoicesPages`, `fetchInvoiceById`, `fetchCustomers`, `fetchFilteredCustomers`. Amounts are stored in cents and formatted with `formatCurrency`.
- **Seed** at **`/seed`** (GET): Creates tables (`users`, `customers`, `invoices`, `revenue`) and seeds them from `app/lib/placeholder-data.ts` (bcrypt for user passwords).

### 4. **UI built for invoices and customers**
- **Invoices**: table (with search/pagination), create/edit forms, status badge, update/delete actions. The **invoices page** itself is still a stub (`<p>Invoices Page</p>`); the table and forms are ready to be composed there.
- **Customers**: table component and filtered customer list. The **customers page** is also a stub.
- Shared pieces: `Button`, `Search`, skeletons, breadcrumbs, Inter/Lusitana fonts, Tailwind + `global.css`.

### 5. **Auth (prepared, not wired)**
- **next-auth** (v5 beta) and **bcrypt** in `package.json`; `.env.example` has `AUTH_SECRET` and `AUTH_URL`.
- **LoginForm** exists but is not used by any page; **Sign Out** in the side nav has no handler. So the app is set up for auth but not yet protected or session-aware.

---

## Tech stack

| Layer      | Tech |
|-----------|------|
| Framework | Next.js (latest), React, TypeScript |
| Styling   | Tailwind CSS, `@tailwindcss/forms` |
| Icons     | `@heroicons/react` |
| DB        | Postgres (`postgres`), optional Prisma URL in env |
| Auth (planned) | next-auth 5 beta, bcrypt |
| Validation | Zod |
| Utils     | clsx, use-debounce |

---

## Summary

It’s a **course starter**: a Next.js dashboard app with a full data layer (Postgres, seed, types, data functions), reusable UI for invoices and customers, and placeholders for login and dashboard pages. The main “work left” in the course is wiring the dashboard home (cards, latest invoices), the invoices and customers pages (tables/forms), and authentication (login page + next-auth + protecting `/dashboard`).
