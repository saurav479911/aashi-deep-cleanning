"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Phone, Mail } from "lucide-react";
import { Section, Container, SectionHeading } from "@/components/ui/Section";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function ContactSection() {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [leadInfo, setLeadInfo] = useState<{ id?: string, url?: string }>({});

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "loading" || status === "success") return;
    
    setStatus("loading");
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    
    // Inject tracking data
    data.source = "website";
    data.page = window.location.pathname;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("Failed to send message");
      
      const resData = await response.json();
      setLeadInfo({ id: resData.leadId, url: resData.whatsappUrl });
      setStatus("success");
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <>
      <Section className="bg-slate-50 border-b border-slate-200">
        <Container>
          <SectionHeading
            title="Contact Us"
            subtitle="Get in touch with Aashi Deep Cleaning Services for residential and commercial cleaning solutions."
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <Card className="text-center hover:-translate-y-1 transition-transform border-transparent shadow-sm hover:shadow-md">
              <CardContent className="pt-8 pb-8 px-6">
                <div className="mx-auto w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                  <MapPin className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Visit Us At</h3>
                <p className="text-slate-600">
                  Alpha 1 , C Market <br />
                  Noida & Greater Noida (NCR)<br />
                  Serving Residential & Commercial Clients
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:-translate-y-1 transition-transform border-transparent shadow-sm hover:shadow-md">
              <CardContent className="pt-8 pb-8 px-6">
                <div className="mx-auto w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mb-6">
                  <Phone className="h-8 w-8 text-emerald-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Contact Numbers</h3>
                <p className="text-slate-600">
                  <a href="tel:+919942208901" className="hover:text-emerald-600 transition-colors">+91 9942208901</a>
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:-translate-y-1 transition-transform border-transparent shadow-sm hover:shadow-md">
              <CardContent className="pt-8 pb-8 px-6">
                <div className="mx-auto w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                  <Mail className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Email Us</h3>
                <p className="text-slate-600">
                  <a href="mailto:aashideepcleanningservices@gmail.com" className="hover:text-blue-600 transition-colors break-all">
                    aashideepcleanningservices@gmail.com
                  </a>
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Map */}
            <div className="rounded-3xl overflow-hidden shadow-lg h-125 bg-slate-200">
              <iframe
                src="https://www.google.com/maps?q=28.472731,77.509097&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                title="Google Maps Location"
                className="w-full h-125 grayscale hover:grayscale-0 transition-all duration-500 rounded-lg"
              ></iframe>
            </div>

            {/* Form */}
            <Card className="border-transparent shadow-xl rounded-3xl overflow-hidden">
              <CardContent className="p-8 md:p-10">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Leave a Message</h3>
                <p className="text-slate-500 mb-8">Feel free to contact us. Required fields are marked *</p>

                {status === "success" ? (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center">
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                    </div>
                    <h4 className="text-xl font-bold text-slate-900 mb-2">Enquiry Received</h4>
                    <p className="text-slate-600 mb-4">Thank you! Our team will contact you shortly.</p>
                    {leadInfo.id && <p className="text-sm font-mono text-slate-400 mb-6">Lead ID: {leadInfo.id}</p>}
                    
                    {leadInfo.url && (
                      <Button asChild variant="whatsapp" className="w-full">
                        <a href={leadInfo.url} target="_blank" rel="noopener noreferrer">Message Us on WhatsApp</a>
                      </Button>
                    )}
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Honeypot field for anti-spam */}
                    <div className="hidden" aria-hidden="true">
                      <input type="text" name="website" tabIndex={-1} autoComplete="off" />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Name *</label>
                        <input
                          type="text"
                          name="name"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all bg-slate-50"
                          placeholder="Enter your name"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Number *</label>
                        <input
                          type="tel"
                          name="phone"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all bg-slate-50"
                          placeholder="Enter your number"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Email</label>
                        <input
                          type="email"
                          name="email"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all bg-slate-50"
                          placeholder="Enter your email"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Service *</label>
                        <select
                          name="service"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all bg-slate-50 appearance-none"
                          required
                          defaultValue=""
                        >
                          <option value="" disabled>Select a Service</option>
                          <option>Home Deep Cleaning</option>
                          <option>Office Cleaning</option>
                          <option>Sofa Cleaning</option>
                          <option>Carpet Cleaning</option>
                          <option>Kitchen Cleaning</option>
                          <option>Bathroom Cleaning</option>
                          <option>Commercial Cleaning</option>
                          <option>Housekeeping Services</option>
                          <option>Maid Services</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700">Message</label>
                      <textarea
                        name="message"
                        rows={4}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all bg-slate-50 resize-y"
                        placeholder="Enter your message"
                      ></textarea>
                    </div>

                    {status === "error" && (
                      <div className="p-4 bg-red-50 text-red-700 rounded-xl text-sm text-center">
                        We couldn't submit your enquiry right now.<br/>Please try again or contact us directly on WhatsApp.
                      </div>
                    )}

                    <Button type="submit" size="lg" className="w-full" disabled={status === "loading"}>
                      {status === "loading" ? "Sending Message..." : "Send Message"}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </Container>
      </Section>
    </>
  );
}
