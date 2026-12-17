import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Container from "@/components/Container";
import { api } from "@/lib/api";
import CareerListings from "./CareerListings";
import { careerRoles } from "./roles";

export const metadata = { title: "Careers | Ojas Tech Studio", description: "Explore career opportunities and internships at Ojas Tech Studio." };

export default async function CareersPage() {
  let settings: Record<string,string> = {};
  try { settings = await api<Record<string,string>>("/public/settings"); } catch {}
  const careersEmail = settings.careersEmail || settings.contactEmail || settings.inquiryEmail || "hello@ojastechstudio.com";

  return <main className="career-board-page">
    <section className="career-board-section"><Container>
      <Link href="/about" className="career-back-link"><ArrowLeft size={15}/> Back to About</Link>
      <CareerListings roles={careerRoles} email={careersEmail}/>
    </Container></section>
  </main>;
}
