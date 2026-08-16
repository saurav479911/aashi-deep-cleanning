import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Section, Container, SectionHeading } from "@/components/ui/Section";
import { Card, CardContent } from "@/components/ui/Card";

const TOP_SERVICES = [
  {
    title: "Home Deep Cleaning",
    desc: "Complete cleaning of bedrooms, living rooms, kitchen and bathrooms for a fresh and healthy home.",
    href: "/services#home-deep-cleaning",
    image: "/images/banner.webp",
  },
  {
    title: "Sofa Cleaning",
    desc: "Remove dust, stains and bacteria with professional sofa shampooing services.",
    href: "/services#sofa-cleaning",
    image: "/images/sofa-cleaning.webp",
  },
  {
    title: "Carpet Cleaning",
    desc: "Deep carpet cleaning to remove dust, allergens, stains and bad odours.",
    href: "/services#carpet-cleaning",
    image: "/images/carpet-cleanning.webp",
  },
  {
    title: "Commercial Cleaning",
    desc: "Cleaning solutions for shops, showrooms, apartments and commercial properties.",
    href: "/services#commercial-cleaning",
    image: "/images/commercial-cleaning.webp",
  },
];

export default function ServicesSection() {
  return (
    <Section id="services" className="bg-white">
      <Container>
        <SectionHeading
          title="Cleaning Services for Every Need"
          subtitle="From everyday home cleaning to specialized commercial services, we deliver spotless results."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TOP_SERVICES.map((service, index) => (
            <Link href={service.href} key={index} className="group block">
              <Card className="h-full overflow-hidden border-transparent bg-white shadow-sm hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 group-hover:-translate-y-2">
                <div className="relative aspect-4/3 w-full overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-2 flex justify-between items-center">
                    {service.title}
                    <ArrowRight className="h-5 w-5 text-blue-600 opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {service.desc}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
