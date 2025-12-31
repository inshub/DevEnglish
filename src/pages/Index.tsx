import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import CoursesSection from "@/components/landing/CoursesSection";
import GamificationSection from "@/components/landing/GamificationSection";
import TechStackSection from "@/components/landing/TechStackSection";
import FooterSection from "@/components/landing/FooterSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <section id="features">
          <FeaturesSection />
        </section>
        <section id="courses">
          <CoursesSection />
        </section>
        <section id="gamification">
          <GamificationSection />
        </section>
        <section id="tech">
          <TechStackSection />
        </section>
      </main>
      <FooterSection />
    </div>
  );
};

export default Index;
