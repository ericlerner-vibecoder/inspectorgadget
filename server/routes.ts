import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { seoAnalysisRequestSchema, type SeoAnalysisResponse } from "@shared/schema";
import { z } from "zod";
import * as cheerio from "cheerio";

async function fetchWebsiteHTML(url: string): Promise<string> {
  // Fast-fail for known blocking domains
  const blockedDomains = [
    'louisvuitton.com', 'chanel.com', 'hermes.com', 'gucci.com', 'prada.com',
    'dior.com', 'cartier.com', 'tiffany.com', 'rolex.com', 'patek.com'
  ];
  
  const domain = new URL(url).hostname.replace('www.', '');
  if (blockedDomains.some(blocked => domain.includes(blocked))) {
    throw new Error('This luxury brand website blocks automated analysis tools for brand protection. Please try a different website.');
  }
  
  // Detect platform type for specialized handling
  const isShopify = await detectShopifyPlatform(url);
  const isDemandware = await detectDemandwarePlatform(url);
  
  if (isShopify) {
    return await fetchShopifyWebsite(url);
  } else if (isDemandware) {
    return await fetchDemandwareWebsite(url);
  }
  
  // Standard user agents for general websites
  const userAgents = [
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
    'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36'
  ];
  
  for (let attempt = 0; attempt < userAgents.length; attempt++) {
    const controller = new AbortController();
    let timeoutId: NodeJS.Timeout | null = null;
    
    try {
      timeoutId = setTimeout(() => controller.abort(), 8000); // 8 second timeout
      
      const response = await fetch(url, {
        headers: {
          'User-Agent': userAgents[attempt],
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.9,fr;q=0.8,de;q=0.7',
          'Accept-Encoding': 'gzip, deflate, br',
          'Cache-Control': 'no-cache',
          'Pragma': 'no-cache',
          'Sec-Fetch-Dest': 'document',
          'Sec-Fetch-Mode': 'navigate',
          'Sec-Fetch-Site': 'none',
          'Sec-Fetch-User': '?1',
          'Upgrade-Insecure-Requests': '1'
        },
        redirect: 'follow',
        signal: controller.signal
      });
      
      if (timeoutId) clearTimeout(timeoutId);
      
      if (response.ok) {
        return await response.text();
      }
      
      // If we get 403/401/429, try next user agent
      if ([403, 401, 429].includes(response.status) && attempt < userAgents.length - 1) {
        continue;
      }
      
      throw new Error(`Failed to fetch website: ${response.status} ${response.statusText}`);
      
    } catch (error) {
      if (timeoutId) clearTimeout(timeoutId);
      
      // If it's the last attempt or not a blockable error, throw
      if (attempt === userAgents.length - 1 || 
          (error instanceof Error && !error.message.includes('403') && !error.message.includes('blocked'))) {
        
        if (error instanceof Error) {
          if (error.name === 'AbortError') {
            throw new Error('Website request timed out. The site may be slow or blocking automated requests.');
          }
          if (error.message.includes('ECONNREFUSED')) {
            throw new Error('Connection refused. The website may be down or blocking requests.');
          }
          if (error.message.includes('ENOTFOUND')) {
            throw new Error('Website not found. Please check the URL is correct.');
          }
          if (error.message.includes('403')) {
            throw new Error('Access forbidden. This website blocks automated analysis tools for security. This is common with large e-commerce sites. Try testing with a smaller website or blog instead.');
          }
        }
        throw new Error(`Error fetching website: ${error instanceof Error ? error.message : 'Unknown error'}`);
      }
    }
  }
  
  throw new Error('Unable to access website after multiple attempts. The site may be blocking automated requests.');
}

// Platform detection functions
async function detectShopifyPlatform(url: string): Promise<boolean> {
  try {
    // Check for common Shopify indicators
    if (url.includes('.myshopify.com')) return true;
    
    // Quick HEAD request to check for Shopify headers with timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000); // Short timeout for detection
    
    const response = await fetch(url, { 
      method: 'HEAD',
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
      signal: controller.signal
    });
    
    clearTimeout(timeoutId);
    
    const server = response.headers.get('server');
    const poweredBy = response.headers.get('x-powered-by');
    
    return !!(server?.includes('Shopify') || poweredBy?.includes('Shopify'));
  } catch {
    return false;
  }
}

async function detectDemandwarePlatform(url: string): Promise<boolean> {
  try {
    // Check for common Demandware/SFCC patterns
    if (url.includes('.demandware.net') || url.includes('-on.demandware.net')) return true;
    
    // Quick HEAD request to check for SFCC headers with timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000); // Short timeout for detection
    
    const response = await fetch(url, { 
      method: 'HEAD',
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
      signal: controller.signal
    });
    
    clearTimeout(timeoutId);
    
    const server = response.headers.get('server');
    const xFrame = response.headers.get('x-frame-options');
    
    return !!(server?.includes('Demandware') || 
             response.headers.get('x-dw-request-base-id') ||
             response.headers.get('x-salesforce-commerce-cloud'));
  } catch {
    return false;
  }
}

// Specialized Shopify fetching
async function fetchShopifyWebsite(url: string): Promise<string> {
  const shopifyUserAgents = [
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
    'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15'
  ];
  
  for (let attempt = 0; attempt < shopifyUserAgents.length; attempt++) {
    const controller = new AbortController();
    let timeoutId: NodeJS.Timeout | null = null;
    
    try {
      timeoutId = setTimeout(() => controller.abort(), 12000); // 12 second timeout for Shopify
      
      const response = await fetch(url, {
        headers: {
          'User-Agent': shopifyUserAgents[attempt],
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.9',
          'Accept-Encoding': 'gzip, deflate, br',
          'Cache-Control': 'max-age=0',
          'Sec-Fetch-Dest': 'document',
          'Sec-Fetch-Mode': 'navigate',
          'Sec-Fetch-Site': 'none',
          'Sec-Fetch-User': '?1',
          'Upgrade-Insecure-Requests': '1',
          // Shopify-specific headers
          'Sec-Ch-Ua': '"Chromium";v="122", "Not(A:Brand";v="24", "Google Chrome";v="122"',
          'Sec-Ch-Ua-Mobile': '?0',
          'Sec-Ch-Ua-Platform': '"Windows"'
        },
        redirect: 'follow',
        signal: controller.signal
      });
      
      if (timeoutId) clearTimeout(timeoutId);
      
      if (response.ok) {
        return await response.text();
      }
      
      // Retry with different user agent on common blocking codes
      if ([403, 429, 503].includes(response.status) && attempt < shopifyUserAgents.length - 1) {
        await new Promise(resolve => setTimeout(resolve, 1000 + attempt * 500)); // Progressive delay
        continue;
      }
      
      throw new Error(`Shopify site returned: ${response.status} ${response.statusText}`);
      
    } catch (error) {
      if (timeoutId) clearTimeout(timeoutId);
      
      if (attempt === shopifyUserAgents.length - 1) {
        if (error instanceof Error) {
          if (error.name === 'AbortError') {
            throw new Error('Shopify site request timed out. The site may have strong protection enabled.');
          }
          throw new Error(`Unable to access Shopify site: ${error.message}`);
        }
      }
      
      // Wait before retrying
      if (attempt < shopifyUserAgents.length - 1) {
        await new Promise(resolve => setTimeout(resolve, 1000 + attempt * 500));
      }
    }
  }
  
  throw new Error('Unable to access Shopify site after multiple attempts.');
}

// Specialized Demandware/SFCC fetching
async function fetchDemandwareWebsite(url: string): Promise<string> {
  const demandwareUserAgents = [
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
    'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
  ];
  
  for (let attempt = 0; attempt < demandwareUserAgents.length; attempt++) {
    const controller = new AbortController();
    let timeoutId: NodeJS.Timeout | null = null;
    
    try {
      timeoutId = setTimeout(() => controller.abort(), 15000); // 15 second timeout for SFCC
      
      const response = await fetch(url, {
        headers: {
          'User-Agent': demandwareUserAgents[attempt],
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.9',
          'Accept-Encoding': 'gzip, deflate, br',
          'Cache-Control': 'no-cache',
          'Connection': 'keep-alive',
          'Sec-Fetch-Dest': 'document',
          'Sec-Fetch-Mode': 'navigate',
          'Sec-Fetch-Site': 'none',
          'Sec-Fetch-User': '?1',
          'Upgrade-Insecure-Requests': '1',
          // SFCC-specific headers
          'X-Requested-With': 'XMLHttpRequest',
          'Pragma': 'no-cache'
        },
        redirect: 'follow',
        signal: controller.signal
      });
      
      if (timeoutId) clearTimeout(timeoutId);
      
      if (response.ok) {
        return await response.text();
      }
      
      // Handle SFCC-specific response codes
      if ([403, 429, 503, 502].includes(response.status) && attempt < demandwareUserAgents.length - 1) {
        await new Promise(resolve => setTimeout(resolve, 2000 + attempt * 1000)); // Longer delays for SFCC
        continue;
      }
      
      throw new Error(`Demandware site returned: ${response.status} ${response.statusText}`);
      
    } catch (error) {
      if (timeoutId) clearTimeout(timeoutId);
      
      if (attempt === demandwareUserAgents.length - 1) {
        if (error instanceof Error) {
          if (error.name === 'AbortError') {
            throw new Error('Demandware site request timed out. SFCC sites often have complex loading requirements.');
          }
          throw new Error(`Unable to access Demandware/SFCC site: ${error.message}`);
        }
      }
      
      // Wait before retrying
      if (attempt < demandwareUserAgents.length - 1) {
        await new Promise(resolve => setTimeout(resolve, 2000 + attempt * 1000));
      }
    }
  }
  
  throw new Error('Unable to access Demandware/SFCC site after multiple attempts.');
}

function detectTechnologies(html: string, url: string): SeoAnalysisResponse['technologies'] {
  const $ = cheerio.load(html);
  const technologies: SeoAnalysisResponse['technologies'] = [];
  
  // Check for frameworks and libraries
  const scriptSrcs = $('script[src]').map((_, el) => $(el).attr('src')).get();
  const scriptContents = $('script').map((_, el) => $(el).html()).get().join(' ');
  const htmlContent = html.toLowerCase();
  
  // React detection
  if (scriptContents.includes('React') || scriptContents.includes('react') || 
      scriptSrcs.some(src => src?.includes('react')) ||
      htmlContent.includes('__react') || htmlContent.includes('_reactroot')) {
    technologies.push({ name: 'React', category: 'Frontend Framework', confidence: 'high' });
  }
  
  // Vue.js detection
  if (scriptContents.includes('Vue') || scriptSrcs.some(src => src?.includes('vue')) ||
      htmlContent.includes('v-') || $('[v-]').length > 0) {
    technologies.push({ name: 'Vue.js', category: 'Frontend Framework', confidence: 'high' });
  }
  
  // Angular detection
  if (scriptContents.includes('Angular') || scriptSrcs.some(src => src?.includes('angular')) ||
      htmlContent.includes('ng-') || $('[ng-]').length > 0) {
    technologies.push({ name: 'Angular', category: 'Frontend Framework', confidence: 'high' });
  }
  
  // Next.js detection
  if (scriptContents.includes('__NEXT_DATA__') || scriptContents.includes('next.js') ||
      scriptSrcs.some(src => src?.includes('_next/')) || htmlContent.includes('__next')) {
    technologies.push({ name: 'Next.js', category: 'Frontend Framework', confidence: 'high' });
  }
  
  // Enhanced Shopify detection
  if (htmlContent.includes('shopify') || htmlContent.includes('cdn.shopify.com') ||
      scriptSrcs.some(src => src?.includes('shopify')) || 
      $('meta[name="shopify-checkout-api-token"]').length > 0 ||
      htmlContent.includes('shopify-features-') ||
      htmlContent.includes('shopifycdn.com') ||
      $('script[src*="shopify"]').length > 0 ||
      url.includes('.myshopify.com') ||
      htmlContent.includes('shopify-section') ||
      htmlContent.includes('shopify-block')) {
    technologies.push({ name: 'Shopify', category: 'E-commerce Platform', confidence: 'high' });
  }
  
  // Demandware/Salesforce Commerce Cloud detection
  if (htmlContent.includes('demandware') || htmlContent.includes('dw.api') ||
      url.includes('.demandware.net') || url.includes('-on.demandware.net') ||
      scriptSrcs.some(src => src?.includes('demandware')) ||
      htmlContent.includes('salesforce commerce cloud') ||
      htmlContent.includes('sfcc') ||
      $('meta[name="DemandwareURL"]').length > 0 ||
      htmlContent.includes('dw-') ||
      htmlContent.includes('dw_') ||
      scriptContents.includes('dwanonymous_') ||
      scriptContents.includes('dw.util')) {
    technologies.push({ name: 'Salesforce Commerce Cloud (Demandware)', category: 'E-commerce Platform', confidence: 'high' });
  }
  
  // WordPress detection
  if (htmlContent.includes('wp-content') || htmlContent.includes('wordpress') ||
      scriptSrcs.some(src => src?.includes('wp-')) || 
      $('meta[name="generator"]').attr('content')?.includes('WordPress')) {
    technologies.push({ name: 'WordPress', category: 'CMS', confidence: 'high' });
  }
  
  // Wix detection
  if (htmlContent.includes('wix.com') || htmlContent.includes('wixstatic.com') ||
      scriptSrcs.some(src => src?.includes('wix')) || url.includes('wixsite.com')) {
    technologies.push({ name: 'Wix', category: 'Website Builder', confidence: 'high' });
  }
  
  // Squarespace detection
  if (htmlContent.includes('squarespace') || htmlContent.includes('squarespace.com') ||
      scriptSrcs.some(src => src?.includes('squarespace')) || 
      url.includes('squarespace.com')) {
    technologies.push({ name: 'Squarespace', category: 'Website Builder', confidence: 'high' });
  }
  
  // Webflow detection
  if (htmlContent.includes('webflow') || scriptSrcs.some(src => src?.includes('webflow')) ||
      url.includes('webflow.io')) {
    technologies.push({ name: 'Webflow', category: 'Website Builder', confidence: 'high' });
  }
  
  // Vercel detection
  if (url.includes('vercel.app') || htmlContent.includes('vercel') ||
      scriptSrcs.some(src => src?.includes('vercel'))) {
    technologies.push({ name: 'Vercel', category: 'Hosting Platform', confidence: 'high' });
  }
  
  // Netlify detection
  if (url.includes('netlify.app') || htmlContent.includes('netlify') ||
      scriptSrcs.some(src => src?.includes('netlify'))) {
    technologies.push({ name: 'Netlify', category: 'Hosting Platform', confidence: 'high' });
  }
  
  // jQuery detection
  if (scriptContents.includes('jQuery') || scriptContents.includes('jquery') ||
      scriptSrcs.some(src => src?.includes('jquery'))) {
    technologies.push({ name: 'jQuery', category: 'JavaScript Library', confidence: 'high' });
  }
  
  // Bootstrap detection
  if (htmlContent.includes('bootstrap') || scriptSrcs.some(src => src?.includes('bootstrap')) ||
      $('link[href*="bootstrap"]').length > 0) {
    technologies.push({ name: 'Bootstrap', category: 'CSS Framework', confidence: 'high' });
  }
  
  // Tailwind CSS detection
  if (htmlContent.includes('tailwind') || scriptSrcs.some(src => src?.includes('tailwind')) ||
      $('link[href*="tailwind"]').length > 0 || 
      $('[class*="text-"]').length > 5) { // Common Tailwind pattern
    technologies.push({ name: 'Tailwind CSS', category: 'CSS Framework', confidence: 'medium' });
  }
  
  // Google Analytics detection
  if (htmlContent.includes('google-analytics') || htmlContent.includes('gtag') ||
      scriptSrcs.some(src => src?.includes('googletagmanager'))) {
    technologies.push({ name: 'Google Analytics', category: 'Analytics', confidence: 'high' });
  }
  
  // Cloudflare detection
  if (htmlContent.includes('cloudflare') || scriptSrcs.some(src => src?.includes('cloudflare'))) {
    technologies.push({ name: 'Cloudflare', category: 'CDN/Security', confidence: 'high' });
  }
  
  return technologies;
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
  
  // Calculate accessibility score
  let accessibilityScore = 0;
  
  // Check for accessibility features
  if ($('html').attr('lang')) accessibilityScore += 20;
  if ($('img[alt]').length > 0) accessibilityScore += 15;
  if ($('h1').length === 1) accessibilityScore += 15;
  if ($('h2, h3, h4, h5, h6').length > 0) accessibilityScore += 10;
  if ($('button, input, textarea, select').length > 0) {
    if ($('label').length > 0) accessibilityScore += 10;
  }
  if ($('meta[name="viewport"]').length > 0) accessibilityScore += 20;
  if ($('skip-link, .skip-link, [href="#main"], [href="#content"]').length > 0) accessibilityScore += 10;
  
  // Calculate performance scores (simulated based on HTML analysis)
  let performanceScore = 70; // Base score
  let lcpScore = 70; // Largest Contentful Paint
  let tbtScore = 70; // Total Blocking Time
  
  // Deduct points for performance issues
  const images = $('img');
  const scripts = $('script');
  const stylesheets = $('link[rel="stylesheet"]');
  
  // LCP analysis
  if (images.length > 10) lcpScore -= 20;
  if (scripts.length > 5) lcpScore -= 15;
  if (!$('img[loading="lazy"]').length && images.length > 0) lcpScore -= 10;
  
  // TBT analysis
  if (scripts.length > 10) tbtScore -= 30;
  if ($('script[src*="jquery"]').length > 0) tbtScore -= 10;
  if (stylesheets.length > 5) tbtScore -= 15;
  
  // Performance improvements
  if ($('link[rel="preload"]').length > 0) {
    performanceScore += 10;
    lcpScore += 10;
  }
  if ($('meta[name="viewport"]').length > 0) {
    performanceScore += 10;
  }
  
  // Ensure scores are within bounds
  accessibilityScore = Math.max(0, Math.min(100, accessibilityScore));
  performanceScore = Math.max(0, Math.min(100, performanceScore));
  lcpScore = Math.max(0, Math.min(100, lcpScore));
  tbtScore = Math.max(0, Math.min(100, tbtScore));
  
  // Add accessibility recommendations
  if (!$('html').attr('lang')) {
    recommendations.push({
      type: "error",
      title: "Missing Language Declaration",
      description: "Add a lang attribute to your HTML tag to improve accessibility for screen readers."
    });
  }
  
  if ($('img:not([alt])').length > 0) {
    recommendations.push({
      type: "error",
      title: "Missing Alt Text",
      description: "Add alt attributes to all images for better accessibility and SEO."
    });
  }
  
  if (!$('meta[name="viewport"]').length) {
    recommendations.push({
      type: "error",
      title: "Missing Viewport Meta Tag",
      description: "Add a viewport meta tag to ensure your site is mobile-friendly."
    });
  }
  
  // Add performance recommendations
  if (scripts.length > 5) {
    recommendations.push({
      type: "warning",
      title: "Too Many Scripts",
      description: "Consider reducing the number of JavaScript files to improve page load speed."
    });
  }
  
  if (images.length > 5 && !$('img[loading="lazy"]').length) {
    recommendations.push({
      type: "warning",
      title: "Enable Lazy Loading",
      description: "Add loading=\"lazy\" to images to improve page load performance."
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
  
  // Detect technologies
  const technologies = detectTechnologies(html, url);
  
  return {
    url,
    title,
    description,
    keywords,
    robots,
    openGraph,
    twitterCards,
    score: Math.round(score),
    accessibilityScore: Math.round(accessibilityScore),
    performanceScore: Math.round(performanceScore),
    lcpScore: Math.round(lcpScore),
    tbtScore: Math.round(tbtScore),
    technologies,
    recommendations
  };
}

export async function registerRoutes(app: Express): Promise<Server> {
  
  app.post('/api/analyze-seo', async (req, res) => {
    try {
      const { url: inputUrl } = seoAnalysisRequestSchema.parse(req.body);
      
      // Normalize URL by adding protocol if missing
      const normalizeUrl = (url: string): string => {
        const trimmedUrl = url.trim();
        if (trimmedUrl.startsWith('http://') || trimmedUrl.startsWith('https://')) {
          return trimmedUrl;
        }
        return `https://${trimmedUrl}`;
      };
      
      const url = normalizeUrl(inputUrl);
      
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
        accessibilityScore: analysis.accessibilityScore,
        performanceScore: analysis.performanceScore,
        lcpScore: analysis.lcpScore,
        tbtScore: analysis.tbtScore,
        technologies: analysis.technologies,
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
