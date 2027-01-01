"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useConsent } from "@/context/ConsentContext";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=Plot+No.+8%2C+Panchtara+Society%2C+Behind+Orivision+Hospital%2C+Manish+Nagar%2C+Somalwada%2C+Nagpur+%E2%80%93+440015";

const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3722.3697871031604!2d79.0767496!3d21.097818600000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4bf3184056f17%3A0xeb6219b123061129!2sBuildnest%20-%20Nagpur!5e0!3m2!1sen!2sin!4v1797866107778!5m2!1sen!2sin";

const WHATSAPP_URL =
  "https://wa.me/919424708016?text=Hello%20Buildnest%20Team,%20I%20would%20like%20to%20inquire%20about%20a%20new%20project.";

export default function ContactPage() {
  const { mapsAllowed, updateMapsConsent } = useConsent();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    serviceType: "Architectural Design & Build",
    budgetRange: "₹50 Lakhs - ₹1 Crore",
    location: "",
    message: "",
    website: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.website.trim().length > 0) {
      return;
    }
    setSubmitted(true);
  };

  return (
    <>
      <Navbar />
      <main className="bg-bg-luxury text-text-luxury pt-[76px] sm:pt-[84px] blueprint-grid">
        <section className="py-10 sm:py-14 lg:py-16">
          <div className="container-shell">
            {/* Compact Editorial Header */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-8 border-b border-border-luxury">
              <div className="space-y-2.5 max-w-2xl">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-[11px] font-bold tracking-[0.18em] text-accent uppercase flex items-center gap-2.5">
                    <span className="w-6 h-[1px] bg-accent inline-block" />
                    Direct Consultation — Nagpur HQ
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-600/20 text-emerald-700 text-[10px] font-bold uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Accepting Commissions
                  </span>
                </div>

                <h1 className="section-heading text-[clamp(2rem,3.8vw,3.25rem)] font-bold tracking-tight text-text-luxury">
                  Commission Your <span className="text-accent">Landmark.</span>
                </h1>

                <p className="text-sm sm:text-base text-muted-luxury leading-relaxed">
                  Partner with Rohan Shahoo and the Buildnest principal team for bespoke villas, interiors, and turnkey residential construction in Nagpur.
                </p>
              </div>

              <div className="hidden sm:flex items-center gap-2 text-xs font-medium text-muted-luxury shrink-0">
                <ShieldCheck className="w-4 h-4 text-primary" />
                <span>24-Hour Principal Response Guarantee</span>
              </div>
            </div>

            {/* Single Unified Contact Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch pt-8">
              {/* Left Column: Studio Concierge & Direct Channels */}
              <div className="lg:col-span-5 bg-text-luxury text-bg-luxury rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-white/10 shadow-3d-dark flex flex-col justify-between gap-6">
                <div className="space-y-6">
                  <div>
                    <span className="text-[10px] font-mono tracking-[0.2em] text-accent uppercase font-bold block">
                      Studio Headquarters
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
                      Buildnest Design HQ
                    </h2>
                  </div>

                  <div className="space-y-5 text-sm">
                    <div className="flex items-start gap-3.5">
                      <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-accent shrink-0 mt-0.5">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div className="space-y-1">
                        <span className="block text-[10px] font-bold uppercase tracking-widest text-white/60">
                          Address
                        </span>
                        <p className="text-xs sm:text-sm text-bg-luxury/90 leading-relaxed">
                          Plot No. 8, Panchtara Society, Behind Orivision Hospital, Manish Nagar, Somalwada, Nagpur – 440015
                        </p>
                        <a
                          href={DIRECTIONS_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:text-white transition-colors pt-0.5"
                        >
                          <span>View on Google Maps</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-accent shrink-0 mt-0.5">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-widest text-white/60 mb-0.5">
                          Direct Lines
                        </span>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs sm:text-sm font-semibold">
                          <a href="tel:+919424708016" className="text-white hover:text-accent transition-colors">
                            +91 94247 08016
                          </a>
                          <span className="text-white/25">/</span>
                          <a href="tel:+919373999978" className="text-white/80 hover:text-accent transition-colors">
                            +91 93739 99978
                          </a>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-accent shrink-0 mt-0.5">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-widest text-white/60 mb-0.5">
                          Email
                        </span>
                        <a
                          href="mailto:contact@buildnestnagpur.com"
                          className="font-mono text-xs sm:text-sm font-semibold text-white hover:text-accent transition-colors"
                        >
                          contact@buildnestnagpur.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-accent shrink-0 mt-0.5">
                        <Clock className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-widest text-white/60 mb-0.5">
                          Consultation Hours
                        </span>
                        <p className="text-xs sm:text-sm text-bg-luxury/90">
                          Mon – Sat: 09:00 AM – 09:00 PM IST
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Embedded Map Box (consent-gated) */}
                <div className="relative flex-1 min-h-[180px] w-full p-[1.5px] rounded-2xl bg-gradient-to-br from-accent via-primary to-emerald-500/80 shadow-[0_10px_30px_-8px_rgba(15,92,105,0.45)] group">
                  <div className="relative w-full h-full min-h-[177px] rounded-[14px] overflow-hidden bg-text-luxury">
                    {mapsAllowed ? (
                      <>
                        <iframe
                          title="Buildnest - Nagpur Location Map"
                          src={MAP_EMBED_URL}
                          width="100%"
                          height="100%"
                          style={{ border: 0 }}
                          allowFullScreen
                          loading="lazy"
                          referrerPolicy="strict-origin-when-cross-origin"
                          className="w-full h-full min-h-[177px] border-0 saturate-[1.35] contrast-[1.06] brightness-[1.02] transition-transform duration-500 group-hover:scale-[1.015]"
                        />
                        <div className="pointer-events-none absolute bottom-2.5 left-2.5 inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-text-luxury/85 backdrop-blur-md border border-white/15 text-[10px] font-mono font-bold uppercase tracking-wider text-white shadow-md">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                          <span>Buildnest • Nagpur</span>
                        </div>
                      </>
                    ) : (
                      <div className="w-full h-full min-h-[177px] flex flex-col items-center justify-center text-center p-5 gap-3 text-white">
                        <p className="text-xs text-white/80 max-w-xs leading-relaxed">
                          Interactive Google Maps embed is paused until you allow optional third-party embeds.
                        </p>
                        <button
                          type="button"
                          onClick={() => updateMapsConsent(true)}
                          className="px-4 py-2 rounded-xl bg-accent text-white text-[11px] font-bold uppercase tracking-wider hover:bg-accent/90 transition-colors cursor-pointer"
                        >
                          Load Google Map
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Bottom Action & Social Bar */}
                <div className="pt-5 border-t border-white/15 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-widest transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Direct</span>
                  </a>

                  <div className="flex items-center justify-center gap-2">
                    <a
                      href="https://www.instagram.com/buildnest_nagpur/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-xl border border-white/15 bg-white/5 flex items-center justify-center text-white/80 hover:text-white hover:border-[#ee2a7b] hover:bg-[#ee2a7b]/20 transition-all"
                      aria-label="Instagram"
                    >
                      <InstagramIcon className="w-4 h-4" />
                    </a>
                    <a
                      href="https://www.facebook.com/profile.php?id=61591824793874"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-xl border border-white/15 bg-white/5 flex items-center justify-center text-white/80 hover:text-white hover:border-[#1877F2] hover:bg-[#1877F2]/20 transition-all"
                      aria-label="Facebook"
                    >
                      <FacebookIcon className="w-4 h-4" />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/rohan-shahoo-880068423/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-xl border border-white/15 bg-white/5 flex items-center justify-center text-white/80 hover:text-white hover:border-[#0A66C2] hover:bg-[#0A66C2]/20 transition-all"
                      aria-label="LinkedIn"
                    >
                      <LinkedinIcon className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column: Consultation Request Form */}
              <div className="lg:col-span-7 bg-white border border-border-luxury rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-3d-sm flex flex-col justify-center">
                {submitted ? (
                  <div className="py-10 px-4 text-center space-y-4">
                    <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h2 className="text-2xl font-bold text-text-luxury">
                      Inquiry Received
                    </h2>
                    <p className="text-sm sm:text-base text-muted-luxury max-w-md mx-auto leading-relaxed">
                      Thank you for reaching out to Buildnest. Rohan Shahoo and our senior design team will review your project brief and respond within 24 hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-2 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-text-luxury text-bg-luxury text-xs font-bold uppercase tracking-widest hover:bg-accent hover:text-white transition-colors cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="pb-1">
                      <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-text-luxury">
                        Consultation Request
                      </h2>
                      <p className="text-xs sm:text-sm text-muted-luxury mt-1">
                        Share your plot details, scope, and timeline for a tailored architectural brief.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-name" className="block text-[11px] font-bold uppercase tracking-wider text-text-luxury mb-1.5">
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          placeholder="e.g. Rajesh Sharma"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full rounded-xl bg-bg-luxury border border-border-luxury px-3.5 py-2.5 text-sm text-text-luxury placeholder:text-muted-luxury/60 focus:outline-none focus:border-accent transition-colors"
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-phone" className="block text-[11px] font-bold uppercase tracking-wider text-text-luxury mb-1.5">
                          Phone Number *
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          required
                          placeholder="+91 94247 08016"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full rounded-xl bg-bg-luxury border border-border-luxury px-3.5 py-2.5 text-sm text-text-luxury placeholder:text-muted-luxury/60 focus:outline-none focus:border-accent transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-email" className="block text-[11px] font-bold uppercase tracking-wider text-text-luxury mb-1.5">
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          placeholder="name@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full rounded-xl bg-bg-luxury border border-border-luxury px-3.5 py-2.5 text-sm text-text-luxury placeholder:text-muted-luxury/60 focus:outline-none focus:border-accent transition-colors"
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-location" className="block text-[11px] font-bold uppercase tracking-wider text-text-luxury mb-1.5">
                          Project Location
                        </label>
                        <input
                          id="contact-location"
                          type="text"
                          placeholder="e.g. Civil Lines, Nagpur"
                          value={formData.location}
                          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                          className="w-full rounded-xl bg-bg-luxury border border-border-luxury px-3.5 py-2.5 text-sm text-text-luxury placeholder:text-muted-luxury/60 focus:outline-none focus:border-accent transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-service" className="block text-[11px] font-bold uppercase tracking-wider text-text-luxury mb-1.5">
                          Service Required
                        </label>
                        <select
                          id="contact-service"
                          value={formData.serviceType}
                          onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                          className="w-full rounded-xl bg-bg-luxury border border-border-luxury px-3.5 py-2.5 text-sm text-text-luxury focus:outline-none focus:border-accent transition-colors cursor-pointer"
                        >
                          <option>Architectural Design &amp; Build</option>
                          <option>Turnkey Civil Construction</option>
                          <option>Custom Interior Design</option>
                          <option>Commercial Tower / Elevation</option>
                          <option>Project Management Audit</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="contact-budget" className="block text-[11px] font-bold uppercase tracking-wider text-text-luxury mb-1.5">
                          Investment Budget
                        </label>
                        <select
                          id="contact-budget"
                          value={formData.budgetRange}
                          onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                          className="w-full rounded-xl bg-bg-luxury border border-border-luxury px-3.5 py-2.5 text-sm text-text-luxury focus:outline-none focus:border-accent transition-colors cursor-pointer"
                        >
                          <option>₹50 Lakhs - ₹1 Crore</option>
                          <option>₹1 Crore - ₹2.5 Crores</option>
                          <option>₹2.5 Crores - ₹5 Crores</option>
                          <option>₹5 Crores+</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-[11px] font-bold uppercase tracking-wider text-text-luxury mb-1.5">
                        Project Overview &amp; Timeline
                      </label>
                      <textarea
                        id="contact-message"
                        rows={3}
                        placeholder="Plot dimensions, architectural style, or target possession timeline..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full rounded-xl bg-bg-luxury border border-border-luxury px-3.5 py-2.5 text-sm text-text-luxury placeholder:text-muted-luxury/60 focus:outline-none focus:border-accent transition-colors resize-none"
                      />
                    </div>

                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="contact-website">Website</label>
                      <input
                        id="contact-website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={formData.website}
                        onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                      />
                    </div>

                    <div className="pt-1 space-y-3">
                      <button
                        type="submit"
                        className="w-full py-3.5 px-6 rounded-xl bg-text-luxury text-bg-luxury font-bold text-xs uppercase tracking-[0.18em] hover:bg-accent hover:text-white transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>Submit Consultation Request</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      <p className="text-[11px] text-center text-muted-luxury font-medium">
                        100% Fixed BOQ Cost Guarantee • End-to-End NMC / NIT / NMRDA Sanctions
                      </p>

                      <p className="text-[11px] text-center text-muted-luxury leading-relaxed">
                        Privacy Notice: Details shared here are used solely to respond to your project consultation request. Read our{" "}
                        <Link href="/privacy-policy" className="text-accent underline underline-offset-2 hover:text-text-luxury">
                          Privacy Policy
                        </Link>{" "}
                        or manage your data rights via{" "}
                        <Link href="/grievance-redressal" className="text-accent underline underline-offset-2 hover:text-text-luxury">
                          Grievance Redressal
                        </Link>
                        .
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
