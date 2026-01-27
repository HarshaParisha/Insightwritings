import {
  type Article,
  type InsertArticle,
  type Journal,
  type InsertJournal,
  type Category,
  type InsertCategory,
  type Admin,
  type InsertAdmin,
  type ManuscriptSubmission,
  type StoredManuscriptSubmission,
  articles,
  journals,
  categories,
  admins,
  manuscriptSubmissions,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, sql } from "drizzle-orm";
import { randomUUID } from "crypto";
import * as crypto from "crypto";

export interface IStorage {
  getArticles(): Promise<Article[]>;
  getArticle(id: string): Promise<Article | undefined>;
  getArticlesByJournal(journalId: string): Promise<Article[]>;
  getArticlesByCategory(categoryId: string): Promise<Article[]>;
  getRecentArticles(limit?: number): Promise<Article[]>;
  getPublishedArticles(): Promise<Article[]>;
  createArticle(article: InsertArticle): Promise<Article>;
  updateArticle(id: string, article: Partial<InsertArticle>): Promise<Article | undefined>;
  deleteArticle(id: string): Promise<boolean>;

  getJournals(): Promise<Journal[]>;
  getJournal(id: string): Promise<Journal | undefined>;
  getJournalBySlug(slug: string): Promise<Journal | undefined>;
  getFeaturedJournals(limit?: number): Promise<Journal[]>;
  createJournal(journal: InsertJournal): Promise<Journal>;
  updateJournal(id: string, journal: Partial<InsertJournal>): Promise<Journal | undefined>;
  deleteJournal(id: string): Promise<boolean>;

  getCategories(): Promise<Category[]>;
  getCategory(id: string): Promise<Category | undefined>;
  getCategoryBySlug(slug: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;
  updateCategory(id: string, category: Partial<InsertCategory>): Promise<Category | undefined>;
  deleteCategory(id: string): Promise<boolean>;

  getAdmin(email: string): Promise<Admin | undefined>;
  createAdmin(admin: InsertAdmin): Promise<Admin>;
  validateAdminPassword(email: string, password: string): Promise<Admin | null>;

  getManuscriptSubmissions(): Promise<StoredManuscriptSubmission[]>;
  getManuscriptSubmission(id: string): Promise<StoredManuscriptSubmission | undefined>;
  createManuscriptSubmission(submission: ManuscriptSubmission): Promise<StoredManuscriptSubmission>;
  updateManuscriptSubmissionStatus(id: string, status: string): Promise<StoredManuscriptSubmission | undefined>;
  deleteManuscriptSubmission(id: string): Promise<boolean>;

  getStats(): Promise<{ 
    articles: number; 
    journals: number; 
    categories: number; 
    drafts: number; 
    submissions: number;
  }>;
  
  getAdminStats(): Promise<{
    totalArticles: number;
    totalJournals: number;
    totalCategories: number;
    publishedArticles: number;
    draftArticles: number;
    totalSubmissions: number;
    pendingSubmissions: number;
    underReviewSubmissions: number;
    acceptedSubmissions: number;
    rejectedSubmissions: number;
  }>;
  
  seedData(): Promise<void>;
}

function hashPassword(password: string): string {
  return crypto.createHash("sha256").update(password).digest("hex");
}

export class DatabaseStorage implements IStorage {
  async getArticles(): Promise<Article[]> {
    return db.select().from(articles);
  }

  async getArticle(id: string): Promise<Article | undefined> {
    const [article] = await db.select().from(articles).where(eq(articles.id, id));
    return article || undefined;
  }

  async getArticlesByJournal(journalId: string): Promise<Article[]> {
    return db.select().from(articles).where(
      and(eq(articles.journalId, journalId), eq(articles.status, "published"))
    );
  }

  async getArticlesByCategory(categoryId: string): Promise<Article[]> {
    return db.select().from(articles).where(
      and(eq(articles.categoryId, categoryId), eq(articles.status, "published"))
    );
  }

  async getRecentArticles(limit = 10): Promise<Article[]> {
    return db.select().from(articles)
      .where(eq(articles.status, "published"))
      .orderBy(desc(articles.publishedAt))
      .limit(limit);
  }

  async getPublishedArticles(): Promise<Article[]> {
    return db.select().from(articles).where(eq(articles.status, "published"));
  }

  async createArticle(article: InsertArticle): Promise<Article> {
    const id = randomUUID();
    const [newArticle] = await db.insert(articles).values({
      id,
      title: article.title,
      authors: article.authors,
      abstract: article.abstract,
      keywords: article.keywords ?? null,
      journalId: article.journalId,
      categoryId: article.categoryId ?? null,
      pdfUrl: article.pdfUrl ?? null,
      status: article.status ?? "draft",
      doi: article.doi ?? null,
      volume: article.volume ?? null,
      issue: article.issue ?? null,
      pages: article.pages ?? null,
      publishedAt: article.status === "published" ? new Date() : null,
    }).returning();
    return newArticle;
  }

  async updateArticle(id: string, updates: Partial<InsertArticle>): Promise<Article | undefined> {
    const existing = await this.getArticle(id);
    if (!existing) return undefined;

    const updateData: Partial<Article> = { ...updates };
    if (updates.status === "published" && !existing.publishedAt) {
      updateData.publishedAt = new Date();
    }

    const [updated] = await db.update(articles)
      .set(updateData)
      .where(eq(articles.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteArticle(id: string): Promise<boolean> {
    const result = await db.delete(articles).where(eq(articles.id, id)).returning();
    return result.length > 0;
  }

  async getJournals(): Promise<Journal[]> {
    return db.select().from(journals);
  }

  async getJournal(id: string): Promise<Journal | undefined> {
    const [journal] = await db.select().from(journals).where(eq(journals.id, id));
    return journal || undefined;
  }

  async getJournalBySlug(slug: string): Promise<Journal | undefined> {
    const [journal] = await db.select().from(journals).where(eq(journals.slug, slug));
    return journal || undefined;
  }

  async getFeaturedJournals(limit = 6): Promise<Journal[]> {
    return db.select().from(journals).limit(limit);
  }

  async createJournal(journal: InsertJournal): Promise<Journal> {
    const id = randomUUID();
    const [newJournal] = await db.insert(journals).values({
      id,
      name: journal.name,
      slug: journal.slug,
      description: journal.description ?? null,
      coverImage: journal.coverImage ?? null,
      categoryId: journal.categoryId ?? null,
    }).returning();
    return newJournal;
  }

  async updateJournal(id: string, updates: Partial<InsertJournal>): Promise<Journal | undefined> {
    const [updated] = await db.update(journals)
      .set(updates)
      .where(eq(journals.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteJournal(id: string): Promise<boolean> {
    const result = await db.delete(journals).where(eq(journals.id, id)).returning();
    return result.length > 0;
  }

  async getCategories(): Promise<Category[]> {
    return db.select().from(categories);
  }

  async getCategory(id: string): Promise<Category | undefined> {
    const [category] = await db.select().from(categories).where(eq(categories.id, id));
    return category || undefined;
  }

  async getCategoryBySlug(slug: string): Promise<Category | undefined> {
    const [category] = await db.select().from(categories).where(eq(categories.slug, slug));
    return category || undefined;
  }

  async createCategory(category: InsertCategory): Promise<Category> {
    const id = randomUUID();
    const [newCategory] = await db.insert(categories).values({
      id,
      name: category.name,
      slug: category.slug,
      description: category.description ?? null,
    }).returning();
    return newCategory;
  }

  async updateCategory(id: string, updates: Partial<InsertCategory>): Promise<Category | undefined> {
    const [updated] = await db.update(categories)
      .set(updates)
      .where(eq(categories.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteCategory(id: string): Promise<boolean> {
    const result = await db.delete(categories).where(eq(categories.id, id)).returning();
    return result.length > 0;
  }

  async getAdmin(email: string): Promise<Admin | undefined> {
    const [admin] = await db.select().from(admins).where(eq(admins.email, email));
    return admin || undefined;
  }

  async createAdmin(admin: InsertAdmin): Promise<Admin> {
    const id = randomUUID();
    const [newAdmin] = await db.insert(admins).values({
      id,
      email: admin.email,
      passwordHash: hashPassword(admin.passwordHash),
    }).returning();
    return newAdmin;
  }

  async validateAdminPassword(email: string, password: string): Promise<Admin | null> {
    const admin = await this.getAdmin(email);
    if (!admin) return null;
    
    const hashedPassword = hashPassword(password);
    if (admin.passwordHash === hashedPassword) {
      return admin;
    }
    return null;
  }

  async getStats(): Promise<{ articles: number; journals: number; categories: number; drafts: number; submissions: number }> {
    const [articleStats] = await db.select({
      published: sql<number>`count(*) filter (where ${articles.status} = 'published')`,
      drafts: sql<number>`count(*) filter (where ${articles.status} = 'draft')`,
    }).from(articles);

    const [journalCount] = await db.select({ count: sql<number>`count(*)` }).from(journals);
    const [categoryCount] = await db.select({ count: sql<number>`count(*)` }).from(categories);
    const [submissionCount] = await db.select({ count: sql<number>`count(*)` }).from(manuscriptSubmissions);

    return {
      articles: Number(articleStats?.published || 0),
      journals: Number(journalCount?.count || 0),
      categories: Number(categoryCount?.count || 0),
      drafts: Number(articleStats?.drafts || 0),
      submissions: Number(submissionCount?.count || 0),
    };
  }

  async getAdminStats(): Promise<{
    totalArticles: number;
    totalJournals: number;
    totalCategories: number;
    publishedArticles: number;
    draftArticles: number;
    totalSubmissions: number;
    pendingSubmissions: number;
    underReviewSubmissions: number;
    acceptedSubmissions: number;
    rejectedSubmissions: number;
  }> {
    const [articleStats] = await db.select({
      total: sql<number>`count(*)`,
      published: sql<number>`count(*) filter (where ${articles.status} = 'published')`,
      drafts: sql<number>`count(*) filter (where ${articles.status} = 'draft')`,
    }).from(articles);

    const [journalCount] = await db.select({ count: sql<number>`count(*)` }).from(journals);
    const [categoryCount] = await db.select({ count: sql<number>`count(*)` }).from(categories);
    
    const [submissionStats] = await db.select({
      total: sql<number>`count(*)`,
      pending: sql<number>`count(*) filter (where ${manuscriptSubmissions.status} = 'pending')`,
      underReview: sql<number>`count(*) filter (where ${manuscriptSubmissions.status} = 'under_review')`,
      accepted: sql<number>`count(*) filter (where ${manuscriptSubmissions.status} = 'accepted')`,
      rejected: sql<number>`count(*) filter (where ${manuscriptSubmissions.status} = 'rejected')`,
    }).from(manuscriptSubmissions);

    return {
      totalArticles: Number(articleStats?.total || 0),
      totalJournals: Number(journalCount?.count || 0),
      totalCategories: Number(categoryCount?.count || 0),
      publishedArticles: Number(articleStats?.published || 0),
      draftArticles: Number(articleStats?.drafts || 0),
      totalSubmissions: Number(submissionStats?.total || 0),
      pendingSubmissions: Number(submissionStats?.pending || 0),
      underReviewSubmissions: Number(submissionStats?.underReview || 0),
      acceptedSubmissions: Number(submissionStats?.accepted || 0),
      rejectedSubmissions: Number(submissionStats?.rejected || 0),
    };
  }

  async getManuscriptSubmissions(): Promise<StoredManuscriptSubmission[]> {
    return db.select().from(manuscriptSubmissions).orderBy(desc(manuscriptSubmissions.submittedAt));
  }

  async getManuscriptSubmission(id: string): Promise<StoredManuscriptSubmission | undefined> {
    const [submission] = await db.select().from(manuscriptSubmissions).where(eq(manuscriptSubmissions.id, id));
    return submission || undefined;
  }

  async createManuscriptSubmission(submission: ManuscriptSubmission): Promise<StoredManuscriptSubmission> {
    const id = randomUUID();
    const [stored] = await db.insert(manuscriptSubmissions).values({
      id,
      authorName: submission.authorName,
      email: submission.email,
      journalId: submission.journalId,
      title: submission.title,
      abstract: submission.abstract,
      pdfUrl: submission.pdfUrl || null,
      googleDriveLink: submission.googleDriveLink || null,
      status: "pending",
      submittedAt: new Date(),
    }).returning();
    return stored;
  }

  async updateManuscriptSubmissionStatus(id: string, status: string): Promise<StoredManuscriptSubmission | undefined> {
    const [updated] = await db.update(manuscriptSubmissions)
      .set({ status })
      .where(eq(manuscriptSubmissions.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteManuscriptSubmission(id: string): Promise<boolean> {
    const result = await db.delete(manuscriptSubmissions).where(eq(manuscriptSubmissions.id, id)).returning();
    return result.length > 0;
  }

  async seedData(): Promise<void> {
    const existingCategories = await this.getCategories();
    if (existingCategories.length > 0) {
      return;
    }

    const existingAdmin = await this.getAdmin("admin@insightwritings.org");
    if (!existingAdmin) {
      await db.insert(admins).values({
        id: randomUUID(),
        email: "admin@insightwritings.org",
        passwordHash: hashPassword("admin123"),
      });
    }

    const categoryData = [
      { id: randomUUID(), name: "Computer Science", slug: "computer-science", description: "Research in computing, algorithms, and software engineering" },
      { id: randomUUID(), name: "Medicine", slug: "medicine", description: "Medical research and healthcare sciences" },
      { id: randomUUID(), name: "Engineering", slug: "engineering", description: "Applied sciences and engineering disciplines" },
      { id: randomUUID(), name: "Law", slug: "law", description: "Legal studies and jurisprudence" },
      { id: randomUUID(), name: "Education", slug: "education", description: "Educational research and pedagogy" },
      { id: randomUUID(), name: "Biology", slug: "biology", description: "Life sciences and biological research" },
    ];
    
    await db.insert(categories).values(categoryData);

    const insertedCategories = await this.getCategories();
    const csCategory = insertedCategories.find(c => c.slug === "computer-science")!;
    const medCategory = insertedCategories.find(c => c.slug === "medicine")!;
    const engCategory = insertedCategories.find(c => c.slug === "engineering")!;

    const journalData = [
      { id: randomUUID(), name: "Journal of Artificial Intelligence Research", slug: "journal-ai-research", description: "Cutting-edge research in artificial intelligence, machine learning, and deep learning technologies.", coverImage: null, categoryId: csCategory.id },
      { id: randomUUID(), name: "International Journal of Medical Sciences", slug: "intl-journal-medical-sciences", description: "Peer-reviewed research covering all aspects of medical and health sciences.", coverImage: null, categoryId: medCategory.id },
      { id: randomUUID(), name: "Journal of Software Engineering", slug: "journal-software-engineering", description: "Research on software development methodologies, best practices, and emerging technologies.", coverImage: null, categoryId: csCategory.id },
      { id: randomUUID(), name: "Advances in Civil Engineering", slug: "advances-civil-engineering", description: "Innovative research in structural engineering, construction, and urban planning.", coverImage: null, categoryId: engCategory.id },
    ];

    await db.insert(journals).values(journalData);

    const insertedJournals = await this.getJournals();
    const aiJournal = insertedJournals.find(j => j.slug === "journal-ai-research")!;
    const medJournal = insertedJournals.find(j => j.slug === "intl-journal-medical-sciences")!;

    const articleData = [
      {
        id: randomUUID(),
        title: "Deep Learning Approaches for Natural Language Understanding",
        authors: "Dr. Sarah Chen, Dr. Michael Torres",
        abstract: "This paper presents a comprehensive survey of deep learning techniques applied to natural language understanding tasks. We explore transformer architectures, attention mechanisms, and their applications in sentiment analysis, question answering, and machine translation. Our experimental results demonstrate significant improvements over traditional methods across multiple benchmark datasets.",
        keywords: "deep learning, NLP, transformers, attention mechanism",
        journalId: aiJournal.id,
        categoryId: csCategory.id,
        pdfUrl: null,
        publishedAt: new Date("2024-01-15"),
        status: "published",
        doi: "10.1234/jair.2024.001",
        volume: "1",
        issue: "1",
        pages: "1-25",
      },
      {
        id: randomUUID(),
        title: "Machine Learning in Clinical Diagnostics: A Systematic Review",
        authors: "Dr. Emma Williams, Prof. James Anderson, Dr. Lisa Park",
        abstract: "This systematic review examines the application of machine learning algorithms in clinical diagnostics. We analyze over 200 studies published between 2019-2024, focusing on diagnostic accuracy, implementation challenges, and clinical validation. Our findings highlight both the potential and limitations of AI-assisted medical diagnosis.",
        keywords: "machine learning, clinical diagnostics, healthcare AI, medical imaging",
        journalId: medJournal.id,
        categoryId: medCategory.id,
        pdfUrl: null,
        publishedAt: new Date("2024-02-20"),
        status: "published",
        doi: "10.1234/ijms.2024.002",
        volume: "1",
        issue: "1",
        pages: "26-58",
      },
      {
        id: randomUUID(),
        title: "Reinforcement Learning for Autonomous Systems: State of the Art",
        authors: "Prof. David Kim, Dr. Rachel Green",
        abstract: "We present a comprehensive analysis of reinforcement learning techniques for autonomous systems including self-driving vehicles, robotic manipulation, and drone navigation. This paper covers recent advances in deep reinforcement learning, multi-agent systems, and safe exploration strategies with practical implementation considerations.",
        keywords: "reinforcement learning, autonomous systems, robotics, deep RL",
        journalId: aiJournal.id,
        categoryId: csCategory.id,
        pdfUrl: null,
        publishedAt: new Date("2024-03-10"),
        status: "published",
        doi: "10.1234/jair.2024.003",
        volume: "1",
        issue: "2",
        pages: "59-89",
      },
    ];

    await db.insert(articles).values(articleData);
  }
}

export const storage = new DatabaseStorage();
