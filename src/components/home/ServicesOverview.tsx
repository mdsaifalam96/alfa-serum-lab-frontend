import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Droplets, Microscope, Activity, FlaskConical, Dna, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Droplets,
    title: "Blood Tests",
    description: "Comprehensive metabolic panels, CBC, lipid profiles, and routine wellness screenings with same-day results.",
    color: "bg-red-500/10 text-red-600",
    link: "/services#blood-test",
  },
  {
    icon: Microscope,
    title: "Cytology",
    description: "Specialized cellular analysis including Pap smears, FNAC, and advanced cytopathology services.",
    color: "bg-purple-500/10 text-purple-600",
    link: "/services#cytology",
  },
  {
    icon: Activity,
    title: "Hormones",
    description: "Complete thyroid panels, fertility hormones, metabolic profiling, and endocrine assessments.",
    color: "bg-blue-500/10 text-blue-600",
    link: "/services#hormones",
  },
  {
    icon: FlaskConical,
    title: "Culture & Sensitivity",
    description: "Precise pathogen identification and antibiotic sensitivity testing for targeted treatment.",
    color: "bg-amber-500/10 text-amber-600",
    link: "/services#culture",
  },
  {
    icon: Dna,
    title: "Molecular Testing",
    description: "Advanced DNA/PCR-based diagnostics meeting 2025 clinical standards for genetic analysis.",
    color: "bg-emerald-500/10 text-emerald-600",
    link: "/services#molecular",
  },
];

export function ServicesOverview() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">Our Facilities</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
            Comprehensive Diagnostic Services
          </h2>
          <p className="text-muted-foreground text-lg">
            State-of-the-art testing facilities equipped with the latest technology for accurate and reliable results.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <Link
                to={service.link}
                className="block h-full p-6 md:p-8 rounded-2xl bg-card border border-border/50 shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`w-14 h-14 rounded-xl ${service.color} flex items-center justify-center mb-5`}>
                  <service.icon className="w-7 h-7" />
                </div>
                <h3 className="font-heading font-semibold text-xl text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {service.description}
                </p>
                <span className="inline-flex items-center gap-2 text-primary text-sm font-medium group-hover:gap-3 transition-all">
                  Learn more <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Button variant="outline" size="lg" asChild>
            <Link to="/services">
              Explore All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
