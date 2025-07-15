import { pgTable, text, serial, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const seoAnalysis = pgTable("seo_analysis", {
  id: serial("id").primaryKey(),
  url: text("url").notNull(),
  title: text("title"),
  description: text("description"),
  keywords: text("keywords"),
  robots: text("robots"),
  openGraph: jsonb("open_graph"),
  twitterCards: jsonb("twitter_cards"),
  score: integer("score"),
  accessibilityScore: integer("accessibility_score"),
  performanceScore: integer("performance_score"),
  lcpScore: integer("lcp_score"),
  tbtScore: integer("tbt_score"),
  technologies: jsonb("technologies"),
  recommendations: jsonb("recommendations"),
  createdAt: text("created_at").notNull(),
});

export const insertSeoAnalysisSchema = createInsertSchema(seoAnalysis).omit({
  id: true,
  createdAt: true,
});

export type InsertSeoAnalysis = z.infer<typeof insertSeoAnalysisSchema>;
export type SeoAnalysis = typeof seoAnalysis.$inferSelect;

// SEO Analysis Request Schema
export const seoAnalysisRequestSchema = z.object({
  url: z.string().url("Please enter a valid URL"),
});

export type SeoAnalysisRequest = z.infer<typeof seoAnalysisRequestSchema>;

// SEO Analysis Response Schema
export const seoAnalysisResponseSchema = z.object({
  url: z.string(),
  title: z.string().nullable(),
  description: z.string().nullable(),
  keywords: z.string().nullable(),
  robots: z.string().nullable(),
  openGraph: z.object({
    title: z.string().nullable(),
    description: z.string().nullable(),
    image: z.string().nullable(),
    url: z.string().nullable(),
    type: z.string().nullable(),
    siteName: z.string().nullable(),
  }),
  twitterCards: z.object({
    card: z.string().nullable(),
    title: z.string().nullable(),
    description: z.string().nullable(),
    image: z.string().nullable(),
    creator: z.string().nullable(),
    site: z.string().nullable(),
  }),
  score: z.number(),
  accessibilityScore: z.number(),
  performanceScore: z.number(),
  lcpScore: z.number(),
  tbtScore: z.number(),
  technologies: z.array(z.object({
    name: z.string(),
    category: z.string(),
    confidence: z.enum(["high", "medium", "low"]),
  })),
  recommendations: z.array(z.object({
    type: z.enum(["error", "warning", "success", "info"]),
    title: z.string(),
    description: z.string(),
  })),
});

export type SeoAnalysisResponse = z.infer<typeof seoAnalysisResponseSchema>;
