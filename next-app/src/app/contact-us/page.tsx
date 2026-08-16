import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import ContactSection from "@/components/sections/ContactSection";
import { Container } from "@/components/ui/Section";

export const metadata = {
  title: "Contact Us | Aashi Deep Cleaning Services",
  description: "Contact Aashi Deep Cleaning Services for professional cleaning quotes and inquiries.",
};

export default function ContactUsPage() {
  return (
    <>
      <section className="relative bg-slate-900 text-white pt-24 pb-20 md:pt-32 md:pb-28 overflow-hidden min-h-[40vh] flex flex-col justify-center">
        {/* Background Overlay */}
        <div className="absolute inset-0 -z-20 bg-slate-900" />
        
        {/* Decorative elements */}
        <div className="absolute inset-0 -z-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
        {/* Aurora Background */}
        <div className="absolute inset-0 -z-20 bg-slate-950 overflow-hidden">
           <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/30 rounded-full blur-3xl animate-slow-zoom" />
           <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-600/20 rounded-full blur-3xl animate-slow-zoom" style={{ animationDelay: '2s' }} />
        </div>
        
        <Container className="relative z-10">
          <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
            {/* Breadcrumb */}
            <div className="flex items-center justify-center gap-2 text-sm text-blue-200 mb-6 font-medium">
              <span className="relative flex h-2 w-2 mr-1">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="h-4 w-4" />
              <span className="text-white">Contact Us</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-white">
              Get in Touch
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 leading-relaxed max-w-2xl mx-auto">
              Have questions or need a custom quote? We're here to help you achieve a spotless environment.
            </p>
          </div>
        </Container>
      </section>

      {/* Reused Contact Section with Grid, Map, and Form */}
      <ContactSection />
    </>
  );
}
