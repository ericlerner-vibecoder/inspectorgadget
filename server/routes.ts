import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { seoAnalysisRequestSchema, type SeoAnalysisResponse } from "@shared/schema";
import { z } from "zod";
import * as cheerio from "cheerio";

async function fetchWebsiteHTML(url: string): Promise<string> {
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
      }
    });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch website: ${response.status} ${response.statusText}`);
    }
    
    return await response.text();
  } catch (error) {
    throw new Error(`Error fetching website: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

function analyzeSEO(html: string, url: string): SeoAnalysisResponse {
  const $ = cheerio.load(html);
  
  // Extract basic meta tags
  const title = $('title').text() || null;
  const description = $('meta[name="description"]').attr('content') || null;
  const keywords = $('meta[name="keywords"]').attr('content') || null;
  const robots = $('meta[name="robots"]').attr('content') || null;
  
  // Extract Open Graph tags
  const openGraph = {
    title: $('meta[property="og:title"]').attr('content') || null,
    description: $('meta[property="og:description"]').attr('content') || null,
    image: $('meta[property="og:image"]').attr('content') || null,
    url: $('meta[property="og:url"]').attr('content') || null,
    type: $('meta[property="og:type"]').attr('content') || null,
    siteName: $('meta[property="og:site_name"]').attr('content') || null,
  };
  
  // Extract Twitter Cards
  const twitterCards = {
    card: $('meta[name="twitter:card"]').attr('content') || null,
    title: $('meta[name="twitter:title"]').attr('content') || null,
    description: $('meta[name="twitter:description"]').attr('content') || null,
    image: $('meta[name="twitter:image"]').attr('content') || null,
    creator: $('meta[name="twitter:creator"]').attr('content') || null,
    site: $('meta[name="twitter:site"]').attr('content') || null,
  };
  
  // Calculate score and generate recommendations
  let score = 0;
  const recommendations: SeoAnalysisResponse['recommendations'] = [];
  
  // Title analysis
  if (title) {
    if (title.length >= 50 && title.length <= 60) {
      score += 20;
    } else if (title.length < 50) {
      score += 15;
      recommendations.push({
        type: "warning",
        title: "Title Too Short",
        description: "Your title is shorter than recommended. Consider expanding it to 50-60 characters for better SEO."
      });
    } else {
      score += 10;
      recommendations.push({
        type: "warning",
        title: "Title Too Long",
        description: "Your title is longer than recommended. Keep it between 50-60 characters for optimal display."
      });
    }
  } else {
    recommendations.push({
      type: "error",
      title: "Missing Title Tag",
      description: "Add a title tag to your page. This is crucial for SEO and user experience."
    });
  }
  
  // Description analysis
  if (description) {
    if (description.length >= 150 && description.length <= 160) {
      score += 20;
    } else if (description.length > 160) {
      score += 15;
      recommendations.push({
        type: "warning",
        title: "Meta Description Too Long",
        description: "Your meta description is longer than recommended. Keep it between 150-160 characters for optimal display."
      });
    } else {
      score += 10;
      recommendations.push({
        type: "warning",
        title: "Meta Description Too Short",
        description: "Consider expanding your meta description to 150-160 characters for better search result display."
      });
    }
  } else {
    recommendations.push({
      type: "error",
      title: "Missing Meta Description",
      description: "Add a meta description to improve how your page appears in search results."
    });
  }
  
  // Open Graph analysis
  let ogScore = 0;
  if (openGraph.title) ogScore += 1;
  if (openGraph.description) ogScore += 1;
  if (openGraph.image) ogScore += 1;
  if (openGraph.url) ogScore += 1;
  if (openGraph.type) ogScore += 1;
  
  score += (ogScore / 5) * 20;
  
  if (!openGraph.image) {
    recommendations.push({
      type: "error",
      title: "Missing Open Graph Image",
      description: "Add an og:image tag to improve social media sharing appearance. Recommended size: 1200x630px."
    });
  }
  
  if (!openGraph.type) {
    recommendations.push({
      type: "warning",
      title: "Missing Open Graph Type",
      description: "Add an og:type tag to help social media platforms understand your content type."
    });
  }
  
  // Twitter Cards analysis
  let twitterScore = 0;
  if (twitterCards.card) twitterScore += 1;
  if (twitterCards.title) twitterScore += 1;
  if (twitterCards.description) twitterScore += 1;
  if (twitterCards.image) twitterScore += 1;
  
  score += (twitterScore / 4) * 15;
  
  if (!twitterCards.card) {
    recommendations.push({
      type: "error",
      title: "Missing Twitter Card Type",
      description: "Add a twitter:card meta tag to improve how your content appears on Twitter."
    });
  }
  
  if (!twitterCards.image) {
    recommendations.push({
      type: "warning",
      title: "Missing Twitter Card Image",
      description: "Add a twitter:image tag to improve Twitter sharing appearance."
    });
  }
  
  // Robots analysis
  if (robots) {
    score += 10;
  } else {
    recommendations.push({
      type: "info",
      title: "Consider Adding Robots Meta Tag",
      description: "Add a robots meta tag to explicitly control how search engines crawl your page."
    });
  }
  
  // Additional recommendations
  if (score >= 80) {
    recommendations.push({
      type: "success",
      title: "Great SEO Foundation",
      description: "Your page has a strong SEO foundation. Consider implementing structured data for even better results."
    });
  }
  
  return {
    url,
    title,
    description,
    keywords,
    robots,
    openGraph,
    twitterCards,
    score: Math.round(score),
    recommendations
  };
}

export async function registerRoutes(app: Express): Promise<Server> {
  
  app.post('/api/analyze-seo', async (req, res) => {
    try {
      const { url } = seoAnalysisRequestSchema.parse(req.body);
      
      // Fetch website HTML
      const html = await fetchWebsiteHTML(url);
      
      // Analyze SEO
      const analysis = analyzeSEO(html, url);
      
      // Store the analysis
      await storage.createSeoAnalysis({
        url: analysis.url,
        title: analysis.title,
        description: analysis.description,
        keywords: analysis.keywords,
        robots: analysis.robots,
        openGraph: analysis.openGraph,
        twitterCards: analysis.twitterCards,
        score: analysis.score,
        recommendations: analysis.recommendations,
      });
      
      res.json(analysis);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          message: "Invalid request data", 
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          message: error instanceof Error ? error.message : "Failed to analyze website" 
        });
      }
    }
  });
  
  app.get('/api/seo-analyses', async (req, res) => {
    try {
      const analyses = await storage.getAllSeoAnalyses();
      res.json(analyses);
    } catch (error) {
      res.status(500).json({ 
        message: "Failed to fetch SEO analyses" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
