import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";

const Disclaimer = () => {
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
              Disclaimer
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
            {/* Important Notice */}
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-6 mb-8 flex gap-4">
              <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-heading font-semibold text-amber-800 mb-2">Important Notice</h3>
                <p className="text-amber-700 text-sm">
                  The information provided by Alfa Serum Lab is for general informational purposes only. All laboratory test results should be interpreted by a qualified healthcare professional.
                </p>
              </div>
            </div>

            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
              Medical Disclaimer
            </h2>
            <p className="text-muted-foreground mb-6">
              Alfa Serum Lab (established 2014) provides diagnostic laboratory testing services. The test results and information provided by our laboratory are intended to assist healthcare professionals in making medical decisions. They are not intended to replace professional medical advice, diagnosis, or treatment.
            </p>

            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
              No Doctor-Patient Relationship
            </h2>
            <p className="text-muted-foreground mb-6">
              Use of our laboratory services does not create a doctor-patient relationship between you and Alfa Serum Lab or any of its employees. Our role is limited to performing diagnostic tests and reporting results accurately.
            </p>

            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
              Accuracy of Results
            </h2>
            <p className="text-muted-foreground mb-6">
              While we employ rigorous quality control measures and are NABL accredited, laboratory test results may be affected by various factors including but not limited to:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li>Patient preparation (fasting, medication, physical activity)</li>
              <li>Sample collection and handling</li>
              <li>Biological variations</li>
              <li>Interference from certain substances or conditions</li>
              <li>Inherent limitations of testing methodologies</li>
            </ul>

            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
              Interpretation of Results
            </h2>
            <p className="text-muted-foreground mb-6">
              Test results should always be interpreted in the context of the patient's clinical condition, medical history, and other relevant factors. A single abnormal result does not necessarily indicate disease. Similarly, a normal result does not guarantee the absence of disease. Always consult with your healthcare provider for proper interpretation.
            </p>

            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
              Reference Ranges
            </h2>
            <p className="text-muted-foreground mb-6">
              Reference ranges provided with test results are based on healthy population studies and may vary between laboratories. These ranges are guidelines only and may not apply to all individuals. Your healthcare provider will consider your specific circumstances when interpreting results.
            </p>

            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
              Website Content
            </h2>
            <p className="text-muted-foreground mb-6">
              The information on our website is provided for educational and informational purposes only. While we strive to keep the information up-to-date and accurate, we make no representations or warranties of any kind about the completeness, accuracy, reliability, or suitability of the information.
            </p>

            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
              Third-Party Links
            </h2>
            <p className="text-muted-foreground mb-6">
              Our website may contain links to external websites. We are not responsible for the content, accuracy, or privacy practices of these third-party sites. Inclusion of any linked website does not imply endorsement by Alfa Serum Lab.
            </p>

            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
              Limitation of Liability
            </h2>
            <p className="text-muted-foreground mb-6">
              To the fullest extent permitted by law, Alfa Serum Lab, its directors, employees, and agents shall not be liable for any direct, indirect, incidental, consequential, or punitive damages arising from:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li>The use or inability to use our services</li>
              <li>Any errors or omissions in test results</li>
              <li>Any actions taken based on the information provided</li>
              <li>Any unauthorized access to or use of our systems</li>
            </ul>

            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
              Emergency Situations
            </h2>
            <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-6 mb-6">
              <p className="text-foreground font-medium">
                If you are experiencing a medical emergency, please call emergency services immediately or go to the nearest emergency room. Do not wait for test results in emergency situations.
              </p>
            </div>

            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
              Changes to Disclaimer
            </h2>
            <p className="text-muted-foreground mb-6">
              We reserve the right to modify this disclaimer at any time. Changes will be effective immediately upon posting on our website.
            </p>

            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
              Contact Us
            </h2>
            <p className="text-muted-foreground mb-4">
              If you have questions about this disclaimer, please contact us:
            </p>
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

export default Disclaimer;
