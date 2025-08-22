import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Section from "@/components/layout/section";

const faqItems = [
  {
    question: "What is llms.txt live?",
    answer: "A public directory showcasing Shopify stores that use the LLMS.TXT format to improve AI discoverability."
  },
  {
    question: "Why does my Shopify store need an LLMs.txt file?",
    answer: "LLMs.txt helps AI tools understand your store structure and products, making you more discoverable in AI-powered searches."
  },
  {
    question: "How does the LLMs.txt app work behind the scenes?",
    answer: "The app automatically generates and maintains your LLMs.txt file, ensuring it stays up-to-date with your store changes."
  },
  {
    question: "Can I control what appears in my LLMs.txt file?",
    answer: "Yes, you have full control over what information is shared with AI tools through customizable settings."
  },
  {
    question: "How do I test if my LLMs.txt file is working correctly?",
    answer: "You can test your LLMs.txt file using our validation tools and see how AI tools interpret your store information."
  },
  {
    question: "Does LLMs.txt replace SEO?",
    answer: "No, LLMs.txt complements your existing SEO efforts by making your store more discoverable to AI tools specifically."
  }
];

export default function FAQ() {
  return (
    <Section className="py-20 bg-muted/40">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
        <p className="text-lg text-muted-foreground">
          Answers to common questions about llms.txt
        </p>
      </div>
      
      <div className="max-w-4xl mx-auto">
        <Accordion type="single" collapsible className="space-y-4">
          {faqItems.map((item, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-6">
              <AccordionTrigger className="text-left font-semibold hover:no-underline">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-4">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  );
}
