import { useState } from "react";
import { Search, Download, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useQuery } from "@tanstack/react-query";
import { type SeoAnalysisResponse } from "@shared/schema";
import UrlInputSection from "@/components/url-input-section";
import SeoOverview from "@/components/seo-overview";
import MetaTagsAnalysis from "@/components/meta-tags-analysis";
import OpenGraphAnalysis from "@/components/open-graph-analysis";
import TwitterCardsAnalysis from "@/components/twitter-cards-analysis";
import GooglePreview from "@/components/google-preview";
import FacebookPreview from "@/components/facebook-preview";
import TwitterPreview from "@/components/twitter-preview";
import LinkedInPreview from "@/components/linkedin-preview";
import RecommendationsSection from "@/components/recommendations-section";
import TechnologyStack from "@/components/technology-stack";
import SEODashboard from "@/components/seo-dashboard";
import SEOHelp from "@/components/seo-help";
import LoadingState from "@/components/loading-state";
import { useToast } from "@/hooks/use-toast";

export default function SeoAnalyzer() {
  const [analysisData, setAnalysisData] = useState<SeoAnalysisResponse | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const { toast } = useToast();

  const handleAnalyze = async (url: string) => {
    setIsAnalyzing(true);
    try {
      const response = await fetch('/api/analyze-seo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to analyze website');
      }

      const data = await response.json();
      setAnalysisData(data);
      toast({
        title: "Analysis Complete",
        description: `Website inspection completed for ${url}`,
      });
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: error instanceof Error ? error.message : "Failed to inspect website",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleExport = () => {
    if (!analysisData) return;
    
    const exportData = {
      url: analysisData.url,
      score: analysisData.score,
      title: analysisData.title,
      description: analysisData.description,
      recommendations: analysisData.recommendations,
      timestamp: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `website-inspection-${new URL(analysisData.url).hostname}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen">
      {/* Header - Eric Lerner Style */}
      <header className="portfolio-card border-b-0 rounded-none" role="banner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center min-w-0 flex-1">
              <div className="flex-shrink-0">
                <div className="p-3 bg-primary/10 rounded-xl border border-primary/20" role="img" aria-label="Inspector Gadget search icon">
                  <Search className="text-primary text-xl" aria-hidden="true" />
                </div>
              </div>
              <div className="ml-4 min-w-0">
                <h1 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
                  Website Inspector Gadget
                </h1>
                <p className="text-sm sm:text-base text-muted-foreground mt-1">
                  Comprehensive Website Analysis & Optimization
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button 
                variant="ghost" 
                size="icon" 
                className="hidden sm:inline-flex text-muted-foreground hover:text-foreground"
                aria-label="Help and documentation"
              >
                <HelpCircle className="h-5 w-5" aria-hidden="true" />
              </Button>
              <Button 
                onClick={handleExport} 
                disabled={!analysisData} 
                size="sm" 
                className="text-xs sm:text-sm"
                variant="outline"
                aria-label={analysisData ? "Export analysis report as JSON" : "Export report (analysis required)"}
              >
                <Download className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" aria-hidden="true" />
                <span className="hidden sm:inline">Export Report</span>
                <span className="sm:hidden">Export</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main id="main-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" role="main">
        {/* Welcome Banner - Eric Lerner Style */}
        {!analysisData && !isAnalyzing && (
          <div className="text-center mb-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 tracking-tight">
                Analyze & Optimize
                <br />
                <span className="metric-highlight">Website Performance</span>
              </h2>
              <p className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed">
                Complete website inspection with SEO analysis, performance insights, and social media optimization. 
                Get detailed technical analysis and actionable recommendations to improve your site.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm" role="list" aria-label="Key features">
                <div className="portfolio-card p-4 rounded-lg" role="listitem">
                  <div className="w-3 h-3 bg-primary rounded-full mx-auto mb-2" role="img" aria-label="Meta tags feature indicator"></div>
                  <span className="text-foreground font-medium">Meta Tags Analysis</span>
                </div>
                <div className="portfolio-card p-4 rounded-lg" role="listitem">
                  <div className="w-3 h-3 bg-success rounded-full mx-auto mb-2" role="img" aria-label="Social media feature indicator"></div>
                  <span className="text-foreground font-medium">Social Media Preview</span>
                </div>
                <div className="portfolio-card p-4 rounded-lg" role="listitem">
                  <div className="w-3 h-3 bg-warning rounded-full mx-auto mb-2" role="img" aria-label="Performance feature indicator"></div>
                  <span className="text-foreground font-medium">Performance Metrics</span>
                </div>
                <div className="portfolio-card p-4 rounded-lg" role="listitem">
                  <div className="w-3 h-3 bg-tech rounded-full mx-auto mb-2" role="img" aria-label="Technology detection feature indicator"></div>
                  <span className="text-foreground font-medium">Technology Detection</span>
                </div>
              </div>
            </div>
          </div>
        )}
        
        <UrlInputSection onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />
        
        {isAnalyzing && <LoadingState />}
        
        {analysisData && !isAnalyzing && (
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-5 mb-6" role="tablist" aria-label="Analysis sections">
              <TabsTrigger value="dashboard" role="tab" aria-controls="dashboard-panel">Dashboard</TabsTrigger>
              <TabsTrigger value="analysis" role="tab" aria-controls="analysis-panel">Analysis</TabsTrigger>
              <TabsTrigger value="previews" role="tab" aria-controls="previews-panel">Previews</TabsTrigger>
              <TabsTrigger value="recommendations" role="tab" aria-controls="actions-panel">Actions</TabsTrigger>
              <TabsTrigger value="help" role="tab" aria-controls="help-panel">Help</TabsTrigger>
            </TabsList>
            
            <TabsContent value="dashboard" role="tabpanel" id="dashboard-panel" aria-labelledby="dashboard-tab">
              <SEODashboard 
                data={analysisData} 
                onNavigateToRecommendations={() => setActiveTab("recommendations")}
                onNavigateToAnalysis={() => setActiveTab("analysis")}
                onNavigateToTechnologies={() => setActiveTab("analysis")}
              />
            </TabsContent>
            
            <TabsContent value="analysis" role="tabpanel" id="analysis-panel" aria-labelledby="analysis-tab">
              <div className="space-y-4 sm:space-y-6">
                <SeoOverview data={analysisData} />
                <MetaTagsAnalysis data={analysisData} />
                <OpenGraphAnalysis data={analysisData} />
                <TwitterCardsAnalysis data={analysisData} />
                <TechnologyStack data={analysisData} />
              </div>
            </TabsContent>
            
            <TabsContent value="previews" role="tabpanel" id="previews-panel" aria-labelledby="previews-tab">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                <GooglePreview data={analysisData} />
                <FacebookPreview data={analysisData} />
                <TwitterPreview data={analysisData} />
                <LinkedInPreview data={analysisData} />
              </div>
            </TabsContent>
            
            <TabsContent value="recommendations" role="tabpanel" id="actions-panel" aria-labelledby="actions-tab">
              <RecommendationsSection data={analysisData} />
            </TabsContent>
            
            <TabsContent value="help" role="tabpanel" id="help-panel" aria-labelledby="help-tab">
              <SEOHelp />
            </TabsContent>
          </Tabs>
        )}
        
        {!analysisData && !isAnalyzing && (
          <div className="mt-12">
            <SEOHelp />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-800 border-t mt-16" role="contentinfo">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
                <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                  <Search className="text-blue-600 text-xl" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Inspector Gadget</h3>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Helping websites improve their search engine visibility and user experience.
              </p>
            </div>
            <div className="text-center">
              <h4 className="font-medium text-gray-900 dark:text-white mb-4">What We Analyze</h4>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>Meta tags and descriptions</li>
                <li>Social media optimization</li>
                <li>Performance metrics</li>
                <li>Accessibility features</li>
              </ul>
            </div>
            <div className="text-center md:text-right">
              <h4 className="font-medium text-gray-900 dark:text-white mb-4">Features</h4>
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li>Real-time analysis</li>
                <li>Visual previews</li>
                <li>Technology detection</li>
                <li>Actionable recommendations</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 dark:border-gray-700 mt-8 pt-8 text-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              © 2025 Inspector Gadget. Built for better web experiences.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
