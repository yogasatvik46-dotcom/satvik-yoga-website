import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

/* ------------------------------------------------------------------ */
/*  SETTINGS                                                           */
/* ------------------------------------------------------------------ */
const WHATSAPP_NUMBER = "919992725545"; // country code + number, digits only
const SITE = "https://www.satvikyog.co.in";
const PAGE_URL = `${SITE}/therapeutic-yoga-gurgaon`;
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Satvik+Yoga+Sector+47+Gurugram";

const waLink = (msg: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

export const metadata: Metadata = {
  title: "Therapeutic Yoga in Gurgaon | Satvik Yoga",
  description:
    "Explore guided therapeutic yoga in Gurgaon at Satvik Yoga, Sector 47 near Subhash Chowk. Learn yoga practices focused on movement, breathing, relaxation and individual needs.",
  keywords: [
    "Therapeutic Yoga Gurgaon",
    "Therapeutic Yoga in Gurgaon",
    "Therapeutic Yoga Gurugram",
    "Therapeutic Yoga Classes Gurgaon",
    "Yoga Therapy Gurgaon",
    "Therapeutic Yoga Sector 47",
    "Therapeutic Yoga for Beginners",
    "Online Therapeutic Yoga India",
  ],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Therapeutic Yoga in Gurgaon | Satvik Yoga",
    description:
      "Explore guided therapeutic yoga at Satvik Yoga in Sector 47, Gurgaon. Learn yoga practices involving movement, breathing and relaxation with appropriate guidance.",
    url: PAGE_URL,
    siteName: "Satvik Yoga",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${SITE}/therapeutic-yoga-og.jpg`,
        width: 1200,
        height: 630,
        alt: "Seated meditation practice during a therapeutic yoga session with Satvik Yoga",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Therapeutic Yoga in Gurgaon | Satvik Yoga",
    description: "Explore guided therapeutic yoga in Gurgaon with Satvik Yoga.",
    images: [`${SITE}/therapeutic-yoga-og.jpg`],
  },
};

const faqs = [
  {
    question: "What is therapeutic yoga?",
    answer:
      "Therapeutic yoga is an approach that uses appropriate yoga postures, movement, breathing awareness and relaxation practices according to an individual's needs and abilities.",
  },
  {
    question: "Is therapeutic yoga suitable for beginners?",
    answer:
      "Therapeutic yoga can be explored by beginners when the practice is appropriate for their experience and individual requirements. Guidance is important when learning new movements or practices.",
  },
  {
    question: "Where is Satvik Yoga located in Gurgaon?",
    answer:
      "Satvik Yoga is located in Sector 47, Gurugram, near Subhash Chowk. Contact us for current class information and availability.",
  },
  {
    question: "Do you offer online therapeutic yoga?",
    answer:
      "Students across India can enquire about available online therapeutic yoga options with Satvik Yoga.",
  },
  {
    question: "Can therapeutic yoga replace medical treatment?",
    answer:
      "Yoga should not be presented as a replacement for medical diagnosis or treatment. If you have a health condition or injury, consult an appropriate healthcare professional and discuss your situation before beginning a new yoga practice.",
  },
  {
    question: "How can I enquire about therapeutic yoga classes?",
    answer:
      "Contact Satvik Yoga with information about your experience, location and practice requirements. We can provide information about available in-person and online options.",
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
      image: `${SITE}/therapeutic-yoga-og.jpg`,
      telephone: `+${WHATSAPP_NUMBER}`,
      description:
        "Guided yoga classes in Gurgaon including therapeutic-oriented yoga, Hatha Yoga, Pranayama and online yoga classes.",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Sector 47, near Subhash Chowk",
        addressLocality: "Gurugram",
        addressRegion: "Haryana",
        addressCountry: "IN",
      },
      areaServed: [
        { "@type": "City", name: "Gurgaon" },
        { "@type": "Country", name: "India" },
      ],
    },
    {
      "@type": "Service",
      name: "Therapeutic Yoga in Gurgaon",
      serviceType: "Therapeutic-oriented yoga classes",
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
          name: "Therapeutic Yoga in Gurgaon",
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
      "border-2 border-white/60 text-white hover:bg-white hover:text-[#0F3D37] focus-visible:ring-white/50",
    "outline-dark":
      "border-2 border-[#0F3D37] text-[#0F3D37] hover:bg-[#0F3D37] hover:text-white focus-visible:ring-emerald-300",
    "solid-dark":
      "bg-[#0F3D37] text-white hover:bg-[#165A51] focus-visible:ring-emerald-300",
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
          light ? "text-[#FBB02D]" : "text-[#8B6FD6]"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-2 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl ${
          light ? "text-white" : "text-[#0F3D37]"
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
export default function TherapeuticYogaGurgaonPage() {
  const forWho = [
    "People looking for gentle and mindful movement",
    "Beginners who want appropriate guidance",
    "People interested in breathing and relaxation practices",
    "People looking to develop a consistent yoga routine",
    "People who prefer a more individually focused practice",
  ];

  const practices = [
    {
      title: "Mindful Movement",
      bar: "bg-[#F59E0B]",
      text: "Guided movement can help students become more aware of posture, movement and physical comfort while practicing yoga.",
    },
    {
      title: "Breathing Practices",
      bar: "bg-[#1FA68A]",
      text: "Breathing awareness is an important part of many yoga practices. Students can learn to coordinate comfortable breathing with movement and relaxation.",
    },
    {
      title: "Relaxation Practices",
      bar: "bg-[#8B6FD6]",
      text: "Relaxation practices can be incorporated into yoga sessions to encourage greater awareness and a calmer practice environment.",
    },
    {
      title: "Yoga Postures",
      bar: "bg-[#D6456F]",
      text: "Yoga postures can be selected and adapted according to the individual level, comfort and practice requirements.",
    },
  ];

  const needs = [
    "Back and mobility-focused yoga practices",
    "Gentle movement and flexibility practices",
    "Breathing and relaxation practices",
    "Yoga for developing body awareness",
    "Individualised yoga practice",
  ];

  const expect = [
    "Discussion of your practice requirements",
    "Appropriate preparation and movement",
    "Guided yoga postures",
    "Breathing awareness",
    "Mindful movement",
    "Relaxation",
  ];

  return (
    <main className="overflow-x-hidden bg-[#F3F8F5] text-[#1B2B27]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ============================ HERO ============================ */}
      <section className="relative overflow-hidden bg-[#0F3D37] text-white">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#8B6FD6]/30 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-[#1FA68A]/25 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-10 sm:px-6 md:grid-cols-[1.1fr_0.9fr] md:pb-24 md:pt-16 lg:px-8">
          <div>
            <nav aria-label="Breadcrumb" className="mb-5 text-sm text-emerald-100/80">
              <Link href="/" className="underline-offset-4 hover:underline">
                Home
              </Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <Link href="/yoga-classes-gurgaon" className="underline-offset-4 hover:underline">
                Yoga Classes in Gurgaon
              </Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <span>Therapeutic Yoga</span>
            </nav>

            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Therapeutic Yoga in Gurgaon
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-emerald-50/90">
              Satvik Yoga offers guided therapeutic yoga practices in Gurgaon
              for people looking to develop a more mindful approach to
              movement, breathing and relaxation.
            </p>
            <p className="mt-3 max-w-xl leading-relaxed text-emerald-50/80">
              Practices can be adapted according to your experience, comfort
              and practice requirements. We focus on appropriate guidance
              rather than forcing difficult postures or movements.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton
                label="Enquire on WhatsApp"
                message="Hi Satvik Yoga! I want to enquire about therapeutic yoga in Gurgaon."
              />
              <PillLink href="/online-yoga-classes">Explore Online Yoga</PillLink>
            </div>

            <ul className="mt-8 flex flex-wrap gap-2 text-sm font-semibold">
              {[
                "Sector 47, Gurugram",
                "Near Subhash Chowk",
                "Online across India",
              ].map((t) => (
                <li
                  key={t}
                  className="rounded-full bg-white/10 px-4 py-1.5 text-emerald-50 ring-1 ring-white/20"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-sm md:max-w-none">
            <div
              className="absolute -inset-3 rotate-3 rounded-[2rem] bg-gradient-to-br from-[#8B6FD6] to-[#1FA68A]"
              aria-hidden="true"
            />
            <div className="relative aspect-[3/4] overflow-hidden rounded-[1.75rem] shadow-2xl ring-4 ring-white/10">
              <Image
                src="/therapeutic-yoga-meditation-gurgaon.webp"
                alt="Yoga teacher in seated meditation with eyes closed on a teal mat during a therapeutic yoga session"
                fill
                priority
                sizes="(min-width: 768px) 40vw, 90vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===================== HEALTH NOTICE (trust + safety) ===================== */}
      <section className="relative z-10 -mt-6 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl items-start gap-4 rounded-2xl bg-[#FFF4D6] p-5 shadow-xl ring-1 ring-amber-300/60">
          <span
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#F59E0B] font-extrabold text-[#2A1A00]"
            aria-hidden="true"
          >
            !
          </span>
          <p className="text-sm leading-relaxed text-[#5A3A00] sm:text-base">
            <strong>Please note:</strong> if you have a medical condition,
            recent injury or specific health concern, consult an appropriate
            healthcare professional before beginning a new exercise or yoga
            programme. Yoga is not a replacement for medical diagnosis or
            treatment.
          </p>
        </div>
      </section>

      {/* ========================= WHAT IS THERAPEUTIC YOGA ========================= */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <SectionTitle eyebrow="The basics" title="What Is Therapeutic Yoga?" />
            <p className="mt-4 text-lg leading-relaxed text-[#3D524D]">
              Therapeutic yoga uses yoga-based practices such as appropriate
              postures, breathing awareness, mindful movement and relaxation
              according to the needs and abilities of the individual.
            </p>
            <p className="mt-4 leading-relaxed text-[#3D524D]">
              The approach can be different from a general yoga class because
              greater attention may be given to comfort, movement patterns,
              breathing and the individual practice requirements.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <PillLink href="/hatha-yoga-gurgaon" variant="outline-dark">
                Compare with Hatha Yoga
              </PillLink>
              <PillLink href="/about" variant="outline-dark">
                Meet the Team
              </PillLink>
            </div>
          </div>

          <div className="relative mx-auto aspect-[9/16] w-full max-w-xs overflow-hidden rounded-3xl shadow-xl ring-4 ring-white md:max-w-sm">
            <Image
              src="/therapeutic-yoga-balance-pose-gurgaon.webp"
              alt="Yoga practitioner holding a standing balance pose with hands in prayer position on a mat with yoga blocks"
              fill
              sizes="(min-width: 768px) 30vw, 80vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* ============================ WHO CAN EXPLORE ============================ */}
      <section className="bg-gradient-to-br from-[#E8E1FA] via-[#FDE4EC] to-[#E1F5EF] py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="Is it right for you?" title="Who Can Explore Therapeutic Yoga?" />
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#3D524D]">
            Therapeutic yoga may be explored by people who want a more
            individualised approach to their yoga practice. The appropriate
            practice depends on the individual and their circumstances.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {forWho.map((w) => (
              <li
                key={w}
                className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5"
              >
                <span
                  className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#0F3D37] text-sm font-bold text-white"
                  aria-hidden="true"
                >
                  ✓
                </span>
                <span className="font-semibold text-[#0F3D37]">{w}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============================ PRACTICES ============================ */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <SectionTitle eyebrow="What we practice" title="Therapeutic Yoga Practices" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {practices.map((p) => (
            <article
              key={p.title}
              className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5"
            >
              <div className={`h-2 ${p.bar}`} aria-hidden="true" />
              <div className="p-6">
                <h3 className="text-xl font-extrabold text-[#0F3D37]">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-[#3D524D]">{p.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ============================ DIFFERENT NEEDS ============================ */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="relative aspect-[3/2] overflow-hidden rounded-3xl shadow-xl ring-4 ring-[#F3F8F5]">
            <Image
              src="/yoga-blocks-and-mat-gurgaon.webp"
              alt="Cork yoga blocks resting on a green yoga mat, props used to adapt yoga postures to individual comfort"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionTitle eyebrow="Personalised practice" title="Therapeutic Yoga for Different Needs" />
            <p className="mt-4 leading-relaxed text-[#3D524D]">
              People often look for therapeutic yoga when they want to work on
              specific movement, lifestyle or wellness goals. The appropriate
              practice should be determined according to the individual rather
              than using the same routine for everyone.
            </p>
            <p className="mt-3 leading-relaxed text-[#3D524D]">
              Satvik Yoga can discuss your requirements and explain the
              available practice options before you join a session.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {needs.map((n) => (
                <li
                  key={n}
                  className="rounded-full bg-[#E1F5EF] px-4 py-1.5 text-sm font-bold text-[#0B5E4B]"
                >
                  {n}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <WhatsAppButton
                label="Discuss My Requirements"
                message="Hi Satvik Yoga! I would like to discuss my requirements for therapeutic yoga."
                className="w-full sm:w-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============================ LOCATION + ONLINE ============================ */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-col rounded-3xl bg-[#0F3D37] p-6 text-white sm:p-8">
            <SectionTitle
              eyebrow="In person"
              title="Therapeutic Yoga in Sector 47, Gurgaon"
              light
            />
            <p className="mt-4 leading-relaxed text-emerald-50/90">
              Satvik Yoga is located in Sector 47, Gurugram, near Subhash
              Chowk. If you are looking for therapeutic yoga in Gurgaon, you
              can contact Satvik Yoga to learn about current classes,
              schedules and availability.
            </p>
            <p className="mt-3 flex-1 leading-relaxed text-emerald-50/90">
              Students from Gurgaon and nearby areas can enquire about
              available in-person therapeutic yoga options.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-[#F59E0B] px-6 py-3.5 text-base font-bold text-[#2A1A00] transition hover:bg-[#FBB02D] focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-300"
              >
                Open in Google Maps
              </a>
              <PillLink href="/yoga-classes-gurgaon">All Gurgaon Classes</PillLink>
            </div>
          </div>

          <div className="flex flex-col rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
            <SectionTitle
              eyebrow="From home"
              title="Online Therapeutic Yoga Classes Across India"
            />
            <p className="mt-4 leading-relaxed text-[#3D524D]">
              You do not need to live in Gurgaon to enquire about online yoga
              practice with Satvik Yoga. Students from different cities across
              India can ask about available online therapeutic yoga options.
            </p>
            <p className="mt-3 flex-1 leading-relaxed text-[#3D524D]">
              Online sessions can be convenient for people who prefer to
              practice from home or cannot regularly attend an in-person class.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <PillLink href="/online-yoga-classes" variant="solid-dark">
                Online Yoga Classes
              </PillLink>
              <PillLink href="/yoga-classes-delhi" variant="outline-dark">
                Yoga Classes in Delhi
              </PillLink>
            </div>
          </div>
        </div>
      </section>

      {/* ============================ WHY SATVIK ============================ */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl items-center gap-6 rounded-3xl bg-gradient-to-r from-[#8B6FD6] to-[#D6456F] p-6 text-white sm:p-8 md:grid-cols-[1fr_auto]">
          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Why Practice Therapeutic Yoga With Satvik Yoga?
            </h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-white/95">
              Satvik Yoga focuses on making yoga accessible through appropriate
              guidance, mindful movement, breathing awareness and relaxation.
              The aim is to help students develop a sustainable yoga practice
              while respecting their individual experience, comfort and
              ability.
            </p>
          </div>
          <PillLink href="/about" className="bg-white !text-[#0F3D37] hover:!bg-[#FFF4D6]">
            Meet the Satvik Yoga Team
          </PillLink>
        </div>
      </section>

      {/* ============================ WHAT TO EXPECT ============================ */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <SectionTitle eyebrow="Your first session" title="What to Expect in a Therapeutic Yoga Session" />
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#3D524D]">
          The exact structure of a therapeutic yoga session can vary depending
          on the individual and the type of practice.
        </p>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {expect.map((e, i) => (
            <li
              key={e}
              className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#8B6FD6] text-lg font-extrabold text-white">
                {i + 1}
              </span>
              <p className="font-bold text-[#0F3D37]">{e}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ================================ FAQ ================================ */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Questions"
            title="Frequently Asked Questions About Therapeutic Yoga"
          />
          <div className="mt-8 space-y-3">
            {faqs.map((f) => (
              <details
                key={f.question}
                className="group rounded-2xl bg-[#F3F8F5] p-5 ring-1 ring-black/5 open:bg-white open:ring-[#8B6FD6]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 focus:outline-none focus-visible:ring-4 focus-visible:ring-violet-300">
                  <h3 className="text-lg font-bold text-[#0F3D37]">{f.question}</h3>
                  <span
                    aria-hidden="true"
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#E8E1FA] text-xl text-[#4B2FA0] transition group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-[#3D524D]">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ================================ CTA ================================ */}
      <section className="px-4 pb-28 pt-16 sm:px-6 md:pb-20 lg:px-8">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-[#0F3D37] px-6 py-12 text-center text-white shadow-2xl sm:px-12">
          <div
            className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-[#8B6FD6]/30 blur-3xl"
            aria-hidden="true"
          />
          <h2 className="relative text-3xl font-extrabold tracking-tight sm:text-4xl">
            Explore Therapeutic Yoga With Satvik Yoga
          </h2>
          <p className="relative mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-emerald-50/90">
            Looking for therapeutic yoga in Gurgaon or online yoga classes
            across India? Contact Satvik Yoga to learn about current practice
            options, schedules and availability.
          </p>
          <div className="relative mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <WhatsAppButton
              label="Enquire Now on WhatsApp"
              message="Hi Satvik Yoga! I want to enquire about therapeutic yoga classes."
            />
            <PillLink href="/contact" variant="solid-amber">
              Contact Page
            </PillLink>
            <PillLink href="/online-yoga-classes">Online Yoga Classes</PillLink>
          </div>
          <p className="relative mt-8 text-sm text-emerald-100/80">
            Also see:{" "}
            <Link href="/yoga-classes-gurgaon" className="font-semibold underline underline-offset-4 hover:text-white">
              Yoga classes in Gurgaon
            </Link>
            {" · "}
            <Link href="/hatha-yoga-gurgaon" className="font-semibold underline underline-offset-4 hover:text-white">
              Hatha Yoga
            </Link>
            {" · "}
            <Link href="/corporate" className="font-semibold underline underline-offset-4 hover:text-white">
              Corporate yoga
            </Link>
            {" · "}
            <Link href="/yoga-classes-delhi" className="font-semibold underline underline-offset-4 hover:text-white">
              Yoga classes in Delhi
            </Link>
          </p>
        </div>
      </section>

      {/* ===================== FLOATING WHATSAPP BUTTON ===================== */}
      <a
        href={waLink("Hi Satvik Yoga! I want to enquire about therapeutic yoga.")}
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
