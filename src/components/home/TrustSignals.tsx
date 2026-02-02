import { motion } from "framer-motion";
import { Star, Users, Award, CheckCircle } from "lucide-react";

const trustItems = [
  {
    icon: Star,
    value: "5.0",
    label: "Patient Rating",
    description: "Based on 2,500+ verified reviews",
  },
  {
    icon: Users,
    value: "5+",
    label: "Expert Technicians",
    description: "Certified & experienced professionals",
  },
  {
    icon: Award,
    value: "2025",
    label: "Latest Technology",
    description: "State-of-the-art equipment",
  },
];

const features = [
  "Digital report delivery within 24 hours",
  "Home sample collection available",
  "Experienced pathologists on staff",
  "Secure data handling & privacy",
  "Convenient location in Dwarka",
];

export function TrustSignals() {
  return (
    <section className="py-20 md:py-28 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">
              Why Choose Us
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-3 mb-6">
              Trusted by Thousands of Patients in Delhi
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              At Alfa Serum Lab, we combine cutting-edge technology with compassionate care. 
              Our commitment to accuracy, speed, and patient comfort has made us the preferred 
              diagnostic partner for families across Dwarka and beyond.
            </p>

            {/* Feature List */}
            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground text-sm">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-5"
          >
            {trustItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="p-6 rounded-2xl bg-card shadow-soft border border-border/50"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="text-3xl font-heading font-bold text-foreground mb-1">
                  {item.value}
                </div>
                <div className="font-semibold text-foreground text-sm mb-1">
                  {item.label}
                </div>
                <p className="text-xs text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
