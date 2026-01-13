import { useEffect, useRef, useState } from 'react';
import { Users, Clock, Zap } from 'lucide-react';

const ProofOfWork = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [count, setCount] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (!hasAnimated.current) {
            hasAnimated.current = true;
            // Animate counter
            let current = 0;
            const target = 500;
            const duration = 2000;
            const increment = target / (duration / 16);
            
            const timer = setInterval(() => {
              current += increment;
              if (current >= target) {
                setCount(target);
                clearInterval(timer);
              } else {
                setCount(Math.floor(current));
              }
            }, 16);
          }
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="proof" ref={sectionRef} className="py-24 md:py-32 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className={`max-w-4xl mx-auto transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          {/* Section Tag */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Proof of Work</span>
            </div>
          </div>

          {/* Main Card */}
          <div className="glass-card p-8 md:p-12 text-center glow-primary">
            {/* Quote Mark */}
            <div className="text-6xl text-primary/30 font-serif mb-6">"</div>

            {/* Testimonial */}
            <p className="text-xl md:text-2xl lg:text-3xl font-display leading-relaxed mb-12">
              Took a <span className="gradient-text font-bold">dying server</span>, built a strategy, and in{' '}
              <span className="text-primary font-bold">less than 24 hours</span>, it came back to life —
            </p>

            {/* Counter Section */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-8">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <div className="text-left">
                  <div className="counter-number">{count}+</div>
                  <div className="text-muted-foreground">Active Members</div>
                </div>
              </div>

              <div className="hidden md:block w-px h-20 bg-border" />

              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-accent/20 flex items-center justify-center">
                  <Clock className="w-8 h-8 text-accent" />
                </div>
                <div className="text-left">
                  <div className="text-5xl md:text-6xl font-bold font-display text-accent">24h</div>
                  <div className="text-muted-foreground">Turnaround</div>
                </div>
              </div>
            </div>

            {/* Result */}
            <p className="text-lg text-muted-foreground">
              Now hosting <span className="text-foreground font-semibold">500+ active members</span> engaging daily.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProofOfWork;
