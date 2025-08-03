import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { SeoAnalysisResponse } from "@shared/schema";
import { Code, Layers, Globe, Server, Palette, Database, BarChart3 } from "lucide-react";

interface TechnologyStackProps {
  data: SeoAnalysisResponse;
}

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'Frontend Framework':
      return <Code className="w-4 h-4" />;
    case 'CSS Framework':
      return <Palette className="w-4 h-4" />;
    case 'JavaScript Library':
      return <Layers className="w-4 h-4" />;
    case 'Website Builder':
      return <Globe className="w-4 h-4" />;
    case 'E-commerce Platform':
      return <Server className="w-4 h-4" />;
    case 'CMS':
      return <Database className="w-4 h-4" />;
    case 'Hosting Platform':
      return <Server className="w-4 h-4" />;
    case 'CDN/Security':
      return <Globe className="w-4 h-4" />;
    case 'Analytics':
      return <BarChart3 className="w-4 h-4" />;
    default:
      return <Code className="w-4 h-4" />;
  }
};

const getConfidenceColor = (confidence: string) => {
  switch (confidence) {
    case 'high':
      return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
    case 'medium':
      return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
    case 'low':
      return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
    default:
      return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
  }
};

export default function TechnologyStack({ data }: TechnologyStackProps) {
  const { technologies } = data;

  if (!technologies || technologies.length === 0) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Code className="w-5 h-5 text-tech" />
            Technology Stack
          </CardTitle>
          <CardDescription>
            Technologies and frameworks detected on this website
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            No technologies detected. This might be a simple HTML site or the technologies are not easily identifiable.
          </p>
        </CardContent>
      </Card>
    );
  }

  // Group technologies by category
  const groupedTechnologies = technologies.reduce((acc, tech) => {
    if (!acc[tech.category]) {
      acc[tech.category] = [];
    }
    acc[tech.category].push(tech);
    return acc;
  }, {} as Record<string, typeof technologies>);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Code className="w-5 h-5 text-tech" />
          Technology Stack
        </CardTitle>
        <CardDescription>
          Technologies and frameworks detected on this website
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {Object.entries(groupedTechnologies).map(([category, techs]) => (
          <div key={category} className="space-y-2">
            <div className="flex items-center gap-2">
              {getCategoryIcon(category)}
              <h4 className="font-medium text-sm">{category}</h4>
            </div>
            <div className="flex flex-wrap gap-2 ml-6">
              {techs.map((tech, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className={`${getConfidenceColor(tech.confidence)} text-xs`}
                >
                  {tech.name}
                  <span className="ml-1 opacity-70">
                    ({tech.confidence})
                  </span>
                </Badge>
              ))}
            </div>
          </div>
        ))}
        
        {technologies.length > 0 && (
          <div className="mt-4 p-3 bg-muted rounded-lg">
            <p className="text-xs text-muted-foreground">
              <strong>Detection confidence:</strong> High (very likely), Medium (probably), Low (possibly)
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}