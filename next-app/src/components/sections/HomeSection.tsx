"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";

const SLIDES = [
  {
    id: 1,
    image: "/images/hero1.webp",
    title: "Professional Deep Cleaning for Homes & Businesses",
    subtitle:
      "Stop worrying about the deep cleaning chores. We send verified teams to scrub away hard water stains, kitchen grease, and hidden dust you don't have time for.",
  },
  {
    id: 2,
    image: "/images/hero2.webp",
    title: "Expert Commercial & Office Cleaning Solutions",
    subtitle:
      "Maintain a pristine work environment that impresses clients and boosts employee productivity. Tailored schedules designed for your business needs.",
  },
  {
    id: 3,
    image: "/images/hero3.webp",
    title: "Premium Sofa & Carpet Shampooing Services",
    subtitle:
      "Revive your upholstery and carpets. Our deep extraction methods remove embedded dirt, allergens, and stubborn stains instantly.",
  },
];

export default function HomeSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-play timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <section className="relative w-full min-h-[85vh] flex items-center justify-center overflow-hidden bg-slate-900 pt-20">
      {/* Slides Backgrounds */}
      {SLIDES.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? "opacity-100 z-0" : "opacity-0 -z-10"
          }`}
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            className="object-cover"
            priority={index === 0}
            sizes="100vw"
          />
          {/* Gradient Overlay for Text Readability */}
          <div className="absolute inset-0 bg-slate-950/60" />
        </div>
      ))}

      {/* Content */}
      <Container className="relative z-10 w-full flex flex-col items-center justify-center text-center">
        <div className="max-w-4xl mx-auto px-4 md:px-0">
          
          {/* Dynamic Text Content with subtle fade animation on change */}
          <div
            key={currentSlide}
            className="animate-fade-in-up"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-semibold mb-8">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
              </span>
              Noida's Fastest Growing Cleaning Startup
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white leading-tight mb-6 tracking-tight">
              {SLIDES[currentSlide].title}
            </h1>

            <p className="text-lg md:text-xl lg:text-2xl text-slate-200 mb-10 leading-relaxed max-w-3xl mx-auto">
              {SLIDES[currentSlide].subtitle}
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
            <Button asChild size="lg" className="w-full sm:w-auto h-14 px-8 text-lg">
              <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer">Book a Cleaning</a>
            </Button>
            <Link href="https://wa.me/919999999999" target="_blank" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-whatsapp hover:bg-whatsapp-hover text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <MessageCircle className="h-5 w-5" />
                Chat on WhatsApp
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-4 sm:gap-8 text-sm md:text-base font-medium text-white/90">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              Reliable Team
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              Professional Service
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              100% Satisfaction
            </div>
          </div>
        </div>
      </Container>

      {/* Navigation Arrows (Hidden on mobile) */}
      <button
        onClick={prevSlide}
        className="hidden md:flex absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full items-center justify-center text-white transition-colors border border-white/10"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={nextSlide}
        className="hidden md:flex absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full items-center justify-center text-white transition-colors border border-white/10"
        aria-label="Next slide"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Navigation Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "bg-blue-500 w-8"
                : "bg-white/50 hover:bg-white/80"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
