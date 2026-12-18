import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

const WHATSAPP_NUMBER = "919992725545"; // country code + number, digits only
const SITE = "https://www.satvikyog.co.in";
const PAGE_URL = `${SITE}/yoga-trainer-at-home-gurgaon`;

// TRUST NUMBERS: replace the XXX placeholders with your REAL figures.
// Only publish numbers you can back up (customers can see and Google checks claims).
const STATS = [
  { value: "1500+", label: "Happy clients enrolled", color: "text-[#F59E0B]" },
  { value: "20+", label: "Experienced yoga teachers", color: "text-[#F4693E]" },
  { value: "99%", label: "Client satisfaction rate", color: "text-[#1FA68A]" },
];

const waLink = (msg: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

export const metadata: Metadata = {
  title: "Yoga Trainer at Home in Gurgaon | Satvik Yoga",
  description:
    "Looking for a yoga trainer at home in Gurgaon? Satvik Yoga offers personalized home yoga sessions for beginners and experienced practitioners.",
  keywords: [
    "yoga trainer at home Gurgaon",
    "yoga teacher at home Gurgaon",
    "home yoga classes Gurgaon",
    "personal yoga trainer Gurgaon",
    "private yoga trainer Gurgaon",
    "yoga instructor at home Gurgaon",
    "yoga for beginners at home Gurgaon",
    "prenatal yoga at home Gurgaon",
    "Hatha yoga trainer Gurgaon",
    "Ashtanga yoga trainer Gurgaon",
  ],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Yoga Trainer at Home in Gurgaon | Satvik Yoga",
    description:
      "Personalized home yoga sessions in Gurgaon with Satvik Yoga for beginners and experienced practitioners.",
    url: PAGE_URL,
    siteName: "Satvik Yoga",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${SITE}/home-yoga-trainer-gurgaon-og.jpg`,
        width: 1200,
        height: 630,
        alt: "Yoga session with Satvik Yoga, personalized yoga trainer in Gurgaon",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yoga Trainer at Home in Gurgaon | Satvik Yoga",
    description:
      "Personalized home yoga sessions in Gurgaon for beginners and experienced practitioners.",
    images: [`${SITE}/home-yoga-trainer-gurgaon-og.jpg`],
  },
};

const faqs = [
  {
    question: "What is a yoga trainer at home?",
    answer:
      "A yoga trainer at home provides personalized yoga guidance in your home environment. Sessions can be adapted according to your experience, comfort level and individual goals.",
  },
  {
    question: "Is home yoga suitable for beginners?",
    answer:
      "Yes. Beginners can learn basic yoga postures, breathing techniques and mindful movement with personalized guidance at a comfortable pace.",
  },
  {
    question: "What types of yoga can I practice at home?",
    answer:
      "Depending on your needs and the sessions available, you can explore practices such as Hatha Yoga, Ashtanga Yoga, Pranayama, Meditation and beginner-friendly yoga.",
  },
  {
    question: "Do you offer prenatal yoga at home in Gurgaon?",
    answer:
      "Satvik Yoga offers prenatal yoga sessions where available. Prenatal practices should be adapted to individual needs and undertaken with appropriate professional guidance.",
  },
  {
    question: "How can I book a home yoga session?",
    answer:
      "Contact Satvik Yoga to ask about available home yoga sessions, timings, locations and booking options.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HealthClub",
      "@id": `${SITE}/#business`,
      name: "Satvik Yoga",
      url: SITE,
      image: `${SITE}/home-yoga-trainer-gurgaon-og.jpg`,
      telephone: `+${WHATSAPP_NUMBER}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Sector 47, near Subhash Chowk",
        addressLocality: "Gurugram",
        addressRegion: "Haryana",
        addressCountry: "IN",
      },
    },
    {
      "@type": "Service",
      name: "Yoga Trainer at Home in Gurgaon",
      serviceType: "Personal yoga training at home",
      provider: { "@id": `${SITE}/#business` },
      areaServed: { "@type": "City", name: "Gurgaon" },
      url: PAGE_URL,
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        {
          "@type": "ListItem",
          position: 2,
          name: "Yoga Classes in Gurgaon",
          item: `${SITE}/yoga-classes-gurgaon`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Yoga Trainer at Home in Gurgaon",
          item: PAGE_URL,
        },
      ],
    },
  ],
};

/* Slideshow photos (each used once on this page) */
const slides = [
  {
    src: "/yoga-rooftop-evening-session-gurgaon.webp",
    alt: "Students practicing yoga with blocks on a lantern-lit rooftop during an evening Satvik Yoga session in Gurgaon",
    caption: "Evening session with yoga blocks",
  },
  {
    src: "/yoga-studio-meditation-class-gurgaon.webp",
    alt: "Group seated meditation and breathing practice in the Satvik Yoga studio in Gurgaon",
    caption: "Meditation and breathing practice",
  },
  {
    src: "/yoga-wheel-personal-training-gurgaon.webp",
    alt: "Student practicing a backbend over a yoga wheel under personal guidance",
    caption: "Personal guidance with yoga props",
  },
  {
    src: "/yoga-teacher-arm-balance-gurgaon.webp",
    alt: "Yoga teacher demonstrating an arm balance posture on a yoga mat",
    caption: "Learn postures step by step",
  },
  {
    src: "/therapeutic-yoga-meditation-gurgaon.webp",
    alt: "Yoga teacher in seated meditation with eyes closed on a teal mat outdoors",
    caption: "Calm, mindful practice",
  },
  {
    src: "/therapeutic-yoga-balance-pose-gurgaon.webp",
    alt: "Yoga practitioner holding a standing balance pose with hands in prayer position",
    caption: "Balance, focus and body awareness",
  },
];

const services = [
  { title: "Hatha Yoga at Home", color: "bg-[#F59E0B]", href: "/hatha-yoga-gurgaon" },
  { title: "Ashtanga Yoga at Home", color: "bg-[#F4693E]" },
  { title: "Yoga for Beginners", color: "bg-[#1FA68A]" },
  { title: "Pranayama and Breathing Practices", color: "bg-[#2F7FD1]" },
  { title: "Meditation Sessions", color: "bg-[#8B6FD6]" },
  { title: "Prenatal Yoga", color: "bg-[#D6456F]" },
  { title: "Personalized Yoga Sessions", color: "bg-[#0E3B43]" },
];

const steps = [
  "Message us on WhatsApp with your location and goals.",
  "Tell us your experience level and the type of yoga you want.",
  "Ask about available timings and booking options.",
  "Start your personalized yoga sessions at home.",
];

/* ------------------------------------------------------------------ */
/*  Small reusable pieces                                              */
/* ------------------------------------------------------------------ */
function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

function WhatsAppButton({
  label,
  message,
  className = "",
}: {
  label: string;
  message: string;
  className?: string;
}) {
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-base font-bold text-[#06301A] shadow-lg shadow-green-900/20 transition hover:bg-[#1FBF5B] focus:outline-none focus-visible:ring-4 focus-visible:ring-green-300 active:scale-[0.98] ${className}`}
    >
      <WhatsAppIcon />
      {label}
    </a>
  );
}

function PillLink({
  href,
  children,
  variant = "outline-light",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "outline-light" | "outline-dark" | "solid-dark" | "solid-amber";
  className?: string;
}) {
  const styles = {
    "outline-light":
      "border-2 border-white/60 text-white hover:bg-white hover:text-[#0E3B43] focus-visible:ring-white/50",
    "outline-dark":
      "border-2 border-[#0E3B43] text-[#0E3B43] hover:bg-[#0E3B43] hover:text-white focus-visible:ring-teal-300",
    "solid-dark":
      "bg-[#0E3B43] text-white hover:bg-[#145766] focus-visible:ring-teal-300",
    "solid-amber":
      "bg-[#F59E0B] text-[#2A1A00] hover:bg-[#FBB02D] focus-visible:ring-amber-300",
  }[variant];
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-full px-6 py-3.5 text-base font-bold transition focus:outline-none focus-visible:ring-4 active:scale-[0.98] ${styles} ${className}`}
    >
      {children}
    </Link>
  );
}

function SectionTitle({
  eyebrow,
  title,
  light = false,
  center = false,
}: {
  eyebrow: string;
  title: string;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <p
        className={`text-sm font-bold uppercase tracking-widest ${
          light ? "text-[#FBB02D]" : "text-[#F4693E]"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-2 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl ${
          light ? "text-white" : "text-[#0E3B43]"
        }`}
      >
        {title}
      </h2>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
export default function YogaTrainerAtHomeGurgaonPage() {
  return (
    <main className="overflow-x-hidden bg-[#FFF9F0] text-[#1B2B2E]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ============================ HERO ============================ */}
      <section className="relative overflow-hidden bg-[#0E3B43] text-white">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#F4693E]/30 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-[#F59E0B]/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-20 pt-10 sm:px-6 md:grid-cols-[1.1fr_0.9fr] md:pb-28 md:pt-16 lg:px-8">
          <div>
            <nav aria-label="Breadcrumb" className="mb-5 text-sm text-teal-100/80">
              <Link href="/" className="underline-offset-4 hover:underline">
                Home
              </Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <Link href="/yoga-classes-gurgaon" className="underline-offset-4 hover:underline">
                Yoga Classes in Gurgaon
              </Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <span>Yoga Trainer at Home</span>
            </nav>

            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Yoga Trainer at Home in Gurgaon
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-teal-50/90">
              Looking for a yoga trainer at home in Gurgaon? Satvik Yoga offers
              personalized yoga sessions designed to make regular yoga practice
              easier and more comfortable. Home yoga sessions can be suitable
              for beginners, working professionals, adults and anyone who
              prefers personal guidance in a familiar environment.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton
                label="Book a Home Session"
                message="Hi Satvik Yoga! I want to book a yoga trainer at home in Gurgaon."
              />
              <PillLink href="/yoga-classes-gurgaon">Studio Classes</PillLink>
            </div>

            <ul className="mt-8 flex flex-wrap gap-2 text-sm font-semibold">
              {["Personalized sessions", "Beginners welcome", "Learn at your own pace"].map(
                (t) => (
                  <li
                    key={t}
                    className="rounded-full bg-white/10 px-4 py-1.5 text-teal-50 ring-1 ring-white/20"
                  >
                    {t}
                  </li>
                )
              )}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-sm md:max-w-none">
            <div
              className="absolute -inset-3 rotate-3 rounded-[2rem] bg-gradient-to-br from-[#F59E0B] to-[#F4693E]"
              aria-hidden="true"
            />
            <div className="relative aspect-[3/4] overflow-hidden rounded-[1.75rem] shadow-2xl ring-4 ring-white/10">
              <Image
                src="/home-yoga-trainer-gurgaon.webp"
                alt="Woman practicing a yoga pose on a mat in her living room during a personal yoga session at home"
                fill
                priority
                sizes="(min-width: 768px) 40vw, 90vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ======================= TRUST NUMBERS BAND ======================= */}
      <section aria-label="Why people trust Satvik Yoga" className="relative z-10 -mt-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl rounded-3xl bg-white p-4 shadow-2xl ring-1 ring-black/5 sm:p-6">
          <dl className="grid grid-cols-3 divide-x divide-[#0E3B43]/10 text-center">
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col px-2 sm:px-4">
                <dt className="order-2 mt-1 text-xs font-bold leading-snug text-[#3D5558] sm:text-sm">
                  {s.label}
                </dt>
                <dd className={`text-3xl font-extrabold sm:text-5xl ${s.color}`}>
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ===================== PERSONALIZED SESSIONS ===================== */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <SectionTitle eyebrow="At your place" title="Personalized Yoga Sessions at Home" />
            <p className="mt-4 text-lg leading-relaxed text-[#3D5558]">
              Practising yoga at home with proper guidance can help you build a
              consistent routine while learning yoga postures, breathing
              techniques and mindful movement correctly. Satvik Yoga focuses on
              creating sessions according to your experience, comfort level and
              wellness goals.
            </p>
          </div>
          <div className="rounded-3xl bg-gradient-to-br from-[#FFE9C2] to-[#FFD9CC] p-6 sm:p-8">
            <p className="leading-relaxed text-[#4A3420]">
              Whether you are new to yoga or already have experience, a
              personal yoga trainer can help you understand posture, alignment,
              breathing and movement at your own pace. Home sessions can also
              be convenient for people with busy schedules who want to include
              wellness in their everyday routine.
            </p>
            <WhatsAppButton
              label="Plan My Home Sessions"
              message="Hi Satvik Yoga! I would like personalized yoga sessions at home in Gurgaon."
              className="mt-5 w-full sm:w-auto"
            />
          </div>
        </div>
      </section>

      {/* ============================ SLIDESHOW ============================ */}
      <section className="bg-white py-16 md:py-24" aria-labelledby="gallery-title">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div id="gallery-title">
            <SectionTitle eyebrow="See our sessions" title="Yoga Practice With Satvik Yoga" center />
          </div>
        </div>
        <ul className="mx-auto mt-10 grid max-w-6xl grid-cols-2 gap-3 px-4 sm:gap-4 sm:px-6 md:grid-cols-3 lg:px-8">
          {slides.map((s) => (
            <li
              key={s.src}
              className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#0E3B43] shadow-lg ring-1 ring-black/5 sm:rounded-3xl"
            >
              <Image
                src={s.src}
                alt={s.alt}
                fill
                sizes="(min-width: 768px) 33vw, 50vw"
                className="object-cover"
              />
              <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-3 pt-10 text-xs font-bold text-white sm:p-4 sm:text-sm">
                {s.caption}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* ============================ SERVICES ============================ */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <SectionTitle eyebrow="What you can learn" title="Yoga Services Available at Home in Gurgaon" />
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#3D5558]">
          Satvik Yoga can help you explore different yoga and wellness
          practices based on your individual needs and goals.
        </p>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li
              key={s.title}
              className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5"
            >
              <div className={`h-2 ${s.color}`} aria-hidden="true" />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-extrabold text-[#0E3B43]">{s.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={waLink(`Hi Satvik Yoga! I want to know about ${s.title} in Gurgaon.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-bold text-[#06301A] transition hover:bg-[#1FBF5B] focus:outline-none focus-visible:ring-4 focus-visible:ring-green-300"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Ask on WhatsApp
                  </a>
                  {s.href ? (
                    <Link
                      href={s.href}
                      className="inline-flex items-center rounded-full border-2 border-[#0E3B43] px-4 py-2 text-sm font-bold text-[#0E3B43] transition hover:bg-[#0E3B43] hover:text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-300"
                    >
                      Learn more
                    </Link>
                  ) : null}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* ============================ BENEFITS ============================ */}
      <section className="bg-gradient-to-br from-[#FFE9C2] via-[#FFD9CC] to-[#FBD3E1] py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="Why home yoga" title="Benefits of Having a Yoga Trainer at Home" />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <article className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
              <h3 className="text-xl font-extrabold text-[#0E3B43]">Convenient and guided</h3>
              <p className="mt-3 leading-relaxed text-[#3D5558]">
                Home yoga sessions offer the convenience of practising without
                travelling to a studio. Personal guidance can also make it
                easier to learn correct techniques and develop a regular
                practice. Depending on your routine and goals, yoga may support
                flexibility, strength, mobility, posture, relaxation and body
                awareness.
              </p>
            </article>
            <article className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
              <h3 className="text-xl font-extrabold text-[#0E3B43]">A comfortable pace</h3>
              <p className="mt-3 leading-relaxed text-[#3D5558]">
                A personalized approach can be particularly useful when you
                want to learn at a comfortable pace. Instead of following a
                general routine, sessions can focus on the areas of yoga that
                are most relevant to your current practice and lifestyle.
              </p>
            </article>
            <article className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
              <h3 className="text-xl font-extrabold text-[#0E3B43]">
                Personal Yoga Trainer in Gurgaon for Beginners
              </h3>
              <p className="mt-3 leading-relaxed text-[#3D5558]">
                If you are completely new to yoga, starting with personal
                guidance can help you understand basic postures, breathing and
                movement safely and comfortably. Satvik Yoga provides a
                supportive approach for people who want to gradually develop
                confidence and consistency in their yoga practice.
              </p>
            </article>
            <article className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
              <h3 className="text-xl font-extrabold text-[#0E3B43]">
                Yoga Trainer at Home in Gurgaon for a Healthier Routine
              </h3>
              <p className="mt-3 leading-relaxed text-[#3D5558]">
                Maintaining a regular wellness routine can be difficult when
                you have a busy schedule. Home yoga sessions provide a
                convenient way to make time for movement, breathing and
                relaxation. With personalized instruction, you can work
                towards building a yoga practice that fits naturally into your
                daily lifestyle.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ============================ HOW IT WORKS ============================ */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <SectionTitle eyebrow="Simple steps" title="How to Book a Home Yoga Session" />
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#F4693E] text-lg font-extrabold text-white">
                {i + 1}
              </span>
              <p className="mt-3 text-sm font-semibold leading-relaxed text-[#0E3B43]">{s}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8">
          <WhatsAppButton
            label="Start on WhatsApp"
            message="Hi Satvik Yoga! My area in Gurgaon is: ____. My yoga experience: ____. I want: ____."
            className="w-full sm:w-auto"
          />
        </div>
      </section>

      {/* ============================ WHY CHOOSE ============================ */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-6 rounded-3xl bg-[#0E3B43] p-6 text-white sm:p-10 md:grid-cols-2">
          <div>
            <SectionTitle eyebrow="Our approach" title="Why Choose Satvik Yoga?" light />
            <p className="mt-4 leading-relaxed text-teal-50/90">
              Satvik Yoga combines traditional yoga practices with a practical
              approach for modern lifestyles. Our sessions focus on mindful
              movement, breathing awareness, flexibility, strength, relaxation
              and overall well-being.
            </p>
            <p className="mt-3 leading-relaxed text-teal-50/90">
              Whether you are searching for a yoga teacher at home in Gurgaon,
              personal yoga classes or beginner-friendly guidance, Satvik Yoga
              aims to provide a welcoming and comfortable learning experience.
            </p>
          </div>

          <div className="rounded-2xl bg-white/10 p-5 ring-1 ring-white/15">
            <h2 className="text-2xl font-extrabold">Yoga Classes in Gurgaon</h2>
            <p className="mt-2 leading-relaxed text-teal-50/90">
              If you prefer attending a yoga studio, you can also explore our{" "}
              <Link
                href="/yoga-classes-gurgaon"
                className="font-bold text-[#FBB02D] underline underline-offset-4 hover:text-white"
              >
                yoga classes in Gurgaon
              </Link>
              . Satvik Yoga offers different yoga and wellness practices for
              beginners and experienced practitioners.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-sm font-bold">
              {[
                ["Therapeutic Yoga", "/therapeutic-yoga-gurgaon"],
                ["Hatha Yoga", "/hatha-yoga-gurgaon"],
                ["Corporate Yoga", "/corporate"],
                ["Online Yoga", "/online-yoga-classes"],
                ["Yoga in Delhi", "/yoga-classes-delhi"],
                ["About Us", "/about"],
              ].map(([label, href]) => (
                <Link
                  key={href}
                  href={href}
                  className="rounded-full bg-white/15 px-4 py-2 text-white ring-1 ring-white/25 transition hover:bg-white hover:text-[#0E3B43]"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================ FAQ ================================ */}
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <SectionTitle
          eyebrow="Questions"
          title="Frequently Asked Questions About Home Yoga in Gurgaon"
        />
        <div className="mt-8 space-y-3">
          {faqs.map((f) => (
            <details
              key={f.question}
              className="group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 open:ring-[#F59E0B]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-300">
                <h3 className="text-lg font-bold text-[#0E3B43]">{f.question}</h3>
                <span
                  aria-hidden="true"
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#FFE9C2] text-xl text-[#7A4B00] transition group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 leading-relaxed text-[#3D5558]">{f.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ================================ CTA ================================ */}
      <section className="px-4 pb-28 sm:px-6 md:pb-20 lg:px-8">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0E3B43] to-[#145766] px-6 py-12 text-center text-white shadow-2xl sm:px-12">
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#F59E0B]/30 blur-3xl"
            aria-hidden="true"
          />
          <h2 className="relative text-3xl font-extrabold tracking-tight sm:text-4xl">
            Start Your Home Yoga Journey
          </h2>
          <p className="relative mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-teal-50/90">
            If you are searching for a yoga trainer at home in Gurgaon,
            explore Satvik Yoga and discover a personalized approach to yoga,
            breathing, movement and wellness. Contact Satvik Yoga to learn
            more about available sessions and timings.
          </p>
          <div className="relative mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <WhatsAppButton
              label="Book on WhatsApp"
              message="Hi Satvik Yoga! I want to start yoga sessions at home in Gurgaon."
            />
            <PillLink href="/contact" variant="solid-amber">
              Contact Page
            </PillLink>
          </div>
        </div>
      </section>

      {/* ===================== FLOATING WHATSAPP BUTTON ===================== */}
      <a
        href={waLink("Hi Satvik Yoga! I want to enquire about a yoga trainer at home in Gurgaon.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Satvik Yoga on WhatsApp"
        className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 font-bold text-[#06301A] shadow-2xl shadow-green-900/40 transition hover:bg-[#1FBF5B] focus:outline-none focus-visible:ring-4 focus-visible:ring-green-300 active:scale-95"
      >
        <WhatsAppIcon className="h-6 w-6" />
        <span className="text-sm sm:text-base">WhatsApp</span>
      </a>
    </main>
  );
}
