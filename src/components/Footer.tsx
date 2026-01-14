import { Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-12 relative">
      {/* Glow Divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="font-display font-bold text-xl">
            <span className="text-foreground">WEB3</span>
            <span className="gradient-text">KAYCEE</span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://twitter.com/@web3_Kaycee"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-primary hover:glow-primary transition-all duration-300"
            >
              <Twitter className="w-5 h-5" />
            </a>
          </div>

          {/* Copyright */}
          <div className="text-sm text-muted-foreground">
            © 2025 WEB3KAYCEE. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
