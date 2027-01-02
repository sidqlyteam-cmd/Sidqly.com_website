import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layout, ShieldCheck, BarChart3, Globe, Sparkles, QrCode, Languages, Scale, Building2, Handshake, BookOpenCheck } from 'lucide-react';
import SEO from '../components/SEO';
import { brand } from '../config/brand';
import TrustPillars from '../components/diagrams/TrustPillars';
import { GrowthStoryShowcase } from '../components/BrandedShowcase';
import OperatingJourney from '../components/diagrams/OperatingJourney';
import { WorkflowVisualizer } from '../components/ui/WorkflowVisualizer';
import ManualPaymentReview from '../components/diagrams/ManualPaymentReview';
import ProofTrustEngine from '../components/diagrams/ProofTrustEngine';
import { modules, solutions } from '../data/solutions_modules';
import {
  generateOrganizationSchema,
  generateWebSiteSchema,
  generateSoftwareAppSchema,
  generateServiceSchema,
  generateFAQSchema
} from '../lib/schema';
import { seoData } from '../data/seo';
import { Search, MapPin, Clock, Calculator, BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import { newsroomData } from '../data/newsroom';

const homeFaqs = [
  {
    question: "What is Sidqly?",
    answer: "Sidqly is an Islamic giving operations platform that helps organizations manage verified donations, manual payment review, proof approval, donor-safe updates, fund separation, and reporting."
  },
  {
    question: "Who is Sidqly built for?",
    answer: "Sidqly is designed for Islamic charities, mosques, NGOs, welfare teams, Zakat committees, Qurbani organizers, and Ramadan operations teams."
  },
  {
    question: "Is Sidqly only for mosques?",
    answer: "No, Sidqly is broader operational software built for any Islamic organization needing to verify giving, protect dignity, and report impact."
  },
  {
    question: "Can Sidqly manage Zakat and Sadaqah separately?",
    answer: "Yes, Sidqly uses logical boundaries so Zakat funds and Sadaqah funds never co-mingle in the tracking database."
  },
  {
    question: "Does Sidqly help with Qurbani operations?",
    answer: "Yes, it tracks orders, vendors, slaughter status, distribution, proof, and donor certificates."
  },
  {
    question: "How does Sidqly protect beneficiary dignity?",
    answer: "Through role-based access and automated face-blurring for recipient photos, ensuring dignity-first proof sharing."
  },
  {
    question: "Can donors receive proof without seeing private recipient details?",
    answer: "Yes. Donor-safe impact updates automatically blur faces and mask personal identifiable information."
  },
  {
    question: "Does Sidqly replace our finance team?",
    answer: "No. Sidqly supports manual payment review where your finance team continues to verify bank transfers directly."
  },
  {
    question: "Can we migrate from WhatsApp and Excel?",
    answer: "Absolutely. Sidqly replaces scattered WhatsApp chats and spreadsheets with one centralized, professional workflow."
  },
  {
    question: "How do we start with Sidqly?",
    answer: "Fill the inquiry form or book a demo, choose your plan, and our team will guide you through the setup and pilot launch."
  }
];

const Home: React.FC = () => {
  const [openFaq, setOpenFaq] = React.useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      generateOrganizationSchema(),
      generateWebSiteSchema(),
      generateSoftwareAppSchema(),
      generateServiceSchema(
        "Sidqly Operating Platform",
        "Verified giving, manual payment review, and proof approval for Islamic organizations.",
        "/"
      ),
      generateFAQSchema(homeFaqs)
    ]
  };

  return (
    <>
      <SEO
        {...seoData.home}
        title="Sidqly | Islamic Giving Operations Platform"
        description="Manage verified giving, Zakat, Sadaqah, Qurbani, donor proof, privacy controls, and board-ready reports with Sidqly."
        schema={schema}
      />

            {/* Top Release Banner */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white text-xs sm:text-sm font-semibold py-2.5 px-4 text-center shadow-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 flex-wrap">
          <span className="bg-white/20 uppercase tracking-widest text-[10px] px-2.5 py-0.5 rounded-full font-bold">New Release</span>
          <span>🚀 Introducing Sidqly 2.0: Cashless Mosque TimeBank, AI Multilingual Khutbahs, 4-Eyes AAOIFI Treasury, and Corporate CSR Matching.</span>
          <Link to="/features" className="underline font-bold hover:text-emerald-100 transition-colors inline-flex items-center gap-1">
            Explore What's New &rarr;
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-emerald-50/40 via-white to-white py-16 sm:py-20 md:py-28 lg:py-32 overflow-hidden border-b border-slate-100">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-sidqly-green-soft via-transparent to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto mb-12 md:mb-16">
            <span className="inline-block px-4 py-1.5 mb-6 md:mb-8 text-[11px] sm:text-xs font-bold tracking-[0.12em] sm:tracking-[0.2em] text-sidqly-green-deep uppercase bg-emerald-50 rounded-full border border-emerald-200/80 shadow-xs max-w-full leading-relaxed">
              International Operating Standard for Amanah
            </span>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-sidqly-navy mb-6 md:mb-8 leading-tight tracking-tight dir-auto max-w-4xl mx-auto text-balance">
              Verified giving. <span className="text-sidqly-green-emerald">Protected dignity. Clear impact.</span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-slate-700 leading-relaxed font-medium mb-6 max-w-3xl mx-auto dir-auto">
              The premium operating platform for Islamic charities. We help organizations manage verified donations, manual payment review, proof approval, donor updates, and board-ready reporting.
            </p>

            <p className="text-sm sm:text-base md:text-lg text-slate-500 leading-relaxed max-w-3xl mx-auto dir-auto">
              Most giving teams do not fail because they lack intention. They struggle because the work is scattered across WhatsApp chats, bank screenshots, Excel sheets, volunteer updates, vendor messages, and donor requests. Sidqly brings these moving parts into one clear workflow, so teams can protect dignity, verify proof, and report impact with confidence.
            </p>
            <div className="mt-6 inline-block bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3 text-xs sm:text-sm text-slate-700 font-medium max-w-2xl mx-auto">
              <strong className="text-sidqly-navy">B2B Business Management SaaS:</strong> Sidqly is strictly a cloud software provider—we never collect, hold, or process charitable donations. Organizations manage their own records and direct bank transfers inside <span className="font-mono text-emerald-800 font-semibold">app.sidqly.com</span>.
            </div>
          </div>

          <div className="max-w-3xl mx-auto mb-16">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xl">
              <h2 className="text-slate-900 font-bold mb-4 text-center text-lg">
                What are you looking for?
              </h2>

              <div className="relative">
                <button
                  onClick={() => {
                    const event = new KeyboardEvent('keydown', {
                      key: 'k',
                      metaKey: true
                    });
                    window.dispatchEvent(event);
                  }}
                  className="w-full bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200 rounded-2xl pl-14 pr-4 py-4 text-base sm:text-lg focus:ring-2 focus:ring-sidqly-green-emerald transition-all text-left flex items-center truncate shadow-xs cursor-pointer"
                >
                  <Search
                    className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 shrink-0"
                    size={24}
                  />
                  <span className="truncate text-gray-500 font-medium">
                    Search Qibla, Namaz timings, Qurbani, Zakat...
                  </span>
                </button>
              </div>

              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {[
                  { name: 'Qibla', path: '/qibla-direction' },
                  { name: 'Namaz Timings', path: '/namaz-timings' },
                  { name: 'Zakat Calculator', path: '/zakat-calculator' },
                  { name: 'Ramadan Planner', path: '/ramadan-planner' },
                  { name: 'Qurbani', path: '/modules/qurbani-management-software' },
                  { name: 'Newsroom', path: '/newsroom' }
                ].map(chip => (
                  <Link
                    key={chip.name}
                    to={chip.path}
                    className="px-3.5 py-1.5 bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-sidqly-green-deep border border-slate-200 rounded-full text-xs font-semibold transition-colors"
                  >
                    {chip.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="text-center">
            <div className="flex flex-col sm:flex-row justify-center gap-6 flex-wrap">
              <Link
                to="/guided-pilot"
                className="bg-sidqly-green-emerald text-white px-10 py-5 rounded-2xl text-xl font-bold hover:bg-sidqly-green-deep transition-all shadow-xl hover:shadow-sidqly-green-emerald/20 text-center"
              >
                Apply for Guided Pilot
              </Link>

              <Link
                to="/purchase#inquiry"
                className="bg-white/10 text-white border border-white/20 px-10 py-5 rounded-2xl text-xl font-bold hover:bg-white/20 transition-all backdrop-blur-sm text-center"
              >
                Organization Inquiry
              </Link>

              <Link
                to="/request-organization"
                className="bg-transparent text-sidqly-gold border border-sidqly-gold/30 px-10 py-5 rounded-2xl text-xl font-bold hover:bg-sidqly-gold/10 transition-all text-center"
              >
                Request Your Organization
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Visual Story: What We Grew Into, Who We Serve, How We Serve */}
      <GrowthStoryShowcase />

      {/* What We've Built for You: Sidqly 2.0 Feature Pillars */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 mb-4 text-xs font-bold text-emerald-800 uppercase bg-emerald-50 rounded-full border border-emerald-200 shadow-xs">
              <Sparkles size={14} className="text-emerald-600" /> What We've Built in Sidqly 2.0
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
              Built for Transparency. Designed for Dignity.
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-medium">
              We've transformed Sidqly from a donation tracker into a complete <strong>Amanah Operating System</strong>. 100% digital cloud software built to empower your mosque, donors, and charity.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 hover:shadow-md hover:border-emerald-300 transition-all flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold mb-6">
                  <Handshake size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-emerald-700 transition-colors">
                  Mosque Khidmah TimeBank
                </h3>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-3">Cashless Skill Barter</p>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  An interest-free, moneyless exchange where every worshipper’s time is valued equally: <strong>1 hour of service = 1 TimeBank credit</strong>. Exchange tutoring, repairs, and community care with zero financial strain.
                </p>
              </div>
              <Link to="/modules/khidmah-timebank" className="text-emerald-700 font-bold text-sm inline-flex items-center gap-1 hover:gap-2 transition-all">
                Learn about TimeBank &rarr;
              </Link>
            </div>

            {/* Card 2 */}
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 hover:shadow-md hover:border-emerald-300 transition-all flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold mb-6">
                  <Languages size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-emerald-700 transition-colors">
                  Live AI Khutbah Reader
                </h3>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-3">Gemini AI Multilingual</p>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  Real-time synchronized translation of Friday Jumu'ah sermons into 6 languages (Urdu, French, Arabic, Turkish, Bengali, Somali) on smartphones with zero login and zero hardware headsets.
                </p>
              </div>
              <Link to="/modules/ai-khutbah-reader" className="text-emerald-700 font-bold text-sm inline-flex items-center gap-1 hover:gap-2 transition-all">
                Explore Khutbah AI &rarr;
              </Link>
            </div>

            {/* Card 3 */}
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 hover:shadow-md hover:border-emerald-300 transition-all flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold mb-6">
                  <Scale size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-emerald-700 transition-colors">
                  4-Eyes AAOIFI Treasury
                </h3>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-3">Partitioned Zakat Ledger</p>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  Strict dual-signature authorization (*Maker-Checker* principle) meeting AAOIFI Shariah governance standards. Zakat is mathematically partitioned so it is never co-mingled with mosque operating costs.
                </p>
              </div>
              <Link to="/modules/aaoifi-treasury-ledger" className="text-emerald-700 font-bold text-sm inline-flex items-center gap-1 hover:gap-2 transition-all">
                Inspect Treasury Ledger &rarr;
              </Link>
            </div>

            {/* Card 4 */}
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 hover:shadow-md hover:border-emerald-300 transition-all flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold mb-6">
                  <QrCode size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-emerald-700 transition-colors">
                  Dignity Aid QR Vouchers
                </h3>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-3">Zero-Exposure Family Relief</p>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  Vulnerable families apply confidentially and receive digital QR vouchers on their phones, redeemable at local partner halal grocers and pharmacies with zero public exposure and 100% facial privacy.
                </p>
              </div>
              <Link to="/modules/dignity-qr-vouchers" className="text-emerald-700 font-bold text-sm inline-flex items-center gap-1 hover:gap-2 transition-all">
                Discover Dignity Vouchers &rarr;
              </Link>
            </div>

            {/* Card 5 */}
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 hover:shadow-md hover:border-emerald-300 transition-all flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold mb-6">
                  <Building2 size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-emerald-700 transition-colors">
                  Corporate CSR Matching
                </h3>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-3">B2B Giving & Tax Portal</p>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  Connect Muslim-owned businesses directly to your campaigns with automated 1:1 or 2:1 employee match caps, instant B2B tax certificates, and executive board impact packs.
                </p>
              </div>
              <Link to="/modules/corporate-csr-matching" className="text-emerald-700 font-bold text-sm inline-flex items-center gap-1 hover:gap-2 transition-all">
                View Corporate Portal &rarr;
              </Link>
            </div>

            {/* Card 6 */}
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 hover:shadow-md hover:border-emerald-300 transition-all flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold mb-6">
                  <BookOpenCheck size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-emerald-700 transition-colors">
                  Maktaba Digital Library
                </h3>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-3">Quiet Study & Book Lending</p>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  Transform the mosque into an active intellectual center with searchable digital book catalogs, barcode mobile checkouts, and quiet study carrel bookings with automated Wi-Fi passes.
                </p>
              </div>
              <Link to="/modules/maktaba-library-desk" className="text-emerald-700 font-bold text-sm inline-flex items-center gap-1 hover:gap-2 transition-all">
                Explore Maktaba Desk &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Latest from Sidqly / Newsroom Teaser */}
      <section className="py-24 bg-sidqly-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-sidqly-navy">
                Latest from Sidqly
              </h2>
              <p className="text-gray-600 mt-2">
                Updates, operational guides, and press releases.
              </p>
            </div>

            <Link
              to="/newsroom"
              className="font-bold text-sidqly-green-deep flex items-center gap-2 hover:underline"
            >
              View all news <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {newsroomData.slice(0, 3).map((item) => (
              <Link
                key={item.id}
                to={item.category === 'Press Release' ? '/press-releases' : '/newsroom'}
                className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:border-sidqly-green-emerald transition-all group"
              >
                <span className="text-xs font-bold text-sidqly-green-deep uppercase tracking-wider bg-sidqly-green-soft/30 px-3 py-1 rounded-full mb-4 inline-block">
                  {item.category}
                </span>

                <h3 className="text-lg font-bold text-sidqly-navy mb-2 group-hover:text-sidqly-green-deep transition-colors line-clamp-2">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-500 line-clamp-3 mb-4">
                  {item.summary}
                </p>

                <span className="text-sm font-bold text-gray-400 group-hover:text-sidqly-green-emerald transition-colors flex items-center gap-1">
                  Read more <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Islamic Tools for Giving Teams */}
      <section className="py-24 bg-white border-y border-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-extrabold text-sidqly-navy mb-4">
              Islamic Tools for Giving Teams
            </h2>
            <p className="text-gray-600 text-lg">
              Integrated utilities to help mosques and charities plan distributions, coordinate with local times, and manage Zakat planning securely.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link
              to="/namaz-timings"
              className="bg-sidqly-ivory p-6 rounded-2xl border border-gray-100 hover:border-sidqly-green-emerald hover:shadow-md transition-all text-center group"
            >
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto mb-4 text-sidqly-green-deep group-hover:bg-sidqly-green-emerald group-hover:text-white transition-colors shadow-sm">
                <Clock size={24} />
              </div>
              <h3 className="font-bold text-sidqly-navy mb-2">Namaz Timings</h3>
              <p className="text-xs text-gray-500">
                Calculate local prayer times for operational planning.
              </p>
            </Link>

            <Link
              to="/qibla-direction"
              className="bg-sidqly-ivory p-6 rounded-2xl border border-gray-100 hover:border-sidqly-green-emerald hover:shadow-md transition-all text-center group"
            >
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto mb-4 text-sidqly-green-deep group-hover:bg-sidqly-green-emerald group-hover:text-white transition-colors shadow-sm">
                <MapPin size={24} />
              </div>
              <h3 className="font-bold text-sidqly-navy mb-2">Qibla Compass</h3>
              <p className="text-xs text-gray-500">
                Determine direction for site logistics and prayer areas.
              </p>
            </Link>

            <Link
              to="/zakat-calculator"
              className="bg-sidqly-ivory p-6 rounded-2xl border border-gray-100 hover:border-sidqly-green-emerald hover:shadow-md transition-all text-center group"
            >
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto mb-4 text-sidqly-green-deep group-hover:bg-sidqly-green-emerald group-hover:text-white transition-colors shadow-sm">
                <Calculator size={24} />
              </div>
              <h3 className="font-bold text-sidqly-navy mb-2">Zakat Calculator</h3>
              <p className="text-xs text-gray-500">
                Plan Zakat estimates with manual nisab controls.
              </p>
            </Link>

            <Link
              to="/resources/eid-giving"
              className="bg-sidqly-ivory p-6 rounded-2xl border border-gray-100 hover:border-sidqly-green-emerald hover:shadow-md transition-all text-center group"
            >
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto mb-4 text-sidqly-green-deep group-hover:bg-sidqly-green-emerald group-hover:text-white transition-colors shadow-sm">
                <BookOpen size={24} />
              </div>
              <h3 className="font-bold text-sidqly-navy mb-2">Seasonal Guides</h3>
              <p className="text-xs text-gray-500">
                Checklists for Ramadan, Qurbani, and Eid workflows.
              </p>
            </Link>
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/islamic-utilities"
              className="inline-flex items-center gap-2 text-sidqly-green-deep font-bold hover:underline"
            >
              View all Islamic Utilities <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* What Sidqly Replaces */}
      <section className="py-24 bg-white border-t border-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="bg-red-50 p-10 rounded-[40px] border border-red-100">
              <h3 className="text-2xl font-bold text-red-900 mb-8 flex items-center gap-3">
                <span className="w-10 h-10 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-lg font-bold">
                  ✕
                </span>
                What Sidqly Replaces
              </h3>

              <ul className="space-y-6">
                {[
                  "Messy WhatsApp groups for field coordination",
                  "Scattered Excel sheets for donation tracking",
                  "Manual certificate creation taking hours of staff time",
                  "Lack of clear audit trails for Zakat fund separation",
                  "Dignity risks with un-blurred recipient photos",
                  "Stressful, week-long manual board reporting"
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-4 text-red-700 font-medium"
                  >
                    <span className="mt-1 text-red-400">✕</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-sidqly-green-soft/20 p-10 rounded-[40px] border border-sidqly-green-soft/50 shadow-xl ring-8 ring-white">
              <h3 className="text-2xl font-bold text-sidqly-green-deep mb-8 flex items-center gap-3">
                <span className="w-10 h-10 bg-sidqly-green-emerald text-white rounded-full flex items-center justify-center text-lg font-bold">
                  ✓
                </span>
                With Sidqly
              </h3>

              <ul className="space-y-6">
                {[
                  "Centralized Field Proof & Verification Engine",
                  "Real-time Manual Payment Review Workflow",
                  "Automated, Branded Donor Documents",
                  "Strict, Logical Zakat Fund Separation",
                  "Dignity-Safe, Approved Proof Controls",
                  "Professional Board-Ready Reports in Seconds"
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-4 text-sidqly-green-deep font-bold"
                  >
                    <span className="mt-1 text-sidqly-green-emerald">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Who it is for */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-sidqly-navy mb-4">
              Who Sidqly is For
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto italic">
              A premium platform built for organizations that value operational integrity.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {solutions.slice(0, 10).map((sol) => (
              <Link
                key={sol.slug}
                to={`/solutions/${sol.slug}`}
                className="p-6 bg-sidqly-ivory rounded-3xl border border-gray-100 hover:border-sidqly-green-soft transition-all text-center group"
              >
                <div className="text-sidqly-navy font-bold text-sm group-hover:text-sidqly-green-emerald transition-colors">
                  {sol.title}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Operating Journey */}
      <section className="py-24 bg-sidqly-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-sidqly-navy mb-6">
              The Operating Journey
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Sidqly transforms fragmented manual processes into a professional end-to-end giving lifecycle.
            </p>
          </div>

          <div className="mb-16">
            <WorkflowVisualizer initialWorkflowId="donation-lifecycle" />
          </div>

          <OperatingJourney />

          <div className="mt-20 text-center">
            <Link
              to="/how-it-works"
              className="inline-flex items-center gap-2 bg-sidqly-green-deep text-white px-8 py-4 rounded-xl font-bold hover:shadow-lg transition-all hover:-translate-y-1"
            >
              Learn how it works <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-sidqly-green-emerald mb-4">
            A Better Approach
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed font-medium">
            Giving often starts with good intention, but the work after that can become scattered. A donor may ask, "Was my contribution received?" while a team member is still searching payment screenshots. Sidqly helps teams connect these steps into one clearer operating flow.
          </p>
        </div>
      </section>

      {/* 18 Modules */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-sidqly-navy mb-4">
              18 Sidqly Operating Modules
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Specialized tools that work together to professionalize your entire mission.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {modules.map((mod) => (
              <Link
                key={mod.slug}
                to={`/modules/${mod.slug}`}
                className="p-6 bg-sidqly-ivory rounded-2xl border border-gray-50 hover:border-sidqly-green-soft hover:shadow-lg transition-all group hover:-translate-y-1"
              >
                <h4 className="font-bold text-sidqly-navy text-sm mb-2 group-hover:text-sidqly-green-emerald transition-colors">
                  {mod.title}
                </h4>
                <p className="text-[10px] text-gray-500 leading-relaxed">
                  {mod.desc}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Review Section */}
      <section className="py-24 bg-slate-50 text-slate-900 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-extrabold text-sidqly-navy mb-8 leading-tight">
                Human review is built into the workflow.
              </h2>

              <p className="text-xl text-sidqly-green-deep font-semibold mb-12 leading-relaxed">
                We don't believe in automatic financial or religious rulings. Sidqly provides the gates for your team to verify every payment and distribution manually.
              </p>

              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row gap-4 items-start">
                  <ShieldCheck className="text-sidqly-green-emerald flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-lg mb-1">
                      Payment Verification
                    </h4>
                    <p className="text-sm text-gray-400">
                      Manual review of bank transfers and screenshots to prevent reporting errors.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 items-start">
                  <ShieldCheck className="text-sidqly-green-emerald flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-lg mb-1">
                      Proof Approval
                    </h4>
                    <p className="text-sm text-gray-400">
                      Multi-stage field evidence verification before any update is shared with donors.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <ManualPaymentReview />
              <ProofTrustEngine />
            </div>
          </div>
        </div>
      </section>

      {/* Start with your role */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-sidqly-navy mb-6">
              Start with your role
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              See how Sidqly’s verified workflows solve your specific operational challenges.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link
              to="/use-cases/mosques"
              className="p-8 rounded-2xl bg-sidqly-ivory border border-gray-100 hover:border-sidqly-green-soft hover:shadow-xl transition-all group"
            >
              <h3 className="text-xl font-bold text-sidqly-navy mb-2 group-hover:text-sidqly-green-deep">
                I manage a mosque
              </h3>
              <p className="text-gray-600 text-sm">
                Donation management and Zakat tracking.
              </p>
            </Link>

            <Link
              to="/use-cases/islamic-charities"
              className="p-8 rounded-2xl bg-sidqly-ivory border border-gray-100 hover:border-sidqly-green-soft hover:shadow-xl transition-all group"
            >
              <h3 className="text-xl font-bold text-sidqly-navy mb-2 group-hover:text-sidqly-green-deep">
                I run an Islamic charity
              </h3>
              <p className="text-gray-600 text-sm">
                Professional charity operations and donor-safe proof.
              </p>
            </Link>

            <Link
              to="/use-cases/qurbani-organizers"
              className="p-8 rounded-2xl bg-sidqly-ivory border border-gray-100 hover:border-sidqly-green-soft hover:shadow-xl transition-all group"
            >
              <h3 className="text-xl font-bold text-sidqly-navy mb-2 group-hover:text-sidqly-green-deep">
                I organize Qurbani
              </h3>
              <p className="text-gray-600 text-sm">
                Share tracking, vendor assignment, and certificates.
              </p>
            </Link>

            <Link
              to="/use-cases/ramadan-ration-teams"
              className="p-8 rounded-2xl bg-sidqly-ivory border border-gray-100 hover:border-sidqly-green-soft hover:shadow-xl transition-all group"
            >
              <h3 className="text-xl font-bold text-sidqly-navy mb-2 group-hover:text-sidqly-green-deep">
                I manage Ramadan rations
              </h3>
              <p className="text-gray-600 text-sm">
                Distribution tracking and donor-safe updates.
              </p>
            </Link>

            <Link
              to="/use-cases/sadaqah-campaign-teams"
              className="p-8 rounded-2xl bg-sidqly-ivory border border-gray-100 hover:border-sidqly-green-soft hover:shadow-xl transition-all group"
            >
              <h3 className="text-xl font-bold text-sidqly-navy mb-2 group-hover:text-sidqly-green-deep">
                I handle Zakat/Sadqa campaigns
              </h3>
              <p className="text-gray-600 text-sm">
                Campaign tracking and fund separation.
              </p>
            </Link>

            <Link
              to="/use-cases/donors"
              className="p-8 rounded-2xl bg-sidqly-ivory border border-gray-100 hover:border-sidqly-green-soft hover:shadow-xl transition-all group"
            >
              <h3 className="text-xl font-bold text-sidqly-navy mb-2 group-hover:text-sidqly-green-deep">
                I am a donor
              </h3>
              <p className="text-gray-600 text-sm">
                Verified giving updates and receipts.
              </p>
            </Link>

            <Link
              to="/use-cases/volunteers"
              className="p-8 rounded-2xl bg-sidqly-ivory border border-gray-100 hover:border-sidqly-green-soft hover:shadow-xl transition-all group"
            >
              <h3 className="text-xl font-bold text-sidqly-navy mb-2 group-hover:text-sidqly-green-deep">
                I am a volunteer
              </h3>
              <p className="text-gray-600 text-sm">
                Task assignment and field proof upload.
              </p>
            </Link>

            <Link
              to="/use-cases/vendors"
              className="p-8 rounded-2xl bg-sidqly-ivory border border-gray-100 hover:border-sidqly-green-soft hover:shadow-xl transition-all group"
            >
              <h3 className="text-xl font-bold text-sidqly-navy mb-2 group-hover:text-sidqly-green-deep">
                I am a vendor
              </h3>
              <p className="text-gray-600 text-sm">
                Fulfillment tracking and proof upload.
              </p>
            </Link>

            <Link
              to="/use-cases/corporate-sponsors"
              className="p-8 rounded-2xl bg-sidqly-ivory border border-gray-100 hover:border-sidqly-green-soft hover:shadow-xl transition-all group"
            >
              <h3 className="text-xl font-bold text-sidqly-navy mb-2 group-hover:text-sidqly-green-deep">
                I am a corporate sponsor
              </h3>
              <p className="text-gray-600 text-sm">
                Board-ready, audit-compliant charity reports.
              </p>
            </Link>
          </div>

          <div className="text-center mt-12">
            <Link
              to="/use-cases"
              className="inline-flex items-center gap-2 text-sidqly-green-deep font-bold hover:underline"
            >
              View all use cases <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Sidqly searches */}
      <section className="py-12 bg-sidqly-ivory border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center items-center gap-4 text-sm">
            <span className="font-bold text-gray-500 mr-2">
              Popular searches:
            </span>

            <Link
              to="/resources/qurbani-operations"
              className="bg-white px-4 py-2 rounded-full border border-gray-200 text-sidqly-navy hover:border-sidqly-green-soft transition-colors"
            >
              Qurbani
            </Link>

            <Link
              to="/resources/ramadan-giving"
              className="bg-white px-4 py-2 rounded-full border border-gray-200 text-sidqly-navy hover:border-sidqly-green-soft transition-colors"
            >
              Ramadan
            </Link>

            <Link
              to="/use-cases/zakat-committees"
              className="bg-white px-4 py-2 rounded-full border border-gray-200 text-sidqly-navy hover:border-sidqly-green-soft transition-colors"
            >
              Zakat
            </Link>

            <Link
              to="/resources/sadqa-fitr"
              className="bg-white px-4 py-2 rounded-full border border-gray-200 text-sidqly-navy hover:border-sidqly-green-soft transition-colors"
            >
              Sadqa Fitr
            </Link>

            <Link
              to="/qibla-direction"
              className="bg-white px-4 py-2 rounded-full border border-gray-200 text-sidqly-navy hover:border-sidqly-green-soft transition-colors"
            >
              Qibla
            </Link>

            <Link
              to="/islamic-calendar"
              className="bg-white px-4 py-2 rounded-full border border-gray-200 text-sidqly-navy hover:border-sidqly-green-soft transition-colors"
            >
              Islamic Calendar
            </Link>

            <Link
              to="/compare/verified-giving"
              className="bg-white px-4 py-2 rounded-full border border-gray-200 text-sidqly-navy hover:border-sidqly-green-soft transition-colors"
            >
              Donor-Safe Proof
            </Link>

            <Link
              to="/compare/manual-payment-review"
              className="bg-white px-4 py-2 rounded-full border border-gray-200 text-sidqly-navy hover:border-sidqly-green-soft transition-colors"
            >
              Manual Payment Review
            </Link>

            <Link
              to="/compare/corporate-reporting"
              className="bg-white px-4 py-2 rounded-full border border-gray-200 text-sidqly-navy hover:border-sidqly-green-soft transition-colors"
            >
              Corporate Reports
            </Link>
          </div>
        </div>
      </section>

      {/* Islamic tools for giving teams & Seasonal guides */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-extrabold text-sidqly-navy mb-4">
                Islamic tools for giving teams
              </h2>

              <p className="text-gray-600 mb-8">
                Plan Ramadan, Qurbani, Sadqa, Zakat, Hajj-linked giving, Qibla direction, Hijri date awareness, and weather-aware distribution with practical tools built for Islamic charity operations.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                <Link
                  to="/islamic-calendar"
                  className="p-6 rounded-2xl bg-sidqly-ivory border border-gray-100 hover:border-sidqly-green-soft transition-colors group"
                >
                  <h4 className="font-bold text-sidqly-navy group-hover:text-sidqly-green-deep">
                    Islamic Calendar
                  </h4>
                  <p className="text-sm text-gray-500 mt-2">
                    Hijri dates for operations.
                  </p>
                </Link>

                <Link
                  to="/qibla-direction"
                  className="p-6 rounded-2xl bg-sidqly-ivory border border-gray-100 hover:border-sidqly-green-soft transition-colors group"
                >
                  <h4 className="font-bold text-sidqly-navy group-hover:text-sidqly-green-deep">
                    Qibla Direction
                  </h4>
                  <p className="text-sm text-gray-500 mt-2">
                    Logistics compass.
                  </p>
                </Link>

                <Link
                  to="/hajj-countdown"
                  className="p-6 rounded-2xl bg-sidqly-ivory border border-gray-100 hover:border-sidqly-green-soft transition-colors group"
                >
                  <h4 className="font-bold text-sidqly-navy group-hover:text-sidqly-green-deep">
                    Hajj Countdown
                  </h4>
                  <p className="text-sm text-gray-500 mt-2">
                    Dhul Hijjah prep.
                  </p>
                </Link>

                <Link
                  to="/ramadan-planner"
                  className="p-6 rounded-2xl bg-sidqly-ivory border border-gray-100 hover:border-sidqly-green-soft transition-colors group"
                >
                  <h4 className="font-bold text-sidqly-navy group-hover:text-sidqly-green-deep">
                    Ramadan Planner
                  </h4>
                  <p className="text-sm text-gray-500 mt-2">
                    Iftar tracking checklists.
                  </p>
                </Link>

                <Link
                  to="/eid-qurbani-planner"
                  className="p-6 rounded-2xl bg-sidqly-ivory border border-gray-100 hover:border-sidqly-green-soft transition-colors group"
                >
                  <h4 className="font-bold text-sidqly-navy group-hover:text-sidqly-green-deep">
                    Eid/Qurbani Planner
                  </h4>
                  <p className="text-sm text-gray-500 mt-2">
                    Share and slaughter guides.
                  </p>
                </Link>

                <Link
                  to="/sadqa-zakat-planner"
                  className="p-6 rounded-2xl bg-sidqly-ivory border border-gray-100 hover:border-sidqly-green-soft transition-colors group"
                >
                  <h4 className="font-bold text-sidqly-navy group-hover:text-sidqly-green-deep">
                    Sadqa/Zakat Planner
                  </h4>
                  <p className="text-sm text-gray-500 mt-2">
                    Fund separation guides.
                  </p>
                </Link>

                <Link
                  to="/islamic-glossary"
                  className="p-6 rounded-2xl bg-sidqly-ivory border border-gray-100 hover:border-sidqly-green-soft transition-colors group sm:col-span-2"
                >
                  <h4 className="font-bold text-sidqly-navy group-hover:text-sidqly-green-deep">
                    Islamic Glossary
                  </h4>
                  <p className="text-sm text-gray-500 mt-2">
                    Key operational terms defined.
                  </p>
                </Link>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/islamic-utilities"
                  className="bg-sidqly-green-deep text-white px-6 py-3 rounded-xl font-bold hover:shadow-lg transition-all"
                >
                  Explore Islamic Tools
                </Link>

                <Link
                  to="/resources"
                  className="bg-sidqly-ivory text-sidqly-navy border border-gray-200 px-6 py-3 rounded-xl font-bold hover:bg-gray-50 transition-all"
                >
                  View Resources
                </Link>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-extrabold text-sidqly-navy mb-8">
                Seasonal giving guides
              </h2>

              <div className="space-y-4">
                <Link
                  to="/resources/eid-giving"
                  className="block p-6 rounded-2xl bg-white border border-slate-200 hover:border-sidqly-green-emerald hover:shadow-lg text-slate-900 transition-all group"
                >
                  <div className="flex justify-between items-center">
                    <h4 className="font-bold text-lg">Eid Giving Guide</h4>
                    <ArrowRight size={20} className="text-sidqly-gold" />
                  </div>
                  <p className="text-sm text-gray-400 mt-2">
                    Manage Eid giving and community campaigns.
                  </p>
                </Link>

                <Link
                  to="/resources/qurbani-operations"
                  className="block p-6 rounded-2xl bg-white border border-slate-200 hover:border-sidqly-green-emerald hover:shadow-lg text-slate-900 transition-all group"
                >
                  <div className="flex justify-between items-center">
                    <h4 className="font-bold text-lg">
                      Qurbani Operations Guide
                    </h4>
                    <ArrowRight size={20} className="text-sidqly-gold" />
                  </div>
                  <p className="text-sm text-gray-400 mt-2">
                    Vendor assignments, proof, and certificates.
                  </p>
                </Link>

                <Link
                  to="/resources/ramadan-giving"
                  className="block p-6 rounded-2xl bg-white border border-slate-200 hover:border-sidqly-green-emerald hover:shadow-lg text-slate-900 transition-all group"
                >
                  <div className="flex justify-between items-center">
                    <h4 className="font-bold text-lg">
                      Ramadan Giving Guide
                    </h4>
                    <ArrowRight size={20} className="text-sidqly-gold" />
                  </div>
                  <p className="text-sm text-gray-400 mt-2">
                    Iftar support and ration pack workflows.
                  </p>
                </Link>

                <Link
                  to="/resources/sadqa-fitr"
                  className="block p-6 rounded-2xl bg-white border border-slate-200 hover:border-sidqly-green-emerald hover:shadow-lg text-slate-900 transition-all group"
                >
                  <div className="flex justify-between items-center">
                    <h4 className="font-bold text-lg">
                      Sadqa Fitr & Sadaqah
                    </h4>
                    <ArrowRight size={20} className="text-sidqly-gold" />
                  </div>
                  <p className="text-sm text-gray-400 mt-2">
                    Manage campaigns and family support.
                  </p>
                </Link>

                <Link
                  to="/resources/aqiqa-charity-workflow"
                  className="block p-6 rounded-2xl bg-white border border-slate-200 hover:border-sidqly-green-emerald hover:shadow-lg text-slate-900 transition-all group"
                >
                  <div className="flex justify-between items-center">
                    <h4 className="font-bold text-lg">
                      Aqiqa Workflow
                    </h4>
                    <ArrowRight size={20} className="text-sidqly-gold" />
                  </div>
                  <p className="text-sm text-gray-400 mt-2">
                    Charity requests and vendor fulfillment.
                  </p>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Pillars */}
      <section className="py-24 bg-sidqly-ivory border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-sidqly-navy mb-4">
              Foundation of Trust
            </h2>

            <p className="text-gray-600 italic mb-6">
              Built on Amanah, Protected with Technology.
            </p>

            <div className="max-w-3xl mx-auto text-left space-y-6 text-gray-700 font-medium text-lg leading-relaxed mb-8">
              <p className="text-center font-bold text-sidqly-navy text-xl">
                What is Sidqly?
              </p>

              <p>
                Sidqly is a specialized, remote SaaS operating platform built for modern Islamic charities, mosques, and Zakat committees. We provide the backend administrative software to organize campaigns, verify payment proof, protect recipient dignity, and compile board-ready reports.
              </p>

              <p>
                Our operational model is inspired by the ethical values of **Sadaqah**, focusing on complete transparency, verifiable accountability, and recipient dignity:
              </p>

              <ul className="list-disc pl-6 space-y-2 font-semibold text-sidqly-navy">
                <li>
                  <strong>Transparency:</strong> Connects every donation directly to its field delivery task and fulfillment partner.
                </li>
                <li>
                  <strong>Accountability:</strong> Enforces immutable manual verification logs for finance and field reviewer teams.
                </li>
                <li>
                  <strong>Recipient Dignity:</strong> Anonymizes and blurs sensitive beneficiary faces in field photos automatically before sharing.
                </li>
              </ul>

              <p className="text-xs text-gray-500 italic bg-white p-4 rounded-xl border border-gray-100 text-center font-medium">
                <strong>Administrative Boundary:</strong> Sidqly is pure SaaS software and does not hold funds, process transactions directly, or act as a religious Shariah authority.
              </p>
            </div>
          </div>

          <TrustPillars />
        </div>
      </section>

      {/* International Readiness */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sidqly-green-soft/30 text-sidqly-green-deep text-xs font-bold uppercase tracking-widest mb-8">
            <Globe size={14} /> Global Operations
          </div>

          <h2 className="text-3xl md:text-5xl font-bold text-sidqly-navy mb-8">
            International Islamic Operations
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-16 leading-relaxed">
            Sidqly is designed for Islamic organizations across different regions that need structured workflows, clear reports, donor-safe proof, and dignity-first operations.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4">
            {[
              'united-kingdom',
              'europe',
              'north-america',
              'canada',
              'gulf-mena',
              'south-asia'
            ].map((r) => (
              <Link
                key={r}
                to={`/regions/${r}`}
                className="bg-sidqly-ivory px-6 py-3 rounded-full border border-gray-100 text-sidqly-navy font-bold text-sm hover:border-sidqly-green-soft transition-all"
              >
                {r
                  .replace(/-/g, ' ')
                  .replace(/\b\w/g, l => l.toUpperCase())}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Seasonal Guides Section */}
      <section className="py-24 bg-sidqly-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold text-sidqly-navy tracking-tight mb-6">
            Prepare for Peak Giving Seasons
          </h2>

          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Explore our operational guides for Ramadan, Qurbani, and Zakat to ensure your organization is ready to handle high-volume giving with dignity.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/resources/ramadan-giving"
              className="bg-white border-2 border-sidqly-green-soft text-sidqly-green-deep px-8 py-3 rounded-xl font-bold hover:bg-sidqly-green-soft transition-all"
            >
              Ramadan Operations Guide
            </Link>

            <Link
              to="/resources/qurbani-operations"
              className="bg-white border-2 border-sidqly-green-soft text-sidqly-green-deep px-8 py-3 rounded-xl font-bold hover:bg-sidqly-green-soft transition-all"
            >
              Qurbani Workflow Guide
            </Link>

            <Link
              to="/resources/sadqa-fitr"
              className="bg-white border-2 border-sidqly-green-soft text-sidqly-green-deep px-8 py-3 rounded-xl font-bold hover:bg-sidqly-green-soft transition-all"
            >
              Sadqa Fitr Workflows
            </Link>

            <Link
              to="/resources/eid-giving"
              className="bg-white border-2 border-sidqly-green-soft text-sidqly-green-deep px-8 py-3 rounded-xl font-bold hover:bg-sidqly-green-soft transition-all"
            >
              Eid Giving Guide
            </Link>

            <Link
              to="/modules"
              className="bg-sidqly-green-emerald text-white px-8 py-3 rounded-xl font-bold hover:shadow-lg transition-all"
            >
              View All Modules
            </Link>
          </div>
        </div>
      </section>

      {/* Internal SEO Links Section */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-sidqly-navy mb-12">
            Explore Sidqly Platform Links
          </h2>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/features"
              className="text-sidqly-navy font-bold underline hover:text-sidqly-green-deep"
            >
              Features
            </Link>
            <span className="text-gray-300">|</span>

            <Link
              to="/pricing"
              className="text-sidqly-navy font-bold underline hover:text-sidqly-green-deep"
            >
              Pricing
            </Link>
            <span className="text-gray-300">|</span>

            <Link
              to="/purchase"
              className="text-sidqly-navy font-bold underline hover:text-sidqly-green-deep"
            >
              Purchase
            </Link>
            <span className="text-gray-300">|</span>

            <Link
              to="/use-cases/qurbani-organizers"
              className="text-sidqly-navy font-bold underline hover:text-sidqly-green-deep"
            >
              Qurbani Organizers
            </Link>
            <span className="text-gray-300">|</span>

            <Link
              to="/modules/manual-payment-review"
              className="text-sidqly-navy font-bold underline hover:text-sidqly-green-deep"
            >
              Manual Payment Review
            </Link>
            <span className="text-gray-300">|</span>

            <Link
              to="/modules/proof-trust-engine"
              className="text-sidqly-navy font-bold underline hover:text-sidqly-green-deep"
            >
              Proof Trust Engine
            </Link>
            <span className="text-gray-300">|</span>

            <Link
              to="/modules/zakat-fund-separation"
              className="text-sidqly-navy font-bold underline hover:text-sidqly-green-deep"
            >
              Zakat Fund Separation
            </Link>
            <span className="text-gray-300">|</span>

            <Link
              to="/modules/reports-board-packs"
              className="text-sidqly-navy font-bold underline hover:text-sidqly-green-deep"
            >
              Reports & Board Packs
            </Link>
            <span className="text-gray-300">|</span>

            <Link
              to="/blog/ramadan-and-zakat-operations-in-south-asia"
              className="text-sidqly-navy font-bold underline hover:text-sidqly-green-deep"
            >
              Zakat Operations
            </Link>
            <span className="text-gray-300">|</span>

            <Link
              to="/compare/mosque-website"
              className="text-sidqly-navy font-bold underline hover:text-sidqly-green-deep"
            >
              Compare Mosque Website
            </Link>
            <span className="text-gray-300">|</span>

            <Link
              to="/contact"
              className="text-sidqly-navy font-bold underline hover:text-sidqly-green-deep"
            >
              Contact
            </Link>
            <span className="text-gray-300">|</span>

            <Link
              to="/book-demo"
              className="text-sidqly-navy font-bold underline hover:text-sidqly-green-deep"
            >
              Organization Inquiry
            </Link>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-24 bg-sidqly-ivory border-t border-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-sidqly-navy mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600">
              Common questions about the Sidqly platform and our approach to giving operations.
            </p>
          </div>

          <div className="space-y-4">
            {homeFaqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
              >
                <button
                  className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                  onClick={() => toggleFaq(index)}
                >
                  <span className="font-bold text-sidqly-navy pr-8">
                    {faq.question}
                  </span>

                  {openFaq === index ? (
                    <ChevronUp
                      className="text-sidqly-green-emerald flex-shrink-0"
                      size={20}
                    />
                  ) : (
                    <ChevronDown
                      className="text-gray-400 flex-shrink-0"
                      size={20}
                    />
                  )}
                </button>

                {openFaq === index && (
                  <div className="px-6 pb-5 pt-0">
                    <p className="text-gray-600 leading-relaxed text-sm">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ICP, Revert Support & AI + E-E-A-T Trust Section */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
              Built for Islamic Organizations &amp; Revert Care
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-sidqly-navy mb-4">
              From 1 mosque to 10+ branches—including AI for New Muslims &amp; Reverts
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Whether you operate a single masjid ($29/mo), 3 regional branches ($99/mo), or 10+ foundation entities ($199/mo), Sidqly keeps donor records unlimited while powering every core community workflow.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            <div className="bg-sidqly-ivory p-7 rounded-3xl border border-slate-200/70">
              <h3 className="text-lg font-bold text-sidqly-navy mb-2">New Muslims &amp; Reverts (AI-Assisted Care)</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Welcome reverts with <strong>AI live multilingual Khutbah translation</strong> so every new Muslim understands Friday sermons in their native language, private Shahadah mentorship &amp; onboarding logs, and <strong>AI dignity-safe face-blurring</strong> on confidential welfare or Zakat support cases.
              </p>
            </div>
            <div className="bg-sidqly-ivory p-7 rounded-3xl border border-slate-200/70">
              <h3 className="text-lg font-bold text-sidqly-navy mb-2">Multi-Org Workspaces (1 to 10+ Orgs)</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Start with <strong>1 workspace</strong> on Starter ($29/mo), scale to <strong>3 workspaces</strong> on Growth ($99/mo) or <strong>10 workspaces</strong> on Premium ($199/mo), or add extra branches anytime (+$19/mo) with isolated subdomains, ledgers, and bank payouts.
              </p>
            </div>
            <div className="bg-sidqly-ivory p-7 rounded-3xl border border-slate-200/70">
              <h3 className="text-lg font-bold text-sidqly-navy mb-2">Verified Governance &amp; E-E-A-T Standards</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Designed around real masjid treasury practice: AAOIFI-aligned Zakat vs. Sadaqah separation, 4-eyes manual bank-transfer review, named staff audit logs (3 / 10 / 30 seats), and transparent SaaS boundaries under your local scholars and board.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-sidqly-green-deep text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-6xl font-extrabold mb-8">
            Ready to organize your mission?
          </h2>

          <p className="text-sidqly-green-soft text-xl max-w-2xl mx-auto mb-16">
            Join leading organizations using Sidqly to manage their giving with trust, proof, and global clarity.
          </p>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <a
              href={brand.calendlyUrl}
              className="bg-sidqly-green-emerald p-8 rounded-3xl font-bold hover:shadow-2xl transition-all flex flex-col items-center gap-4 group"
            >
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <Layout size={24} />
              </div>
              <span>Organization Inquiry</span>
            </a>

            <Link
              to="/guided-pilot"
              className="bg-white text-sidqly-navy p-8 rounded-3xl font-bold hover:shadow-2xl transition-all flex flex-col items-center gap-4 group border border-gray-100"
            >
              <div className="w-12 h-12 bg-sidqly-ivory rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <BarChart3 size={24} />
              </div>
              <span>Guided Pilot Program</span>
            </Link>

            <Link
              to="/pricing"
              className="bg-white/10 hover:bg-white/20 text-white p-8 rounded-3xl font-bold hover:shadow-2xl transition-all flex flex-col items-center gap-4 group border border-white/20"
            >
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <Globe size={24} />
              </div>
              <span>View Pricing</span>
            </Link>
          </div>

          <div className="mt-16 pt-16 border-t border-white/10 text-center">
            <h3 className="text-2xl font-bold text-white mb-6">
              Want your organization to manage giving more clearly?
            </h3>

            <Link
              to="/request-organization"
              className="inline-flex items-center gap-2 bg-white/10 text-white px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all"
            >
              Recommend Sidqly to your organization <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;