import { useState } from "react";
import { QrCode, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

export default function MemberCheckIn() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const checkInMutation = useMutation({
    mutationFn: async (checkInData: any) => {
      return apiRequest('POST', '/api/member-checkin', checkInData);
    },
    onSuccess: (response: any) => {
      const data = response.json();
      toast({
        title: "Check-in Successful!",
        description: data.message || "Welcome to West LA Film Studios!",
      });
      setEmail("");
    },
    onError: (error: any) => {
      toast({
        title: "Check-in Failed",
        description: error.message || "Please check your email address and try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      toast({
        title: "Email Required",
        description: "Please enter your membership email address.",
        variant: "destructive",
      });
      return;
    }

    checkInMutation.mutate({ email });
  };

  const handleQRScan = () => {
    // In a real implementation, this would open camera for QR scanning
    toast({
      title: "QR Scanner",
      description: "QR code scanning would be implemented here with camera access.",
    });
  };

  return (
    <section className="py-16 bg-secondary" data-testid="member-checkin-section">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-secondary-foreground" data-testid="checkin-title">
            Member <span className="text-primary">Check-In</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8" data-testid="checkin-subtitle">
            Quick and seamless access to your creative sanctuary
          </p>

          <Card className="bg-card rounded-2xl border border-border max-w-md mx-auto">
            <CardContent className="p-8">
              <div className="mb-6">
                <div className="w-24 h-24 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <QrCode className="text-primary text-3xl" />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground" data-testid="checkin-form-title">
                  Quick Check-In
                </h3>
                <p className="text-muted-foreground" data-testid="checkin-form-description">
                  Use your membership email for instant access
                </p>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input 
                  type="email" 
                  placeholder="Membership Email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  data-testid="input-member-email"
                />
                
                <div className="space-y-3">
                  <Button 
                    type="submit"
                    disabled={checkInMutation.isPending}
                    className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:bg-primary/90 transition-all"
                    data-testid="button-checkin"
                  >
                    {checkInMutation.isPending ? "Checking In..." : "Check In"}
                  </Button>
                  
                  <div className="text-muted-foreground text-sm">or</div>
                  
                  <Button 
                    type="button"
                    variant="outline"
                    onClick={handleQRScan}
                    className="w-full border border-border text-card-foreground hover:bg-primary/10 hover:border-primary transition-all"
                    data-testid="button-qr-scan"
                  >
                    <Camera className="mr-2" />
                    Scan QR Code
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
