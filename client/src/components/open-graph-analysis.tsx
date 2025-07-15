import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, XCircle, AlertTriangle } from "lucide-react";
import { type SeoAnalysisResponse } from "@shared/schema";

interface OpenGraphAnalysisProps {
  data: SeoAnalysisResponse;
}

export default function OpenGraphAnalysis({ data }: OpenGraphAnalysisProps) {
  const ogTags = [
    { key: 'title', value: data.openGraph.title, label: 'og:title' },
    { key: 'description', value: data.openGraph.description, label: 'og:description' },
    { key: 'image', value: data.openGraph.image, label: 'og:image' },
    { key: 'url', value: data.openGraph.url, label: 'og:url' },
    { key: 'type', value: data.openGraph.type, label: 'og:type' },
    { key: 'siteName', value: data.openGraph.siteName, label: 'og:site_name' },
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
          Open Graph Tags
        </h3>
        <div className="space-y-3 sm:space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {ogTags.map((tag) => {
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
