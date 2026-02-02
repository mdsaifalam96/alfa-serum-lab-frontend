import { motion } from "framer-motion";
import { UserCheck, Heart } from "lucide-react";

const metrics = [
  {
    icon: UserCheck,
    text: "MD Pathologists On Site",
  },
  {
    icon: Heart,
    text: "10,000+ Happy Patients",
  },
];

export function TrustMetrics() {
  return (
    <section className="bg-primary py-4">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12">
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-2 text-primary-foreground"
            >
              <metric.icon className="w-5 h-5 text-accent" />
              <span className="text-sm font-medium">{metric.text}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
