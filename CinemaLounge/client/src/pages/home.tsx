import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import MembershipBenefits from "@/components/membership-benefits";
import StudioSpaces from "@/components/studio-spaces";
import ProductionStudio from "@/components/production-studio";
import TourBooking from "@/components/tour-booking";
import ContactSection from "@/components/contact-section";
import MemberCheckIn from "@/components/member-checkin";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <MembershipBenefits />
      <StudioSpaces />
      <ProductionStudio />
      <TourBooking />
      <ContactSection />
      <MemberCheckIn />
      <Footer />
    </div>
  );
}
