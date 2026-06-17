import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Services from "@/components/landing/Services";
import Stats from "@/components/landing/Stats";
import About from "@/components/landing/About";
import SocialProof from "@/components/landing/SocialProof";
import Process from "@/components/landing/Process";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/landing/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Services />
      <Stats />
      <About />
      <SocialProof />
      <Process />
      <CTA />
      <Footer />
    </div>
  );
};

export default Index;
