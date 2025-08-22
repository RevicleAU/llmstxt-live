import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GraduationCap } from "lucide-react";
import Section from "@/components/layout/section";

interface Benefit {
  title: string;
  description: string;
  cta: string;
  href: string;
  aiTools?: string[];
}

const benefits: Benefit[] = [
  {
    title: "Reach AI Shoppers First",
    description: "Be visible when customers use AI tools like ChatGPT, Claude, and Perplexity to find products.",
    cta: "Learn How",
    href: "/guide",
    aiTools: ["ChatGPT", "Claude", "Perplexity", "Grok"]
  },
  {
    title: "Boost SEO with Quality Backlinks",
    description: "Every listing includes a verified link to your store to help strengthen your search rankings.",
    cta: "Learn More",
    href: "/guide"
  }
];

export default function WhyListStore() {
  return (
    <Section className="py-20 bg-black">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl font-bold text-white mb-6">
            Why list your Shopify store
          </h2>
          <p className="text-lg text-gray-300 mb-8 leading-relaxed">
            Join the public directory of Shopify stores ready for AI-driven discovery. Your llms.txt file is more than a technical setup — it&apos;s your ticket to being found by the next wave of online shoppers.
          </p>
          <Button 
            variant="outline" 
            size="lg" 
            className="px-8 py-3 border-blue-500 text-white hover:bg-blue-500 hover:text-white"
          >
            Submit Your llms.txt
          </Button>
        </div>
        
        <div className="space-y-8">
          {benefits.map((benefit, index) => (
            <Card key={index} className="bg-gray-800 border-gray-600">
              <CardHeader>
                <CardTitle className="text-xl text-white">
                  {benefit.title}
                </CardTitle>
                <CardDescription className="text-gray-300 text-base">
                  {benefit.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                {benefit.aiTools && (
                  <div className="flex items-center gap-4 mb-4">
                    {benefit.aiTools.map((tool, toolIndex) => (
                      <div key={toolIndex} className="flex flex-col items-center gap-2">
                        <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center text-gray-300 text-xs font-medium">
                          {tool === "ChatGPT" && "🤖"}
                          {tool === "Claude" && "💬"}
                          {tool === "Perplexity" && "🔍"}
                          {tool === "Grok" && "🚀"}
                        </div>
                        <span className="text-xs text-gray-400">{tool}</span>
                      </div>
                    ))}
                  </div>
                )}
                <Button variant="link" asChild className="p-0 text-blue-400 hover:text-blue-300">
                  <a href={benefit.href} className="flex items-center gap-2">
                    <GraduationCap className="h-4 w-4" />
                    {benefit.cta}
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}
