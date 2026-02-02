import { Header } from "./Header";
import { Footer } from "./Footer";
import WhatsAppButton from "../WhatsAppButton";
import { useScrollToTop } from "@/hooks/useScrollToTop";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  useScrollToTop();
  
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Header />
      <main className="flex-1 pt-[120px] md:pt-[132px] lg:pt-20 overflow-x-hidden">
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
