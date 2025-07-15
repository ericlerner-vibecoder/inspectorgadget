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
}

export default function SEODashboard({ data }: SEODashboardProps) {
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
    <div className="space-y-6">
      {/* Hero Section */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 border-blue-200">
        <CardContent className="p-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-full">
                  <BarChart3 className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold">SEO Health Report</h1>
                  <p className="text-muted-foreground">{data.url}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-3">
                {overallScore.icon}
                <span className={`text-3xl font-bold ${overallScore.color}`}>
                  {overallScore.score}%
                </span>
                <Badge variant="secondary" className="ml-2">
                  {overallScore.label}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">{overallScore.description}</p>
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
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="text-center">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-red-600">{criticalIssues}</div>
            <div className="text-sm text-muted-foreground">Critical Issues</div>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-yellow-600">{warnings}</div>
            <div className="text-sm text-muted-foreground">Warnings</div>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-blue-600">{suggestions}</div>
            <div className="text-sm text-muted-foreground">Suggestions</div>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-green-600">{data.technologies?.length || 0}</div>
            <div className="text-sm text-muted-foreground">Technologies</div>
          </CardContent>
        </Card>
      </div>

      {/* Category Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Eye className="w-5 h-5 text-blue-600" />
              <CardTitle className="text-sm">Meta Tags</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-blue-600">{metaTagsScore}%</span>
                <Badge variant="secondary">
                  {metaTagsScore >= 80 ? "Excellent" : metaTagsScore >= 60 ? "Good" : "Needs Work"}
                </Badge>
              </div>
              <Progress value={metaTagsScore} className="h-2" />
              <div className="text-xs text-muted-foreground">
                Foundation for search visibility
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Share2 className="w-5 h-5 text-purple-600" />
              <CardTitle className="text-sm">Social Media</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-purple-600">{socialMediaScore}%</span>
                <Badge variant="secondary">
                  {socialMediaScore >= 80 ? "Excellent" : socialMediaScore >= 60 ? "Good" : "Needs Work"}
                </Badge>
              </div>
              <Progress value={socialMediaScore} className="h-2" />
              <div className="text-xs text-muted-foreground">
                How your site appears when shared
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-green-600" />
              <CardTitle className="text-sm">Accessibility</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className={`text-2xl font-bold ${accessibilityScore.color}`}>
                  {accessibilityScore.score}%
                </span>
                <Badge variant="secondary">{accessibilityScore.label}</Badge>
              </div>
              <Progress value={accessibilityScore.score} className="h-2" />
              <div className="text-xs text-muted-foreground">
                Usability for all users
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-orange-600" />
              <CardTitle className="text-sm">Performance</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className={`text-2xl font-bold ${performanceScore.color}`}>
                  {performanceScore.score}%
                </span>
                <Badge variant="secondary">{performanceScore.label}</Badge>
              </div>
              <Progress value={performanceScore.score} className="h-2" />
              <div className="text-xs text-muted-foreground">
                Speed and responsiveness
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5" />
            Performance Breakdown
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Loads Fast (LCP)</span>
                <Badge variant="outline">{data.lcpScore}%</Badge>
              </div>
              <Progress value={data.lcpScore} className="h-2" />
              <p className="text-xs text-muted-foreground">
                How quickly the main content loads
              </p>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Feels Fast (TBT)</span>
                <Badge variant="outline">{data.tbtScore}%</Badge>
              </div>
              <Progress value={data.tbtScore} className="h-2" />
              <p className="text-xs text-muted-foreground">
                How responsive the page feels to users
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Next Steps */}
      <Card className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950 border-green-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-green-800 dark:text-green-200">
            <TrendingUp className="w-5 h-5" />
            Priority Actions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {data.recommendations.slice(0, 3).map((rec, index) => (
              <div key={index} className="flex items-start gap-3 p-3 bg-white dark:bg-gray-800 rounded-lg">
                <div className={`p-1 rounded-full ${
                  rec.type === 'error' ? 'bg-red-100 dark:bg-red-900' : 
                  rec.type === 'warning' ? 'bg-yellow-100 dark:bg-yellow-900' : 
                  'bg-blue-100 dark:bg-blue-900'
                }`}>
                  {rec.type === 'error' ? <XCircle className="w-4 h-4 text-red-600" /> :
                   rec.type === 'warning' ? <AlertCircle className="w-4 h-4 text-yellow-600" /> :
                   <CheckCircle className="w-4 h-4 text-blue-600" />}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-sm">{rec.title}</h4>
                  <p className="text-xs text-muted-foreground mt-1">{rec.description}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}