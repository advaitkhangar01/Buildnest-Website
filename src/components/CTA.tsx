"use client";

import React, { useState, useCallback } from "react";
import dynamic from "next/dynamic";

const MapBox = dynamic(() => import("@/components/MapBox"), {
  ssr: false,
  loading: () => (
    <div className="h-[190px] sm:h-[230px] rounded-2xl bg-white/5 border border-white/10 mt-2" />
  ),
});

export default function CTA() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    service: "Architecture",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  }, []);

  return (
    <section
      id="contact"
      className="relative py-12 sm:py-16 lg:py-28 bg-text-luxury text-bg-luxury border-b border-border-luxury/10"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-6 text-left">
            <div className="space-y-4">
              <span className="text-[11px] font-bold tracking-[0.16em] text-accent uppercase flex items-center gap-3">
                <span className="w-6 h-[1px] bg-accent inline-block" />
                Direct Architect Consultation
              </span>
              <h2 className="hero-heading text-[clamp(30px,5vw,60px)] text-white font-bold leading-[1.02] uppercase">
                Build Your <br />
                <span className="text-accent">Dream Home.</span>
              </h2>

              <p className="text-bg-luxury/80 text-[14px] sm:text-[15px] leading-[1.7] font-normal max-w-[46ch]">
                Planning to build your house in Nagpur in the next 3 to 6 months? Get a clear 3D plan and a transparent, fixed-cost estimate before spending a single rupee.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 pt-2 text-[13px]">
                <a
                  href="https://wa.me/919424708016?text=Hi%20Architect%20Rohan%20Shahoo,%20I%20want%20to%20discuss%20building%20my%20home%20in%20Nagpur."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-600/20 border border-emerald-500/40 p-3.5 rounded-2xl flex flex-col hover:bg-emerald-600/30 transition-colors"
                >
                  <span className="text-[10px] font-bold tracking-[0.15em] text-emerald-400 uppercase block mb-1">
                    🟢 Instant WhatsApp
                  </span>
                  <span className="text-white text-xs font-semibold">Click to Chat Direct</span>
                  <span className="text-white/75 text-[11px] font-mono mt-0.5">+91 94247 08016</span>
                </a>
                <div className="bg-white/5 border border-white/15 p-3.5 rounded-2xl flex flex-col">
                  <span className="text-[10px] font-bold tracking-[0.15em] text-accent uppercase block mb-1">
                    Design Agency
                  </span>
                  <span className="text-white text-xs">Manish Nagar, Somalwada, Nagpur</span>
                  <a href="tel:+919424708016" className="hover:text-accent transition-colors text-xs font-mono mt-0.5 text-white/80">
                    +91 94247 08016
                  </a>
                </div>
              </div>
            </div>

            <MapBox variant="dark" mapHeightClass="h-[190px] sm:h-[230px]" className="mt-2" />
          </div>

          <div className="lg:col-span-6">
            <div className="bg-white/5 border border-white/15 rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-3d-dark h-full flex flex-col justify-center">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-left">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-[10px] font-bold tracking-[0.15em] text-accent uppercase">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="bg-transparent border-b border-white/25 focus:border-accent outline-none py-3 text-[14px] text-white transition-colors duration-200"
                      placeholder="E.g. Ashish Deshmukh"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-[10px] font-bold tracking-[0.15em] text-accent uppercase">
                      Contact Email / Phone
                    </label>
                    <input
                      type="text"
                      id="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="bg-transparent border-b border-white/25 focus:border-accent outline-none py-3 text-[14px] text-white transition-colors duration-200"
                      placeholder="E.g. ashish@example.com"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="service" className="text-[10px] font-bold tracking-[0.15em] text-accent uppercase">
                      Commission Type
                    </label>
                    <select
                      id="service"
                      value={formState.service}
                      onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                      className="bg-text-luxury border-b border-white/25 focus:border-accent outline-none py-3 text-[14px] text-white transition-colors duration-200 cursor-pointer"
                    >
                      <option value="Architecture">House Architecture &amp; Vastu</option>
                      <option value="Construction">Complete Home Construction</option>
                      <option value="Interior Design">Home Interior Design</option>
                      <option value="Complete Design & Build">Complete Design &amp; Build</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="message" className="text-[10px] font-bold tracking-[0.15em] text-accent uppercase">
                      Brief Project Vision
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      required
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="bg-transparent border-b border-white/25 focus:border-accent outline-none py-3 text-[14px] text-white transition-colors duration-200 resize-none"
                      placeholder="Describe the scale, location, and stylistic preferences of your project."
                    />
                  </div>

                  <button
                    type="submit"
                    className="bg-accent hover:bg-accent/90 px-8 py-4 text-[11px] font-bold tracking-[0.12em] text-white uppercase text-center mt-4 transition-colors duration-200 cursor-pointer"
                  >
                    Submit Inquiry
                  </button>
                </form>
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center gap-5">
                  <div className="w-16 h-16 rounded-full border border-accent flex items-center justify-center bg-accent/10">
                    <svg className="w-8 h-8 stroke-accent" fill="none" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-[24px] font-bold text-white font-heading">
                    Inquiry Received.
                  </h3>
                  <p className="text-bg-luxury/80 text-[14px] leading-relaxed max-w-[32ch]">
                    Our lead architectural consultant will contact you within 24 hours to schedule a concept review session.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
