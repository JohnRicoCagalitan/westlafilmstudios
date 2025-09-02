import { useState } from "react";
import { Calendar as CalendarIcon, CalendarCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { format } from "date-fns";

export default function TourBooking() {
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch available times for selected date
  const { data: availableTimes = [] } = useQuery<string[]>({
    queryKey: ["/api/available-times", selectedDate ? format(selectedDate, 'yyyy-MM-dd') : ''],
    enabled: !!selectedDate,
  });

  const bookingMutation = useMutation({
    mutationFn: async (bookingData: any) => {
      return apiRequest('POST', '/api/tour-bookings', bookingData);
    },
    onSuccess: () => {
      toast({
        title: "Tour Booked Successfully!",
        description: "We'll send you a confirmation email shortly. We look forward to meeting you!",
      });
      // Reset form
      setSelectedDate(undefined);
      setSelectedTime("");
      setFirstName("");
      setLastName("");
      setEmail("");
      setPhone("");
      queryClient.invalidateQueries({ queryKey: ["/api/tour-bookings"] });
    },
    onError: (error: any) => {
      toast({
        title: "Booking Failed",
        description: error.message || "Please try again or contact us directly.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedDate || !selectedTime || !firstName || !lastName || !email) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields and select a date and time.",
        variant: "destructive",
      });
      return;
    }

    bookingMutation.mutate({
      firstName,
      lastName,
      email,
      phone,
      tourDate: format(selectedDate, 'yyyy-MM-dd'),
      tourTime: selectedTime,
    });
  };

  return (
    <section id="tour-booking" className="py-20 bg-muted wabi-sabi-texture" data-testid="tour-booking-section">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-foreground" data-testid="tour-booking-title">
            Experience <span className="text-primary">West LA Film Studios</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-12 leading-relaxed" data-testid="tour-booking-description">
            We're always excited to meet fellow creators and share our vision with passionate filmmakers. Book a personalized tour to explore our facilities, meet our community, and discover how we can support your creative journey.
          </p>

          <Card className="bg-card rounded-2xl border border-border">
            <CardContent className="p-8 md:p-12">
              <h3 className="text-2xl font-serif font-bold mb-8 text-card-foreground" data-testid="tour-booking-form-title">
                Schedule Your Tour
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-semibold mb-4 text-card-foreground" data-testid="date-selection-title">Select Date</h4>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full justify-start text-left font-normal"
                          data-testid="date-picker-trigger"
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {selectedDate ? format(selectedDate, "PPP") : "Pick a date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={selectedDate}
                          onSelect={setSelectedDate}
                          disabled={(date) => date < new Date() || date < new Date("1900-01-01")}
                          initialFocus
                          data-testid="date-picker-calendar"
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-4 text-card-foreground" data-testid="time-selection-title">Available Times</h4>
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {selectedDate ? (
                        availableTimes.length > 0 ? (
                          availableTimes.map((time: string, index: number) => (
                            <button
                              key={index}
                              type="button"
                              onClick={() => setSelectedTime(time)}
                              className={`w-full text-left px-4 py-3 rounded-lg border transition-all ${
                                selectedTime === time 
                                  ? 'border-primary bg-primary/10 text-primary' 
                                  : 'border-border hover:border-primary hover:bg-primary/10'
                              }`}
                              data-testid={`time-slot-${index}`}
                            >
                              {time}
                            </button>
                          ))
                        ) : (
                          <p className="text-muted-foreground text-center py-8" data-testid="no-times-available">
                            No available times for this date. Please select another date.
                          </p>
                        )
                      ) : (
                        <p className="text-muted-foreground text-center py-8" data-testid="select-date-first">
                          Please select a date first
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <Input 
                    type="text" 
                    placeholder="First Name *" 
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                    data-testid="input-first-name"
                  />
                  <Input 
                    type="text" 
                    placeholder="Last Name *" 
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                    data-testid="input-last-name"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <Input 
                    type="email" 
                    placeholder="Email Address *" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    data-testid="input-email"
                  />
                  <Input 
                    type="tel" 
                    placeholder="Phone Number (Optional)" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    data-testid="input-phone"
                  />
                </div>

                <Button 
                  type="submit"
                  disabled={bookingMutation.isPending}
                  className="w-full bg-primary text-primary-foreground py-4 rounded-lg font-semibold text-lg hover:bg-primary/90 transition-all"
                  data-testid="button-confirm-booking"
                >
                  <CalendarCheck className="mr-2" />
                  {bookingMutation.isPending ? "Booking..." : "Confirm Tour Booking"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
