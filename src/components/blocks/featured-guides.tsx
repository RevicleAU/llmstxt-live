import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Section from "@/components/layout/section";
import { Badge } from "@/components/ui/badge";

const guides = [
  {
    title: "Getting Started with LLMs.txt",
    description: "Learn the basics of implementing LLMs.txt on your Shopify store for better AI discoverability.",
    category: "Beginner",
    readTime: "5 min read"
  },
  {
    title: "Advanced LLMs.txt Optimization",
    description: "Master advanced techniques to maximize your store's visibility in AI-powered searches.",
    category: "Advanced",
    readTime: "8 min read"
  },
  {
    title: "LLMs.txt vs Traditional SEO",
    description: "Understand how LLMs.txt complements and enhances your existing SEO strategy.",
    category: "Strategy",
    readTime: "6 min read"
  },
  {
    title: "Case Studies: Success Stories",
    description: "Real examples of stores that improved their AI discoverability with LLMs.txt.",
    category: "Case Study",
    readTime: "10 min read"
  }
];

export default function FeaturedGuides() {
  return (
    <Section className="py-20 bg-muted/40">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4">Featured Guides</h2>
        <p className="text-lg text-muted-foreground">
          Master the art of AI discoverability with our comprehensive guides
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {guides.map((guide, index) => (
          <Card key={index} className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <Badge variant="secondary" className="text-xs">
                  {guide.category}
                </Badge>
                <span className="text-xs text-muted-foreground">
                  {guide.readTime}
                </span>
              </div>
              <CardTitle className="text-lg">{guide.title}</CardTitle>
              <CardDescription className="text-sm">
                {guide.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <Button variant="outline" size="sm" className="w-full">
                Read Guide
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
