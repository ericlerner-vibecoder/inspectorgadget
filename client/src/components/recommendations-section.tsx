import { Card, CardContent } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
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

  const getSeverityOrder = (type: string) => {
    switch (type) {
      case 'error':
        return 1;
      case 'warning':
        return 2;
      case 'info':
        return 3;
      case 'success':
        return 4;
      default:
        return 5;
    }
  };

  const getSeverityTooltip = (type: string) => {
    switch (type) {
      case 'error':
        return 'Critical Issue - Requires immediate attention to prevent SEO problems';
      case 'warning':
        return 'Warning - Important improvement that should be addressed soon';
      case 'info':
        return 'Suggestion - Optional enhancement to improve SEO performance';
      case 'success':
        return 'Good Practice - This aspect is already optimized';
      default:
        return 'Information - Additional details about your website';
    }
  };

  // Sort recommendations by severity (most severe first)
  const sortedRecommendations = [...data.recommendations].sort((a, b) => 
    getSeverityOrder(a.type) - getSeverityOrder(b.type)
  );

  return (
    <TooltipProvider>
      <Card className="mt-6 sm:mt-8">
        <CardContent className="p-4 sm:p-6">
          <h3 className="text-base sm:text-lg font-inter font-semibold text-gray-900 mb-3 sm:mb-4">
            Recommendations
          </h3>
          <div className="space-y-3 sm:space-y-4">
            {sortedRecommendations.map((recommendation, index) => {
              const Icon = getIcon(recommendation.type);
              return (
                <div key={index} className="flex items-center">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div className={`rounded-full p-2 mr-3 flex-shrink-0 ${getBgColor(recommendation.type)}`}>
                        <Icon className={`h-4 w-4 ${getIconColor(recommendation.type)}`} />
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{getSeverityTooltip(recommendation.type)}</p>
                    </TooltipContent>
                  </Tooltip>
                  <div className="flex-1">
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
    </TooltipProvider>
  );
}
