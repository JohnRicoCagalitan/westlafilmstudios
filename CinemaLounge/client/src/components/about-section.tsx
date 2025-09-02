import { Button } from "@/components/ui/button";

export default function AboutSection() {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="about" className="py-20 bg-card wabi-sabi-texture" data-testid="about-section">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-card-foreground" data-testid="about-title">
              membership <span className="text-primary">experience</span>
            </h2>
          </div>

          <div className="text-center space-y-8">
            <p className="text-xl text-muted-foreground leading-relaxed max-w-4xl mx-auto" data-testid="about-description-1">
              Membership isn't just about paying a monthly fee for a comfy space away from roommates, barking dogs, nosy neighbors, and busy streets.
            </p>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-4xl mx-auto" data-testid="about-description-2">
              At West LA Film Studios, membership is about what you'll get out of being a part of a community and what you'll contribute to that community.
            </p>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-4xl mx-auto" data-testid="about-description-3">
              Experiences and observation, interactions and engagement, listening and learning.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto" data-testid="about-description-4">
              For more information on membership and the benefits you'll enjoy, contact us <a href="#contact" className="text-primary hover:underline">HERE</a> to speak with a team member or set up a personalized tour.
            </p>
            
            <Button 
              onClick={() => scrollToSection('membership')}
              className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary/90 transition-all"
              data-testid="button-more-info"
            >
              MORE INFO
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
