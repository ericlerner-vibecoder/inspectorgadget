import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle, XCircle, CheckCircle, Info } from "lucide-react";
import { type SeoAnalysisResponse } from "@shared/schema";

interface RecommendationsSectionProps {
  data: SeoAnalysisResponse;
}

export default function RecommendationsSection({ data }: RecommendationsSectionProps) {
  const getIcon = (type: string) => {
    switch (type) {
      case 'error':
        return XCircle;
      case 'warning':
        return AlertTriangle;
      case 'success':
        return CheckCircle;
      default:
        return Info;
    }
  };

  const getIconColor = (type: string) => {
    switch (type) {
      case 'error':
        return 'text-error';
      case 'warning':
        return 'text-warning';
      case 'success':
        return 'text-success';
      default:
        return 'text-info';
    }
  };

  const getBgColor = (type: string) => {
    switch (type) {
      case 'error':
        return 'bg-error/10';
      case 'warning':
        return 'bg-warning/10';
      case 'success':
        return 'bg-success/10';
      default:
        return 'bg-blue-50';
    }
  };

  return (
    <Card className="mt-6 sm:mt-8">
      <CardContent className="p-4 sm:p-6">
        <h3 className="text-base sm:text-lg font-inter font-semibold text-gray-900 mb-3 sm:mb-4">
          Recommendations
        </h3>
        <div className="space-y-3 sm:space-y-4">
          {data.recommendations.map((recommendation, index) => {
            const Icon = getIcon(recommendation.type);
            return (
              <div key={index} className="flex items-start">
                <div className={`rounded-full p-2 mr-3 ${getBgColor(recommendation.type)}`}>
                  <Icon className={`h-4 w-4 ${getIconColor(recommendation.type)}`} />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-1">
                    {recommendation.title}
                  </h4>
                  <p className="text-sm text-gray-600">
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
