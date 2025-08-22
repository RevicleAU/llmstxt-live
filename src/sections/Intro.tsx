import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface IntroItem {
  title: string;
  description: string;
}

interface IntroProps {
  title: string;
  lead?: string;
  items?: IntroItem[];
}

export default function Intro({ title, lead, items }: IntroProps) {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto w-full max-w-7xl px-6 md:px-8">
        <div className="text-center space-y-6 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            {title}
          </h2>
          {lead && (
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              {lead}
            </p>
          )}
        </div>
        
        {items && items.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item, index) => (
              <Card key={index} className="h-full">
                <CardHeader>
                  <CardTitle className="text-xl">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {item.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
