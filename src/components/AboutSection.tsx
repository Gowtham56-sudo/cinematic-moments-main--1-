import { useEffect, useState, useRef } from 'react';
import useScrollReveal from '@/hooks/useScrollReveal';
import SplitText from '@/components/SplitText';
import SectionReveal from '@/components/SectionReveal';
import gallery1 from '@/assets/gallery-1.jpg';

// Animated counter component
const AnimatedCounter = ({ 
  target, 
  suffix = '', 
  duration = 2000, 
  trigger 
}: { 
  target: number; 
  suffix?: string; 
  duration?: number; 
  trigger: boolean;
}) => {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    if (!trigger) {
      setCount(0);
      countRef.current = 0;
      startTimeRef.current = null;
      return;
    }

    const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

    const animate = (currentTime: number) => {
      if (startTimeRef.current === null) {
        startTimeRef.current = currentTime;
      }

      const elapsed = currentTime - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutQuart(progress);
      
      const currentCount = Math.floor(easedProgress * target);
      
      if (currentCount !== countRef.current) {
        countRef.current = currentCount;
        setCount(currentCount);
      }

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    requestAnimationFrame(animate);
  }, [trigger, target, duration]);

  return (
    <span className="tabular-nums">
      {count}{suffix}
    </span>
  );
};

const AboutSection = () => {
  const { ref: textRef, isVisible: textVisible } = useScrollReveal();
  const { ref: revealRef, isVisible: imageVisible } = useScrollReveal({ rootMargin: '0px' });
  const { ref: statsRef, isVisible: statsVisible } = useScrollReveal();
  
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const [parallaxOffset, setParallaxOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!imageContainerRef.current) return;
      
      const rect = imageContainerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      if (rect.top < windowHeight && rect.bottom > 0) {
        const scrollProgress = (windowHeight - rect.top) / (windowHeight + rect.height);
        const offset = (scrollProgress - 0.5) * 100;
        setParallaxOffset(offset);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const stats = [
    { value: 200, suffix: '+', label: 'Projects Completed', duration: 2500 },
    { value: 8, suffix: '+', label: 'Years Experience', duration: 1500 },
    { value: 50, suffix: '+', label: 'Awards Won', duration: 2000 },
  ];

  return (
    <section id="about" className="py-16 md:py-32 lg:py-48 bg-charcoal overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 lg:gap-24 items-center">
          {/* Image with Diagonal Reveal */}
          <div
            ref={(el) => {
              if (revealRef) (revealRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
              (imageContainerRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
            }}
          >
            <SectionReveal transition="diagonal" className={`${imageVisible ? '' : ''}`}>
              <div className="relative aspect-[3/4] overflow-hidden">
                <div 
                  className="absolute inset-[-20%] transition-transform duration-100 ease-out"
                  style={{ transform: `translateY(${parallaxOffset * 0.3}px)` }}
                >
                  <img
                    src={gallery1}
                    alt="About Bhavi Studio"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
              </div>
            </SectionReveal>
          </div>

          {/* Content */}
          <div>
            <div
              ref={textRef}
              className={`reveal ${textVisible ? 'visible' : ''}`}
            >
              <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
                <SplitText text="About Us" animation="slide" delay={200} staggerDelay={50} trigger={textVisible} />
              </p>
              <h2 className="font-display text-3xl md:text-4xl lg:text-6xl font-medium mb-6 md:mb-8 leading-tight tracking-wide">
                <SplitText text="Crafting Visual" animation="wave" delay={400} staggerDelay={40} trigger={textVisible} />
                <br />
                <span className="text-accent font-script">
                  <SplitText text="Masterpieces" animation="wave" delay={700} staggerDelay={50} trigger={textVisible} />
                </span>
              </h2>
              <div className="space-y-4 md:space-y-6 text-muted-foreground font-body text-sm md:text-base lg:text-lg leading-relaxed">
                <p className={`transition-all duration-1000 delay-500 ${textVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                  We are a collective of passionate filmmakers and photographers dedicated 
                  to capturing the most precious moments of your life. With an eye for 
                  detail and a heart for storytelling, we transform ordinary moments into 
                  extraordinary memories.
                </p>
                <p className={`transition-all duration-1000 delay-700 ${textVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                  Our approach combines cinematic techniques with documentary authenticity, 
                  creating timeless pieces that resonate with emotion and artistry.
                </p>
              </div>
            </div>

            {/* Stats with animated counter */}
            <div
              ref={statsRef}
              className={`grid grid-cols-3 gap-4 md:gap-8 mt-10 md:mt-16 pt-8 md:pt-16 border-t border-border`}
            >
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`text-center md:text-left transition-all duration-700 ${statsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  <p className="font-display text-2xl sm:text-3xl lg:text-5xl font-medium text-accent mb-1 md:mb-2">
                    <AnimatedCounter 
                      target={stat.value} 
                      suffix={stat.suffix}
                      duration={stat.duration}
                      trigger={statsVisible} 
                    />
                  </p>
                  <p className="font-body text-[10px] sm:text-xs tracking-wider uppercase text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
