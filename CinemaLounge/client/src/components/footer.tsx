import { Film } from "lucide-react";
import { SiInstagram, SiFacebook, SiLinkedin, SiVimeo } from "react-icons/si";

const quickLinks = [
  { label: "About Studio", href: "#about" },
  { label: "Membership", href: "#membership" },
  { label: "Facilities", href: "#studios" },
  { label: "Contact", href: "#contact" }
];

const services = [
  { label: "Studio Rental", href: "#" },
  { label: "Equipment Access", href: "#" },
  { label: "Post-Production", href: "#" },
  { label: "Workshops", href: "#" }
];

const legalLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Cookie Policy", href: "#" }
];

const socialLinks = [
  { icon: SiInstagram, href: "#", label: "Instagram" },
  { icon: SiFacebook, href: "#", label: "Facebook" },
  { icon: SiLinkedin, href: "#", label: "LinkedIn" },
  { icon: SiVimeo, href: "#", label: "Vimeo" }
];

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-background border-t border-border py-12" data-testid="footer">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <Film className="text-primary-foreground text-xl" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground" data-testid="footer-brand-name">
                    West LA Film Studios
                  </h3>
                  <p className="text-sm text-muted-foreground" data-testid="footer-brand-tagline">
                    creative community
                  </p>
                </div>
              </div>
              <p className="text-muted-foreground mb-4 leading-relaxed" data-testid="footer-description">
                A creative sanctuary where filmmakers, storytellers, and visionaries come together to craft extraordinary content and build lasting connections.
              </p>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => {
                  const IconComponent = social.icon;
                  return (
                    <a 
                      key={index}
                      href={social.href} 
                      className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all"
                      aria-label={social.label}
                      data-testid={`footer-social-${social.label.toLowerCase()}`}
                    >
                      <IconComponent />
                    </a>
                  );
                })}
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-foreground mb-4" data-testid="footer-quick-links-title">
                Quick Links
              </h4>
              <ul className="space-y-2">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <button 
                      onClick={() => scrollToSection(link.href.replace('#', ''))}
                      className="text-muted-foreground hover:text-primary transition-colors"
                      data-testid={`footer-link-${link.label.toLowerCase().replace(' ', '-')}`}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-foreground mb-4" data-testid="footer-services-title">
                Services
              </h4>
              <ul className="space-y-2">
                {services.map((service, index) => (
                  <li key={index}>
                    <a 
                      href={service.href} 
                      className="text-muted-foreground hover:text-primary transition-colors"
                      data-testid={`footer-service-${service.label.toLowerCase().replace(' ', '-')}`}
                    >
                      {service.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-muted-foreground text-sm" data-testid="footer-copyright">
              © 2025 West LA Film Studios. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              {legalLinks.map((link, index) => (
                <a 
                  key={index}
                  href={link.href} 
                  className="text-muted-foreground hover:text-primary text-sm transition-colors"
                  data-testid={`footer-legal-${link.label.toLowerCase().replace(' ', '-')}`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
