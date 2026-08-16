import { Metadata } from "next";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import servicesData from "@/data/services.json";

export const metadata: Metadata = {
  title: "Professional Cleaning Services",
  description: "Explore our comprehensive range of residential and commercial deep cleaning services in Noida and Greater Noida.",
};

const RESIDENTIAL_SLUGS = [
  "home-deep-cleaning",
  "kitchen-cleaning",
  "bathroom-cleaning",
  "sofa-cleaning",
  "carpet-cleaning",
  "maid-services"
];

const COMMERCIAL_SLUGS = [
  "commercial-cleaning",
  "corporate-office-cleaning",
  "restaurant-cleaning",
  "housekeeping-services"
];

export default function ServicesPage() {
  const residentialServices = servicesData.filter(s => RESIDENTIAL_SLUGS.includes(s.slug));
  const commercialServices = servicesData.filter(s => COMMERCIAL_SLUGS.includes(s.slug));

  const ServiceCard = ({ service }: { service: any }) => (
    <div id={service.slug} className="scroll-mt-32 group bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-blue-500/10 overflow-hidden transition-all duration-500 flex flex-col h-full">
      <div className="w-full relative h-64 sm:h-72 overflow-hidden shrink-0">
        <Image
          src={service.aboutImage}
          alt={service.pageTitle}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 40vw"
        />
        <div className="absolute inset-0 bg-linear-to-t from-slate-900/60 to-transparent" />
      </div>
      <div className="w-full p-8 flex flex-col grow">
        <h3 className="text-2xl font-bold text-slate-900 mb-3">{service.pageTitle}</h3>
        <p className="text-slate-600 mb-6 leading-relaxed line-clamp-3">
          {service.pageLead}
        </p>
        <div className="grid sm:grid-cols-1 gap-3 mb-8">
          {service.includedItems.slice(0, 4).map((item: string, idx: number) => (
            <div key={idx} className="flex items-start gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
              <span className="text-sm text-slate-700">{item}</span>
            </div>
          ))}
        </div>
        <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
          <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors group/link">
            Book This Service
            <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <main>
      {/* Banner */}
      <div className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/banner.webp"
            alt="Aashi Deep Cleaning Services"
            fill
            className="object-cover opacity-20 animate-slow-zoom"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-b from-slate-900/80 via-slate-900/60 to-slate-900" />
        </div>
        
        <Container className="relative z-10 text-center">
          <div className="max-w-3xl mx-auto animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-sm font-medium mb-6">
              <span className="h-2 w-2 rounded-full bg-blue-400 animate-pulse"></span>
              Our Expertise
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-white">
              Professional Cleaning Solutions
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 leading-relaxed max-w-2xl mx-auto">
              Comprehensive residential and commercial cleaning services tailored for Noida & Greater Noida (NCR).
            </p>
          </div>
        </Container>
      </div>

      <Section className="bg-slate-50/50">
        <Container>
          {/* Residential Category */}
          <div className="mb-20">
            <div className="flex items-center gap-4 mb-10">
              <h2 className="text-3xl font-bold text-slate-900">Residential Services</h2>
              <div className="h-px bg-slate-200 flex-1"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {residentialServices.map(service => (
                <ServiceCard key={service.slug} service={service} />
              ))}
            </div>
          </div>

          {/* Commercial Category */}
          <div>
            <div className="flex items-center gap-4 mb-10">
              <h2 className="text-3xl font-bold text-slate-900">Commercial Services</h2>
              <div className="h-px bg-slate-200 flex-1"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {commercialServices.map(service => (
                <ServiceCard key={service.slug} service={service} />
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
