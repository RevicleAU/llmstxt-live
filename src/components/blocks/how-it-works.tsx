import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Section from "@/components/layout/section";

const steps = [
  {
    number: 1,
    title: "Generate your LLMs.txt file",
    description: "Our app automatically creates and maintains your LLMs.txt file, ensuring it stays up-to-date with your store changes."
  },
  {
    number: 2,
    title: "Customize what AI sees",
    description: "You have full control over what information is shared with AI tools through customizable settings and preferences."
  },
  {
    number: 3,
    title: "Be discoverable in AI search",
    description: "AI tools can now find and understand your products, making you more visible in AI-powered searches."
  }
];

export default function HowItWorks() {
  return (
    <Section className="py-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4">How LLMs.txt Works</h2>
        <p className="text-lg text-muted-foreground">
          A simple three-step process to make your store AI-ready
        </p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {steps.map((step, index) => (
          <Card key={index} className="relative">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4">
                <Badge variant="default" className="text-lg px-4 py-2">
                  {step.number}
                </Badge>
              </div>
              <CardTitle className="text-xl">{step.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base text-center">
                {step.description}
              </CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
