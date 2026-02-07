import { useState, useEffect, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import useScrollReveal from '@/hooks/useScrollReveal';
import SplitText from '@/components/SplitText';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Priya & Arjun',
    location: 'Mumbai',
    quote: 'Bhavi Studio captured our wedding day so beautifully that every time we look at our photos, we relive those magical moments.',
    event: 'Wedding Film & Photography',
  },
  {
    id: 2,
    name: 'Sarah & Michael',
    location: 'Goa',
    quote: 'The team made us feel so comfortable throughout the entire shoot. The final film brought tears to our eyes.',
    event: 'Destination Wedding',
  },
  {
    id: 3,
    name: 'Ananya & Vikram',
    location: 'Udaipur',
    quote: 'Working with Bhavi Studio was an absolute dream. They understood our vision perfectly and delivered a masterpiece.',
    event: 'Pre-Wedding & Wedding',
  },
  {
    id: 4,
    name: 'Jessica & David',
    location: 'Jaipur',
    quote: 'From start to finish, the experience was exceptional. The cinematography is breathtaking, and the photos are pure art.',
    event: 'Royal Wedding',
  },
];

const TestimonialsSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center' });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const scrollPrev = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    emblaApi?.scrollPrev();
    setTimeout(() => setIsTransitioning(false), 700);
  }, [emblaApi, isTransitioning]);

  const scrollNext = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    emblaApi?.scrollNext();
    setTimeout(() => setIsTransitioning(false), 700);
  }, [emblaApi, isTransitioning]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, onSelect]);

  useEffect(() => {
    if (!emblaApi) return;
    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 6000);
    return () => clearInterval(interval);
  }, [emblaApi]);

  return (
    <section className="py-32 lg:py-48 bg-background overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div ref={headerRef} className="text-center mb-20 lg:mb-24">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
            <SplitText text="Client Stories" animation="fade" delay={0} staggerDelay={30} trigger={headerVisible} />
          </p>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-light">
            <SplitText text="What They Say" animation="wave" delay={200} staggerDelay={50} trigger={headerVisible} />
          </h2>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div ref={emblaRef} className="overflow-hidden">
            <div className="flex">
              {testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className="flex-[0_0_100%] min-w-0 md:flex-[0_0_80%] lg:flex-[0_0_60%] px-4 md:px-8"
                >
                  <div
                    className="text-center py-12 lg:py-16 transition-all duration-700"
                    style={{
                      opacity: index === selectedIndex ? 1 : 0.3,
                      transform: index === selectedIndex 
                        ? 'scale(1) rotateY(0deg)' 
                        : 'scale(0.9) rotateY(10deg)',
                      filter: index === selectedIndex ? 'blur(0px)' : 'blur(2px)',
                    }}
                  >
                    <Quote 
                      className="w-12 h-12 text-accent/30 mx-auto mb-8 transition-transform duration-700"
                      style={{
                        transform: index === selectedIndex ? 'rotate(0deg) scale(1)' : 'rotate(-180deg) scale(0.5)',
                      }}
                    />
                    
                    <blockquote className="font-display text-2xl md:text-3xl lg:text-4xl font-light leading-relaxed mb-10 text-foreground">
                      <span className="inline-block transition-transform duration-700" style={{
                        transform: index === selectedIndex ? 'translateY(0)' : 'translateY(20px)',
                      }}>
                        &ldquo;{testimonial.quote}&rdquo;
                      </span>
                    </blockquote>
                    
                    <div 
                      className="transition-all duration-700"
                      style={{
                        opacity: index === selectedIndex ? 1 : 0,
                        transform: index === selectedIndex ? 'translateY(0)' : 'translateY(30px)',
                      }}
                    >
                      <p className="font-display text-xl lg:text-2xl text-accent mb-2">
                        {index === selectedIndex && (
                          <SplitText 
                            text={testimonial.name} 
                            animation="slide" 
                            delay={200} 
                            staggerDelay={40}
                            trigger={true}
                            key={`name-${selectedIndex}`}
                          />
                        )}
                      </p>
                      <p className="font-body text-sm text-muted-foreground tracking-wide">
                        {testimonial.event} • {testimonial.location}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-8 mt-12">
            <button
              onClick={scrollPrev}
              className="w-12 h-12 border border-border hover:border-accent flex items-center justify-center transition-all duration-300 group relative overflow-hidden"
              aria-label="Previous testimonial"
            >
              <div className="absolute inset-0 bg-accent/10 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
              <ChevronLeft className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors relative z-10" />
            </button>

            {/* Animated dots */}
            <div className="flex items-center gap-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => emblaApi?.scrollTo(index)}
                  className="relative h-3 w-3 flex items-center justify-center"
                  aria-label={`Go to testimonial ${index + 1}`}
                >
                  <span 
                    className={`absolute h-px transition-all duration-500 ${
                      index === selectedIndex ? 'w-8 bg-accent' : 'w-4 bg-border hover:bg-muted-foreground'
                    }`}
                  />
                  {index === selectedIndex && (
                    <span className="absolute h-px w-8 bg-accent animate-pulse" />
                  )}
                </button>
              ))}
            </div>

            <button
              onClick={scrollNext}
              className="w-12 h-12 border border-border hover:border-accent flex items-center justify-center transition-all duration-300 group relative overflow-hidden"
              aria-label="Next testimonial"
            >
              <div className="absolute inset-0 bg-accent/10 transform translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
              <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors relative z-10" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
