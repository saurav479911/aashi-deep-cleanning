import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar } from "lucide-react";
import { Section, Container, SectionHeading } from "@/components/ui/Section";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

const BLOGS = [
  {
    title: "10 Home Deep Cleaning Tips for a Healthy Living Space",
    excerpt: "Discover practical home cleaning tips to keep your house fresh, hygienic and dust-free throughout the year.",
    image: "/images/blog2-home-cleaning-service.webp",
    date: "Aug 12, 2026",
    category: "Home Cleaning",
  },
  {
    title: "Why Professional Sofa Cleaning is Important",
    excerpt: "Learn how regular sofa cleaning improves indoor air quality and extends your expensive furniture's life.",
    image: "/images/sofa-deep-clean.webp",
    date: "Aug 05, 2026",
    category: "Upholstery",
  },
  {
    title: "Kitchen Deep Cleaning Checklist for Every Home",
    excerpt: "A complete guide to maintaining a clean, germ-free and hygienic kitchen environment.",
    image: "/images/kitchen-deep-cleaning.webp",
    date: "Jul 28, 2026",
    category: "Guides",
  },
];

export default function BlogSection() {
  return (
    <Section id="blogs" className="bg-slate-50">
      <Container>
        <SectionHeading
          title="Latest Cleaning Tips & Insights"
          subtitle="Expert cleaning tips, home maintenance guides, and professional cleaning insights from our experts."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOGS.map((blog, index) => (
            <Card key={index} className="overflow-hidden border-transparent shadow-sm hover:shadow-lg transition-shadow group flex flex-col h-full">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-blue-600 uppercase tracking-wider">
                  {blog.category}
                </div>
              </div>
              
              <CardContent className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-slate-500 text-sm mb-3">
                  <Calendar className="h-4 w-4" />
                  {blog.date}
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {blog.title}
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-1">
                  {blog.excerpt}
                </p>
                
                {/* Note: Linking to the main /blogs page since individual articles are not yet written */}
                <Link
                  href="/blogs"
                  className="inline-flex items-center gap-2 text-blue-600 font-semibold text-sm group/btn mt-auto"
                >
                  Read Article
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild size="lg" variant="outline">
            <Link href="/blogs">View All Articles</Link>
          </Button>
        </div>
      </Container>
    </Section>
  );
}
