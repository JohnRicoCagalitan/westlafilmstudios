import { Button } from "@/components/ui/button";

const benefits = [
  "Connect with others in your community",
  "Learn about new and interesting subject matter", 
  "Experience unique and exciting entertainment",
  "Meet new people and learn about different cultures",
  "Decompress, relax, unwind, chill, or just hang out with friends while enjoying complimentary beverages, snacks, and the occasional goodie."
];

export default function MembershipBenefits() {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="membership" className="py-20 bg-background" data-testid="membership-section">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-foreground" data-testid="membership-title">
              west la member <span className="text-primary">benefits</span>
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <ul className="space-y-6 text-lg text-muted-foreground">
              {benefits.map((benefit, index) => (
                <li 
                  key={index}
                  className="flex items-start space-x-4 p-4 rounded-lg hover:bg-card/50 transition-all"
                  data-testid={`benefit-item-${index}`}
                >
                  <div className="w-2 h-2 bg-primary rounded-full mt-3 flex-shrink-0"></div>
                  <span className="leading-relaxed">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-center mt-12">
            <h3 className="text-2xl font-serif font-bold mb-4 text-foreground">book a tour</h3>
            <Button 
              onClick={() => scrollToSection('tour-booking')}
              className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary/90 transition-all"
              data-testid="button-choose-date"
            >
              CHOOSE A DATE
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
