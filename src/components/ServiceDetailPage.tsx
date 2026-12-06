import React, { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  HelpCircle,
  MapPin,
  Phone,
  ShieldCheck,
  BookOpen,
  ArrowRight,
  Stethoscope
} from 'lucide-react';
import { DEDICATED_SERVICES, RouteView } from '../seo/seoData';

interface BlogSummary {
  id: number;
  slug: string;
  category: string;
  titleEn: string;
  titleBn: string;
  introEn: string;
  introBn: string;
}

interface ServiceDetailPageProps {
  serviceKey: 'breast-surgery' | 'piles-treatment' | 'laparoscopic-surgery';
  lang: 'en' | 'bn';
  iconSrc: string;
  relatedBlogs: BlogSummary[];
  onNavigate: (view: RouteView, prefillDept?: string, blogId?: number | null) => void;
}

export default function ServiceDetailPage({
  serviceKey,
  lang,
  iconSrc,
  relatedBlogs,
  onNavigate
}: ServiceDetailPageProps) {
  const svc = DEDICATED_SERVICES[serviceKey];
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const otherServices = (
    ['breast-surgery', 'piles-treatment', 'laparoscopic-surgery'] as const
  ).filter((k) => k !== serviceKey);

  return (
    <section className="py-10 md:py-16">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#64748B]">
            <li>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('home');
                }}
                className="hover:text-[#008C9E] font-semibold"
              >
                {lang === 'en' ? 'Home' : 'হোম'}
              </a>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={14} />
            </li>
            <li>
              <a
                href="/services"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('services');
                }}
                className="hover:text-[#008C9E] font-semibold"
              >
                {lang === 'en' ? 'Services' : 'সেবাসমূহ'}
              </a>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={14} />
            </li>
            <li aria-current="page" className="text-[#087F8C] font-bold">
              {lang === 'en' ? svc.h1En : svc.h1Bn}
            </li>
          </ol>
        </nav>

        {/* Hero Card */}
        <div className="bg-white rounded-3xl border border-[#DCE7EA] p-6 sm:p-10 shadow-xs mb-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#008C9E] bg-[#E7F5F6] border border-[#DCE7EA] px-3.5 py-1 rounded-full mb-3">
              <Stethoscope size={14} />
              <span>{lang === 'en' ? svc.kickerEn : svc.kickerBn}</span>
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#172B35] leading-tight mb-4">
              {lang === 'en' ? svc.h1En : svc.h1Bn}
            </h1>
            <p className="text-sm sm:text-base text-[#334155] leading-relaxed mb-4">
              {lang === 'en' ? svc.introEn : svc.introBn}
            </p>
            <p className="text-sm text-[#475569] leading-relaxed mb-6">
              {lang === 'en' ? svc.overviewEn : svc.overviewBn}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact', svc.deptValue);
                }}
                className="inline-flex items-center gap-2 bg-[#008C9E] hover:bg-[#087F8C] text-white px-6 py-3 rounded-xl font-bold text-sm shadow-sm transition-colors"
              >
                <Calendar size={16} />
                <span>{lang === 'en' ? 'Book Consultation' : 'পরামর্শের অ্যাপয়েন্টমেন্ট নিন'}</span>
              </a>
              <a
                href="tel:+8801779224452"
                className="num-font inline-flex items-center gap-2 bg-[#E7F5F6] border border-[#DCE7EA] text-[#087F8C] hover:border-[#008C9E] px-5 py-3 rounded-xl font-bold text-sm transition-colors"
              >
                <Phone size={15} />
                <span>+880 1779-224452</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 bg-[#E7F5F6]/70 rounded-2xl border border-[#DCE7EA] p-6 flex flex-col items-center justify-center text-center">
            <img
              src={iconSrc}
              alt={lang === 'en' ? svc.h1En : svc.h1Bn}
              width={220}
              height={160}
              className="w-48 h-36 object-contain mb-3"
            />
            <p className="text-xs font-bold text-[#087F8C]">
              {lang === 'en' ? 'Professor Dr. Sadia Armin Khan' : 'অধ্যাপক ডা. সাদিয়া আরমিন খান'}
            </p>
            <p className="num-font text-[11px] text-[#64748B] mt-1">
              MBBS (DMC) · FCPS (Surgery) · MRCS (Edin) · FMAS (India)
            </p>
          </div>
        </div>

        {/* Conditions Treated & Symptoms */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
          <div className="lg:col-span-7 bg-white rounded-3xl border border-[#DCE7EA] p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-bold text-[#172B35] mb-5">
              {lang === 'en' ? 'Conditions Managed & Clinical Scope' : 'যে সকল সমস্যার চিকিৎসা দেওয়া হয়'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {(lang === 'en' ? svc.conditionsEn : svc.conditionsBn).map((cond, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#DCE7EA]"
                >
                  <h3 className="font-bold text-sm sm:text-base text-[#087F8C] mb-1.5">
                    {cond.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {cond.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-3xl border border-[#DCE7EA] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#172B35] mb-4">
                {lang === 'en' ? 'Symptoms & When to Consult' : 'লক্ষণসমূহ ও কখন পরামর্শ নেবেন'}
              </h2>
              <ul className="space-y-3 mb-6">
                {(lang === 'en' ? svc.symptomsEn : svc.symptomsBn).map((sym, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[#172B35] leading-relaxed">
                    <CheckCircle2 size={17} className="text-[#008C9E] shrink-0 mt-0.5" />
                    <span>{sym}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-4 rounded-2xl bg-[#E7F5F6] border border-[#DCE7EA] text-xs text-[#334155] leading-relaxed">
              <strong className="text-[#087F8C]">
                {lang === 'en' ? 'Clinical Guidance Note: ' : 'সতর্কতা ও পরামর্শ: '}
              </strong>
              {lang === 'en'
                ? 'Treatment decisions vary individually after clinical evaluation and diagnostic confirmation. No surgical outcome can be universally guaranteed.'
                : 'চিকিৎসার সিদ্ধান্ত প্রতিটি রোগীর শারীরিক অবস্থা ও পরীক্ষার ফলাফলের ওপর নির্ভর করে।'}
            </div>
          </div>
        </div>

        {/* Treatment Approach */}
        <div className="bg-white rounded-3xl border border-[#DCE7EA] p-6 sm:p-8 mb-10">
          <h2 className="text-xl sm:text-2xl font-bold text-[#172B35] mb-6">
            {lang === 'en' ? 'Treatment Overview & Patient Care Pathway' : 'রোগ নির্ণয় ও চিকিৎসা ধাপসমূহ'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {(lang === 'en' ? svc.treatmentsEn : svc.treatmentsBn).map((tr) => (
              <div key={tr.step} className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#DCE7EA]">
                <span className="num-font inline-block text-xs font-extrabold text-[#008C9E] bg-[#E7F5F6] px-2.5 py-1 rounded-lg mb-3">
                  {lang === 'en' ? `Step ${tr.step}` : `ধাপ ${tr.step}`}
                </span>
                <h3 className="font-bold text-base text-[#172B35] mb-2">{tr.title}</h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{tr.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Doctor Experience & Chamber Appointment Info (E-E-A-T + Local NAP) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
          <div className="lg:col-span-6 bg-white rounded-3xl border border-[#DCE7EA] p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-[#E7F5F6] text-[#008C9E]">
                <ShieldCheck size={22} />
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-[#172B35]">
                {lang === 'en' ? 'Surgeon Qualifications & Hospital Affiliation' : 'সার্জনের যোগ্যতা ও হাসপাতাল পরিচিতি'}
              </h2>
            </div>
            <p className="font-bold text-[#087F8C] text-base mb-1">
              {lang === 'en' ? 'Professor Dr. Sadia Armin Khan' : 'অধ্যাপক ডা. সাদিয়া আরমিন খান'}
            </p>
            <p className="text-sm text-[#475569] mb-4">
              {lang === 'en'
                ? 'Professor (CC), Department of Surgery — Holy Family Red Crescent Medical College Hospital, Dhaka'
                : 'অধ্যাপক (সিসি), সার্জারি বিভাগ — হলি ফ্যামিলি রেড ক্রিসেন্ট মেডিকেল কলেজ হাসপাতাল, ঢাকা'}
            </p>
            <ul className="num-font space-y-2 text-xs sm:text-sm text-[#334155] mb-5">
              <li className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[#008C9E] shrink-0" />
                <span><strong>MBBS (DMC)</strong> — Dhaka Medical College</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[#008C9E] shrink-0" />
                <span><strong>FCPS (Surgery)</strong> — Bangladesh College of Physicians &amp; Surgeons</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[#008C9E] shrink-0" />
                <span><strong>MRCS (Edin)</strong> — Royal College of Surgeons of Edinburgh</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[#008C9E] shrink-0" />
                <span><strong>FMAS (India)</strong> — Fellowship in Minimal Access Surgery</span>
              </li>
            </ul>
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('about');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#008C9E] hover:underline"
            >
              <span>{lang === 'en' ? 'Read Full Biography & About Page' : 'সম্পূর্ণ পরিচিতি ও অভিজ্ঞতা দেখুন'}</span>
              <ArrowRight size={15} />
            </a>
          </div>

          <div className="lg:col-span-6 bg-[#087F8C] text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h2 className="text-lg sm:text-xl font-bold mb-4">
                {lang === 'en' ? 'Dhanmondi Chamber & Appointment Desk' : 'ধানমন্ডি চেম্বার ও অ্যাপয়েন্টমেন্ট'}
              </h2>
              <div className="space-y-3 text-sm text-[#E7F5F6] mb-6">
                <div className="flex items-start gap-2.5">
                  <MapPin size={18} className="shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white">
                      {lang === 'en' ? 'Popular Diagnostic Centre Ltd.' : 'পপুলার ডায়াগনস্টিক সেন্টার লিমিটেড'}
                    </p>
                    <p className="num-font text-xs sm:text-sm">
                      {lang === 'en'
                        ? 'Building-1, Room No-503, House-16, Road-2, Dhanmondi, Dhaka, Bangladesh.'
                        : 'ভবন-1, রুম নং-503, বাড়ি-16, রোড-2, ধানমন্ডি, ঢাকা।'}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock size={18} className="shrink-0 mt-0.5" />
                  <p className="num-font text-xs sm:text-sm">
                    {lang === 'en'
                      ? 'Saturday to Thursday: 6:00 PM – 9:00 PM (Friday & Govt. Holidays Closed)'
                      : 'শনিবার থেকে বৃহস্পতিবার: সন্ধ্যা 6:00 PM – রাত 9:00 PM (শুক্রবার ও সরকারি ছুটির দিন বন্ধ)'}
                  </p>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone size={18} className="shrink-0" />
                  <a href="tel:+8801779224452" className="num-font font-bold text-white hover:underline">
                    +880 1779-224452
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact', svc.deptValue);
                }}
                className="bg-white text-[#087F8C] hover:bg-[#E7F5F6] px-5 py-2.5 rounded-xl font-bold text-sm inline-flex items-center gap-2 transition-colors"
              >
                <Calendar size={15} />
                <span>{lang === 'en' ? 'Request Appointment' : 'অ্যাপয়েন্টমেন্ট অনুরোধ'}</span>
              </a>
              <a
                href="/about#faq"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('about');
                }}
                className="border border-white/30 text-white hover:bg-white/10 px-4 py-2.5 rounded-xl font-bold text-sm transition-colors"
              >
                {lang === 'en' ? 'Visit & Billing FAQs' : 'সাধারণ জিজ্ঞাসা'}
              </a>
            </div>
          </div>
        </div>

        {/* Service-Specific FAQ Accordion */}
        <div className="bg-white rounded-3xl border border-[#DCE7EA] p-6 sm:p-8 mb-10">
          <div className="flex items-center gap-2.5 mb-5">
            <HelpCircle size={20} className="text-[#008C9E]" />
            <h2 className="text-xl sm:text-2xl font-bold text-[#172B35]">
              {lang === 'en' ? 'Frequently Asked Questions' : 'সাধারণ জিজ্ঞাসা (FAQ)'}
            </h2>
          </div>

          <div className="space-y-3">
            {svc.faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={idx} className="rounded-2xl border border-[#DCE7EA] overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 bg-[#F8FAFC] hover:bg-[#E7F5F6]/50 transition-colors"
                  >
                    <h3 className="text-sm sm:text-base font-bold text-[#172B35]">
                      {lang === 'en' ? faq.qEn : faq.qBn}
                    </h3>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-[#087F8C] transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 py-4 bg-white border-t border-[#DCE7EA]">
                      <p className="num-font text-sm text-[#475569] leading-relaxed">
                        {lang === 'en' ? faq.aEn : faq.aBn}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Internal Linking: Related Articles & Other Core Specialties */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {relatedBlogs.length > 0 && (
            <div className="lg:col-span-7 bg-white rounded-3xl border border-[#DCE7EA] p-6">
              <h2 className="text-lg font-bold text-[#172B35] mb-4 flex items-center gap-2">
                <BookOpen size={18} className="text-[#008C9E]" />
                <span>{lang === 'en' ? 'Related Patient Awareness Articles' : 'সম্পর্কিত স্বাস্থ্য সচেতনতা প্রবন্ধ'}</span>
              </h2>
              <div className="space-y-3">
                {relatedBlogs.map((blog) => (
                  <a
                    key={blog.id}
                    href={`/blogs/${blog.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('blogs', undefined, blog.id);
                    }}
                    className="block p-4 rounded-2xl bg-[#F8FAFC] border border-[#DCE7EA] hover:border-[#008C9E] transition-colors"
                  >
                    <h3 className="font-bold text-sm sm:text-base text-[#087F8C] mb-1">
                      {lang === 'en' ? blog.titleEn : blog.titleBn}
                    </h3>
                    <p className="text-xs text-[#64748B] line-clamp-2">
                      {lang === 'en' ? blog.introEn : blog.introBn}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          )}

          <div className={`${relatedBlogs.length > 0 ? 'lg:col-span-5' : 'lg:col-span-12'} bg-white rounded-3xl border border-[#DCE7EA] p-6`}>
            <h2 className="text-lg font-bold text-[#172B35] mb-4">
              {lang === 'en' ? 'Other Surgical Specialties in Dhaka' : 'অন্যান্য সার্জিক্যাল সেবাসমূহ'}
            </h2>
            <div className="space-y-3">
              {otherServices.map((key) => {
                const item = DEDICATED_SERVICES[key];
                return (
                  <a
                    key={key}
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(key);
                    }}
                    className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-[#F8FAFC] border border-[#DCE7EA] hover:border-[#008C9E] transition-colors"
                  >
                    <div>
                      <h3 className="font-bold text-sm text-[#172B35]">
                        {lang === 'en' ? item.h1En : item.h1Bn}
                      </h3>
                      <p className="text-xs text-[#64748B]">
                        {lang === 'en' ? item.kickerEn : item.kickerBn}
                      </p>
                    </div>
                    <ChevronRight size={17} className="text-[#008C9E] shrink-0" />
                  </a>
                );
              })}
              <a
                href="/services"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('services');
                }}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#008C9E] hover:underline pt-1"
              >
                <span>{lang === 'en' ? 'View All 6 Surgical Services' : 'সবগুলো সার্জিক্যাল সেবা দেখুন'}</span>
                <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
