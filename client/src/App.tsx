import { Route, Switch } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "@/components/ui/toaster";
import useScrollToTop from "@/hooks/useScrollToTop";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import HomePage from "@/pages/HomePage";
import InventoryPage from "@/pages/InventoryPage";
import RentalsPage from "@/pages/RentalsPage";
import ServicesPage from "@/pages/ServicesPage";
import AboutPage from "@/pages/AboutPage";
import DenagoPage from "@/pages/DenagoPage";
import EvolutionPage from "@/pages/EvolutionPage";
import VehicleDetailPage from "@/pages/VehicleDetailPage";
import ContactPage from "@/pages/ContactPage";
import ThankYouPage from "@/pages/ThankYouPage";
import ShowroomPage from "@/pages/ShowroomPage";
import NotFound from "@/pages/not-found";
import NewInventoryPage from "@/pages/NewInventoryPage";
import NewServicesPage from "@/pages/NewServicesPage";
import NewAboutPage from "@/pages/NewAboutPage";
import EcoImpactPage from "@/pages/EcoImpactPage";
import FinancingPage from "@/pages/FinancingPage";

// Bayville area Pages

// Bayville area Location Pages
import {
  BayvillePage,
  TomsRiverPage,
  BeachwoodPage,
  OceanGatePage,
  PineBeachPage,
  IslandHeightsPage,
  SouthTomsRiverPage,
  SeasideHeightsPage,
  SeasideParkPage,
  LanokaHarborPage,
  BerkeleyShoresPage,
  BarnegatPage,
  LaceyTownshipPage,
  ManchesterTownshipPage,
  OceanTownshipPage,
  LittleEggHarborPage,
  TuckertonPage,
  BarnegatLightPage,
  BeachHavenPage,
  SurfCityPage,
  ShipBottomPage,
  LongBeachTownshipPage,
  StaffordTownshipPage,
  BerkeleyTownshipPage
} from "@/pages/locations/OceanCountyLocationPages";



import { PrivacyPolicyPage } from "@/pages/PrivacyPolicyPage";
import { TermsOfServicePage } from "@/pages/TermsOfServicePage";

// Policy Pages
import TermsConditionsPage from "@/pages/policies/TermsConditionsPage";
import ReturnPolicyPage from "@/pages/policies/ReturnPolicyPage";
import DeliveryPolicyPage from "@/pages/policies/DeliveryPolicyPage";
import RentalPolicyPage from "@/pages/policies/RentalPolicyPage";
import StoragePolicyPage from "@/pages/policies/StoragePolicyPage";
import PublishingPolicyPage from "@/pages/policies/PublishingPolicyPage";
import FeedbackPolicyPage from "@/pages/policies/FeedbackPolicyPage";
import CorrectionsPolicyPage from "@/pages/policies/CorrectionsPolicyPage";
import DiversityPolicyPage from "@/pages/policies/DiversityPolicyPage";
import EthicsPolicyPage from "@/pages/policies/EthicsPolicyPage";
import StaffingReportPage from "@/pages/policies/StaffingReportPage";

// Sussex County Municipality Pages - All 27 location pages created
// Complete coverage of every municipality in Sussex County, Delaware

// Note: Individual vehicle detail pages removed - using dynamic VehicleDetailPage instead

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
});

const fetcher = async (url: string) => {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`HTTP error! status: ${res.status}`);
  }
  return res.json();
};

queryClient.setQueryDefaults(['get'], { queryFn: ({ queryKey }) => fetcher(queryKey[0] as string) });

export default function App() {
  useScrollToTop();

  return (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <main>
          <Switch>
            <Route path="/" component={HomePage} />
            <Route path="/inventory" component={NewInventoryPage} />
            <Route path="/rentals" component={RentalsPage} />
            <Route path="/services" component={NewServicesPage} />
            <Route path="/about" component={NewAboutPage} />
            <Route path="/denago" component={DenagoPage} />
            <Route path="/evolution" component={EvolutionPage} />
            <Route path="/vehicle/:id" component={VehicleDetailPage} />
            <Route path="/vehicles/:id" component={VehicleDetailPage} />
            <Route path="/contact" component={ContactPage} />
            <Route path="/thank-you" component={ThankYouPage} />
            <Route path="/showroom" component={ShowroomPage} />
            <Route path="/financing" component={FinancingPage} />
            <Route path="/eco-impact" component={EcoImpactPage} />
            <Route path="/privacy" component={PrivacyPolicyPage} />
            <Route path="/terms" component={TermsOfServicePage} />
            
            {/* Bayville area Pages */}
            <Route path="/toms-river-golf-carts" component={TomsRiverPage} />
            <Route path="/seaside-heights-golf-carts" component={SeasideHeightsPage} />
            <Route path="/beachwood-golf-carts" component={BeachwoodPage} />

            {/* Policy Pages */}
            <Route path="/policies/terms-conditions" component={TermsConditionsPage} />
            <Route path="/policies/return-policy" component={ReturnPolicyPage} />
            <Route path="/policies/delivery-policy" component={DeliveryPolicyPage} />
            <Route path="/policies/rental-policy" component={RentalPolicyPage} />
            <Route path="/policies/storage-policy" component={StoragePolicyPage} />
            <Route path="/policies/publishing-policy" component={PublishingPolicyPage} />
            <Route path="/policies/feedback-policy" component={FeedbackPolicyPage} />
            <Route path="/policies/corrections-policy" component={CorrectionsPolicyPage} />
            <Route path="/policies/diversity-policy" component={DiversityPolicyPage} />
            <Route path="/policies/ethics-policy" component={EthicsPolicyPage} />
            <Route path="/policies/staffing-report" component={StaffingReportPage} />

            {/* Bayville area Municipality Pages - All 24 locations */}
            <Route path="/bayville-golf-carts" component={BayvillePage} />
            <Route path="/toms-river-golf-carts" component={TomsRiverPage} />
            <Route path="/beachwood-golf-carts" component={BeachwoodPage} />
            <Route path="/ocean-gate-golf-carts" component={OceanGatePage} />
            <Route path="/pine-beach-golf-carts" component={PineBeachPage} />
            <Route path="/island-heights-golf-carts" component={IslandHeightsPage} />
            <Route path="/south-toms-river-golf-carts" component={SouthTomsRiverPage} />
            <Route path="/seaside-heights-golf-carts" component={SeasideHeightsPage} />
            <Route path="/seaside-park-golf-carts" component={SeasideParkPage} />
            <Route path="/lanoka-harbor-golf-carts" component={LanokaHarborPage} />
            <Route path="/berkeley-shores-golf-carts" component={BerkeleyShoresPage} />
            <Route path="/barnegat-golf-carts" component={BarnegatPage} />
            <Route path="/lacey-township-golf-carts" component={LaceyTownshipPage} />
            <Route path="/manchester-township-golf-carts" component={ManchesterTownshipPage} />
            <Route path="/ocean-township-golf-carts" component={OceanTownshipPage} />
            <Route path="/little-egg-harbor-golf-carts" component={LittleEggHarborPage} />
            <Route path="/tuckerton-golf-carts" component={TuckertonPage} />
            <Route path="/barnegat-light-golf-carts" component={BarnegatLightPage} />
            <Route path="/beach-haven-golf-carts" component={BeachHavenPage} />
            <Route path="/surf-city-golf-carts" component={SurfCityPage} />
            <Route path="/ship-bottom-golf-carts" component={ShipBottomPage} />
            <Route path="/long-beach-township-golf-carts" component={LongBeachTownshipPage} />
            <Route path="/stafford-township-golf-carts" component={StaffordTownshipPage} />
            <Route path="/berkeley-township-golf-carts" component={BerkeleyTownshipPage} />



            {/* All vehicle detail pages handled by dynamic VehicleDetailPage component */}

            {/* 404 Page */}
            <Route component={NotFound} />
          </Switch>
        </main>
        <Footer />
        <Toaster />
      </div>
    </QueryClientProvider>
  </HelmetProvider>
  );
}