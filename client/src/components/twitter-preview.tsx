import { Card, CardContent } from "@/components/ui/card";
import { ImageIcon } from "lucide-react";
import { type SeoAnalysisResponse } from "@shared/schema";

interface TwitterPreviewProps {
  data: SeoAnalysisResponse;
}

export default function TwitterPreview({ data }: TwitterPreviewProps) {
  const displayTitle = data.twitterCards.title || data.title || "No title found";
  const displayDescription = data.twitterCards.description || data.description || "No description found";
  const displayDomain = new URL(data.url).hostname;
  const hasImage = !!data.twitterCards.image;

  return (
    <Card>
      <CardContent className="p-4 sm:p-6">
        <h3 className="text-base sm:text-lg font-inter font-semibold text-gray-900 mb-3 sm:mb-4">
          Twitter Preview
        </h3>
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <div className="bg-gray-100 h-32 sm:h-40 flex items-center justify-center">
            {hasImage ? (
              <img 
                src={data.twitterCards.image} 
                alt="Twitter Card" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling?.classList.remove('hidden');
                }}
              />
            ) : null}
            <div className={`text-center ${hasImage ? 'hidden' : ''}`}>
              <ImageIcon className="h-8 w-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-500">No twitter:image found</p>
            </div>
          </div>
          <div className="p-3 sm:p-4">
            <h4 className="font-medium text-gray-900 mb-2 break-words text-sm sm:text-base">{displayTitle}</h4>
            <p className="text-xs sm:text-sm text-gray-600 mb-2 break-words">{displayDescription}</p>
            <div className="text-xs text-gray-500">{displayDomain}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
