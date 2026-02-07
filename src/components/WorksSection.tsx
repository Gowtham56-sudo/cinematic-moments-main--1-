import { useState, useRef, useEffect } from 'react';
import useScrollReveal from '@/hooks/useScrollReveal';
import Lightbox from '@/components/Lightbox';
import gallery1 from '@/assets/gallery-1.jpg';
import gallery2 from '@/assets/gallery-2.jpg';
import gallery3 from '@/assets/gallery-3.jpg';
import gallery4 from '@/assets/gallery-4.jpg';
import gallery5 from '@/assets/gallery-5.jpg';
import gallery6 from '@/assets/gallery-6.jpg';

const works = [
  { id: 1, title: 'Eternal Vows', category: 'Wedding Film', image: gallery1, year: '2024' },
  { id: 2, title: 'Golden Hour', category: 'Pre-Wedding', image: gallery2, year: '2024' },
  { id: 3, title: 'Sacred Union', category: 'Photography', image: gallery3, year: '2024' },
  { id: 4, title: 'Timeless Love', category: 'Cinematic Film', image: gallery4, year: '2023' },
  { id: 5, title: 'Royal Celebration', category: 'Wedding Film', image: gallery5, year: '2023' },
  { id: 6, title: 'Forever Yours', category: 'Pre-Wedding', image: gallery6, year: '2023' },
];

interface WorkItemProps {
  work: typeof works[0];
  index: number;
  onClick: () => void;
}

const WorkItem = ({ work, index, onClick }: WorkItemProps) => {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.15 });
  const cardRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isTouched, setIsTouched] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [parallaxY, setParallaxY] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile device
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.matchMedia('(hover: none) and (pointer: coarse)').matches);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Scroll-based parallax effect (reduced on mobile)
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      const elementCenter = rect.top + rect.height / 2;
      const viewportCenter = windowHeight / 2;
      const distanceFromCenter = elementCenter - viewportCenter;
      const maxDistance = windowHeight / 2 + rect.height / 2;
      
      const normalizedProgress = Math.max(-1, Math.min(1, distanceFromCenter / maxDistance));
      setScrollProgress(normalizedProgress);
      
      // Reduced parallax on mobile for better performance
      const parallaxSpeeds = isMobile ? [15, 20, 18, 22, 16, 20] : [30, 50, 40, 60, 35, 55];
      const speed = parallaxSpeeds[index % parallaxSpeeds.length];
      setParallaxY(normalizedProgress * speed);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [index, isMobile]);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isMobile || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / 25;
    const y = (e.clientY - rect.top - rect.height / 2) / 25;
    setMousePosition({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
    setIsHovered(false);
  };

  const handleTouchStart = () => {
    setIsTouched(true);
  };

  const handleTouchEnd = () => {
    setTimeout(() => setIsTouched(false), 300);
  };

  // Different animation patterns for variety
  const getAnimationStyle = () => {
    // Simpler animations on mobile
    if (isMobile) {
      const mobilePatterns = [
        { clipPath: 'inset(0 0 100% 0)', transform: 'translateY(30px)' },
        { clipPath: 'inset(0 100% 0 0)', transform: 'translateX(30px)' },
        { clipPath: 'inset(0 0 0 100%)', transform: 'translateX(-30px)' },
        { clipPath: 'inset(100% 0 0 0)', transform: 'translateY(-30px)' },
      ];
      return mobilePatterns[index % mobilePatterns.length];
    }
    
    const patterns = [
      { clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)', transform: 'translateY(60px) scale(0.95)' },
      { clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)', transform: 'translateX(-60px) scale(0.95)' },
      { clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)', transform: 'translateX(60px) scale(0.95)' },
      { clipPath: 'polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)', transform: 'scale(0.8)' },
      { clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)', transform: 'translateY(-60px) scale(0.95)' },
      { clipPath: 'polygon(0 50%, 100% 50%, 100% 50%, 0 50%)', transform: 'scaleY(0.8)' },
    ];
    return patterns[index % patterns.length];
  };

  const initialStyle = getAnimationStyle();
  const isActive = isHovered || isTouched;

  return (
    <div 
      ref={(el) => {
        (ref as React.MutableRefObject<HTMLDivElement | null>).current = el;
        (containerRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
      }}
      className="transition-all duration-700 md:duration-1000 ease-out"
      style={{ 
        transitionDelay: `${(index % 2) * 80}ms`,
        clipPath: isVisible ? 'inset(0 0 0 0)' : initialStyle.clipPath,
        transform: isVisible ? 'translateY(0) translateX(0) scale(1)' : initialStyle.transform,
        opacity: isVisible ? 1 : 0,
      }}
    >
      <button 
        ref={cardRef}
        onClick={onClick} 
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="group block w-full text-left cursor-pointer touch-manipulation"
        style={{
          transform: !isMobile && isHovered 
            ? `rotateY(${mousePosition.x}deg) rotateX(${-mousePosition.y}deg)` 
            : 'rotateY(0deg) rotateX(0deg)',
          transition: 'transform 0.3s ease-out',
          perspective: '1000px',
        }}
      >
        <div 
          className="relative overflow-hidden aspect-[4/5] md:aspect-[4/5] mb-4 md:mb-6 rounded-lg md:rounded-none"
          style={{
            transform: isMobile ? 'none' : `translateY(${parallaxY}px)`,
            transition: 'transform 0.1s linear',
          }}
        >
          {/* Image with scroll parallax + hover/touch effect */}
          <div 
            className="absolute inset-[-10%] md:inset-[-20%] transition-all duration-500 md:duration-700 ease-out"
            style={{
              transform: isActive 
                ? isMobile 
                  ? 'scale(1.08)'
                  : `translate(${-mousePosition.x * 2}px, ${-mousePosition.y * 2}px) scale(1.2) translateY(${-parallaxY * 0.5}px)` 
                : isMobile
                  ? 'scale(1.02)'
                  : `scale(1.1) translateY(${-parallaxY * 0.3}px)`,
            }}
          >
            <img 
              src={work.image} 
              alt={work.title} 
              className="w-full h-full object-cover transition-all duration-500"
              style={{
                filter: isActive ? 'brightness(1.1) saturate(1.1)' : 'brightness(1) saturate(1)',
              }}
            />
          </div>

          {/* Animated gradient overlay */}
          <div 
            className="absolute inset-0 transition-all duration-500 pointer-events-none"
            style={{ 
              background: isMobile 
                ? 'linear-gradient(180deg, transparent 50%, hsl(var(--background) / 0.4) 100%)'
                : `linear-gradient(${180 + scrollProgress * 30}deg, transparent 30%, hsl(var(--background) / ${0.3 + Math.abs(scrollProgress) * 0.2}) 100%)`,
            }}
          />

          {/* Gradient overlay on hover/touch */}
          <div 
            className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent transition-opacity duration-300 md:duration-500"
            style={{ opacity: isActive ? 0.7 : 0 }}
          />

          {/* Shine effect - desktop only */}
          {!isMobile && (
            <>
              <div 
                className="absolute inset-0 pointer-events-none transition-opacity duration-500"
                style={{ 
                  opacity: isVisible ? 0.1 : 0,
                  background: `linear-gradient(${90 + scrollProgress * 45}deg, transparent 40%, rgba(255,255,255,0.3) 50%, transparent 60%)`,
                }}
              />
              <div 
                className="absolute inset-0 opacity-0 transition-opacity duration-500 pointer-events-none"
                style={{ 
                  opacity: isHovered ? 0.15 : 0,
                  background: `radial-gradient(circle at ${50 + mousePosition.x * 5}% ${50 + mousePosition.y * 5}%, rgba(255,255,255,0.4) 0%, transparent 60%)`,
                }}
              />
            </>
          )}

          {/* Mobile touch ripple effect */}
          {isMobile && isTouched && (
            <div 
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'radial-gradient(circle at center, hsl(var(--accent) / 0.3) 0%, transparent 70%)',
                animation: 'pulse 0.6s ease-out',
              }}
            />
          )}

          {/* Reveal mask animation */}
          <div 
            className="absolute inset-0 bg-background pointer-events-none transition-transform duration-700 md:duration-1000 ease-out origin-bottom"
            style={{
              transform: 'scaleY(0)',
              transitionDelay: `${(index % 2) * 100}ms`,
            }}
          />

          {/* View Project button - different on mobile */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div 
              className="relative overflow-hidden"
              style={{
                transform: isActive ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.9)',
                opacity: isActive ? 1 : 0,
                transition: 'all 0.4s cubic-bezier(0.23, 1, 0.32, 1)',
              }}
            >
              <span className="font-body text-xs tracking-[0.2em] md:tracking-[0.3em] uppercase border border-foreground/80 px-4 md:px-6 py-2 md:py-3 backdrop-blur-sm bg-background/10">
                View
              </span>
            </div>
          </div>

          {/* Animated corner accents - desktop only */}
          {!isMobile && (
            <>
              <div 
                className="absolute top-4 left-4 border-l border-t border-foreground/50 transition-all duration-700 ease-out"
                style={{
                  width: isHovered ? '48px' : '0px',
                  height: isHovered ? '48px' : '0px',
                  opacity: isHovered ? 1 : 0,
                }}
              />
              <div 
                className="absolute bottom-4 right-4 border-r border-b border-foreground/50 transition-all duration-700 ease-out"
                style={{
                  width: isHovered ? '48px' : '0px',
                  height: isHovered ? '48px' : '0px',
                  opacity: isHovered ? 1 : 0,
                }}
              />
            </>
          )}

          {/* Scroll-triggered scan line - desktop only */}
          {!isMobile && (
            <div 
              className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent pointer-events-none"
              style={{
                top: `${50 + scrollProgress * 30}%`,
                opacity: Math.abs(scrollProgress) < 0.8 ? 0.5 : 0,
                transition: 'opacity 0.3s',
              }}
            />
          )}
        </div>

        {/* Text content with mobile-optimized animations */}
        <div className="flex items-start justify-between overflow-hidden px-1 md:px-0">
          <div className="overflow-hidden flex-1">
            <h3 
              className="font-display text-xl md:text-2xl lg:text-3xl font-light mb-1 md:mb-2 transition-all duration-400 md:duration-500"
              style={{
                transform: isActive && !isMobile ? 'translateX(8px)' : isVisible ? 'translateY(0)' : 'translateY(100%)',
                color: isActive ? 'hsl(var(--accent))' : 'hsl(var(--foreground))',
                transitionDelay: isVisible ? `${(index % 2) * 80 + 200}ms` : '0ms',
              }}
            >
              {work.title}
            </h3>
            <p 
              className="font-body text-xs md:text-sm text-muted-foreground tracking-wide transition-all duration-400 md:duration-500"
              style={{
                transform: isActive && !isMobile ? 'translateX(8px)' : isVisible ? 'translateY(0)' : 'translateY(100%)',
                transitionDelay: isVisible ? `${(index % 2) * 80 + 280}ms` : '50ms',
              }}
            >
              {work.category}
            </p>
          </div>
          <span 
            className="font-body text-xs md:text-sm text-muted-foreground transition-all duration-400 md:duration-500"
            style={{
              opacity: isActive ? 1 : isVisible ? 0.6 : 0,
              transform: isActive && !isMobile ? 'translateY(-4px)' : isVisible ? 'translateY(0)' : 'translateY(20px)',
              transitionDelay: isVisible ? `${(index % 2) * 80 + 350}ms` : '0ms',
            }}
          >
            {work.year}
          </span>
        </div>

        {/* Animated underline */}
        <div className="mt-3 md:mt-4 h-px bg-border overflow-hidden mx-1 md:mx-0">
          <div 
            className="h-full bg-accent transition-transform duration-500 md:duration-700 ease-out origin-left"
            style={{ 
              transform: isActive 
                ? 'scaleX(1)' 
                : isVisible 
                  ? isMobile ? 'scaleX(0.4)' : `scaleX(${0.3 - scrollProgress * 0.2})` 
                  : 'scaleX(0)',
              transitionDelay: isVisible ? `${(index % 2) * 80 + 400}ms` : '0ms',
            }}
          />
        </div>
      </button>
    </div>
  );
};

const WorksSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const lightboxImages = works.map((work) => ({
    src: work.image,
    title: work.title,
    category: work.category,
  }));

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  return (
    <>
      <section id="works" className="py-16 md:py-32 lg:py-48 bg-background">
        <div className="container mx-auto px-4 md:px-6 lg:px-12">
          {/* Animated header */}
          <div ref={headerRef} className={`mb-10 md:mb-20 lg:mb-32 reveal ${headerVisible ? 'visible' : ''}`}>
            <div className="overflow-hidden">
              <p 
                className="font-body text-xs tracking-[0.2em] md:tracking-[0.3em] uppercase text-muted-foreground mb-2 md:mb-4"
                style={{
                  animation: headerVisible ? 'slideUp 0.8s ease-out forwards' : 'none',
                }}
              >
                Selected Works
              </p>
            </div>
            <div className="overflow-hidden">
              <h2 
                className="font-display text-3xl md:text-5xl lg:text-7xl font-light"
                style={{
                  animation: headerVisible ? 'slideUp 0.8s ease-out 0.1s forwards' : 'none',
                  opacity: 0,
                }}
              >
                Our Portfolio
              </h2>
            </div>
          </div>

          {/* Responsive grid - 2 columns on mobile, optimized spacing */}
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-x-8 md:gap-y-16">
            {works.map((work, index) => (
              <WorkItem 
                key={work.id} 
                work={work} 
                index={index} 
                onClick={() => openLightbox(index)}
              />
            ))}
          </div>
        </div>
      </section>

      <Lightbox
        images={lightboxImages}
        currentIndex={currentImageIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={setCurrentImageIndex}
      />

      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(100%);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 0; }
          50% { opacity: 0.5; }
        }
        
        .perspective-1000 {
          perspective: 1000px;
          transform-style: preserve-3d;
        }
      `}</style>
    </>
  );
};

export default WorksSection;
