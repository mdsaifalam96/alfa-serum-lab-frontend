import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const packages = [
  {
    id: "smart-profile",
    name: "Alfa Serum Lab Smart Profile",
    price: 1499,
    originalPrice: 3500,
    profiles: 12,
    parameters: 103,
    bestseller: true,
    tests: ["CBC (29 Test)", "LFT (11 Test)", "KFT (6 Test)", "Lipid Profile (12 Test)", "Thyroid (3 Test)", "Vitamin D", "Vitamin B12"],
  },
  {
    id: "basic-anc",
    name: "Basic ANC (Antenatal Care) Profile",
    price: 999,
    originalPrice: 1800,
    profiles: 8,
    parameters: 83,
    bestseller: true,
    tests: ["CBC (29 Test)", "Blood Sugar", "LFT (11 Test)", "KFT (6 Test)", "Lipid Profile (8 Test)", "TSH"],
  },
  {
    id: "essential-package",
    name: "Essential Health Package",
    price: 999,
    originalPrice: 1500,
    profiles: 8,
    parameters: 40,
    bestseller: false,
    tests: ["CBC", "Blood Sugar", "Blood Group", "HIV", "HBsAg", "VDRL", "TSH"],
  },
  {
    id: "premium-anc",
    name: "Premium ANC (Antenatal Care) Profile",
    price: 1999,
    originalPrice: 4500,
    profiles: 12,
    parameters: 95,
    bestseller: true,
    tests: ["CBC", "Blood Group", "HIV", "HBsAg", "Anti HCV", "HPLC", "Torch IgM", "TSH"],
  },
  {
    id: "premium-health",
    name: "Premium Health Profile",
    price: 1999,
    originalPrice: 4500,
    profiles: 12,
    parameters: 95,
    bestseller: true,
    tests: ["CBC", "Blood Group", "HIV", "HBsAg", "Anti HCV", "HPLC", "Torch IgM", "TSH"],
  },
];

export function PopularPackages() {
  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">
              Best Sellers
            </span>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mt-2">
              Popular Health Packages
            </h2>
          </div>
          <Button variant="outline" className="hidden sm:flex" asChild>
            <Link to="/tests">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>

        {/* Scrolling Cards */}
        <div className="flex gap-5 overflow-x-auto pb-4 -mx-4 px-4 snap-x snap-mandatory scrollbar-hide">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex-shrink-0 w-72 snap-start"
            >
              <div className="h-full p-5 rounded-2xl bg-card border border-border/50 shadow-soft hover:shadow-card transition-all group">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/5 to-primary/15 border border-primary/20 flex items-center justify-center p-2.5 shadow-sm">
                    <img src={logo} alt="Alfa Serum Lab" className="w-full h-full object-contain drop-shadow-sm" />
                  </div>
                  {pkg.bestseller && (
                    <span className="px-2.5 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold">
                      Bestseller
                    </span>
                  )}
                </div>

                {/* Content */}
                <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                  {pkg.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {pkg.profiles} profiles • {pkg.parameters} parameters included
                </p>

                {/* Tests Preview */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {pkg.tests.slice(0, 3).map((test, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded-md bg-secondary text-xs text-muted-foreground"
                    >
                      {test}
                    </span>
                  ))}
                  {pkg.tests.length > 3 && (
                    <span className="px-2 py-0.5 rounded-md bg-secondary text-xs text-primary font-medium">
                      +{pkg.tests.length - 3} more
                    </span>
                  )}
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-2xl font-heading font-bold text-foreground">
                    ₹{pkg.price}
                  </span>
                  <span className="text-sm text-muted-foreground line-through">
                    ₹{pkg.originalPrice}
                  </span>
                  <span className="text-xs text-accent font-semibold">
                    {Math.round((1 - pkg.price / pkg.originalPrice) * 100)}% OFF
                  </span>
                </div>

                {/* CTA */}
                <Button variant="default" className="w-full" asChild>
                  <Link to={`/tests/${pkg.id}`}>
                    Book Now
                  </Link>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile View All */}
        <div className="mt-6 text-center sm:hidden">
          <Button variant="outline" asChild>
            <Link to="/tests">
              View All Packages <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
