import { Metadata } from "next";
import Hero from "@/sections/Hero";
import Intro from "@/sections/Intro";
import FeaturedStores from "@/sections/FeaturedStores";

export const metadata: Metadata = {
  title: "llms.txt Live - AI Search Directory for Shopify Stores",
  description: "Discover and list Shopify stores optimized for AI search with the LLMS.TXT format. Join the future of AI-driven product discovery.",
};

const demoStores = [
  {
    name: "Meka Sensory Play",
    url: "https://mekasensoryplay.com",
    category: "Toys & Games",
    llmsUrl: "https://mekasensoryplay.com/llms.txt",
    status: "active" as const,
  },
  {
    name: "Eco Fashion Co",
    url: "https://ecofashionco.com",
    category: "Fashion",
    llmsUrl: "https://ecofashionco.com/llms.txt",
    status: "active" as const,
  },
  {
    name: "Tech Gadgets Hub",
    url: "https://techgadgetshub.com",
    category: "Electronics",
    llmsUrl: "https://techgadgetshub.com/llms.txt",
    status: "active" as const,
  },
  {
    name: "Artisan Coffee",
    url: "https://artisancoffee.com",
    category: "Food & Beverage",
    llmsUrl: "https://artisancoffee.com/llms.txt",
    status: "draft" as const,
  },
  {
    name: "Wellness Essentials",
    url: "https://wellnessessentials.com",
    category: "Health & Beauty",
    llmsUrl: "https://wellnessessentials.com/llms.txt",
    status: "active" as const,
  },
];

const introItems = [
  {
    title: "AI Discovery Ready",
    description: "Your store becomes discoverable in AI-powered searches, reaching customers using ChatGPT, Claude, and other AI tools.",
  },
  {
    title: "Automatic Updates",
    description: "Your LLMs.txt file stays current automatically, reflecting real-time inventory and product changes.",
  },
  {
    title: "SEO Enhancement",
    description: "Improve your search rankings with quality backlinks and structured data that search engines love.",
  },
];

export default function HomePage() {
  return (
    <main>
      <Hero />
      
      <Intro
        title="Why LLMS.TXT matters for your store"
        lead="AI-driven shopping is transforming how customers discover products. Don't get left behind."
        items={introItems}
      />
      
      <FeaturedStores stores={demoStores} />
    </main>
  );
}
