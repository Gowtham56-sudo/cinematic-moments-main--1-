import { useEffect, useCallback, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface LightboxProps {
  images: { src: string; title: string; category: string }[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

const Lightbox = ({ images, currentIndex, isOpen, onClose, onNavigate }: LightboxProps) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [displayIndex, setDisplayIndex] = useState(currentIndex);

  useEffect(() => {
    setDisplayIndex(currentIndex);
  }, [currentIndex]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    },
    [isOpen, currentIndex]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    const newIndex = currentIndex === 0 ? images.length - 1 : currentIndex - 1;
    onNavigate(newIndex);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    const newIndex = currentIndex === images.length - 1 ? 0 : currentIndex + 1;
    onNavigate(newIndex);
    setTimeout(() => setIsAnimating(false), 500);
  };

  if (!isOpen) return null;

  const currentImage = images[currentIndex];

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center transition-all duration-500 ${
        isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
      }`}
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-background/95 backdrop-blur-md" />

      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-10 w-12 h-12 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors duration-300"
        aria-label="Close lightbox"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Navigation - Previous */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          handlePrev();
        }}
        className="absolute left-4 md:left-8 z-10 w-12 h-12 flex items-center justify-center border border-border hover:border-accent text-muted-foreground hover:text-foreground transition-all duration-300"
        aria-label="Previous image"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Navigation - Next */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          handleNext();
        }}
        className="absolute right-4 md:right-8 z-10 w-12 h-12 flex items-center justify-center border border-border hover:border-accent text-muted-foreground hover:text-foreground transition-all duration-300"
        aria-label="Next image"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Image Container */}
      <div
        className="relative w-full h-full flex items-center justify-center p-16 md:p-24"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative max-w-5xl w-full h-full flex flex-col items-center justify-center">
          {/* Image */}
          <div className="relative w-full flex-1 flex items-center justify-center overflow-hidden">
            <img
              key={currentIndex}
              src={currentImage.src}
              alt={currentImage.title}
              className="max-w-full max-h-full object-contain animate-lightbox-in"
            />
          </div>

          {/* Caption */}
          <div className="mt-8 text-center animate-fade-in">
            <h3 className="font-display text-2xl md:text-3xl font-light mb-2">
              {currentImage.title}
            </h3>
            <p className="font-body text-sm text-muted-foreground tracking-wide">
              {currentImage.category}
            </p>
          </div>

          {/* Image Counter */}
          <div className="mt-6 flex items-center gap-4">
            <span className="font-body text-sm text-muted-foreground">
              {String(currentIndex + 1).padStart(2, '0')}
            </span>
            <div className="w-16 h-px bg-border relative overflow-hidden">
              <div
                className="absolute left-0 top-0 h-full bg-accent transition-all duration-500"
                style={{ width: `${((currentIndex + 1) / images.length) * 100}%` }}
              />
            </div>
            <span className="font-body text-sm text-muted-foreground">
              {String(images.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes lightboxIn {
          0% {
            opacity: 0;
            transform: scale(0.95);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        .animate-lightbox-in {
          animation: lightboxIn 0.5s cubic-bezier(0.23, 1, 0.32, 1) forwards;
        }
        
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out 0.2s forwards;
          opacity: 0;
        }
        
        @keyframes fadeIn {
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default Lightbox;
