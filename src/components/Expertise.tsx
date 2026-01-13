import { useEffect, useRef, useState } from 'react';
import { Palette, Rocket, TrendingUp, Megaphone } from 'lucide-react';

const expertiseAreas = [
  {
    icon: Palette,
    title: 'Creative Designer',
    description: 'Crafting visual identities that resonate with Web3 communities and stand out in the space.',
    gradient: 'from-pink-500 to-purple-500',
  },
  {
    icon: Rocket,
    title: 'Project Ambassador',
    description: 'Representing and championing innovative projects to expand reach and build trust.',
    gradient: 'from-primary to-accent',
  },
  {
    icon: TrendingUp,
    title: 'Growth Strategist',
    description: 'Data-driven strategies to scale communities and achieve sustainable growth.',
    gradient: 'from-green-400 to-emerald-500',
  },
  {
    icon: Megaphone,
    title: 'KOL',
    description: 'Authentic influence and thought leadership to amplify project visibility.',
    gradient: 'from-orange-400 to-red-500',
  },
];

const Expertise = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="expertise" ref={sectionRef} className="py-24 md:py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-medium text-primary">Areas of Expertise</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-display">
            What I <span className="gradient-text">Bring</span> to the Table
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {expertiseAreas.map((area, index) => (
            <div
              key={area.title}
              className={`expertise-card group transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: `${0.1 + index * 0.1}s` }}
            >
              {/* Icon */}
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${area.gradient} p-3 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <area.icon className="w-full h-full text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold font-display mb-3 group-hover:text-primary transition-colors">
                {area.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {area.description}
              </p>

              {/* Hover Arrow */}
              <div className="mt-6 flex items-center text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-[-10px] group-hover:translate-x-0">
                <span className="text-sm font-medium mr-2">Learn more</span>
                <span>→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertise;
