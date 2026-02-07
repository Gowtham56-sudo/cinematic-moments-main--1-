import { useEffect, useState, useRef } from 'react';
import heroImage from '@/assets/hero-wedding.jpg';
import gallery1 from '@/assets/gallery-1.jpg';
import gallery2 from '@/assets/gallery-2.jpg';
import gallery3 from '@/assets/gallery-3.jpg';

type AnimationType = 'wave' | 'flip' | 'drop' | 'glitch' | 'spiral' | 'bounce' | 'typewriter' | 'scatter';

const heroSlides = [
  {
    script: "bridal",
    title: "BRIDAL ELEGANCE",
    tagline: "Where beauty meets tradition.",
    image: heroImage,
    scriptAnim: 'wave' as AnimationType,
    titleAnim: 'flip' as AnimationType,
    taglineAnim: 'typewriter' as AnimationType,
  },
  {
    script: "grace",
    title: "YOUR PERFECT LOOK",
    tagline: "Every bride deserves to shine.",
    image: gallery1,
    scriptAnim: 'bounce' as AnimationType,
    titleAnim: 'scatter' as AnimationType,
    taglineAnim: 'wave' as AnimationType,
  },
  {
    script: "radiant",
    title: "TIMELESS BEAUTY",
    tagline: "Capturing your most beautiful moments.",
    image: gallery2,
    scriptAnim: 'spiral' as AnimationType,
    titleAnim: 'glitch' as AnimationType,
    taglineAnim: 'drop' as AnimationType,
  },
  {
    script: "dreamy",
    title: "BRIDAL STORIES",
    tagline: "Your fairytale begins here.",
    image: gallery3,
    scriptAnim: 'glitch' as AnimationType,
    titleAnim: 'bounce' as AnimationType,
    taglineAnim: 'spiral' as AnimationType,
  }
];

// Animated letter component
const AnimatedLetter = ({ 
  letter, 
  index, 
  totalLetters,
  isVisible, 
  isTransitioning,
  animationType = 'wave'
}: { 
  letter: string; 
  index: number;
  totalLetters: number;
  isVisible: boolean;
  isTransitioning: boolean;
  animationType?: AnimationType;
}) => {
  const getInitialState = () => {
    switch (animationType) {
      case 'flip':
        return { transform: 'translateY(100%) rotateX(-90deg)', opacity: 0 };
      case 'drop':
        return { transform: 'translateY(-150%) scale(0.5)', opacity: 0 };
      case 'glitch':
        return { transform: `translateX(${(index % 2 === 0 ? 50 : -50)}px) skewX(20deg)`, opacity: 0 };
      case 'spiral':
        return { transform: `rotate(${180 + index * 30}deg) scale(0)`, opacity: 0 };
      case 'bounce':
        return { transform: 'translateY(200%) scale(0.3)', opacity: 0 };
      case 'typewriter':
        return { transform: 'translateX(0)', opacity: 0, width: '0px' };
      case 'scatter':
        const angle = (index / totalLetters) * 360;
        const distance = 100;
        const x = Math.cos(angle * Math.PI / 180) * distance;
        const y = Math.sin(angle * Math.PI / 180) * distance;
        return { transform: `translate(${x}px, ${y}px) rotate(${angle}deg) scale(0)`, opacity: 0 };
      default: // wave
        return { transform: 'translateY(100%) rotateX(-90deg)', opacity: 0 };
    }
  };

  const getAnimation = () => {
    if (!isVisible || isTransitioning) {
      return getInitialState();
    }
    
    switch (animationType) {
      case 'flip':
        return { 
          transform: 'translateY(0) rotateX(0deg)', 
          opacity: 1,
          transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.05}s`
        };
      case 'drop':
        return { 
          transform: 'translateY(0) scale(1)', 
          opacity: 1,
          transition: `all 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.06}s`
        };
      case 'glitch':
        return { 
          transform: 'translateX(0) skewX(0deg)', 
          opacity: 1,
          transition: `all 0.4s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.02}s`
        };
      case 'spiral':
        return { 
          transform: 'rotate(0deg) scale(1)', 
          opacity: 1,
          transition: `all 0.9s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.07}s`
        };
      case 'bounce':
        return { 
          transform: 'translateY(0) scale(1)', 
          opacity: 1,
          transition: `all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.05}s`
        };
      case 'typewriter':
        return { 
          transform: 'translateX(0)', 
          opacity: 1,
          width: 'auto',
          transition: `opacity 0.1s linear ${index * 0.08}s, width 0.1s linear ${index * 0.08}s`
        };
      case 'scatter':
        return { 
          transform: 'translate(0, 0) rotate(0deg) scale(1)', 
          opacity: 1,
          transition: `all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.04}s`
        };
      default: // wave
        return { 
          transform: 'translateY(0) rotateX(0deg)', 
          opacity: 1,
          transition: `all 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.06}s`
        };
    }
  };

  return (
    <span 
      className={`inline-block hero-letter ${animationType === 'glitch' ? 'glitch-letter' : ''}`}
      style={{
        ...getAnimation(),
        transformStyle: 'preserve-3d',
        backfaceVisibility: 'hidden',
      }}
    >
      {letter === ' ' ? '\u00A0' : letter}
    </span>
  );
};

const HeroSection = () => {
  const [scrollY, setScrollY] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [textVisible, setTextVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 300);
    const textTimer = setTimeout(() => setTextVisible(true), 600);
    return () => {
      clearTimeout(timer);
      clearTimeout(textTimer);
    };
  }, []);

  // Auto-rotate slides
  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTextVisible(false);
      setTimeout(() => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
        setTimeout(() => {
          setIsTransitioning(false);
          setTextVisible(true);
        }, 100);
      }, 600);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        if (rect.bottom > 0) {
          setScrollY(window.scrollY);
        }
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMousePosition({ x, y });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const goToSlide = (index: number) => {
    if (index === currentSlide) return;
    setIsTransitioning(true);
    setTextVisible(false);
    setTimeout(() => {
      setCurrentSlide(index);
      setTimeout(() => {
        setIsTransitioning(false);
        setTextVisible(true);
      }, 100);
    }, 600);
  };

  const slide = heroSlides[currentSlide];

  return (
    <section 
      ref={sectionRef}
      id="home" 
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Fullscreen Background Images with Crossfade */}
      <div className="absolute inset-0">
        {heroSlides.map((slideItem, index) => (
          <div 
            key={index}
            className="absolute inset-0 transition-all duration-1000 ease-in-out"
            style={{ 
              opacity: index === currentSlide ? 1 : 0,
              transform: `
                translateY(${scrollY * 0.3}px) 
                translateX(${mousePosition.x * -10}px) 
                scale(${index === currentSlide ? 1.1 : 1.15})
              `,
              transition: 'opacity 1s ease-in-out, transform 0.5s ease-out',
              zIndex: index === currentSlide ? 1 : 0,
            }}
          >
            <img
              src={slideItem.image}
              alt={`${slideItem.title} - Cinematic wedding photography`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-background/50 z-10" />
      </div>

      {/* Content - Centered */}
      <div 
        className="relative z-10 container mx-auto px-4 md:px-6 lg:px-12 text-center flex flex-col items-center justify-center perspective-1000"
        style={{ 
          transform: `translateY(${scrollY * 0.15}px)`,
          opacity: Math.max(0, 1 - scrollY / 500),
          transition: 'opacity 0.3s ease-out'
        }}
      >
        {/* Script text with custom animation */}
        <div className="overflow-hidden mb-1 md:mb-2">
          <span 
            className="block font-script text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-accent"
          >
            {slide.script.split('').map((letter, index) => (
              <AnimatedLetter
                key={`script-${currentSlide}-${index}`}
                letter={letter}
                index={index}
                totalLetters={slide.script.length}
                isVisible={textVisible}
                isTransitioning={isTransitioning}
                animationType={slide.scriptAnim}
              />
            ))}
          </span>
        </div>

        {/* Main title with royal font */}
        <div className="overflow-hidden mt-1 md:mt-2 perspective-1000">
          <h1 
            className="font-display text-2xl sm:text-3xl md:text-5xl lg:text-7xl font-medium text-foreground flex flex-wrap justify-center uppercase"
            style={{ letterSpacing: '0.2em' }}
          >
            {slide.title.split('').map((letter, index) => (
              <AnimatedLetter
                key={`title-${currentSlide}-${index}`}
                letter={letter}
                index={index}
                totalLetters={slide.title.length}
                isVisible={textVisible}
                isTransitioning={isTransitioning}
                animationType={slide.titleAnim}
              />
            ))}
          </h1>
        </div>

        {/* Elegant tagline */}
        <div className="overflow-hidden mt-4 md:mt-6 px-4">
          <p 
            className="font-elegant text-base sm:text-lg md:text-xl lg:text-2xl text-foreground/80 italic"
          >
            {slide.tagline.split('').map((letter, index) => (
              <AnimatedLetter
                key={`tagline-${currentSlide}-${index}`}
                letter={letter}
                index={index}
                totalLetters={slide.tagline.length}
                isVisible={textVisible}
                isTransitioning={isTransitioning}
                animationType={slide.taglineAnim}
              />
            ))}
          </p>
        </div>

        {/* Decorative royal divider */}
        <div 
          className="mt-6 md:mt-8 flex items-center gap-4"
          style={{
            opacity: textVisible && !isTransitioning ? 1 : 0,
            transform: textVisible && !isTransitioning ? 'scaleX(1)' : 'scaleX(0)',
            transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.6s'
          }}
        >
          <div className="w-12 md:w-20 h-px bg-gradient-to-r from-transparent via-accent to-accent" />
          <span className="font-script text-accent text-xl md:text-2xl">✦</span>
          <div className="w-12 md:w-20 h-px bg-gradient-to-l from-transparent via-accent to-accent" />
        </div>
      </div>

      {/* Slide Indicators / Dots */}
      <div 
        className="absolute bottom-16 left-1/2 -translate-x-1/2 flex items-center gap-4 z-20"
        style={{
          opacity: isLoaded ? 1 : 0,
          transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.8s ease-out 1s',
        }}
      >
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`relative w-3 h-3 rounded-full transition-all duration-500 group ${
              index === currentSlide 
                ? 'bg-foreground scale-100' 
                : 'bg-foreground/30 hover:bg-foreground/50 scale-75'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          >
            {/* Active indicator ring */}
            {index === currentSlide && (
              <span 
                className="absolute inset-[-4px] rounded-full border border-foreground/50 animate-ping"
                style={{ animationDuration: '2s' }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Scroll Indicator */}
      <a
        href="#works"
        className="absolute bottom-32 md:bottom-16 right-8 md:right-12 flex flex-col items-center gap-3 text-foreground/60 hover:text-foreground transition-colors duration-500 group z-20"
        aria-label="Scroll to works"
        style={{ 
          opacity: isLoaded ? Math.max(0, 1 - scrollY / 300) : 0,
          transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.8s ease-out 1.2s'
        }}
      >
        <span className="font-body text-xs tracking-[0.2em] uppercase writing-vertical">Scroll</span>
        <div className="relative w-px h-12 bg-foreground/30 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-foreground animate-[slideDown_2s_ease-in-out_infinite]" />
        </div>
      </a>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap');
        
        @keyframes slideDown {
          0% { transform: translateY(-100%); }
          50% { transform: translateY(200%); }
          100% { transform: translateY(200%); }
        }
        
        .writing-vertical {
          writing-mode: vertical-rl;
          text-orientation: mixed;
        }
        
        .perspective-1000 {
          perspective: 1000px;
        }
        
        .hero-letter {
          display: inline-block;
          will-change: transform, opacity;
        }
        
        /* Desktop hover effects */
        @media (hover: hover) and (pointer: fine) {
          .hero-letter:hover {
            color: hsl(var(--accent));
            transform: translateY(-5px) scale(1.1) !important;
            transition: all 0.3s ease !important;
          }
        }
        
        /* Mobile touch feedback */
        @media (hover: none) and (pointer: coarse) {
          .hero-letter:active {
            color: hsl(var(--accent));
            transform: scale(0.95) !important;
            transition: all 0.1s ease !important;
          }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
