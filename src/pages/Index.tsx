import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Destinations from "@/components/Destinations";
import Timeline from "@/components/Timeline";
import Reviews from "@/components/Reviews";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Stats />
      <Destinations />
      <Timeline />
      <Reviews />
      <CTA />
      <Footer />
    </div>
  );
};

export default Index;
