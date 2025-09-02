import { Play, Calendar, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center video-background film-grain" data-testid="hero-section">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080" 
          alt="Film studio with professional lighting equipment" 
          className="w-full h-full object-cover" 
        />
      </div>
      
      <div className="video-overlay"></div>
      
      <div className="content-over-video text-center px-4 max-w-4xl mx-auto">
        <div className="mb-8">
          <div className="inline-flex items-center bg-primary/20 text-primary px-4 py-2 rounded-full mb-6" data-testid="status-badge">
            <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
            <span className="text-sm font-medium">Now Open</span>
          </div>
        </div>
        
        <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-foreground" data-testid="hero-title">
          West LA's <span className="text-primary typewriter inline-block">Living Room</span>
        </h2>
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed" data-testid="hero-description">
          Here, creativity and conversation hum. Film, innovation, and wellness mingle in mismatched cups of community. Mindfulness isn't a buzzword—it's the rhythm. Like a rediscovered love letter, West LA Film Studios celebrates the raw and fleeting, embracing both the known and unknown. You flow in, you spark, you leave charged—and a little more whole.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            onClick={() => scrollToSection('membership')}
            className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary/90 transition-all transform hover:scale-105"
            data-testid="button-join-community"
          >
            JOIN WEST LA
          </Button>
        </div>
        
        <div className="mt-8">
          <h4 className="text-lg font-medium text-primary mb-2">Share in the Extraordinary.</h4>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-center">
        <button 
          onClick={() => scrollToSection('about')}
          className="animate-bounce text-muted-foreground hover:text-primary transition-colors"
          data-testid="scroll-indicator"
        >
          <ChevronDown className="text-2xl" />
        </button>
      </div>
    </section>
  );
}
