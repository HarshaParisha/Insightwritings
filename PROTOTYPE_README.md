# Publishing Workflow Tool - Client Prototype

This is a **client-side prototype** of the InsightWritings academic publishing platform. It runs entirely in the browser using mock data - no backend server or database required.

## Quick Start

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Run the prototype:**

   ```bash
   npm run prototype
   ```

3. **Open in browser:**
   - Navigate to `http://localhost:5173`

## Available Scripts

| Script                      | Description                                           |
| --------------------------- | ----------------------------------------------------- |
| `npm run prototype`         | Start development server (client-only with mock data) |
| `npm run prototype:build`   | Build static files for deployment                     |
| `npm run prototype:preview` | Preview the production build locally                  |

## Features Demonstrated

### Public Pages

- **Home** - Landing page with featured journals, recent articles, and stats
- **Journals** - Browse all academic journals with search/filter
- **Journal Detail** - View journal information and its articles
- **Categories** - Browse research categories
- **Category Detail** - View category journals and articles
- **Articles** - View individual article details with citation info
- **Submit Manuscript** - Complete manuscript submission form
- **Contact** - Contact form with validation
- **Indexing** - Information about indexing services
- **About** - About page content

### Admin Panel (Demo)

Navigate to `/admin` to access the admin dashboard.

**Demo Credentials:**

- Email: `admin@insightwritings.org`
- Password: `admin123`

**Admin Features:**

- Dashboard with statistics
- Manage Articles (Create, Edit, Delete, Publish)
- Manage Journals (Create, Edit, Delete)
- Manage Categories (Create, Edit, Delete)
- View and manage manuscript submissions
- Change submission status (pending, under review, accepted, rejected)

### Interactive Features

- AI Chatbot assistant (bottom right) - answers common questions
- Full form validation
- Toast notifications
- Responsive design for all screen sizes
- Dark/Light mode support

## Mock Data

The prototype includes realistic sample data:

- **8 Categories** - Medicine, Engineering, Computer Science, Law, Education, Business, Environmental Sciences, Social Sciences
- **10 Journals** - Distributed across categories
- **17 Articles** - Mix of published and draft articles
- **4 Manuscript Submissions** - In various review stages

All data operations (create, update, delete) work within the session but reset when the page is refreshed.

## Technical Notes

### How Mock API Works

The prototype intercepts all API calls and routes them to a mock API layer:

1. **`client/src/lib/mockData.ts`** - Contains all dummy data
2. **`client/src/lib/mockApi.ts`** - Simulates API responses with realistic delays
3. **`client/src/lib/queryClient.ts`** - Modified to use mockFetch instead of real fetch

### Switching to Real API

To connect to a real backend, modify `queryClient.ts`:

1. Remove the mockFetch import
2. Replace `mockFetch` calls with standard `fetch`
3. Configure the backend server URL as needed

### Project Structure

```
client/
├── src/
│   ├── components/    # Reusable UI components
│   ├── hooks/         # Custom React hooks
│   ├── lib/           # Utilities and mock API
│   ├── pages/         # Route pages
│   │   ├── admin/     # Admin panel pages
│   │   └── ...        # Public pages
│   ├── App.tsx        # Main app with routing
│   └── main.tsx       # Entry point
└── public/            # Static assets
```

## Building for Deployment

To create a static build that can be hosted anywhere:

```bash
npm run prototype:build
```

The built files will be in `dist/public/`. These can be deployed to:

- GitHub Pages
- Netlify
- Vercel
- Any static file hosting

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License
