import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";

const Terms = () => {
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
              Terms & Conditions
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
              Agreement to Terms
            </h2>
            <p className="text-muted-foreground mb-6">
              By accessing or using the services of Alfa Serum Lab (operating since 2014), you agree to be bound by these Terms and Conditions. If you disagree with any part of these terms, you may not access our services.
            </p>

            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
              Services
            </h2>
            <p className="text-muted-foreground mb-6">
              Alfa Serum Lab provides diagnostic laboratory testing services. Our services include but are not limited to blood tests, urine analysis, pathology services, and other clinical laboratory tests. All services are performed by qualified professionals in our NABL accredited facility.
            </p>

            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
              Patient Responsibilities
            </h2>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li>Provide accurate and complete personal and medical information</li>
              <li>Follow pre-test instructions (fasting requirements, medication restrictions, etc.)</li>
              <li>Arrive on time for scheduled appointments</li>
              <li>Inform staff of any known allergies or medical conditions</li>
              <li>Provide valid identification when requested</li>
              <li>Make timely payment for services rendered</li>
            </ul>

            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
              Sample Collection
            </h2>
            <p className="text-muted-foreground mb-6">
              All sample collection procedures are performed by trained phlebotomists and laboratory technicians. We follow strict protocols to ensure sample integrity. In some cases, recollection may be necessary if sample quality is compromised.
            </p>

            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
              Test Results
            </h2>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li>Results are typically available within the timeframe specified at the time of testing</li>
              <li>Results can be collected in person with valid ID or accessed online through our secure portal</li>
              <li>Test results are confidential and will only be shared with authorized individuals</li>
              <li>Results should be interpreted by a qualified healthcare provider</li>
            </ul>

            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
              Payment Terms
            </h2>
            <p className="text-muted-foreground mb-6">
              Payment is due at the time of service unless prior arrangements have been made. We accept cash, credit/debit cards, and select digital payment methods. Prices are subject to change without prior notice. For insurance claims, patients are responsible for any amounts not covered by their insurance provider.
            </p>

            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
              Cancellation Policy
            </h2>
            <p className="text-muted-foreground mb-6">
              Appointments may be cancelled or rescheduled up to 2 hours before the scheduled time without any charges. Late cancellations or no-shows may be subject to a cancellation fee.
            </p>

            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
              Limitation of Liability
            </h2>
            <p className="text-muted-foreground mb-6">
              While we strive for accuracy in all our testing procedures, Alfa Serum Lab shall not be liable for any indirect, incidental, or consequential damages arising from the use of our services. Our liability is limited to the cost of the test performed.
            </p>

            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
              Intellectual Property
            </h2>
            <p className="text-muted-foreground mb-6">
              All content on our website, including text, graphics, logos, and images, is the property of Alfa Serum Lab and is protected by applicable intellectual property laws.
            </p>

            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
              Governing Law
            </h2>
            <p className="text-muted-foreground mb-6">
              These Terms shall be governed by and construed in accordance with the laws of India. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts in Delhi.
            </p>

            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
              Changes to Terms
            </h2>
            <p className="text-muted-foreground mb-6">
              We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting on our website. Continued use of our services constitutes acceptance of the modified terms.
            </p>

            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
              Contact Information
            </h2>
            <div className="bg-muted/50 rounded-lg p-6">
              <p className="text-foreground font-semibold">Alfa Serum Lab</p>
              <p className="text-muted-foreground">Lower Ground, K1/9, Main Rajapuri Rd, Near Raj Mandir, Opp. Sec-5 Dwarka, Raja Puri, Delhi - 110059</p>
              <p className="text-muted-foreground">Phone: +91 84591 24275</p>
              <p className="text-muted-foreground">Email: info@alfaserumlab.com</p>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Terms;
