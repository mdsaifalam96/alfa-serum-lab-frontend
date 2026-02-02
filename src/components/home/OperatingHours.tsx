import { motion } from "framer-motion";
import { Clock, Calendar } from "lucide-react";

const hours = [
  { day: "Monday - Saturday", time: "8:00 AM - 7:00 PM" },
  { day: "Sunday", time: "8:00 AM - 2:00 PM" },
];

export function OperatingHours() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <div className="text-center mb-10">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">
              Visit Us
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
              Operating Hours
            </h2>
            <p className="text-muted-foreground">
              Walk-ins welcome during operating hours. Home collection available by appointment.
            </p>
          </div>

          <div className="bg-card rounded-2xl border border-border/50 shadow-soft overflow-hidden">
            <div className="grid md:grid-cols-2">
              {hours.map((schedule, index) => (
                <div
                  key={index}
                  className={`p-8 flex items-center gap-5 ${
                    index === 0 ? "md:border-r border-b md:border-b-0 border-border/50" : ""
                  }`}
                >
                  <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center">
                    {index === 0 ? (
                      <Calendar className="w-7 h-7 text-primary" />
                    ) : (
                      <Clock className="w-7 h-7 text-primary" />
                    )}
                  </div>
                  <div>
                    <p className="font-heading font-semibold text-foreground text-lg">
                      {schedule.day}
                    </p>
                    <p className="text-muted-foreground">{schedule.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-center text-sm text-muted-foreground mt-6"
          >
            * Home collection service available from 6:00 AM for fasting samples
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
