// Mock API Layer for Client-Side Prototype
// This module intercepts all API calls and returns mock data
// Mutations work by modifying in-memory state for realistic demo behavior

import {
  mockCategories,
  mockJournals,
  mockArticles,
  mockSubmissions,
  mockAdmin,
  getPublicStats,
  getAdminStats,
} from "./mockData";
import type { Category, Journal, Article, StoredManuscriptSubmission, InsertCategory, InsertJournal, InsertArticle, ManuscriptSubmission } from "@shared/schema";

// In-memory state (mutable copies for demo)
let categories: Category[] = [...mockCategories];
let journals: Journal[] = [...mockJournals];
let articles: Article[] = [...mockArticles];
let submissions: StoredManuscriptSubmission[] = [...mockSubmissions];

// Track admin session state
let isAdminLoggedIn = false;

// Helper to generate unique IDs
function generateId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// Simulate network delay for realistic demo
function delay(ms: number = 200): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Type for mock API response
interface MockResponse {
  ok: boolean;
  status: number;
  json: () => Promise<any>;
  text: () => Promise<string>;
  statusText: string;
}

function createResponse(data: any, status: number = 200): MockResponse {
  return {
    ok: status >= 200 && status < 300,
    status,
    statusText: status === 200 ? "OK" : status === 201 ? "Created" : status === 401 ? "Unauthorized" : status === 404 ? "Not Found" : "Error",
    json: async () => data,
    text: async () => JSON.stringify(data),
  };
}

function createErrorResponse(message: string, status: number = 400): MockResponse {
  return createResponse({ error: message }, status);
}

// Helper to match routes
function matchRoute(url: string): { handler: (params: any, method: string, body?: any) => MockResponse; params: any } | null {
  // Remove leading slash and /api prefix
  const path = url.replace(/^\/api\//, "");
  
  // Define route patterns
  const routes = [
    // Public routes
    { pattern: /^stats$/, handler: handleStats },
    { pattern: /^articles$/, handler: handleArticles },
    { pattern: /^articles\/recent$/, handler: handleRecentArticles },
    { pattern: /^articles\/([^/]+)$/, handler: handleArticleById },
    { pattern: /^journals$/, handler: handleJournals },
    { pattern: /^journals\/featured$/, handler: handleFeaturedJournals },
    { pattern: /^journals\/by-id\/([^/]+)$/, handler: handleJournalById },
    { pattern: /^journals\/([^/]+)\/articles$/, handler: handleJournalArticles },
    { pattern: /^journals\/([^/]+)$/, handler: handleJournalBySlug },
    { pattern: /^categories$/, handler: handleCategories },
    { pattern: /^categories\/by-id\/([^/]+)$/, handler: handleCategoryById },
    { pattern: /^categories\/([^/]+)\/journals$/, handler: handleCategoryJournals },
    { pattern: /^categories\/([^/]+)\/articles$/, handler: handleCategoryArticles },
    { pattern: /^categories\/([^/]+)$/, handler: handleCategoryBySlug },
    { pattern: /^contact$/, handler: handleContact },
    { pattern: /^submit-manuscript$/, handler: handleSubmitManuscript },
    // Admin routes
    { pattern: /^admin\/login$/, handler: handleAdminLogin },
    { pattern: /^admin\/logout$/, handler: handleAdminLogout },
    { pattern: /^admin\/stats$/, handler: handleAdminStats },
    { pattern: /^admin\/articles$/, handler: handleAdminArticles },
    { pattern: /^admin\/articles\/recent$/, handler: handleAdminRecentArticles },
    { pattern: /^admin\/articles\/([^/]+)$/, handler: handleAdminArticleById },
    { pattern: /^admin\/journals$/, handler: handleAdminJournals },
    { pattern: /^admin\/journals\/([^/]+)$/, handler: handleAdminJournalById },
    { pattern: /^admin\/categories\/([^/]+)$/, handler: handleAdminCategoryById },
    { pattern: /^admin\/categories$/, handler: handleAdminCategories },
    { pattern: /^admin\/submissions$/, handler: handleAdminSubmissions },
    { pattern: /^admin\/submissions\/([^/]+)\/status$/, handler: handleAdminSubmissionStatus },
    { pattern: /^admin\/submissions\/([^/]+)$/, handler: handleAdminSubmissionById },
  ];

  for (const route of routes) {
    const match = path.match(route.pattern);
    if (match) {
      return {
        handler: route.handler,
        params: match.slice(1),
      };
    }
  }
  return null;
}

// Route handler implementations

function handleStats(): MockResponse {
  return createResponse(getPublicStats());
}

function handleArticles(): MockResponse {
  const publishedArticles = articles.filter(a => a.status === "published");
  return createResponse(publishedArticles);
}

function handleRecentArticles(): MockResponse {
  const publishedArticles = articles
    .filter(a => a.status === "published")
    .sort((a, b) => {
      const dateA = a.publishedAt ? new Date(a.publishedAt).getTime() : 0;
      const dateB = b.publishedAt ? new Date(b.publishedAt).getTime() : 0;
      return dateB - dateA;
    })
    .slice(0, 10);
  return createResponse(publishedArticles);
}

function handleArticleById(params: string[]): MockResponse {
  const id = params[0];
  const article = articles.find(a => a.id === id && a.status === "published");
  if (!article) {
    return createErrorResponse("Article not found", 404);
  }
  return createResponse(article);
}

function handleJournals(): MockResponse {
  return createResponse(journals);
}

function handleFeaturedJournals(): MockResponse {
  return createResponse(journals.slice(0, 6));
}

function handleJournalBySlug(params: string[]): MockResponse {
  const slug = params[0];
  const journal = journals.find(j => j.slug === slug);
  if (!journal) {
    return createErrorResponse("Journal not found", 404);
  }
  return createResponse(journal);
}

function handleJournalById(params: string[]): MockResponse {
  const id = params[0];
  const journal = journals.find(j => j.id === id);
  if (!journal) {
    return createErrorResponse("Journal not found", 404);
  }
  return createResponse(journal);
}

function handleJournalArticles(params: string[]): MockResponse {
  const slug = params[0];
  const journal = journals.find(j => j.slug === slug);
  if (!journal) {
    return createErrorResponse("Journal not found", 404);
  }
  const journalArticles = articles.filter(a => a.journalId === journal.id && a.status === "published");
  return createResponse(journalArticles);
}

function handleCategories(): MockResponse {
  return createResponse(categories);
}

function handleCategoryBySlug(params: string[]): MockResponse {
  const slug = params[0];
  const category = categories.find(c => c.slug === slug);
  if (!category) {
    return createErrorResponse("Category not found", 404);
  }
  return createResponse(category);
}

function handleCategoryById(params: string[]): MockResponse {
  const id = params[0];
  const category = categories.find(c => c.id === id);
  if (!category) {
    return createErrorResponse("Category not found", 404);
  }
  return createResponse(category);
}

function handleCategoryJournals(params: string[]): MockResponse {
  const slug = params[0];
  const category = categories.find(c => c.slug === slug);
  if (!category) {
    return createErrorResponse("Category not found", 404);
  }
  const categoryJournals = journals.filter(j => j.categoryId === category.id);
  return createResponse(categoryJournals);
}

function handleCategoryArticles(params: string[]): MockResponse {
  const slug = params[0];
  const category = categories.find(c => c.slug === slug);
  if (!category) {
    return createErrorResponse("Category not found", 404);
  }
  const categoryArticles = articles.filter(a => a.categoryId === category.id && a.status === "published");
  return createResponse(categoryArticles);
}

function handleContact(_params: string[], method: string, body?: any): MockResponse {
  if (method !== "POST") {
    return createErrorResponse("Method not allowed", 405);
  }
  console.log("[Mock API] Contact form submission:", body);
  return createResponse({ success: true, message: "Message received" });
}

function handleSubmitManuscript(_params: string[], method: string, body?: ManuscriptSubmission): MockResponse {
  if (method !== "POST") {
    return createErrorResponse("Method not allowed", 405);
  }
  if (!body) {
    return createErrorResponse("Request body required", 400);
  }
  
  const newSubmission: StoredManuscriptSubmission = {
    id: generateId("sub"),
    salutation: body.salutation || "",
    authorName: body.authorName,
    email: body.email,
    phone: body.phone || "",
    country: body.country || "",
    postalAddress: body.postalAddress || null,
    articleType: body.articleType || "Research Article",
    journalId: body.journalId,
    title: body.title,
    abstract: body.abstract,
    pdfUrl: body.pdfUrl || null,
    googleDriveLink: body.googleDriveLink || null,
    status: "pending",
    submittedAt: new Date(),
  };
  
  submissions.push(newSubmission);
  console.log("[Mock API] Manuscript submitted:", newSubmission.title);
  
  return createResponse({ success: true, message: "Manuscript submitted successfully", emailSent: true });
}

// Admin route handlers

function handleAdminLogin(_params: string[], method: string, body?: { email: string; password: string }): MockResponse {
  if (method !== "POST") {
    return createErrorResponse("Method not allowed", 405);
  }
  if (!body?.email || !body?.password) {
    return createErrorResponse("Email and password required", 400);
  }
  
  if (body.email === mockAdmin.email && body.password === mockAdmin.password) {
    isAdminLoggedIn = true;
    return createResponse({ success: true, admin: { id: mockAdmin.id, email: mockAdmin.email } });
  }
  
  return createErrorResponse("Invalid credentials", 401);
}

function handleAdminLogout(_params: string[], method: string): MockResponse {
  if (method !== "POST") {
    return createErrorResponse("Method not allowed", 405);
  }
  isAdminLoggedIn = false;
  return createResponse({ success: true });
}

function requireAdmin(): MockResponse | null {
  // For prototype, we allow admin access without strict auth checking
  // In production, this would verify session
  return null;
}

function handleAdminStats(): MockResponse {
  const authError = requireAdmin();
  if (authError) return authError;
  return createResponse(getAdminStats());
}

function handleAdminArticles(_params: string[], method: string, body?: InsertArticle): MockResponse {
  const authError = requireAdmin();
  if (authError) return authError;
  
  if (method === "GET") {
    return createResponse(articles);
  }
  
  if (method === "POST") {
    if (!body) {
      return createErrorResponse("Request body required", 400);
    }
    const newArticle: Article = {
      id: generateId("article"),
      title: body.title,
      authors: body.authors,
      abstract: body.abstract,
      keywords: body.keywords ?? null,
      journalId: body.journalId,
      categoryId: body.categoryId ?? null,
      pdfUrl: body.pdfUrl ?? null,
      publishedAt: body.status === "published" ? new Date() : null,
      status: body.status ?? "draft",
      doi: body.doi ?? null,
      volume: body.volume ?? null,
      issue: body.issue ?? null,
      pages: body.pages ?? null,
    };
    articles.push(newArticle);
    return createResponse(newArticle, 201);
  }
  
  return createErrorResponse("Method not allowed", 405);
}

function handleAdminRecentArticles(): MockResponse {
  const authError = requireAdmin();
  if (authError) return authError;
  
  const sorted = [...articles].sort((a, b) => {
    const dateA = a.publishedAt ? new Date(a.publishedAt).getTime() : 0;
    const dateB = b.publishedAt ? new Date(b.publishedAt).getTime() : 0;
    return dateB - dateA;
  });
  return createResponse(sorted.slice(0, 10));
}

function handleAdminArticleById(params: string[], method: string, body?: Partial<InsertArticle>): MockResponse {
  const authError = requireAdmin();
  if (authError) return authError;
  
  const id = params[0];
  const articleIndex = articles.findIndex(a => a.id === id);
  
  if (articleIndex === -1) {
    return createErrorResponse("Article not found", 404);
  }
  
  if (method === "GET") {
    return createResponse(articles[articleIndex]);
  }
  
  if (method === "PATCH") {
    if (!body) {
      return createErrorResponse("Request body required", 400);
    }
    articles[articleIndex] = {
      ...articles[articleIndex],
      ...body,
      publishedAt: body.status === "published" && !articles[articleIndex].publishedAt 
        ? new Date() 
        : articles[articleIndex].publishedAt,
    };
    return createResponse(articles[articleIndex]);
  }
  
  if (method === "DELETE") {
    articles.splice(articleIndex, 1);
    return createResponse({ success: true });
  }
  
  return createErrorResponse("Method not allowed", 405);
}

function handleAdminJournals(_params: string[], method: string, body?: InsertJournal): MockResponse {
  const authError = requireAdmin();
  if (authError) return authError;
  
  if (method === "GET") {
    return createResponse(journals);
  }
  
  if (method === "POST") {
    if (!body) {
      return createErrorResponse("Request body required", 400);
    }
    const newJournal: Journal = {
      id: generateId("journal"),
      name: body.name,
      slug: body.slug,
      description: body.description ?? null,
      coverImage: body.coverImage ?? null,
      categoryId: body.categoryId ?? null,
    };
    journals.push(newJournal);
    return createResponse(newJournal, 201);
  }
  
  return createErrorResponse("Method not allowed", 405);
}

function handleAdminJournalById(params: string[], method: string, body?: Partial<InsertJournal>): MockResponse {
  const authError = requireAdmin();
  if (authError) return authError;
  
  const id = params[0];
  const journalIndex = journals.findIndex(j => j.id === id);
  
  if (journalIndex === -1) {
    return createErrorResponse("Journal not found", 404);
  }
  
  if (method === "GET") {
    return createResponse(journals[journalIndex]);
  }
  
  if (method === "PATCH") {
    if (!body) {
      return createErrorResponse("Request body required", 400);
    }
    journals[journalIndex] = { ...journals[journalIndex], ...body };
    return createResponse(journals[journalIndex]);
  }
  
  if (method === "DELETE") {
    journals.splice(journalIndex, 1);
    return createResponse({ success: true });
  }
  
  return createErrorResponse("Method not allowed", 405);
}

function handleAdminCategories(_params: string[], method: string, body?: InsertCategory): MockResponse {
  const authError = requireAdmin();
  if (authError) return authError;
  
  if (method === "GET") {
    return createResponse(categories);
  }
  
  if (method === "POST") {
    if (!body) {
      return createErrorResponse("Request body required", 400);
    }
    const newCategory: Category = {
      ...body,
      id: generateId("cat"),
      description: body.description || null,
    };
    categories.push(newCategory);
    return createResponse(newCategory, 201);
  }
  
  return createErrorResponse("Method not allowed", 405);
}

function handleAdminCategoryById(params: string[], method: string, body?: Partial<InsertCategory>): MockResponse {
  const authError = requireAdmin();
  if (authError) return authError;
  
  const id = params[0];
  const categoryIndex = categories.findIndex(c => c.id === id);
  
  if (categoryIndex === -1) {
    return createErrorResponse("Category not found", 404);
  }
  
  if (method === "GET") {
    return createResponse(categories[categoryIndex]);
  }
  
  if (method === "PATCH") {
    if (!body) {
      return createErrorResponse("Request body required", 400);
    }
    categories[categoryIndex] = { ...categories[categoryIndex], ...body };
    return createResponse(categories[categoryIndex]);
  }
  
  if (method === "DELETE") {
    categories.splice(categoryIndex, 1);
    return createResponse({ success: true });
  }
  
  return createErrorResponse("Method not allowed", 405);
}

function handleAdminSubmissions(_params: string[], method: string): MockResponse {
  const authError = requireAdmin();
  if (authError) return authError;
  
  if (method === "GET") {
    return createResponse(submissions);
  }
  
  return createErrorResponse("Method not allowed", 405);
}

function handleAdminSubmissionById(params: string[], method: string): MockResponse {
  const authError = requireAdmin();
  if (authError) return authError;
  
  const id = params[0];
  const submissionIndex = submissions.findIndex(s => s.id === id);
  
  if (submissionIndex === -1) {
    return createErrorResponse("Submission not found", 404);
  }
  
  if (method === "GET") {
    return createResponse(submissions[submissionIndex]);
  }
  
  if (method === "DELETE") {
    submissions.splice(submissionIndex, 1);
    return createResponse({ success: true });
  }
  
  return createErrorResponse("Method not allowed", 405);
}

function handleAdminSubmissionStatus(params: string[], method: string, body?: { status: string }): MockResponse {
  const authError = requireAdmin();
  if (authError) return authError;
  
  if (method !== "PATCH") {
    return createErrorResponse("Method not allowed", 405);
  }
  
  const id = params[0];
  const submissionIndex = submissions.findIndex(s => s.id === id);
  
  if (submissionIndex === -1) {
    return createErrorResponse("Submission not found", 404);
  }
  
  const validStatuses = ["pending", "under_review", "accepted", "rejected"];
  if (!body?.status || !validStatuses.includes(body.status)) {
    return createErrorResponse("Invalid status", 400);
  }
  
  submissions[submissionIndex] = { ...submissions[submissionIndex], status: body.status };
  return createResponse(submissions[submissionIndex]);
}

// Main mock fetch function
export async function mockFetch(url: string, options: RequestInit = {}): Promise<MockResponse> {
  await delay(100 + Math.random() * 200); // Simulate network latency
  
  const method = options.method || "GET";
  const body = options.body ? JSON.parse(options.body as string) : undefined;
  
  const routeMatch = matchRoute(url);
  
  if (!routeMatch) {
    console.warn(`[Mock API] No handler for: ${method} ${url}`);
    return createErrorResponse("Not found", 404);
  }
  
  console.log(`[Mock API] ${method} ${url}`);
  return routeMatch.handler(routeMatch.params, method, body);
}

// Export for resetting data (useful for testing)
export function resetMockData(): void {
  categories = [...mockCategories];
  journals = [...mockJournals];
  articles = [...mockArticles];
  submissions = [...mockSubmissions];
  isAdminLoggedIn = false;
}
