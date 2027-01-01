import Link from "next/link";
import { ArrowUpRight, MapPin, Phone, Clock, ShieldCheck } from "lucide-react";
import {
  TEAM_SLOTS,
  MATERIAL_PARTNERS,
  NAGPUR_NEIGHBORHOODS,
} from "@/data/aboutData";
import ImagePlaceholder from "@/components/about/ImagePlaceholder";

export default function TeamAndStandardsSection() {
  return (
    <>
      {/* Team Section */}
      <section className="section-shell bg-bg-luxury border-b border-border-luxury">
        <div className="container-shell space-y-8 sm:space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2.5 max-w-2xl">
              <span className="inline-flex items-center gap-3 text-[11px] font-mono font-bold tracking-[0.18em] text-accent uppercase">
                <span className="w-7 h-[1px] bg-accent" />
                The People Behind Every Build
              </span>
              <h2 className="section-heading text-[clamp(1.75rem,3.2vw,2.75rem)] font-extrabold text-text-luxury">
                One Multidisciplinary Leadership Team
              </h2>
            </div>
            <p className="text-sm sm:text-[15px] text-muted-luxury max-w-[40ch] leading-relaxed">
              Backed by an extended on-site force of master masons, marble fitters, carpenters, and licensed electricians.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_SLOTS.map((member) => (
              <article
                key={member.slotCode}
                className="flex flex-col bg-white border border-border-luxury shadow-3d-sm overflow-hidden"
              >
                <ImagePlaceholder
                  slotCode={member.slotCode}
                  label={member.name}
                  ratio="4:5 Portrait"
                  variant="light"
                  aspectClass="aspect-[4/5]"
                  caption={member.placeholderCaption}
                />
                <div className="p-5 flex flex-col gap-2 flex-1">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-text-luxury leading-snug">
                      {member.name}
                    </h3>
                    <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-accent font-bold mt-0.5">
                      {member.role}
                    </p>
                  </div>
                  <p className="text-[13px] text-muted-luxury leading-relaxed flex-1">
                    {member.bio}
                  </p>
                  <p className="pt-2.5 mt-1 border-t border-border-luxury text-[11px] font-mono text-primary font-semibold">
                    {member.specialty}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Materials & Nagpur Coverage Band */}
      <section className="section-shell bg-white border-b border-border-luxury">
        <div className="container-shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Material Partners */}
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-2 text-[11px] font-mono font-bold tracking-[0.18em] text-accent uppercase">
                  <ShieldCheck className="w-4 h-4" />
                  Certified Material Standards
                </span>
                <h2 className="section-heading text-2xl sm:text-3xl font-extrabold text-text-luxury">
                  Only Verified Indian Brands Go Inside Your Walls.
                </h2>
              </div>

              <div className="divide-y divide-border-luxury border border-border-luxury">
                {MATERIAL_PARTNERS.map((item) => (
                  <div
                    key={item.category}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 px-5 py-3.5 bg-bg-luxury/40"
                  >
                    <span className="text-xs font-mono uppercase tracking-[0.12em] text-muted-luxury font-bold">
                      {item.category}
                    </span>
                    <span className="text-sm sm:text-[15px] font-bold text-text-luxury">
                      {item.brands}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Neighborhoods Served */}
            <div className="lg:col-span-5 space-y-5">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-2 text-[11px] font-mono font-bold tracking-[0.18em] text-primary uppercase">
                  <MapPin className="w-4 h-4" />
                  Local Presence
                </span>
                <h2 className="section-heading text-2xl sm:text-3xl font-extrabold text-text-luxury">
                  Areas We Serve Across Nagpur
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {NAGPUR_NEIGHBORHOODS.map((area) => (
                  <span
                    key={area}
                    className="px-3.5 py-2 bg-bg-luxury border border-border-luxury text-xs sm:text-[13px] font-medium text-text-luxury"
                  >
                    {area}
                  </span>
                ))}
              </div>

              <p className="text-sm text-muted-luxury leading-relaxed pt-1">
                Deep familiarity with NMC, NIT, and NMRDA residential guidelines ensures smoother sanctions and faster approvals across every Nagpur locality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA Band with Studio Exterior Placeholder */}
      <section className="section-shell bg-text-luxury text-bg-luxury">
        <div className="container-shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-3 text-[11px] font-mono font-bold tracking-[0.18em] text-accent uppercase">
                <span className="w-7 h-[1px] bg-accent" />
                Visit Our Nagpur Studio
              </span>
              <h2 className="section-heading text-[clamp(2rem,3.8vw,3.4rem)] font-extrabold text-white leading-[1.05]">
                Ready to Build Your Home With Complete Clarity?
              </h2>
              <p className="text-base sm:text-lg text-bg-luxury/80 max-w-[52ch] leading-relaxed">
                Meet directly with Architect Rohan Shahoo to review your plot, discuss Vastu-aligned layouts, and receive a clear, fixed-price construction estimate.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-sm text-bg-luxury/80">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-accent shrink-0 mt-1" />
                  <span>
                    Plot No. 8, Panchtara Society, Manish Nagar, Somalwada, Nagpur – 440015
                  </span>
                </div>
                <div className="space-y-1.5">
                  <a
                    href="tel:+919424708016"
                    className="flex items-center gap-2.5 hover:text-accent transition-colors font-mono"
                  >
                    <Phone className="w-4 h-4 text-accent shrink-0" />
                    <span>+91 94247 08016</span>
                  </a>
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-accent shrink-0" />
                    <span>Mon – Sat: 9:00 AM – 9:00 PM</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-4 bg-accent text-white font-bold text-xs uppercase tracking-[0.16em] hover:bg-white hover:text-text-luxury transition-colors duration-200"
                >
                  Talk to Architect Rohan Shahoo
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href="https://wa.me/919424708016?text=Hello%20Buildnest%20Team,%20I%20would%20like%20to%20discuss%20my%20home%20project%20in%20Nagpur."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-4 border border-white/25 text-white font-bold text-xs uppercase tracking-[0.16em] hover:border-accent hover:text-accent transition-colors duration-200"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="p-3 bg-white/[0.04] border border-white/15">
                <ImagePlaceholder
                  slotCode="IMG-11"
                  label="Buildnest Somalwada Studio & Client Lounge"
                  ratio="16:10 Landscape"
                  variant="dark"
                  aspectClass="aspect-[16/10]"
                  caption="Warm architectural shot of the consultation lounge or studio facade in Manish Nagar, Somalwada."
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
