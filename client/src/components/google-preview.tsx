import { Card, CardContent } from "@/components/ui/card";
import { Globe } from "lucide-react";
import { type SeoAnalysisResponse } from "@shared/schema";

interface GooglePreviewProps {
  data: SeoAnalysisResponse;
}

export default function GooglePreview({ data }: GooglePreviewProps) {
  const displayTitle = data.title || "No title found";
  const displayDescription = data.description || "No description found";
  const displayUrl = data.url;

  return (
    <Card>
      <CardContent className="p-6">
        <h3 className="text-lg font-inter font-semibold text-gray-900 mb-4">
          Google Search Preview
        </h3>
        <div className="border border-gray-200 rounded-lg p-4">
          <div className="flex items-center text-sm text-gray-600 mb-2">
            <Globe className="h-4 w-4 mr-2" />
            <span className="break-all">{displayUrl}</span>
          </div>
          <h4 className="text-lg text-blue-600 hover:underline cursor-pointer mb-2 break-words">
            {displayTitle}
          </h4>
          <p className="text-sm text-gray-600 break-words">
            {displayDescription}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
