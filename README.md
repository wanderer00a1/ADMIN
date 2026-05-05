# Frontend Assessment

A Next.js 14 admin dashboard built with **MUI**, **Zustand**, and **NextAuth**, consuming the [DummyJSON](https://dummyjson.com) public API.

---

## Tech Stack

| Layer     | Choice                  |
| --------- | ----------------------- |
| Framework | Next.js 14 (App Router) |
| UI        | Material UI (MUI) v5    |
| State     | Zustand                 |
| Auth      | NextAuth v4             |
| Language  | TypeScript              |

---

## Getting Started

### Prerequisites

- Node.js ≥ 18
- npm or yarn

### Installation

```bash
git clone https://github.com/wanderer00a1/ADMIN.git
cd assignment
npm install
```

### Environment Variables

Copy the example file and fill in your values:

```bash
cp .env.local.example .env.local
```

`.env.local` contents:

```
NEXTAUTH_SECRET=Eg0zyKwjLGIyhfVdu3JVpG98wcG0AZTo
NEXTAUTH_URL=http://localhost:3000
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build for Production

```bash
npm run build
npm start
```

---

## Demo Credentials

Use any DummyJSON user. Recommended test account:

- **Username:** `emilys`
- **Password:** `emilyspass`

---

## Project Structure

```
app/                  Next.js App Router pages
  login/              Login page (public)
  dashboard/          Protected dashboard area
    users/            Users list + [id] detail
    products/         Products list + [id] detail
  api/auth/           NextAuth route handler
components/           UI components (auth, layout, users, products)
store/                Zustand stores (auth, users, products)
lib/                  API wrapper + NextAuth options
hooks/                Custom hooks wrapping store actions
types/                TypeScript interfaces
theme/                MUI theme customisation
```

---
