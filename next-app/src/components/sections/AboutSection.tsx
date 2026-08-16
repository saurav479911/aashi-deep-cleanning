import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck, Leaf, Clock } from "lucide-react";
import { Section, Container } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export default function AboutSection() {
  return (
    <Section id="about" className="bg-slate-50 relative overflow-hidden">
      {/* Aurora Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-slow-zoom" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-slow-zoom" style={{ animationDelay: '2s' }} />
      
      <Container className="relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* About Image Collage */}
          <div className="relative w-full">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-4/5 max-w-md lg:max-w-lg xl:max-w-xl mx-auto lg:mx-0">
              <Image
                src="/images/about-us.webp"
                alt="Professional Cleaning Team"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-100 rounded-full -z-10 hidden lg:block" />
            <div className="absolute top-12 -left-6 w-24 h-24 bg-emerald-100 rounded-full -z-10 hidden lg:block" />
          </div>

          {/* About Content */}
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              About Aashi Deep Cleaning Services
            </h2>
            <p className="text-xl text-blue-600 font-medium mb-6">
              Your Trusted Partner for Professional Cleaning
            </p>
            <p className="text-slate-600 mb-4 leading-relaxed">
              As a fast-growing local startup, Aashi Deep Cleaning Services brings an agile, dedicated, and highly personalized approach to cleaning homes and workspaces across Noida and Greater Noida (NCR). Whether you need a post-renovation cleanup, a festive deep clean, or regular commercial upkeep, we handle the dirty work.
            </p>
            <p className="text-slate-600 mb-8 leading-relaxed">
              We understand the specific challenges of local homes—from stubborn cooking oil stains on kitchen cabinets to hard water scaling in bathrooms. We bring our own industrial machines and safe cleaning supplies, so you don't have to lift a finger. Experience the premium touch of a modern cleaning startup.
            </p>

            {/* Trust Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="flex items-start gap-3">
                <ShieldCheck className="h-6 w-6 text-blue-600 shrink-0" />
                <span className="font-medium text-slate-800">Verified & Trained Professionals</span>
              </div>
              <div className="flex items-start gap-3">
                <Leaf className="h-6 w-6 text-emerald-500 shrink-0" />
                <span className="font-medium text-slate-800">Eco-Friendly Cleaning Products</span>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-6 w-6 text-blue-600 shrink-0" />
                <span className="font-medium text-slate-800">On-Time Service Delivery</span>
              </div>
            </div>

            <Button asChild size="lg" className="gap-2 group">
              <Link href="/about-us">
                Read Our Story
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
          
        </div>
      </Container>
    </Section>
  );
}
