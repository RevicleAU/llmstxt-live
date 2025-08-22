import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ExternalLink, Eye } from "lucide-react";

interface Store {
  name: string;
  url: string;
  category: string;
  llmsUrl: string;
  status?: "draft" | "active";
}

interface FeaturedStoresProps {
  stores: Store[];
}

export default function FeaturedStores({ stores }: FeaturedStoresProps) {
  const getStatusBadge = (status?: "draft" | "active") => {
    if (!status) return null;
    
    return (
      <Badge variant={status === "active" ? "default" : "secondary"}>
        {status}
      </Badge>
    );
  };

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto w-full max-w-7xl px-6 md:px-8">
        <div className="text-center space-y-6 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Featured Stores
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover Shopify stores already optimized for AI search
          </p>
        </div>

        {/* Desktop: Table View */}
        <div className="hidden md:block">
          <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Store</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>LLMs.txt</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {stores.map((store, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">
                      <a
                        href={store.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                        aria-label={`Visit ${store.name} store`}
                      >
                        {store.name}
                      </a>
                    </TableCell>
                    <TableCell>{store.category}</TableCell>
                    <TableCell>
                      <a
                        href={store.llmsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline flex items-center gap-1"
                        aria-label={`View LLMs.txt for ${store.name}`}
                      >
                        View
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </TableCell>
                    <TableCell>{getStatusBadge(store.status)}</TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        View Store
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>

        {/* Mobile: Card View */}
        <div className="md:hidden space-y-4">
          {stores.map((store, index) => (
            <Card key={index}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">
                      <a
                        href={store.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                        aria-label={`Visit ${store.name} store`}
                      >
                        {store.name}
                      </a>
                    </CardTitle>
                    <CardDescription className="mt-1">
                      {store.category}
                    </CardDescription>
                  </div>
                  {getStatusBadge(store.status)}
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">LLMs.txt:</span>
                  <a
                    href={store.llmsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline text-sm flex items-center gap-1"
                    aria-label={`View LLMs.txt for ${store.name}`}
                  >
                    View
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
                <Button variant="outline" size="sm" className="w-full">
                  <Eye className="h-4 w-4 mr-2" />
                  View Store
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
