import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LEGAL_PAGES, LegalPageMeta } from "@/data/legalData";

export interface LegalTocItem {
  id: string;
  label: string;
}

interface LegalPageShellProps {
  meta: LegalPageMeta;
  sections: LegalTocItem[];
  children: React.ReactNode;
}

export function LegalSection({
  id,
  number,
  title,
  children,
}: {
  id: string;
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-28 pb-8 mb-8 border-b border-border-luxury/80 last:border-b-0 last:pb-0 last:mb-0"
    >
      <div className="flex items-baseline gap-3 mb-3">
        <span className="text-xs font-mono font-bold text-accent tracking-wider shrink-0">
          {number}
        </span>
        <h2 className="section-heading text-xl sm:text-2xl font-bold text-text-luxury tracking-tight">
          {title}
        </h2>
      </div>
      <div className="space-y-3.5 text-[15px] leading-[1.78] text-muted-luxury font-normal">
        {children}
      </div>
    </section>
  );
}

export default function LegalPageShell({
  meta,
  sections,
  children,
}: LegalPageShellProps) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-bg-luxury text-text-luxury pt-[76px] sm:pt-[84px] blueprint-grid">
        {/* Document Header */}
        <section className="bg-white border-b border-border-luxury">
          <div className="container-shell py-10 sm:py-14">
            <nav aria-label="Breadcrumb" className="mb-5">
              <ol className="flex flex-wrap items-center gap-2 text-xs font-mono text-muted-luxury">
                <li>
                  <Link
                    href="/"
                    className="hover:text-accent transition-colors underline-offset-4 hover:underline"
                  >
                    Home
                  </Link>
                </li>
                <li aria-hidden="true" className="text-border-luxury">
                  /
                </li>
                <li>
                  <span className="text-muted-luxury">Legal &amp; Compliance</span>
                </li>
                <li aria-hidden="true" className="text-border-luxury">
                  /
                </li>
                <li aria-current="page" className="text-text-luxury font-semibold">
                  {meta.shortTitle}
                </li>
              </ol>
            </nav>

            <div className="max-w-3xl space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-[1px] bg-accent inline-block" />
                <span className="text-[11px] font-mono font-bold tracking-[0.18em] text-accent uppercase">
                  {meta.eyebrow}
                </span>
              </div>

              <h1 className="section-heading text-[clamp(1.85rem,3.6vw,3rem)] font-bold text-text-luxury tracking-tight leading-[1.08]">
                {meta.title}
              </h1>

              <p className="text-sm sm:text-base text-muted-luxury leading-relaxed max-w-2xl">
                {meta.description}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-mono">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-bg-luxury border border-border-luxury text-text-luxury">
                  <span className="text-muted-luxury">Last Updated:</span>
                  <strong>{meta.lastUpdated}</strong>
                </span>
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-bg-luxury border border-border-luxury text-text-luxury">
                  <span className="text-muted-luxury">Effective Date:</span>
                  <span>{meta.effectiveDate}</span>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content + Navigation */}
        <section className="section-shell-compact">
          <div className="container-shell">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Sidebar: TOC + Legal Directory */}
              <aside className="lg:col-span-4 xl:col-span-3 space-y-6 lg:sticky lg:top-[104px]">
                {sections.length > 0 && (
                  <nav
                    aria-label="Document sections"
                    className="bg-white border border-border-luxury rounded-2xl p-5 shadow-3d-sm"
                  >
                    <h2 className="text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-text-luxury pb-3 mb-3 border-b border-border-luxury">
                      On This Page
                    </h2>
                    <ul className="space-y-2 text-[13px]">
                      {sections.map((section) => (
                        <li key={section.id}>
                          <a
                            href={`#${section.id}`}
                            className="block py-1 text-muted-luxury hover:text-accent transition-colors leading-snug"
                          >
                            {section.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                )}

                <nav
                  aria-label="Legal and compliance pages"
                  className="bg-white border border-border-luxury rounded-2xl p-5 shadow-3d-sm"
                >
                  <h2 className="text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-text-luxury pb-3 mb-3 border-b border-border-luxury">
                    Legal Directory
                  </h2>
                  <ul className="space-y-1.5 text-[13px]">
                    {LEGAL_PAGES.map((item) => {
                      const isCurrent = item.slug === meta.slug;
                      return (
                        <li key={item.slug}>
                          <Link
                            href={item.href}
                            aria-current={isCurrent ? "page" : undefined}
                            className={`block px-3 py-2 rounded-xl transition-colors ${
                              isCurrent
                                ? "bg-text-luxury text-bg-luxury font-semibold"
                                : "text-muted-luxury hover:bg-bg-luxury hover:text-text-luxury"
                            }`}
                          >
                            {item.shortTitle}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              </aside>

              {/* Legal Document Body */}
              <article className="lg:col-span-8 xl:col-span-9 bg-white border border-border-luxury rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-3d-sm">
                <div
                  role="note"
                  className="mb-8 p-4 sm:p-5 rounded-2xl bg-bg-luxury border border-border-luxury text-xs sm:text-[13px] text-muted-luxury leading-relaxed"
                >
                  <strong className="text-text-luxury font-semibold block mb-1">
                    Publication &amp; Verification Notice
                  </strong>
                  Bracketed fields (such as{" "}
                  <code className="px-1.5 py-0.5 rounded bg-white border border-border-luxury text-text-luxury font-mono text-[11px]">
                    [LEGAL_ENTITY_NAME]
                  </code>
                  ) denote business, statutory, or operational details pending confirmation by the Buildnest business owner prior to final legal sign-off.
                </div>

                {children}
              </article>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
