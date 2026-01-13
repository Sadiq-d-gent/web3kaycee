import TypewriterText from './TypewriterText';
import VerifiedBadge from './VerifiedBadge';

const roles = [
  'Creative Designer',
  'Project Ambassador',
  'Growth Strategist',
  'KOL',
];

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Grid Background */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      
      {/* Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/15 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <span className="w-2 h-2 bg-primary rounded-full pulse-glow" />
              <span className="text-sm text-muted-foreground">Available for Projects</span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-display mb-6 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <span className="text-foreground">WEB3</span>
              <span className="gradient-text">KAYCEE</span>
              <VerifiedBadge />
            </h1>

            <div className="text-2xl md:text-3xl lg:text-4xl font-display mb-8 h-12 animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <TypewriterText texts={roles} />
            </div>

            <p className="text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-10 animate-fade-in" style={{ animationDelay: '0.8s' }}>
              Helping Web3 projects grow through strategic branding, community revival, and real results.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in" style={{ animationDelay: '1s' }}>
              <a href="#contact" className="btn-hero-primary">
                <span>Work With Me</span>
              </a>
              <a href="#projects" className="btn-hero-secondary">
                View Projects
              </a>
            </div>
          </div>

          {/* Right - Profile Card */}
          <div className="flex-shrink-0 animate-fade-in float" style={{ animationDelay: '0.6s' }}>
            <div className="relative">
              {/* Glow Ring */}
              <div className="absolute -inset-4 bg-gradient-to-r from-primary via-accent to-primary rounded-full opacity-30 blur-2xl animate-pulse" />
              
              {/* Profile Container */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden glass-card p-2">
                <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  {/* Placeholder Avatar with initials */}
                  <img src="kaycee.jpg" alt="Kaycee" />
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 glass-card p-3 rounded-xl pulse-glow">
                <span className="text-2xl">🚀</span>
              </div>
              <div className="absolute -bottom-2 -left-6 glass-card p-3 rounded-xl" style={{ animationDelay: '0.5s' }}>
                <span className="text-2xl">💎</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary/30 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
