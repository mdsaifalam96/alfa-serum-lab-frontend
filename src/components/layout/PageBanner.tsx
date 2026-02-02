import { motion } from "framer-motion";
import { ReactNode } from "react";

interface PageBannerProps {
  title: string;
  subtitle?: string;
  badge?: {
    icon?: ReactNode;
    text: string;
  };
}

export function PageBanner({ title, subtitle, badge }: PageBannerProps) {
  return (
    <section className="bg-gradient-hero py-8 sm:py-10 md:py-14 lg:py-20">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto text-primary-foreground">
          {badge && (
            <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-primary-foreground/10 border border-primary-foreground/20 rounded-full px-2.5 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2 mb-3 sm:mb-4 md:mb-6">
              {badge.icon}
              <span className="text-[10px] sm:text-xs md:text-sm font-medium">{badge.text}</span>
            </div>
          )}
          <h1 className="font-heading text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 md:mb-4 leading-tight break-words">
            {title}
          </h1>
          {subtitle && (
            <p className="text-xs sm:text-sm md:text-base lg:text-lg text-primary-foreground/90 leading-relaxed max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
