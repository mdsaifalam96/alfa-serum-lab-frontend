import { Layout } from "@/components/layout/Layout";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Clock, FileText, Beaker, ArrowLeft, Home, ChevronRight, CheckCircle, Phone, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getCategoryConfig } from "@/lib/categoryConfig";
import { getTestById, Test } from "@/services/testService";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

// Sample test data - in real app this would come from API
const testsData: Record<string, {
  id: string;
  code: string;
  name: string;
  category: string;
  price: number;
  originalPrice: number;
  fasting: boolean;
  reportTime: string;
  description: string;
  fullDescription: string;
  preparation: string[];
  reportDetails: string;
  parameters?: string[];
  includes?: string[];
  profiles?: number;
  relatedTests: { id: string; name: string; price: number }[];
}> = {
  "smart-profile": {
    id: "smart-profile",
    code: "PKG001",
    name: "Alfa Serum Lab Smart Profile",
    category: "packages",
    price: 1499,
    originalPrice: 3500,
    fasting: true,
    reportTime: "Next Day",
    description: "Comprehensive health screening with 12 profiles and 103 parameters.",
    fullDescription: "The Alfa Serum Lab Smart Profile is our most comprehensive health package designed for complete wellness assessment. It includes 12 specialized profiles covering blood health, liver function, kidney function, lipid levels, thyroid status, and essential vitamins. Recommended for adults seeking thorough annual health evaluation.",
    preparation: [
      "Fasting for 10-12 hours is required (water is allowed)",
      "Avoid alcohol for 24 hours before the test",
      "Continue regular medications unless advised otherwise",
      "Wear comfortable clothing with loose sleeves",
    ],
    reportDetails: "Reports will be available next day after sample collection. You can receive your digital report via WhatsApp or access it through our patient portal. A pathologist consultation is available if you need help understanding your results.",
    profiles: 12,
    includes: [
      "CBC (29 Test)",
      "LFT (11 Test)",
      "KFT (6 Test)",
      "Lipid Profile (12 Test)",
      "Thyroid Profile (3 Test)",
      "Vitamin D",
      "Vitamin B12",
      "Blood Sugar Fasting",
      "HbA1c",
      "Urine Routine",
    ],
    relatedTests: [
      { id: "basic-anc", name: "Basic ANC Profile", price: 999 },
      { id: "premium-anc", name: "Premium ANC Profile", price: 1999 },
      { id: "essential-package", name: "Essential Health Package", price: 999 },
    ],
  },
  "basic-anc": {
    id: "basic-anc",
    code: "PKG002",
    name: "Basic ANC (Antenatal Care) Profile",
    category: "packages",
    price: 999,
    originalPrice: 1800,
    fasting: true,
    reportTime: "Next Day",
    description: "Essential antenatal screening with 8 profiles and 83 parameters for expecting mothers.",
    fullDescription: "The Basic ANC Profile is specially designed for pregnant women to monitor maternal and fetal health throughout pregnancy. This package includes essential blood tests, sugar monitoring, liver and kidney function assessment, and thyroid screening to ensure a healthy pregnancy journey.",
    preparation: [
      "Fasting for 8-10 hours is required for accurate glucose readings",
      "Bring previous pregnancy reports if available",
      "Stay well hydrated before the test",
      "Inform the technician about your gestational week",
    ],
    reportDetails: "Reports are available next day. Special attention is given to parameters critical for pregnancy monitoring. Our pathologist can provide guidance on any abnormal findings.",
    profiles: 8,
    includes: [
      "CBC (29 Test)",
      "Blood Sugar Fasting & PP",
      "LFT (11 Test)",
      "KFT (6 Test)",
      "Lipid Profile (8 Test)",
      "TSH",
      "Blood Group & Rh",
      "Urine Routine",
    ],
    relatedTests: [
      { id: "premium-anc", name: "Premium ANC Profile", price: 1999 },
      { id: "smart-profile", name: "Smart Profile", price: 1499 },
      { id: "essential-package", name: "Essential Health Package", price: 999 },
    ],
  },
  "essential-package": {
    id: "essential-package",
    code: "PKG003",
    name: "Essential Health Package",
    category: "packages",
    price: 999,
    originalPrice: 1500,
    fasting: true,
    reportTime: "Next Day",
    description: "Basic health screening with 8 profiles and 40 essential parameters.",
    fullDescription: "The Essential Health Package is perfect for basic health screening and pre-employment checkups. It covers fundamental blood tests, blood grouping, infectious disease screening, and thyroid function to give you a clear picture of your overall health status.",
    preparation: [
      "Fasting for 8-10 hours is recommended",
      "Avoid heavy meals the night before",
      "Stay hydrated with water",
      "Carry a valid ID proof",
    ],
    reportDetails: "Reports are delivered next day via WhatsApp and email. This package is ideal for routine health monitoring and employment medical certificates.",
    profiles: 8,
    includes: [
      "CBC",
      "Blood Sugar Fasting",
      "Blood Group & Rh",
      "HIV Screening",
      "HBsAg (Hepatitis B)",
      "VDRL",
      "TSH",
      "Urine Routine",
    ],
    relatedTests: [
      { id: "smart-profile", name: "Smart Profile", price: 1499 },
      { id: "basic-anc", name: "Basic ANC Profile", price: 999 },
      { id: "premium-health", name: "Premium Health Profile", price: 1999 },
    ],
  },
  "premium-anc": {
    id: "premium-anc",
    code: "PKG004",
    name: "Premium ANC (Antenatal Care) Profile",
    category: "packages",
    price: 1999,
    originalPrice: 4500,
    fasting: true,
    reportTime: "Next Day",
    description: "Advanced antenatal care with 12 profiles and 95 parameters for comprehensive pregnancy monitoring.",
    fullDescription: "The Premium ANC Profile offers the most comprehensive prenatal testing available. In addition to all basic ANC tests, it includes HPLC for hemoglobin disorders, TORCH panel for infectious disease screening, and hepatitis screening to ensure complete maternal and fetal safety.",
    preparation: [
      "Fasting for 10-12 hours is required",
      "Bring all previous pregnancy records and reports",
      "List any medications or supplements you are taking",
      "Wear comfortable loose clothing",
    ],
    reportDetails: "Comprehensive reports available next day with detailed analysis. Includes HPLC interpretation and TORCH panel results. Pathologist consultation included for result discussion.",
    profiles: 12,
    includes: [
      "CBC",
      "Blood Group & Rh",
      "HIV Screening",
      "HBsAg (Hepatitis B)",
      "Anti HCV (Hepatitis C)",
      "HPLC (Hemoglobin Electrophoresis)",
      "TORCH IgM Panel",
      "TSH",
      "Blood Sugar",
      "Urine Routine",
    ],
    relatedTests: [
      { id: "basic-anc", name: "Basic ANC Profile", price: 999 },
      { id: "smart-profile", name: "Smart Profile", price: 1499 },
      { id: "premium-health", name: "Premium Health Profile", price: 1999 },
    ],
  },
  "premium-health": {
    id: "premium-health",
    code: "PKG005",
    name: "Premium Health Profile",
    category: "packages",
    price: 1999,
    originalPrice: 4500,
    fasting: true,
    reportTime: "Next Day",
    description: "Executive health checkup with 12 profiles and 95 parameters for complete wellness assessment.",
    fullDescription: "The Premium Health Profile is our executive wellness package designed for comprehensive health evaluation. It includes advanced screening for infectious diseases, hemoglobin disorders, thyroid function, and routine blood parameters. Ideal for individuals seeking thorough annual health assessment.",
    preparation: [
      "Fasting for 10-12 hours is required",
      "Avoid alcohol for 48 hours before the test",
      "Get adequate sleep the night before",
      "List all current medications and supplements",
    ],
    reportDetails: "Detailed reports available next day with comprehensive analysis. Includes pathologist interpretation and recommendations. Follow-up consultation available.",
    profiles: 12,
    includes: [
      "CBC",
      "Blood Group & Rh",
      "HIV Screening",
      "HBsAg (Hepatitis B)",
      "Anti HCV (Hepatitis C)",
      "HPLC",
      "TORCH IgM Panel",
      "TSH",
      "Lipid Profile",
      "LFT",
      "KFT",
      "Urine Routine",
    ],
    relatedTests: [
      { id: "smart-profile", name: "Smart Profile", price: 1499 },
      { id: "essential-package", name: "Essential Health Package", price: 999 },
      { id: "premium-anc", name: "Premium ANC Profile", price: 1999 },
    ],
  },
  "cbc": {
    id: "cbc",
    code: "TST001",
    name: "Complete Blood Count (CBC)",
    category: "hematology",
    price: 200,
    originalPrice: 350,
    fasting: false,
    reportTime: "Same Day",
    description: "Essential blood test measuring 29 key blood components.",
    fullDescription: "The Complete Blood Count (CBC) is one of the most common blood tests. It measures several components and features of your blood, including red blood cells, white blood cells, hemoglobin, hematocrit, and platelets. This test can help detect a variety of conditions including anemia, infection, and many other disorders.",
    preparation: [
      "No fasting required for this test",
      "Stay hydrated - drink water normally",
      "Inform the lab technician about any medications you're taking",
      "Avoid strenuous exercise right before the test",
    ],
    reportDetails: "Reports are typically available within 4-6 hours of sample collection. Same-day delivery via WhatsApp. Results include reference ranges for easy interpretation.",
    parameters: [
      "Red Blood Cell Count (RBC)",
      "White Blood Cell Count (WBC)",
      "Hemoglobin (Hgb)",
      "Hematocrit (Hct)",
      "Platelet Count",
      "MCV, MCH, MCHC",
      "RDW",
      "Differential Count",
    ],
    relatedTests: [
      { id: "smart-profile", name: "Smart Profile", price: 1499 },
      { id: "essential-package", name: "Essential Health Package", price: 999 },
      { id: "basic-anc", name: "Basic ANC Profile", price: 999 },
    ],
  },
};


// Default fallback for tests not in the detailed data
const getTestData = (id: string, apiTest?: Test) => {
  // Use API data if available
  if (apiTest) {
    return {
      id: apiTest.id,
      code: apiTest.code,
      name: apiTest.name,
      category: apiTest.category,
      price: apiTest.price,
      originalPrice: apiTest.originalPrice,
      fasting: apiTest.fasting,
      reportTime: apiTest.reportTime === "same-day" ? "Same Day" : 
                  apiTest.reportTime === "24-hours" ? "24 Hours" : "48 Hours",
      description: apiTest.description,
      fullDescription: apiTest.fullDescription || apiTest.description,
      preparation: apiTest.preparation || [
        "Follow any specific instructions provided by your doctor",
        "Arrive 10 minutes before your appointment",
      ],
      reportDetails: apiTest.reportDetails || "Reports will be sent via WhatsApp within the specified turnaround time.",
      parameters: apiTest.parameters,
      includes: apiTest.includes,
      relatedTests: apiTest.relatedTests || [
        { id: "cbc", name: "Complete Blood Count", price: 200 },
        { id: "smart-profile", name: "Smart Profile", price: 1499 },
      ],
    };
  }
  
  // Use static data if available
  if (testsData[id]) return testsData[id];
  
  // Fallback
  return {
    id,
    code: "TST001",
    name: "Diagnostic Test",
    category: "other",
    price: 499,
    originalPrice: 799,
    fasting: false,
    reportTime: "24 hours",
    description: "Standard diagnostic test.",
    fullDescription: "This diagnostic test helps assess your health status with accurate results.",
    preparation: [
      "Follow any specific instructions provided by your doctor",
      "Arrive 10 minutes before your appointment",
    ],
    reportDetails: "Reports will be sent via email within the specified turnaround time.",
    relatedTests: [
      { id: "cbc", name: "Complete Blood Count", price: 299 },
      { id: "wellness-basic", name: "Wellness Basic Package", price: 999 },
    ],
  };
};

const TestDetail = () => {
  const { testId } = useParams<{ testId: string }>();
  
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [testId]);
  
  const { data: apiTestData, isLoading } = useQuery({
    queryKey: ['test', testId],
    queryFn: () => getTestById(testId || ""),
    enabled: !!testId,
  });

  const test = getTestData(testId || "", apiTestData?.data);
  const discount = Math.round((1 - test.price / test.originalPrice) * 100);

  if (isLoading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Breadcrumb */}
      <section className="bg-secondary py-4">
        <div className="container mx-auto px-4">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary flex items-center gap-1">
              <Home className="w-4 h-4" />
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/tests" className="hover:text-primary">
              All Tests
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground">{test.name}</span>
          </nav>
        </div>
      </section>

      {/* Product Detail */}
      <section className="py-8 md:py-12 bg-background">
        <div className="container mx-auto px-4">
          <Button variant="ghost" size="sm" className="mb-6" asChild>
            <Link to="/tests">
              <ArrowLeft className="w-4 h-4" />
              Back to All Tests
            </Link>
          </Button>

          <div className="grid lg:grid-cols-2 gap-10">
            {/* Left - Category Image */}
            {(() => {
              const catConfig = getCategoryConfig(test.category);
              const CategoryIcon = catConfig.icon;
              return (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`rounded-2xl bg-gradient-to-br ${catConfig.gradient} aspect-square lg:aspect-auto lg:h-[500px] flex items-center justify-center relative overflow-hidden`}
                >
                  {/* Background pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-10 left-10">
                      <CategoryIcon className="w-32 h-32" />
                    </div>
                    <div className="absolute bottom-10 right-10">
                      <CategoryIcon className="w-24 h-24" />
                    </div>
                    <div className="absolute top-1/2 left-1/4">
                      <CategoryIcon className="w-16 h-16" />
                    </div>
                  </div>
                  <div className="text-center text-white relative z-10">
                    <CategoryIcon className="w-24 h-24 mx-auto mb-4 drop-shadow-lg" />
                    <p className="text-lg font-heading font-semibold drop-shadow-md">{test.name}</p>
                    <p className="text-sm opacity-80">Code: {test.code}</p>
                  </div>
                </motion.div>
              );
            })()}

            {/* Right - Details */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              {/* Category Badge */}
              {(() => {
                const catConfig = getCategoryConfig(test.category);
                const CategoryIcon = catConfig.icon;
                return (
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full ${catConfig.bgClass} ${catConfig.textClass} text-sm font-medium mb-3`}>
                    <CategoryIcon className="w-4 h-4" />
                    {catConfig.label}
                  </span>
                );
              })()}
              <span className="block text-xs text-muted-foreground font-mono mb-1">{test.code}</span>
              <h1 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
                {test.name}
              </h1>

              <p className="text-muted-foreground mb-6">{test.description}</p>

              {/* Badges */}
              <div className="flex flex-wrap gap-2 mb-6">
                {test.fasting && (
                  <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-sm font-medium">
                    Fasting Required
                  </span>
                )}
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {test.reportTime}
                </span>
              </div>

              {/* Price */}
              <div className="p-5 rounded-xl bg-secondary mb-6">
                <div className="flex items-baseline gap-3 mb-2">
                  <span className="text-3xl font-heading font-bold text-foreground">
                    ₹{test.price}
                  </span>
                  <span className="text-lg text-muted-foreground line-through">
                    ₹{test.originalPrice}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-accent text-accent-foreground text-sm font-semibold">
                    {discount}% OFF
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">Inclusive of all taxes</p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col gap-3 mb-8">
                <div className="grid grid-cols-2 gap-3">
                  <Button variant="hero" size="lg" className="w-full" asChild>
                    <Link to={`/home-collection?test=${encodeURIComponent(test.name)}`}>
                      <Home className="w-5 h-5" />
                      <span className="hidden sm:inline">Book Home Collection</span>
                      <span className="sm:hidden">Home Collection</span>
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white border-0"
                    onClick={() => {
                      const message = `Hello Alfa Serum Lab! 👋

I would like to book the following test:

🧪 *Test Name:* ${test.name}
💰 *Price:* ₹${test.price} (MRP: ₹${test.originalPrice})

Please confirm availability and guide me on:
• Sample collection process
• Fasting requirements
• Report delivery time

Thank you!`;
                      window.open(`https://wa.me/919625009095?text=${encodeURIComponent(message)}`, "_blank");
                    }}
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                    <span className="hidden sm:inline">Book via WhatsApp</span>
                    <span className="sm:hidden">WhatsApp</span>
                  </Button>
                </div>
              </div>

              {/* Includes (for packages) */}
              {test.includes && (
                <div className="mb-6">
                  <h3 className="font-heading font-semibold text-foreground mb-3">
                    This Package Includes:
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {test.includes.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="text-muted-foreground">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Parameters (for individual tests) */}
              {test.parameters && (
                <div className="mb-6">
                  <h3 className="font-heading font-semibold text-foreground mb-3">
                    Parameters Measured:
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {test.parameters.map((param, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="text-muted-foreground">{param}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>

          {/* Tabs Section */}
          <div className="mt-12">
            <Tabs defaultValue="description" className="w-full">
              <TabsList className="w-full justify-start border-b border-border rounded-none bg-transparent p-0 mb-6">
                <TabsTrigger
                  value="description"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Description
                </TabsTrigger>
                <TabsTrigger
                  value="preparation"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                >
                  Preparation
                </TabsTrigger>
                <TabsTrigger
                  value="report"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                >
                  Report Details
                </TabsTrigger>
              </TabsList>

              <TabsContent value="description" className="mt-0">
                <div className="p-6 rounded-xl bg-card border border-border/50">
                  <p className="text-muted-foreground leading-relaxed">{test.fullDescription}</p>
                </div>
              </TabsContent>

              <TabsContent value="preparation" className="mt-0">
                <div className="p-6 rounded-xl bg-card border border-border/50">
                  <ul className="space-y-3">
                    {test.preparation.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </TabsContent>

              <TabsContent value="report" className="mt-0">
                <div className="p-6 rounded-xl bg-card border border-border/50">
                  <p className="text-muted-foreground leading-relaxed">{test.reportDetails}</p>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Related Tests */}
          <div className="mt-16">
            <h2 className="font-heading text-xl font-bold text-foreground mb-6">
              Patients Also Viewed
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {test.relatedTests.map((related, index) => (
                <motion.div
                  key={related.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-5 rounded-xl bg-card border border-border/50 shadow-soft"
                >
                  <h3 className="font-heading font-semibold text-foreground mb-2">
                    {related.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-foreground">₹{related.price}</span>
                    <Button variant="outline" size="sm" asChild>
                      <Link to={`/tests/${related.id}`}>View Details</Link>
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default TestDetail;
