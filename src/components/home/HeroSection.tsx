import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Phone, Clock, MapPin, User, TestTube, X, Search, Check } from "lucide-react";
import heroImage from "@/assets/hero-lab.jpg";
import { useState, useEffect, useRef } from "react";
import { getTests, Test } from "@/services/testService";
import { useQuery } from "@tanstack/react-query";

const slides = [
  {
    image: heroImage,
    title: "Precision Diagnostics, Closer to You",
    subtitle: "NABL-accredited laboratory in Raja Puri, Delhi",
  },
  {
    image: heroImage,
    title: "Accurate Results, Trusted Care",
    subtitle: "MD Pathologists ensuring quality at every step",
  },
  {
    image: heroImage,
    title: "Home Collection Available",
    subtitle: "Get tested from the comfort of your home",
  },
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? "100%" : "-100%",
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? "100%" : "-100%",
    opacity: 0,
  }),
};

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1);
  const [selectedTests, setSelectedTests] = useState<Test[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { data: testsData, isLoading } = useQuery({
    queryKey: ['tests-for-booking'],
    queryFn: () => getTests(),
  });

  const allTests = testsData?.data || [];

  const filteredTests = allTests.filter((test) =>
    test.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    test.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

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

  const isFormValid = fullName.trim() !== "" && mobileNumber.trim() !== "" && selectedTests.length > 0;

  const handleBookNow = () => {
    if (!isFormValid) return;
    
    const testsInfo = selectedTests.map(t => `${t.name} - ₹${t.price}`).join('\n');
    const totalPrice = selectedTests.reduce((sum, t) => sum + t.price, 0);
    
    const message = encodeURIComponent(
      `🏥 *Home Collection Booking Request*\n\n` +
      `👤 Name: ${fullName.trim()}\n` +
      `📱 Mobile: ${mobileNumber.trim()}\n\n` +
      `🧪 *Tests Selected:*\n${testsInfo}\n\n` +
      `💰 *Total: ₹${totalPrice}*\n\n` +
      `Please confirm my booking for home sample collection.`
    );
    
    window.open(`https://wa.me/919625009095?text=${message}`, '_blank');
  };

  const nextSlide = () => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };
  
  const prevSlide = () => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative overflow-hidden py-5 mt-6">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-4">
          {/* Left Side - Image Slider */}
          <div className="lg:col-span-2 relative rounded-xl overflow-hidden shadow-lg h-[260px]">
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.div
                key={currentSlide}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: "tween", duration: 0.5, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <img
                  src={slides[currentSlide].image}
                  alt={slides[currentSlide].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/60 to-transparent" />
                
                {/* Slide Content */}
                <div className="absolute inset-0 flex items-center">
                  <div className="p-5 md:p-8 max-w-md">
                    <h2 className="font-heading text-xl md:text-2xl lg:text-3xl font-bold text-white leading-tight mb-2">
                      {slides[currentSlide].title}
                    </h2>
                    <p className="text-white/90 text-xs md:text-sm mb-4">
                      {slides[currentSlide].subtitle}
                    </p>
                    <Button variant="hero" size="sm" asChild>
                      <Link to="/tests">
                        Explore Tests
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slider Controls */}
            <button
              onClick={prevSlide}
              className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              aria-label="Next slide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Slide Indicators */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex gap-1.5">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setDirection(idx > currentSlide ? 1 : -1);
                    setCurrentSlide(idx);
                  }}
                  className={`w-2 h-2 rounded-full transition-all ${
                    idx === currentSlide ? "bg-white w-5" : "bg-white/50"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Right Side - Professional Booking Form */}
          <div className="lg:col-span-1 h-[260px]">
            <div className="bg-card rounded-xl shadow-xl border border-border h-full flex flex-col">
              {/* Form Header with gradient */}
              <div className="bg-gradient-to-r from-primary to-primary/80 px-5 py-3 relative">
                <div className="absolute top-0 right-0 w-16 h-16 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                <h3 className="font-heading text-sm font-bold text-primary-foreground relative z-10">
                  Book Home Collection
                </h3>
                <p className="text-primary-foreground/80 text-[11px] relative z-10">
                  Free home sample pickup
                </p>
              </div>

              {/* Form Body */}
              <div className="p-3 space-y-2.5 flex-1 flex flex-col bg-gradient-to-b from-card to-secondary/20">
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Full Name *"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-background border border-border rounded-lg text-xs placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                  />
                </div>

                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                  <input
                    type="tel"
                    placeholder="Mobile Number *"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-background border border-border rounded-lg text-xs placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                  />
                </div>

                {/* Multi-select Test/Package Field */}
                <div className="relative" ref={dropdownRef}>
                  <div
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="w-full min-h-[36px] pl-9 pr-3 py-1.5 bg-background border border-border rounded-lg text-xs cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                  >
                    <TestTube className="absolute left-3 top-2.5 w-3.5 h-3.5 text-muted-foreground" />
                    {selectedTests.length === 0 ? (
                      <span className="text-muted-foreground">Select Test/Package</span>
                    ) : (
                      <div className="flex flex-wrap gap-1">
                        {selectedTests.slice(0, 1).map((test) => (
                          <span
                            key={test.id}
                            className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-primary text-primary-foreground rounded text-[10px] font-medium max-w-[120px]"
                          >
                            <span className="truncate">{test.name}</span>
                            <X
                              className="w-2.5 h-2.5 cursor-pointer hover:text-red-200 flex-shrink-0"
                              onClick={(e) => {
                                e.stopPropagation();
                                removeTest(test.id);
                              }}
                            />
                          </span>
                        ))}
                        {selectedTests.length > 1 && (
                          <span className="px-1.5 py-0.5 bg-accent text-accent-foreground rounded text-[10px] font-medium">
                            +{selectedTests.length - 1} more
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Dropdown - Opens Upward */}
                  {isDropdownOpen && (
                    <div className="absolute z-[9999] bottom-full left-0 right-0 mb-1 rounded-lg shadow-2xl max-h-56 overflow-hidden border-2 border-primary/20 bg-white">
                      {/* Search Input */}
                      <div className="p-2 border-b border-border" style={{ backgroundColor: '#f8fafc' }}>
                        <div className="relative">
                          <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 text-muted-foreground" />
                          <input
                            type="text"
                            placeholder="Search tests..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-7 pr-2 py-1.5 bg-white border border-border rounded text-[11px] placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/30"
                            onClick={(e) => e.stopPropagation()}
                          />
                        </div>
                      </div>

                      {/* Selected Items Summary */}
                      {selectedTests.length > 0 && (
                        <div className="px-3 py-2 border-b border-border" style={{ backgroundColor: '#ecfdf5' }}>
                          <p className="text-[10px] font-medium text-primary mb-1">
                            Selected ({selectedTests.length}):
                          </p>
                          <div className="flex flex-wrap gap-1">
                            {selectedTests.map((test) => (
                              <span
                                key={test.id}
                                className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-primary text-primary-foreground rounded text-[9px] font-medium max-w-full"
                              >
                                <span className="truncate">{test.name}</span> - ₹{test.price}
                                <X
                                  className="w-2 h-2 cursor-pointer hover:text-red-200 flex-shrink-0"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    removeTest(test.id);
                                  }}
                                />
                              </span>
                            ))}
                          </div>
                          <p className="text-[10px] text-primary font-semibold mt-1">
                            Total: ₹{selectedTests.reduce((sum, t) => sum + t.price, 0)}
                          </p>
                        </div>
                      )}

                      {/* Test List */}
                      <div className="max-h-32 overflow-y-auto bg-white">
                        {isLoading ? (
                          <div className="p-3 text-center text-xs text-muted-foreground">
                            Loading tests...
                          </div>
                        ) : filteredTests.length === 0 ? (
                          <div className="p-3 text-center text-xs text-muted-foreground">
                            No tests found
                          </div>
                        ) : (
                          filteredTests.slice(0, 50).map((test) => {
                            const isSelected = selectedTests.some((t) => t.id === test.id);
                            return (
                              <div
                                key={test.id}
                                onClick={() => toggleTest(test)}
                                className="flex items-center justify-between px-3 py-2 cursor-pointer hover:bg-gray-100 transition-colors border-b border-gray-100 last:border-b-0"
                                style={{ backgroundColor: isSelected ? '#f0fdf4' : '#ffffff' }}
                              >
                                <div className="flex-1 min-w-0">
                                  <p className="text-[11px] font-medium text-gray-900 truncate">
                                    {test.name}
                                  </p>
                                  <p className="text-[10px] text-gray-500">
                                    {test.code} • ₹{test.price}
                                  </p>
                                </div>
                                {isSelected && (
                                  <Check className="w-4 h-4 text-primary flex-shrink-0" />
                                )}
                              </div>
                            );
                          })
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <Button 
                  variant="hero" 
                  size="sm" 
                  className="w-full shadow-lg shadow-primary/25 mt-auto"
                  onClick={handleBookNow}
                  disabled={!isFormValid}
                >
                  Book Now
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>

                {/* Quick Contact Strip */}
                <div className="flex items-center justify-center gap-3 pt-2 border-t border-border">
                  <a href="tel:+919625009095" className="flex items-center gap-1 text-[10px] text-primary font-medium hover:underline">
                    <Phone className="w-3 h-3" />
                    Call Now
                  </a>
                  <span className="w-px h-3 bg-border" />
                  <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    8AM-7PM
                  </div>
                  <span className="w-px h-3 bg-border" />
                  <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                    <MapPin className="w-3 h-3" />
                    Delhi
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
