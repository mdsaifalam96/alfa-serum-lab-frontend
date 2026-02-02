import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { TrustMetrics } from "@/components/home/TrustMetrics";
import { PopularPackages } from "@/components/home/PopularPackages";
import { IndividualTests } from "@/components/home/IndividualTests";
import { CoreServices } from "@/components/home/CoreServices";
import { TrustSignals } from "@/components/home/TrustSignals";
import { Testimonials } from "@/components/home/Testimonials";
import { CTASection } from "@/components/home/CTASection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <TrustMetrics />
      <PopularPackages />
      <IndividualTests />
      <CoreServices />
      <TrustSignals />
      <Testimonials />
      <CTASection />
    </Layout>
  );
};

export default Index;
