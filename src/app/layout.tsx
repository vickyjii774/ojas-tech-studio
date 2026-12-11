import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";
export const metadata: Metadata = { title: { default: "Ojas Tech Studio | Design. Develop. Grow.", template: "%s | Ojas Tech Studio" }, description: site.description, metadataBase: new URL("https://ojastechstudio.com"), openGraph: { title: "Ojas Tech Studio", description: site.description, type: "website" } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><Header/><main>{children}</main><Footer/></body></html>; }
