import { MessageCircle, X } from "lucide-react";
import Section from "@/components/layout/section";

export default function BannerNotice() {
  return (
    <Section className="py-8">
      <div className="relative bg-[#443008] border border-[#443008] text-[#E58D00] rounded-lg p-4 flex items-center gap-3">
        <MessageCircle className="h-4 w-4 text-[#E58D00] flex-shrink-0" />
        <div className="flex-1">
          <span className="font-medium">
            Don&apos;t have LLMs.txt on your Shopify store?
          </span>
          {" "}
          <a href="/guide" className="underline hover:no-underline">
            Learn how to get it
          </a>
        </div>
        <button className="text-[#E58D00] hover:text-[#905C04] transition-colors flex-shrink-0">
          <X className="h-4 w-4" />
        </button>
      </div>
    </Section>
  );
}
