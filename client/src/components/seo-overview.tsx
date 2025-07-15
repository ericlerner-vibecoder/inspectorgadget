import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, AlertTriangle, XCircle } from "lucide-react";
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

  const accessibilityScore = data.accessibilityScore || 0;
  const performanceScore = data.performanceScore || 0;
  const lcpScore = data.lcpScore || 0;
  const tbtScore = data.tbtScore || 0;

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

  const getScoreIcon = (score: number) => {
    if (score >= 80) return CheckCircle;
    if (score >= 60) return AlertTriangle;
    return XCircle;
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return "Good";
    if (score >= 60) return "Needs Improvement";
    return "Poor";
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-inter font-semibold text-gray-900">
            SEO Score Overview
          </h3>
          <div className="flex items-center">
            <div className="flex items-center mr-2">
              {(() => {
                const Icon = getScoreIcon(data.score);
                return (
                  <Icon 
                    className={`h-6 w-6 mr-2 ${getScoreColor(data.score)}`}
                    aria-label={`SEO score status: ${getScoreLabel(data.score)}`}
                  />
                );
              })()}
              <div className={`text-2xl font-bold ${getScoreColor(data.score)}`}>
                {data.score}
              </div>
            </div>
            <div className="text-sm text-gray-600">
              <span>/100</span>
              <div className={`text-xs ${getScoreColor(data.score)}`}>
                {getScoreLabel(data.score)}
              </div>
            </div>
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Essential Tags</span>
            <div className="flex items-center">
              <div className="w-20 sm:w-32 bg-gray-200 rounded-full h-2 mr-2">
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
              <div className="w-20 sm:w-32 bg-gray-200 rounded-full h-2 mr-2">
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
              <div className="w-20 sm:w-32 bg-gray-200 rounded-full h-2 mr-2">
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
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Accessibility</span>
            <div className="flex items-center">
              <div className="w-20 sm:w-32 bg-gray-200 rounded-full h-2 mr-2">
                <div 
                  className={`h-2 rounded-full ${getProgressColor(accessibilityScore)}`}
                  style={{ width: `${accessibilityScore}%` }}
                />
              </div>
              <span className={`text-sm ${getScoreColor(accessibilityScore)}`}>
                {Math.round(accessibilityScore)}%
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Performance</span>
            <div className="flex items-center">
              <div className="w-20 sm:w-32 bg-gray-200 rounded-full h-2 mr-2">
                <div 
                  className={`h-2 rounded-full ${getProgressColor(performanceScore)}`}
                  style={{ width: `${performanceScore}%` }}
                />
              </div>
              <span className={`text-sm ${getScoreColor(performanceScore)}`}>
                {Math.round(performanceScore)}%
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Loads Fast (LCP)</span>
            <div className="flex items-center">
              <div className="w-20 sm:w-32 bg-gray-200 rounded-full h-2 mr-2">
                <div 
                  className={`h-2 rounded-full ${getProgressColor(lcpScore)}`}
                  style={{ width: `${lcpScore}%` }}
                />
              </div>
              <span className={`text-sm ${getScoreColor(lcpScore)}`}>
                {Math.round(lcpScore)}%
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Feels Fast (TBT)</span>
            <div className="flex items-center">
              <div className="w-20 sm:w-32 bg-gray-200 rounded-full h-2 mr-2">
                <div 
                  className={`h-2 rounded-full ${getProgressColor(tbtScore)}`}
                  style={{ width: `${tbtScore}%` }}
                />
              </div>
              <span className={`text-sm ${getScoreColor(tbtScore)}`}>
                {Math.round(tbtScore)}%
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
