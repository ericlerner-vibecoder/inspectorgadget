import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, XCircle, CheckCircle, Info, AlertCircle } from "lucide-react";
import { type SeoAnalysisResponse } from "@shared/schema";

interface RecommendationsSectionProps {
  data: SeoAnalysisResponse;
}

export default function RecommendationsSection({ data }: RecommendationsSectionProps) {
  const getRecommendationDetails = (type: string) => {
    switch (type) {
      case 'error':
        return {
          icon: XCircle,
          iconColor: 'text-red-600',
          bgColor: 'bg-red-50 border-red-200',
          severityBadge: 'CRITICAL',
          badgeVariant: 'destructive' as const,
          order: 1
        };
      case 'warning':
        return {
          icon: AlertTriangle,
          iconColor: 'text-yellow-600',
          bgColor: 'bg-yellow-50 border-yellow-200',
          severityBadge: 'WARNING',
          badgeVariant: 'secondary' as const,
          order: 2
        };
      case 'info':
        return {
          icon: AlertCircle,
          iconColor: 'text-blue-600',
          bgColor: 'bg-blue-50 border-blue-200',
          severityBadge: 'SUGGESTION',
          badgeVariant: 'outline' as const,
          order: 3
        };
      case 'success':
        return {
          icon: CheckCircle,
          iconColor: 'text-green-600',
          bgColor: 'bg-green-50 border-green-200',
          severityBadge: 'GOOD',
          badgeVariant: 'secondary' as const,
          order: 4
        };
      default:
        return {
          icon: Info,
          iconColor: 'text-gray-600',
          bgColor: 'bg-gray-50 border-gray-200',
          severityBadge: 'INFO',
          badgeVariant: 'outline' as const,
          order: 5
        };
    }
  };

  // Sort recommendations by severity (most severe first)
  const sortedRecommendations = [...data.recommendations].sort((a, b) => 
    getRecommendationDetails(a.type).order - getRecommendationDetails(b.type).order
  );

  return (
    <Card className="mt-6 sm:mt-8">
      <CardContent className="p-4 sm:p-6">
        <h3 className="text-base sm:text-lg font-inter font-semibold text-gray-900 mb-3 sm:mb-4">
          Recommendations
        </h3>
        <div className="space-y-3 sm:space-y-4">
          {sortedRecommendations.map((recommendation, index) => {
            const details = getRecommendationDetails(recommendation.type);
            const Icon = details.icon;
            return (
              <div key={index} className={`p-4 rounded-lg border ${details.bgColor} flex items-start gap-4`}>
                <div className="flex-shrink-0 mt-0.5">
                  <Icon className={`h-5 w-5 ${details.iconColor}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h4 className="font-medium text-gray-900 text-sm sm:text-base">
                      {recommendation.title}
                    </h4>
                    <Badge variant={details.badgeVariant} className="text-xs font-medium flex-shrink-0">
                      {details.severityBadge}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {recommendation.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
