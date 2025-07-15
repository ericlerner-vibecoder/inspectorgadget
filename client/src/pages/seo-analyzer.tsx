import { useState } from "react";
import { Search, Download, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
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
import LoadingState from "@/components/loading-state";
import { useToast } from "@/hooks/use-toast";

export default function SeoAnalyzer() {
  const [analysisData, setAnalysisData] = useState<SeoAnalysisResponse | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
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
        description: `SEO analysis completed for ${url}`,
      });
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: error instanceof Error ? error.message : "Failed to analyze website",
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
    a.download = `seo-analysis-${new URL(analysisData.url).hostname}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center min-w-0 flex-1">
              <div className="flex-shrink-0">
                <Search className="text-primary text-2xl" />
              </div>
              <div className="ml-3 min-w-0">
                <h1 className="text-lg sm:text-xl font-inter font-semibold text-gray-900 truncate">
                  SEO Meta Tag Analyzer
                </h1>
                <p className="text-xs sm:text-sm text-gray-600 hidden sm:block">
                  Analyze and optimize your website's SEO meta tags
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-4">
              <Button variant="ghost" size="icon" className="hidden sm:inline-flex">
                <HelpCircle className="h-5 w-5" />
              </Button>
              <Button onClick={handleExport} disabled={!analysisData} size="sm" className="text-xs sm:text-sm">
                <Download className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Export Report</span>
                <span className="sm:hidden">Export</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <UrlInputSection onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />
        
        {isAnalyzing && <LoadingState />}
        
        {analysisData && !isAnalyzing && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
            {/* Left Column: SEO Analysis */}
            <div className="space-y-4 sm:space-y-6">
              <SeoOverview data={analysisData} />
              <MetaTagsAnalysis data={analysisData} />
              <OpenGraphAnalysis data={analysisData} />
              <TwitterCardsAnalysis data={analysisData} />
            </div>

            {/* Right Column: Previews */}
            <div className="space-y-4 sm:space-y-6">
              <GooglePreview data={analysisData} />
              <FacebookPreview data={analysisData} />
              <TwitterPreview data={analysisData} />
              <LinkedInPreview data={analysisData} />
            </div>
          </div>
        )}
        
        {analysisData && !isAnalyzing && (
          <div className="space-y-4 sm:space-y-6">
            <TechnologyStack data={analysisData} />
            <RecommendationsSection data={analysisData} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-gray-600 text-sm">
              SEO Meta Tag Analyzer - Optimize your website's SEO performance
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
