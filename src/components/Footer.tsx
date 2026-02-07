import MagneticButton from '@/components/MagneticButton';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'Instagram', href: '#' },
    { name: 'Vimeo', href: '#' },
    { name: 'YouTube', href: '#' },
    { name: 'Pinterest', href: '#' },
  ];

  return (
    <footer className="py-16 bg-background border-t border-border relative z-10">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Logo with magnetic effect */}
          <MagneticButton as="a" href="#" strength={0.2} radius={100}>
            <span className="font-display text-2xl font-light tracking-wide">
              BHAVI<span className="text-accent">STUDIO</span>
            </span>
          </MagneticButton>

          {/* Social Links with magnetic effect */}
          <div className="flex items-center gap-6">
            {socialLinks.map((link) => (
              <MagneticButton
                key={link.name}
                as="a"
                href={link.href}
                strength={0.4}
                radius={60}
                className="px-2 py-1"
              >
                <span className="font-body text-sm text-muted-foreground hover:text-foreground link-underline transition-colors duration-300">
                  {link.name}
                </span>
              </MagneticButton>
            ))}
          </div>

          {/* Copyright */}
          <p className="font-body text-sm text-muted-foreground">
            © {currentYear} Bhavi Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
