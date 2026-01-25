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
} from "@shared/schema";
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

  getStats(): Promise<{ articles: number; journals: number; categories: number; drafts: number; submissions: number }>;
}

function hashPassword(password: string): string {
  return crypto.createHash("sha256").update(password).digest("hex");
}

export class MemStorage implements IStorage {
  private articles: Map<string, Article>;
  private journals: Map<string, Journal>;
  private categories: Map<string, Category>;
  private admins: Map<string, Admin>;
  private manuscriptSubmissions: Map<string, StoredManuscriptSubmission>;

  constructor() {
    this.articles = new Map();
    this.journals = new Map();
    this.categories = new Map();
    this.admins = new Map();
    this.manuscriptSubmissions = new Map();
    this.seedData();
  }

  private seedData() {
    const defaultAdmin: Admin = {
      id: randomUUID(),
      email: "admin@insightwritings.org",
      passwordHash: hashPassword("admin123"),
    };
    this.admins.set(defaultAdmin.email, defaultAdmin);

    const categories: Category[] = [
      { id: randomUUID(), name: "Computer Science", slug: "computer-science", description: "Research in computing, algorithms, and software engineering" },
      { id: randomUUID(), name: "Medicine", slug: "medicine", description: "Medical research and healthcare sciences" },
      { id: randomUUID(), name: "Engineering", slug: "engineering", description: "Applied sciences and engineering disciplines" },
      { id: randomUUID(), name: "Law", slug: "law", description: "Legal studies and jurisprudence" },
      { id: randomUUID(), name: "Education", slug: "education", description: "Educational research and pedagogy" },
      { id: randomUUID(), name: "Biology", slug: "biology", description: "Life sciences and biological research" },
    ];
    categories.forEach((c) => this.categories.set(c.id, c));

    const csCategory = categories.find(c => c.slug === "computer-science")!;
    const medCategory = categories.find(c => c.slug === "medicine")!;
    const engCategory = categories.find(c => c.slug === "engineering")!;

    const journals: Journal[] = [
      { id: randomUUID(), name: "Journal of Artificial Intelligence Research", slug: "journal-ai-research", description: "Cutting-edge research in artificial intelligence, machine learning, and deep learning technologies.", coverImage: null, categoryId: csCategory.id },
      { id: randomUUID(), name: "International Journal of Medical Sciences", slug: "intl-journal-medical-sciences", description: "Peer-reviewed research covering all aspects of medical and health sciences.", coverImage: null, categoryId: medCategory.id },
      { id: randomUUID(), name: "Journal of Software Engineering", slug: "journal-software-engineering", description: "Research on software development methodologies, best practices, and emerging technologies.", coverImage: null, categoryId: csCategory.id },
      { id: randomUUID(), name: "Advances in Civil Engineering", slug: "advances-civil-engineering", description: "Innovative research in structural engineering, construction, and urban planning.", coverImage: null, categoryId: engCategory.id },
    ];
    journals.forEach((j) => this.journals.set(j.id, j));

    const aiJournal = journals.find(j => j.slug === "journal-ai-research")!;
    const medJournal = journals.find(j => j.slug === "intl-journal-medical-sciences")!;

    const articles: Article[] = [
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
    articles.forEach((a) => this.articles.set(a.id, a));
  }

  async getArticles(): Promise<Article[]> {
    return Array.from(this.articles.values());
  }

  async getArticle(id: string): Promise<Article | undefined> {
    return this.articles.get(id);
  }

  async getArticlesByJournal(journalId: string): Promise<Article[]> {
    return Array.from(this.articles.values()).filter(
      (a) => a.journalId === journalId && a.status === "published"
    );
  }

  async getArticlesByCategory(categoryId: string): Promise<Article[]> {
    return Array.from(this.articles.values()).filter(
      (a) => a.categoryId === categoryId && a.status === "published"
    );
  }

  async getRecentArticles(limit = 10): Promise<Article[]> {
    return Array.from(this.articles.values())
      .filter((a) => a.status === "published")
      .sort((a, b) => {
        const dateA = a.publishedAt ? new Date(a.publishedAt).getTime() : 0;
        const dateB = b.publishedAt ? new Date(b.publishedAt).getTime() : 0;
        return dateB - dateA;
      })
      .slice(0, limit);
  }

  async getPublishedArticles(): Promise<Article[]> {
    return Array.from(this.articles.values()).filter((a) => a.status === "published");
  }

  async createArticle(article: InsertArticle): Promise<Article> {
    const id = randomUUID();
    const newArticle: Article = {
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
    };
    this.articles.set(id, newArticle);
    return newArticle;
  }

  async updateArticle(id: string, updates: Partial<InsertArticle>): Promise<Article | undefined> {
    const article = this.articles.get(id);
    if (!article) return undefined;

    const updatedArticle: Article = {
      ...article,
      ...updates,
      publishedAt: updates.status === "published" && !article.publishedAt ? new Date() : article.publishedAt,
    };
    this.articles.set(id, updatedArticle);
    return updatedArticle;
  }

  async deleteArticle(id: string): Promise<boolean> {
    return this.articles.delete(id);
  }

  async getJournals(): Promise<Journal[]> {
    return Array.from(this.journals.values());
  }

  async getJournal(id: string): Promise<Journal | undefined> {
    return this.journals.get(id);
  }

  async getJournalBySlug(slug: string): Promise<Journal | undefined> {
    return Array.from(this.journals.values()).find((j) => j.slug === slug);
  }

  async getFeaturedJournals(limit = 6): Promise<Journal[]> {
    return Array.from(this.journals.values()).slice(0, limit);
  }

  async createJournal(journal: InsertJournal): Promise<Journal> {
    const id = randomUUID();
    const newJournal: Journal = {
      id,
      name: journal.name,
      slug: journal.slug,
      description: journal.description ?? null,
      coverImage: journal.coverImage ?? null,
      categoryId: journal.categoryId ?? null,
    };
    this.journals.set(id, newJournal);
    return newJournal;
  }

  async updateJournal(id: string, updates: Partial<InsertJournal>): Promise<Journal | undefined> {
    const journal = this.journals.get(id);
    if (!journal) return undefined;

    const updatedJournal: Journal = { ...journal, ...updates };
    this.journals.set(id, updatedJournal);
    return updatedJournal;
  }

  async deleteJournal(id: string): Promise<boolean> {
    return this.journals.delete(id);
  }

  async getCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async getCategory(id: string): Promise<Category | undefined> {
    return this.categories.get(id);
  }

  async getCategoryBySlug(slug: string): Promise<Category | undefined> {
    return Array.from(this.categories.values()).find((c) => c.slug === slug);
  }

  async createCategory(category: InsertCategory): Promise<Category> {
    const id = randomUUID();
    const newCategory: Category = {
      id,
      name: category.name,
      slug: category.slug,
      description: category.description ?? null,
    };
    this.categories.set(id, newCategory);
    return newCategory;
  }

  async updateCategory(id: string, updates: Partial<InsertCategory>): Promise<Category | undefined> {
    const category = this.categories.get(id);
    if (!category) return undefined;

    const updatedCategory: Category = { ...category, ...updates };
    this.categories.set(id, updatedCategory);
    return updatedCategory;
  }

  async deleteCategory(id: string): Promise<boolean> {
    return this.categories.delete(id);
  }

  async getAdmin(email: string): Promise<Admin | undefined> {
    return this.admins.get(email);
  }

  async createAdmin(admin: InsertAdmin): Promise<Admin> {
    const id = randomUUID();
    const newAdmin: Admin = {
      id,
      email: admin.email,
      passwordHash: hashPassword(admin.passwordHash),
    };
    this.admins.set(admin.email, newAdmin);
    return newAdmin;
  }

  async validateAdminPassword(email: string, password: string): Promise<Admin | null> {
    const admin = this.admins.get(email);
    if (!admin) return null;
    
    const hashedPassword = hashPassword(password);
    if (admin.passwordHash === hashedPassword) {
      return admin;
    }
    return null;
  }

  async getStats(): Promise<{ articles: number; journals: number; categories: number; drafts: number; submissions: number }> {
    const articles = Array.from(this.articles.values());
    return {
      articles: articles.filter((a) => a.status === "published").length,
      journals: this.journals.size,
      categories: this.categories.size,
      drafts: articles.filter((a) => a.status === "draft").length,
      submissions: this.manuscriptSubmissions.size,
    };
  }

  async getManuscriptSubmissions(): Promise<StoredManuscriptSubmission[]> {
    return Array.from(this.manuscriptSubmissions.values()).sort((a, b) => 
      new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
    );
  }

  async getManuscriptSubmission(id: string): Promise<StoredManuscriptSubmission | undefined> {
    return this.manuscriptSubmissions.get(id);
  }

  async createManuscriptSubmission(submission: ManuscriptSubmission): Promise<StoredManuscriptSubmission> {
    const id = randomUUID();
    const stored: StoredManuscriptSubmission = {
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
    };
    this.manuscriptSubmissions.set(id, stored);
    return stored;
  }

  async updateManuscriptSubmissionStatus(id: string, status: string): Promise<StoredManuscriptSubmission | undefined> {
    const submission = this.manuscriptSubmissions.get(id);
    if (!submission) return undefined;
    const updated = { ...submission, status };
    this.manuscriptSubmissions.set(id, updated);
    return updated;
  }

  async deleteManuscriptSubmission(id: string): Promise<boolean> {
    return this.manuscriptSubmissions.delete(id);
  }
}

export const storage = new MemStorage();
