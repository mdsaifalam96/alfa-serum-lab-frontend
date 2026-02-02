import { motion } from "framer-motion";
import { Star, Quote, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    name: "Sonam Srivastava",
    location: "Raja Puri, Delhi",
    rating: 5,
    text: "In my area, your lab is awesome & staff behavior is very nice and helpful. Highly recommended!",
    verified: true,
  },
  {
    name: "Vikas Sapkal",
    location: "Dwarka, Delhi",
    rating: 5,
    text: "Great Experience, Best Quality Product and Best Results. Very satisfied with the service.",
    verified: true,
  },
  {
    name: "Abishek Tappo",
    location: "Uttam Nagar",
    rating: 5,
    text: "Service is good, affordable pricing and timely report, overall experience was very good.",
    verified: true,
  },
  {
    name: "Akriti Verma",
    location: "Sector 5 Dwarka",
    rating: 5,
    text: "Well everything is fine and I don't think you need to change anything. Perfect lab experience!",
    verified: true,
  },
  {
    name: "Rajesh Kumar",
    location: "Dwarka",
    rating: 5,
    text: "Very professional staff, quick and efficient service. Pricing are also competitive. One of the best Path Lab I ever visited.",
    verified: true,
  },
  {
    name: "Priya Sharma",
    location: "Raja Puri",
    rating: 5,
    text: "All staff are polite and very clean setup. Smoothly done my father's test. Highly recommended for routine checkups.",
    verified: true,
  },
];

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

export function Testimonials() {
  return (
    <section className="py-16 md:py-20 bg-secondary/50">
      <div className="container mx-auto px-4">
        {/* Header with Google Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border shadow-soft mb-4">
            <GoogleIcon />
            <span className="text-sm font-medium text-foreground">Google Reviews</span>
            <div className="flex items-center gap-0.5 ml-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-sm font-bold text-foreground ml-1">5.0</span>
          </div>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-3">
            What Our Patients Say
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Real reviews from verified patients. See why thousands trust Alfa Serum Lab.
          </p>
        </motion.div>

        {/* Reviews Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="p-5 rounded-2xl bg-card border border-border/50 shadow-soft hover:shadow-card transition-shadow"
            >
              {/* Google Review Badge */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                {testimonial.verified && (
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <GoogleIcon />
                    <span>Verified</span>
                  </div>
                )}
              </div>

              {/* Review Text */}
              <div className="relative mb-4">
                <Quote className="absolute -top-1 -left-1 w-6 h-6 text-primary/10" />
                <p className="text-sm text-muted-foreground leading-relaxed pl-4">
                  {testimonial.text}
                </p>
              </div>

              {/* Reviewer Info */}
              <div className="flex items-center gap-3 pt-3 border-t border-border/50">
                <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-sm font-bold text-primary">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google Reviews CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-10"
        >
          <Button variant="outline" size="lg" asChild>
            <a
              href="https://www.google.com/search?sca_esv=1c7a9311d783ae83&rlz=1C1RXQR_enIN1192IN1192&sxsrf=ANbL-n7vCsmY4qe3fY2ybqPCLAU8LJi9KA:1769364629469&si=AL3DRZEsmMGCryMMFSHJ3StBhOdZ2-6yYkXd_doETEE1OR-qOaqR72AnI4mAbwr68-45SYUreqIuS9zQVhUbK3CzCIdSc6dAJxEJXdlT7IKgIRpuLb0wW-SJ6KnofxswMJvbTkeFApXN&q=Alfa+Serum+Lab+Reviews"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GoogleIcon />
              See All Google Reviews
              <ExternalLink className="w-4 h-4" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
