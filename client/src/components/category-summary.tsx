import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import type { SeoAnalysisResponse } from "@shared/schema";
import { 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  Info,
  FileText,
  Share2,
  Twitter,
  Eye,
  TrendingUp,
  Zap,
  Clock,
  Users
} from "lucide-react";

interface CategorySummaryProps {
  data: SeoAnalysisResponse;
}

const getScoreColor = (score: number) => {
  if (score >= 80) return "text-green-600";
  if (score >= 60) return "text-yellow-600";
  return "text-red-600";
};

const getProgressColor = (score: number) => {
  if (score >= 80) return "bg-green-500";
  if (score >= 60) return "bg-yellow-500";
  return "bg-red-500";
};

const getScoreIcon = (score: number) => {
  if (score >= 80) return <CheckCircle className="w-5 h-5 text-green-600" />;
  if (score >= 60) return <AlertCircle className="w-5 h-5 text-yellow-600" />;
  return <XCircle className="w-5 h-5 text-red-600" />;
};

const getScoreLabel = (score: number) => {
  if (score >= 80) return "Excellent";
  if (score >= 60) return "Good";
  if (score >= 40) return "Needs Work";
  return "Poor";
};

export default function CategorySummary({ data }: CategorySummaryProps) {
  // Calculate category scores
  const metaTagsScore = (() => {
    let score = 0;
    let total = 0;
    
    // Title
    if (data.title) {
      if (data.title.length >= 50 && data.title.length <= 60) score += 25;
      else if (data.title.length > 0) score += 15;
    }
    total += 25;
    
    // Description
    if (data.description) {
      if (data.description.length >= 150 && data.description.length <= 160) score += 25;
      else if (data.description.length > 0) score += 15;
    }
    total += 25;
    
    // Keywords and robots
    if (data.keywords) score += 25;
    total += 25;
    if (data.robots) score += 25;
    total += 25;
    
    return Math.round((score / total) * 100);
  })();

  const socialMediaScore = (() => {
    let score = 0;
    let total = 0;
    
    // Open Graph
    const ogFields = [data.openGraph.title, data.openGraph.description, data.openGraph.image, data.openGraph.type];
    score += (ogFields.filter(field => field).length / 4) * 50;
    total += 50;
    
    // Twitter Cards
    const twitterFields = [data.twitterCards.card, data.twitterCards.title, data.twitterCards.description, data.twitterCards.image];
    score += (twitterFields.filter(field => field).length / 4) * 50;
    total += 50;
    
    return Math.round((score / total) * 100);
  })();

  const categories = [
    {
      title: "Meta Tags",
      description: "Basic SEO elements like title and description",
      score: metaTagsScore,
      icon: <FileText className="w-5 h-5" />,
      details: [
        { label: "Title Tag", status: data.title ? "✓" : "✗" },
        { label: "Meta Description", status: data.description ? "✓" : "✗" },
        { label: "Keywords", status: data.keywords ? "✓" : "✗" },
        { label: "Robots", status: data.robots ? "✓" : "✗" }
      ]
    },
    {
      title: "Social Media",
      description: "How your site appears when shared",
      score: socialMediaScore,
      icon: <Share2 className="w-5 h-5" />,
      details: [
        { label: "Open Graph", status: data.openGraph.title ? "✓" : "✗" },
        { label: "Twitter Cards", status: data.twitterCards.card ? "✓" : "✗" },
        { label: "Social Images", status: data.openGraph.image ? "✓" : "✗" }
      ]
    },
    {
      title: "Accessibility",
      description: "How easy your site is to use for everyone",
      score: data.accessibilityScore,
      icon: <Users className="w-5 h-5" />,
      details: [
        { label: "Language Declaration", status: data.accessibilityScore >= 20 ? "✓" : "✗" },
        { label: "Alt Text", status: data.accessibilityScore >= 35 ? "✓" : "✗" },
        { label: "Heading Structure", status: data.accessibilityScore >= 50 ? "✓" : "✗" },
        { label: "Mobile Friendly", status: data.accessibilityScore >= 70 ? "✓" : "✗" }
      ]
    },
    {
      title: "Performance",
      description: "How fast your site loads and responds",
      score: data.performanceScore,
      icon: <Zap className="w-5 h-5" />,
      details: [
        { label: "Loads Fast", status: data.lcpScore >= 70 ? "✓" : "✗" },
        { label: "Feels Fast", status: data.tbtScore >= 70 ? "✓" : "✗" },
        { label: "Optimized Assets", status: data.performanceScore >= 80 ? "✓" : "✗" }
      ]
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {categories.map((category, index) => (
        <Card key={index} className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {category.icon}
                <CardTitle className="text-sm font-medium">{category.title}</CardTitle>
              </div>
              {getScoreIcon(category.score)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">{category.description}</p>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className={`text-2xl font-bold ${getScoreColor(category.score)}`}>
                  {category.score}%
                </span>
                <Badge variant="secondary" className="text-xs">
                  {getScoreLabel(category.score)}
                </Badge>
              </div>
              <Progress 
                value={category.score} 
                className="h-2"
                style={{
                  '--progress-background': getProgressColor(category.score)
                } as React.CSSProperties}
              />
              <div className="space-y-1">
                {category.details.map((detail, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">{detail.label}</span>
                    <span className={detail.status === "✓" ? "text-green-600" : "text-red-600"}>
                      {detail.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}