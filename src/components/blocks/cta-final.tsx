import { Button } from "@/components/ui/button";
import Section from "@/components/layout/section";

export default function CTAFinal() {
  return (
    <Section className="py-24 bg-gradient-to-b from-primary/5 to-transparent">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-3xl font-bold mb-6 sm:text-4xl">
          Don&apos;t let your store fall behind in AI search
        </h2>
        <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-3xl mx-auto">
          AI-driven shopping is on the rise. More customers are using AI tools to discover products, 
          and successful stores are already optimizing for this new search paradigm.
        </p>
        
        <div className="bg-primary/10 border border-primary/20 p-6 rounded-lg mb-8 text-left max-w-2xl mx-auto">
          <p className="text-primary-foreground font-semibold mb-4">
            The good news. You can join them in just a few simple steps. With the LLMs.txt AI Search Optimizer app:
          </p>
          <ul className="space-y-2 text-primary-foreground">
            <li>• Your file is created and kept updated automatically</li>
            <li>• No code or technical setup required</li>
            <li>• You stay in control of what&apos;s shown to AI tools</li>
          </ul>
        </div>
        
        <Button size="lg" className="px-8 py-3">
          Install on Shopify App Store
        </Button>
        <p className="text-sm text-muted-foreground mt-4 mb-2">Free plan available</p>
        <p className="text-xs text-muted-foreground">
                      Be one of the successful Shopify stores already visible in AI-powered searches — don&apos;t get left out.
        </p>
      </div>
    </Section>
  );
}
