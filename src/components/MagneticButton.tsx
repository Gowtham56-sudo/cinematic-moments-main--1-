import { useRef, useState, ReactNode } from 'react';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  radius?: number;
  onClick?: () => void;
  as?: 'button' | 'a';
  href?: string;
}

const MagneticButton = ({
  children,
  className = '',
  strength = 0.3,
  radius = 150,
  onClick,
  as = 'button',
  href,
}: MagneticButtonProps) => {
  const ref = useRef<HTMLButtonElement & HTMLAnchorElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

    if (distance < radius) {
      const factor = 1 - distance / radius;
      setPosition({
        x: distanceX * strength * factor,
        y: distanceY * strength * factor,
      });
    }
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
    setIsHovered(false);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const Component = as;

  return (
    <Component
      ref={ref}
      className={`magnetic-button ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      onClick={onClick}
      href={as === 'a' ? href : undefined}
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
        transition: isHovered 
          ? 'transform 0.15s cubic-bezier(0.23, 1, 0.32, 1)' 
          : 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)',
      }}
    >
      <span 
        className="magnetic-button-content inline-flex items-center justify-center w-full h-full"
        style={{
          transform: `translate(${position.x * 0.3}px, ${position.y * 0.3}px)`,
          transition: isHovered 
            ? 'transform 0.15s cubic-bezier(0.23, 1, 0.32, 1)' 
            : 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)',
        }}
      >
        {children}
      </span>
    </Component>
  );
};

export default MagneticButton;
