import { Card, CardContent } from "@/components/ui/card";
import { ImageIcon } from "lucide-react";
import { type SeoAnalysisResponse } from "@shared/schema";

interface LinkedInPreviewProps {
  data: SeoAnalysisResponse;
}

export default function LinkedInPreview({ data }: LinkedInPreviewProps) {
  const displayTitle = data.openGraph.title || data.title || "No title found";
  const displayDomain = new URL(data.url).hostname;
  const hasImage = !!data.openGraph.image;

  return (
    <Card>
      <CardContent className="p-4 sm:p-6">
        <h3 className="text-base sm:text-lg font-inter font-semibold text-gray-900 mb-3 sm:mb-4">
          LinkedIn Preview
        </h3>
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <div className="bg-gray-100 h-24 sm:h-32 flex items-center justify-center">
            {hasImage ? (
              <img 
                src={data.openGraph.image} 
                alt="LinkedIn Preview" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling?.classList.remove('hidden');
                }}
              />
            ) : null}
            <div className={`text-center ${hasImage ? 'hidden' : ''}`}>
              <ImageIcon className="h-6 w-6 text-gray-400 mx-auto mb-1" />
              <p className="text-xs text-gray-500">No image found</p>
            </div>
          </div>
          <div className="p-2 sm:p-3">
            <h4 className="font-medium text-gray-900 text-xs sm:text-sm mb-1 break-words">{displayTitle}</h4>
            <p className="text-xs text-gray-600">{displayDomain}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
