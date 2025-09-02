import { useState } from "react";
import { Phone, Mail, Clock, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { SiInstagram, SiFacebook, SiLinkedin, SiVimeo } from "react-icons/si";

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    content: "(310) 555-FILM"
  },
  {
    icon: Mail,
    title: "Email",
    content: "hello@westlafilmstudios.com"
  },
  {
    icon: Clock,
    title: "Hours",
    content: "Mon-Sun: 10 AM – 6 PM"
  },
  {
    icon: MapPin,
    title: "Address",
    content: "West LA Film Studios\n1234 Creative Blvd\nWest Los Angeles, CA 90025"
  }
];

const interestOptions = [
  "Send me details about the lounge's hours of operation.",
  "Send me information on setting up a personal tour.",
  "Send me information on membership plans – daily, weekly, monthly, quarterly.",
  "I'd like to speak to someone about holding an event there.",
  "Send me information about your podcast studio.",
  "Send me information about the benefits of membership.",
  "Do you offer free classes or other activities just for members?",
  "Send me information about the types of groups that use West LA for meetups.",
  "I have a different inquiry."
];

export default function ContactSection() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState("");
  const [message, setMessage] = useState("");
  const [emailUpdates, setEmailUpdates] = useState(false);
  
  const { toast } = useToast();

  const contactMutation = useMutation({
    mutationFn: async (contactData: any) => {
      return apiRequest('POST', '/api/contact', contactData);
    },
    onSuccess: () => {
      toast({
        title: "Message Sent Successfully!",
        description: "Thank you for reaching out. We'll get back to you within 24 hours.",
      });
      // Reset form
      setFirstName("");
      setLastName("");
      setEmail("");
      setPhone("");
      setInterest("");
      setMessage("");
      setEmailUpdates(false);
    },
    onError: (error: any) => {
      toast({
        title: "Message Failed to Send",
        description: error.message || "Please try again or contact us directly.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!firstName || !lastName || !email || !interest) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    contactMutation.mutate({
      firstName,
      lastName,
      email,
      phone,
      interest,
      message,
      emailUpdates,
    });
  };

  return (
    <section id="contact" className="py-20 bg-background" data-testid="contact-section">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-foreground" data-testid="contact-title">
                why <span className="text-primary">west la?</span>
              </h2>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed" data-testid="contact-description">
                We're always happy to meet new people and share our vision with other good people. If you're interested in learning more about West LA Film Studios as a whole, membership benefits and dues, or just want to set up a time to tour the facility, please let us know by using the form below and one of our team members will get back to you shortly.
              </p>

              <div className="space-y-6">
                {contactInfo.map((info, index) => {
                  const IconComponent = info.icon;
                  return (
                    <div key={index} className="flex items-center space-x-4" data-testid={`contact-info-${index}`}>
                      <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                        <IconComponent className="text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">{info.title}</h4>
                        <p className="text-muted-foreground whitespace-pre-line">{info.content}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 flex space-x-4">
                <a 
                  href="#" 
                  className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all"
                  data-testid="social-instagram"
                >
                  <SiInstagram />
                </a>
                <a 
                  href="#" 
                  className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all"
                  data-testid="social-facebook"
                >
                  <SiFacebook />
                </a>
                <a 
                  href="#" 
                  className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all"
                  data-testid="social-linkedin"
                >
                  <SiLinkedin />
                </a>
                <a 
                  href="#" 
                  className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all"
                  data-testid="social-vimeo"
                >
                  <SiVimeo />
                </a>
              </div>
            </div>

            <Card className="bg-card rounded-2xl border border-border">
              <CardContent className="p-8">
                <h3 className="text-2xl font-serif font-bold mb-6 text-card-foreground" data-testid="contact-form-title">
                  contact us
                </h3>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Input 
                      type="text" 
                      placeholder="First Name *" 
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      required
                      data-testid="input-contact-first-name"
                    />
                    <Input 
                      type="text" 
                      placeholder="Last Name *" 
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      required
                      data-testid="input-contact-last-name"
                    />
                  </div>
                  
                  <Input 
                    type="email" 
                    placeholder="Email Address *" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    data-testid="input-contact-email"
                  />
                  
                  <Input 
                    type="tel" 
                    placeholder="Phone Number (Optional)" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    data-testid="input-contact-phone"
                  />
                  
                  <Select value={interest} onValueChange={setInterest} required>
                    <SelectTrigger data-testid="select-interest">
                      <SelectValue placeholder="What's your interest? *" />
                    </SelectTrigger>
                    <SelectContent>
                      {interestOptions.map((option, index) => (
                        <SelectItem key={index} value={option}>
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  
                  <Textarea 
                    rows={4} 
                    placeholder="Tell us about your project or goals..." 
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="resize-none"
                    data-testid="textarea-message"
                  />
                  
                  <div className="flex items-center space-x-3">
                    <Checkbox 
                      id="email-updates" 
                      checked={emailUpdates}
                      onCheckedChange={(checked) => setEmailUpdates(checked as boolean)}
                      data-testid="checkbox-email-updates"
                    />
                    <label htmlFor="email-updates" className="text-muted-foreground">
                      Send me updates about studio events and workshops
                    </label>
                  </div>
                  
                  <Button 
                    type="submit" 
                    disabled={contactMutation.isPending}
                    className="w-full bg-primary text-primary-foreground py-4 rounded-lg font-semibold text-lg hover:bg-primary/90 transition-all"
                    data-testid="button-send-message"
                  >
                    <Send className="mr-2" />
                    {contactMutation.isPending ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
