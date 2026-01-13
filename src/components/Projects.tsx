import { useEffect, useRef, useState } from 'react';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    role: 'Ambassador',
    project: '@BlablaProtocol',
    description: 'Strategic community representation and growth',
    icon: '🔷',
  },
  {
    role: 'Marketer',
    project: 'MoochionSol',
    description: 'Memecoin marketing and viral campaigns',
    icon: '🐕',
  },
  {
    role: 'Growth Strategist',
    project: '@Santagiftsol_',
    description: 'Community growth and engagement optimization',
    icon: '🎁',
  },
  {
    role: 'Marketer',
    project: '@KuoalaOfficial',
    description: 'Brand awareness and market positioning',
    icon: '🐨',
  },
];

const Projects = () => {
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
    <section ref={sectionRef} id="projects" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-medium text-primary">Portfolio</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-display">
            Projects I've <span className="gradient-text">Worked On</span>
          </h2>
        </div>

        {/* Projects List */}
        <div className="max-w-3xl mx-auto space-y-4">
          {projects.map((project, index) => (
            <div
              key={project.project}
              className={`project-item group transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${0.1 + index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                {project.icon}
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-xs font-medium px-2 py-1 rounded-full bg-primary/20 text-primary">
                    {project.role}
                  </span>
                </div>
                <h3 className="text-lg font-bold font-display group-hover:text-primary transition-colors">
                  {project.project}
                </h3>
                <p className="text-sm text-muted-foreground">{project.description}</p>
              </div>

              {/* Arrow */}
              <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors opacity-0 group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
