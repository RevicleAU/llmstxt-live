import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowUpDown } from "lucide-react";
import Section from "@/components/layout/section";



const stores = [
  { name: "Meka Sensory Play", website: "https://mekasensoryplay.com", items: 42, team: 3 },
  { name: "Example Shop", website: "https://example.com", items: 18, team: 2 },
];

export default function FeaturedStores() {
  return (
    <Section className="py-20 bg-gray-900">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-white">Featured Shopify stores</h2>
        <Button variant="link" asChild className="text-blue-400 hover:text-blue-300 p-0 h-auto">
          <a href="/stores" className="flex items-center gap-1">
            View all
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </Button>
      </div>
      
      <div className="bg-gray-800 border border-purple-500/20 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableCaption>A list of featured Shopify stores with their product counts and team sizes.</TableCaption>
            <TableHeader>
              <TableRow className="border-gray-700 bg-gray-700 hover:bg-gray-700">
                <TableHead className="text-white font-medium">
                  <Button variant="ghost" className="h-auto p-0 text-white hover:bg-gray-600">
                    Store name
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead className="text-white font-medium">Website</TableHead>
                <TableHead className="text-white font-medium">
                  <Button variant="ghost" className="h-auto p-0 text-white hover:bg-gray-600">
                    Items
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead className="text-white font-medium">
                  <Button variant="ghost" className="h-auto p-0 text-white hover:bg-gray-600">
                    Team
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {stores.map((store, index) => (
                <TableRow key={index} className="border-gray-700 hover:bg-gray-800">
                  <TableCell className="font-medium text-white">{store.name}</TableCell>
                  <TableCell className="text-white">
                    <a href={store.website} className="text-blue-400 hover:text-blue-300 underline">
                      {store.website}
                    </a>
                  </TableCell>
                  <TableCell className="text-white">{store.items}</TableCell>
                  <TableCell className="text-white">{store.team}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </Section>
  );
}
