import { Layout } from "@/components/layout/Layout";
import { PageBanner } from "@/components/layout/PageBanner";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, ExternalLink, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Our Lab",
    details: ["Lower Ground, K1/9, Main Rajapuri Rd", "Near Raj Mandir, Opp. Sec-5 Dwarka", "Raja Puri, Delhi - 110059"],
    action: { label: "Get Directions", href: "https://www.google.com/maps/dir//Alfa+Serum+Lab,+Lower+Ground,+K1%2F9,+Main+Rajapuri+Rd,+near+Raj+Mandir,+opp.+sec-5+Dwarka,+Raja+Puri,+Dwarka,+Delhi,+110059/@28.6031871,77.0521904,17z" },
  },
  {
    icon: Phone,
    title: "Call Us",
    details: ["+91 96250 09095", "alfaserumlab@gmail.com"],
    action: { label: "Call Now", href: "tel:+919625009095" },
  },
  {
    icon: Clock,
    title: "Working Hours",
    details: ["Mon-Sat: 8:00 AM - 7:00 PM", "Sunday: 8:00 AM - 2:00 PM"],
  },
];

const whatsappMessage = `Hello Alfa Serum Lab! 👋

I would like to inquire about your diagnostic tests.

Please provide me information about:
• Available tests and packages
• Pricing details
• Home collection facility
• Report delivery time

Looking forward to your response.

Thank you!`;

const Contact = () => {
  const handleWhatsAppClick = () => {
    const encodedMessage = encodeURIComponent(whatsappMessage);
    window.open(`https://wa.me/919625009095?text=${encodedMessage}`, "_blank");
  };

  return (
    <Layout>
      {/* Hero Section */}
      <PageBanner
        title="Contact Us"
        subtitle="Have questions about our tests? We're here to help!"
      />

      {/* Main WhatsApp CTA Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            {/* WhatsApp Card */}
            <div className="p-8 md:p-12 rounded-3xl bg-card border border-border shadow-card">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg">
                <WhatsAppIcon className="w-10 h-10 text-white" />
              </div>
              
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-3">
                Chat With Us on WhatsApp
              </h2>
              <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                Get instant replies about tests, packages, pricing, and home collection. Our team typically responds within minutes!
              </p>

              <Button 
                onClick={handleWhatsAppClick}
                className="bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                <WhatsAppIcon className="w-6 h-6 mr-2" />
                Start WhatsApp Chat
              </Button>

              <p className="text-xs text-muted-foreground mt-6">
                Available during working hours • Typical response time: 2-5 minutes
              </p>
            </div>

            {/* Quick Info */}
            <div className="grid sm:grid-cols-3 gap-4 mt-8">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-5 rounded-xl bg-card border border-border/50 text-center"
                >
                  <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-primary/10 flex items-center justify-center">
                    <info.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground text-sm mb-2">{info.title}</h3>
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-xs text-muted-foreground">{detail}</p>
                  ))}
                  {info.action && (
                    <Button variant="link" size="sm" className="mt-2 p-0 h-auto" asChild>
                      <a href={info.action.href} target="_blank" rel="noopener noreferrer">
                        {info.action.label}
                        <ExternalLink className="w-3 h-3 ml-1" />
                      </a>
                    </Button>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-12 bg-secondary">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="rounded-2xl overflow-hidden shadow-card border border-border/50">
              <div className="h-[400px] relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.8863158894014!2d77.05219038104042!3d28.603187112975323!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1b7fee5f8461%3A0x1c01886afb9e3991!2sAlfa%20Serum%20Lab!5e0!3m2!1sen!2sin!4v1766353005053!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Alfa Serum Lab Location"
                />
                
                {/* Map overlay card */}
                <div className="absolute bottom-4 left-4 right-4 bg-card/95 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-border/50">
                  <div className="flex items-center justify-between gap-4 flex-wrap">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 text-primary-foreground" />
                      </div>
                      <div>
                        <h4 className="font-heading font-semibold text-foreground text-sm">Alfa Serum Lab</h4>
                        <div className="flex items-center gap-1 mt-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                          ))}
                          <span className="text-xs text-muted-foreground ml-1">5.0 Rating</span>
                        </div>
                      </div>
                    </div>
                    <Button variant="default" size="sm" asChild>
                      <a 
                        href="https://www.google.com/maps/dir//Alfa+Serum+Lab,+Lower+Ground,+K1%2F9,+Main+Rajapuri+Rd,+near+Raj+Mandir,+opp.+sec-5+Dwarka,+Raja+Puri,+Dwarka,+Delhi,+110059/@28.6031871,77.0521904,17z" 
                        target="_blank" 
                        rel="noopener noreferrer"
                      >
                        Get Directions
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
