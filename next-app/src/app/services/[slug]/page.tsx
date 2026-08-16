import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import fs from "fs";
import path from "path";
import React from "react";
import { CheckCircle2, ChevronRight, ShieldCheck, Sparkles } from "lucide-react";
import { Section, Container, SectionHeading } from "@/components/ui/Section";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export async function generateStaticParams() {
  const dataPath = path.join(process.cwd(), "src", "data", "services.json");
  const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  return data.map((service: any) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const dataPath = path.join(process.cwd(), "src", "data", "services.json");
  const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  const service = data.find((s: any) => s.slug === params.slug);
  
  return {
    title: service ? `${service.pageTitle} | Aashi Deep Cleaning` : "Service Not Found",
    description: service ? service.pageLead : "",
  };
}

export default async function ServicePage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const { slug } = params;
  const dataPath = path.join(process.cwd(), "src", "data", "services.json");
  const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  
  const service = data.find((s: any) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      {/* Dynamic Hero Section */}
      <section className="relative bg-slate-900 text-white pt-24 pb-20 md:pt-32 md:pb-28 overflow-hidden min-h-[40vh] flex flex-col justify-center">
        {/* Background Overlay if image exists, otherwise generic gradient */}
        <div className="absolute inset-0 -z-10 bg-linear-to-br from-slate-900 via-blue-950 to-slate-900" />
        
        {/* Decorative Grid */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 -z-10 mix-blend-overlay"></div>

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
              <Link href="/#services" className="hover:text-white transition-colors">Services</Link>
              <ChevronRight className="h-4 w-4" />
              <span className="text-white">{service.pageTitle}</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              {service.pageTitle}
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-10 leading-relaxed max-w-2xl mx-auto">
              {service.pageLead}
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button asChild size="lg" className="w-full sm:w-auto text-lg">
                <Link href="/book-now">Book Now</Link>
              </Button>
              <Button asChild size="lg" variant="whatsapp" className="w-full sm:w-auto text-lg">
                <a href="https://wa.me/919942208901">WhatsApp Us</a>
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* About Service Section */}
      {service.aboutParagraphs.length > 0 && (
        <Section className="bg-white">
          <Container>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {service.aboutImage && (
                <div className="relative aspect-4/3 rounded-3xl overflow-hidden shadow-xl lg:order-2">
                  <Image
                    src={service.aboutImage}
                    alt={service.aboutTitle}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              )}
              <div className={service.aboutImage ? "lg:order-1" : "lg:col-span-2 max-w-3xl mx-auto text-center"}>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                  {service.aboutTitle}
                </h2>
                <div className="space-y-4 text-slate-600 text-lg leading-relaxed">
                  {service.aboutParagraphs.map((p: string, i: number) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </Section>
      )}

      {/* What's Included Section */}
      {service.includedItems.length > 0 && (
        <Section className="bg-slate-50 border-y border-slate-200">
          <Container>
            <SectionHeading
              title={service.includedTitle || "What's Included?"}
            />
            <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-sm border border-slate-100 p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                <ul className="space-y-4">
                  {service.includedItems
                    .slice(0, Math.ceil(service.includedItems.length / 2))
                    .map((item: string, i: number) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="h-6 w-6 text-emerald-500 shrink-0" />
                        <span className="text-slate-700 font-medium">{item}</span>
                      </li>
                    ))}
                </ul>
                <ul className="space-y-4">
                  {service.includedItems
                    .slice(Math.ceil(service.includedItems.length / 2))
                    .map((item: string, i: number) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="h-6 w-6 text-emerald-500 shrink-0" />
                        <span className="text-slate-700 font-medium">{item}</span>
                      </li>
                    ))}
                </ul>
              </div>
            </div>
          </Container>
        </Section>
      )}

      {/* Dynamic Feature Sections */}
      {service.featureSections && service.featureSections.map((section: any, idx: number) => (
        <Section key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50"}>
          <Container>
            <SectionHeading title={section.title} />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {section.items.map((item: any, i: number) => (
                <Card key={i} className="border-transparent shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="mx-auto w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-4">
                      <Sparkles className="h-6 w-6" />
                    </div>
                    <h4 className="font-bold text-slate-900 mb-2">{item.title}</h4>
                    {item.desc && <p className="text-sm text-slate-600">{item.desc}</p>}
                  </CardContent>
                </Card>
              ))}
            </div>
          </Container>
        </Section>
      ))}

      {/* Benefits Section */}
      {service.benefitsItems.length > 0 && (
        <Section className="bg-white">
          <Container>
            <SectionHeading
              title={service.benefitsTitle || "Why Choose Us"}
            />
            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-4">
                {service.benefitsItems.map((item: string, i: number) => (
                  <div key={i} className="flex items-center gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <ShieldCheck className="h-8 w-8 text-blue-600 shrink-0" />
                    <span className="text-slate-800 font-semibold">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </Section>
      )}

      {/* Final CTA */}
      <Section className="bg-blue-600 text-white border-t border-blue-700 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>
        <Container className="relative z-10 text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Experience the Best {service.pageTitle}?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-xl mx-auto">
            Book professional cleaning services in Noida and Greater Noida (NCR) today. Our startup guarantees a premium experience from start to finish.
          </p>
          <Button asChild size="lg" variant="outline" className="text-blue-600 border-white bg-white hover:bg-slate-100 hover:text-blue-700 border-2">
            <Link href="/book-now">Get a Free Quote</Link>
          </Button>
        </Container>
      </Section>
    </>
  );
}
