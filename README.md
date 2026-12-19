<p align="center">
  <a href="https://feedio3.vercel.app">
    <img
      src="public/images/logo.svg"
      alt="Feedio Logo"
      width="160"
    />
  </a>
</p>

<h1 align="center">Feedio — SaaS Feedback Collection & Project Dashboard</h1>

<p align="center">
  <a href="https://feedio3.vercel.app"><img height="20" src="https://img.shields.io/static/v1?label=status&message=live&color=success" alt="status" /></a>
  <img height="20" src="https://img.shields.io/github/stars/harshilmadaliya/saas-deshboard" alt="stars" />
  <a href="https://x.com/Harshilmadaliya" target="_blank"><img height="20" src="https://img.shields.io/badge/x-Harshilmadaliya-000000" alt="X" /></a>
  <a href="https://linkedin.com/in/harshilmadaliya0" target="_blank"><img height="20" src="https://img.shields.io/badge/linkedin-harshilmadaliya0-0A66C2?logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
</p>

<div align="center">
  <a href="https://feedio3.vercel.app">Website</a>
  &nbsp;&nbsp;•&nbsp;&nbsp;
  <a href="https://github.com/harshilmadaliya/saas-deshboard">GitHub</a>
  &nbsp;&nbsp;•&nbsp;&nbsp;
  <a href="https://x.com/Harshilmadaliya">Twitter</a>
  &nbsp;&nbsp;•&nbsp;&nbsp;
  <a href="https://feedio3.vercel.app/about">About</a>
  &nbsp;&nbsp;•&nbsp;&nbsp;
  <a href="https://github.com/harshilmadaliya/saas-deshboard/issues/new">Issues</a>
  <br />
</div>

<br />

<!-- <div align="center">
  <img src="public/images/front.png" alt="Feedio Dashboard Showcase" width="100%" />
</div> -->

## What is Feedio?

Feedio is a SaaS feedback collection platform and project dashboard built for beta-stage apps and startups. Create a project in seconds, drop a lightweight two-line embeddable widget into any website, and manage all incoming user reviews and star ratings from one focused workspace.

Live at [**Feedio**](https://feedio3.vercel.app/).

<!-- ```bash
npm install          # install dependencies
npm run dev          # start the development server (http://localhost:3000)
npm run build        # build for production
npm run start        # start the production server
npm run lint         # run ESLint
npm run db:push      # push Drizzle schema to PostgreSQL
npm run db:studio    # open Drizzle Studio
``` -->

## Features

- **Project hub & workspace** — Create and manage multiple beta apps or websites under one authenticated dashboard (`/explore`)
- **Two-line embeddable widget** — Auto-generates a ready-to-copy `<my-widget>` HTML + UMD script snippet per project (`/project/[projectId]/instructions`)
- **One-click snippet copy** — Built-in clipboard copy button with visual confirmation tooltip
- **Interactive feedback dashboard** — View submitted reviewer names, emails, 5-star ratings, and messages in animated cards (`/project/[projectId]`)
- **Sorting & filtering** — Sort feedback by Newest/Oldest, Highest/Lowest rating, or Reviewer Name (A–Z / Z–A)
- **Protected routes & auth** — Seamless authentication and route protection powered by Clerk middleware
- **Fluid animations** — Scroll-triggered reveals, text typing effects, and full-screen overlay menu powered by GSAP and Framer Motion

## Tech Stack

| | |
|---|---|
| **Framework** | Next.js 15.0.7 (App Router & Server Actions) |
| **UI Runtime** | React 19.0.0 |
| **Language** | TypeScript 5.7 |
| **Styling** | Tailwind CSS 3.4, `tailwindcss-animate`, `tailwind-scrollbar` |
| **UI Primitives** | shadcn/ui (Radix UI Dialog, Dropdown Menu, Label, Tooltip), TanStack Table |
| **Animations** | GSAP (`gsap`, `@gsap/react`, ScrollTrigger, TextPlugin) & Framer Motion |
| **Icons** | Lucide React & React Icons |
| **Authentication** | Clerk (`@clerk/nextjs`) |
| **Database & ORM** | PostgreSQL (`postgres`) + Drizzle ORM 0.37 (`drizzle-kit` / Supabase migrations) |
| **Deployment** | Vercel |

<!-- ## Install

> **Prerequisites:** Node.js 20+, a PostgreSQL database (e.g., Supabase), a Clerk application, and a deployed feedback widget bundle URL.

```sh
git clone [https://github.com/harshilmadaliya/saas-deshboard.git](https://github.com/harshilmadaliya/saas-deshboard.git)
cd saas-deshboard
npm install
``` -->
<!-- 
### Configure

Create a `.env` or `.env.local` file in the project root:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=   # Clerk publishable key
CLERK_SECRET_KEY=                    # Clerk secret key
DATABASE_URL=                        # PostgreSQL connection string (Transaction pool mode supported)
WIDGET_URL=                          # Base URL hosting widget.umd.js
```

### Push Database Schema

```sh
npm run db:push
```

### Run

```sh
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build for production

```sh
npm run build
npm run start
``` -->

## How the Feedback Widget Works

Feedio connects external websites to your central dashboard through a lightweight embed flow:

- **1. Create a Project** — Submitting the New Project dialog runs the `createProject` Server Action (`actions/CreateProject.tsx`), inserts the project into PostgreSQL linked to your Clerk `userId`, and redirects to `/project/[projectId]/instructions`.
- **2. Embed the Snippet** — Copy the generated snippet and paste it into any HTML page or web app:
  ```html
  <my-widget project-id="YOUR_PROJECT_ID"></my-widget>
  <script src="https://YOUR_WIDGET_URL/widget.umd.js"></script>
  ```
- **3. Relational Feedback Storage** — Submissions collected by `<my-widget>` are stored in the `feedback` table (with `project_id`, `user_name`, `user_email`, `message`, and `rating`) mapped via a one-to-many Drizzle relation to the `users` (projects) table in `db/schema.ts`.
- **4. Review & Filter** — Open any project card from `/explore` to inspect, sort, and filter all collected reviews in real time.

## Project Structure

```text
saas-deshboard/
├── actions/
│   └── CreateProject.tsx                       # Server Action to create a project & redirect to setup
├── app/
│   ├── (user)/
│   │   ├── about/page.tsx                      # Mission, values & team showcase
│   │   ├── explore/
│   │   │   ├── page.tsx                        # Authenticated user workspace & project hub
│   │   │   └── project-list.tsx                # Responsive project cards grid
│   │   ├── project/[projectId]/
│   │   │   ├── page.jsx                        # Project details & feedback dashboard
│   │   │   └── instructions/page.tsx           # Per-project embed code & copy instructions
│   │   ├── layout.tsx                          # Authenticated user section layout
│   │   └── loading.tsx                         # Route loading state
│   ├── globals.css                             # Global styles & custom font rules
│   ├── layout.tsx                              # Root layout with ClerkProvider, Nav & Footer
│   └── page.tsx                                # Landing page hero & animated showcase
├── components/
│   ├── ui/                                     # shadcn/ui primitives (button, card, dialog, input, tooltip, etc.)
│   ├── CopyClipbordBtn.tsx                     # Copy-to-clipboard button with tooltip feedback
│   ├── CreateProBtn.tsx                        # New project modal dialog trigger & form
│   ├── CreateProSubmmitBtn.tsx                 # Form submission button with pending state
│   ├── FeedbackCards.tsx                       # Filterable, sortable, GSAP-animated feedback grid
│   ├── Footer.tsx                              # Site footer with social links
│   ├── HeaderMenu.tsx                          # Full-screen GSAP overlay navigation menu
│   ├── InfiniteSlider.tsx                      # Continuous GSAP marquee slider
│   ├── Nav.tsx                                 # Top navigation bar with Clerk auth controls
│   └── Orques.tsx                              # Scroll-triggered typing & feature showcase
├── db/
│   ├── index.ts                                # Postgres.js client & Drizzle instance
│   └── schema.ts                               # Drizzle tables (users/projects & feedback) and relations
├── drizzle/                                    # Drizzle ORM SQL migrations & metadata snapshots
├── lib/
│   └── utils.ts                                # Tailwind class merging helper (cn)
├── public/
│   ├── fonts/                                  # Custom typography assets
│   └── images/                                 # Brand logo (logo.svg) & UI screenshots (front.png)
├── components.json                             # shadcn/ui configuration
├── drizzle.config.ts                           # Drizzle Kit PostgreSQL configuration
├── middleware.ts                               # Clerk route protection for /(user), /explore, /projects
├── next.config.ts                              # Next.js configuration
├── tailwind.config.ts                          # Tailwind CSS configuration
└── package.json                                # Dependencies & npm/drizzle scripts
```

## Contributing

Contributions, bug reports, and feature ideas are welcome — feel free to open an issue or submit a pull request.

Where things live:
- **Pages & routes** — `app/` (landing page, `app/(user)/explore`, `app/(user)/project/[projectId]`, `app/(user)/about`)
- **Server actions** — `actions/CreateProject.tsx`
- **Database schema & migrations** — `db/schema.ts`, `db/index.ts`, and `drizzle/`
- **UI & animations** — `components/` (`FeedbackCards`, `HeaderMenu`, `Orques`, `CreateProBtn`) and `components/ui/`
- **Auth middleware** — `middleware.ts`

Verify your changes before opening a PR:
```sh
npm run build
npm run lint
```

## License

MIT License — see [LICENSE](./LICENSE) for details.
