"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";
import { ScrollProgressBar } from "@/components/Motion";

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return <>{children}</>;

  return <>
    <ScrollProgressBar />
    <Preloader />
    <Header />
    <main>{children}</main>
    <Footer />
  </>;
}
