import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, AlertTriangle, XCircle } from "lucide-react";
import { type SeoAnalysisResponse } from "@shared/schema";

interface MetaTagsAnalysisProps {
  data: SeoAnalysisResponse;
}

export default function MetaTagsAnalysis({ data }: MetaTagsAnalysisProps) {
  const getTitleStatus = () => {
    if (!data.title) return { status: "error", message: "Missing", icon: XCircle };
    if (data.title.length >= 50 && data.title.length <= 60) 
      return { status: "success", message: "Good", icon: CheckCircle };
    return { status: "warning", message: "Needs Improvement", icon: AlertTriangle };
  };

  const getDescriptionStatus = () => {
    if (!data.description) return { status: "error", message: "Missing", icon: XCircle };
    if (data.description.length >= 150 && data.description.length <= 160) 
      return { status: "success", message: "Good", icon: CheckCircle };
    return { status: "warning", message: "Needs Improvement", icon: AlertTriangle };
  };

  const getKeywordsStatus = () => {
    if (!data.keywords) return { status: "error", message: "Missing", icon: XCircle };
    return { status: "success", message: "Good", icon: CheckCircle };
  };

  const getRobotsStatus = () => {
    if (!data.robots) return { status: "warning", message: "Missing", icon: AlertTriangle };
    return { status: "success", message: "Good", icon: CheckCircle };
  };

  const titleStatus = getTitleStatus();
  const descriptionStatus = getDescriptionStatus();
  const keywordsStatus = getKeywordsStatus();
  const robotsStatus = getRobotsStatus();

  return (
    <Card>
      <CardContent className="p-4 sm:p-6">
        <h3 className="text-base sm:text-lg font-inter font-semibold text-gray-900 mb-3 sm:mb-4">
          Meta Tags Analysis
        </h3>
        <div className="space-y-3 sm:space-y-4">
          {/* Title Tag */}
          <div className={`border-l-4 pl-4 ${
            titleStatus.status === 'success' ? 'border-success' :
            titleStatus.status === 'warning' ? 'border-warning' : 'border-error'
          }`}>
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-gray-900">Title Tag</h4>
              <Badge variant={titleStatus.status === 'success' ? 'default' : 'destructive'}>
                <titleStatus.icon className="h-3 w-3 mr-1" />
                {titleStatus.message}
              </Badge>
            </div>
            <p className="text-sm text-gray-600 mb-2">
              {data.title || "No title tag found"}
            </p>
            <div className="flex items-center text-xs text-gray-500">
              <span className="mr-4">
                Length: {data.title?.length || 0} characters
              </span>
              <span className={
                titleStatus.status === 'success' ? 'text-success' :
                titleStatus.status === 'warning' ? 'text-warning' : 'text-error'
              }>
                {titleStatus.status === 'success' ? '✓ Optimal length (50-60 chars)' :
                 titleStatus.status === 'warning' ? '⚠ Check length (recommended: 50-60 chars)' :
                 '✗ Title tag not found'}
              </span>
            </div>
          </div>

          {/* Meta Description */}
          <div className={`border-l-4 pl-4 ${
            descriptionStatus.status === 'success' ? 'border-success' :
            descriptionStatus.status === 'warning' ? 'border-warning' : 'border-error'
          }`}>
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-gray-900">Meta Description</h4>
              <Badge variant={descriptionStatus.status === 'success' ? 'default' : 'destructive'}>
                <descriptionStatus.icon className="h-3 w-3 mr-1" />
                {descriptionStatus.message}
              </Badge>
            </div>
            <p className="text-sm text-gray-600 mb-2">
              {data.description || "No meta description found"}
            </p>
            <div className="flex items-center text-xs text-gray-500">
              <span className="mr-4">
                Length: {data.description?.length || 0} characters
              </span>
              <span className={
                descriptionStatus.status === 'success' ? 'text-success' :
                descriptionStatus.status === 'warning' ? 'text-warning' : 'text-error'
              }>
                {descriptionStatus.status === 'success' ? '✓ Optimal length (150-160 chars)' :
                 descriptionStatus.status === 'warning' ? '⚠ Check length (recommended: 150-160 chars)' :
                 '✗ Meta description not found'}
              </span>
            </div>
          </div>

          {/* Keywords */}
          <div className={`border-l-4 pl-4 ${
            keywordsStatus.status === 'success' ? 'border-success' : 'border-error'
          }`}>
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-gray-900">Meta Keywords</h4>
              <Badge variant={keywordsStatus.status === 'success' ? 'default' : 'destructive'}>
                <keywordsStatus.icon className="h-3 w-3 mr-1" />
                {keywordsStatus.message}
              </Badge>
            </div>
            <p className="text-sm text-gray-600 mb-2">
              {data.keywords || "No meta keywords found"}
            </p>
            <div className="text-xs text-gray-500">
              <span className={keywordsStatus.status === 'success' ? 'text-success' : 'text-error'}>
                {keywordsStatus.status === 'success' ? '✓ Meta keywords found' : '✗ Meta keywords tag not found'}
              </span>
            </div>
          </div>

          {/* Robots */}
          <div className={`border-l-4 pl-4 ${
            robotsStatus.status === 'success' ? 'border-success' : 'border-warning'
          }`}>
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-gray-900">Robots Meta</h4>
              <Badge variant={robotsStatus.status === 'success' ? 'default' : 'secondary'}>
                <robotsStatus.icon className="h-3 w-3 mr-1" />
                {robotsStatus.message}
              </Badge>
            </div>
            <p className="text-sm text-gray-600 mb-2">
              {data.robots || "No robots meta tag found"}
            </p>
            <div className="text-xs text-gray-500">
              <span className={robotsStatus.status === 'success' ? 'text-success' : 'text-warning'}>
                {robotsStatus.status === 'success' ? '✓ Proper indexing instructions' : '⚠ Consider adding robots meta tag'}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
