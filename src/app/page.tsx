import { Metadata } from "next";
import Header from "@/components/Header";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.silentdiscorentalbali.com",
  },
};
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import ClientLogos from "@/components/ClientLogos";
import WhyChooseUs from "@/components/WhyChooseUs";
import TechSpecs from "@/components/TechSpecs";
import VideoShowcase from "@/components/VideoShowcase";
import ConferenceShowcase from "@/components/ConferenceShowcase";
import TicketSalesSupport from "@/components/TicketSalesSupport";
import HowItWorks from "@/components/HowItWorks";
import PriceCalculator from "@/components/PriceCalculator";
import Testimonials from "@/components/Testimonials";
import PhotoCarousel from "@/components/PhotoCarousel";
import VideoCarousel from "@/components/VideoCarousel";
import UseCases from "@/components/UseCases";
import SocialImpact from "@/components/SocialImpact";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import MobileFloatingCTA from "@/components/MobileFloatingCTA";

export default function Home() {
  return (
    <>
      <Header />
      <main className="pt-16 md:pt-20">
        <Hero />
        <Stats />
        <ClientLogos />
        <TechSpecs />
        <VideoShowcase />
        <ConferenceShowcase />
        <WhyChooseUs />
        <TicketSalesSupport />
        <HowItWorks />
        <PriceCalculator />
        <Testimonials />
        <PhotoCarousel />
        <VideoCarousel />
        <UseCases />
        <SocialImpact />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <MobileFloatingCTA />
    </>
  );
}
