"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Menu, X, ChevronDown, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { cn } from "@/lib/utils";

const SERVICES = [
  { name: "Home Deep Cleaning", href: "/services/home-deep-cleaning" },
  { name: "Sofa Cleaning", href: "/services/sofa-cleaning" },
  { name: "Kitchen Cleaning", href: "/services/kitchen-cleaning" },
  { name: "Bathroom Cleaning", href: "/services/bathroom-cleaning" },
  { name: "Corporate Office Cleaning", href: "/services/corporate-office-cleaning" },
  { name: "Office Cleaning", href: "/services/office-cleaning" },
  { name: "Carpet Cleaning", href: "/services/carpet-cleaning" },
  { name: "Restaurant Cleaning", href: "/services/restaurant-cleaning" },
  { name: "Housekeeping Services", href: "/services/housekeeping-services" },
  { name: "Maid Services", href: "/services/maid-services" },
  { name: "Commercial Cleaning", href: "/services/commercial-cleaning" },
];

export default function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  // Handle Scroll
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
  }, [pathname]);

  const isActive = (path: string) => pathname === path;

  return (
    <>
      {/* Top Bar */}
      <div className="hidden lg:block bg-linear-to-r from-blue-600 to-emerald-500 text-white text-sm py-2">
        <Container className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4" />
            <a href="mailto:aashideepcleanningservices@gmail.com" className="hover:underline">
              aashideepcleanningservices@gmail.com
            </a>
          </div>
          <div className="flex-1 px-8 text-center overflow-hidden whitespace-nowrap text-ellipsis">
            🚀 Premium Deep Cleaning Startup serving Noida & Greater Noida (NCR)
          </div>
          <div className="flex items-center gap-2 font-semibold">
            <Phone className="h-4 w-4" />
            <a href="tel:+919942208901" className="hover:underline">+91 9942208901</a>
          </div>
        </Container>
      </div>

      {/* Main Navbar */}
      <header
        className={cn(
          "sticky z-50 transition-all duration-500",
          isScrolled
            ? "top-4 mx-auto w-[95%] max-w-6xl rounded-full bg-white/85 backdrop-blur-lg shadow-2xl border border-white/50 py-2 px-4 md:px-8"
            : "top-0 w-full bg-white py-4 border-b border-slate-100"
        )}
      >
        <Container className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="shrink-0">
            <Image
              src="/images/logo.webp"
              alt="Aashi Deep Cleaning"
              width={180}
              height={70}
              className="h-12 w-auto object-contain transition-transform hover:scale-105 mix-blend-multiply"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            <Link href="/" className={cn("px-4 py-2 text-sm font-semibold hover:text-blue-600 hover:bg-slate-50 rounded-full transition-colors", isActive("/") ? "text-blue-600" : "text-slate-700")}>
              Home
            </Link>
            <Link href="/about-us" className={cn("px-4 py-2 text-sm font-semibold hover:text-blue-600 hover:bg-slate-50 rounded-full transition-colors", isActive("/about-us") ? "text-blue-600" : "text-slate-700")}>
              About
            </Link>
            <Link href="/services" className={cn("px-4 py-2 text-sm font-semibold hover:text-blue-600 hover:bg-slate-50 rounded-full transition-colors", isActive("/services") ? "text-blue-600" : "text-slate-700")}>
              Services
            </Link>
            <Link
              href="/gallery"
              className={cn("px-4 py-2 text-sm font-semibold hover:text-blue-600 hover:bg-slate-50 rounded-full transition-colors", isActive("/gallery") ? "text-blue-600" : "text-slate-700")}
            >
              Gallery
            </Link>
            <Link
              href="/reviews"
              className={cn("text-base font-medium transition-colors hover:text-blue-600", isActive("/reviews") ? "text-blue-600 font-semibold" : "text-slate-700")}
            >
              Reviews
            </Link>
            {/* 
            <Link
              href="/blogs"
              className={cn("text-base font-medium transition-colors hover:text-blue-600", isActive("/blogs") ? "text-blue-600 font-semibold" : "text-slate-700")}
            >
              Blogs
            </Link>
            */}
            <Link
              href="/contact-us"
              className={cn("text-base font-medium transition-colors hover:text-blue-600", isActive("/contact-us") ? "text-blue-600 font-semibold" : "text-slate-700")}
            >
              Contact
            </Link>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
              <Button asChild size="lg" className="w-full">
                <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer">Book a Cleaning</a>
              </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 text-slate-600 hover:text-blue-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </Container>
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-white pt-24 px-6 overflow-y-auto">
          <nav className="flex flex-col gap-4">
              <div className="flex flex-col py-4 border-t border-slate-100 space-y-2">
                <Link 
                  href="/" 
                  className="px-4 py-3 text-lg font-semibold text-slate-900 hover:text-blue-600 hover:bg-slate-50 rounded-xl transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Home
                </Link>
                <Link 
                  href="/about-us" 
                  className="px-4 py-3 text-lg font-semibold text-slate-900 hover:text-blue-600 hover:bg-slate-50 rounded-xl transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  About Us
                </Link>
                <Link 
                  href="/services" 
                  className="px-4 py-3 text-lg font-semibold text-slate-900 hover:text-blue-600 hover:bg-slate-50 rounded-xl transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Services
                </Link>
                <Link 
                  href="/gallery" 
                  className="px-4 py-3 text-lg font-semibold text-slate-900 hover:text-blue-600 hover:bg-slate-50 rounded-xl transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Gallery
                </Link>
                <Link 
                  href="/reviews" 
                  className="px-4 py-3 text-lg font-semibold text-slate-900 hover:text-blue-600 hover:bg-slate-50 rounded-xl transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Reviews
                </Link>
            <Link href="/contact-us" className="px-4 py-3 text-lg font-semibold text-slate-900 hover:text-blue-600 hover:bg-slate-50 rounded-xl transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Contact Us</Link>
              </div>
            <div className="mt-6 flex flex-col gap-3">
              <Button asChild size="lg" className="w-full">
                <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer">Book a Cleaning</a>
              </Button>
              <Button asChild variant="whatsapp" size="lg" className="w-full">
                <a href="https://wa.me/919942208901">WhatsApp Us</a>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
