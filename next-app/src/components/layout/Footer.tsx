import Link from "next/link";
import { Sparkles, Phone, Mail, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export default function Footer() {
  return (
    <>
      <footer className="bg-slate-900 text-slate-300 py-16">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <h3 className="flex items-center gap-2 text-xl font-bold text-white mb-6">
                <Sparkles className="h-6 w-6 text-blue-500" />
                Aashi Deep Cleaning
              </h3>
              <p className="text-sm leading-relaxed mb-6">
                Your trusted local startup delivering premium deep
                cleaning services across Noida and Greater Noida (NCR).
              </p>
              <div className="flex gap-4">
                {/* Only real links are kept */}
                <a
                  href="https://www.instagram.com/aashideepcleanning?igsh=Mmp1MGZlZWM3bmVh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-800 p-2.5 rounded-full text-slate-400 hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                  aria-label="Instagram"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-bold text-white mb-6">Quick Links</h3>
              <ul className="flex flex-col gap-3">
                <li>
                  <Link href="/" className="hover:text-blue-400 transition-colors">Home</Link>
                </li>
                <li>
                  <Link href="/about-us" className="hover:text-blue-400 transition-colors">About Us</Link>
                </li>
                <li>
                  <Link href="/gallery" className="hover:text-blue-400 transition-colors">Gallery</Link>
                </li>
                <li>
                  <Link href="/reviews" className="hover:text-blue-400 transition-colors">Reviews</Link>
                </li>
                {/* <li>
                  <Link href="/blogs" className="hover:text-blue-400 transition-colors">Blogs</Link>
                </li> */}
              </ul>
            </div>

            {/* Services Links */}
            <div>
              <h3 className="text-lg font-bold text-white mb-6">Top Services</h3>
              <ul className="flex flex-col gap-3">
                <ul className="space-y-3">
                  <li><Link href="/services#home-deep-cleaning" className="text-slate-400 hover:text-white transition-colors">Home Deep Cleaning</Link></li>
                  <li><Link href="/services#kitchen-cleaning" className="text-slate-400 hover:text-white transition-colors">Kitchen Cleaning</Link></li>
                  <li><Link href="/services#bathroom-cleaning" className="text-slate-400 hover:text-white transition-colors">Bathroom Cleaning</Link></li>
                  <li><Link href="/services#sofa-cleaning" className="text-slate-400 hover:text-white transition-colors">Sofa Cleaning</Link></li>
                  <li><Link href="/services#commercial-cleaning" className="text-slate-400 hover:text-white transition-colors">Commercial Cleaning</Link></li>
                </ul>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-bold text-white mb-6">Contact Us</h3>
              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-blue-500 mt-0.5" />
                  <div>
                    <span className="block text-xs text-slate-400 uppercase tracking-wider font-semibold mb-1">Call Us</span>
                    <a href="tel:+919942208901" className="text-sm hover:text-white transition-colors">
                      +91 9942208901
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-blue-500 mt-0.5" />
                  <div>
                    <span className="block text-xs text-slate-400 uppercase tracking-wider font-semibold mb-1">Email Us</span>
                    <a
                      href="mailto:aashideepcleanningservices@gmail.com"
                      className="text-sm hover:text-white transition-colors"
                    >
                      aashideepcleanningservices@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-blue-500 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-white mb-1">Our Base</h4>
                    <p className="text-slate-400">
                      Noida & Greater Noida (NCR)<br />
                      Available for all residential and commercial cleaning needs.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
          
          <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-500 flex flex-col md:flex-row justify-between items-center gap-4">
            <p>© {new Date().getFullYear()} Aashi Deep Cleaning Services. All Rights Reserved.</p>
            <div className="flex gap-4">
              <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            </div>
          </div>
        </Container>
      </footer>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
        <a
          href="https://wa.me/919942208901"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 bg-whatsapp text-white p-4 rounded-full shadow-xl hover:-translate-y-1 transition-transform z-50 flex items-center justify-center group"
          aria-label="Chat on WhatsApp"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
            <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
          </svg>
        </a>
      </div>
    </>
  );
}
