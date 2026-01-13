import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Expertise from '@/components/Expertise';
import Projects from '@/components/Projects';
import ProofOfWork from '@/components/ProofOfWork';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <Hero />
      <About />
      <Expertise />
      <Projects />
      <ProofOfWork />
      <CTASection />
      <Footer />
    </main>
  );
};

export default Index;
