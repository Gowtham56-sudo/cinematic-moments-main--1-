import { useState, useEffect } from 'react';
import MagneticButton from '@/components/MagneticButton';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Calculate scroll progress
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollHeight > 0 ? (window.scrollY / scrollHeight) * 100 : 0;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const navLinks = [
    { name: 'Works', href: '#works' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        isScrolled ? 'bg-background/90 backdrop-blur-md py-3 md:py-4' : 'py-4 md:py-8'
      }`}
    >
      {/* Scroll Progress Indicator */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-muted/20 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-accent via-primary to-accent transition-all duration-150 ease-out"
          style={{ 
            width: `${scrollProgress}%`,
            boxShadow: scrollProgress > 0 ? '0 0 10px hsl(var(--accent)), 0 0 20px hsl(var(--accent) / 0.5)' : 'none'
          }}
        />
      </div>
      <div className="container mx-auto px-4 md:px-6 lg:px-12">
        <div className="flex items-center justify-between">
          {/* Logo with royal font */}
          <MagneticButton as="a" href="#" strength={0.2} radius={100} className="inline-block">
            <span className="font-display text-xl md:text-2xl lg:text-3xl font-medium tracking-widest">
              BHAVI<span className="text-accent font-script ml-1">Studio</span>
            </span>
          </MagneticButton>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <MagneticButton 
                key={link.name}
                as="a" 
                href={link.href}
                strength={0.4}
                radius={80}
                className="px-4 py-2"
              >
                <span className="font-body text-sm tracking-widest uppercase text-muted-foreground hover:text-foreground link-underline transition-colors duration-300">
                  {link.name}
                </span>
              </MagneticButton>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-3 -mr-2 touch-manipulation"
            aria-label="Toggle menu"
          >
            <span
              className={`w-6 h-0.5 bg-foreground transition-all duration-500 ease-out origin-center ${
                isMenuOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <span
              className={`w-6 h-0.5 bg-foreground transition-all duration-300 ${
                isMenuOpen ? 'opacity-0 scale-0' : ''
              }`}
            />
            <span
              className={`w-6 h-0.5 bg-foreground transition-all duration-500 ease-out origin-center ${
                isMenuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu with unique animations */}
      <div
        className={`md:hidden fixed inset-0 top-0 bg-background z-40 transition-all duration-700 ease-out ${
          isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
        style={{
          clipPath: isMenuOpen 
            ? 'circle(150% at calc(100% - 40px) 40px)' 
            : 'circle(0% at calc(100% - 40px) 40px)',
          transition: 'clip-path 0.7s cubic-bezier(0.77, 0, 0.175, 1), opacity 0.5s ease'
        }}
      >
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div 
            className="absolute top-1/4 -left-20 w-40 h-40 rounded-full bg-accent/10 blur-3xl"
            style={{
              transform: isMenuOpen ? 'scale(1) translateX(0)' : 'scale(0) translateX(-100px)',
              transition: 'transform 1s ease-out 0.2s'
            }}
          />
          <div 
            className="absolute bottom-1/4 -right-20 w-60 h-60 rounded-full bg-primary/10 blur-3xl"
            style={{
              transform: isMenuOpen ? 'scale(1) translateX(0)' : 'scale(0) translateX(100px)',
              transition: 'transform 1s ease-out 0.3s'
            }}
          />
        </div>

        <div className="container mx-auto px-6 pt-24 pb-12 flex flex-col justify-center min-h-screen">
          <div className="flex flex-col gap-6">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="group block overflow-hidden"
                style={{
                  transform: isMenuOpen ? 'translateY(0)' : 'translateY(60px)',
                  opacity: isMenuOpen ? 1 : 0,
                  transition: `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${isMenuOpen ? index * 0.1 + 0.2 : 0}s`
                }}
              >
                <div className="flex items-center gap-4">
                  <span className="text-accent/60 font-body text-sm">0{index + 1}</span>
                  <span className="font-display text-5xl sm:text-6xl font-light transition-all duration-300 group-hover:text-accent group-active:scale-95">
                    {link.name}
                  </span>
                </div>
                <div 
                  className="h-px bg-border/30 mt-4 origin-left transition-transform duration-500"
                  style={{
                    transform: isMenuOpen ? 'scaleX(1)' : 'scaleX(0)',
                    transitionDelay: isMenuOpen ? `${index * 0.1 + 0.4}s` : '0s'
                  }}
                />
              </a>
            ))}
          </div>

          {/* Social links for mobile */}
          <div 
            className="mt-auto pt-12 flex gap-6"
            style={{
              transform: isMenuOpen ? 'translateY(0)' : 'translateY(40px)',
              opacity: isMenuOpen ? 1 : 0,
              transition: `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${isMenuOpen ? 0.6 : 0}s`
            }}
          >
            {['Instagram', 'YouTube', 'Vimeo'].map((social, idx) => (
              <a 
                key={social}
                href="#" 
                className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors active:scale-95"
                style={{
                  transitionDelay: isMenuOpen ? `${idx * 0.05 + 0.7}s` : '0s'
                }}
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
