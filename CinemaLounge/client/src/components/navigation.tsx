import { useState } from "react";
import { Film, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/90 backdrop-blur-md border-b border-border" data-testid="navigation">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Film className="text-primary-foreground text-xl" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">West LA Film Studios</h1>
              <p className="text-xs text-muted-foreground">creative community</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('about')}
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="nav-about"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('membership')}
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="nav-membership"
            >
              Membership
            </button>
            <button 
              onClick={() => scrollToSection('studios')}
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="nav-studios"
            >
              Studios
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="nav-contact"
            >
              Contact
            </button>
            <Button 
              onClick={() => scrollToSection('tour-booking')}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              data-testid="nav-book-tour"
            >
              Book Tour
            </Button>
          </div>

          <button 
            className="md:hidden text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="mobile-menu-toggle"
          >
            {isMobileMenuOpen ? <X className="text-xl" /> : <Menu className="text-xl" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border pt-4" data-testid="mobile-menu">
            <div className="flex flex-col space-y-4">
              <button 
                onClick={() => scrollToSection('about')}
                className="text-left text-muted-foreground hover:text-foreground transition-colors"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('membership')}
                className="text-left text-muted-foreground hover:text-foreground transition-colors"
              >
                Membership
              </button>
              <button 
                onClick={() => scrollToSection('studios')}
                className="text-left text-muted-foreground hover:text-foreground transition-colors"
              >
                Studios
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="text-left text-muted-foreground hover:text-foreground transition-colors"
              >
                Contact
              </button>
              <Button 
                onClick={() => scrollToSection('tour-booking')}
                className="bg-primary text-primary-foreground hover:bg-primary/90 w-full"
              >
                Book Tour
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
