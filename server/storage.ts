import { seoAnalysis, type SeoAnalysis, type InsertSeoAnalysis } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getSeoAnalysis(id: number): Promise<SeoAnalysis | undefined>;
  getSeoAnalysisByUrl(url: string): Promise<SeoAnalysis | undefined>;
  createSeoAnalysis(analysis: InsertSeoAnalysis): Promise<SeoAnalysis>;
  getAllSeoAnalyses(): Promise<SeoAnalysis[]>;
}

export class DatabaseStorage implements IStorage {
  async getSeoAnalysis(id: number): Promise<SeoAnalysis | undefined> {
    const [analysis] = await db.select().from(seoAnalysis).where(eq(seoAnalysis.id, id));
    return analysis || undefined;
  }

  async getSeoAnalysisByUrl(url: string): Promise<SeoAnalysis | undefined> {
    const [analysis] = await db.select().from(seoAnalysis).where(eq(seoAnalysis.url, url));
    return analysis || undefined;
  }

  async createSeoAnalysis(insertAnalysis: InsertSeoAnalysis): Promise<SeoAnalysis> {
    const analysisWithTimestamp = {
      ...insertAnalysis,
      createdAt: new Date().toISOString(),
    };
    
    const [analysis] = await db
      .insert(seoAnalysis)
      .values(analysisWithTimestamp)
      .returning();
    return analysis;
  }

  async getAllSeoAnalyses(): Promise<SeoAnalysis[]> {
    return await db.select().from(seoAnalysis);
  }
}

export const storage = new DatabaseStorage();
