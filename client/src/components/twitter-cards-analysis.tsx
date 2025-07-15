import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, XCircle } from "lucide-react";
import { type SeoAnalysisResponse } from "@shared/schema";

interface TwitterCardsAnalysisProps {
  data: SeoAnalysisResponse;
}

export default function TwitterCardsAnalysis({ data }: TwitterCardsAnalysisProps) {
  const twitterTags = [
    { key: 'card', value: data.twitterCards.card, label: 'twitter:card' },
    { key: 'title', value: data.twitterCards.title, label: 'twitter:title' },
    { key: 'description', value: data.twitterCards.description, label: 'twitter:description' },
    { key: 'image', value: data.twitterCards.image, label: 'twitter:image' },
    { key: 'creator', value: data.twitterCards.creator, label: 'twitter:creator' },
    { key: 'site', value: data.twitterCards.site, label: 'twitter:site' },
  ];

  const getIcon = (value: string | null) => {
    if (value) return CheckCircle;
    return XCircle;
  };

  const getIconColor = (value: string | null) => {
    if (value) return "text-success";
    return "text-error";
  };

  return (
    <Card>
      <CardContent className="p-4 sm:p-6">
        <h3 className="text-base sm:text-lg font-inter font-semibold text-gray-900 mb-3 sm:mb-4">
          Twitter Cards
        </h3>
        <div className="space-y-3 sm:space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {twitterTags.map((tag) => {
              const Icon = getIcon(tag.value);
              return (
                <div key={tag.key} className="flex items-center">
                  <Icon className={`h-4 w-4 mr-2 ${getIconColor(tag.value)}`} />
                  <span className="text-sm">{tag.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
