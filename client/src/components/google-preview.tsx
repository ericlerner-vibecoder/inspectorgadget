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
      <CardContent className="p-4 sm:p-6">
        <h3 className="text-base sm:text-lg font-inter font-semibold text-gray-900 mb-3 sm:mb-4">
          Google Search Preview
        </h3>
        <div className="border border-gray-200 rounded-lg p-3 sm:p-4">
          <div className="flex items-center text-xs sm:text-sm text-gray-600 mb-2">
            <Globe className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2 flex-shrink-0" />
            <span className="break-all truncate">{displayUrl}</span>
          </div>
          <h4 className="text-base sm:text-lg text-blue-600 hover:underline cursor-pointer mb-2 break-words">
            {displayTitle}
          </h4>
          <p className="text-xs sm:text-sm text-gray-600 break-words">
            {displayDescription}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
