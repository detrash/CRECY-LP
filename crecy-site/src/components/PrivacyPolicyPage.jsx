import { useState, useEffect } from 'react';
import { ENTITY_INFO, privacyPolicyContent } from '../data/privacyPolicyContent';

const ArrowLeftIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 12H5M12 19l-7-7 7-7" />
  </svg>
);

const ExternalLinkIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const PrinterIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 6 2 18 2 18 9" />
    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
    <rect x="6" y="14" width="12" height="8" />
  </svg>
);

const MailIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const ShieldIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const AlertIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const ChevronDownIcon = ({ open }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const CrecyLogo = ({ className = 'h-12' }) => {
  const [imgError, setImgError] = useState(false);
  if (imgError) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-2xl font-bold text-white tracking-tight font-heading">
          cRECY<span className="text-[#00A950]">.</span>
        </span>
      </div>
    );
  }
  return (
    <img
      src="https://i.postimg.cc/zXMJsdT2/2.png"
      alt="cRECY Logo"
      className={`object-contain ${className}`}
      onError={() => setImgError(true)}
    />
  );
};

export function PrivacyPolicyPage({
  lang = 'en',
  onToggleLang,
  onNavigateHome,
  onNavigateTerms,
}) {
  const langKey = lang === 'pt' ? 'pt' : 'en';
  const content = privacyPolicyContent[langKey];
  const [activeSectionId, setActiveSectionId] = useState(content.sections[0]?.id || 'overview');
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  // Sync document title and meta description for the Privacy Policy route
  useEffect(() => {
    document.title = content.pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', content.metaDescription);
    }
  }, [content.pageTitle, content.metaDescription]);

  // Handle initial hash scroll (e.g. /privacy-policy#data-deletion) or reset to top
  useEffect(() => {
    if (window.location.hash) {
      const targetId = window.location.hash.slice(1);
      const el = document.getElementById(targetId);
      if (el) {
        window.setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      }
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      document.documentElement.scrollTop = 0;
    }
  }, []);

  // Track active section while scrolling
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;

    const sectionElements = content.sections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean);

    if (sectionElements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-18% 0px -65% 0px',
        threshold: 0.01,
      }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [content.sections]);

  const handleHomeClick = (e) => {
    if (onNavigateHome && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
      e.preventDefault();
      onNavigateHome();
    }
  };

  const handleTermsClick = (e) => {
    if (onNavigateTerms && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
      e.preventDefault();
      onNavigateTerms();
    }
  };

  const handleJumpToSection = (sectionId) => {
    setMobileTocOpen(false);
    setActiveSectionId(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', `${window.location.pathname}#${sectionId}`);
      }
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="privacy-page min-h-screen bg-[#0a0a0a] text-slate-200 font-body selection:bg-[#002766] selection:text-white">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @import url('https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400;1,700&family=Red+Hat+Display:ital,wght@0,300..900;1,300..900&display=swap');
            .font-heading { font-family: 'Atkinson Hyperlegible', sans-serif; }
            .font-body { font-family: 'Red Hat Display', sans-serif; }
            html { scroll-behavior: smooth; }
          `,
        }}
      />

      {/* ====================================================================
          TOP NAVIGATION BAR
         ==================================================================== */}
      <header className="no-print sticky top-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 min-w-0">
            <a
              href="/"
              onClick={handleHomeClick}
              className="flex items-center shrink-0"
              aria-label="cRECY — Home"
            >
              <CrecyLogo className="h-12 md:h-14" />
            </a>
            <div className="hidden sm:block h-6 w-px bg-slate-800" />
            <a
              href="/"
              onClick={handleHomeClick}
              className="hidden sm:inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeftIcon />
              <span>{content.backHome}</span>
            </a>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={onToggleLang}
              className="px-3 py-1.5 border border-slate-800 hover:border-slate-600 text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-white transition-colors"
              aria-label={langKey === 'en' ? 'Switch to Portuguese' : 'Switch to English'}
            >
              {langKey === 'en' ? 'PT-BR' : 'EN'}
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 border border-slate-800 hover:border-[#00A950]/60 text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-white transition-colors"
            >
              <PrinterIcon />
              <span>{content.printPdf}</span>
            </button>

            <a
              href={ENTITY_INFO.appUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#00A950] hover:bg-[#008f43] text-black text-xs font-bold uppercase tracking-wider px-4 py-2.5 transition-colors"
            >
              <span>{content.openApp}</span>
              <ExternalLinkIcon />
            </a>
          </div>
        </div>
      </header>

      {/* ====================================================================
          HERO HEADER BAND
         ==================================================================== */}
      <section className="relative pt-16 pb-16 md:pt-24 md:pb-20 border-b border-slate-800 bg-[#0a0a0a] overflow-hidden">
        <div
          className="no-print absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)',
            backgroundSize: '4rem 4rem',
          }}
        />
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
          <div className="sm:hidden mb-8 no-print">
            <a
              href="/"
              onClick={handleHomeClick}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeftIcon />
              <span>{content.backHome}</span>
            </a>
          </div>

          <div className="border-l-4 border-[#00A950] pl-5 mb-8">
            <span className="text-[#00A950] text-xs sm:text-sm font-bold uppercase tracking-widest">
              {content.heroTag}
            </span>
          </div>

          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-[1.08] mb-6 font-heading">
              {content.heroTitle}
            </h1>
            <p className="text-lg md:text-xl text-slate-300 font-light leading-relaxed mb-12">
              {content.heroSubtitle}
            </p>
          </div>

          {/* Metadata Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-800 border border-slate-800">
            <div className="bg-[#040D1A] p-6">
              <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-2">
                {content.metaLabels.effectiveDate}
              </div>
              <div className="text-sm font-semibold text-white">
                {content.metaLabels.effectiveDateValue}
              </div>
            </div>
            <div className="bg-[#040D1A] p-6">
              <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-2">
                {content.metaLabels.frameworks}
              </div>
              <div className="text-sm font-semibold text-[#00D26A] font-mono">
                {content.metaLabels.frameworksValue}
              </div>
            </div>
            <div className="bg-[#040D1A] p-6">
              <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-2">
                {content.metaLabels.scope}
              </div>
              <div className="text-sm font-semibold text-white">
                {content.metaLabels.scopeValue}
              </div>
            </div>
            <div className="bg-[#040D1A] p-6">
              <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-2">
                {content.metaLabels.dpo}
              </div>
              <a
                href={`mailto:${ENTITY_INFO.dpoEmail}`}
                className="text-sm font-semibold text-white hover:text-[#00D26A] transition-colors underline underline-offset-4 decoration-slate-700"
              >
                {content.metaLabels.dpoValue}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          PRIVACY COMMITMENTS AT A GLANCE
         ==================================================================== */}
      <section className="py-14 bg-[#040D1A] border-b border-slate-800">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <h2 className="text-xs font-bold uppercase tracking-widest text-[#00A950] mb-6">
            {content.highlightsTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-800 border border-slate-800">
            {content.highlights.map((item) => (
              <div key={item.code} className="bg-[#0a0a0a] p-7">
                <div className="text-[#00A950] font-mono text-xs font-bold mb-4">{item.code}</div>
                <h3 className="text-lg font-bold text-white font-heading mb-3">{item.title}</h3>
                <p className="text-sm text-slate-400 font-light leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          MAIN DOCUMENT BODY (STICKY TOC + FULL POLICY SECTIONS)
         ==================================================================== */}
      <main className="py-16 md:py-24 bg-[#0a0a0a]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          {/* Mobile Jump-to-Section Dropdown */}
          <div className="no-print lg:hidden mb-10 border border-slate-800 bg-[#040D1A]">
            <button
              type="button"
              onClick={() => setMobileTocOpen((prev) => !prev)}
              className="w-full px-5 py-4 flex items-center justify-between text-xs font-bold uppercase tracking-widest text-white"
              aria-expanded={mobileTocOpen}
            >
              <span>{content.mobileTocToggle}</span>
              <ChevronDownIcon open={mobileTocOpen} />
            </button>
            {mobileTocOpen && (
              <nav aria-label={content.tocTitle} className="border-t border-slate-800 px-5 py-4 space-y-2.5">
                {content.sections.map((section) => (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => handleJumpToSection(section.id)}
                    className={`w-full text-left flex items-baseline gap-3 py-1 text-sm transition-colors ${
                      activeSectionId === section.id
                        ? 'text-[#00D26A] font-semibold'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <span className="font-mono text-xs text-[#00A950] shrink-0">{section.code}</span>
                    <span>{section.title}</span>
                  </button>
                ))}
              </nav>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Desktop Sticky Table of Contents */}
            <aside className="no-print hidden lg:block lg:col-span-4 xl:col-span-3 lg:sticky lg:top-24">
              <div className="border border-slate-800 bg-[#040D1A] p-5 max-h-[calc(100vh-7rem)] overflow-y-auto">
                <div className="text-xs font-bold uppercase tracking-widest text-slate-400 pb-3 mb-3 border-b border-slate-800">
                  {content.tocTitle}
                </div>
                <nav aria-label={content.tocTitle} className="space-y-1">
                  {content.sections.map((section) => {
                    const isActive = activeSectionId === section.id;
                    return (
                      <button
                        key={section.id}
                        type="button"
                        onClick={() => handleJumpToSection(section.id)}
                        className={`w-full text-left flex items-baseline gap-2.5 px-2.5 py-1.5 text-xs leading-snug transition-colors border-l-2 ${
                          isActive
                            ? 'border-[#00A950] bg-[#0a0a0a]/80 text-white font-semibold'
                            : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
                        }`}
                      >
                        <span
                          className={`font-mono text-[11px] shrink-0 ${
                            isActive ? 'text-[#00D26A]' : 'text-slate-600'
                          }`}
                        >
                          {section.code}
                        </span>
                        <span>{section.title}</span>
                      </button>
                    );
                  })}
                </nav>

                <div className="mt-4 pt-4 border-t border-slate-800 space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">
                    {content.quickLinksTitle}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleJumpToSection('data-deletion')}
                    className="w-full text-left px-3 py-2 text-xs font-semibold text-[#00D26A] bg-[#00A950]/10 border border-[#00A950]/30 hover:bg-[#00A950]/20 transition-colors"
                  >
                    {content.quickDeletionLink} →
                  </button>
                  <button
                    type="button"
                    onClick={() => handleJumpToSection('updates-contact')}
                    className="w-full text-left px-3 py-2 text-xs font-semibold text-slate-200 bg-[#0a0a0a] border border-slate-800 hover:border-slate-600 transition-colors"
                  >
                    {content.quickContactLink} →
                  </button>
                </div>
              </div>
            </aside>

            {/* Legal Policy Sections */}
            <article className="lg:col-span-8 xl:col-span-9 space-y-16">
              {content.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28 pb-16 border-b border-slate-800/80 last:border-b-0 last:pb-0"
                >
                  <div className="flex items-baseline gap-4 mb-6">
                    <span className="font-mono text-sm font-bold text-[#00A950] shrink-0">
                      {section.code}
                    </span>
                    <h2 className="text-2xl md:text-3xl font-bold text-white font-heading tracking-tight">
                      {section.title}
                    </h2>
                  </div>

                  {/* Intro Paragraphs */}
                  {section.paragraphs && (
                    <div className="space-y-4 text-slate-300 font-light text-base md:text-[17px] leading-relaxed">
                      {section.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>
                  )}

                  {/* Bulleted List */}
                  {section.bullets && (
                    <div className="mt-6">
                      {section.bulletsTitle && (
                        <p className="text-sm font-bold uppercase tracking-wider text-slate-200 mb-3">
                          {section.bulletsTitle}
                        </p>
                      )}
                      <ul className="space-y-3 text-slate-300 font-light text-base leading-relaxed">
                        {section.bullets.map((bullet, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <span className="text-[#00A950] font-bold mt-0.5 shrink-0">—</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Data Controller Identification Card (Section 01) */}
                  {section.controllerBox && (
                    <div className="mt-8 bg-[#040D1A] border border-slate-800 p-6 md:p-8">
                      <h3 className="text-xs font-bold uppercase tracking-widest text-[#00A950] mb-5">
                        {section.controllerBox.title}
                      </h3>
                      <dl className="divide-y divide-slate-800/80">
                        {section.controllerBox.rows.map((row, idx) => (
                          <div
                            key={idx}
                            className="py-3.5 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 text-sm"
                          >
                            <dt className="sm:col-span-4 text-slate-400 font-medium">{row.label}</dt>
                            <dd className="sm:col-span-8 text-white font-normal break-words">
                              {row.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  )}

                  {/* Structured Data / Permissions / Legal Basis Table */}
                  {section.table && (
                    <div className="mt-8 overflow-x-auto border border-slate-800 bg-[#040D1A]">
                      <table className="w-full text-left border-collapse min-w-[600px]">
                        <thead>
                          <tr className="border-b border-slate-800 bg-[#071529]">
                            {section.table.headers.map((header, idx) => (
                              <th
                                key={idx}
                                className="px-5 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-300"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/80 text-sm">
                          {section.table.rows.map((row, rowIdx) => (
                            <tr
                              key={rowIdx}
                              className="hover:bg-[#08172B]/60 transition-colors align-top"
                            >
                              {row.map((cell, cellIdx) => (
                                <td
                                  key={cellIdx}
                                  className={`px-5 py-4 leading-relaxed ${
                                    cellIdx === 0
                                      ? 'font-semibold text-white w-1/4'
                                      : 'text-slate-300 font-light'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Highlighted Callout Box */}
                  {section.callout && (
                    <div
                      className={`mt-8 p-6 md:p-7 border ${
                        section.callout.tone === 'amber'
                          ? 'bg-amber-950/20 border-amber-500/40'
                          : 'bg-[#051B18] border-[#00A950]/40'
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <span
                          className={`mt-0.5 shrink-0 ${
                            section.callout.tone === 'amber'
                              ? 'text-amber-400'
                              : 'text-[#00D26A]'
                          }`}
                        >
                          {section.callout.tone === 'amber' ? <AlertIcon /> : <ShieldIcon />}
                        </span>
                        <div>
                          <h3 className="text-base font-bold text-white font-heading mb-2">
                            {section.callout.title}
                          </h3>
                          <p className="text-sm md:text-base text-slate-300 font-light leading-relaxed">
                            {section.callout.body}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step-by-step Data Deletion Workflow (Section 10) */}
                  {section.steps && (
                    <div className="mt-8 space-y-4">
                      {section.steps.map((item, idx) => (
                        <div
                          key={idx}
                          className="bg-[#040D1A] border border-slate-800 p-6 md:p-7"
                        >
                          <div className="text-xs font-mono font-bold uppercase tracking-widest text-[#00A950] mb-2">
                            {item.step}
                          </div>
                          <h3 className="text-lg font-bold text-white font-heading mb-2.5">
                            {item.title}
                          </h3>
                          <p className="text-sm md:text-base text-slate-300 font-light leading-relaxed">
                            {item.body}
                          </p>
                        </div>
                      ))}

                      {section.deletionExceptions && (
                        <div className="bg-[#0a0a0a] border border-slate-800 p-6 md:p-7 mt-6">
                          <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
                            {section.deletionExceptions.title}
                          </h3>
                          <ul className="space-y-3 text-sm md:text-base text-slate-300 font-light leading-relaxed">
                            {section.deletionExceptions.items.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-3">
                                <span className="text-[#00A950] font-bold shrink-0">—</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {section.deletionMailto && (
                        <div className="pt-3 no-print">
                          <a
                            href={section.deletionMailto}
                            className="inline-flex items-center gap-3 bg-[#00A950] hover:bg-[#008f43] text-black text-xs sm:text-sm font-bold uppercase tracking-wider px-6 py-4 transition-colors"
                          >
                            <MailIcon />
                            <span>{section.deletionActionLabel}</span>
                          </a>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Regional Rights Cards (LGPD / GDPR / CCPA-CPRA) */}
                  {section.jurisdictions && (
                    <div className="mt-8 space-y-6">
                      {section.jurisdictions.map((jur, idx) => (
                        <div
                          key={idx}
                          className="bg-[#040D1A] border border-slate-800 p-6 md:p-8"
                        >
                          <div className="inline-block px-3 py-1 bg-[#0a0a0a] border border-[#00A950]/40 text-[#00D26A] text-[11px] font-mono font-bold uppercase tracking-wider mb-4">
                            {jur.badge}
                          </div>
                          <h3 className="text-xl font-bold text-white font-heading mb-4">
                            {jur.title}
                          </h3>
                          <ul className="space-y-2.5 text-sm md:text-base text-slate-300 font-light leading-relaxed">
                            {jur.rights.map((right, rIdx) => (
                              <li key={rIdx} className="flex items-start gap-3">
                                <span className="text-[#00A950] font-bold shrink-0">—</span>
                                <span>{right}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Closing Paragraphs */}
                  {section.paragraphsAfter && (
                    <div className="mt-6 space-y-4 text-slate-300 font-light text-base md:text-[17px] leading-relaxed">
                      {section.paragraphsAfter.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>
                  )}

                  {/* Official DPO & Legal Entity Contact Card (Section 14) */}
                  {section.contactCard && (
                    <div
                      id="contact-dpo"
                      className="mt-8 bg-[#040D1A] border border-[#00A950]/40 p-7 md:p-9"
                    >
                      <div className="text-xs font-bold uppercase tracking-widest text-[#00A950] mb-2">
                        {section.contactCard.title}
                      </div>
                      <h3 className="text-2xl font-bold text-white font-heading mb-6">
                        {section.contactCard.entity}
                      </h3>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm pb-6 border-b border-slate-800">
                        <div>
                          <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-1">
                            {section.contactCard.cnpjLabel}
                          </div>
                          <div className="text-white font-mono">{section.contactCard.cnpjValue}</div>
                        </div>
                        <div>
                          <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-1">
                            {section.contactCard.dpoLabel}
                          </div>
                          <div className="text-white font-semibold">
                            {section.contactCard.dpoValue}
                          </div>
                        </div>
                        <div className="md:col-span-2">
                          <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-1">
                            {section.contactCard.addressLabel}
                          </div>
                          <div className="text-slate-200">{section.contactCard.addressValue}</div>
                        </div>
                        <div>
                          <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-1">
                            {section.contactCard.emailLabel}
                          </div>
                          <a
                            href={`mailto:${section.contactCard.emailValue}`}
                            className="text-[#00D26A] hover:text-emerald-300 font-semibold underline underline-offset-4"
                          >
                            {section.contactCard.emailValue}
                          </a>
                        </div>
                        <div>
                          <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-1">
                            {section.contactCard.otherLabel}
                          </div>
                          <a
                            href={`mailto:${section.contactCard.otherValue}`}
                            className="text-slate-200 hover:text-white underline underline-offset-4"
                          >
                            {section.contactCard.otherValue}
                          </a>
                        </div>
                      </div>

                      <p className="mt-5 text-xs md:text-sm text-slate-400 font-light leading-relaxed">
                        {section.contactCard.authorityNote}
                      </p>
                    </div>
                  )}
                </section>
              ))}
            </article>
          </div>
        </div>
      </main>

      {/* ====================================================================
          FOOTER
         ==================================================================== */}
      <footer className="bg-[#0a0a0a] pt-16 pb-12 border-t border-slate-800">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 pb-10 border-b border-slate-800">
            <div className="max-w-xl">
              <div className="mb-5">
                <CrecyLogo className="h-14" />
              </div>
              <p className="text-slate-500 text-sm font-light leading-relaxed">
                {content.footer.notice}
              </p>
            </div>
            <div className="no-print flex flex-wrap items-center gap-6 text-xs font-bold uppercase tracking-wider">
              <a
                href="/"
                onClick={handleHomeClick}
                className="text-slate-300 hover:text-white transition-colors"
              >
                {content.footer.backHome}
              </a>
              <a
                href="/terms-of-service"
                onClick={handleTermsClick}
                className="text-slate-300 hover:text-white transition-colors"
              >
                {langKey === 'pt' ? 'Termos de Serviço' : 'Terms of Service'}
              </a>
              <a
                href={ENTITY_INFO.appUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#00D26A] hover:text-emerald-300 transition-colors"
              >
                {content.footer.recyApp}
              </a>
              <a
                href="https://wpp.recy.life/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white transition-colors"
              >
                {content.footer.whitepaper}
              </a>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs text-slate-500">
            <p className="font-bold uppercase tracking-widest">{content.footer.copyright}</p>
            <p className="font-mono text-slate-600">
              v{ENTITY_INFO.version} • {ENTITY_INFO.canonicalUrl}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default PrivacyPolicyPage;
