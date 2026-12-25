import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

/* ------------------------------------------------------------------ */
/*  SETTINGS                                                           */
/* ------------------------------------------------------------------ */
const SITE = "https://www.satvikyog.co.in";
const PAGE_URL = `${SITE}/yoga-classes-nearby-sectors-gurgaon`;
const WHATSAPP_NUMBER = "919992725545"; // country code + number, digits only

const waLink = (msg: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

const mainWhatsapp = waLink(
  "Hello Satvik Yoga, I am looking for home yoga classes in Gurgaon."
);

export const metadata: Metadata = {
  title:
    "Home Yoga Classes Near Sector 36, 44, 45, 46 & Other Areas Gurgaon | Satvik Yoga",
  description:
    "Looking for home yoga classes near Sector 36, 36A, Sector 44, 45, 46, 48, 49, 51, 29, 30, 33, 34 or 35 in Gurgaon? Contact Satvik Yoga for personal yoga sessions at home.",
  keywords: [
    "home yoga classes in Gurgaon",
    "yoga instructor near me Gurgaon",
    "yoga classes near Sector 36 Gurgaon",
    "yoga classes near Sector 44 Gurgaon",
    "yoga classes near Sector 45 Gurgaon",
    "yoga classes near Sector 46 Gurgaon",
    "yoga classes near Sector 48 Gurgaon",
    "yoga classes near Sector 49 Gurgaon",
    "yoga classes near Sector 51 Gurgaon",
    "yoga classes near Sector 29 Gurgaon",
    "yoga classes near Sector 30 Gurgaon",
    "yoga classes near Sector 33 Gurgaon",
    "yoga classes near Sector 34 Gurgaon",
    "yoga classes near Sector 35 Gurgaon",
    "personal yoga trainer Gurgaon",
    "home yoga instructor Gurgaon",
  ],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Home Yoga Classes in Nearby Sectors of Gurgaon | Satvik Yoga",
    description:
      "Explore personal home yoga sessions in selected nearby sectors of Gurgaon. Contact Satvik Yoga to check location availability.",
    url: PAGE_URL,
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
    title: "Home Yoga Classes in Nearby Sectors of Gurgaon | Satvik Yoga",
    description:
      "Personal home yoga sessions in selected nearby sectors of Gurgaon.",
    images: [`${SITE}/home-yoga-classes-jharsa-gurgaon-og.jpg`],
  },
};

const nearbyAreas = [
  {
    title: "Sector 36 and 36A",
    sectors: "Sector 36 / 36A",
    bar: "bg-[#F59E0B]",
    description:
      "Residents of Sector 36 and Sector 36A can contact us to enquire about personal yoga sessions at home.",
  },
  {
    title: "Sector 44, 45 and 46",
    sectors: "Sector 44 / 45 / 46",
    bar: "bg-[#F4693E]",
    description:
      "Looking for a yoga instructor near Sector 44, 45 or 46? Ask us about available home yoga sessions in your area.",
  },
  {
    title: "Sector 48, 49 and 51 – Sohna Road Side",
    sectors: "Sector 48 / 49 / 51 (Sohna Road side)",
    bar: "bg-[#1FA68A]",
    description:
      "If you live around Sector 48, 49 or 51 near Sohna Road, contact Satvik Yoga to check whether home sessions are available at your location.",
  },
  {
    title: "Sector 29 and 30 – Cyber City Side",
    sectors: "Sector 29 / 30 (Cyber City side)",
    bar: "bg-[#8B6FD6]",
    description:
      "Residents and working professionals around Sector 29 and 30 can enquire about personal yoga classes and convenient home sessions.",
  },
  {
    title: "Sector 33, 34 and 35",
    sectors: "Sector 33 / 34 / 35",
    bar: "bg-[#D6456F]",
    description:
      "We also welcome enquiries from Sector 33, 34 and 35 for individual yoga sessions at home, subject to instructor availability.",
  },
];

const sectorChips = [
  "36", "36A", "44", "45", "46", "48", "49", "51", "29", "30", "33", "34", "35",
];

const benefits = [
  {
    title: "Convenient Home Sessions",
    text: "Practise yoga at home without travelling to a studio. Session arrangements can be discussed according to location and availability.",
  },
  {
    title: "Individual Attention",
    text: "Personal sessions allow the instructor to understand your experience, comfort level and yoga goals.",
  },
  {
    title: "Yoga for Different Goals",
    text: "Enquire about yoga practices for flexibility, general fitness, relaxation and a consistent daily routine.",
  },
  {
    title: "Discuss Your Preferred Schedule",
    text: "Share your preferred days and timings so that available session options can be discussed.",
  },
];

const steps = [
  "Contact Satvik Yoga through WhatsApp.",
  "Share your sector, society or exact locality in Gurgaon.",
  "Tell us your preferred days and timings.",
  "Discuss your yoga goals and preferred class type.",
  "Confirm availability before scheduling your sessions.",
];

const faqs = [
  {
    question: "Do you provide home yoga classes in Sector 36 and 36A Gurgaon?",
    answer:
      "You can contact Satvik Yoga to check home yoga class availability in Sector 36 and 36A. Sessions depend on your exact location and instructor availability.",
  },
  {
    question: "Can I book a personal yoga instructor near Sector 44, 45 or 46?",
    answer:
      "Yes, you can enquire about personal yoga sessions near Sector 44, 45 and 46. Share your location and preferred schedule to check availability.",
  },
  {
    question: "Do you offer yoga classes near Sohna Road?",
    answer:
      "You can enquire about home yoga sessions in Sector 48, 49 and 51 on the Sohna Road side of Gurgaon. Availability is confirmed according to the exact address.",
  },
  {
    question: "Are home yoga classes available near Sector 29 and 30?",
    answer:
      "Please contact us with your location in Sector 29 or 30. We can check whether a home yoga session can be arranged.",
  },
  {
    question: "What types of yoga classes can I enquire about?",
    answer:
      "You can enquire about Hatha Yoga, therapeutic yoga, flexibility-focused yoga and personal yoga sessions. The suitable class depends on your goals and individual requirements.",
  },
  {
    question: "How can I check whether my address is serviceable?",
    answer:
      "Send your sector, society or complete locality and preferred timing through WhatsApp. We will confirm availability before you book.",
  },
];

/* Internal links to the rest of your website */
const hubLinks = [
  {
    title: "Yoga Classes in Gurgaon",
    text: "Studio classes for beginners and experienced practitioners.",
    href: "/yoga-classes-gurgaon",
    bg: "bg-[#D5F3E4]",
  },
  {
    title: "Home Yoga Near Jharsa & Sector 39",
    text: "Home-visit enquiries near the tutor base.",
    href: "/yoga-classes-near-jharsa-gurgaon",
    bg: "bg-[#FFE9C2]",
  },
  {
    title: "Yoga Trainer at Home in Gurgaon",
    text: "Personalized home yoga sessions.",
    href: "/yoga-trainer-at-home-gurgaon",
    bg: "bg-[#FFD9CC]",
  },
  {
    title: "Hatha Yoga Gurgaon",
    text: "Postures, breathing and mindful movement.",
    href: "/hatha-yoga-gurgaon",
    bg: "bg-[#FBD3E1]",
  },
  {
    title: "Therapeutic Yoga Gurgaon",
    text: "Guided therapeutic-oriented practice.",
    href: "/therapeutic-yoga-gurgaon",
    bg: "bg-[#E8E1FA]",
  },
  {
    title: "Corporate Yoga",
    text: "Yoga sessions for teams and workplaces.",
    href: "/corporate",
    bg: "bg-[#D6E8FB]",
  },
  {
    title: "Online Yoga Classes",
    text: "Practice from home with live guidance.",
    href: "/online-yoga-classes",
    bg: "bg-[#FFE9C2]",
  },
  {
    title: "Yoga Classes in Delhi",
    text: "Enquiries from students in Delhi.",
    href: "/yoga-classes-delhi",
    bg: "bg-[#D5F3E4]",
  },
  {
    title: "All Yoga Classes",
    text: "Browse every class we offer.",
    href: "/classes",
    bg: "bg-[#FFD9CC]",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Home Yoga Classes in Nearby Sectors of Gurgaon",
      serviceType: "Personal home-visit yoga sessions",
      provider: { "@type": "Organization", name: "Satvik Yoga", url: SITE },
      areaServed: [
        "Sector 36, Gurgaon",
        "Sector 36A, Gurgaon",
        "Sector 44, Gurgaon",
        "Sector 45, Gurgaon",
        "Sector 46, Gurgaon",
        "Sector 48, Gurgaon",
        "Sector 49, Gurgaon",
        "Sector 51, Gurgaon",
        "Sector 29, Gurgaon",
        "Sector 30, Gurgaon",
        "Sector 33, Gurgaon",
        "Sector 34, Gurgaon",
        "Sector 35, Gurgaon",
      ].map((name) => ({ "@type": "Place", name })),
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
          name: "Home Yoga Classes in Nearby Sectors",
          item: PAGE_URL,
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
  href = mainWhatsapp,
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
export default function NearbySectorsYogaPage() {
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
              <span>Nearby Sectors</span>
            </nav>

            <p className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-bold uppercase tracking-widest text-[#FBB02D] ring-1 ring-white/20">
              Personal Yoga Sessions in Gurgaon
            </p>

            <h1 className="mt-4 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Home Yoga Classes in Nearby Sectors of Gurgaon
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-teal-50/90">
              Looking for a personal yoga instructor near Sector 36, 36A, 44,
              45, 46, 48, 49, 51, 29, 30, 33, 34 or 35 in Gurgaon? Satvik Yoga
              welcomes enquiries for personal yoga sessions at home. Contact us
              to check availability in your area.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton label="Enquire on WhatsApp" />
              <PillLink href="#areas">Find Your Sector</PillLink>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm md:max-w-none">
            <div
              className="absolute -inset-3 -rotate-3 rounded-[2rem] bg-gradient-to-br from-[#F59E0B] to-[#F4693E]"
              aria-hidden="true"
            />
            <div className="relative aspect-[3/4] overflow-hidden rounded-[1.75rem] shadow-2xl ring-4 ring-white/10">
              <Image
                src="/home-yoga-class-gurgaon-yoga-wheel-practice.webp"
                alt="Student practicing a leg stretch with a yoga wheel during a personal home yoga session in Gurgaon"
                fill
                priority
                sizes="(min-width: 768px) 40vw, 90vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ========================= SECTOR CHIPS ========================= */}
      <section aria-label="Tap your sector" className="relative z-10 -mt-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-3xl bg-white p-5 shadow-2xl ring-1 ring-black/5 sm:p-6">
          <p className="text-center text-sm font-bold uppercase tracking-widest text-[#F4693E]">
            Tap your sector to enquire on WhatsApp
          </p>
          <ul className="mt-4 flex flex-wrap justify-center gap-2">
            {sectorChips.map((s) => (
              <li key={s}>
                <a
                  href={waLink(
                    `Hello Satvik Yoga, I live in Sector ${s}, Gurgaon. I am looking for home yoga classes. Please share availability, timings and fees.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full bg-[#E1F5EF] px-4 py-2 text-sm font-bold text-[#0B5E4B] transition hover:bg-[#25D366] hover:text-[#06301A] focus:outline-none focus-visible:ring-4 focus-visible:ring-green-300"
                >
                  Sector {s}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============================ INTRODUCTION ============================ */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <SectionTitle eyebrow="At your home" title="Personal Yoga Instructor Near You in Gurgaon" />
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <p className="text-lg leading-relaxed text-[#3D5558]">
            Finding time to travel to a yoga studio can be difficult with a busy
            daily routine. Personal yoga sessions at home can offer a
            convenient way to include yoga in your lifestyle.
          </p>
          <p className="leading-relaxed text-[#3D5558]">
            Satvik Yoga is based near the Sector 39 and Jharsa area of Gurgaon.
            We welcome enquiries from nearby residential and commercial sectors
            for home yoga sessions. Our instructor visits students at home
            where the location and schedule are serviceable. See our{" "}
            <Link
              href="/yoga-classes-near-jharsa-gurgaon"
              className="font-bold text-[#B4236A] underline decoration-2 underline-offset-4 hover:text-[#8C1F45]"
            >
              home yoga page for Jharsa and Sector 39
            </Link>
            .
          </p>
          <p className="leading-relaxed text-[#3D5558]">
            Whether your goal is to improve flexibility, build a regular yoga
            routine or explore therapeutic yoga, you can contact us to discuss
            your requirements and suitable class options.
          </p>
        </div>
      </section>

      {/* ============================ AREAS ============================ */}
      <section id="areas" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="Where we answer enquiries" title="Areas We Welcome Enquiries From" />
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#3D5558]">
            We welcome home yoga enquiries from the following sectors of
            Gurgaon. Actual service availability depends on the exact address,
            travel distance and instructor schedule.
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {nearbyAreas.map((a) => (
              <article
                key={a.title}
                className="flex flex-col overflow-hidden rounded-2xl bg-[#FFF9F0] shadow-sm ring-1 ring-black/5"
              >
                <div className={`h-2 ${a.bar}`} aria-hidden="true" />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-extrabold text-[#0E3B43]">{a.title}</h3>
                  <p className="mt-2 flex-1 leading-relaxed text-[#3D5558]">{a.description}</p>
                  <div className="mt-5">
                    <WhatsAppButton
                      label="Check My Area"
                      href={waLink(
                        `Hello Satvik Yoga, I live near ${a.sectors}, Gurgaon. Please share availability for home yoga classes.`
                      )}
                      className="w-full !py-3 text-sm sm:w-auto"
                    />
                  </div>
                </div>
              </article>
            ))}

            {/* Link card to the Jharsa page */}
            <article className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#0E3B43] to-[#145766] p-6 text-white shadow-sm">
              <div>
                <h3 className="text-xl font-extrabold">Near Sector 39 or Jharsa?</h3>
                <p className="mt-2 leading-relaxed text-teal-50/90">
                  The tutor base is near Sector 39 and Jharsa, with the
                  initial service focus around 1–2 km.
                </p>
              </div>
              <PillLink
                href="/yoga-classes-near-jharsa-gurgaon"
                variant="solid-amber"
                className="mt-5 w-full !py-3 text-sm sm:w-auto"
              >
                See Jharsa Page
              </PillLink>
            </article>
          </div>
        </div>
      </section>

      {/* ============================ BENEFITS ============================ */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <SectionTitle eyebrow="Why home yoga" title="Why Choose Personal Yoga Classes at Home?" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {benefits.map((b, i) => (
            <article key={b.title} className="flex gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#F4693E] text-lg font-extrabold text-white">
                {i + 1}
              </span>
              <div>
                <h3 className="text-lg font-extrabold text-[#0E3B43]">{b.title}</h3>
                <p className="mt-1 leading-relaxed text-[#3D5558]">{b.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ============================ SERVICES ============================ */}
      <section className="bg-gradient-to-br from-[#FFE9C2] via-[#FFD9CC] to-[#FBD3E1] py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="What you can learn" title="Yoga Classes You Can Enquire About" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <article className="flex flex-col rounded-3xl bg-white p-6 shadow-sm">
              <h3 className="text-xl font-extrabold text-[#0E3B43]">Hatha Yoga</h3>
              <p className="mt-2 flex-1 leading-relaxed text-[#3D5558]">
                Explore traditional yoga postures, breathing practices and
                mindful movement through Hatha Yoga sessions.
              </p>
              <PillLink href="/hatha-yoga-gurgaon" variant="solid-dark" className="mt-5 !py-3 text-sm">
                Explore Hatha Yoga
              </PillLink>
            </article>
            <article className="flex flex-col rounded-3xl bg-white p-6 shadow-sm">
              <h3 className="text-xl font-extrabold text-[#0E3B43]">Therapeutic Yoga</h3>
              <p className="mt-2 flex-1 leading-relaxed text-[#3D5558]">
                Enquire about therapeutic yoga practices based on your
                individual needs and suitability.
              </p>
              <PillLink href="/therapeutic-yoga-gurgaon" variant="solid-dark" className="mt-5 !py-3 text-sm">
                Explore Therapeutic Yoga
              </PillLink>
            </article>
            <article className="flex flex-col rounded-3xl bg-white p-6 shadow-sm">
              <h3 className="text-xl font-extrabold text-[#0E3B43]">Personal Yoga Sessions</h3>
              <p className="mt-2 flex-1 leading-relaxed text-[#3D5558]">
                Discuss one-to-one home yoga sessions according to your
                location, experience and goals.
              </p>
              <PillLink href="/yoga-trainer-at-home-gurgaon" variant="solid-dark" className="mt-5 !py-3 text-sm">
                Yoga Trainer at Home
              </PillLink>
            </article>
          </div>
        </div>
      </section>

      {/* ============================ HOW TO ENQUIRE ============================ */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <SectionTitle eyebrow="Simple steps" title="How to Enquire About Home Yoga Classes" />
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((s, i) => (
            <li key={s} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#0E3B43] text-lg font-extrabold text-white">
                {i + 1}
              </span>
              <p className="mt-3 text-sm font-semibold leading-relaxed text-[#0E3B43]">{s}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8">
          <WhatsAppButton label="Start on WhatsApp" className="w-full sm:w-auto" />
        </div>
      </section>

      {/* ============================ FAQ ============================ */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="Questions" title="Frequently Asked Questions" />
          <div className="mt-8 space-y-3">
            {faqs.map((f) => (
              <details
                key={f.question}
                className="group rounded-2xl bg-[#FFF9F0] p-5 ring-1 ring-black/5 open:bg-white open:ring-[#F59E0B]"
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
        </div>
      </section>

      {/* ============================ EXPLORE MORE (INTERNAL LINKS) ============================ */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <SectionTitle eyebrow="Keep exploring" title="Explore More Yoga Services" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {hubLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`group rounded-2xl p-5 transition hover:-translate-y-1 hover:shadow-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-300 ${l.bg}`}
            >
              <p className="text-lg font-extrabold text-[#0E3B43]">{l.title}</p>
              <p className="mt-1 text-sm font-semibold text-[#3D5558]">{l.text}</p>
              <span className="mt-3 inline-block text-sm font-bold text-[#0E3B43] underline underline-offset-4">
                Open page
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ============================ CTA ============================ */}
      <section className="px-4 pb-28 sm:px-6 md:pb-20 lg:px-8">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0E3B43] to-[#145766] px-6 py-12 text-center text-white shadow-2xl sm:px-12">
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#F59E0B]/30 blur-3xl"
            aria-hidden="true"
          />
          <h2 className="relative text-3xl font-extrabold tracking-tight sm:text-4xl">
            Looking for a Home Yoga Instructor in Gurgaon?
          </h2>
          <p className="relative mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-teal-50/90">
            Contact Satvik Yoga with your sector and location. We will help you
            check whether personal home yoga sessions are available in your
            area.
          </p>
          <div className="relative mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <WhatsAppButton
              label="Contact Satvik Yoga"
              href={waLink(
                "Hello Satvik Yoga, please share details about home yoga classes in my area."
              )}
            />
            <PillLink href="/contact" variant="solid-amber">
              Contact Page
            </PillLink>
          </div>
        </div>
      </section>

      {/* ===================== FLOATING WHATSAPP BUTTON ===================== */}
      <a
        href={mainWhatsapp}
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
