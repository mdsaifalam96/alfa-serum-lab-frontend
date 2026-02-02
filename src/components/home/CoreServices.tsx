import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { getCategoryConfig } from "@/lib/categoryConfig";

const services = [
  { id: "hematology", title: "Hematology" },
  { id: "biochemistry", title: "Biochemistry" },
  { id: "cytology", title: "Cytology" },
  { id: "hormones", title: "Hormones" },
  { id: "molecular", title: "Molecular Testing" },
  { id: "culture", title: "Culture & Sensitivity" },
];

export function CoreServices() {
  return (
    <section className="py-12 bg-background border-t border-border/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <h2 className="font-heading text-xl md:text-2xl font-bold text-foreground">
            Browse by Category
          </h2>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          {services.map((service, index) => {
            const config = getCategoryConfig(service.id);
            const CategoryIcon = config.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={`/tests?category=${service.id}`}
                  className="group flex flex-col items-center gap-3 p-4 md:p-6 rounded-2xl hover:bg-card hover:shadow-soft transition-all"
                >
                  <div
                    className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl ${config.bgClass} ${config.textClass} group-hover:bg-gradient-to-br group-hover:${config.gradient} group-hover:text-white flex items-center justify-center transition-all`}
                  >
                    <CategoryIcon className="w-7 h-7 md:w-8 md:h-8" />
                  </div>
                  <span className="text-sm font-medium text-foreground text-center">
                    {service.title}
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
