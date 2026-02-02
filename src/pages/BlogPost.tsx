import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Calendar, User, Clock, ArrowLeft, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const BlogPost = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-gradient-hero py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-primary-foreground"
          >
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 rounded-full bg-accent/20 text-accent text-xs font-semibold">
                Diagnostics
              </span>
            </div>
            <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              Understanding Molecular Testing and Culture Sensitivity: Why Precision Matters in 2025
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-sm text-primary-foreground/80">
              <span className="flex items-center gap-2">
                <User className="w-4 h-4" />
                Dr. Sharma
              </span>
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                December 15, 2025
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                5 min read
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-3xl mx-auto prose prose-lg"
          >
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p className="text-lg">
                In the rapidly evolving landscape of healthcare, molecular testing and culture sensitivity 
                have emerged as game-changers in how we diagnose and treat infections. These advanced 
                diagnostic tools are not just scientific marvels—they are practical solutions that directly 
                impact patient outcomes and public health.
              </p>

              <h2 className="text-2xl font-heading font-bold text-foreground mt-10 mb-4">
                What is Molecular Testing?
              </h2>
              <p>
                Molecular testing, particularly PCR (Polymerase Chain Reaction) based diagnostics, 
                works by detecting the genetic material (DNA or RNA) of pathogens directly from 
                patient samples. Unlike traditional culture methods that require growing organisms 
                in a lab—which can take days—molecular tests can identify infections within hours.
              </p>
              <p>
                This speed is crucial. Consider a patient with a severe respiratory infection. 
                Traditional methods might take 2-5 days to identify the causative organism. 
                With molecular testing, the same identification can happen in 2-4 hours, 
                allowing doctors to start targeted treatment immediately.
              </p>

              <h2 className="text-2xl font-heading font-bold text-foreground mt-10 mb-4">
                Understanding Culture and Sensitivity Testing
              </h2>
              <p>
                While molecular testing tells us what pathogen is present, culture and sensitivity 
                (C&S) testing tells us exactly which antibiotics will be effective against it. 
                This is critically important in an era of growing antibiotic resistance.
              </p>
              <p>
                The process involves growing the identified bacteria in a controlled environment 
                and then exposing them to various antibiotics. This reveals which medications 
                will effectively kill or inhibit the bacteria, ensuring that patients receive 
                the most effective treatment.
              </p>

              <div className="bg-secondary p-6 rounded-2xl my-8">
                <h3 className="text-xl font-heading font-semibold text-foreground mb-4">
                  Key Benefits of Precision Diagnostics
                </h3>
                <ul className="space-y-3">
                  {[
                    "Faster diagnosis leads to faster treatment initiation",
                    "Targeted antibiotics reduce side effects and treatment duration",
                    "Prevents overuse of broad-spectrum antibiotics",
                    "Helps combat the global antibiotic resistance crisis",
                    "Cost-effective in the long run by avoiding ineffective treatments",
                  ].map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <h2 className="text-2xl font-heading font-bold text-foreground mt-10 mb-4">
                Why This Matters in 2025
              </h2>
              <p>
                The World Health Organization has identified antimicrobial resistance as one of 
                the top 10 global public health threats. Every time antibiotics are used 
                inappropriately—whether it is the wrong antibiotic or unnecessary usage—it 
                contributes to the development of resistant bacteria.
              </p>
              <p>
                Precision diagnostics through molecular testing and culture sensitivity are 
                our frontline defense against this crisis. By ensuring that patients receive 
                exactly the right antibiotic for their specific infection, we reduce the 
                selective pressure that drives resistance.
              </p>

              <h2 className="text-2xl font-heading font-bold text-foreground mt-10 mb-4">
                What This Means for You
              </h2>
              <p>
                As a patient, you can take an active role in fighting antibiotic resistance. 
                When you visit a doctor for an infection, ask about diagnostic testing before 
                starting antibiotics. While not every minor infection requires advanced testing, 
                for serious or recurring infections, precise diagnosis can make a significant 
                difference in your treatment outcome.
              </p>
              <p>
                At Alfa Serum Lab, we are committed to providing the most advanced molecular 
                testing and culture sensitivity services available. Our state-of-the-art 
                equipment and experienced team ensure that you receive accurate results 
                quickly, enabling your healthcare provider to make the best treatment decisions.
              </p>
            </div>
          </motion.article>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto mt-16 p-8 rounded-2xl bg-primary/5 border border-primary/20 text-center"
          >
            <h3 className="font-heading text-xl font-bold text-foreground mb-3">
              Need Molecular Testing or Culture Sensitivity?
            </h3>
            <p className="text-muted-foreground mb-6">
              Our advanced laboratory offers comprehensive molecular diagnostics with rapid turnaround.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="hero" size="lg" asChild>
                <Link to="/contact">Book a Test</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/services#molecular">Learn About Our Services</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default BlogPost;
