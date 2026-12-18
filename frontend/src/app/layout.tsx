import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";
import { ScrollProgressBar } from "@/components/Motion";

export const metadata: Metadata = {
  title: { default: "Ojas Tech Studio | Design. Develop. Grow.", template: "%s | Ojas Tech Studio" },
  description:
    "We design, develop and deliver thoughtful digital experiences that help ambitious businesses move forward.",
  openGraph: { title: "Ojas Tech Studio", description: "Design. Develop. Grow.", type: "website" },
  icons: { icon: "/favicon.ico", shortcut: "/favicon.ico", apple: "/apple-touch-icon.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ScrollProgressBar />
        <Preloader />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

