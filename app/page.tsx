import LandingNav from "@/components/landing/LandingNav";
import HeroSection from "@/components/landing/HeroSection";
import TechMarquee from "@/components/landing/TechMarquee";
import ServicesSection from "@/components/landing/ServicesSection";
import AboutSection from "@/components/landing/AboutSection";
import ProjectsSection from "@/components/landing/ProjectsSection";
import SiteFooter from "@/components/landing/SiteFooter";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <LandingNav />
      <main className="flex flex-1 flex-col">
        <HeroSection />
        <TechMarquee />
        <ServicesSection />
        <AboutSection />
        <ProjectsSection />
      </main>
      <SiteFooter />
    </div>
  );
}
