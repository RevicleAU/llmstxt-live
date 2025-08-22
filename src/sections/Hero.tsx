import Section from "@/components/layout/section"
import Container from "@/components/layout/container"
import { Button } from "@/components/ui/button"

export default function HeroSection() {
  return (
    <Section className="bg-black">
      <Container>
        <div className="mx-auto max-w-3xl pt-20 pb-16 text-center">
          <h1 className="text-[48px] leading-[48px] font-semibold tracking-tight text-white">
            Welcome to llms.txt live
          </h1>

          <p className="mt-4 mx-auto max-w-[720px] text-[18px] leading-[28px] text-zinc-400">
            A public directory of Shopify stores using the LLMS.TXT format — built on the official
            llmstxt.org standard to help AI tools better understand and surface your store.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4">
            <Button
              size="lg"
              className="h-12 px-6 rounded-md text-base font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] whitespace-nowrap"
            >
              Submit Your llms.txt
            </Button>

            <div className="text-sm text-zinc-400">
              <span>Not ready for AI searches? – </span>
              <a
                href="#"
                className="text-blue-400 underline underline-offset-4 text-zinc-300 hover:no-underline"
              >
                Learn how to get your LLMs.txt file for your Shopify store
              </a>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
