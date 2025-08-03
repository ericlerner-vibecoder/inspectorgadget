import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { SeoAnalysisResponse } from "@shared/schema";
import { 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  TrendingUp,
  Eye,
  Share2,
  Users,
  Zap,
  Target,
  BarChart3,
  Download,
  ExternalLink
} from "lucide-react";

interface SeoScore {
  score: number;
  label: string;
  color: string;
  description: string;
  icon: React.ReactNode;
}

interface SEODashboardProps {
  data: SeoAnalysisResponse;
  onNavigateToRecommendations?: () => void;
  onNavigateToAnalysis?: () => void;
  onNavigateToTechnologies?: () => void;
}

export default function SEODashboard({ 
  data, 
  onNavigateToRecommendations, 
  onNavigateToAnalysis, 
  onNavigateToTechnologies 
}: SEODashboardProps) {
  const getScoreDetails = (score: number): SeoScore => {
    if (score >= 80) return {
      score,
      label: "Excellent",
      color: "text-green-600",
      description: "Your SEO is in great shape!",
      icon: <CheckCircle className="w-6 h-6 text-green-600" />
    };
    if (score >= 60) return {
      score,
      label: "Good",
      color: "text-yellow-600", 
      description: "Good foundation, room for improvement",
      icon: <AlertCircle className="w-6 h-6 text-yellow-600" />
    };
    if (score >= 40) return {
      score,
      label: "Needs Work",
      color: "text-orange-600",
      description: "Several areas need attention",
      icon: <AlertCircle className="w-6 h-6 text-orange-600" />
    };
    return {
      score,
      label: "Poor",
      color: "text-red-600",
      description: "Critical issues need immediate attention",
      icon: <XCircle className="w-6 h-6 text-red-600" />
    };
  };

  const overallScore = getScoreDetails(data.score);
  const accessibilityScore = getScoreDetails(data.accessibilityScore);
  const performanceScore = getScoreDetails(data.performanceScore);

  // Calculate category scores
  const metaTagsScore = (() => {
    let score = 0;
    if (data.title) score += 25;
    if (data.description) score += 25;
    if (data.keywords) score += 25;
    if (data.robots) score += 25;
    return score;
  })();

  const socialMediaScore = (() => {
    let score = 0;
    const ogFields = [data.openGraph.title, data.openGraph.description, data.openGraph.image];
    const twitterFields = [data.twitterCards.card, data.twitterCards.title, data.twitterCards.image];
    score += (ogFields.filter(field => field).length / 3) * 50;
    score += (twitterFields.filter(field => field).length / 3) * 50;
    return Math.round(score);
  })();

  const criticalIssues = data.recommendations.filter(r => r.type === 'error').length;
  const warnings = data.recommendations.filter(r => r.type === 'warning').length;
  const suggestions = data.recommendations.filter(r => r.type === 'info').length;

  return (
    <div className="space-y-8">
      {/* Hero Section - Eric Lerner Style */}
      <div className="metric-card p-8 rounded-xl">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary/10 rounded-xl border border-primary/20">
                <BarChart3 className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground tracking-tight">Website Inspection Results</h1>
                <p className="text-muted-foreground mt-1">{data.url}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2 mt-4">
              {overallScore.icon}
              <span className="success-metric">
                {overallScore.score}%
              </span>
              <Badge variant="secondary" className="ml-2">
                {overallScore.label}
              </Badge>
            </div>
            <p className="text-muted-foreground">{overallScore.description}</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
            <Button size="sm">
              <ExternalLink className="w-4 h-4 mr-2" />
              View Site
            </Button>
          </div>
        </div>
      </div>

      {/* Key Metrics - Eric Lerner Style */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <button 
          onClick={onNavigateToRecommendations}
          className="metric-card p-6 rounded-xl text-center hover:scale-105 transition-transform cursor-pointer"
        >
          <div className="text-5xl font-bold text-error mb-2">{criticalIssues}</div>
          <div className="text-sm text-muted-foreground font-medium">Critical Issues</div>
        </button>
        <button 
          onClick={onNavigateToRecommendations}
          className="metric-card p-6 rounded-xl text-center hover:scale-105 transition-transform cursor-pointer"
        >
          <div className="text-5xl font-bold text-warning mb-2">{warnings}</div>
          <div className="text-sm text-muted-foreground font-medium">Warnings</div>
        </button>
        <button 
          onClick={onNavigateToRecommendations}
          className="metric-card p-6 rounded-xl text-center hover:scale-105 transition-transform cursor-pointer"
        >
          <div className="text-5xl font-bold text-info mb-2">{suggestions}</div>
          <div className="text-sm text-muted-foreground font-medium">Suggestions</div>
        </button>
        <button 
          onClick={onNavigateToTechnologies}
          className="metric-card p-6 rounded-xl text-center hover:scale-105 transition-transform cursor-pointer"
        >
          <div className="text-5xl font-bold text-tech mb-2">{data.technologies?.length || 0}</div>
          <div className="text-sm text-muted-foreground font-medium">Technologies</div>
        </button>
      </div>

      {/* Category Performance */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <button 
          onClick={onNavigateToAnalysis}
          className="portfolio-card p-6 rounded-xl hover:scale-105 transition-transform cursor-pointer text-left"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Eye className="w-5 h-5 text-primary" />
            </div>
            <h3 className="text-sm font-medium text-foreground">Meta Tags</h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-3xl font-bold metric-highlight">{metaTagsScore}%</span>
              <Badge variant="secondary">
                {metaTagsScore >= 80 ? "Excellent" : metaTagsScore >= 60 ? "Good" : "Needs Work"}
              </Badge>
            </div>
            <Progress value={metaTagsScore} className="h-2" />
            <div className="text-xs text-muted-foreground">
              Foundation for search visibility
            </div>
          </div>
        </button>

        <button 
          onClick={onNavigateToAnalysis}
          className="portfolio-card p-6 rounded-xl hover:scale-105 transition-transform cursor-pointer text-left"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Share2 className="w-5 h-5 text-primary" />
            </div>
            <h3 className="text-sm font-medium text-foreground">Social Media</h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-3xl font-bold metric-highlight">{socialMediaScore}%</span>
              <Badge variant="secondary">
                {socialMediaScore >= 80 ? "Excellent" : socialMediaScore >= 60 ? "Good" : "Needs Work"}
              </Badge>
            </div>
            <Progress value={socialMediaScore} className="h-2" />
            <div className="text-xs text-muted-foreground">
              How your site appears when shared
            </div>
          </div>
        </button>

        <button 
          onClick={onNavigateToAnalysis}
          className="portfolio-card p-6 rounded-xl hover:scale-105 transition-transform cursor-pointer text-left"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Users className="w-5 h-5 text-primary" />
            </div>
            <h3 className="text-sm font-medium text-foreground">Accessibility</h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-3xl font-bold metric-highlight">{accessibilityScore.score}%</span>
              <Badge variant="secondary">{accessibilityScore.label}</Badge>
            </div>
            <Progress value={accessibilityScore.score} className="h-2" />
            <div className="text-xs text-muted-foreground">
              Usability for all users
            </div>
          </div>
        </button>

        <button 
          onClick={onNavigateToAnalysis}
          className="portfolio-card p-6 rounded-xl hover:scale-105 transition-transform cursor-pointer text-left"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Zap className="w-5 h-5 text-primary" />
            </div>
            <h3 className="text-sm font-medium text-foreground">Performance</h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-3xl font-bold metric-highlight">{performanceScore.score}%</span>
              <Badge variant="secondary">{performanceScore.label}</Badge>
            </div>
            <Progress value={performanceScore.score} className="h-2" />
            <div className="text-xs text-muted-foreground">
              Speed and responsiveness
            </div>
          </div>
        </button>
      </div>

      {/* Performance Breakdown */}
      <div className="portfolio-card p-8 rounded-xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-primary/10 rounded-xl">
            <Target className="w-6 h-6 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-foreground">Performance Breakdown</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-lg font-medium text-foreground">Loads Fast (LCP)</span>
              <Badge variant="outline" className="text-lg px-3 py-1">{data.lcpScore}%</Badge>
            </div>
            <Progress value={data.lcpScore} className="h-3" />
            <p className="text-sm text-muted-foreground">
              How quickly the main content loads
            </p>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-lg font-medium text-foreground">Feels Fast (TBT)</span>
              <Badge variant="outline" className="text-lg px-3 py-1">{data.tbtScore}%</Badge>
            </div>
            <Progress value={data.tbtScore} className="h-3" />
            <p className="text-sm text-muted-foreground">
              How responsive the page feels to users
            </p>
          </div>
        </div>
      </div>

      {/* Priority Actions */}
      <div className="metric-card p-8 rounded-xl border border-success/20">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-success/10 rounded-xl">
            <TrendingUp className="w-6 h-6 text-success" />
          </div>
          <h2 className="text-2xl font-bold text-foreground">Priority Actions</h2>
        </div>
        <div className="space-y-4">
          {data.recommendations.slice(0, 3).map((rec, index) => (
            <div key={index} className="flex items-start gap-4 p-4 portfolio-card rounded-lg">
              <div className={`p-2 rounded-full ${
                rec.type === 'error' ? 'bg-error/10' : 
                rec.type === 'warning' ? 'bg-warning/10' : 
                'bg-info/10'
              }`}>
                {rec.type === 'error' ? <XCircle className="w-5 h-5 text-error" /> :
                 rec.type === 'warning' ? <AlertCircle className="w-5 h-5 text-warning" /> :
                 <CheckCircle className="w-5 h-5 text-info" />}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-base text-foreground">{rec.title}</h4>
                <p className="text-sm text-muted-foreground mt-1">{rec.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}