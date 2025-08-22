import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Section from "@/components/layout/section";

const highlights = [
  {
    title: "Gives AI models a clean, structured view of your store",
    description: "AI tools can better understand your products without scraping your site."
  },
  {
    title: "Makes it easier for AI to understand your products",
    description: "Structured data helps AI surface your products in relevant searches."
  },
  {
    title: "Updates automatically, only showing what you want buyers to see",
    description: "Keep your AI presence fresh and relevant with automatic updates."
  }
];

export default function GeneratorExplainer() {
  return (
    <Section className="py-20 bg-muted/40">
      <div className="text-center">
        <header className="mx-auto max-w-4xl mb-12">
          <p className="text-primary font-semibold mb-4">MAKE YOUR STORE VISIBLE IN AI SEARCH</p>
          <h2 className="text-4xl font-bold mb-6">Generate LLMs.txt for your Shopify store</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            LLMs.txt complements SEO and helps AI tools like ChatGPT, Claude, and Perplexity discover your products.
          </p>
        </header>
        
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {highlights.map((highlight, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="text-lg">{highlight.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {highlight.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <Button size="lg" className="px-8 py-3">
          Make my Shopify store visible in AI search
        </Button>
        <p className="text-sm text-muted-foreground mt-4">
          No code. No manual setup. Just install and let the app do the work.
        </p>
      </div>
    </Section>
  );
}
