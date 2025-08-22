import Link from "next/link";

export function Navbar() {
  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <span className="text-xl font-bold">llmstxt.live</span>
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link 
                href="/" 
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Home
              </Link>
              <Link 
                href="/stores" 
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Stores
              </Link>
              <Link 
                href="/submit" 
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Submit
              </Link>
              <Link 
                href="/guide" 
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Guide
              </Link>
              <Link 
                href="/app" 
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                App
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
