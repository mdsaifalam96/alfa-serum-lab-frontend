import { Layout } from "@/components/layout/Layout";
import { PageBanner } from "@/components/layout/PageBanner";
import { motion } from "framer-motion";
import { Target, Heart, Users, Shield, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const values = [
  {
    icon: Target,
    title: "Precision",
    description: "Every test we perform adheres to the highest standards of accuracy and reliability.",
  },
  {
    icon: Heart,
    title: "Compassion",
    description: "We treat every patient with empathy, understanding, and personalized care.",
  },
  {
    icon: Shield,
    title: "Integrity",
    description: "Complete transparency in our processes, pricing, and reporting.",
  },
  {
    icon: Clock,
    title: "Timeliness",
    description: "Rapid turnaround times without compromising quality or accuracy.",
  },
];

const team = [
  {
    role: "Chief Pathologist",
    experience: "24+ years experience in clinical pathology",
  },
  {
    role: "Molecular Biologist",
    experience: "Specialized in PCR & genetic diagnostics",
  },
  {
    role: "Lab Technicians",
    experience: "5+ certified professionals",
  },
  {
    role: "Phlebotomists",
    experience: "Trained for painless sample collection",
  },
];

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <PageBanner
        title="About Alfa Serum Lab"
        subtitle="Your trusted partner for advanced diagnostic care in Delhi since 2014."
      />

      {/* Mission Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-accent font-semibold text-sm uppercase tracking-wider">
                Our Mission
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-3 mb-6">
                Making Quality Diagnostics Accessible to All
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  At Alfa Serum Lab, we believe that accurate diagnostic testing should be accessible 
                  to everyone. Founded in 2014, we have grown from a small neighborhood lab to one of 
                  Delhi's most trusted diagnostic centers, serving over 20,000 patients annually.
                </p>
                <p>
                  Our mission is to provide world-class diagnostic services that combine cutting-edge 
                  technology with compassionate patient care. We understand that behind every test is 
                  a person seeking answers about their health, and we treat each sample with the 
                  attention and care it deserves.
                </p>
                <p>
                  As we embrace the 2025 healthcare landscape, we continue to invest in the latest 
                  diagnostic technologies, digital report delivery systems, and HIPAA-compliant data 
                  handling to ensure your health information remains secure and accessible.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-5"
            >
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 rounded-2xl bg-card border border-border/50 shadow-soft"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <value.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-heading font-semibold text-foreground mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">
              Our Team
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
              Expert Professionals You Can Trust
            </h2>
            <p className="text-muted-foreground">
              Our team of certified pathologists, technicians, and healthcare professionals 
              brings decades of combined experience to every test we perform.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-card border border-border/50 shadow-soft text-center"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-foreground mb-2">
                  {member.role}
                </h3>
                <p className="text-sm text-muted-foreground">{member.experience}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-12">
              <span className="text-accent font-semibold text-sm uppercase tracking-wider">
                Quality Assurance
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
                Certifications & Accreditations
              </h2>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="max-w-md mx-auto p-8 rounded-2xl bg-primary/5 border border-primary/20 text-center"
            >
              <Shield className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="font-heading text-xl font-semibold text-foreground mb-2">
                ISO 15189:2022
              </h3>
              <p className="text-muted-foreground">Medical Laboratories Standard</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
              Experience the Alfa Serum Difference
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8">
              Join thousands of satisfied patients who trust us with their diagnostic needs.
            </p>
            <Button variant="hero" size="xl" asChild>
              <Link to="/contact">Book Your Test Today</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
