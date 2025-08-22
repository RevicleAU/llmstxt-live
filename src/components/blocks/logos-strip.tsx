import Section from "@/components/layout/section";

const aiLogos = [
  { name: "ChatGPT", icon: "🤖" },
  { name: "Claude", icon: "💬" },
  { name: "Perplexity", icon: "🔍" },
  { name: "Grok", icon: "🚀" },
  { name: "Google AI", icon: "🌐" }
];

export default function LogosStrip() {
  return (
    <Section className="py-12">
      <div className="text-center">
        <p className="text-sm text-muted-foreground mb-6">
          Trusted by leading AI platforms
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-12">
          {aiLogos.map((logo, index) => (
            <div key={index} className="flex flex-col items-center gap-2">
              <div className="text-3xl sm:text-4xl">{logo.icon}</div>
              <span className="text-sm font-medium text-muted-foreground">
                {logo.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
