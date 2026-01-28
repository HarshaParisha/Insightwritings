import { pgTable, text, varchar, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const categories = pgTable("categories", {
  id: varchar("id", { length: 36 }).primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description"),
});

export const journals = pgTable("journals", {
  id: varchar("id", { length: 36 }).primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description"),
  coverImage: text("cover_image"),
  categoryId: varchar("category_id", { length: 36 }),
});

export const articles = pgTable("articles", {
  id: varchar("id", { length: 36 }).primaryKey(),
  title: text("title").notNull(),
  authors: text("authors").notNull(),
  abstract: text("abstract").notNull(),
  keywords: text("keywords"),
  journalId: varchar("journal_id", { length: 36 }).notNull(),
  categoryId: varchar("category_id", { length: 36 }),
  pdfUrl: text("pdf_url"),
  publishedAt: timestamp("published_at"),
  status: text("status").notNull().default("draft"),
  doi: text("doi"),
  volume: text("volume"),
  issue: text("issue"),
  pages: text("pages"),
});

export const admins = pgTable("admins", {
  id: varchar("id", { length: 36 }).primaryKey(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
});

export const siteSettings = pgTable("site_settings", {
  id: varchar("id", { length: 36 }).primaryKey(),
  aboutContent: text("about_content"),
  missionStatement: text("mission_statement"),
  editorialBoard: text("editorial_board"),
  openAccessPolicy: text("open_access_policy"),
});

export const insertCategorySchema = createInsertSchema(categories).omit({ id: true });
export const insertJournalSchema = createInsertSchema(journals).omit({ id: true });
export const insertArticleSchema = createInsertSchema(articles).omit({ id: true, publishedAt: true });
export const insertAdminSchema = createInsertSchema(admins).omit({ id: true });

export type InsertCategory = z.infer<typeof insertCategorySchema>;
export type Category = typeof categories.$inferSelect;

export type InsertJournal = z.infer<typeof insertJournalSchema>;
export type Journal = typeof journals.$inferSelect;

export type InsertArticle = z.infer<typeof insertArticleSchema>;
export type Article = typeof articles.$inferSelect;

export type InsertAdmin = z.infer<typeof insertAdminSchema>;
export type Admin = typeof admins.$inferSelect;

export type SiteSettings = typeof siteSettings.$inferSelect;

export const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export type ContactForm = z.infer<typeof contactFormSchema>;

export const manuscriptSubmissions = pgTable("manuscript_submissions", {
  id: varchar("id", { length: 36 }).primaryKey(),
  salutation: text("salutation").default(""),
  authorName: text("author_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").default(""),
  country: text("country").default(""),
  postalAddress: text("postal_address"),
  articleType: text("article_type").default("Research Article"),
  journalId: varchar("journal_id", { length: 36 }).notNull(),
  title: text("title").notNull(),
  abstract: text("abstract").notNull(),
  pdfUrl: text("pdf_url"),
  googleDriveLink: text("google_drive_link"),
  status: text("status").notNull().default("pending"),
  submittedAt: timestamp("submitted_at").notNull(),
});

export const manuscriptSubmissionSchema = z.object({
  salutation: z.string().min(1, "Please select a title"),
  authorName: z.string().min(2, "Full name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(5, "Phone number is required"),
  country: z.string().min(1, "Please select your country"),
  postalAddress: z.string().optional(),
  articleType: z.string().min(1, "Please select an article type"),
  journalId: z.string().min(1, "Please select a journal"),
  title: z.string().min(5, "Manuscript title must be at least 5 characters"),
  abstract: z.string().min(50, "Abstract must be at least 50 characters"),
  pdfUrl: z.string().optional(),
  googleDriveLink: z.string().optional(),
});

export type ManuscriptSubmission = z.infer<typeof manuscriptSubmissionSchema>;
export type StoredManuscriptSubmission = typeof manuscriptSubmissions.$inferSelect;

export const adminLoginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type AdminLogin = z.infer<typeof adminLoginSchema>;
