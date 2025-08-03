import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { 
  HelpCircle, 
  Eye, 
  Share2, 
  Users, 
  Zap, 
  Search, 
  Star, 
  Target,
  BookOpen,
  Lightbulb
} from "lucide-react";

export default function SEOHelp() {
  const faqItems = [
    {
      question: "What is SEO and why is it important?",
      answer: "SEO (Search Engine Optimization) is the practice of optimizing your website to rank higher in search engine results like Google. It's important because higher rankings mean more people can find your website, leading to more visitors and potential customers.",
      icon: <Search className="w-5 h-5 text-blue-600" />
    },
    {
      question: "What are meta tags?",
      answer: "Meta tags are snippets of HTML code that describe your page's content. The most important ones are the title tag (what appears in browser tabs and search results) and the meta description (the brief summary shown in search results).",
      icon: <Eye className="w-5 h-5 text-green-600" />
    },
    {
      question: "What are Open Graph tags?",
      answer: "Open Graph tags control how your website appears when shared on social media platforms like Facebook, LinkedIn, and Twitter. They include the title, description, and image that show up in social media posts.",
      icon: <Share2 className="w-5 h-5 text-purple-600" />
    },
    {
      question: "Why does accessibility matter for SEO?",
      answer: "Accessibility ensures your website is usable by people with disabilities. Search engines favor accessible websites because they provide better user experiences. Features like alt text for images also help search engines understand your content.",
      icon: <Users className="w-5 h-5 text-orange-600" />
    },
    {
      question: "How does page speed affect SEO?",
      answer: "Page speed is crucial for SEO because search engines prioritize fast-loading websites. Slow pages lead to higher bounce rates and poor user experience, which can hurt your rankings.",
      icon: <Zap className="w-5 h-5 text-yellow-600" />
    }
  ];

  const scoringGuide = [
    {
      range: "80-100%",
      label: "Excellent",
      color: "bg-green-100 text-green-800",
      description: "Your SEO is in great shape! Keep monitoring and maintaining these high standards."
    },
    {
      range: "60-79%",
      label: "Good", 
      color: "bg-yellow-100 text-yellow-800",
      description: "Solid foundation with room for improvement. Focus on the recommended actions."
    },
    {
      range: "40-59%",
      label: "Needs Work",
      color: "bg-orange-100 text-orange-800", 
      description: "Several areas need attention. Prioritize critical issues first."
    },
    {
      range: "0-39%",
      label: "Poor",
      color: "bg-red-100 text-red-800",
      description: "Critical issues need immediate attention for better search visibility."
    }
  ];

  return (
    <div className="space-y-6">
      {/* Scoring Guide - Moved to top */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5" />
            Understanding Your Scores
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {scoringGuide.map((item, index) => (
              <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <Badge className={item.color}>{item.range}</Badge>
                <div className="flex-1">
                  <div className="font-medium text-sm">{item.label}</div>
                  <div className="text-xs text-muted-foreground">{item.description}</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Getting Started Card - Moved below scoring */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-800 dark:text-blue-200">
            <BookOpen className="w-5 h-5" />
            Getting Started with Website Inspector
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-blue-700 dark:text-blue-300">
            Welcome to website inspection! This tool helps you understand how well your website is optimized for search engines, performance, and accessibility. 
            Here's what you need to know:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="font-medium text-sm">What we analyze:</h4>
              <ul className="text-xs space-y-1 text-blue-600 dark:text-blue-400">
                <li>• Title tags and descriptions</li>
                <li>• Social media optimization</li>
                <li>• Page accessibility</li>
                <li>• Loading speed & web vitals</li>
                <li>• Technology stack</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium text-sm">How to use this tool:</h4>
              <ul className="text-xs space-y-1 text-blue-600 dark:text-blue-400">
                <li>• Enter any website URL</li>
                <li>• Review the dashboard for quick insights</li>
                <li>• Check detailed analysis for specifics</li>
                <li>• Follow the recommended actions</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* FAQ Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5" />
            Frequently Asked Questions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">
                  <div className="flex items-center gap-2">
                    {item.icon}
                    <span className="text-sm">{item.question}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-sm text-muted-foreground pl-7">{item.answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>

      {/* Quick Tips */}
      <Card className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950 border-green-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-green-800 dark:text-green-200">
            <Lightbulb className="w-5 h-5" />
            Quick SEO Tips
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <Star className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-sm">Write unique titles</h4>
                  <p className="text-xs text-muted-foreground">Each page should have a unique, descriptive title (50-60 characters)</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Star className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-sm">Optimize images</h4>
                  <p className="text-xs text-muted-foreground">Always include alt text for images and compress large files</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Star className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-sm">Mobile-friendly design</h4>
                  <p className="text-xs text-muted-foreground">Ensure your site works well on mobile devices</p>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <Star className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-sm">Social media ready</h4>
                  <p className="text-xs text-muted-foreground">Add Open Graph tags for better social sharing</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Star className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-sm">Fast loading</h4>
                  <p className="text-xs text-muted-foreground">Optimize images and minimize code for better performance</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Star className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-sm">Regular monitoring</h4>
                  <p className="text-xs text-muted-foreground">Check your SEO regularly and fix issues promptly</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Web Vitals Guide */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-warning" />
            Web Vitals & Performance Guide
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Web Vitals are essential metrics that measure real-world user experience. Google uses these to rank websites.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-semibold text-sm flex items-center gap-2">
                <Target className="w-4 h-4 text-warning" />
                Core Web Vitals
              </h4>
              <div className="space-y-3">
                <div className="border-l-4 border-warning pl-3">
                  <h5 className="font-medium text-sm">Largest Contentful Paint (LCP)</h5>
                  <p className="text-xs text-muted-foreground">Measures loading performance. Should be under 2.5 seconds.</p>
                </div>
                <div className="border-l-4 border-warning pl-3">
                  <h5 className="font-medium text-sm">Total Blocking Time (TBT)</h5>
                  <p className="text-xs text-muted-foreground">Measures interactivity. Should be under 300ms.</p>
                </div>
                <div className="border-l-4 border-warning pl-3">
                  <h5 className="font-medium text-sm">Cumulative Layout Shift (CLS)</h5>
                  <p className="text-xs text-muted-foreground">Measures visual stability. Should be under 0.1.</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-semibold text-sm flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-warning" />
                Performance Tips
              </h4>
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <Star className="w-4 h-4 text-warning mt-0.5 flex-shrink-0" />
                  <div>
                    <h5 className="font-medium text-sm">Optimize images</h5>
                    <p className="text-xs text-muted-foreground">Use WebP format, compress images, and add proper dimensions</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Star className="w-4 h-4 text-warning mt-0.5 flex-shrink-0" />
                  <div>
                    <h5 className="font-medium text-sm">Minimize JavaScript</h5>
                    <p className="text-xs text-muted-foreground">Remove unused code and defer non-critical scripts</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Star className="w-4 h-4 text-warning mt-0.5 flex-shrink-0" />
                  <div>
                    <h5 className="font-medium text-sm">Use a CDN</h5>
                    <p className="text-xs text-muted-foreground">Serve content from locations closer to your users</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Star className="w-4 h-4 text-warning mt-0.5 flex-shrink-0" />
                  <div>
                    <h5 className="font-medium text-sm">Enable caching</h5>
                    <p className="text-xs text-muted-foreground">Set proper cache headers for static resources</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Accessibility Guide */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-info" />
            Accessibility Best Practices
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Web accessibility ensures your site is usable by everyone, including people with disabilities. It's also important for SEO.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-semibold text-sm flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-info" />
                Essential Guidelines
              </h4>
              <div className="space-y-3">
                <div className="border-l-4 border-info pl-3">
                  <h5 className="font-medium text-sm">Alternative Text</h5>
                  <p className="text-xs text-muted-foreground">Provide alt text for all images that convey information.</p>
                </div>
                <div className="border-l-4 border-info pl-3">
                  <h5 className="font-medium text-sm">Keyboard Navigation</h5>
                  <p className="text-xs text-muted-foreground">Ensure all interactive elements are keyboard accessible.</p>
                </div>
                <div className="border-l-4 border-info pl-3">
                  <h5 className="font-medium text-sm">Color Contrast</h5>
                  <p className="text-xs text-muted-foreground">Use sufficient color contrast (4.5:1 ratio minimum).</p>
                </div>
                <div className="border-l-4 border-info pl-3">
                  <h5 className="font-medium text-sm">Semantic HTML</h5>
                  <p className="text-xs text-muted-foreground">Use proper HTML elements (headings, lists, buttons).</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-semibold text-sm flex items-center gap-2">
                <Target className="w-4 h-4 text-info" />
                Quick Wins
              </h4>
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <Star className="w-4 h-4 text-info mt-0.5 flex-shrink-0" />
                  <div>
                    <h5 className="font-medium text-sm">Add focus indicators</h5>
                    <p className="text-xs text-muted-foreground">Make sure users can see which element has focus</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Star className="w-4 h-4 text-info mt-0.5 flex-shrink-0" />
                  <div>
                    <h5 className="font-medium text-sm">Label form inputs</h5>
                    <p className="text-xs text-muted-foreground">Every form field should have a clear, descriptive label</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Star className="w-4 h-4 text-info mt-0.5 flex-shrink-0" />
                  <div>
                    <h5 className="font-medium text-sm">Use descriptive link text</h5>
                    <p className="text-xs text-muted-foreground">Avoid "click here" - use meaningful text instead</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Star className="w-4 h-4 text-info mt-0.5 flex-shrink-0" />
                  <div>
                    <h5 className="font-medium text-sm">Structure with headings</h5>
                    <p className="text-xs text-muted-foreground">Use H1, H2, H3 etc. in logical order</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-4 p-3 bg-muted rounded-lg">
            <p className="text-xs text-muted-foreground">
              <strong>Pro tip:</strong> Use tools like axe-core, WAVE, or Lighthouse accessibility audit to test your site. Screen readers like NVDA or VoiceOver can help you experience your site as users with disabilities do.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}