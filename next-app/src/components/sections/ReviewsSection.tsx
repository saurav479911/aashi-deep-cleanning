import Link from "next/link";
import { Star, Quote } from "lucide-react";
import { Section, Container, SectionHeading } from "@/components/ui/Section";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

const REVIEWS = [
  {
    name: "Rahul Sharma",
    location: "Greater Noida",
    review: "Excellent home deep cleaning service. The team was punctual, polite, and very professional. The house looks totally brand new.",
  },
  {
    name: "Priya Verma",
    location: "Noida",
    review: "Sofa cleaning results were amazing. They removed years of stains in just an hour. Highly recommended for upholstery.",
  },
  {
    name: "Amit Singh",
    location: "Delhi NCR",
    review: "Best office cleaning service. They handle our corporate space weekly. Very reliable team and hygienic cleaning supplies.",
  },
];

export default function ReviewsSection() {
  return (
    <Section className="bg-white">
      <Container>
        <SectionHeading
          title="What Our Clients Say"
          subtitle="Trusted by hundreds of happy customers across Noida and Greater Noida (NCR)."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((item, index) => (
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
                  "{item.review}"
                </p>
                
                <div className="mt-auto">
                  <h4 className="font-bold text-slate-900">{item.name}</h4>
                  <p className="text-sm text-slate-500">{item.location}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild size="lg" variant="outline">
            <Link href="/reviews">Read All Reviews</Link>
          </Button>
        </div>
      </Container>
    </Section>
  );
}
