import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";

const PrivacyPolicy = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-primary/5 py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
              Privacy Policy
            </h1>
            <p className="text-muted-foreground text-lg">
              Last updated: December 2024
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-4xl mx-auto prose prose-lg"
          >
            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
              Introduction
            </h2>
            <p className="text-muted-foreground mb-6">
              Alfa Serum Lab ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our laboratory or use our services. We have been serving the community since 2014 and take your privacy seriously.
            </p>

            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
              Information We Collect
            </h2>
            <p className="text-muted-foreground mb-4">
              We may collect information about you in a variety of ways, including:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li><strong>Personal Data:</strong> Name, date of birth, gender, contact information including email address and phone number</li>
              <li><strong>Health Information:</strong> Medical history, test results, prescriptions, and other health-related data necessary for diagnostic services</li>
              <li><strong>Identity Documents:</strong> Government-issued ID for verification purposes</li>
              <li><strong>Payment Information:</strong> Billing address and payment method details</li>
              <li><strong>Usage Data:</strong> Information about how you use our website and services</li>
            </ul>

            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
              How We Use Your Information
            </h2>
            <p className="text-muted-foreground mb-4">
              We use the information we collect to:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li>Provide diagnostic and laboratory services</li>
              <li>Process and deliver test results</li>
              <li>Communicate with you about appointments and results</li>
              <li>Process payments and maintain billing records</li>
              <li>Comply with legal and regulatory requirements</li>
              <li>Improve our services and customer experience</li>
              <li>Send important updates about our services</li>
            </ul>

            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
              Data Security
            </h2>
            <p className="text-muted-foreground mb-6">
              We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. All medical records are stored securely in compliance with applicable healthcare data protection regulations.
            </p>

            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
              Data Retention
            </h2>
            <p className="text-muted-foreground mb-6">
              We retain your personal and health information for as long as required by law and as necessary to provide our services. Medical records are retained as per the guidelines issued by regulatory authorities.
            </p>

            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
              Your Rights
            </h2>
            <p className="text-muted-foreground mb-4">
              You have the right to:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li>Access your personal information</li>
              <li>Request correction of inaccurate data</li>
              <li>Request copies of your medical records</li>
              <li>Withdraw consent for marketing communications</li>
            </ul>

            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
              Third-Party Disclosure
            </h2>
            <p className="text-muted-foreground mb-6">
              We do not sell, trade, or otherwise transfer your personal information to outside parties except as required by law, to referring physicians, or to trusted third parties who assist us in operating our laboratory and serving you, so long as those parties agree to keep this information confidential.
            </p>

            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
              Contact Us
            </h2>
            <p className="text-muted-foreground mb-6">
              If you have questions about this Privacy Policy or wish to exercise your rights, please contact us at:
            </p>
            <div className="bg-muted/50 rounded-lg p-6">
              <p className="text-foreground font-semibold">Alfa Serum Lab</p>
              <p className="text-muted-foreground">Lower Ground, K1/9, Main Rajapuri Rd, Near Raj Mandir, Opp. Sec-5 Dwarka, Raja Puri, Delhi - 110059</p>
              <p className="text-muted-foreground">Phone: +91 84591 24275</p>
              <p className="text-muted-foreground">Email: privacy@alfaserumlab.com</p>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default PrivacyPolicy;
