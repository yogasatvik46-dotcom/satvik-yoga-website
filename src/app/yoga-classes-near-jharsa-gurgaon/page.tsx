import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

/* ------------------------------------------------------------------ */
/*  SETTINGS                                                           */
/* ------------------------------------------------------------------ */
const SITE = "https://www.satvikyog.co.in";
const pageUrl = `${SITE}/yoga-classes-near-jharsa-gurgaon`;
const whatsappNumber = "919992725545"; // country code + number, digits only

const waLink = (msg: string) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;

const whatsappUrl = waLink(
  "Hello Satvik Yoga, I am looking for home yoga classes near Sector 39 / Jharsa, Gurgaon. Please share availability, timings and fees."
);

export const metadata: Metadata = {
  title: "Home Yoga Classes Near Jharsa & Sector 39 Gurgaon | Satvik Yoga",
  description:
    "Looking for home yoga classes near Jharsa, Sector 39 Gurgaon? Enquire about home-visit yoga sessions and availability near Sectors 31, 40, 37, 32 and 47.",
  keywords: [
    "Yoga Classes Near Jharsa Gurgaon",
    "Yoga Classes in Sector 39 Gurgaon",
    "Home Yoga Classes Gurgaon",
    "Yoga Teacher Near Jharsa",
    "Yoga Instructor Near Sector 39",
    "Yoga Classes in Sector 31 Gurgaon",
    "Yoga Classes in Sector 40 Gurgaon",
    "Yoga Classes in Sector 37 Gurgaon",
    "Yoga Classes in Sector 32 Gurgaon",
    "Yoga Classes in Sector 47 Gurgaon",
    "Yoga Teacher Near Medanta Gurgaon",
    "Yoga Classes Near Subhash Chowk",
    "Personal Yoga Classes Gurgaon",
  ],
  alternates: { canonical: pageUrl },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Home Yoga Classes Near Jharsa & Sector 39 Gurgaon | Satvik Yoga",
    description:
      "Enquire about home-visit yoga classes near Jharsa and Sector 39, Gurgaon. Check availability for nearby sectors with Satvik Yoga.",
    url: pageUrl,
    siteName: "Satvik Yoga",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${SITE}/home-yoga-classes-jharsa-gurgaon-og.jpg`,
        width: 1200,
        height: 630,
        alt: "Home yoga session in Gurgaon with a personal yoga instructor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Home Yoga Classes Near Jharsa & Sector 39 Gurgaon | Satvik Yoga",
    description:
      "Enquire about home-visit yoga classes near Jharsa and Sector 39, Gurgaon.",
    images: [`${SITE}/home-yoga-classes-jharsa-gurgaon-og.jpg`],
  },
};

const faqs = [
  {
    question: "Do you offer home yoga classes near Jharsa, Gurgaon?",
    answer:
      "Satvik Yoga accepts enquiries for home-visit yoga sessions near Sector 39 and Jharsa, Gurgaon. Share your location to confirm whether a tutor is available for your home.",
  },
  {
    question: "Which nearby sectors can enquire about home yoga classes?",
    answer:
      "Residents of Sector 39, Sector 31, Sector 40, Sector 37, Sector 32 and Sector 47 can enquire. Availability depends on the exact address, travel distance and tutor schedule.",
  },
  {
    question: "Do you provide yoga classes within 1–2 km of Sector 39?",
    answer:
      "The primary service focus is approximately 1–2 km from the tutor's base near Sector 39 and Jharsa. Actual road distance and availability must be confirmed before booking.",
  },
  {
    question: "Can I get a yoga instructor at my home?",
    answer:
      "You can enquire about a home-visit yoga session by sharing your sector, nearby landmark and preferred timings. The session depends on tutor availability and confirmation.",
  },
  {
    question: "What types of yoga classes can I enquire about?",
    answer:
      "Contact Satvik Yoga to discuss your yoga goals, experience level and the programs currently available for home visits.",
  },
  {
    question: "How can I check yoga class fees and timings?",
    answer:
      "Send an enquiry through WhatsApp with your location, preferred days and convenient timings. Satvik Yoga can confirm available slots and applicable fees.",
  },
];

const areas = [
  {
    sector: "Sector 39",
    landmark: "Jharsa side",
    badge: "Primary focus",
    badgeStyle: "bg-[#F59E0B] text-[#2A1A00]",
    bar: "bg-[#F59E0B]",
    heading: "Yoga Classes in Sector 39, Gurgaon",
    text: "Sector 39 near Jharsa is the primary target area for home-visit yoga enquiries. If you live nearby and prefer practising yoga at home, enquire about available sessions, suitable timings and fees. Home visits depend on the exact address, road distance and tutor schedule. Contact us before making arrangements.",
  },
  {
    sector: "Sector 31",
    landmark: "Jharsa / Birla area",
    badge: "Enquire to confirm",
    badgeStyle: "bg-[#E1F5EF] text-[#0B5E4B]",
    bar: "bg-[#1FA68A]",
    heading: "Yoga Classes Near Sector 31, Gurgaon",
    text: "Residents around Sector 31 and the Jharsa / Birla area can enquire about home yoga sessions. Share your nearest landmark so that the travel distance and availability can be checked before booking.",
  },
  {
    sector: "Sector 40",
    landmark: "HUDA Market area",
    badge: "Enquire to confirm",
    badgeStyle: "bg-[#E1F5EF] text-[#0B5E4B]",
    bar: "bg-[#F4693E]",
    heading: "Yoga Classes Near Sector 40 and HUDA Market",
    text: "If you live around Sector 40 or HUDA Market, Gurgaon, contact Satvik Yoga to enquire about a home-visit yoga instructor. Availability depends on your location and the tutor's schedule.",
  },
  {
    sector: "Sector 37",
    landmark: "Hero Honda Chowk side",
    badge: "Enquire to confirm",
    badgeStyle: "bg-[#E1F5EF] text-[#0B5E4B]",
    bar: "bg-[#8B6FD6]",
    heading: "Yoga Classes Near Sector 37 and Hero Honda Chowk",
    text: "Residents on the Sector 37 and Hero Honda Chowk side can enquire about home yoga sessions. Share your exact locality or nearby landmark to confirm whether a visit can be arranged.",
  },
  {
    sector: "Sector 32",
    landmark: "Medanta area",
    badge: "Enquire to confirm",
    badgeStyle: "bg-[#E1F5EF] text-[#0B5E4B]",
    bar: "bg-[#D6456F]",
    heading: "Yoga Classes Near Sector 32 and Medanta",
    text: "If you are looking for yoga classes near Sector 32 or the Medanta area, contact Satvik Yoga about home-visit availability. The distance from the tutor's base must be checked before booking.",
  },
  {
    sector: "Sector 47",
    landmark: "Subhash Chowk side",
    badge: "May be beyond 1–2 km",
    badgeStyle: "bg-[#FFE9C2] text-[#7A4B00]",
    bar: "bg-[#2F7FD1]",
    heading: "Yoga Classes Near Sector 47 and Subhash Chowk",
    text: "Residents near Sector 47 and Subhash Chowk can enquire about home yoga sessions. This area may be beyond the initial 1–2 km service focus, so please confirm availability before expecting a home visit.",
  },
];

const discuss = [
  "Your sector and nearest landmark",
  "Your preferred days and timings",
  "Your previous yoga experience",
  "Your goals and preferred session format",
  "Any questions about fees and availability",
];

const steps = [
  "Tap the WhatsApp button and send your sector and nearest landmark.",
  "Share your preferred days, timings and yoga experience.",
  "Satvik Yoga checks the travel distance and tutor availability.",
  "If a home visit is confirmed, you receive timings and fees.",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Home Yoga Classes Near Jharsa and Sector 39, Gurgaon",
      serviceType: "Home-visit yoga sessions",
      provider: { "@type": "Organization", name: "Satvik Yoga", url: SITE },
      areaServed: [
        "Sector 39, Gurgaon",
        "Jharsa, Gurgaon",
        "Sector 31, Gurgaon",
        "Sector 40, Gurgaon",
        "Sector 37, Gurgaon",
        "Sector 32, Gurgaon",
        "Sector 47, Gurgaon",
      ].map((name) => ({ "@type": "Place", name })),
      url: pageUrl,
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
          name: "Home Yoga Classes Near Jharsa, Sector 39",
          item: pageUrl,
        },
      ],
    },
  ],
};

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
  href = whatsappUrl,
  className = "",
}: {
  label: string;
  href?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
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
}: {
  eyebrow: string;
  title: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-2xl">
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
export default function YogaClassesNearJharsaPage() {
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
              <span>Near Jharsa, Sector 39</span>
            </nav>

            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Home Yoga Classes Near Jharsa, Sector 39 Gurgaon
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-teal-50/90">
              Looking for yoga classes near your home in Gurgaon? Satvik Yoga
              welcomes enquiries for home-visit yoga sessions near Sector 39
              and Jharsa. Residents who prefer practising yoga at home can
              contact us to check tutor availability, timings and suitable
              session options.
            </p>
            <p className="mt-3 max-w-xl leading-relaxed text-teal-50/80">
              The tutor&apos;s base is near Sector 39 / Jharsa, with an initial
              service focus of approximately 1–2 km. Residents in nearby
              sectors can also enquire, as actual travel distance and
              availability depend on the exact location and schedule.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton label="Enquire on WhatsApp" />
              <PillLink href="#areas">Check Your Sector</PillLink>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm md:max-w-none">
            <div
              className="absolute -inset-3 rotate-3 rounded-[2rem] bg-gradient-to-br from-[#F59E0B] to-[#F4693E]"
              aria-hidden="true"
            />
            <div className="relative aspect-[3/4] overflow-hidden rounded-[1.75rem] shadow-2xl ring-4 ring-white/10">
              <Image
                src="/home-yoga-class-gurgaon-side-angle-pose.webp"
                alt="Woman practicing a side angle yoga pose on a mat in her living room during a home yoga class in Gurgaon"
                fill
                priority
                sizes="(min-width: 768px) 40vw, 90vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============================ QUICK FACTS ============================ */}
      <section aria-label="Home yoga at a glance" className="relative z-10 -mt-10 px-4 sm:px-6 lg:px-8">
        <ul className="mx-auto grid max-w-5xl gap-3 rounded-3xl bg-white p-4 shadow-2xl ring-1 ring-black/5 sm:grid-cols-3 sm:p-5">
          {[
            ["Home visits", "Yoga at your home, subject to confirmation", "bg-[#FFE9C2] text-[#7A4B00]"],
            ["1–2 km focus", "Around Sector 39 and Jharsa", "bg-[#FFD9CC] text-[#8A2E10]"],
            ["WhatsApp enquiry", "Share your sector and landmark first", "bg-[#D5F3E4] text-[#0B5E4B]"],
          ].map(([title, text, tone]) => (
            <li key={title} className={`rounded-2xl p-4 ${tone}`}>
              <p className="text-lg font-extrabold">{title}</p>
              <p className="mt-1 text-sm font-semibold opacity-90">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ============================ INTRO ============================ */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-3xl shadow-xl ring-4 ring-white md:max-w-none">
            <Image
              src="/home-yoga-class-gurgaon-yoga-wheel-practice.webp"
              alt="Man lying on a yoga mat practicing a leg stretch with a yoga wheel during a home yoga session"
              fill
              sizes="(min-width: 768px) 45vw, 90vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionTitle eyebrow="At your doorstep" title="Home Yoga Classes in Gurgaon" />
            <p className="mt-4 text-lg leading-relaxed text-[#3D5558]">
              Home yoga classes allow people to practise yoga in their own
              surroundings instead of travelling to a class location.
              Depending on availability, a home session may be arranged
              according to the student&apos;s experience, goals and preferred
              schedule.
            </p>
            <p className="mt-4 leading-relaxed text-[#3D5558]">
              If you are searching for a yoga teacher near Jharsa or Sector 39,
              Gurgaon, contact Satvik Yoga with your address or nearest
              landmark. We can discuss whether a home visit is practical for
              your location.
            </p>
            <WhatsAppButton label="Check My Location" className="mt-6 w-full sm:w-auto" />
          </div>
        </div>
      </section>

      {/* ============================ AREAS ============================ */}
      <section id="areas" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Areas we answer enquiries from"
            title="Yoga Classes Near Your Sector in Gurgaon"
          />
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#3D5558]">
            Satvik Yoga&apos;s local enquiries focus on Sector 39 and Jharsa,
            with enquiries also welcomed from the Gurgaon locations below.
            Tap a card to send your location on WhatsApp.
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {areas.map((a) => (
              <article
                key={a.sector}
                className={`flex flex-col overflow-hidden rounded-2xl bg-[#FFF9F0] shadow-sm ring-1 ring-black/5 ${
                  a.sector === "Sector 39" ? "md:col-span-2 lg:col-span-3" : ""
                }`}
              >
                <div className={`h-2 ${a.bar}`} aria-hidden="true" />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#0E3B43] px-3 py-1 text-sm font-bold text-white">
                      {a.sector}
                    </span>
                    <span className="text-sm font-bold text-[#3D5558]">{a.landmark}</span>
                    <span className={`ml-auto rounded-full px-3 py-1 text-xs font-bold ${a.badgeStyle}`}>
                      {a.badge}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-extrabold text-[#0E3B43]">{a.heading}</h3>
                  <p className="mt-2 flex-1 leading-relaxed text-[#3D5558]">{a.text}</p>
                  <div className="mt-5">
                    <WhatsAppButton
                      label={`Enquire from ${a.sector}`}
                      href={waLink(
                        `Hello Satvik Yoga, I live near ${a.sector} (${a.landmark}), Gurgaon. I am looking for home yoga classes. Please share availability, timings and fees.`
                      )}
                      className="w-full !py-3 text-sm sm:w-auto"
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-8 rounded-2xl bg-[#FFE9C2] p-5 text-sm font-semibold leading-relaxed text-[#5A3A00] sm:text-base">
            These are enquiry areas, not a guarantee of coverage within 1–2 km.
            Confirm your exact address and the available travel distance
            directly with Satvik Yoga.
          </p>
        </div>
      </section>

      {/* ============================ BEFORE BOOKING ============================ */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="grid items-start gap-10 md:grid-cols-[1fr_0.8fr]">
          <div>
            <SectionTitle
              eyebrow="Get ready to enquire"
              title="What to Discuss Before Booking a Home Yoga Session"
            />
            <p className="mt-4 text-lg leading-relaxed text-[#3D5558]">
              Every student may have different goals, experience levels and
              scheduling requirements. Before arranging a home visit, share
              the information needed to discuss a suitable session.
            </p>
            <ul className="mt-6 space-y-3">
              {discuss.map((d) => (
                <li key={d} className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5">
                  <span
                    className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#0E3B43] text-sm font-bold text-white"
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                  <span className="font-semibold text-[#0E3B43]">{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-3xl shadow-xl ring-4 ring-white">
            <Image
              src="/rope-wall-yoga-practice-gurgaon.webp"
              alt="Student practicing a supported backbend on a yoga mat while holding wall ropes under guidance"
              fill
              sizes="(min-width: 768px) 35vw, 90vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* ============================ HOW IT WORKS ============================ */}
      <section className="bg-gradient-to-br from-[#FFE9C2] via-[#FFD9CC] to-[#FBD3E1] py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="Simple steps" title="How to Enquire About a Home Visit" />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s} className="rounded-2xl bg-white p-5 shadow-sm">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#F4693E] text-lg font-extrabold text-white">
                  {i + 1}
                </span>
                <p className="mt-3 text-sm font-semibold leading-relaxed text-[#0E3B43]">{s}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============================ WHY ENQUIRE ============================ */}
      <section className="px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="mx-auto max-w-6xl rounded-3xl bg-[#0E3B43] p-6 text-white sm:p-10">
          <SectionTitle eyebrow="Our approach" title="Why Enquire with Satvik Yoga?" light />
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            <p className="leading-relaxed text-teal-50/90">
              Satvik Yoga helps prospective students enquire about available
              yoga programs and suitable class options. For home visits near
              Jharsa, sharing your location first helps establish whether the
              tutor can accommodate your request.
            </p>
            <p className="leading-relaxed text-teal-50/90">
              Contact Satvik Yoga to discuss your requirements, preferred
              schedule and available session options. All home visits are
              subject to confirmation.
            </p>
          </div>
          <WhatsAppButton label="Send My Requirements" className="mt-6 w-full sm:w-auto" />
        </div>
      </section>

      {/* ============================ FAQ ============================ */}
      <section className="mx-auto max-w-3xl px-4 pb-16 sm:px-6 md:pb-24 lg:px-8">
        <SectionTitle eyebrow="Questions" title="Frequently Asked Questions" />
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

      {/* ============================ INTERNAL LINKS ============================ */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="Keep exploring" title="Explore More Yoga Classes in Gurgaon" />
          <p className="mt-4 max-w-2xl leading-relaxed text-[#3D5558]">
            Explore our existing yoga pages to learn more about available
            programs. Contact us to confirm whether a particular program is
            offered as a home visit.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Hatha Yoga Classes in Gurgaon", "Learn more about Hatha Yoga.", "/hatha-yoga-gurgaon", "bg-[#FFE9C2]"],
              ["Therapeutic Yoga", "Information about this program.", "/therapeutic-yoga-gurgaon", "bg-[#E8E1FA]"],
              ["Yoga Trainer at Home in Gurgaon", "Personalized home yoga sessions.", "/yoga-trainer-at-home-gurgaon", "bg-[#FFD9CC]"],
              ["Yoga Classes in Gurgaon", "Studio classes for every level.", "/yoga-classes-gurgaon", "bg-[#D5F3E4]"],
              ["Online Yoga Classes", "Practice from home with live guidance.", "/online-yoga-classes", "bg-[#D6E8FB]"],
              ["Contact Satvik Yoga", "For general enquiries.", "/contact", "bg-[#FBD3E1]"],
            ].map(([title, text, href, bg]) => (
              <Link
                key={href}
                href={href}
                className={`group rounded-2xl p-5 transition hover:-translate-y-1 hover:shadow-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-300 ${bg}`}
              >
                <p className="text-lg font-extrabold text-[#0E3B43]">{title}</p>
                <p className="mt-1 text-sm font-semibold text-[#3D5558]">{text}</p>
                <span className="mt-3 inline-block text-sm font-bold text-[#0E3B43] underline underline-offset-4">
                  Open page
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============================ CTA ============================ */}
      <section className="px-4 pb-28 pt-16 sm:px-6 md:pb-20 lg:px-8">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0E3B43] to-[#145766] px-6 py-12 text-center text-white shadow-2xl sm:px-12">
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#F59E0B]/30 blur-3xl"
            aria-hidden="true"
          />
          <h2 className="relative text-3xl font-extrabold tracking-tight sm:text-4xl">
            Enquire About Home Yoga Classes Near Jharsa
          </h2>
          <p className="relative mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-teal-50/90">
            Looking for a yoga instructor near Sector 39, Jharsa, Gurgaon?
            Contact Satvik Yoga with your sector, nearest landmark and
            preferred timings to check home-visit availability.
          </p>
          <div className="relative mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <WhatsAppButton label="Enquire on WhatsApp" />
            <PillLink href="/contact" variant="solid-amber">
              Contact Page
            </PillLink>
          </div>
        </div>
      </section>

      {/* ===================== FLOATING WHATSAPP BUTTON ===================== */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire about home yoga classes on WhatsApp"
        className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 font-bold text-[#06301A] shadow-2xl shadow-green-900/40 transition hover:bg-[#1FBF5B] focus:outline-none focus-visible:ring-4 focus-visible:ring-green-300 active:scale-95"
      >
        <WhatsAppIcon className="h-6 w-6" />
        <span className="text-sm sm:text-base">WhatsApp</span>
      </a>
    </main>
  );
}
