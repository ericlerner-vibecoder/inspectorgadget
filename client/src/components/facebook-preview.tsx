import { Card, CardContent } from "@/components/ui/card";
import { ImageIcon } from "lucide-react";
import { type SeoAnalysisResponse } from "@shared/schema";

interface FacebookPreviewProps {
  data: SeoAnalysisResponse;
}

export default function FacebookPreview({ data }: FacebookPreviewProps) {
  const displayTitle = data.openGraph.title || data.title || "No title found";
  const displayDescription = data.openGraph.description || data.description || "No description found";
  const displaySiteName = data.openGraph.siteName || new URL(data.url).hostname.toUpperCase();
  const hasImage = !!data.openGraph.image;

  return (
    <Card>
      <CardContent className="p-4 sm:p-6">
        <h3 className="text-base sm:text-lg font-inter font-semibold text-gray-900 mb-3 sm:mb-4">
          Facebook Preview
        </h3>
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <div className="bg-gray-100 h-32 sm:h-48 flex items-center justify-center">
            {hasImage ? (
              <img 
                src={data.openGraph.image} 
                alt="Open Graph" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling?.classList.remove('hidden');
                }}
              />
            ) : null}
            <div className={`text-center ${hasImage ? 'hidden' : ''}`}>
              <ImageIcon className="h-12 w-12 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-500">No og:image found</p>
            </div>
          </div>
          <div className="p-3 sm:p-4">
            <div className="text-xs text-gray-500 mb-1">{displaySiteName}</div>
            <h4 className="font-medium text-gray-900 mb-2 break-words text-sm sm:text-base">{displayTitle}</h4>
            <p className="text-xs sm:text-sm text-gray-600 break-words">{displayDescription}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
