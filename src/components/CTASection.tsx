import { useEffect, useRef, useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';

const CTASection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="contact" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        <div className={`max-w-3xl mx-auto text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          {/* Heading */}
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold font-display mb-6 leading-tight">
            Let's bring{' '}
            <span className="gradient-text">life, growth, and results</span>
            {' '}to your community.
          </h2>

          <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-xl mx-auto">
            Ready to transform your project? Let's talk strategy and make it happen.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://twitter.com/WEB3KAYCEE"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hero-primary inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              <span>DM Me on X</span>
            </a>
            <a
              href="mailto:contact@web3kaycee.com"
              className="btn-hero-secondary inline-flex items-center justify-center gap-2 group"
            >
              <span>Hire Me</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          {/* Trust Indicator */}
          <div className="mt-16 flex items-center justify-center gap-8 opacity-60">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm text-muted-foreground">Available for new projects</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
