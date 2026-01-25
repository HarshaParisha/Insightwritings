# InsightWritings Platform

## Overview

InsightWritings is a free, open-access research publishing platform where anyone can submit manuscripts for review and approved papers are published under journals and categories. The platform is designed to look and behave like real academic publishers (Springer/MDPI style).

## Current State

**MVP Complete** - The platform includes:
- Public pages: Home, About, Journals, Journal Detail, Categories, Category Detail, Article, Contact, Submit Manuscript
- Admin dashboard with full CRUD for articles, journals, categories, and manuscript submissions
- Session-based admin authentication
- Email notifications via Brevo when manuscripts are submitted
- Seed data with sample journals, categories, and articles

## Key Features

### Public Features
- Browse journals and categories
- Read published articles with DOI citations
- Submit manuscripts without login required
- Contact form for inquiries
- SEO-optimized pages with meta tags
- **Chatbot Assistant** - Floating help bot in bottom-right corner with pre-defined Q&A about the platform

### Admin Features (at /admin)
- Login with email/password (demo: admin@insightwritings.org / admin123)
- Dashboard with stats overview
- **Manuscript Submissions** - View all submissions with author details, status management (pending/under_review/accepted/rejected)
- Article management (create, edit, delete, publish/draft)
- Journal management with category assignment
- Category management

### Email Notifications
- Uses Brevo API for transactional emails
- Sends notification to harshaparisha@gmail.com when manuscripts are submitted
- Sender: Harsha (onestop.ai007@gmail.com)

## Tech Stack

- **Frontend**: React + TypeScript + Vite + Tailwind CSS + Shadcn/UI
- **Backend**: Express.js + TypeScript
- **Database**: PostgreSQL (Replit's built-in Neon-backed database) with Drizzle ORM
- **Routing**: Wouter (client-side)
- **State Management**: TanStack Query
- **Session**: express-session with memorystore

## Project Structure

```
client/
  src/
    components/
      layout/          # Header, Footer, PublicLayout
      admin/           # AdminLayout
      ui/              # Shadcn components
    pages/
      Home.tsx         # Landing page
      About.tsx        # About/policies
      Journals.tsx     # Journal listing
      JournalDetail.tsx
      Categories.tsx
      CategoryDetail.tsx
      Article.tsx      # Article detail page
      Contact.tsx      # Contact form
      SubmitManuscript.tsx
      admin/           # Admin dashboard pages
    lib/
      queryClient.ts   # TanStack Query setup
shared/
  schema.ts            # Drizzle schemas + Zod validation
server/
  db.ts                # Database connection (PostgreSQL via Drizzle)
  routes.ts            # API endpoints
  storage.ts           # DatabaseStorage class with CRUD operations
  email.ts             # Brevo email notifications
```

## API Endpoints

### Public
- `GET /api/stats` - Platform statistics
- `GET /api/articles` - All published articles
- `GET /api/articles/recent` - Recent articles
- `GET /api/articles/:id` - Single article
- `GET /api/journals` - All journals
- `GET /api/journals/:slug` - Journal by slug
- `GET /api/journals/:slug/articles` - Articles in journal
- `GET /api/categories` - All categories
- `GET /api/categories/:slug` - Category by slug
- `POST /api/contact` - Contact form submission
- `POST /api/submit-manuscript` - Manuscript submission

### Admin (requires auth)
- `POST /api/admin/login` - Admin login
- `POST /api/admin/logout` - Admin logout
- `GET /api/admin/stats` - Admin dashboard stats
- CRUD for `/api/admin/articles`, `/api/admin/journals`, `/api/admin/categories`
- `GET /api/admin/submissions` - All manuscript submissions
- `PATCH /api/admin/submissions/:id/status` - Update submission status
- `DELETE /api/admin/submissions/:id` - Delete submission

## Design System

The platform uses a professional academic theme:
- Primary: Blue (#3b82f6)
- Clean, readable typography with Source Serif for headings
- Card-based layouts with subtle shadows
- Responsive design for all screen sizes

## User Preferences

- No emojis in UI
- Professional academic styling
- Clean, minimal design following academic publisher conventions

## Responsive Design

The platform is fully responsive and mobile-first optimized:
- **Mobile (< 640px)**: Single column layouts, touch-optimized buttons, full-width chatbot
- **Tablet (640px - 1024px)**: 2-column grids, collapsible navigation
- **Desktop (> 1024px)**: Full multi-column layouts, sidebar navigation for admin

## Scalability Notes

Current architecture supports:
- PostgreSQL database (Replit's built-in Neon-backed) for persistent storage
- TanStack Query with 30-second cache for optimized data fetching
- Lazy loading patterns ready for code splitting
- SEO optimized with meta tags and semantic HTML

For production deployment with 100k+ articles and 1M+ visitors:
- Enable server-side pagination for article lists
- Add CDN for static assets
- Consider Redis for session storage

## Backup System

Automated monthly backups to Google Drive via GitHub Actions:
- **Schedule**: 1st of every month at 2:00 AM UTC
- **Location**: Google Drive folder (configured via service account)
- **Retention**: Last 6 months of backups kept automatically
- **Setup Guide**: See `docs/BACKUP_SETUP.md` for configuration instructions
- **Manual Trigger**: Can be run anytime from GitHub Actions tab
