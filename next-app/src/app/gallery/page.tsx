import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Section, Container } from "@/components/ui/Section";

export const metadata = {
  title: "Our Gallery | Aashi Deep Cleaning Services",
  description: "View our gallery of professional cleaning projects and before/after transformations.",
};

const GALLERY_IMAGES = [
  { src: "/images/home-cleaning.webp", alt: "Home Deep Cleaning" },
  { src: "/images/office-deep-cleaning.webp", alt: "Office Cleaning" },
  { src: "/images/kitchen-cleaning.webp", alt: "Kitchen Deep Cleaning" },
  { src: "/images/sofa-cleaning.webp", alt: "Sofa Shampooing" },
  { src: "/images/carpet-cleaning.webp", alt: "Carpet Cleaning" },
  { src: "/images/commercial-cleaning.webp", alt: "Commercial Cleaning" },
];

export default function GalleryPage() {
  return (
    <>
      <section className="relative bg-slate-900 text-white pt-24 pb-20 md:pt-32 md:pb-28 overflow-hidden min-h-[40vh] flex flex-col justify-center">
        {/* Background Image */}
        <div className="absolute inset-0 -z-20">
          <Image
            src="/images/hero1.webp"
            alt="Gallery Banner"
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
              <span className="text-white">Gallery</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-white">
              Our Gallery
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 leading-relaxed max-w-2xl mx-auto">
              See the pristine results of our professional deep cleaning services.
            </p>
          </div>
        </Container>
      </section>

      <Section className="bg-slate-50">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {GALLERY_IMAGES.map((img, idx) => (
              <div 
                key={idx} 
                className="group relative aspect-4/3 overflow-hidden rounded-2xl bg-slate-200 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-900/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <h3 className="text-white font-bold text-lg translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    {img.alt}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
