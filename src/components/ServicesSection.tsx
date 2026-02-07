import { useState } from 'react';
import { Film, Camera, Sparkles, Video, LucideIcon } from 'lucide-react';
import useScrollReveal from '@/hooks/useScrollReveal';
import SplitText from '@/components/SplitText';
import SectionReveal from '@/components/SectionReveal';

const services = [
  {
    icon: Film,
    title: 'Wedding Films',
    description: 'Cinematic wedding films that capture the emotion, beauty, and essence of your special day.',
  },
  {
    icon: Camera,
    title: 'Photography',
    description: 'Timeless photographs that tell your story through artful composition and natural moments.',
  },
  {
    icon: Sparkles,
    title: 'Pre-Wedding',
    description: 'Romantic pre-wedding shoots that celebrate your journey together.',
  },
  {
    icon: Video,
    title: 'Event Coverage',
    description: 'Professional documentation of corporate events, celebrations, and special occasions.',
  },
];

interface ServiceCardProps {
  service: {
    icon: LucideIcon;
    title: string;
    description: string;
  };
  index: number;
}

const ServiceCard = ({ service, index }: ServiceCardProps) => {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.2 });
  const [isHovered, setIsHovered] = useState(false);
  const Icon = service.icon;

  const transitions = ['clip', 'skew', 'blur', 'split'] as const;
  const transition = transitions[index % transitions.length];

  return (
    <div ref={ref}>
      <SectionReveal transition={transition}>
        <div
          className="group relative p-8 lg:p-12 border border-border bg-background overflow-hidden cursor-pointer"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={{
            transform: isHovered ? 'scale(1.02)' : 'scale(1)',
            transition: 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)',
          }}
        >
          {/* Animated background */}
          <div 
            className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent transition-opacity duration-700"
            style={{ opacity: isHovered ? 1 : 0 }}
          />
          
          {/* Diagonal line animation */}
          <div 
            className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-accent to-transparent transition-transform duration-700 origin-left"
            style={{ transform: isHovered ? 'scaleX(1)' : 'scaleX(0)' }}
          />
          <div 
            className="absolute bottom-0 right-0 w-full h-px bg-gradient-to-l from-accent to-transparent transition-transform duration-700 origin-right"
            style={{ transform: isHovered ? 'scaleX(1)' : 'scaleX(0)', transitionDelay: '100ms' }}
          />
          
          <div className="relative z-10">
            <div 
              className="mb-8 inline-block"
              style={{
                transform: isHovered ? 'rotate(360deg) scale(1.2)' : 'rotate(0deg) scale(1)',
                transition: 'transform 0.8s cubic-bezier(0.23, 1, 0.32, 1)',
              }}
            >
              <Icon className="w-8 h-8 text-accent" />
            </div>
            
            <h3 className="font-display text-2xl lg:text-3xl font-light mb-4 overflow-hidden">
              <SplitText 
                text={service.title} 
                animation="slide" 
                delay={index * 100}
                staggerDelay={30}
                trigger={isVisible}
              />
            </h3>
            
            <p 
              className="font-body text-muted-foreground leading-relaxed transition-all duration-500"
              style={{
                transform: isHovered ? 'translateX(10px)' : 'translateX(0)',
                opacity: isVisible ? 1 : 0,
              }}
            >
              {service.description}
            </p>

            {/* Arrow indicator */}
            <div 
              className="mt-6 flex items-center gap-2 text-accent transition-all duration-500"
              style={{
                opacity: isHovered ? 1 : 0,
                transform: isHovered ? 'translateX(0)' : 'translateX(-20px)',
              }}
            >
              <span className="font-body text-xs tracking-widest uppercase">Learn More</span>
              <div className="w-8 h-px bg-accent" />
            </div>
          </div>
        </div>
      </SectionReveal>
    </div>
  );
};

const ServicesSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();

  return (
    <section id="services" className="py-32 lg:py-48 bg-background overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div
          ref={headerRef}
          className="text-center mb-20 lg:mb-32"
        >
          <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
            <SplitText text="What We Offer" animation="scramble" delay={0} trigger={headerVisible} />
          </p>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-light">
            <SplitText text="Our Services" animation="wave" delay={300} staggerDelay={60} trigger={headerVisible} />
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
