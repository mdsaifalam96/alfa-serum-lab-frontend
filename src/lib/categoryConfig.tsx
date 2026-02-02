import { Droplets, FlaskConical, Microscope, Dna, Package, Beaker } from "lucide-react";
import { ComponentType } from "react";

// Custom Thyroid icon for Hormones category
const ThyroidIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 4c-2 0-4 1-5 3-1.5 3 0 6 2 8 1 1 2 2 3 2s2-1 3-2c2-2 3.5-5 2-8-1-2-3-3-5-3z" />
    <path d="M12 4v-2" />
    <path d="M9 8c0 1 .5 2 1.5 2.5" />
    <path d="M15 8c0 1-.5 2-1.5 2.5" />
  </svg>
);

// Custom Culture icon
const CultureIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="8" cy="8" r="1.5" fill="currentColor" />
    <circle cx="16" cy="10" r="1" fill="currentColor" />
    <circle cx="14" cy="16" r="1.5" fill="currentColor" />
  </svg>
);

export interface CategoryConfig {
  gradient: string;
  bgClass: string;
  textClass: string;
  icon: ComponentType<{ className?: string }>;
  label: string;
}

export const categoryConfig: Record<string, CategoryConfig> = {
  hormones: {
    gradient: "from-blue-500 to-cyan-600",
    bgClass: "bg-blue-100",
    textClass: "text-blue-700",
    icon: ThyroidIcon,
    label: "Hormones"
  },
  hematology: {
    gradient: "from-red-500 to-red-600",
    bgClass: "bg-red-100",
    textClass: "text-red-700",
    icon: Droplets,
    label: "Hematology"
  },
  biochemistry: {
    gradient: "from-amber-500 to-orange-600",
    bgClass: "bg-amber-100",
    textClass: "text-amber-700",
    icon: FlaskConical,
    label: "Biochemistry"
  },
  cytology: {
    gradient: "from-purple-500 to-violet-600",
    bgClass: "bg-purple-100",
    textClass: "text-purple-700",
    icon: Microscope,
    label: "Cytology"
  },
  molecular: {
    gradient: "from-green-500 to-emerald-600",
    bgClass: "bg-green-100",
    textClass: "text-green-700",
    icon: Dna,
    label: "Molecular"
  },
  culture: {
    gradient: "from-teal-500 to-cyan-600",
    bgClass: "bg-teal-100",
    textClass: "text-teal-700",
    icon: CultureIcon,
    label: "Culture"
  },
  packages: {
    gradient: "from-teal-500 to-cyan-600",
    bgClass: "bg-teal-100",
    textClass: "text-teal-700",
    icon: Package,
    label: "Package"
  },
  default: {
    gradient: "from-gray-500 to-slate-600",
    bgClass: "bg-gray-100",
    textClass: "text-gray-700",
    icon: Beaker,
    label: "Test"
  }
};

export const getCategoryConfig = (category: string): CategoryConfig => {
  return categoryConfig[category] || categoryConfig.default;
};
