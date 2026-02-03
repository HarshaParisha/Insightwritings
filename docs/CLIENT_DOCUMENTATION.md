# InsightWritings Platform
## Complete Client Documentation

---

**Document Version:** 1.0  
**Last Updated:** February 2026  
**Platform URL:** insightwritings.com

---

## Table of Contents

1. [Executive Summary](#executive-summary)
2. [Platform Overview](#platform-overview)
3. [Public Website Features](#public-website-features)
4. [Admin Dashboard](#admin-dashboard)
5. [Chatbot Assistant](#chatbot-assistant)
6. [Manuscript Submission System](#manuscript-submission-system)
7. [Email Notification System](#email-notification-system)
8. [Citation System](#citation-system)
9. [Technical Specifications](#technical-specifications)
10. [Automated Backup System](#automated-backup-system)
11. [Branding & Contact Information](#branding--contact-information)
12. [Security Features](#security-features)
13. [Scalability & Performance](#scalability--performance)
14. [Support & Maintenance](#support--maintenance)

---

## Executive Summary

InsightWritings is a professional, open-access academic research publishing platform designed to rival established publishers like Springer and MDPI. The platform enables researchers worldwide to submit manuscripts for editorial review, with approved papers published under organized journals and categories.

### Key Highlights

| Feature | Description |
|---------|-------------|
| **Platform Type** | Open-access research publishing |
| **Target Audience** | Researchers, academics, institutions |
| **Review Process** | Manual editorial review (no AI automation) |
| **Accessibility** | Free to read, no subscription required |
| **Mobile Support** | Fully responsive, mobile-first design |
| **Scalability** | Built to handle 100,000+ articles and 1M+ monthly visitors |

---

## Platform Overview

### What InsightWritings Offers

InsightWritings serves as a bridge between researchers and the global academic community by providing:

1. **For Researchers:**
   - Free manuscript submission without registration
   - Professional publication under established journals
   - DOI assignment for published articles
   - Proper academic citation formats (APA 7th Edition)

2. **For Readers:**
   - Free, open access to all published research
   - Browse by journals or categories
   - Search and discover research across disciplines
   - Download articles in PDF format

3. **For Administrators:**
   - Complete manuscript management system
   - Editorial workflow with status tracking
   - Full control over journals, categories, and articles
   - Real-time statistics and insights

---

## Public Website Features

### 3.1 Homepage

The homepage serves as the primary entry point for visitors and includes:

| Section | Description |
|---------|-------------|
| **Hero Section** | Professional banner with platform introduction and call-to-action buttons |
| **Platform Statistics** | Live counters showing total articles, journals, categories, and submissions |
| **Recent Articles** | Latest published research with quick access links |
| **Featured Journals** | Showcase of active journals accepting submissions |
| **Quick Navigation** | Easy access to submit manuscripts, browse journals, or learn more |

### 3.2 About Page

Comprehensive information about the platform:

- **Mission Statement** - Platform's purpose and goals
- **Editorial Policies** - Review process and standards
- **Publication Ethics** - Guidelines for authors and reviewers
- **Open Access Policy** - Commitment to free access
- **Contact Information** - How to reach the editorial team

### 3.3 Journals Page

Complete listing of all active journals:

| Feature | Description |
|---------|-------------|
| **Journal Cards** | Visual display with journal cover, name, and description |
| **Article Count** | Number of published articles per journal |
| **Category Tags** | Associated research categories |
| **ISSN Display** | International Standard Serial Number (if assigned) |
| **Direct Links** | Click to view journal details and articles |

### 3.4 Journal Detail Page

Individual journal pages include:

- Journal name, description, and cover image
- Complete list of published articles in the journal
- Associated categories
- ISSN and other identifiers

### 3.5 Categories Page

Browse research by subject area:

| Feature | Description |
|---------|-------------|
| **Category Grid** | Visual layout of all research categories |
| **Article Count** | Number of articles per category |
| **Description** | Brief overview of category scope |
| **Browse Links** | Direct access to category articles |

### 3.6 Category Detail Page

Individual category pages showing:

- Category name and description
- All articles published under the category

### 3.7 Article Page

Comprehensive article display with:

| Section | Description |
|---------|-------------|
| **Title & Authors** | Article title with full author list |
| **Abstract** | Complete article abstract |
| **Keywords** | Searchable keyword tags |
| **Publication Info** | Journal name, publication date, volume/issue |
| **DOI** | Digital Object Identifier with clickable link |
| **Citation Box** | APA 7th Edition formatted citation with copy button |
| **PDF Download** | Direct link to download full article (if available) |

### 3.8 Contact Page

Professional contact form including:

- Name and email fields
- Subject line
- Message body
- Form validation
- Submission confirmation
- Direct email display for alternative contact

### 3.9 Submit Manuscript Page

Comprehensive submission form for researchers (detailed in Section 6).

### 3.10 Indexing Page

Information about where the platform is indexed and discoverable.

---

## Admin Dashboard

### 4.1 Access & Authentication

| Detail | Information |
|--------|-------------|
| **Access URL** | /admin |
| **Authentication** | Email and password login |
| **Session Management** | Secure session-based authentication |
| **Credentials** | Provided separately (see Appendix A) |

### 4.2 Dashboard Overview

The main dashboard provides at-a-glance statistics:

| Metric | Description |
|--------|-------------|
| **Total Articles** | Count of all published articles |
| **Total Journals** | Number of active journals |
| **Total Categories** | Number of research categories |
| **Pending Submissions** | Manuscripts awaiting review |

### 4.3 Article Management

Complete CRUD (Create, Read, Update, Delete) operations for articles:

#### Create/Edit Article Form Fields:

| Field | Type | Description |
|-------|------|-------------|
| **Title** | Text | Article title |
| **Authors** | Text | Author names with affiliations |
| **Abstract** | Long Text | Complete article abstract |
| **Content** | Rich Text | Full article body |
| **Journal** | Dropdown | Assign to specific journal |
| **Category** | Dropdown | Assign to research category |
| **Keywords** | Text | Comma-separated keywords |
| **Status** | Dropdown | Draft or Published |
| **PDF URL** | Text | Link to PDF file |
| **DOI** | Text | Digital Object Identifier |
| **Volume** | Text | Journal volume number |
| **Issue** | Text | Journal issue number |
| **Pages** | Text | Page range (e.g., 1-25) |
| **Published Date** | Date | Publication date |

#### Article List Features:

- View all articles with title, date, and status
- Edit and delete actions for each article
- Create new articles with full form

### 4.4 Journal Management

Full control over journals:

| Field | Description |
|-------|-------------|
| **Name** | Journal title |
| **Slug** | URL-friendly identifier |
| **Description** | Journal scope and focus |
| **Cover Image** | Journal cover URL |
| **ISSN** | International identifier |
| **Categories** | Associated research categories |
| **Status** | Active or inactive |

### 4.5 Category Management

Organize research by subject:

| Field | Description |
|-------|-------------|
| **Name** | Category title |
| **Slug** | URL-friendly identifier |
| **Description** | Category scope |

### 4.6 Manuscript Submissions Management

Complete submission tracking system:

| Feature | Description |
|---------|-------------|
| **Submission List** | All received manuscripts |
| **Author Details** | Name, email, phone, affiliation, country |
| **Manuscript Info** | Title, abstract, article type |
| **File Links** | Manuscript and supplementary files |
| **Status Tracking** | Pending, Under Review, Accepted, Rejected |
| **Status Updates** | Change submission status with one click |
| **Delete Option** | Remove submissions |

#### Submission Status Workflow:

```
Pending → Under Review → Accepted/Rejected
```

### 4.7 Admin Navigation

Sidebar navigation includes:

- Dashboard (overview)
- Articles (manage publications)
- Journals (manage journals)
- Categories (manage categories)
- Submissions (manuscript queue)
- Logout

---

## Chatbot Assistant

### 5.1 Overview

A floating help assistant available on all public pages, positioned in the bottom-right corner of the screen.

### 5.2 Features

| Feature | Description |
|---------|-------------|
| **Floating Button** | Accessible chat icon always visible |
| **Chat Window** | Expandable conversation interface |
| **Pre-defined Q&A** | Instant answers to common questions |
| **Platform Guidance** | Help navigating the website |
| **Submission Help** | Answers about the submission process |

### 5.3 Pre-defined Questions & Answers

The chatbot can answer questions about:

1. **About the Platform**
   - What is InsightWritings?
   - Is it free to publish?
   - Who can submit?

2. **Submission Process**
   - How do I submit a manuscript?
   - What file formats are accepted?
   - How long does review take?

3. **Publication Information**
   - How are articles organized?
   - What is a DOI?
   - Can I download articles?

4. **Editorial Process**
   - What is the review process?
   - Who reviews manuscripts?
   - What are acceptance criteria?

5. **Technical Support**
   - Contact information
   - How to report issues
   - Account-related queries

### 5.4 User Experience

- Opens with a welcome message
- Displays clickable question buttons
- Shows typing indicator for responses
- Scrollable chat history
- Minimizable and closable
- Responsive on mobile devices

---

## Manuscript Submission System

### 6.1 Submission Form Fields

The submission form collects comprehensive author and manuscript information:

#### Author Information:

| Field | Required | Description |
|-------|----------|-------------|
| **Salutation/Title** | Yes | Prof., Dr., Mr., Mrs., Ms., etc. |
| **Full Name** | Yes | Author's complete name |
| **Email** | Yes | Contact email address |
| **Phone** | Yes | Contact phone number |
| **Affiliation** | Yes | University/Institution name |
| **Country** | Yes | Country of residence |
| **Postal Address** | Optional | Mailing address |

#### Manuscript Information:

| Field | Required | Description |
|-------|----------|-------------|
| **Article Type** | Yes | Research Article, Review, Case Study, etc. |
| **Manuscript Title** | Yes | Complete title of the paper |
| **Abstract** | Yes | 150-300 word summary |
| **Target Journal** | Yes | Preferred journal for publication |
| **Manuscript File** | Yes | URL to manuscript document |
| **Supplementary Files** | Optional | Additional supporting materials |

### 6.2 Article Types Supported

- Research Article
- Review Article
- Case Study
- Short Communication
- Technical Note
- Commentary
- Letter to Editor

### 6.3 Submission Workflow

```
1. Author fills submission form
2. Form validates all required fields
3. Submission saved to database
4. Email notification sent to editor
5. Author sees confirmation message
6. Submission appears in admin panel with "Pending" status
```

### 6.4 Post-Submission

- Author receives on-screen confirmation
- Editor receives email with all submission details
- Submission tracked in admin dashboard
- Status can be updated as review progresses

---

## Email Notification System

### 7.1 Overview

Automated email notifications keep editors informed of new submissions.

### 7.2 Email Service

| Detail | Information |
|--------|-------------|
| **Provider** | Brevo (formerly Sendinblue) |
| **Type** | Transactional emails |
| **Sender** | Configurable sender address |
| **Recipient** | Editor's email address |

### 7.3 Submission Notification Email

When a manuscript is submitted, the editor receives an email containing:

#### Manuscript Information Section:
- Article Title
- Article Type
- Target Journal
- Manuscript File URL
- Supplementary Files URL (if provided)

#### Author Information Section:
- Salutation and Full Name
- Email Address
- Phone Number
- Affiliation/Institution
- Country
- Postal Address (if provided)

#### Abstract Section:
- Complete manuscript abstract

### 7.4 Email Format

- Professional HTML formatting
- Clear section headers
- All links clickable
- Mobile-friendly layout

---

## Citation System

### 8.1 Citation Format

All articles display citations in **APA 7th Edition** format, the internationally recognized standard used by:
- American Psychological Association
- Most academic journals worldwide
- Universities and research institutions

### 8.2 Citation Structure

```
Author(s). (Year). Article title. Journal Name, Volume(Issue), Pages. https://doi.org/xxxxx
```

### 8.3 Citation Features

| Feature | Description |
|---------|-------------|
| **Format Label** | "APA 7th Edition Format" displayed above citation |
| **Proper Formatting** | Journal name and volume in italics |
| **Clickable DOI** | DOI displayed as full URL, links to resolver |
| **Copy Button** | One-click copy citation to clipboard |
| **Complete Information** | Includes volume, issue, and page numbers |

### 8.4 Example Citation

```
Smith, J., & Johnson, M. (2024). Machine Learning in Healthcare: 
A Comprehensive Review. Journal of Medical Informatics, 5(2), 45-78. 
https://doi.org/10.1234/jmi.2024.005
```

---

## Technical Specifications

### 9.1 Technology Stack

| Component | Technology |
|-----------|------------|
| **Frontend** | React 18 with TypeScript |
| **UI Framework** | Tailwind CSS + Shadcn/UI |
| **Backend** | Node.js with Express |
| **Database** | PostgreSQL (Neon-backed) |
| **ORM** | Drizzle ORM |
| **State Management** | TanStack Query (React Query) |
| **Routing** | Wouter (client-side) |
| **Build Tool** | Vite |
| **Email Service** | Brevo API |

### 9.2 Database Schema

#### Articles Table:
- id, title, slug, authors, abstract, content
- journalId, categoryId, keywords
- status (draft/published), publishedAt
- pdfUrl, doi, volume, issue, pages

#### Journals Table:
- id, name, slug, description
- coverImage, issn, status

#### Categories Table:
- id, name, slug, description

#### Manuscript Submissions Table:
- id, title, abstract, authors
- authorEmail, phone, affiliation, country
- salutation, postalAddress
- articleType, journalId
- manuscriptUrl, supplementaryFilesUrl
- status, submittedAt

### 9.3 API Endpoints

#### Public Endpoints:
| Endpoint | Method | Description |
|----------|--------|-------------|
| /api/articles | GET | List all published articles |
| /api/articles/recent | GET | Get recent articles |
| /api/articles/:id | GET | Get single article |
| /api/journals | GET | List all journals |
| /api/journals/:slug | GET | Get journal by slug |
| /api/journals/:slug/articles | GET | Get articles in journal |
| /api/categories | GET | List all categories |
| /api/categories/:slug | GET | Get category by slug |
| /api/stats | GET | Get platform statistics |
| /api/contact | POST | Submit contact form |
| /api/submit-manuscript | POST | Submit manuscript |

#### Admin Endpoints (Authenticated):
| Endpoint | Method | Description |
|----------|--------|-------------|
| /api/admin/login | POST | Admin login |
| /api/admin/logout | POST | Admin logout |
| /api/admin/stats | GET | Dashboard statistics |
| /api/admin/articles | GET/POST | List/Create articles |
| /api/admin/articles/:id | GET/PATCH/DELETE | Article CRUD |
| /api/admin/journals | GET/POST | List/Create journals |
| /api/admin/journals/:id | GET/PATCH/DELETE | Journal CRUD |
| /api/admin/categories | GET/POST | List/Create categories |
| /api/admin/categories/:id | GET/PATCH/DELETE | Category CRUD |
| /api/admin/submissions | GET | List submissions |
| /api/admin/submissions/:id/status | PATCH | Update status |
| /api/admin/submissions/:id | DELETE | Delete submission |

---

## Automated Backup System (Optional Add-on)

### 10.1 Overview

An automated monthly backup system can be configured to protect all data stored in the PostgreSQL database. This is an optional service that requires additional setup.

### 10.2 Backup Schedule (When Configured)

| Setting | Value |
|---------|-------|
| **Frequency** | Monthly |
| **Day** | 1st of each month |
| **Time** | 2:00 AM UTC |
| **Method** | GitHub Actions automated workflow |

### 10.3 What Gets Backed Up

- All published articles and their metadata
- All journal configurations
- All category definitions
- All manuscript submissions
- Author information and contact details

### 10.4 Backup Storage Options

| Detail | Information |
|--------|-------------|
| **Storage Location** | Google Drive (or other cloud storage) |
| **Format** | PostgreSQL database dump |
| **Access** | Via configured service account |

### 10.5 Retention Policy

| Policy | Duration |
|--------|----------|
| **Retention Period** | 6 months (configurable) |
| **Auto-Cleanup** | Older backups deleted automatically |
| **Manual Backups** | Can be triggered anytime |

### 10.6 Setup Requirements

To enable automated backups:
1. GitHub repository access
2. Google Drive service account configuration
3. Initial setup and testing
4. See docs/BACKUP_SETUP.md for detailed instructions

### 10.7 Backup Benefits

| Benefit | Description |
|---------|-------------|
| **Data Protection** | Guards against accidental deletion |
| **Disaster Recovery** | Recover from database corruption |
| **Peace of Mind** | Multi-month recovery window |
| **Automation** | No manual intervention needed |

---

## Branding & Contact Information

### 11.1 Platform Branding

| Element | Value |
|---------|-------|
| **Platform Name** | InsightWritings |
| **Domain** | insightwritings.com |
| **Tagline** | Open Access Research Publishing |
| **Primary Color** | Blue (customizable) |

### 11.2 Logo Guidelines

- Logo appears in header navigation
- Can be customized with your brand logo
- Consistent placement across all pages

### 11.3 Contact Information

| Type | Details |
|------|---------|
| **Editor Email** | [Your editor email - configured in system] |
| **Notification Sender** | [Your sender email - configured in system] |
| **Sender Name** | [Your name - configured in system] |

*Note: Contact information is configured during setup and can be changed as needed.*

### 11.4 Social Media

(To be configured as needed)
- Twitter/X
- LinkedIn
- ResearchGate
- ORCID

---

## Security Features

### 12.1 Authentication

| Feature | Implementation |
|---------|---------------|
| **Admin Login** | Email + password |
| **Session Management** | Express sessions |
| **Session Storage** | Memory store |

### 12.2 Data Protection

| Protection | Description |
|------------|-------------|
| **HTTPS** | Traffic encrypted in transit (when deployed) |
| **Database Security** | PostgreSQL with secure connections |
| **Input Validation** | Zod schema validation on form inputs |
| **SQL Injection Prevention** | Parameterized queries via Drizzle ORM |
| **XSS Prevention** | React's built-in escaping |

### 12.3 API Security

- Session-based authentication for admin routes
- Request validation on all endpoints

---

## Scalability & Performance

### 13.1 Design Capacity

The platform architecture supports growth to:

| Metric | Target Capacity |
|--------|-----------------|
| **Articles** | 100,000+ |
| **Monthly Visitors** | 1,000,000+ |

*Note: Actual capacity depends on hosting configuration and may require additional infrastructure for very high traffic.*

### 13.2 Performance Features

| Feature | Description |
|---------|-------------|
| **Data Caching** | TanStack Query for efficient data fetching |
| **Responsive Design** | Optimized for all screen sizes |
| **PostgreSQL** | Enterprise-grade database backend |

### 13.3 Future Scalability Options

For future growth, the platform can be enhanced with:

- Database read replicas for heavy traffic
- CDN for static assets
- Redis for session storage
- Load balancing for horizontal scaling

*Note: These enhancements are available as optional upgrades based on traffic needs.*

---

## Support & Maintenance

### 14.1 Available Support Services

| Service | Description |
|---------|-------------|
| **Bug Fixes** | Resolution of platform issues |
| **Security Updates** | Regular security patches |
| **Backup Monitoring** | Ensuring backups complete (if configured) |

### 14.2 Optional Add-ons

| Service | Description |
|---------|-------------|
| **Feature Development** | New functionality as needed |
| **Design Updates** | UI/UX improvements |
| **Integration Services** | Third-party integrations |
| **Training** | Admin panel training sessions |

### 14.3 Contact for Support

For technical support or feature requests, contact:
- **Email:** (Support email to be configured)
- **Response Time:** Within 24-48 business hours

---

## Appendix

### A. Admin Login Credentials

| Field | Value |
|-------|-------|
| **URL** | /admin |
| **Email** | [Provided separately for security] |
| **Password** | [Provided separately for security] |

*Note: Admin credentials will be provided separately in a secure manner. These should be changed after initial setup.*

### B. File Formats Accepted

For manuscript submissions:
- PDF (.pdf) - Preferred
- Microsoft Word (.doc, .docx)
- LaTeX (.tex)
- OpenDocument (.odt)

### C. Browser Compatibility

The platform is tested and compatible with:
- Google Chrome (latest)
- Mozilla Firefox (latest)
- Safari (latest)
- Microsoft Edge (latest)
- Mobile browsers (iOS Safari, Chrome for Android)

### D. Mobile Responsiveness

The platform is fully responsive:

| Screen Size | Layout |
|-------------|--------|
| **Mobile (<640px)** | Single column, touch-optimized |
| **Tablet (640-1024px)** | 2-column grids, collapsible nav |
| **Desktop (>1024px)** | Full multi-column layout |

---

## Document History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | February 2026 | Initial documentation |

---

*This document is confidential and intended for client use only.*

**Prepared by:** Development Team  
**For:** InsightWritings Platform

---
