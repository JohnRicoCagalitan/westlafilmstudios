import { Button } from "@/components/ui/button";

const podcastEquipment = [
  "Dynamic microphones with cardioid polar patterns",
  "Studio-grade condenser microphones", 
  "Audio interface with multi-channel recording",
  "Mixer with preamps and EQ controls",
  "Closed-back studio headphones",
  "Boom arms with shock mounts",
  "Pop filters",
  "Portable field recorder",
  "Acoustic panels for sound treatment",
  "High-performance laptop with editing software"
];

export default function ProductionStudio() {
  return (
    <section className="py-20 bg-background" data-testid="production-studio-section">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-foreground" data-testid="production-studio-title">
                podcast <span className="text-primary">studio</span>
              </h2>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed" data-testid="production-studio-description">
                Our podcast studio is a state-of-the-art creative hub designed to bring your audio vision to life. This space offers a seamless blend of comfort and professionalism, equipped with top-tier recording technology and acoustically treated for pristine sound. Whether you're recording solo episodes, hosting dynamic interviews, live streaming, or producing immersive storytelling, our setup ensures every word is captured with clarity and depth.
              </p>
              
              <ul className="space-y-3 text-muted-foreground mb-8">
                {podcastEquipment.map((item, index) => (
                  <li key={index} className="flex items-start space-x-3" data-testid={`equipment-${index}`}>
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Button 
                className="mt-4 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-all"
                data-testid="button-more-info-studio"
              >
                MORE INFO
              </Button>
            </div>

            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Professional film production studio with cameras and lighting" 
                className="rounded-2xl shadow-2xl w-full"
                data-testid="production-studio-image"
              />
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
