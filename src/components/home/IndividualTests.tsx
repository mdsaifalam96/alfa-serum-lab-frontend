import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, BadgePercent, ShoppingCart, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { getTests, Test } from "@/services/testService";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { getCategoryConfig } from "@/lib/categoryConfig";

export function IndividualTests() {
  const autoplayPlugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: false, stopOnMouseEnter: true })
  );

  const { data: testsData } = useQuery({
    queryKey: ['tests-for-slider'],
    queryFn: () => getTests(),
  });

  const tests = testsData?.data || [];

  return (
    <section className="py-16 md:py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 text-accent font-semibold text-sm mb-4">
            <BadgePercent className="w-4 h-4" />
            Save up to 55% on Tests
          </span>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-3">
            Individual Test
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Compare our prices with market rates. Quality diagnostics at affordable prices.
          </p>
        </motion.div>

        {/* Test Cards Slider */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="max-w-6xl mx-auto"
        >
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[autoplayPlugin.current]}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {tests.map((test) => {
                const savings = Math.round(((test.originalPrice - test.price) / test.originalPrice) * 100);
                const catConfig = getCategoryConfig(test.category);
                const CategoryIcon = catConfig.icon;
                return (
                <CarouselItem key={test.id} className="pl-2 md:pl-4 basis-[280px] sm:basis-[300px]">
                  <div className="rounded-2xl bg-card border border-border/50 shadow-soft hover:shadow-card transition-all group h-full overflow-hidden">
                    {/* Category Image Header */}
                    <div className={`h-16 bg-gradient-to-br ${catConfig.gradient} flex items-center justify-center`}>
                      <CategoryIcon className="w-8 h-8 text-white/90" />
                    </div>
                    
                    <div className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full ${catConfig.bgClass} ${catConfig.textClass} text-xs font-medium`}>
                          <CategoryIcon className="w-3 h-3" />
                          {catConfig.label}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-green-100 text-green-700 text-xs font-bold">
                          {savings}% OFF
                        </span>
                      </div>

                      <h3 className="font-heading font-semibold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-1">
                        {test.name}
                      </h3>

                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                        {test.description}
                      </p>

                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                        <Clock className="w-3.5 h-3.5" />
                        <span>
                          {test.reportTime === "same-day" ? "Same Day" : 
                           test.reportTime === "24-hours" ? "24 Hours" : "48 Hours"}
                        </span>
                        {test.fasting && (
                          <>
                            <span className="text-muted-foreground/50">•</span>
                            <span className="text-amber-600">Fasting</span>
                          </>
                        )}
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-baseline gap-2">
                          <span className="text-xl font-heading font-bold text-foreground">
                            ₹{test.price}
                          </span>
                          <span className="text-sm text-muted-foreground line-through">
                            ₹{test.originalPrice}
                          </span>
                        </div>
                        <Button variant="outline" size="sm" asChild>
                          <Link to={`/tests/${test.id}`}>
                            Book
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
                );
              })}
            </CarouselContent>
            <div className="flex items-center justify-center gap-4 mt-6">
              <CarouselPrevious className="static translate-y-0 bg-primary text-primary-foreground hover:bg-primary/90" />
              <CarouselNext className="static translate-y-0 bg-primary text-primary-foreground hover:bg-primary/90" />
            </div>
          </Carousel>
        </motion.div>

        {/* Footer Actions */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col items-center gap-4 mt-8"
        >
          <p className="text-sm text-muted-foreground text-center">
            All tests include <span className="text-foreground font-medium">FREE home collection</span> above ₹500
          </p>
          <div className="flex gap-3">
            <Button variant="outline" size="sm" asChild>
              <Link to="/tests?filters=true">
                View All 233+ Tests
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button variant="hero" size="sm" asChild>
              <Link to="/home-collection">
                <ShoppingCart className="w-4 h-4" />
                Book Now
              </Link>
            </Button>
          </div>
          <p className="text-center text-xs text-muted-foreground mt-2">
            * ISO 15189:2022 Certified Lab • Same quality as premium labs • Results in 24-48 hours
          </p>
        </motion.div>
      </div>
    </section>
  );
}
