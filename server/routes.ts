import type { Express } from "express";
import { createServer, type Server } from "http";
import session from "express-session";
import MemoryStore from "memorystore";
import { storage } from "./storage";
import { contactFormSchema, manuscriptSubmissionSchema, adminLoginSchema, insertArticleSchema, insertJournalSchema, insertCategorySchema } from "@shared/schema";
import { z } from "zod";
import { sendManuscriptNotification } from "./email";

const MemoryStoreSession = MemoryStore(session);

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.use(
    session({
      secret: process.env.SESSION_SECRET || "openaccess-secret-key",
      resave: false,
      saveUninitialized: false,
      cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 },
      store: new MemoryStoreSession({
        checkPeriod: 86400000,
      }),
    })
  );

  app.get("/api/stats", async (req, res) => {
    const stats = await storage.getStats();
    res.json(stats);
  });

  app.get("/api/articles", async (req, res) => {
    const articles = await storage.getPublishedArticles();
    res.json(articles);
  });

  app.get("/api/articles/recent", async (req, res) => {
    const articles = await storage.getRecentArticles(10);
    res.json(articles);
  });

  app.get("/api/articles/:id", async (req, res) => {
    const article = await storage.getArticle(req.params.id);
    if (!article || article.status !== "published") {
      return res.status(404).json({ error: "Article not found" });
    }
    res.json(article);
  });

  app.get("/api/journals", async (req, res) => {
    const journals = await storage.getJournals();
    res.json(journals);
  });

  app.get("/api/journals/featured", async (req, res) => {
    const journals = await storage.getFeaturedJournals(6);
    res.json(journals);
  });

  app.get("/api/journals/:slug", async (req, res) => {
    const journal = await storage.getJournalBySlug(req.params.slug);
    if (!journal) {
      return res.status(404).json({ error: "Journal not found" });
    }
    res.json(journal);
  });

  app.get("/api/journals/:slug/articles", async (req, res) => {
    const journal = await storage.getJournalBySlug(req.params.slug);
    if (!journal) {
      return res.status(404).json({ error: "Journal not found" });
    }
    const articles = await storage.getArticlesByJournal(journal.id);
    res.json(articles);
  });

  app.get("/api/journals/by-id/:id", async (req, res) => {
    const journal = await storage.getJournal(req.params.id);
    if (!journal) {
      return res.status(404).json({ error: "Journal not found" });
    }
    res.json(journal);
  });

  app.get("/api/categories", async (req, res) => {
    const categories = await storage.getCategories();
    res.json(categories);
  });

  app.get("/api/categories/:slug", async (req, res) => {
    const category = await storage.getCategoryBySlug(req.params.slug);
    if (!category) {
      return res.status(404).json({ error: "Category not found" });
    }
    res.json(category);
  });

  app.get("/api/categories/:slug/journals", async (req, res) => {
    const category = await storage.getCategoryBySlug(req.params.slug);
    if (!category) {
      return res.status(404).json({ error: "Category not found" });
    }
    const journals = await storage.getJournals();
    const categoryJournals = journals.filter((j) => j.categoryId === category.id);
    res.json(categoryJournals);
  });

  app.get("/api/categories/:slug/articles", async (req, res) => {
    const category = await storage.getCategoryBySlug(req.params.slug);
    if (!category) {
      return res.status(404).json({ error: "Category not found" });
    }
    const articles = await storage.getArticlesByCategory(category.id);
    res.json(articles);
  });

  app.get("/api/categories/by-id/:id", async (req, res) => {
    const category = await storage.getCategory(req.params.id);
    if (!category) {
      return res.status(404).json({ error: "Category not found" });
    }
    res.json(category);
  });

  app.post("/api/contact", async (req, res) => {
    try {
      const data = contactFormSchema.parse(req.body);
      console.log("Contact form submission:", data);
      res.json({ success: true, message: "Message received" });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to process contact form" });
    }
  });

  app.post("/api/submit-manuscript", async (req, res) => {
    try {
      const data = manuscriptSubmissionSchema.parse(req.body);
      const submission = await storage.createManuscriptSubmission(data);
      
      const journal = await storage.getJournal(data.journalId);
      const emailSent = await sendManuscriptNotification(submission, journal);
      
      res.json({ success: true, message: "Manuscript submitted successfully", emailSent });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to submit manuscript" });
    }
  });

  app.post("/api/admin/login", async (req, res) => {
    try {
      const data = adminLoginSchema.parse(req.body);
      const admin = await storage.validateAdminPassword(data.email, data.password);
      
      if (!admin) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      (req.session as any).adminId = admin.id;
      (req.session as any).adminEmail = admin.email;
      
      res.json({ success: true, admin: { id: admin.id, email: admin.email } });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Login failed" });
    }
  });

  app.post("/api/admin/logout", (req, res) => {
    req.session.destroy(() => {
      res.json({ success: true });
    });
  });

  const requireAdmin = (req: any, res: any, next: any) => {
    if (!(req.session as any).adminId) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    next();
  };

  app.get("/api/admin/stats", requireAdmin, async (req, res) => {
    const stats = await storage.getAdminStats();
    res.json(stats);
  });

  app.get("/api/admin/articles", requireAdmin, async (req, res) => {
    const articles = await storage.getArticles();
    res.json(articles);
  });

  app.get("/api/admin/articles/recent", requireAdmin, async (req, res) => {
    const articles = await storage.getArticles();
    const sorted = articles.sort((a, b) => {
      const dateA = a.publishedAt ? new Date(a.publishedAt).getTime() : 0;
      const dateB = b.publishedAt ? new Date(b.publishedAt).getTime() : 0;
      return dateB - dateA;
    });
    res.json(sorted.slice(0, 10));
  });

  app.get("/api/admin/articles/:id", requireAdmin, async (req, res) => {
    const article = await storage.getArticle(req.params.id);
    if (!article) {
      return res.status(404).json({ error: "Article not found" });
    }
    res.json(article);
  });

  app.post("/api/admin/articles", requireAdmin, async (req, res) => {
    try {
      const data = insertArticleSchema.parse(req.body);
      const article = await storage.createArticle(data);
      res.status(201).json(article);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to create article" });
    }
  });

  app.patch("/api/admin/articles/:id", requireAdmin, async (req, res) => {
    try {
      const data = insertArticleSchema.partial().parse(req.body);
      const article = await storage.updateArticle(req.params.id, data);
      if (!article) {
        return res.status(404).json({ error: "Article not found" });
      }
      res.json(article);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to update article" });
    }
  });

  app.delete("/api/admin/articles/:id", requireAdmin, async (req, res) => {
    const success = await storage.deleteArticle(req.params.id);
    if (!success) {
      return res.status(404).json({ error: "Article not found" });
    }
    res.json({ success: true });
  });

  app.get("/api/admin/journals", requireAdmin, async (req, res) => {
    const journals = await storage.getJournals();
    res.json(journals);
  });

  app.get("/api/admin/journals/:id", requireAdmin, async (req, res) => {
    const journal = await storage.getJournal(req.params.id);
    if (!journal) {
      return res.status(404).json({ error: "Journal not found" });
    }
    res.json(journal);
  });

  app.post("/api/admin/journals", requireAdmin, async (req, res) => {
    try {
      const data = insertJournalSchema.parse(req.body);
      const journal = await storage.createJournal(data);
      res.status(201).json(journal);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to create journal" });
    }
  });

  app.patch("/api/admin/journals/:id", requireAdmin, async (req, res) => {
    try {
      const data = insertJournalSchema.partial().parse(req.body);
      const journal = await storage.updateJournal(req.params.id, data);
      if (!journal) {
        return res.status(404).json({ error: "Journal not found" });
      }
      res.json(journal);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to update journal" });
    }
  });

  app.delete("/api/admin/journals/:id", requireAdmin, async (req, res) => {
    const success = await storage.deleteJournal(req.params.id);
    if (!success) {
      return res.status(404).json({ error: "Journal not found" });
    }
    res.json({ success: true });
  });

  app.get("/api/admin/categories/:id", requireAdmin, async (req, res) => {
    const category = await storage.getCategory(req.params.id);
    if (!category) {
      return res.status(404).json({ error: "Category not found" });
    }
    res.json(category);
  });

  app.post("/api/admin/categories", requireAdmin, async (req, res) => {
    try {
      const data = insertCategorySchema.parse(req.body);
      const category = await storage.createCategory(data);
      res.status(201).json(category);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to create category" });
    }
  });

  app.patch("/api/admin/categories/:id", requireAdmin, async (req, res) => {
    try {
      const data = insertCategorySchema.partial().parse(req.body);
      const category = await storage.updateCategory(req.params.id, data);
      if (!category) {
        return res.status(404).json({ error: "Category not found" });
      }
      res.json(category);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to update category" });
    }
  });

  app.delete("/api/admin/categories/:id", requireAdmin, async (req, res) => {
    const success = await storage.deleteCategory(req.params.id);
    if (!success) {
      return res.status(404).json({ error: "Category not found" });
    }
    res.json({ success: true });
  });

  app.get("/api/admin/submissions", requireAdmin, async (req, res) => {
    const submissions = await storage.getManuscriptSubmissions();
    res.json(submissions);
  });

  app.get("/api/admin/submissions/:id", requireAdmin, async (req, res) => {
    const submission = await storage.getManuscriptSubmission(req.params.id);
    if (!submission) {
      return res.status(404).json({ error: "Submission not found" });
    }
    res.json(submission);
  });

  app.patch("/api/admin/submissions/:id/status", requireAdmin, async (req, res) => {
    const { status } = req.body;
    if (!status || !["pending", "under_review", "accepted", "rejected"].includes(status)) {
      return res.status(400).json({ error: "Invalid status" });
    }
    const submission = await storage.updateManuscriptSubmissionStatus(req.params.id, status);
    if (!submission) {
      return res.status(404).json({ error: "Submission not found" });
    }
    res.json(submission);
  });

  app.delete("/api/admin/submissions/:id", requireAdmin, async (req, res) => {
    const success = await storage.deleteManuscriptSubmission(req.params.id);
    if (!success) {
      return res.status(404).json({ error: "Submission not found" });
    }
    res.json({ success: true });
  });

  return httpServer;
}
