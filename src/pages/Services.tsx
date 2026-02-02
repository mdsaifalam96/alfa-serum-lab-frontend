import { Layout } from "@/components/layout/Layout";
import { PageBanner } from "@/components/layout/PageBanner";
import { motion } from "framer-motion";
import { Droplets, Microscope, FlaskConical, Dna, CheckCircle, Clock, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

// Custom Thyroid icon (for Hormones)
const ThyroidIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 4c-2 0-4 1-5 3-1.5 3 0 6 2 8 1 1 2 2 3 2s2-1 3-2c2-2 3.5-5 2-8-1-2-3-3-5-3z" />
    <path d="M12 4v-2" />
    <path d="M9 8c0 1 .5 2 1.5 2.5" />
    <path d="M15 8c0 1-.5 2-1.5 2.5" />
  </svg>
);

// Custom Culture icon
const CultureIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="8" cy="8" r="1.5" fill="currentColor" />
    <circle cx="16" cy="10" r="1" fill="currentColor" />
    <circle cx="14" cy="16" r="1.5" fill="currentColor" />
  </svg>
);

const services = [
  {
    id: "hematology",
    icon: Droplets,
    title: "Hematology",
    subtitle: "Comprehensive Blood Analysis",
    description: "Our hematology department offers a complete range of blood cell analyses. From routine complete blood counts (CBC) to specialized coagulation studies, we provide accurate insights into your blood health and overall well-being.",
    importance: "Hematology tests are the cornerstone of preventive healthcare, helping detect conditions like anemia, infections, bleeding disorders, and blood cancers early when they are most treatable.",
    preparation: "Most hematology tests don't require fasting. Stay well-hydrated before your test. Inform our staff about any blood-thinning medications you're taking.",
    tests: ["Complete Blood Count (CBC)", "ESR", "Peripheral Blood Smear", "Coagulation Profile (PT/INR, APTT)", "Reticulocyte Count", "Blood Group & Rh Typing"],
    color: "bg-red-500/10 text-red-600 border-red-200",
  },
  {
    id: "biochemistry",
    icon: FlaskConical,
    title: "Biochemistry",
    subtitle: "Metabolic & Organ Function Testing",
    description: "Our biochemistry laboratory performs comprehensive metabolic panels and organ function tests. We analyze blood and urine samples to assess liver, kidney, pancreas, and overall metabolic health using advanced automated analyzers.",
    importance: "Biochemistry tests help detect diabetes, liver disease, kidney dysfunction, and electrolyte imbalances. Regular screening enables early intervention and better disease management.",
    preparation: "For accurate results, fasting for 8-12 hours is required for glucose and lipid panels. Stay well-hydrated and avoid alcohol 24 hours before testing.",
    tests: ["Lipid Profile", "Liver Function Tests (LFT)", "Kidney Function Tests (KFT)", "Blood Sugar (Fasting/PP)", "HbA1c", "Electrolytes Panel"],
    color: "bg-amber-500/10 text-amber-600 border-amber-200",
  },
  {
    id: "cytology",
    icon: Microscope,
    title: "Cytology",
    subtitle: "Cellular Analysis & Pathology",
    description: "Our cytology department specializes in the microscopic examination of cells to detect abnormalities, infections, and cancerous changes. We perform Pap smears, Fine Needle Aspiration Cytology (FNAC), and fluid cytology.",
    importance: "Cytology is crucial for early cancer detection, particularly cervical cancer through Pap smears. It also helps diagnose thyroid nodules, breast lumps, and other suspicious masses without invasive surgery.",
    preparation: "For Pap smears, avoid intercourse, douching, or vaginal medications 48 hours before the test. Inform our staff about your menstrual cycle for optimal scheduling.",
    tests: ["Pap Smear", "FNAC (Fine Needle Aspiration)", "Body Fluid Cytology", "Urine Cytology", "Sputum Cytology", "Thyroid FNAC"],
    color: "bg-purple-500/10 text-purple-600 border-purple-200",
  },
  {
    id: "hormones",
    icon: ThyroidIcon,
    title: "Hormones",
    subtitle: "Endocrine & Metabolic Profiling",
    description: "Our hormone testing services cover the complete spectrum of endocrine assessments. We offer thyroid panels, fertility hormones, adrenal function tests, and metabolic hormone analysis using advanced immunoassay technology.",
    importance: "Hormonal imbalances can affect every aspect of health—from energy levels and mood to fertility and metabolism. Early detection enables timely intervention and prevents complications.",
    preparation: "Most hormone tests require early morning collection (before 10 AM) as hormone levels fluctuate throughout the day. Some tests may require fasting—our staff will guide you.",
    tests: ["Thyroid Panel (T3, T4, TSH)", "FSH & LH", "Testosterone", "Estrogen & Progesterone", "Cortisol", "Insulin & HbA1c"],
    color: "bg-blue-500/10 text-blue-600 border-blue-200",
  },
  {
    id: "molecular",
    icon: Dna,
    title: "Molecular Testing",
    subtitle: "Advanced DNA/PCR Diagnostics",
    description: "Our molecular diagnostics department utilizes cutting-edge PCR and DNA analysis technology. We offer genetic testing, infectious disease panels, and personalized medicine insights with rapid turnaround times.",
    importance: "Molecular testing provides unprecedented accuracy in diagnosing infections, genetic conditions, and cancer markers. PCR testing can detect pathogens in hours rather than days.",
    preparation: "Most molecular tests require standard blood or swab samples. For genetic testing, genetic counseling may be recommended before and after testing to understand results.",
    tests: ["COVID-19 RT-PCR", "Hepatitis B & C PCR", "HIV Viral Load", "TB PCR (GeneXpert)", "HPV DNA Testing", "Genetic Panels"],
    color: "bg-emerald-500/10 text-emerald-600 border-emerald-200",
  },
  {
    id: "culture",
    icon: CultureIcon,
    title: "Culture & Sensitivity",
    subtitle: "Pathogen Identification",
    description: "Our microbiology lab performs precise culture and antibiotic sensitivity testing. We identify bacterial, fungal, and parasitic pathogens from various specimens to ensure targeted treatment and combat antibiotic resistance.",
    importance: "Accurate pathogen identification and sensitivity testing ensures that you receive the most effective antibiotic treatment, reducing treatment time and preventing antibiotic resistance.",
    preparation: "Collect samples before starting any antibiotics if possible. For urine culture, provide a midstream sample. Our collection staff will provide specific instructions for each specimen type.",
    tests: ["Urine Culture & Sensitivity", "Blood Culture", "Stool Culture", "Wound Swab Culture", "Throat Swab", "Sputum Culture"],
    color: "bg-teal-500/10 text-teal-600 border-teal-200",
  },
];

const Services = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <PageBanner
        title="Our Diagnostic Services"
        subtitle="Comprehensive testing facilities equipped with state-of-the-art 2025 technology for accurate and reliable results you can trust."
      />

      {/* Services List */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="scroll-mt-28"
              >
                <div className="bg-card rounded-3xl border border-border/50 shadow-soft overflow-hidden">
                  <div className="p-8 md:p-10 lg:p-12">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-start gap-6 mb-8">
                      <div className={`w-16 h-16 rounded-2xl ${service.color} border flex items-center justify-center flex-shrink-0`}>
                        <service.icon className="w-8 h-8" />
                      </div>
                      <div>
                        <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-2">
                          {service.title}
                        </h2>
                        <p className="text-accent font-medium">{service.subtitle}</p>
                      </div>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-10">
                      {/* Left Column */}
                      <div className="space-y-6">
                        <div>
                          <h3 className="font-heading font-semibold text-foreground mb-3">Description</h3>
                          <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                        </div>
                        <div>
                          <h3 className="font-heading font-semibold text-foreground mb-3">Clinical Importance</h3>
                          <p className="text-muted-foreground leading-relaxed">{service.importance}</p>
                        </div>
                        <div className="p-4 rounded-xl bg-secondary border border-border/50">
                          <div className="flex items-start gap-3">
                            <FileText className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                            <div>
                              <h4 className="font-semibold text-foreground text-sm mb-1">Preparation Tips</h4>
                              <p className="text-muted-foreground text-sm">{service.preparation}</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right Column - Tests */}
                      <div>
                        <h3 className="font-heading font-semibold text-foreground mb-4">Available Tests</h3>
                        <div className="grid gap-3">
                          {service.tests.map((test, idx) => (
                            <div
                              key={idx}
                              className="flex items-center gap-3 p-3 rounded-lg bg-muted/50"
                            >
                              <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                              <span className="text-foreground">{test}</span>
                            </div>
                          ))}
                        </div>
                        <div className="mt-6 flex items-center gap-3 text-sm text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          <span>Results typically available within 24-48 hours</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <p className="text-muted-foreground mb-6">
              Need help choosing the right test? Our experts are here to guide you.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="hero" size="lg" asChild>
                <Link to="/contact">Book an Appointment</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="tel:+919625009095">Call for Consultation</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
