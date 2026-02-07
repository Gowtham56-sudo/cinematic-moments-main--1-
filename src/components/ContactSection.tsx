import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import useScrollReveal from '@/hooks/useScrollReveal';
import SplitText from '@/components/SplitText';
import MagneticButton from '@/components/MagneticButton';

const ContactSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const { ref: formRef, isVisible: formVisible } = useScrollReveal();
  const { ref: infoRef, isVisible: infoVisible } = useScrollReveal();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: 'Message sent',
      description: "We'll get back to you soon.",
    });

    setIsSubmitting(false);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="contact" className="py-32 lg:py-48 bg-charcoal overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Info */}
          <div
            ref={infoRef}
            className={`reveal-left ${infoVisible ? 'visible' : ''}`}
          >
            <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
              <SplitText text="Get in Touch" animation="fade" delay={0} staggerDelay={30} trigger={infoVisible} />
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light mb-8">
              <SplitText text="Let's Create" animation="wave" delay={200} staggerDelay={50} trigger={infoVisible} />
              <br />
              <span className="text-accent">
                <SplitText text="Together" animation="wave" delay={500} staggerDelay={60} trigger={infoVisible} />
              </span>
            </h2>
            <p className="font-body text-muted-foreground text-lg leading-relaxed mb-12 max-w-md">
              Ready to capture your story? We would love to hear from you. 
              Reach out and let us discuss your vision.
            </p>

            <div className="space-y-6">
              <div>
                <p className="font-body text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2">
                  Email
                </p>
                <MagneticButton as="a" href="mailto:hello@bhavistudio.com" strength={0.3} className="inline-block">
                  <span className="font-body text-lg hover:text-accent transition-colors duration-300">
                    hello@bhavistudio.com
                  </span>
                </MagneticButton>
              </div>
              <div>
                <p className="font-body text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2">
                  Phone
                </p>
                <MagneticButton as="a" href="tel:+1234567890" strength={0.3} className="inline-block">
                  <span className="font-body text-lg hover:text-accent transition-colors duration-300">
                    +1 (234) 567-890
                  </span>
                </MagneticButton>
              </div>
              <div>
                <p className="font-body text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2">
                  Location
                </p>
                <p className="font-body text-lg">
                  Mumbai, India
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div
            ref={formRef}
            className={`reveal-right ${formVisible ? 'visible' : ''}`}
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="font-body text-xs tracking-[0.2em] uppercase text-muted-foreground block mb-3">
                    Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    required
                    placeholder="Your name"
                    className="bg-transparent border-border focus:border-accent rounded-none h-12 font-body transition-all duration-300 hover:border-accent/50"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="font-body text-xs tracking-[0.2em] uppercase text-muted-foreground block mb-3">
                    Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="your@email.com"
                    className="bg-transparent border-border focus:border-accent rounded-none h-12 font-body transition-all duration-300 hover:border-accent/50"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="font-body text-xs tracking-[0.2em] uppercase text-muted-foreground block mb-3">
                  Subject
                </label>
                <Input
                  id="subject"
                  name="subject"
                  required
                  placeholder="Wedding Film, Photography, etc."
                  className="bg-transparent border-border focus:border-accent rounded-none h-12 font-body transition-all duration-300 hover:border-accent/50"
                />
              </div>

              <div>
                <label htmlFor="message" className="font-body text-xs tracking-[0.2em] uppercase text-muted-foreground block mb-3">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  placeholder="Tell us about your project..."
                  rows={6}
                  className="bg-transparent border-border focus:border-accent rounded-none resize-none font-body transition-all duration-300 hover:border-accent/50"
                />
              </div>

              {/* Magnetic Submit Button */}
              <MagneticButton 
                strength={0.15} 
                radius={200}
                className="w-full"
              >
                <button
                  type="submit"
                  disabled={isSubmitting}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                  className="relative w-full h-14 overflow-hidden rounded-none font-body text-sm tracking-[0.2em] uppercase transition-all duration-500 border border-foreground group"
                >
                  {/* Background fill animation */}
                  <span 
                    className="absolute inset-0 bg-foreground transition-transform duration-500 origin-left"
                    style={{ transform: isHovered ? 'scaleX(1)' : 'scaleX(0)' }}
                  />
                  
                  {/* Text */}
                  <span 
                    className="relative z-10 transition-colors duration-500"
                    style={{ color: isHovered ? 'hsl(var(--background))' : 'hsl(var(--foreground))' }}
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </span>

                  {/* Arrow animation */}
                  <span 
                    className="absolute right-6 top-1/2 -translate-y-1/2 transition-all duration-500"
                    style={{ 
                      opacity: isHovered ? 1 : 0,
                      transform: isHovered ? 'translateX(0) translateY(-50%)' : 'translateX(-20px) translateY(-50%)',
                    }}
                  >
                    <svg 
                      width="20" 
                      height="20" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2"
                      style={{ color: 'hsl(var(--background))' }}
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </span>
                </button>
              </MagneticButton>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
