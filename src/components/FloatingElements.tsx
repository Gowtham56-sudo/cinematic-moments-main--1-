const FloatingElements = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Large gradient orb - top right */}
      <div 
        className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-20 blur-3xl float-slow"
        style={{
          background: 'radial-gradient(circle, hsl(var(--accent) / 0.3) 0%, transparent 70%)',
        }}
      />
      
      {/* Medium orb - bottom left */}
      <div 
        className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full opacity-15 blur-2xl float-delayed"
        style={{
          background: 'radial-gradient(circle, hsl(var(--gold) / 0.2) 0%, transparent 70%)',
        }}
      />
      
      {/* Small floating particles */}
      <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-accent/30 rounded-full float blur-sm" />
      <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-foreground/20 rounded-full float-delayed" />
      <div className="absolute top-2/3 left-1/5 w-1.5 h-1.5 bg-accent/20 rounded-full float-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-2 h-2 bg-foreground/10 rounded-full float" />
      <div className="absolute top-1/2 right-1/5 w-1 h-1 bg-accent/40 rounded-full float-delayed" />
      
      {/* Morphing shape */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-5 morph"
        style={{
          background: 'linear-gradient(135deg, hsl(var(--accent)) 0%, transparent 50%)',
        }}
      />
      
      {/* Drifting lines */}
      <div className="absolute top-20 left-10 w-px h-32 bg-gradient-to-b from-transparent via-foreground/10 to-transparent drift-y" />
      <div className="absolute bottom-40 right-20 w-px h-24 bg-gradient-to-b from-transparent via-accent/20 to-transparent drift-y" style={{ animationDelay: '3s' }} />
      <div className="absolute top-1/3 right-10 w-24 h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent drift-x" />
    </div>
  );
};

export default FloatingElements;
