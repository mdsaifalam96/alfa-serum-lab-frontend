import { Layout } from "@/components/layout/Layout";
import { PageBanner } from "@/components/layout/PageBanner";
import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { format } from "date-fns";
import { Calendar, Clock, MapPin, Phone, User, CheckCircle, Home, Search, TestTube, X, Check } from "lucide-react";
import { createBooking } from "@/services/bookingService";
import { getTests, Test } from "@/services/testService";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const timeSlots = [
  "7:00 AM - 8:00 AM",
  "8:00 AM - 9:00 AM",
  "9:00 AM - 10:00 AM",
  "10:00 AM - 11:00 AM",
  "11:00 AM - 12:00 PM",
  "12:00 PM - 1:00 PM",
  "2:00 PM - 3:00 PM",
  "3:00 PM - 4:00 PM",
  "4:00 PM - 5:00 PM",
  "5:00 PM - 6:00 PM",
];

const benefits = [
  { icon: Home, title: "Comfort of Home", description: "No need to travel, our phlebotomist comes to you" },
  { icon: Clock, title: "Flexible Timing", description: "Choose a slot that fits your schedule" },
  { icon: CheckCircle, title: "Next Day Reports", description: "Get your results delivered digitally" },
  { icon: User, title: "Trained Professionals", description: "Certified and experienced phlebotomists" },
];

const HomeCollection = () => {
  const { toast } = useToast();
  const [searchParams] = useSearchParams();
  const [date, setDate] = useState<Date>();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedTests, setSelectedTests] = useState<Test[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    landmark: "",
    pincode: "",
    timeSlot: "",
  });

  const { data: testsData, isLoading: testsLoading } = useQuery({
    queryKey: ['tests-for-home-collection'],
    queryFn: () => getTests(),
  });

  const allTests = testsData?.data || [];

  const filteredTests = allTests.filter((test) =>
    test.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    test.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Auto-fill test from URL parameter
  useEffect(() => {
    const testFromUrl = searchParams.get("test");
    if (testFromUrl && allTests.length > 0) {
      const matchedTest = allTests.find(t => t.name === testFromUrl);
      if (matchedTest && !selectedTests.some(t => t.id === matchedTest.id)) {
        setSelectedTests([matchedTest]);
      }
    }
  }, [searchParams, allTests]);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleTest = (test: Test) => {
    setSelectedTests((prev) =>
      prev.some((t) => t.id === test.id)
        ? prev.filter((t) => t.id !== test.id)
        : [...prev, test]
    );
  };

  const removeTest = (testId: string) => {
    setSelectedTests((prev) => prev.filter((t) => t.id !== testId));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleTimeSlotChange = (value: string) => {
    setFormData({ ...formData, timeSlot: value });
  };

  const handleBooking = async () => {
    if (!formData.name || !formData.phone || !formData.address || !date || !formData.timeSlot) {
      toast({
        title: "Please fill all required fields",
        description: "Name, phone, address, date and time slot are required.",
        variant: "destructive",
      });
      return;
    }

    // Validate phone number
    const phoneRegex = /^[6-9]\d{9}$/;
    const cleanPhone = formData.phone.replace(/[\s\-\(\)\+]/g, "").replace(/^91/, "");
    if (!phoneRegex.test(cleanPhone)) {
      toast({
        title: "Invalid Phone Number",
        description: "Please enter a valid 10-digit Indian mobile number.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      const response = await createBooking({
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email?.trim(),
        date: date.toISOString(),
        timeSlot: formData.timeSlot,
        address: formData.address.trim(),
        landmark: formData.landmark?.trim(),
        pincode: formData.pincode?.trim(),
        tests: selectedTests.map(t => `${t.name} (${t.code})`).join(", "),
      });

      if (response.success) {
        toast({
          title: "Booking Confirmed! ✅",
          description: "You will receive a confirmation SMS/WhatsApp shortly.",
        });

        // Reset form
        setFormData({
          name: "",
          phone: "",
          email: "",
          address: "",
          landmark: "",
          pincode: "",
          timeSlot: "",
        });
        setDate(undefined);
        setSelectedTests([]);
      }
    } catch (error: any) {
      console.error("Booking error:", error);
      toast({
        title: "Booking Failed",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleWhatsAppFallback = () => {
    if (!formData.name || !formData.phone || !formData.address || !date || !formData.timeSlot) {
      toast({
        title: "Please fill all required fields",
        description: "Name, phone, address, date and time slot are required.",
        variant: "destructive",
      });
      return;
    }

    const testsInfo = selectedTests.length > 0 
      ? selectedTests.map(t => `${t.name} - ₹${t.price}`).join(', ')
      : 'Not specified';
    const totalPrice = selectedTests.reduce((sum, t) => sum + t.price, 0);

    const labMessage = `🔔 *NEW HOME COLLECTION BOOKING*%0A%0A` +
      `━━━━━━━━━━━━━━━━━━━━━━━%0A` +
      `📋 *CUSTOMER DETAILS*%0A` +
      `━━━━━━━━━━━━━━━━━━━━━━━%0A%0A` +
      `👤 *Name:* ${encodeURIComponent(formData.name)}%0A` +
      `📞 *Phone:* ${encodeURIComponent(formData.phone)}%0A` +
      `📅 *Date:* ${encodeURIComponent(format(date, "PPP"))}%0A` +
      `🕐 *Time Slot:* ${encodeURIComponent(formData.timeSlot)}%0A` +
      `📍 *Address:* ${encodeURIComponent(formData.address)}%0A` +
      `${formData.landmark ? `🏠 *Landmark:* ${encodeURIComponent(formData.landmark)}%0A` : ""}` +
      `${formData.pincode ? `📮 *Pincode:* ${encodeURIComponent(formData.pincode)}%0A` : ""}` +
      `🧪 *Tests Required:* ${encodeURIComponent(testsInfo)}%0A` +
      `${totalPrice > 0 ? `💰 *Total Amount:* ₹${totalPrice}%0A` : ""}` +
      `%0A━━━━━━━━━━━━━━━━━━━━━━━%0A` +
      `⏰ Please confirm and schedule phlebotomist visit.`;

    window.open(`https://wa.me/919625009095?text=${labMessage}`, "_blank");
  };

  const handleCallBooking = () => {
    window.location.href = "tel:+919625009095";
  };

  return (
    <Layout>
      {/* Hero Section */}
      <PageBanner
        title="Home Sample Collection"
        subtitle="Get your samples collected from the comfort of your home. Our trained phlebotomists ensure a safe and hygienic experience."
        badge={{
          icon: <Home className="w-4 h-4" />,
          text: "Free Home Collection"
        }}
      />

      {/* Benefits */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-4 p-5 rounded-xl bg-card border border-border/50"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <benefit.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-foreground mb-1">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-10"
            >
              <span className="text-accent font-semibold text-sm uppercase tracking-wider">
                Book Your Slot
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
                Schedule Home Collection
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Fill in your details and preferred time. Our team will arrive at your doorstep.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl border border-border/50 shadow-card p-6 md:p-8"
            >
              <div className="grid md:grid-cols-2 gap-6">
                {/* Personal Details */}
                <div className="space-y-5">
                  <h3 className="font-heading font-semibold text-lg text-foreground flex items-center gap-2">
                    <User className="w-5 h-5 text-primary" />
                    Personal Details
                  </h3>
                  
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 XXXXX XXXXX"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email (Optional)</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                    />
                  </div>

                  {/* Multi-select Test/Package Field */}
                  <div className="space-y-2">
                    <Label>Tests Required</Label>
                    <div className="relative" ref={dropdownRef}>
                      <div
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className="w-full min-h-[40px] px-3 py-2 bg-background border border-input rounded-md text-sm cursor-pointer hover:border-primary/50 transition-colors flex items-center gap-2"
                      >
                        <TestTube className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                        {selectedTests.length === 0 ? (
                          <span className="text-muted-foreground">Select Test/Package</span>
                        ) : (
                          <div className="flex flex-wrap gap-1 flex-1">
                            {selectedTests.slice(0, 2).map((test) => (
                              <span
                                key={test.id}
                                className="inline-flex items-center gap-1 px-2 py-0.5 bg-primary text-primary-foreground rounded text-xs font-medium max-w-[140px]"
                              >
                                <span className="truncate">{test.name}</span>
                                <X
                                  className="w-3 h-3 cursor-pointer hover:text-red-200 flex-shrink-0"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    removeTest(test.id);
                                  }}
                                />
                              </span>
                            ))}
                            {selectedTests.length > 2 && (
                              <span className="px-2 py-0.5 bg-accent text-accent-foreground rounded text-xs font-medium">
                                +{selectedTests.length - 2} more
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Dropdown */}
                      {isDropdownOpen && (
                        <div className="absolute z-[9999] top-full left-0 right-0 mt-1 rounded-lg shadow-2xl max-h-72 overflow-hidden border-2 border-primary/20 bg-card">
                          {/* Search Input */}
                          <div className="p-3 border-b border-border bg-secondary/50">
                            <div className="relative">
                              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                              <input
                                type="text"
                                placeholder="Search tests..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-9 pr-3 py-2 bg-background border border-border rounded-md text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                                onClick={(e) => e.stopPropagation()}
                              />
                            </div>
                          </div>

                          {/* Selected Items Summary */}
                          {selectedTests.length > 0 && (
                            <div className="px-3 py-2 border-b border-border bg-primary/5">
                              <p className="text-xs font-medium text-primary mb-2">
                                Selected ({selectedTests.length}):
                              </p>
                              <div className="flex flex-wrap gap-1 mb-2">
                                {selectedTests.map((test) => (
                                  <span
                                    key={test.id}
                                    className="inline-flex items-center gap-1 px-2 py-0.5 bg-primary text-primary-foreground rounded text-xs font-medium"
                                  >
                                    <span className="truncate max-w-[150px]">{test.name}</span> - ₹{test.price}
                                    <X
                                      className="w-3 h-3 cursor-pointer hover:text-red-200 flex-shrink-0"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        removeTest(test.id);
                                      }}
                                    />
                                  </span>
                                ))}
                              </div>
                              <p className="text-sm text-primary font-semibold">
                                Total: ₹{selectedTests.reduce((sum, t) => sum + t.price, 0)}
                              </p>
                            </div>
                          )}

                          {/* Test List */}
                          <div className="max-h-48 overflow-y-auto">
                            {testsLoading ? (
                              <div className="p-4 text-center text-sm text-muted-foreground">
                                Loading tests...
                              </div>
                            ) : filteredTests.length === 0 ? (
                              <div className="p-4 text-center text-sm text-muted-foreground">
                                No tests found
                              </div>
                            ) : (
                              filteredTests.slice(0, 50).map((test) => {
                                const isSelected = selectedTests.some((t) => t.id === test.id);
                                return (
                                  <div
                                    key={test.id}
                                    onClick={() => toggleTest(test)}
                                    className={cn(
                                      "flex items-center justify-between px-3 py-2.5 cursor-pointer hover:bg-primary/5 transition-colors border-b border-border/50 last:border-b-0",
                                      isSelected && "bg-primary/10"
                                    )}
                                  >
                                    <div className="flex-1 min-w-0">
                                      <p className="text-sm font-medium text-foreground truncate">
                                        {test.name}
                                      </p>
                                      <p className="text-xs text-muted-foreground">
                                        {test.code} • ₹{test.price}
                                      </p>
                                    </div>
                                    {isSelected && (
                                      <Check className="w-5 h-5 text-primary flex-shrink-0" />
                                    )}
                                  </div>
                                );
                              })
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Schedule */}
                <div className="space-y-5">
                  <h3 className="font-heading font-semibold text-lg text-foreground flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-primary" />
                    Preferred Schedule
                  </h3>

                  <div className="space-y-2">
                    <Label>Select Date *</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !date && "text-muted-foreground"
                          )}
                        >
                          <Calendar className="mr-2 h-4 w-4" />
                          {date ? format(date, "PPP") : "Pick a date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <CalendarComponent
                          mode="single"
                          selected={date}
                          onSelect={setDate}
                          disabled={(date) => date < new Date()}
                          initialFocus
                          className={cn("p-3 pointer-events-auto")}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div className="space-y-2">
                    <Label>Select Time Slot *</Label>
                    <Select onValueChange={handleTimeSlotChange} value={formData.timeSlot}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose a time slot" />
                      </SelectTrigger>
                      <SelectContent>
                        {timeSlots.map((slot) => (
                          <SelectItem key={slot} value={slot}>
                            {slot}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Address Section */}
              <div className="mt-8 pt-6 border-t border-border/50">
                <h3 className="font-heading font-semibold text-lg text-foreground flex items-center gap-2 mb-5">
                  <MapPin className="w-5 h-5 text-primary" />
                  Collection Address
                </h3>

                <div className="grid md:grid-cols-2 gap-5">
                  <div className="md:col-span-2 space-y-2">
                    <Label htmlFor="address">Full Address *</Label>
                    <Textarea
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="House/Flat No., Building Name, Street, Area"
                      rows={3}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="landmark">Landmark</Label>
                    <Input
                      id="landmark"
                      name="landmark"
                      value={formData.landmark}
                      onChange={handleChange}
                      placeholder="Near Metro Station, School, etc."
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="pincode">Pincode</Label>
                    <Input
                      id="pincode"
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleChange}
                      placeholder="110059"
                    />
                  </div>
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="mt-8 pt-6 border-t border-border/50">
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    variant="hero"
                    size="lg"
                    className="flex-1"
                    onClick={handleWhatsAppFallback}
                    disabled={isLoading}
                  >
                    <CheckCircle className="w-4 h-4" />
                    Book via WhatsApp
                  </Button>
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleCallBooking}
                  >
                    <Phone className="w-4 h-4" />
                    Or Call to Book
                  </Button>
                </div>
                <p className="text-center text-sm text-muted-foreground mt-2">
                  Your booking details will be sent to our team via WhatsApp
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="font-heading text-2xl font-bold text-foreground mb-4">
              We Cover All Areas in Delhi NCR
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
              Dwarka, Raja Puri, Uttam Nagar, Janakpuri, Vikaspuri, Tilak Nagar, and surrounding areas.
            </p>
            <p className="text-sm text-accent font-medium">
              Free home collection for orders above ₹500
            </p>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default HomeCollection;
