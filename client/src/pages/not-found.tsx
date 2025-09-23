import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import SEOHead from "@/components/SEOHead";

export default function NotFound() {
  return (
    <>
      <SEOHead 
        title="404 Page Not Found"
        description="The page you're looking for doesn't exist - browse our golf cart inventory and services at Bayville Golf Carts. Call 1-844-844-6638."
        keywords="404 error, page not found, Bayville Golf Carts"
        heroBackgroundImage="/attached_assets/Bayville Golf Carts - Golf Carts In Bayville New Jersey 1_1756238390938.jpeg"
      />
      <div className="min-h-screen w-full flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md mx-4">
        <CardContent className="pt-6">
          <div className="flex mb-4 gap-2">
            <AlertCircle className="h-8 w-8 text-red-500" />
            <h1 className="text-2xl font-bold text-gray-900">404 Page Not Found</h1>
          </div>

          <p className="mt-4 text-sm text-gray-600">
            Did you forget to add the page to the router?
          </p>
        </CardContent>
      </Card>
      </div>
    </>
  );
}
