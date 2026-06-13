# ExamVault

ExamVault is an SEO-first educational content platform designed for students to find past question papers, notes, and important questions across various universities. 

Built with Next.js 15, Prisma ORM, PostgreSQL, Clerk Auth, and Tailwind CSS.

## Features Completed
- Next.js 15 App router structure.
- **Prisma Schema** with comprehensive tables (`User`, `University`, `Course`, `Semester`, `Subject`, `QuestionPaper`, `Note`, `ImportantQuestion`, `Download`).
- **PostgreSQL Database** configuration via `.env.example` generic variables.
- **Clerk Authentication** integrated in `app/layout.tsx`.
- **UploadThing** dependencies included.
- **Tailwind CSS & Shadcn** custom configurations in `tailwind.config.ts`.
- **Responsive Homepage** displaying statistics, recent notes, and custom universities.
- **University View**, SEO properties, Ad components (AdBanner, SidebarAd, ContentAd) placeholders.
- **Admin Dashboard Layout** and Page with statistics mock.

## Setup Instructions

1. `npm install`
2. Rename `.env.example` to `.env` and fill in API Keys (Clerk, UploadThing, PostgreSQL).
3. `npx prisma db push` to scaffold your database.
4. `npm run dev` to start application.
