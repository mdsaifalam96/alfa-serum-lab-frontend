import { Layout } from "@/components/layout/Layout";
import { PageBanner } from "@/components/layout/PageBanner";
import { motion } from "framer-motion";
import { useState } from "react";
import { FileText, Lock, Search, Download, Eye, Shield, Clock, CheckCircle, Phone, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { searchReport, Report } from "@/services/resultService";

const features = [
  { icon: Shield, title: "Secure Access", description: "Your reports are encrypted and protected" },
  { icon: Clock, title: "24/7 Available", description: "Access your reports anytime, anywhere" },
  { icon: Download, title: "Easy Download", description: "Download PDF reports instantly" },
  { icon: CheckCircle, title: "Verified Results", description: "All reports verified by pathologists" },
];

const Results = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    registrationId: "",
    phone: "",
  });
  const [isSearching, setIsSearching] = useState(false);
  const [report, setReport] = useState<Report | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.registrationId || !formData.phone) {
      toast({
        title: "Please fill all fields",
        description: "Both Registration ID and Phone Number are required.",
        variant: "destructive",
      });
      return;
    }

    setIsSearching(true);
    setReport(null);
    
    try {
      const response = await searchReport(formData);
      if (response.success && response.data) {
        setReport(response.data);
        toast({
          title: "Report Found!",
          description: "Your report is ready to view.",
        });
      }
    } catch (error) {
      toast({
        title: "Report Not Found",
        description: "No report found with the provided details. Please check your Registration ID and Phone Number, or contact our support team.",
      });
    } finally {
      setIsSearching(false);
    }
  };

  const handleWhatsAppSupport = () => {
    const message = `Hi, I need help accessing my test reports.%0A%0ARegistration ID: ${encodeURIComponent(formData.registrationId || "Not provided")}%0APhone: ${encodeURIComponent(formData.phone || "Not provided")}`;
    window.open(`https://wa.me/918459124275?text=${message}`, "_blank");
  };

  const handleDownload = () => {
    if (report?.reportUrl) {
      window.open(report.reportUrl, "_blank");
    } else {
      handleWhatsAppSupport();
      toast({
        title: "Report Request Sent",
        description: "We'll send your report via WhatsApp shortly.",
      });
    }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <PageBanner
        title="Download Your Reports"
        subtitle="Access and download your test results securely. Enter your Registration ID and Phone Number to get started."
        badge={{
          icon: <Lock className="w-4 h-4" />,
          text: "Secure Portal"
        }}
      />

      {/* Features */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-4 p-5 rounded-xl bg-card border border-border/50"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-foreground mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Search Form */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl border border-border/50 shadow-card p-6 md:p-8"
            >
              <div className="text-center mb-8">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-8 h-8 text-primary" />
                </div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-2">
                  Find Your Report
                </h2>
                <p className="text-muted-foreground text-sm">
                  Enter the details provided on your receipt
                </p>
              </div>

              <form onSubmit={handleSearch} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="registrationId">Registration ID / Bill Number *</Label>
                  <div className="relative">
                    <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="registrationId"
                      name="registrationId"
                      value={formData.registrationId}
                      onChange={handleChange}
                      placeholder="e.g., ASL2024001234"
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Registered Phone Number *</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 XXXXX XXXXX"
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  variant="hero"
                  size="lg"
                  className="w-full"
                  disabled={isSearching}
                >
                  {isSearching ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Searching...
                    </>
                  ) : (
                    <>
                      <Search className="w-4 h-4" />
                      Search Report
                    </>
                  )}
                </Button>
              </form>

              {/* Report Found */}
              {report && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 p-4 rounded-xl bg-primary/5 border border-primary/20"
                >
                  <h3 className="font-heading font-semibold text-foreground mb-3">Report Found</h3>
                  <div className="space-y-2 text-sm text-muted-foreground mb-4">
                    <p><strong>Patient:</strong> {report.patientName}</p>
                    <p><strong>Test:</strong> {report.testName}</p>
                    <p><strong>Status:</strong> <span className="text-primary font-medium capitalize">{report.status}</span></p>
                  </div>
                  <Button variant="hero" size="sm" onClick={handleDownload} className="w-full">
                    <Download className="w-4 h-4" />
                    Download Report
                  </Button>
                </motion.div>
              )}

              <div className="mt-6 pt-6 border-t border-border/50">
                <p className="text-sm text-muted-foreground text-center mb-4">
                  Can't find your report? Contact our support team
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={handleWhatsAppSupport}
                  >
                    WhatsApp Support
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    asChild
                  >
                    <a href="tel:+918459124275">
                      <Phone className="w-4 h-4" />
                      Call Us
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>

            {/* Info Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-8 p-6 rounded-xl bg-primary/5 border border-primary/20"
            >
              <h3 className="font-heading font-semibold text-foreground mb-3 flex items-center gap-2">
                <Eye className="w-5 h-5 text-primary" />
                How to find your Registration ID?
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                  <span>Check your receipt or bill - the Registration ID is printed at the top</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                  <span>It's also sent via SMS when you register for a test</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                  <span>Format: ASL followed by year and number (e.g., ASL2024001234)</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Report Delivery Info */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-10">
              <h3 className="font-heading text-2xl font-bold text-foreground mb-4">
                Report Delivery Timeline
              </h3>
              <p className="text-muted-foreground">
                Get your results faster with our efficient processing
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { time: "2-4 Hours", tests: "Routine Blood Tests, Urine Tests", icon: "🩸" },
                { time: "Same Day", tests: "Lipid Profile, Liver Function, Thyroid", icon: "⏱️" },
                { time: "24-48 Hours", tests: "Culture Tests, Specialized Panels", icon: "🔬" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 rounded-xl bg-card border border-border/50 text-center"
                >
                  <div className="text-4xl mb-3">{item.icon}</div>
                  <h4 className="font-heading font-bold text-xl text-primary mb-2">{item.time}</h4>
                  <p className="text-sm text-muted-foreground">{item.tests}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-primary">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="font-heading text-xl font-bold text-primary-foreground mb-1">
                Need to Book a New Test?
              </h3>
              <p className="text-primary-foreground/80">
                Schedule a home collection or visit our lab today.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Button variant="hero" size="lg" asChild>
                <a href="/home-collection">
                  Book Home Collection
                </a>
              </Button>
              <Button variant="hero-outline" size="lg" asChild>
                <a href="/contact">
                  Visit Our Lab
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Results;
