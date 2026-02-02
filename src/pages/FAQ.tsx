import { Layout } from "@/components/layout/Layout";
import { PageBanner } from "@/components/layout/PageBanner";
import { motion } from "framer-motion";
import { FileText, Clock, Home, Download, Shield, CreditCard, HelpCircle, ChevronDown } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const preparationGuide = [
  {
    icon: Clock,
    title: "Fasting Requirements",
    items: [
      "Blood glucose (fasting): 8-12 hours of fasting required",
      "Lipid profile: 10-12 hours of fasting for accurate results",
      "Liver function tests: Fasting preferred but not mandatory",
      "Kidney function tests: No fasting required",
    ],
  },
  {
    icon: Home,
    title: "Before Sample Collection",
    items: [
      "Stay well hydrated - drink plenty of water",
      "Avoid alcohol for 24 hours before testing",
      "Inform staff about any medications you are taking",
      "Get adequate rest the night before",
    ],
  },
  {
    icon: FileText,
    title: "What to Bring",
    items: [
      "Valid ID proof (Aadhaar, PAN, Passport)",
      "Doctor's prescription (if applicable)",
      "Previous test reports for comparison",
      "Insurance details if applicable",
    ],
  },
];

const faqs = [
  {
    question: "How do I download my digital report?",
    answer: "Once your test results are ready, you will receive an SMS and email with a secure link to download your report. You can also log in to our patient portal using your registered mobile number to access all your reports anytime. Reports are available in PDF format for easy sharing with your doctor.",
  },
  {
    question: "Do you offer home sample collection?",
    answer: "Yes! We offer convenient home sample collection service across Dwarka and surrounding areas. Home collection is available from 6:00 AM for fasting samples. Book online through our website or call us to schedule a home visit. A nominal convenience fee applies.",
  },
  {
    question: "What is the turnaround time for hormone tests?",
    answer: "Most hormone tests including thyroid panel (T3, T4, TSH) are completed within 24 hours. Specialized hormone tests like fertility panels (FSH, LH, Estrogen, Progesterone) may take 24-48 hours. Urgent reports can be expedited upon request with additional charges.",
  },
  {
    question: "Are your tests covered by insurance?",
    answer: "Yes, we accept most major insurance providers and TPA networks. Please carry your insurance card and pre-authorization documents if required. Our billing team can help you with cashless claims for eligible tests. Contact us for specific coverage queries.",
  },
  {
    question: "How accurate are your molecular/PCR tests?",
    answer: "Our molecular testing facility uses state-of-the-art PCR equipment with 99.9% sensitivity and specificity. All our molecular tests are validated against international standards and performed by certified molecular biologists. We follow strict quality control protocols for every batch.",
  },
  {
    question: "Can I get my reports on WhatsApp?",
    answer: "Yes, we offer WhatsApp report delivery for added convenience. Simply opt-in for WhatsApp notifications during registration, and your reports will be sent directly to your WhatsApp number as soon as they are ready. Standard SMS and email notifications are also sent.",
  },
  {
    question: "What happens if my results are abnormal?",
    answer: "If your results show significant abnormalities, our pathologist will review the report and may recommend further testing. Critical values are immediately communicated to you and your referring doctor. We also offer consultation services to help you understand your results.",
  },
];

const securityInfo = {
  title: "Data Privacy & Security",
  description: "Your health data security is our top priority. We follow HIPAA-compliant protocols and Indian data protection guidelines for all molecular and genetic testing results.",
  points: [
    "End-to-end encryption for all digital reports",
    "Secure patient portal with two-factor authentication",
    "Data retention as per medical records regulations",
    "Strict access controls for sensitive genetic information",
    "Regular security audits and compliance checks",
  ],
};

const FAQ = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <PageBanner
        title="Patient Support"
        subtitle="Everything you need to know before, during, and after your diagnostic tests."
      />

      {/* Preparation Guide */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">
              Before Your Test
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
              Test Preparation Guide
            </h2>
            <p className="text-muted-foreground">
              Proper preparation ensures accurate results. Follow these guidelines for the best outcomes.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {preparationGuide.map((guide, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 md:p-8 rounded-2xl bg-card border border-border/50 shadow-soft"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                  <guide.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-xl text-foreground mb-4">
                  {guide.title}
                </h3>
                <ul className="space-y-3">
                  {guide.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">
              FAQs
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground">
              Find quick answers to common questions about our services.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-card rounded-xl border border-border/50 px-6 shadow-soft"
                >
                  <AccordionTrigger className="text-left font-heading font-semibold text-foreground py-5 hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* Security Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="p-8 md:p-12 rounded-3xl bg-primary/5 border border-primary/20">
              <div className="flex flex-col md:flex-row items-start gap-6">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading text-2xl font-bold text-foreground mb-3">
                    {securityInfo.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {securityInfo.description}
                  </p>
                  <ul className="grid sm:grid-cols-2 gap-3">
                    {securityInfo.points.map((point, index) => (
                      <li key={index} className="flex items-center gap-3 text-sm text-foreground">
                        <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                          <div className="w-2 h-2 rounded-full bg-primary" />
                        </div>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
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
            <HelpCircle className="w-12 h-12 text-accent mx-auto mb-6" />
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
              Still Have Questions?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8">
              Our support team is here to help. Reach out anytime.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="hero" size="lg" asChild>
                <Link to="/contact">Contact Us</Link>
              </Button>
              <Button variant="hero-outline" size="lg" asChild>
                <a href="tel:+919999999999">Call Support</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default FAQ;
