import { useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

interface UrlInputSectionProps {
  onAnalyze: (url: string) => void;
  isAnalyzing: boolean;
}

export default function UrlInputSection({ onAnalyze, isAnalyzing }: UrlInputSectionProps) {
  const [url, setUrl] = useState("");

  const normalizeUrl = (inputUrl: string): string => {
    const trimmedUrl = inputUrl.trim();
    
    // If URL already has protocol, return as is
    if (trimmedUrl.startsWith('http://') || trimmedUrl.startsWith('https://')) {
      return trimmedUrl;
    }
    
    // Add https:// as default protocol
    return `https://${trimmedUrl}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      const normalizedUrl = normalizeUrl(url);
      onAnalyze(normalizedUrl);
    }
  };

  return (
    <Card className="mb-6 sm:mb-8">
      <CardContent className="p-4 sm:p-6">
        <h2 className="text-base sm:text-lg font-inter font-semibold text-gray-900 mb-3 sm:mb-4">
          Website URL Inspection
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <div className="flex-1">
            <Label htmlFor="url-input" className="block text-sm font-medium text-gray-700 mb-2">
              Enter Website URL
            </Label>
            <Input
              id="url-input"
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="example.com (https:// will be added automatically)"
              required
              className="w-full"
            />
          </div>
          <div className="flex items-end">
            <Button 
              type="submit" 
              disabled={isAnalyzing || !url.trim()}
              className="w-full sm:w-auto"
            >
              <Search className="h-4 w-4 mr-2" />
              {isAnalyzing ? "Inspecting..." : "Inspect"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
