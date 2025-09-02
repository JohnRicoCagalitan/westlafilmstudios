import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const galleryImages = [
  {
    src: "https://pixabay.com/get/g5173e7a6337c0b56d73fa164785a0691670a76788ed972243bca505bda9eef3b5439449ddce19fa2316f0daebd8708bb75663edc71becf68f327f634916e148e_1280.jpg",
    alt: "Modern film studio with professional lighting setup",
    title: "Main Production Stage"
  },
  {
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    alt: "Cozy creative workspace with comfortable seating",
    title: "Creative Lounge"
  },
  {
    src: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    alt: "Professional podcast recording studio setup",
    title: "Audio Production Suite"
  },
  {
    src: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    alt: "Modern office meeting room with large windows",
    title: "Private Meeting Spaces"
  },
  {
    src: "https://images.unsplash.com/photo-1551731409-43eb3e517a1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    alt: "Film editing bay with multiple monitors",
    title: "Post-Production Suites"
  },
  {
    src: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    alt: "Comfortable lounge seating area with warm lighting",
    title: "Community Spaces"
  }
];

const amenities = [
  "Private editing suites and collaborative workspaces",
  "Complimentary craft beverages and healthy snacks",
  "Reservable screening rooms and meeting spaces",
  "Community events and exclusive screenings"
];

export default function StudioSpaces() {
  return (
    <section id="studios" className="py-20 bg-card" data-testid="studios-section">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-card-foreground" data-testid="studios-title">
              the <span className="text-primary">space</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed" data-testid="studios-description">
              West LA Film Studios' interior embraces the wabi-sabi style of philosophy—a celebration of simplicity, imperfection, and natural beauty. Reclaimed wood, soft lighting, and organic textiles create an environment that invites introspection and relaxation. Thoughtfully crafted to engage the senses, our space is a haven of calm amidst West LA's dynamic creative energy, enriched by greenery and natural elements.
            </p>
          </div>

          {/* Studio Gallery */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12" data-testid="studios-gallery">
            {galleryImages.map((image, index) => (
              <div key={index} className="relative group overflow-hidden rounded-2xl" data-testid={`gallery-image-${index}`}>
                <img 
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300" 
                />
                <div className="absolute inset-0 bg-background/20 group-hover:bg-background/40 transition-colors duration-300"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="font-semibold" data-testid={`gallery-title-${index}`}>{image.title}</h3>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-secondary rounded-2xl p-8 md:p-12" data-testid="studios-details">
            <div className="text-center space-y-8">
              <p className="text-xl text-muted-foreground leading-relaxed" data-testid="studios-details-description-1">
                Every corner serves a purpose: private nooks for quiet reflection and larger communal tables for vibrant discussions and collaboration. And yes, if you must use our space to work, we can accommodate that too, with complimentary bottomless coffee, tea and sparkling water.
              </p>
              <p className="text-xl text-muted-foreground leading-relaxed" data-testid="studios-details-description-2">
                We even have a small private meeting space you can reserve, although you might have to compete with others using it for a game of Risk or Dungeons and Dragons – yeah, that's still a very cool thing.
              </p>
              
              <Button 
                className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary/90 transition-all"
                data-testid="button-book-tour-space"
              >
                BOOK A TOUR
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
