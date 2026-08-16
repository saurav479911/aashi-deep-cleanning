import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Star, Quote } from "lucide-react";
import { Section, Container, SectionHeading } from "@/components/ui/Section";
import { Card, CardContent } from "@/components/ui/Card";

export const metadata = {
  title: "Customer Reviews | Aashi Deep Cleaning Services",
  description: "Read what our customers have to say about our professional deep cleaning services.",
};

const REVIEWS = [
  {
    name: "Rahul Sharma",
    location: "Greater Noida",
    text: "Excellent home deep cleaning service. The team was professional, punctual and cleaned every corner perfectly.",
  },
  {
    name: "Priya Verma",
    location: "Noida",
    text: "Sofa cleaning results were amazing. All stains were removed and the sofa looks brand new.",
  },
  {
    name: "Amit Singh",
    location: "Delhi NCR",
    text: "We hired them for office cleaning. Outstanding service and very reasonable pricing.",
  },
  {
    name: "Neha Gupta",
    location: "Gurgaon",
    text: "Kitchen deep cleaning was done professionally. Highly recommended.",
  },
  {
    name: "Rakesh Kumar",
    location: "Greater Noida West",
    text: "Very satisfied with their carpet cleaning service. Great customer support.",
  },
  {
    name: "Pooja Sharma",
    location: "Noida Extension",
    text: "Best cleaning company in the area. Professional staff and quality service.",
  },
];

export default function ReviewsPage() {
  return (
    <>
      <section className="relative bg-slate-900 text-white pt-24 pb-20 md:pt-32 md:pb-28 overflow-hidden min-h-[40vh] flex flex-col justify-center">
        {/* Background Image */}
        <div className="absolute inset-0 -z-20">
          <Image
            src="/images/hero3.webp"
            alt="Reviews Banner"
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
              <span className="text-white">Reviews</span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Real Reviews from Real Customers
            </h2>
            <p className="text-lg text-blue-100 max-w-2xl mx-auto">
              Trusted by homeowners, offices and businesses across Noida and Greater Noida (NCR).
            </p>
          </div>
        </Container>
      </section>

      <Section className="bg-slate-50">
        <Container>
          <SectionHeading
            title="What Our Customers Say"
            subtitle="Read the authentic experiences of our happy clients."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {REVIEWS.map((review, index) => (
              <Card key={index} className="h-full border-slate-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                <CardContent className="p-8">
                  {/* Decorative Quote Icon */}
                  <Quote className="absolute top-6 right-6 h-12 w-12 text-slate-100 -z-10 group-hover:text-blue-50 transition-colors" />
                  
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  
                  <p className="text-slate-700 italic mb-6 leading-relaxed">
                    "{review.text}"
                  </p>
                  
                  <div className="mt-auto">
                    <h4 className="font-bold text-slate-900">{review.name}</h4>
                    <p className="text-sm text-slate-500">{review.location}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
