import { ReactNode, useRef, useState, useEffect } from 'react';

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  transition?: 'clip' | 'skew' | 'blur' | 'split' | 'diagonal' | 'curtain';
}

const SectionReveal = ({ children, className = '', transition = 'clip' }: SectionRevealProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '-50px' }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  const getTransitionStyles = () => {
    switch (transition) {
      case 'clip':
        return {
          clipPath: isVisible ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)',
          transition: 'clip-path 1.2s cubic-bezier(0.77, 0, 0.175, 1)',
        };
      case 'skew':
        return {
          transform: isVisible ? 'skewY(0deg) translateY(0)' : 'skewY(5deg) translateY(100px)',
          opacity: isVisible ? 1 : 0,
          transition: 'all 1s cubic-bezier(0.23, 1, 0.32, 1)',
        };
      case 'blur':
        return {
          filter: isVisible ? 'blur(0px)' : 'blur(20px)',
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'scale(1)' : 'scale(1.1)',
          transition: 'all 1.2s cubic-bezier(0.23, 1, 0.32, 1)',
        };
      case 'split':
        return {
          clipPath: isVisible 
            ? 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' 
            : 'polygon(50% 0, 50% 0, 50% 100%, 50% 100%)',
          transition: 'clip-path 1s cubic-bezier(0.77, 0, 0.175, 1)',
        };
      case 'diagonal':
        return {
          clipPath: isVisible 
            ? 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' 
            : 'polygon(0 0, 0 0, 0 100%, 0 100%)',
          transition: 'clip-path 1.4s cubic-bezier(0.77, 0, 0.175, 1)',
        };
      case 'curtain':
        return {
          transform: isVisible ? 'scaleY(1)' : 'scaleY(0)',
          transformOrigin: 'top',
          transition: 'transform 1s cubic-bezier(0.77, 0, 0.175, 1)',
        };
      default:
        return {};
    }
  };

  return (
    <div ref={ref} className={className} style={getTransitionStyles()}>
      {children}
    </div>
  );
};

export default SectionReveal;
