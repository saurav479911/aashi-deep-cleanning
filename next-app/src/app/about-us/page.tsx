import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Star } from "lucide-react";
import AboutSection from "@/components/sections/AboutSection";
import CounterSection from "@/components/sections/CounterSection";
import { Section, Container } from "@/components/ui/Section";

export const metadata = {
  title: "About Us | Aashi Deep Cleaning Services",
  description: "Learn more about Aashi Deep Cleaning Services and our professional cleaning solutions for homes, offices, and commercial spaces.",
};

export default function AboutUsPage() {
  return (
    <>
      <section className="relative bg-slate-900 text-white pt-24 pb-20 md:pt-32 md:pb-28 overflow-hidden min-h-[40vh] flex flex-col justify-center">
        {/* Background Image */}
        <div className="absolute inset-0 -z-20">
          <Image
            src="/images/about-banner.webp"
            alt="About Us Banner"
            fill
            className="object-cover animate-slow-zoom"
            priority
          />
        </div>
        
        {/* Dark Overlay */}
        <div className="absolute inset-0 -z-10 bg-slate-950/60" />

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
              <span className="text-white">About Us</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-white">
              About Us
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 leading-relaxed max-w-2xl mx-auto">
              Your Trusted Partner for Professional Cleaning Services across Delhi NCR.
            </p>
          </div>
        </Container>
      </section>

      {/* Main About Component from Homepage */}
      <AboutSection />
      
      {/* Counters for Social Proof */}
      <CounterSection />

      {/* Additional About Details */}
      <Section className="bg-white">
        <Container>
          <div className="max-w-4xl mx-auto prose prose-lg prose-slate">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">Our Mission & Vision</h2>
            
            {/* Our Mission */}
            <div className="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-100 mt-16 md:mt-24 shadow-sm">
              <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
                <div className="w-full md:w-1/3 flex justify-center">
                  <div className="w-32 h-32 md:w-48 md:h-48 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                    <Star className="h-16 w-16 md:h-24 md:w-24 text-blue-600" />
                  </div>
                </div>
                <div className="w-full md:w-2/3 text-center md:text-left">
                  <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">Our Mission as a Startup</h3>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    To disrupt the traditional cleaning industry in Noida & Greater Noida (NCR) by providing a hyper-local, transparent, and ultra-reliable deep cleaning experience. We want to be recognized for our agility, attention to detail, and customer-first approach.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
