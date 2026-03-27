import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MarketplaceSection from "@/components/MarketplaceSection";
import ArtistsSection from "@/components/ArtistsSection";
import WorkshopsSection from "@/components/WorkshopsSection";
import EventsSection from "@/components/EventsSection";
import SponsorsSection from "@/components/SponsorsSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <MarketplaceSection />
      <ArtistsSection />
      <WorkshopsSection />
      <EventsSection />
      <SponsorsSection />
      <Footer />
    </main>
  );
}
