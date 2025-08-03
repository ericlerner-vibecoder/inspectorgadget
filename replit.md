# Website Inspector Gadget - Full Stack Web Application

## Overview

This is a full-stack web application built as a comprehensive website inspection tool. The application allows users to input a website URL and receive detailed website analysis including SEO insights, meta tags analysis, Open Graph data, Twitter Cards, accessibility metrics, performance scores, technology detection, and visual previews of how the website appears on different platforms (Google, Facebook, Twitter, LinkedIn). The app features Eric Lerner's portfolio-inspired branding with a dark theme, professional aesthetic, and bold typography for metric displays.

## Recent Updates (January 2025)

✓ **Updated branding**: Changed all references from "SEO Analyzer" to "Inspector Gadget"
✓ **Updated copyright**: Changed footer copyright year to 2025
✓ **SEO Optimization**: Enhanced the site itself for maximum search engine visibility:
  - Complete meta tags (title, description, keywords, author, robots)
  - Open Graph tags for social media sharing
  - Twitter Card meta tags
  - LinkedIn-optimized meta tags
  - Structured data (Schema.org JSON-LD)
  - Canonical URLs and favicon
  - Created robots.txt and sitemap.xml
✓ **Accessibility Enhancement**: Added comprehensive accessibility features:
  - ARIA labels and roles throughout the interface
  - Screen reader support with semantic HTML
  - Skip-to-content link for keyboard navigation
  - Focus indicators and reduced motion support
  - High contrast mode compatibility
✓ **Performance Optimizations**: 
  - Font preconnection for faster loading
  - Optimized viewport settings
  - Proper semantic HTML structure

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript
- **UI Framework**: Radix UI components with shadcn/ui styling system
- **Styling**: Tailwind CSS with CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state
- **Routing**: Wouter for client-side routing
- **Form Handling**: React Hook Form with Zod validation
- **Build Tool**: Vite for development and build processes

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Runtime**: Node.js with ES modules
- **Data Validation**: Zod schemas for request/response validation
- **Web Scraping**: Cheerio for HTML parsing and analysis
- **Storage**: In-memory storage with interface for future database integration

### Data Storage Solutions
- **Current**: PostgreSQL database with Neon Database hosting
- **Implementation**: DatabaseStorage class implementing IStorage interface
- **Database Schema**: Drizzle ORM configured for PostgreSQL with Neon database
- **Migration Support**: Drizzle-kit for schema migrations
- **Database Operations**: Full CRUD operations for SEO analysis data

## Key Components

### Frontend Components
1. **Visual Dashboard Components**:
   - `SEODashboard`: Main dashboard with hero section, quick stats, and priority actions
   - `CategorySummary`: Visual category summaries with progress bars and scores
   - `SEOHelp`: Comprehensive help section with FAQ, scoring guide, and SEO tips
   - Modern tabbed interface for easy navigation between different analysis views

2. **Website Analysis Components**:
   - `SeoOverview`: Displays overall website scores, accessibility, and performance metrics with mobile-responsive design
   - `MetaTagsAnalysis`: Shows status of title, description, keywords, robots with accessibility improvements
   - `OpenGraphAnalysis`: Analyzes Open Graph meta tags
   - `TwitterCardsAnalysis`: Checks Twitter Card implementation
   - `TechnologyStack`: Displays detected technologies with confidence levels and categorization
   - `RecommendationsSection`: Provides actionable website optimization recommendations

3. **Preview Components**:
   - `GooglePreview`: Shows how the page appears in Google search results
   - `FacebookPreview`: Displays Facebook share preview
   - `TwitterPreview`: Shows Twitter card preview
   - `LinkedInPreview`: Displays LinkedIn share preview
   - All preview components are fully mobile responsive

4. **Utility Components**:
   - `UrlInputSection`: URL input form with validation and mobile-responsive design
   - `LoadingState`: Loading indicator during analysis
   - Complete shadcn/ui component library with accessibility enhancements

### Backend Components
1. **API Routes**: RESTful endpoints for website inspection and analysis
2. **Website Inspector**: Core logic for extracting and analyzing website data including meta tags, performance, and technology stack
3. **Platform-Specific Fetching**: Specialized fetchers for Shopify and Demandware/Salesforce Commerce Cloud sites with custom headers, timeouts, and retry logic
4. **Data Models**: Zod schemas for type safety and validation
5. **Storage Layer**: DatabaseStorage class with PostgreSQL persistence
6. **Database Layer**: Drizzle ORM with Neon PostgreSQL database

## Data Flow

1. **User Input**: User enters website URL through the frontend form
2. **API Request**: Frontend sends POST request to `/api/analyze-seo`
3. **Platform Detection**: System detects if the target URL is a Shopify or Demandware/SFCC site for specialized handling
4. **Website Fetching**: Backend fetches the target website's HTML using platform-specific strategies with custom headers, timeouts, and retry mechanisms
5. **Website Analysis**: Cheerio parses HTML and extracts meta tags, Open Graph data, Twitter Cards, accessibility features, performance indicators, and technology stack
5. **Scoring System**: Calculates website scores including SEO, accessibility, and performance metrics (LCP, TBT)
6. **Recommendation Generation**: System generates actionable recommendations for website optimization, accessibility, and performance
7. **Data Storage**: Inspection results stored in PostgreSQL database with full persistence
8. **Response**: Structured inspection data returned to frontend
9. **UI Rendering**: Frontend displays inspection results, previews, and recommendations in Eric Lerner's portfolio-inspired design

## External Dependencies

### Frontend Dependencies
- **UI Components**: Radix UI primitives for accessible components
- **Styling**: Tailwind CSS for utility-first styling
- **Icons**: Lucide React for consistent iconography
- **Date Handling**: date-fns for date formatting
- **HTTP Client**: Native fetch API with React Query wrapper

### Backend Dependencies
- **Web Scraping**: Cheerio for server-side HTML parsing
- **Database**: Neon Database (PostgreSQL) with Drizzle ORM
- **Session Management**: connect-pg-simple for PostgreSQL sessions
- **Development**: tsx for TypeScript execution, esbuild for production builds

## Deployment Strategy

### Development Environment
- **Frontend**: Vite development server with HMR
- **Backend**: tsx with automatic reload on changes
- **Database**: Drizzle push for schema synchronization
- **Integration**: Unified development experience through single command

### Production Build
- **Frontend**: Vite production build to `dist/public`
- **Backend**: esbuild bundle to `dist/index.js`
- **Static Assets**: Served through Express static middleware
- **Database**: Drizzle migrations for schema management

### Environment Configuration
- **Database**: PostgreSQL via DATABASE_URL environment variable
- **Build Process**: Automatic frontend/backend coordination
- **Asset Handling**: Optimized static asset serving in production

### Key Architectural Decisions

1. **Monorepo Structure**: Single repository with `client/`, `server/`, and `shared/` directories for better code organization and type sharing

2. **Type Safety**: Full TypeScript implementation with shared schemas between frontend and backend using Zod

3. **Component Architecture**: Modular React components with clear separation of concerns and reusable UI components

4. **Storage Abstraction**: Interface-based storage layer allowing easy transition from in-memory to database storage

5. **SEO Analysis Engine**: Comprehensive analysis covering essential SEO elements with scoring and recommendations

6. **Real-time Previews**: Visual representations of how content appears across different platforms

7. **Responsive Design**: Mobile-first approach with Tailwind CSS and responsive components

The application is designed to be easily extensible, maintainable, and ready for production deployment with minimal configuration changes.