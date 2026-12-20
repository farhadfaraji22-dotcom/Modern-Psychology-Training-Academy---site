import { useState } from 'react';
import {
  AcademySettings,
  BENEFITS_ITEMS,
  COURSE_IMAGES,
  IN_PERSON_FEATURES,
  INSTRUCTOR_HIGHLIGHTS,
  ONLINE_FEATURES,
  SYLLABUS_ITEMS,
  formatToman,
  getTelHref,
  getTelegramBotDeepLink,
  getWhatsappLink,
} from '../data/academyData';
import { ResilientImage } from './ResilientImage';
import { PWAInstallButton } from './PWAInstallButton';

interface LandingPageProps {
  settings: AcademySettings;
  onOpenAdmin: () => void;
}

const NAV_LINKS = [
  { href: '#hero', label: 'صفحه اصلی' },
  { href: '#course-intro', label: 'معرفی دوره' },
  { href: '#syllabus', label: 'سرفصل‌های آموزشی' },
  { href: '#instructor', label: 'معرفی مدرس' },
  { href: '#benefits', label: 'مزایای دوره' },
  { href: '#faq', label: 'سوالات متداول' },
  { href: '#contact', label: 'تماس با ما' },
];

export function LandingPage({ settings, onOpenAdmin }: LandingPageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const botLink = getTelegramBotDeepLink(settings.telegramBotUrl);
  const whatsappLink = getWhatsappLink(settings.whatsappUrl);
  const telHref = getTelHref(settings.managerPhone);
  const formattedPrice = formatToman(settings.coursePriceToman);

  const faqItems = [
    {
      question: 'مدت دوره چقدر است؟',
      answer: `${settings.inPersonDuration} آموزش حضوری به همراه ${settings.onlineDuration} آموزش غیرحضوری.`,
      defaultOpen: true,
    },
    {
      question: 'هزینه دوره چقدر است؟',
      answer: `${formattedPrice}.`,
      tabular: true,
    },
    {
      question: 'مدرس دوره چه کسی است؟',
      answer: `${settings.instructorName}، مدرس با تجربه آموزش بیش از ۲۰۰۰ دانشجو.`,
    },
    {
      question: 'آیا مدرک پایان دوره ارائه می‌شود؟',
      answer: 'بله، پس از تکمیل دوره و طبق شرایط آموزشگاه.',
    },
    {
      question: 'چگونه ثبت‌نام کنیم؟',
      answer: 'با کلیک روی دکمه خرید وارد ربات تلگرامی شده و مراحل ثبت‌نام و پرداخت را انجام دهید.',
    },
  ];

  const handleMobileNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-background text-light-on-background">
      {/* Sticky Professional Header (solid surface for smooth scrolling on Android 7) */}
      <header className="sticky top-0 z-40 bg-light-surface-container-lowest border-b border-light-outline-variant/60 shadow-sm">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl h-20 flex items-center justify-between gap-gutter-md">
          {/* Brand Logo */}
          <a href="#hero" className="flex items-center gap-gutter-sm min-w-0">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center shadow-sm shrink-0">
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                local_pharmacy
              </span>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-title text-title-md text-navy leading-tight truncate whitespace-nowrap">
                {settings.name}
              </span>
              <span className="hidden sm:block font-label text-label-sm text-light-primary whitespace-nowrap">
                آموزش تخصصی تکنسین داروخانه
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="منوی اصلی" className="hidden xl:flex items-center gap-gutter-lg">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-label text-label-md text-light-on-surface hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Header Actions */}
          <div className="flex items-center gap-2 sm:gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={onOpenAdmin}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded border border-light-outline-variant text-navy hover:bg-light-surface-container-low transition-colors duration-state-change font-label text-label-md whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                admin_panel_settings
              </span>
              <span>پنل مدیریت</span>
            </button>

            <a
              href={botLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 sm:gap-gutter-sm bg-light-primary text-light-on-primary px-3 sm:px-gutter-md lg:px-gutter-lg py-2 sm:py-2.5 rounded shadow-sm hover:bg-pharmacy-green transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                send
              </span>
              <span className="font-label text-label-lg">ثبت‌نام در دوره</span>
            </a>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'بستن منو' : 'باز کردن منو'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-low text-navy shrink-0"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-light-surface-container-lowest border-t border-light-outline-variant/60 px-gutter-md py-gutter-md shadow-md">
            <nav aria-label="منوی موبایل" className="flex flex-col gap-gutter-sm">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleMobileNavClick}
                  className="py-2 font-label text-label-lg text-navy border-b border-light-outline-variant/30"
                >
                  {item.label}
                </a>
              ))}
              <PWAInstallButton
                variant="menu"
                onAction={() => setMobileMenuOpen(false)}
              />
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAdmin();
                }}
                className="py-2 text-right font-label text-label-lg text-light-primary"
              >
                ورود به پنل مدیریت
              </button>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section id="hero" className="relative bg-navy text-on-navy overflow-hidden">
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            {/* Hero Text */}
            <div className="lg:col-span-7 flex flex-col gap-gutter-lg z-10">
              <div className="inline-flex items-center gap-gutter-sm self-start bg-navy-soft border border-gold/40 rounded-full px-4 py-1.5">
                <span className="material-symbols-outlined text-gold text-title-md" aria-hidden="true">
                  verified
                </span>
                <span className="font-label text-label-md text-gold-soft">
                  {settings.name} — دوره تخصصی داروخانه
                </span>
              </div>

              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-navy text-balance">
                آینده شغلی خود را با مهارت‌آموزی آغاز کنید
              </h1>

              <p className="font-body text-body-lg text-light-surface-container-high max-w-prose text-pretty">
                آموزش تخصصی تکنسین داروخانه، نسخه‌خوانی و قفسه‌چینی داروخانه با آموزش علمی و کاربردی.
              </p>

              {/* 3 Key Features */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-2">
                <div className="bg-navy-soft/80 border border-light-outline/30 rounded-md p-gutter-md flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-gold text-title-lg shrink-0" aria-hidden="true">
                    shelves
                  </span>
                  <span className="font-label text-label-md text-on-navy">
                    آموزش تخصصی قفسه‌چینی داروخانه
                  </span>
                </div>
                <div className="bg-navy-soft/80 border border-light-outline/30 rounded-md p-gutter-md flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-gold text-title-lg shrink-0" aria-hidden="true">
                    trending_up
                  </span>
                  <span className="font-label text-label-md text-on-navy">
                    افزایش مهارت و فرصت‌های شغلی
                  </span>
                </div>
                <div className="bg-navy-soft/80 border border-light-outline/30 rounded-md p-gutter-md flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-gold text-title-lg shrink-0" aria-hidden="true">
                    science
                  </span>
                  <span className="font-label text-label-md text-on-navy">
                    آموزش علمی و کاربردی
                  </span>
                </div>
              </div>

              {/* Hero CTAs */}
              <div className="flex flex-wrap items-center gap-gutter-md pt-2">
                <a
                  href={botLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-xl py-3.5 rounded shadow-md hover:bg-pharmacy-green transition-colors duration-state-change whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    shopping_bag
                  </span>
                  <span className="font-label text-label-lg">ثبت‌نام و خرید دوره</span>
                </a>
                <a
                  href="#course-intro"
                  className="inline-flex items-center justify-center gap-gutter-sm bg-light-surface-container-lowest text-navy px-gutter-xl py-3.5 rounded hover:bg-light-surface-container-low transition-colors duration-state-change whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
                    menu_book
                  </span>
                  <span className="font-label text-label-lg">مشاهده دوره آموزشی</span>
                </a>
                <PWAInstallButton variant="hero" />
              </div>
            </div>

            {/* Hero Visual */}
            <div className="lg:col-span-5">
              <div className="relative rounded-xl overflow-hidden border-2 border-gold/40 shadow-xl">
                <ResilientImage
                  src={COURSE_IMAGES.hero}
                  alt={`محیط مدرن داروخانه و قفسه‌های استاندارد دارویی ${settings.name}`}
                  className="w-full h-80 lg:h-[420px] object-cover"
                  fallbackIcon="local_pharmacy"
                  fallbackTitle="دوره تخصصی تکنسین داروخانه"
                  fallbackTone="green"
                  priority
                />
                <div className="bg-navy-soft/95 border-t border-gold/30 p-gutter-md flex items-center justify-between gap-gutter-md">
                  <div>
                    <p className="font-label text-label-sm text-gold">ظرفیت ثبت‌نام دوره جدید</p>
                    <p className="font-title text-title-md text-on-navy">
                      {settings.inPersonDuration} حضوری + {settings.onlineDuration} غیرحضوری
                    </p>
                  </div>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-navy border border-gold/50 text-gold font-label text-label-sm tabular-nums whitespace-nowrap shrink-0">
                    {formattedPrice}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Course Intro & Syllabus */}
        <section id="course-intro" className="py-16 lg:py-24 max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center mb-16">
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <span className="font-label text-label-md text-light-primary">معرفی دوره تخصصی</span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-navy">
                {settings.courseTitle}
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                در این دوره با مهارت‌های تخصصی موردنیاز فعالیت در محیط داروخانه آشنا می‌شوید و آموزش‌های علمی و کاربردی نسخه‌خوانی، قفسه‌چینی داروخانه و اصول تکنسین داروخانه را فرا می‌گیرید.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md pt-2">
                <a
                  href={botLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-lg py-3 rounded hover:bg-pharmacy-green transition-colors duration-state-change whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    send
                  </span>
                  <span className="font-label text-label-lg">خرید و ثبت‌نام دوره</span>
                </a>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-sm bg-light-surface-container-lowest border border-light-outline-variant text-navy px-gutter-lg py-3 rounded hover:bg-light-surface-container-low transition-colors duration-state-change whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
                    chat
                  </span>
                  <span className="font-label text-label-lg">ارتباط با مدیر در واتساپ</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-gutter-md items-center">
              <ResilientImage
                src={COURSE_IMAGES.shelving}
                alt="آموزش عملی قفسه‌چینی داروخانه"
                className="w-full h-64 object-cover rounded-lg border border-light-outline-variant/50 shadow-sm"
                fallbackIcon="inventory_2"
                fallbackTitle="آموزش قفسه‌چینی داروخانه"
                fallbackTone="navy"
              />
              <ResilientImage
                src={COURSE_IMAGES.prescription}
                alt="آموزش تخصصی نسخه‌خوانی و داروشناسی"
                className="w-full h-64 object-cover rounded-lg border border-light-outline-variant/50 shadow-sm"
                fallbackIcon="prescriptions"
                fallbackTitle="آموزش تخصصی نسخه‌خوانی"
                fallbackTone="green"
              />
            </div>
          </div>

          {/* 8 Core Syllabus Items */}
          <div id="syllabus" className="pt-4 scroll-mt-24">
            <div className="flex flex-col gap-gutter-sm mb-8">
              <span className="font-label text-label-md text-light-primary">سرفصل‌های آموزشی</span>
              <h3 className="font-headline text-headline-md text-navy">آنچه در این دوره می‌آموزید</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
              {SYLLABUS_ITEMS.map((item) => (
                <article
                  key={item.title}
                  className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-lg flex flex-col gap-gutter-sm h-full hover:border-light-primary/40 transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-light-primary text-headline-md" aria-hidden="true">
                    {item.icon}
                  </span>
                  <h4 className="font-title text-title-md text-navy">{item.title}</h4>
                </article>
              ))}
            </div>
          </div>

          {/* Two Graphic Cards: In-Person (7 Days) vs Online (30 Hours) */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {/* Card 1: In-person */}
            <article className="bg-light-surface-container-lowest border-2 border-light-primary/30 rounded-xl p-gutter-xl shadow-sm flex flex-col justify-between gap-gutter-lg h-full">
              <div className="flex flex-col gap-gutter-md">
                <header className="flex flex-wrap items-center justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant/50">
                  <div className="flex items-center gap-gutter-md">
                    <div className="w-14 h-14 rounded-lg bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                        groups
                      </span>
                    </div>
                    <div>
                      <h3 className="font-headline text-headline-md text-navy">دوره حضوری</h3>
                      <p className="font-label text-label-lg text-light-primary">
                        مدت دوره: {settings.inPersonDuration}
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-light-surface-variant text-light-primary font-label text-label-sm whitespace-nowrap">
                    عملی و کاربردی
                  </span>
                </header>

                <ul className="flex flex-col gap-3">
                  {IN_PERSON_FEATURES.map((feat) => (
                    <li key={feat} className="flex items-center gap-gutter-sm">
                      <span className="material-symbols-outlined text-light-primary text-title-md shrink-0" aria-hidden="true">
                        check_circle
                      </span>
                      <span className="font-body text-body-lg text-light-on-surface">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            {/* Card 2: Online */}
            <article className="bg-light-surface-container-lowest border-2 border-gold/50 rounded-xl p-gutter-xl shadow-sm flex flex-col justify-between gap-gutter-lg h-full">
              <div className="flex flex-col gap-gutter-md">
                <header className="flex flex-wrap items-center justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant/50">
                  <div className="flex items-center gap-gutter-md">
                    <div className="w-14 h-14 rounded-lg bg-navy text-on-navy flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-headline-md text-gold" aria-hidden="true">
                        laptop_chromebook
                      </span>
                    </div>
                    <div>
                      <h3 className="font-headline text-headline-md text-navy">دوره غیرحضوری</h3>
                      <p className="font-label text-label-lg text-light-tertiary">
                        مدت دوره: {settings.onlineDuration}
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-gold-soft text-on-gold font-label text-label-sm whitespace-nowrap">
                    محتوای تکمیلی
                  </span>
                </header>

                <ul className="flex flex-col gap-3">
                  {ONLINE_FEATURES.map((feat) => (
                    <li key={feat} className="flex items-center gap-gutter-sm">
                      <span className="material-symbols-outlined text-light-tertiary text-title-md shrink-0" aria-hidden="true">
                        check_circle
                      </span>
                      <span className="font-body text-body-lg text-light-on-surface">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>

          {/* Certificate Note */}
          <div className="mt-6 bg-light-surface-variant/60 border border-light-primary/30 rounded-lg px-gutter-lg py-4 flex items-center justify-center gap-gutter-sm text-center">
            <span className="material-symbols-outlined text-light-primary text-title-lg shrink-0" aria-hidden="true">
              workspace_premium
            </span>
            <p className="font-title text-title-md text-navy">
              مدرک پایان دوره برای هنرجویان طبق شرایط آموزشگاه ارائه می‌شود.
            </p>
          </div>
        </section>

        {/* Instructor Section */}
        <section
          id="instructor"
          className="scroll-mt-20 bg-light-surface-container-low py-16 lg:py-24 border-y border-light-outline-variant/50"
        >
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            {/* Dedicated Photo Slot */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-md rounded-xl overflow-hidden bg-light-surface-container-lowest border-2 border-gold/50 shadow-lg">
                <ResilientImage
                  src={COURSE_IMAGES.instructor}
                  alt={`${settings.instructorName} — مدرس تخصصی دوره تکنسین داروخانه`}
                  className="w-full h-[420px] object-cover object-top"
                  fallbackIcon="person"
                  fallbackTitle={settings.instructorName}
                  fallbackTone="navy"
                />
                <div className="p-gutter-md bg-navy text-on-navy flex items-center justify-between gap-2">
                  <div>
                    <p className="font-title text-title-lg text-on-navy">{settings.instructorName}</p>
                    <p className="font-label text-label-sm text-gold">مدرس تخصصی دوره تکنسین داروخانه</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-navy-soft border border-gold/40 text-gold-soft font-label text-label-sm tabular-nums whitespace-nowrap shrink-0">
                    +۲۰۰۰ دانشجو
                  </span>
                </div>
              </div>
            </div>

            {/* Instructor Info */}
            <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
              <span className="font-label text-label-md text-light-primary">معرفی مدرس دوره</span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-navy">
                تجربه، تخصص و آموزش کاربردی در مسیر موفقیت شما
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                {INSTRUCTOR_HIGHLIGHTS.map((item) => (
                  <div
                    key={item.title}
                    className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-md flex items-start gap-gutter-sm"
                  >
                    <span className="material-symbols-outlined text-light-primary text-title-lg shrink-0" aria-hidden="true">
                      {item.icon}
                    </span>
                    <p className="font-title text-title-md text-navy">{item.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section id="benefits" className="scroll-mt-20 py-16 lg:py-24 max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="flex flex-col gap-gutter-sm mb-10 text-center max-w-2xl mx-auto">
            <span className="font-label text-label-md text-light-primary">مزایای دوره</span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-navy">
              چرا دوره {settings.name}؟
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
            {BENEFITS_ITEMS.map((item) => (
              <article
                key={item.title}
                className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-lg flex flex-col gap-gutter-sm h-full"
              >
                <span className="material-symbols-outlined text-light-primary text-headline-md" aria-hidden="true">
                  {item.icon}
                </span>
                <h3 className="font-title text-title-md text-navy">{item.title}</h3>
              </article>
            ))}
            <article className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-lg flex flex-col gap-gutter-sm h-full sm:col-span-2 lg:col-span-2">
              <span className="material-symbols-outlined text-light-tertiary text-headline-md" aria-hidden="true">
                workspace_premium
              </span>
              <h3 className="font-title text-title-md text-navy">دریافت مدرک پایان دوره</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                صدور مدرک معتبر پایان دوره پس از تکمیل دوره و تأیید شرایط آموزشگاه.
              </p>
            </article>
          </div>
        </section>

        {/* Pricing & Telegram Bot Registration Card */}
        <section id="enroll" className="py-16 lg:py-24 bg-navy text-on-navy">
          <div className="max-w-6xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            {/* Attractive Purchase Card */}
            <div className="lg:col-span-7">
              <article className="bg-light-surface-container-lowest text-light-on-surface rounded-xl p-gutter-xl shadow-xl border-2 border-gold flex flex-col gap-gutter-lg">
                <header className="flex flex-wrap items-center justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant/60">
                  <div>
                    <span className="font-label text-label-md text-light-primary">
                      ثبت‌نام آنلاین از طریق ربات تلگرام
                    </span>
                    <h2 className="font-headline text-headline-md text-navy mt-1">
                      ثبت‌نام در {settings.courseTitle}
                    </h2>
                  </div>
                  <div className="text-left">
                    <p className="font-label text-label-sm text-light-on-surface-variant">شهریه کل دوره</p>
                    <p className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-primary tabular-nums whitespace-nowrap">
                      {formattedPrice}
                    </p>
                  </div>
                </header>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  {[
                    `${settings.inPersonDuration} آموزش حضوری`,
                    `${settings.onlineDuration} آموزش غیرحضوری`,
                    'آموزش نسخه‌خوانی',
                    'آموزش قفسه‌چینی داروخانه',
                    'آموزش تخصصی تکنسین داروخانه',
                    'مدرک پایان دوره',
                  ].map((label) => (
                    <div key={label} className="flex items-center gap-gutter-sm">
                      <span className="material-symbols-outlined text-light-primary shrink-0" aria-hidden="true">
                        check_circle
                      </span>
                      <span className="font-body text-body-lg text-navy">{label}</span>
                    </div>
                  ))}
                </div>

                <footer className="flex flex-col sm:flex-row gap-gutter-md pt-2">
                  <a
                    href={botLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-xl py-4 rounded shadow-md hover:bg-pharmacy-green transition-colors duration-state-change whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      send
                    </span>
                    <span className="font-label text-label-lg">خرید و ثبت‌نام دوره</span>
                  </a>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-gutter-sm bg-light-surface-container-low text-navy border border-light-outline-variant px-gutter-lg py-4 rounded hover:bg-light-surface-container-high transition-colors duration-state-change whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-title-lg text-light-primary" aria-hidden="true">
                      support_agent
                    </span>
                    <span className="font-label text-label-lg">مشاوره با مدیر</span>
                  </a>
                </footer>
              </article>
            </div>

            {/* Telegram Bot Flow Explanation */}
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <span className="font-label text-label-md text-gold">مراحل ثبت‌نام امن</span>
              <h3 className="font-headline text-headline-md text-on-navy">
                فرآیند خرید از طریق ربات رسمی تلگرام
              </h3>
              <p className="font-body text-body-md text-light-surface-container-high">
                با کلیک روی دکمه خرید، مستقیماً به ربات رسمی آموزشگاه (
                <span dir="ltr" className="font-mono text-gold">
                  {settings.telegramBotHandle}
                </span>
                ) هدایت می‌شوید و شناسه دوره به‌صورت خودکار ارسال می‌گردد.
              </p>
              <ol className="flex flex-col gap-3 pt-2">
                {[
                  { num: '۱', text: 'ورود به ربات تلگرام و مشاهده مشخصات و قیمت دوره' },
                  { num: '۲', text: 'تکمیل اطلاعات هنرجو و انجام پرداخت از طریق درگاه معتبر' },
                  { num: '۳', text: 'تأیید تراکنش در بک‌اند امن و ثبت نهایی سفارش در سیستم' },
                ].map((step) => (
                  <li
                    key={step.num}
                    className="flex items-center gap-gutter-sm bg-navy-soft/80 rounded-md p-3 border border-light-outline/30"
                  >
                    <span className="w-7 h-7 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center font-label text-label-sm shrink-0">
                      {step.num}
                    </span>
                    <span className="font-body text-body-md text-on-navy">{step.text}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* FAQ Accordion Section */}
        <section id="faq" className="scroll-mt-20 py-16 lg:py-24 max-w-4xl mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="flex flex-col gap-gutter-sm mb-10 text-center">
            <span className="font-label text-label-md text-light-primary">پاسخ به پرسش‌های شما</span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-navy">
              سوالات متداول
            </h2>
          </div>

          <div className="flex flex-col gap-gutter-md">
            {faqItems.map((faq) => (
              <details
                key={faq.question}
                open={faq.defaultOpen}
                name="faq-group"
                className="group bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-gutter-lg"
              >
                <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none">
                  <span className="font-title text-title-md text-navy">{faq.question}</span>
                  <span
                    className="material-symbols-outlined text-light-primary transition-transform duration-state-change group-open:rotate-180 shrink-0"
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </summary>
                <div className="pt-gutter-md mt-gutter-md border-t border-light-outline-variant/40">
                  <p
                    className={`font-body text-body-lg text-light-on-surface-variant ${
                      faq.tabular ? 'tabular-nums' : ''
                    }`}
                  >
                    {faq.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* Lightweight Android App Install Strip */}
        <section
          id="app-install"
          className="scroll-mt-20 py-12 bg-light-surface-variant/50 border-t border-light-outline-variant/50"
        >
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
            <div className="bg-light-surface-container-lowest border border-light-primary/30 rounded-xl p-gutter-lg lg:p-gutter-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-lg">
              <div className="flex items-start gap-gutter-md max-w-2xl">
                <div className="w-14 h-14 rounded-lg bg-navy text-gold flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    install_mobile
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <h2 className="font-headline text-title-lg lg:text-headline-md text-navy">
                    نصب نسخه سبک اپلیکیشن موبایل (بدون گوگل پلی)
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    این اپلیکیشن به‌صورت مستقیم به سایت متصل است، با حجم بسیار کم و مصرف حافظه ناچیز روی تمامی گوشی‌های <strong>اندروید ۷ و مدل‌های پایین‌تر</strong> به‌روانی نصب و اجرا می‌شود و حتی با اینترنت ضعیف یا آفلاین هم در دسترس است.
                  </p>
                  <p className="font-label text-label-sm text-light-primary mt-1">
                    نصب مستقیم · حجم بسیار کم · به‌روزرسانی خودکار · متصل به سایت
                  </p>
                </div>
              </div>
              <div className="shrink-0 w-full sm:w-auto">
                <PWAInstallButton variant="section" />
              </div>
            </div>
          </div>
        </section>

        {/* Contact Us Section */}
        <section
          id="contact"
          className="scroll-mt-20 py-16 lg:py-24 bg-light-surface-container-low border-t border-light-outline-variant/50"
        >
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
            <div className="flex flex-col gap-gutter-sm mb-10 text-center max-w-2xl mx-auto">
              <span className="font-label text-label-md text-light-primary">تماس با ما</span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-navy">
                ارتباط مستقیم با مدیریت آموزشگاه
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
              <div className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
                <div className="w-12 h-12 rounded-md bg-light-surface-variant text-light-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    call
                  </span>
                </div>
                <div>
                  <h3 className="font-title text-title-md text-navy">شماره تماس مدیر</h3>
                  <a
                    href={telHref}
                    dir="ltr"
                    className="inline-block mt-1 font-mono text-body-lg text-light-primary tabular-nums hover:underline"
                  >
                    {settings.managerPhone}
                  </a>
                </div>
              </div>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-xl p-gutter-lg flex flex-col gap-gutter-md hover:border-light-primary transition-colors duration-state-change"
              >
                <div className="w-12 h-12 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    chat
                  </span>
                </div>
                <div>
                  <h3 className="font-title text-title-md text-navy">ارتباط مستقیم در واتساپ</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                    پاسخگویی سریع به سوالات شما درباره دوره
                  </p>
                </div>
              </a>

              <a
                href={settings.telegramManagerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-xl p-gutter-lg flex flex-col gap-gutter-md hover:border-light-primary transition-colors duration-state-change"
              >
                <div className="w-12 h-12 rounded-md bg-navy text-on-navy flex items-center justify-center">
                  <span className="material-symbols-outlined text-headline-md text-gold" aria-hidden="true">
                    send
                  </span>
                </div>
                <div>
                  <h3 className="font-title text-title-md text-navy">تلگرام مدیر و ربات ثبت‌نام</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                    ارتباط مستقیم با مدیر و ثبت‌نام از طریق ربات
                  </p>
                </div>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Professional Footer */}
      <footer className="bg-navy text-on-navy pt-16 pb-24 border-t border-gold/30">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-12 border-b border-light-outline/30">
            {/* Brand Bio */}
            <div className="md:col-span-5 flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <div className="w-10 h-10 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    local_pharmacy
                  </span>
                </div>
                <span className="font-title text-title-lg text-on-navy">{settings.name}</span>
              </div>
              <p className="font-body text-body-md text-light-surface-container-high max-w-prose">
                مجموعه تخصصی آموزش مهارت‌های داروخانه، نسخه‌خوانی و قفسه‌چینی داروخانه با رویکرد علمی و کاربردی زیر نظر مدرس مجرب {settings.instructorName}.
              </p>
              <p className="font-title text-title-md text-gold">
                «آموزش امروز، فرصت‌های بهتر برای فردا»
              </p>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3 flex flex-col gap-gutter-sm">
              <h4 className="font-title text-title-md text-gold mb-1">دسترسی سریع</h4>
              <a href="#hero" className="font-body text-body-md text-light-surface-container-high hover:text-on-navy">
                صفحه اصلی
              </a>
              <a href="#course-intro" className="font-body text-body-md text-light-surface-container-high hover:text-on-navy">
                معرفی دوره
              </a>
              <a href="#syllabus" className="font-body text-body-md text-light-surface-container-high hover:text-on-navy">
                سرفصل‌های آموزشی
              </a>
              <a href="#instructor" className="font-body text-body-md text-light-surface-container-high hover:text-on-navy">
                معرفی مدرس
              </a>
              <a href="#faq" className="font-body text-body-md text-light-surface-container-high hover:text-on-navy">
                سوالات متداول
              </a>
              <button
                type="button"
                onClick={onOpenAdmin}
                className="text-right font-body text-body-md text-gold-soft hover:text-gold"
              >
                پنل مدیریت آموزشگاه
              </button>
            </div>

            {/* Registration & Contact */}
            <div className="md:col-span-4 flex flex-col gap-gutter-sm">
              <h4 className="font-title text-title-md text-gold mb-1">ثبت‌نام و پشتیبانی</h4>
              <a
                href={botLink}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-body-md text-light-surface-container-high hover:text-gold"
              >
                ثبت‌نام در دوره (ربات تلگرام)
              </a>
              <a
                href={telHref}
                dir="ltr"
                className="font-mono text-body-md text-light-surface-container-high text-right tabular-nums hover:text-gold"
              >
                {settings.managerPhone}
              </a>
              {settings.email && (
                <a
                  href={`mailto:${settings.email}`}
                  dir="ltr"
                  className="font-mono text-body-md text-light-surface-container-high text-right hover:text-gold"
                >
                  {settings.email}
                </a>
              )}
              {settings.instagram && (
                <span dir="ltr" className="font-mono text-body-md text-light-surface-container-high text-right">
                  {settings.instagram}
                </span>
              )}
              <div className="flex items-center gap-gutter-sm pt-2">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="واتساپ آموزشگاه"
                  className="w-10 h-10 rounded-full bg-navy-soft border border-light-outline/40 flex items-center justify-center hover:bg-light-primary transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-title-md text-on-navy" aria-hidden="true">
                    chat
                  </span>
                </a>
                <a
                  href={settings.telegramManagerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="تلگرام مدیر"
                  className="w-10 h-10 rounded-full bg-navy-soft border border-light-outline/40 flex items-center justify-center hover:bg-light-primary transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-title-md text-on-navy" aria-hidden="true">
                    send
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-gutter-md text-light-surface-container-high">
            <p className="font-label text-label-sm">
              © ۱۴۰۵ تمامی حقوق برای {settings.name} محفوظ است.
            </p>
            <p className="font-label text-label-sm text-gold">{settings.name}</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp & Telegram Buttons (Bottom Left) */}
      <div className="fixed bottom-6 left-6 z-50 flex items-center gap-3">
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="گفتگو در واتساپ"
          className="inline-flex items-center gap-2 bg-light-primary text-light-on-primary px-4 py-3 rounded-full shadow-lg hover:bg-pharmacy-green transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            chat
          </span>
          <span className="hidden sm:inline font-label text-label-md">واتساپ</span>
        </a>
        <a
          href={settings.telegramManagerUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="گفتگو در تلگرام"
          className="inline-flex items-center gap-2 bg-navy text-on-navy border border-gold/50 px-4 py-3 rounded-full shadow-lg hover:bg-navy-soft transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined text-title-lg text-gold" aria-hidden="true">
            send
          </span>
          <span className="hidden sm:inline font-label text-label-md">تلگرام</span>
        </a>
      </div>
    </div>
  );
}
