import React from 'react';
import { useParams, Link } from 'react-router-dom';
import SEO from '../../components/SEO';
import { allLocations } from '../../data/locations/locations';
import { generateFAQSchema, generateWebPageSchema } from '../../lib/schema';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  BookOpen,
  Calendar,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import { brand } from '../../config/brand';
import LocationCtaBlock from '../../components/locations/LocationCtaBlock';
import LocationQuickAnswer from '../../components/locations/LocationQuickAnswer';
import LocationWorkflow from '../../components/locations/LocationWorkflow';
import LocationRelevantModules from '../../components/locations/LocationRelevantModules';
import LocationUseCaseBlock from '../../components/locations/LocationUseCaseBlock';
import RelatedUseCases from '../../components/RelatedUseCases';
import { getLocationModuleRecommendations } from '../../data/locations/locationModuleRecommendations';
import LocationBreadcrumbs from '../../components/locations/LocationBreadcrumbs';
import LocationHierarchyNav from '../../components/locations/LocationHierarchyNav';
import RelatedLocationsSection from '../../components/locations/RelatedLocationsSection';
import { useLanguage } from '../../i18n/LanguageContext';

const LocationDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [openFaqIndex, setOpenFaqIndex] = React.useState<number | null>(null);

  const {
    language,
    getLocationTranslation,
    t,
    getLocalizedPath,
    dir,
  } = useLanguage();

  const rawLocation = allLocations.find(
    l => l.slug === slug || l.canonicalPath === `/locations/${slug}`
  );

  const location = rawLocation
    ? getLocationTranslation(rawLocation)
    : undefined;

  if (!location) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-3xl font-bold text-sidqly-navy">
          Location Not Found
        </h1>

        <p className="mt-4 text-gray-600 mb-8">
          The location page you are looking for does not exist or has been
          moved.
        </p>

        <Link
          to={getLocalizedPath('/locations')}
          className="text-white bg-sidqly-green-emerald px-6 py-3 rounded-xl font-bold"
        >
          View Global Service Areas
        </Link>
      </div>
    );
  }

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      generateWebPageSchema(
        location.metaTitle,
        location.metaDescription,
        location.canonicalPath || `/locations/${location.slug}`
      ),
      ...(location.faqs && location.faqs.length > 0
        ? [generateFAQSchema(location.faqs)]
        : []),
    ],
  };

  const locationDisplayName =
    location.cityName || location.country || location.region;

  const modules =
    location.recommendedModules && location.recommendedModules.length > 0
      ? location.recommendedModules
      : getLocationModuleRecommendations(location);

  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const getFallbackContext = () => {
    if (location.pageType === 'city') {
      return `Many Islamic organizations serving ${
        location.cityName || location.slug
      } need clearer ways to manage giving campaigns, payment proof, volunteer coordination, donor updates, and internal reporting. Sidqly supports these workflows through structured review, approval, proof, and reporting tools.`;
    }

    if (location.pageType === 'country') {
      return `Islamic organizations across ${location.country} require transparent giving workflows. Operational clarity is key for mosques, charities, and Zakat teams to maintain trust.`;
    }

    return `Islamic organizations across ${location.region} rely on clear workflows. Operational clarity is key to maintaining trust and managing impact effectively.`;
  };

  return (
    <>
      <SEO
        title={location.metaTitle}
        description={location.metaDescription}
        canonical={
          location.canonicalPath || `/locations/${location.slug}`
        }
        noindex={location.pageType === 'city'}
        schema={
          location.priorityTier === 1
            ? schema
            : {
                '@context': 'https://schema.org',
                '@graph': [
                  {
                    '@type': 'WebPage',
                    name: location.metaTitle,
                    description: location.metaDescription,
                    url: `${brand.domain}${
                      location.canonicalPath ||
                      `/locations/${location.slug}`
                    }`,
                  },
                ],
              }
        }
      />

      {/* City Disclaimer */}
      {location.pageType === 'city' && (
        <div className="bg-slate-50 py-3 text-center border-b border-gray-200 text-xs font-medium text-gray-500 px-4">
          {language === 'ur'
            ? `صدقلی ${locationDisplayName} اور قرب و جوار میں کام کرنے والی تنظیموں کی کلاؤڈ ساس پلیٹ فارم کے ذریعے معاونت کرتا ہے۔ یہ صفحہ ${locationDisplayName} میں صدقلی کے کسی جسمانی دفتر کا دعویٰ نہیں کرتا۔`
            : language === 'ar'
            ? `يدعم صدقلي المؤسسات العاملة في ${locationDisplayName} والمناطق المجاورة عبر منصة سحابية. لا تدعي هذه الصفحة وجود مكتب فعلي لصدقلي في ${locationDisplayName}.`
            : `Sidqly supports organizations serving ${
                location.cityName || 'this region'
              } and nearby communities through a remote SaaS platform. This page does not claim a physical Sidqly office in ${
                location.cityName || 'this region'
              } unless confirmed elsewhere on the website.`}
        </div>
      )}

      {/* Hero Section */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-emerald-50/40 via-white to-white text-slate-900 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <LocationBreadcrumbs location={location} />

          <div className="flex flex-col text-center items-center mt-4">
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold max-w-4xl leading-tight text-sidqly-navy">
              {location.h1}
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 max-w-3xl leading-relaxed mt-6 font-medium">
              {location.shortHero}
            </p>

            {/* Hero Action CTAs */}
            <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8 w-full max-w-md">
              <Link
                to={getLocalizedPath('/purchase#inquiry')}
                className="inline-flex items-center justify-center gap-2 bg-sidqly-green-emerald text-white px-8 py-3.5 rounded-xl font-bold hover:bg-white hover:text-sidqly-navy focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-sidqly-navy transition-all shadow-lg text-center"
              >
                <Calendar size={18} />
                {t('common.bookDemo', 'Organization Inquiry')}
              </Link>

              <Link
                to={getLocalizedPath(
                  location.pageType === 'city'
                    ? '/use-cases'
                    : '/modules'
                )}
                className="inline-flex items-center justify-center gap-2 bg-white text-sidqly-navy border border-slate-200 px-8 py-3.5 rounded-xl font-bold hover:bg-slate-50 transition-all shadow-xs text-center"
              >
                {location.pageType === 'city'
                  ? language === 'ur'
                    ? `${locationDisplayName} کے لیے استعمال کے مواقع`
                    : language === 'ar'
                    ? `حالات الاستخدام في ${locationDisplayName}`
                    : `Explore ${locationDisplayName} Use Cases`
                  : language === 'ur'
                  ? `صدقلی ماڈیولز دیکھیں`
                  : language === 'ar'
                  ? `استكشف وحدات صدقلي`
                  : `Explore Sidqly Modules`}

                <ArrowIcon size={16} />
              </Link>
            </div>

            {/* Location Hierarchy Jump Navigation */}
            <div className="w-full max-w-3xl mt-8">
              <LocationHierarchyNav location={location} />
            </div>

            {location.pageType === 'city' && (
              <p className="text-xs text-gray-400 mt-2 max-w-2xl bg-white/5 p-4 rounded-xl border border-white/10">
                {language === 'ur'
                  ? `صدقلی ${locationDisplayName} میں کام کرنے والی اسلامی تنظیموں کو ادائیگیاں، منظوریوں، اور رپورٹس کی تیاری میں معاونت فراہم کرتا ہے۔ یہ صفحہ خدمات کے احاطے سے متعلق ہے اور ${locationDisplayName} میں صدقلی کے کسی جسمانی دفتر کا دعویٰ نہیں کرتا۔`
                  : language === 'ar'
                  ? `يدعم صدقلي المؤسسات الإسلامية في ${locationDisplayName} من خلال حلول سحابية للمراجعة والاعتماد والتقارير. لا تدعي هذه الصفحة وجود مكتب فعلي في ${locationDisplayName}.`
                  : location.priorityTier > 1
                  ? `Sidqly can support Islamic organizations serving ${
                      location.cityName || location.slug
                    } through a cloud SaaS workflow for payment proof review, approvals, donor-safe updates, and reporting. This page is part of Sidqly’s service-area content and does not claim a physical Sidqly office in ${
                      location.cityName || location.slug
                    }.`
                  : `Sidqly supports organizations serving ${
                      location.cityName || location.slug
                    } and nearby communities through a remote SaaS platform. This page does not claim a physical Sidqly office in ${
                      location.cityName || location.slug
                    } unless confirmed elsewhere on the website.`}
              </p>
            )}

            {location.pageType === 'country' && (
              <p className="text-xs text-gray-400 mt-2 max-w-2xl bg-white/5 p-4 rounded-xl border border-white/10">
                Sidqly supports operational clarity, proof workflows, donor
                updates, and internal reporting. Organizations should confirm
                legal, accounting, tax, payment, and Shariah requirements with
                their own qualified advisors.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Quick Answer & Simple Explanation */}
      <LocationQuickAnswer
        answer={
          location.quickAnswer ||
          `Sidqly is a cloud platform supporting verified Islamic giving operations.`
        }
      />

      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-8 md:p-12 rounded-[40px] shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-sidqly-navy mb-4">
              {t(
                'locationUI.quickAnswerTitle',
                'What Sidqly means in simple words'
              )}
            </h3>

            <p className="text-gray-600 leading-relaxed mb-6">
              Sidqly is software for Islamic giving teams. It helps
              organizations review payment proof, approve donation and
              fulfillment records, manage Zakat, Sadaqah, Qurbani, and Ramadan
              campaigns, protect recipient dignity, update donors safely, and
              prepare clearer internal reports.
            </p>

            <p className="text-gray-500 text-sm italic bg-gray-50 p-4 rounded-xl border border-gray-100">
              Sidqly does not replace scholars, accountants, payment
              processors, or legal advisors. It helps organize the operational
              workflow around giving, proof, approvals, updates, and reporting.
            </p>
          </div>
        </div>
      </section>

      {/* Local Context & Workflow Problems */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-sidqly-navy mb-6">
                {t(
                  'locationUI.localNeedsTitle',
                  'Local Giving Needs & Operational Context'
                )}
              </h2>

              <p className="text-gray-600 leading-relaxed mb-6">
                {location.localNeeds || getFallbackContext()}
              </p>

              {location.culturalNote && (
                <p className="text-gray-600 leading-relaxed mb-6">
                  {location.culturalNote}
                </p>
              )}

              {location.localLanguageNote && (
                <p className="text-gray-600 leading-relaxed">
                  {location.localLanguageNote}
                </p>
              )}
            </div>

            <div className="bg-slate-50 p-8 rounded-3xl border border-gray-100">
              <h3 className="text-2xl font-bold text-sidqly-navy mb-6">
                Common workflow problems Sidqly solves
              </h3>

              <ul className="space-y-4 text-gray-600">
                {[
                  'Payment screenshots arriving in different chats',
                  'Admins manually checking proof',
                  'Proof files stored without approval status',
                  'Sensitive recipient images shared too widely',
                  'Qurbani updates handled manually',
                  'Zakat/Sadaqah notes scattered across teams',
                  'Ramadan campaign reporting created late',
                  'Board reports built from messy records',
                  'Donors asking for clearer proof and updates',
                ].map((item, index) => (
                  <li key={index} className="flex gap-3">
                    <CheckCircle2
                      className="text-sidqly-green-emerald flex-shrink-0 mt-1"
                      size={18}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contextual Mid-Page CTA Banner */}
      <section className="py-12 bg-slate-50 text-slate-900 text-center border-t border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left max-w-2xl">
            <h3 className="text-xl sm:text-2xl font-bold text-sidqly-navy mb-2">
              {language === 'ur'
                ? `کیا آپ ${locationDisplayName} میں اپنے فلاحی آپریشنز کو بہتر بنانے کے لیے تیار ہیں؟`
                : language === 'ar'
                ? `هل أنت مستعد لتطوير العمليات الخيرية في ${locationDisplayName}؟`
                : `Ready to streamline giving operations in ${locationDisplayName}?`}
            </h3>

            <p className="text-sm sm:text-base text-slate-600">
              {language === 'ur'
                ? `دیکھیں کہ کس طرح صدقلی آپ کی ٹیم کو ادائیگیوں کی تصدیق، منظوری اور ڈونر رپورٹس کی ارسال میں مدد کرتی ہے۔`
                : language === 'ar'
                ? `تعرف على كيفية مساعدة صدقلي لفريقك في مراجعة إثباتات الدفع وإدارة الاعتمادات.`
                : `See how Sidqly helps teams review payment proof, manage approvals, and send donor-safe updates.`}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0 w-full md:w-auto">
            <Link
              to={getLocalizedPath('/purchase#inquiry')}
              className="inline-flex items-center justify-center gap-2 bg-sidqly-green-emerald hover:bg-white hover:text-sidqly-navy text-white font-bold px-6 py-3.5 rounded-xl transition-all shadow-md text-sm text-center"
            >
              <Calendar size={18} />
              {t('common.bookDemo', 'Organization Inquiry')}
            </Link>

            <Link
              to={getLocalizedPath('/modules')}
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-sidqly-navy font-bold px-5 py-3.5 rounded-xl transition-all border border-slate-200 text-sm text-center"
            >
              Explore Relevant Modules
            </Link>
          </div>
        </div>
      </section>

      {/* Why Sidqly for Location Section */}
      {location.whySidqlyForLocation &&
        location.whySidqlyForLocation.benefits &&
        location.whySidqlyForLocation.benefits.length > 0 && (
          <section className="py-20 bg-slate-50 border-t border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-3xl mx-auto mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-sidqly-navy mb-4">
                  {location.whySidqlyForLocation.title}
                </h2>

                {location.whySidqlyForLocation.subtitle && (
                  <p className="text-gray-600 text-lg leading-relaxed">
                    {location.whySidqlyForLocation.subtitle}
                  </p>
                )}
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {location.whySidqlyForLocation.benefits.map(
                  (benefit, idx) => (
                    <div
                      key={idx}
                      className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between"
                    >
                      <div>
                        <div className="w-10 h-10 bg-sidqly-green-soft/20 text-sidqly-green-deep rounded-xl flex items-center justify-center font-bold text-lg mb-4">
                          0{idx + 1}
                        </div>

                        <h3 className="text-xl font-bold text-sidqly-navy mb-3">
                          {benefit.title}
                        </h3>

                        <p className="text-gray-600 leading-relaxed text-sm">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          </section>
        )}

      {/* Location-Specific Use-Case Section */}
      {location.locationUseCase && (
        <LocationUseCaseBlock
          locationName={locationDisplayName}
          useCase={location.locationUseCase}
        />
      )}

      {/* Relevant Sidqly Modules Section */}
      <LocationRelevantModules
        locationName={locationDisplayName}
        modules={modules}
      />

      {/* Sidqly Workflow Visual */}
      <LocationWorkflow />

      {/* Related Locations & Recommended Articles Section */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            <RelatedLocationsSection location={location} />

            {location.relatedBlogs &&
              location.relatedBlogs.length > 0 && (
                <div className="bg-slate-50 p-6 sm:p-8 rounded-3xl border border-gray-100">
                  <h3 className="text-xl font-bold text-sidqly-navy mb-4 flex items-center gap-2">
                    <BookOpen
                      size={20}
                      className="text-sidqly-green-emerald"
                    />
                    Recommended Operations Articles
                  </h3>

                  <p className="text-xs text-gray-500 mb-6">
                    Operational guides for Islamic charities and giving teams.
                  </p>

                  <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {location.relatedBlogs.map((blog, idx) => (
                      <Link
                        key={idx}
                        to={getLocalizedPath(blog.href)}
                        className="bg-white p-4 rounded-xl border border-gray-200 text-sm font-bold text-sidqly-navy hover:border-sidqly-green-emerald hover:text-sidqly-green-emerald transition-all shadow-sm flex items-center justify-between"
                      >
                        <span className="pr-2 line-clamp-2">
                          {blog.label}
                        </span>

                        <span className="text-sidqly-green-emerald text-xs flex-shrink-0">
                          Read →
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
          </div>
        </div>
      </section>

      {/* Stakeholders Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-sidqly-navy mb-12 text-center">
            {t('locationUI.stakeholdersTitle', 'Who Sidqly helps')}
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            {[
              {
                title: 'Mosque committees',
                desc: 'Organize campaigns, payment proof, approvals, donor updates, and internal records without relying on scattered WhatsApp chats or spreadsheets.',
              },
              {
                title: 'Reverts & New Muslim Care',
                desc: 'Support Shahadah follow-ups, mentor matching, AI live multilingual Khutbah translation, and confidential welfare assistance with AI dignity-safe privacy.',
              },
              {
                title: 'Islamic charity & Zakat teams',
                desc: 'Maintain AAOIFI-aligned Zakat fund separation, 4-eyes manual payment verification, recipient-safe proof handling, and board-ready reporting.',
              },
              {
                title: 'Multi-branch & School wings',
                desc: 'Run 1, 3, or 10+ isolated organization workspaces (including Hifz Academy, Matrimonial, and Janazah add-ons) from one Master Admin switcher.',
              },
              {
                title: 'Qurbani organizers',
                desc: 'Track shares, vendors, fulfillment proof, approval status, and donor-safe updates.',
              },
              {
                title: 'Ramadan teams',
                desc: 'Support high-volume seasonal giving, ration pack workflows, proof review, and donor communication.',
              },
              {
                title: 'Hifz & Quran Academies',
                desc: 'Log daily Sabak, Sabqi, and Manzil memorization progress alongside parent updates and automated tuition billing.',
              },
              {
                title: 'Donors & Community',
                desc: 'Help donors receive verified receipts and clear impact updates without exposing sensitive recipient identities.',
              },
            ].map((stakeholder, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
              >
                <h3 className="font-bold text-sidqly-navy mb-3">
                  {stakeholder.title}
                </h3>

                <p className="text-sm text-gray-600 leading-relaxed">
                  {stakeholder.desc}
                </p>
              </div>
            ))}
          </div>

          {/* E-E-A-T & AI for Reverts Trust Block */}
          <div className="bg-white p-8 md:p-10 rounded-3xl border border-emerald-100 shadow-sm grid md:grid-cols-2 gap-8 items-start">
            <div>
              <span className="inline-block bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
                AI for Reverts &amp; Community Inclusion
              </span>
              <h3 className="text-xl font-bold text-sidqly-navy mb-3">
                Supporting New Muslims in {locationDisplayName} with Dignified AI
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Many mosques serving {locationDisplayName} welcome new Muslims and multilingual families every week. Sidqly pairs <strong>AI live Khutbah translation</strong> (so reverts follow Friday sermons in their own language on their phone) with structured revert mentorship tracking and <strong>AI face-blurring</strong> to protect recipient dignity on every aid update.
              </p>
            </div>
            <div>
              <span className="inline-block bg-slate-100 text-slate-700 border border-slate-200 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
                Operational Trust &amp; Governance (E-E-A-T)
              </span>
              <h3 className="text-xl font-bold text-sidqly-navy mb-3">
                Transparent Standards &amp; Clear Boundaries
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Built from real mosque treasury and charity workflows, Sidqly enforces named staff seats (3 / 10 / 30), unlimited donor records, isolated workspaces (1 / 3 / 10+ branches), and auditable manual payment checks. Organizations retain full legal, tax, and scholarly oversight with their local Imams and boards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Use Cases */}
      <RelatedUseCases className="bg-white" />

      {/* FAQs */}
      {location.faqs && location.faqs.length > 0 && (
        <section className="py-20 bg-slate-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-sidqly-navy text-center mb-12">
              {t(
                'locationUI.frequentlyAskedQuestions',
                'Frequently Asked Questions'
              )}
            </h2>

            <div className="space-y-4">
              {location.faqs.map((faq, index) => (
                <div
                  key={index}
                  className="border border-gray-100 rounded-2xl overflow-hidden bg-white"
                >
                  <button
                    type="button"
                    className="w-full text-left px-6 py-5 font-bold text-sidqly-navy flex justify-between items-center"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={openFaqIndex === index}
                  >
                    <span className="pr-8">{faq.question}</span>

                    {openFaqIndex === index ? (
                      <ChevronUp
                        size={20}
                        className="text-gray-400 flex-shrink-0"
                      />
                    ) : (
                      <ChevronDown
                        size={20}
                        className="text-gray-400 flex-shrink-0"
                      />
                    )}
                  </button>

                  {openFaqIndex === index && (
                    <div className="px-6 pb-5 text-gray-600 leading-relaxed text-sm">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <LocationCtaBlock
        locationName={locationDisplayName}
        pageType={location.pageType}
      />
    </>
  );
};

export default LocationDetail;