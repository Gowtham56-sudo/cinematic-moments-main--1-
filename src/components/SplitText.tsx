import { useEffect, useState, useRef } from 'react';

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  staggerDelay?: number;
  animation?: 'wave' | 'scramble' | 'slide' | 'fade' | 'bounce' | 'glitch';
  trigger?: boolean;
}

const SplitText = ({ 
  text, 
  className = '', 
  delay = 0, 
  staggerDelay = 50,
  animation = 'wave',
  trigger = true
}: SplitTextProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrambledText, setScrambledText] = useState(text);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!trigger) return;
    
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay, trigger]);

  // Scramble effect
  useEffect(() => {
    if (animation !== 'scramble' || !isVisible) return;
    
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*';
    let iterations = 0;
    const maxIterations = text.length;
    
    const interval = setInterval(() => {
      setScrambledText(
        text.split('').map((char, index) => {
          if (char === ' ') return ' ';
          if (index < iterations) return text[index];
          return chars[Math.floor(Math.random() * chars.length)];
        }).join('')
      );
      
      iterations += 0.5;
      if (iterations >= maxIterations) {
        clearInterval(interval);
        setScrambledText(text);
      }
    }, 40);

    return () => clearInterval(interval);
  }, [animation, isVisible, text]);

  const getAnimationStyle = (index: number) => {
    const baseDelay = index * staggerDelay;
    
    switch (animation) {
      case 'wave':
        return {
          animationDelay: `${baseDelay}ms`,
          animation: isVisible ? `letterWave 0.6s cubic-bezier(0.23, 1, 0.32, 1) forwards` : 'none',
          opacity: isVisible ? undefined : 0,
          transform: isVisible ? undefined : 'translateY(100%)',
        };
      case 'slide':
        return {
          animationDelay: `${baseDelay}ms`,
          animation: isVisible ? `letterSlide 0.8s cubic-bezier(0.23, 1, 0.32, 1) forwards` : 'none',
          opacity: isVisible ? undefined : 0,
          transform: isVisible ? undefined : 'translateX(-50px) rotate(-10deg)',
        };
      case 'fade':
        return {
          animationDelay: `${baseDelay}ms`,
          animation: isVisible ? `letterFade 0.5s ease-out forwards` : 'none',
          opacity: isVisible ? undefined : 0,
        };
      case 'bounce':
        return {
          animationDelay: `${baseDelay}ms`,
          animation: isVisible ? `letterBounce 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards` : 'none',
          opacity: isVisible ? undefined : 0,
          transform: isVisible ? undefined : 'scale(0) rotate(180deg)',
        };
      case 'glitch':
        return {
          animationDelay: `${baseDelay}ms`,
          animation: isVisible ? `letterGlitch 0.4s steps(2) forwards` : 'none',
          opacity: isVisible ? undefined : 0,
        };
      default:
        return {};
    }
  };

  if (animation === 'scramble') {
    return (
      <span ref={ref} className={`inline-block ${className}`}>
        {scrambledText.split('').map((char, index) => (
          <span
            key={index}
            className="inline-block transition-all duration-100"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
              transitionDelay: `${index * 20}ms`,
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </span>
    );
  }

  return (
    <>
      <span ref={ref} className={`inline-block ${className}`}>
        {text.split('').map((char, index) => (
          <span
            key={index}
            className="inline-block"
            style={getAnimationStyle(index)}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </span>
      <style>{`
        @keyframes letterWave {
          0% { opacity: 0; transform: translateY(100%) rotate(10deg); }
          60% { transform: translateY(-10%) rotate(-2deg); }
          100% { opacity: 1; transform: translateY(0) rotate(0); }
        }
        
        @keyframes letterSlide {
          0% { opacity: 0; transform: translateX(-50px) rotate(-10deg) scale(0.8); }
          100% { opacity: 1; transform: translateX(0) rotate(0) scale(1); }
        }
        
        @keyframes letterFade {
          0% { opacity: 0; filter: blur(10px); }
          100% { opacity: 1; filter: blur(0); }
        }
        
        @keyframes letterBounce {
          0% { opacity: 0; transform: scale(0) rotate(180deg); }
          60% { transform: scale(1.2) rotate(-10deg); }
          100% { opacity: 1; transform: scale(1) rotate(0); }
        }
        
        @keyframes letterGlitch {
          0% { opacity: 0; transform: translate(0); clip-path: inset(0 0 100% 0); }
          25% { transform: translate(-2px, 2px); clip-path: inset(0 0 50% 0); }
          50% { transform: translate(2px, -2px); clip-path: inset(50% 0 0 0); }
          75% { transform: translate(-1px, 1px); clip-path: inset(25% 0 25% 0); }
          100% { opacity: 1; transform: translate(0); clip-path: inset(0); }
        }
      `}</style>
    </>
  );
};

export default SplitText;
