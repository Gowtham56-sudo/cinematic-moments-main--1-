import { useState, useRef, useEffect } from 'react';
import { Play, X } from 'lucide-react';
import useScrollReveal from '@/hooks/useScrollReveal';
import SplitText from '@/components/SplitText';
import MagneticButton from '@/components/MagneticButton';
import gallery2 from '@/assets/gallery-2.jpg';

const ShowreelSection = () => {
  const { ref: sectionRef, isVisible } = useScrollReveal({ threshold: 0.2 });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const videoUrl = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4';

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => {
        videoRef.current?.play();
        setIsPlaying(true);
      }, 300);
    } else {
      document.body.style.overflow = '';
      videoRef.current?.pause();
      setIsPlaying(false);
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isModalOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isModalOpen) {
        setIsModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <>
      <section className="relative py-0 bg-background overflow-hidden">
        <div
          ref={sectionRef}
          className={`reveal-scale ${isVisible ? 'visible' : ''}`}
        >
          <div className="relative h-[70vh] lg:h-[90vh] overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
              <img
                src={gallery2}
                alt="Showreel thumbnail"
                className="w-full h-full object-cover transition-transform duration-700"
                style={{ transform: isHovered ? 'scale(1.05)' : 'scale(1)' }}
              />
              <div className="absolute inset-0 bg-background/50" />
            </div>

            {/* Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              {/* Magnetic Play Button */}
              <MagneticButton
                strength={0.4}
                radius={200}
                onClick={() => setIsModalOpen(true)}
                className="mb-8"
              >
                <div
                  className="group relative w-24 h-24 md:w-32 md:h-32 flex items-center justify-center cursor-pointer"
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                >
                  {/* Outer ring */}
                  <div 
                    className="absolute inset-0 border border-foreground/30 rounded-full transition-all duration-700"
                    style={{
                      transform: isHovered ? 'scale(1.2)' : 'scale(1)',
                      borderColor: isHovered ? 'hsl(var(--accent) / 0.5)' : 'hsl(var(--foreground) / 0.3)',
                    }}
                  />
                  
                  {/* Inner ring */}
                  <div 
                    className="absolute inset-2 border border-foreground/50 rounded-full transition-all duration-500"
                    style={{
                      transform: isHovered ? 'scale(1.1)' : 'scale(1)',
                    }}
                  />
                  
                  {/* Pulse animation */}
                  <div className="absolute inset-0 border border-foreground/20 rounded-full animate-ping-slow" />
                  
                  {/* Fill on hover */}
                  <div 
                    className="absolute inset-4 rounded-full bg-accent/20 transition-all duration-500"
                    style={{
                      transform: isHovered ? 'scale(1)' : 'scale(0)',
                      opacity: isHovered ? 1 : 0,
                    }}
                  />
                  
                  {/* Play icon */}
                  <Play 
                    className="w-8 h-8 md:w-10 md:h-10 text-foreground fill-foreground ml-1 transition-all duration-300 relative z-10"
                    style={{
                      transform: isHovered ? 'scale(1.2)' : 'scale(1)',
                      color: isHovered ? 'hsl(var(--accent))' : 'hsl(var(--foreground))',
                    }}
                  />
                </div>
              </MagneticButton>

              {/* Text */}
              <p className="font-body text-xs tracking-[0.4em] uppercase text-muted-foreground mb-2">
                <SplitText text="Watch Our" animation="fade" delay={300} staggerDelay={30} trigger={isVisible} />
              </p>
              <h3 className="font-display text-3xl md:text-5xl lg:text-6xl font-light">
                <SplitText text="Showreel" animation="wave" delay={500} staggerDelay={60} trigger={isVisible} />
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* Video Modal */}
      <div
        className={`fixed inset-0 z-[100] flex items-center justify-center transition-all duration-500 ${
          isModalOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
        onClick={() => setIsModalOpen(false)}
      >
        <div className="absolute inset-0 bg-background/98 backdrop-blur-sm" />

        {/* Close Button with magnetic effect */}
        <MagneticButton
          onClick={() => setIsModalOpen(false)}
          strength={0.5}
          radius={100}
          className="absolute top-6 right-6 z-10"
        >
          <div className="w-12 h-12 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors duration-300 border border-border hover:border-accent">
            <X className="w-6 h-6" />
          </div>
        </MagneticButton>

        {/* Video Container */}
        <div
          className={`relative w-full max-w-6xl mx-4 md:mx-8 transition-all duration-700 ${
            isModalOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative aspect-video bg-charcoal overflow-hidden">
            <video
              ref={videoRef}
              src={videoUrl}
              className="w-full h-full object-cover"
              controls
              playsInline
              onClick={togglePlay}
            />
          </div>

          <div className="mt-6 text-center">
            <p className="font-body text-sm text-muted-foreground tracking-wide">
              Bhavi Studio — 2024 Showreel
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pingSlow {
          0% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.3); opacity: 0; }
          100% { transform: scale(1.3); opacity: 0; }
        }
        .animate-ping-slow {
          animation: pingSlow 3s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
      `}</style>
    </>
  );
};

export default ShowreelSection;
