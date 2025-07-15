import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { type SeoAnalysisResponse } from "@shared/schema";

interface SeoOverviewProps {
  data: SeoAnalysisResponse;
}

export default function SeoOverview({ data }: SeoOverviewProps) {
  // Calculate individual scores
  const essentialScore = Math.round(
    ((data.title ? 1 : 0) + 
     (data.description ? 1 : 0) + 
     (data.keywords ? 1 : 0) + 
     (data.robots ? 1 : 0) + 1) / 5 * 100
  );

  const ogScore = Math.round(
    ((data.openGraph.title ? 1 : 0) + 
     (data.openGraph.description ? 1 : 0) + 
     (data.openGraph.image ? 1 : 0) + 
     (data.openGraph.url ? 1 : 0) + 
     (data.openGraph.type ? 1 : 0)) / 5 * 100
  );

  const twitterScore = Math.round(
    ((data.twitterCards.card ? 1 : 0) + 
     (data.twitterCards.title ? 1 : 0) + 
     (data.twitterCards.description ? 1 : 0) + 
     (data.twitterCards.image ? 1 : 0) + 
     (data.twitterCards.creator ? 1 : 0)) / 5 * 100
  );

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-success";
    if (score >= 60) return "text-warning";
    return "text-error";
  };

  const getProgressColor = (score: number) => {
    if (score >= 80) return "bg-success";
    if (score >= 60) return "bg-warning";
    return "bg-error";
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-inter font-semibold text-gray-900">
            SEO Score Overview
          </h3>
          <div className="flex items-center">
            <div className={`text-2xl font-bold mr-2 ${getScoreColor(data.score)}`}>
              {data.score}
            </div>
            <span className="text-sm text-gray-600">/100</span>
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Essential Tags</span>
            <div className="flex items-center">
              <div className="w-32 bg-gray-200 rounded-full h-2 mr-2">
                <div 
                  className={`h-2 rounded-full ${getProgressColor(essentialScore)}`}
                  style={{ width: `${essentialScore}%` }}
                />
              </div>
              <span className={`text-sm ${getScoreColor(essentialScore)}`}>
                {Math.round(essentialScore)}%
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Open Graph</span>
            <div className="flex items-center">
              <div className="w-32 bg-gray-200 rounded-full h-2 mr-2">
                <div 
                  className={`h-2 rounded-full ${getProgressColor(ogScore)}`}
                  style={{ width: `${ogScore}%` }}
                />
              </div>
              <span className={`text-sm ${getScoreColor(ogScore)}`}>
                {Math.round(ogScore)}%
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Twitter Cards</span>
            <div className="flex items-center">
              <div className="w-32 bg-gray-200 rounded-full h-2 mr-2">
                <div 
                  className={`h-2 rounded-full ${getProgressColor(twitterScore)}`}
                  style={{ width: `${twitterScore}%` }}
                />
              </div>
              <span className={`text-sm ${getScoreColor(twitterScore)}`}>
                {Math.round(twitterScore)}%
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
