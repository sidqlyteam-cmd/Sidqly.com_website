import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Users, Workflow, Sparkles } from 'lucide-react';

export type BrandVisualKey =
  | 'hero-ecosystem'
  | 'who-we-serve'
  | 'how-we-serve'
  | 'atiyat-trust'
  | 'field-dignity'
  | 'global-utilities';

export const BRAND_VISUALS: Record<
  BrandVisualKey,
  { src: string; alt: string; eyebrow: string; title: string; caption: string; link?: string; linkLabel?: string }
> = {
  'hero-ecosystem': {
    src: '/images/brand/hero-ecosystem.jpg',
    alt: 'Sidqly 2.0 Amanah Operating System connecting mosques, treasury vaults, food logistics, verification shields, education, and corporate CSR',
    eyebrow: 'What We Have Grown Into',
    title: 'From a Donation Tracker to the Amanah Operating System',
    caption:
      'One unified platform with 25+ modules powering mosques, Islamic charities, Zakat committees, madrasas, Qurbani drives, and corporate CSR programs.',
    link: '/features',
    linkLabel: 'Explore the Full Platform',
  },
  'who-we-serve': {
    src: '/images/brand/who-we-serve.jpg',
    alt: 'Connected Islamic community campus representing mosques, charities, schools, welfare centers, and families served by Sidqly',
    eyebrow: 'Who We Serve',
    title: 'Built for Every Corner of Islamic Community Giving',
    caption:
      'Trusted workflows for mosque trustees, registered charities, Zakat committees, Ramadan & Qurbani teams, Islamic schools, and welfare organizations.',
    link: '/use-cases',
    linkLabel: 'See Who We Serve',
  },
  'how-we-serve': {
    src: '/images/brand/how-we-serve.jpg',
    alt: 'Four-stage Sidqly operational workflow: QR donation intake, dual-key fund separation, dignity-first proof shield, and board-ready analytics',
    eyebrow: 'How We Serve',
    title: 'Four Verified Stages From Collection to Board Report',
    caption:
      '1) Verified Intake & Atiyat Boxes → 2) 4-Eyes Review & Zakat Separation → 3) Dignity-First Proof Approval → 4) Audit-Ready Board Packs.',
    link: '/how-it-works',
    linkLabel: 'See How It Works',
  },
  'atiyat-trust': {
    src: '/images/brand/atiyat-trust.jpg',
    alt: 'Dual-key Atiyat donation box with tamper-evident seal, digital ledger tablet, and separated emerald and navy fund vessels',
    eyebrow: 'Dual-Custody Finance',
    title: 'Atiyat Box Accountability & Zakat Fund Separation',
    caption:
      'Every physical box opening, bank transfer screenshot, and restricted Zakat ledger is verified by two trustees with a permanent audit trail.',
    link: '/modules/atiyat-box-management',
    linkLabel: 'Explore Atiyat Management',
  },
  'field-dignity': {
    src: '/images/brand/field-dignity.jpg',
    alt: 'Neatly arranged humanitarian ration parcels and clean water canisters framed by an Islamic arch with a glowing privacy shield',
    eyebrow: 'Dignity-First Impact',
    title: 'Verified Field Relief Without Exposing Faces',
    caption:
      'Deliver Ramadan rations, Qurbani shares, and direct family aid while protecting recipient privacy through automated face-blurring and secure donor links.',
    link: '/modules/proof-trust-engine',
    linkLabel: 'Explore Proof Trust Engine',
  },
  'global-utilities': {
    src: '/images/brand/global-utilities.jpg',
    alt: 'Connected globe surrounded by golden orbital arcs linking a Qibla compass, crescent moon dial, calendar tile, and mosque silhouette',
    eyebrow: 'Free Global Utilities',
    title: 'Everyday Islamic Tools Used Across the Ummah',
    caption:
      'Free, ad-free Qibla compass, prayer timings, Zakat calculator, Hijri calendar, Ramadan planner, and Qurbani guides built with global precision.',
    link: '/islamic-utilities',
    linkLabel: 'Open Free Islamic Tools',
  },
};

export const BrandedVisualBanner: React.FC<{
  visual: BrandVisualKey;
  eyebrowOverride?: string;
  titleOverride?: string;
  captionOverride?: string;
  dark?: boolean;
  className?: string;
}> = ({ visual, eyebrowOverride, titleOverride, captionOverride, dark = false, className = '' }) => {
  const item = BRAND_VISUALS[visual];
  return (
    <div
      className={`rounded-3xl overflow-hidden border shadow-sm ${
        dark
          ? 'bg-sidqly-navy border-white/10 text-white'
          : 'bg-white border-slate-200/80 text-sidqly-navy'
      } ${className}`}
    >
      <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
        <img
          src={item.src}
          alt={item.alt}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
        />
      </div>
      <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="max-w-2xl">
          <div
            className={`text-[11px] font-bold uppercase tracking-[0.18em] mb-1.5 ${
              dark ? 'text-sidqly-gold' : 'text-sidqly-green-emerald'
            }`}
          >
            {eyebrowOverride || item.eyebrow}
          </div>
          <h3 className={`text-lg sm:text-xl font-extrabold mb-1.5 ${dark ? 'text-white' : 'text-sidqly-navy'}`}>
            {titleOverride || item.title}
          </h3>
          <p className={`text-sm leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
            {captionOverride || item.caption}
          </p>
        </div>
        {item.link && (
          <Link
            to={item.link}
            className={`shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all ${
              dark
                ? 'bg-sidqly-green-emerald text-white hover:bg-emerald-500'
                : 'bg-sidqly-green-deep text-white hover:bg-sidqly-green-emerald'
            }`}
          >
            {item.linkLabel || 'Learn more'} <ArrowRight size={16} />
          </Link>
        )}
      </div>
    </div>
  );
};

export const GrowthStoryShowcase: React.FC = () => {
  const [active, setActive] = useState<'ecosystem' | 'who' | 'how'>('ecosystem');

  const tabs: Array<{
    id: 'ecosystem' | 'who' | 'how';
    label: string;
    icon: React.ReactNode;
    visual: BrandVisualKey;
    highlights: string[];
  }> = [
    {
      id: 'ecosystem',
      label: 'What We Grew Into',
      icon: <Sparkles size={16} />,
      visual: 'hero-ecosystem',
      highlights: ['25+ Modular Tools', '5 Languages & Global Reach', 'Zero Hardware Needed', '100% Cloud SaaS'],
    },
    {
      id: 'who',
      label: 'Who We Serve',
      icon: <Users size={16} />,
      visual: 'who-we-serve',
      highlights: ['Mosques & Masajid', 'Islamic Charities & NGOs', 'Zakat Committees', 'Madrasas & CSR Teams'],
    },
    {
      id: 'how',
      label: 'How We Serve',
      icon: <Workflow size={16} />,
      visual: 'how-we-serve',
      highlights: ['QR Atiyat Box Logs', '4-Eyes Treasury Review', 'Dignity-Safe Proof', 'Board-Ready PDF Packs'],
    },
  ];

  const current = tabs.find((t) => t.id === active) || tabs[0];
  const item = BRAND_VISUALS[current.visual];

  return (
    <section className="py-16 sm:py-24 bg-sidqly-ivory border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 mb-4 text-xs font-bold text-sidqly-green-deep uppercase bg-emerald-50 rounded-full border border-emerald-200">
            <ShieldCheck size={14} className="text-sidqly-green-emerald" /> Our Evolution & Mission
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-sidqly-navy tracking-tight mb-4">
            See What Sidqly Has Grown Into
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Built for <strong>Amanah</strong> from day one — visually explore what we build, who we serve, and how every verified step protects dignity.
          </p>
        </div>

        {/* Interactive Tab Selector */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActive(tab.id)}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-bold transition-all cursor-pointer border ${
                active === tab.id
                  ? 'bg-sidqly-green-deep text-white border-sidqly-green-deep shadow-lg'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-sidqly-green-emerald hover:text-sidqly-green-deep'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Active Hero Visual Card */}
        <div className="bg-white rounded-[32px] border border-slate-200 shadow-xl overflow-hidden grid lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 aspect-[16/9] w-full overflow-hidden bg-slate-50">
            <img
              key={item.src}
              src={item.src}
              alt={item.alt}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-center">
            <div className="text-xs font-bold uppercase tracking-[0.18em] text-sidqly-green-emerald mb-2">
              {item.eyebrow}
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-sidqly-navy leading-tight mb-4">
              {item.title}
            </h3>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">{item.caption}</p>
            <div className="grid grid-cols-2 gap-2.5 mb-8">
              {current.highlights.map((h) => (
                <div
                  key={h}
                  className="bg-emerald-50/70 border border-emerald-200/70 rounded-xl px-3 py-2 text-xs font-bold text-sidqly-green-deep"
                >
                  ✓ {h}
                </div>
              ))}
            </div>
            {item.link && (
              <Link
                to={item.link}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-sidqly-green-emerald text-white font-bold hover:bg-sidqly-green-deep transition-all shadow-md"
              >
                {item.linkLabel} <ArrowRight size={18} />
              </Link>
            )}
          </div>
        </div>

        {/* 3-Card Supporting Visual Row */}
        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {(['atiyat-trust', 'field-dignity', 'global-utilities'] as BrandVisualKey[]).map((key) => {
            const v = BRAND_VISUALS[key];
            return (
              <Link
                key={key}
                to={v.link || '/'}
                className="group bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg hover:border-sidqly-green-emerald/50 transition-all flex flex-col"
              >
                <div className="aspect-[16/9] overflow-hidden bg-slate-100">
                  <img
                    src={v.src}
                    alt={v.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-sidqly-green-emerald mb-1.5">
                    {v.eyebrow}
                  </div>
                  <h4 className="text-lg font-extrabold text-sidqly-navy mb-2 group-hover:text-sidqly-green-deep transition-colors">
                    {v.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed flex-1">{v.caption}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
