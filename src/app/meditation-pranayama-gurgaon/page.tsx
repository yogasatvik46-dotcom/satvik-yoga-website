import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

/* ------------------------------------------------------------------ */
/*  SETTINGS                                                           */
/* ------------------------------------------------------------------ */
const SITE = "https://www.satvikyog.co.in";
const PAGE_URL = `${SITE}/meditation-pranayama-gurgaon`;
const WHATSAPP_NUMBER = "919992725545"; // country code + number, digits only

const waLink = (msg: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

const mainWhatsapp = waLink(
  "Hello Satvik Yoga, I want to enquire about meditation and pranayama classes in Gurgaon."
);

export const metadata: Metadata = {
  title: "Meditation and Pranayama Classes in Gurgaon | Satvik Yoga",
  description:
    "Explore meditation and pranayama classes with Satvik Yoga in Gurgaon. Learn breathing techniques, mindfulness, guided meditation and relaxation practices for beginners and regular practitioners.",
  keywords: [
    "Meditation Classes in Gurgaon",
    "Meditation Classes in Gurugram",
    "Pranayama Classes in Gurgaon",
    "Pranayama Yoga Classes Gurgaon",
    "Meditation and Pranayama in Gurgaon",
    "Guided Meditation Classes",
    "Meditation for Beginners",
    "Pranayama for Beginners",
    "Breathing Exercises in Gurgaon",
    "Yoga Breathing Techniques",
    "Daily Meditation Practice",
    "Daily Pranayama Exercises",
    "Mindfulness Meditation Classes",
    "Deep Breathing Exercises",
    "Yoga for Mental Relaxation",
    "Meditation for Stress Management",
    "Breathing Exercises for Relaxation",
    "Traditional Pranayama Practice",
    "Meditation and Breathing Yoga",
    "Yoga Meditation Classes Near Me",
    "Personal Meditation Instructor Gurgaon",
    "Online Meditation Classes",
    "Meditation and Pranayama for Beginners",
    "Morning Meditation Classes Gurgaon",
    "Pranayama Training Gurgaon",
  ],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Meditation and Pranayama Classes in Gurgaon | Satvik Yoga",
    description:
      "Learn meditation, pranayama, breathing awareness and mindfulness practices with Satvik Yoga.",
    url: PAGE_URL,
    siteName: "Satvik Yoga",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${SITE}/therapeutic-yoga-og.jpg`,
        width: 1200,
        height: 630,
        alt: "Seated meditation practice with Satvik Yoga in Gurgaon",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Meditation and Pranayama Classes in Gurgaon | Satvik Yoga",
    description:
      "Explore guided meditation, pranayama and breathing practices with Satvik Yoga in Gurgaon.",
    images: [`${SITE}/therapeutic-yoga-og.jpg`],
  },
};

const benefits = [
  "Breathing awareness",
  "Mindfulness and concentration",
  "Relaxation and calmness",
  "Better awareness of thoughts and emotions",
  "Development of a regular meditation routine",
  "Improved attention during daily activities",
  "Connection between breathing and mindful movement",
];

const pranayamaTypes = [
  {
    name: "Anulom Vilom",
    bar: "bg-[#F59E0B]",
    text: "Anulom Vilom is a traditional alternate-nostril breathing practice. Students learn the technique gradually with attention to comfortable and controlled breathing.",
  },
  {
    name: "Nadi Shodhana",
    bar: "bg-[#1FA68A]",
    text: "Nadi Shodhana is another traditional alternate-nostril breathing practice. It is commonly included in yogic breathing routines.",
  },
  {
    name: "Bhramari Pranayama",
    bar: "bg-[#8B6FD6]",
    text: "Bhramari is commonly known as humming bee breath. It involves producing a gentle humming sound during exhalation.",
  },
  {
    name: "Ujjayi Breathing",
    bar: "bg-[#2F7FD1]",
    text: "Ujjayi is a yogic breathing technique involving a gentle, controlled sound during breathing. It is used in certain traditional yoga practices.",
  },
  {
    name: "Kapalabhati",
    bar: "bg-[#D6456F]",
    caution: true,
    text: "Kapalabhati is a traditional yogic cleansing practice involving active exhalations. It is not suitable for everyone and should only be learnt under appropriate guidance after considering individual health circumstances.",
  },
];

const meditationTypes = [
  "Mindfulness meditation",
  "Breath awareness meditation",
  "Guided meditation",
  "Mantra meditation",
  "Concentration meditation",
  "Relaxation and awareness practices",
];

const faqs = [
  {
    question: "What is the difference between meditation and pranayama?",
    answer:
      "Pranayama focuses on breathing awareness and breathing techniques, while meditation focuses on attention, concentration and awareness. Both can be included in a yoga routine.",
  },
  {
    question: "Can beginners learn pranayama?",
    answer:
      "Yes. Beginners can start by observing natural breathing and learning simple techniques with appropriate guidance. Advanced practices should not be attempted without suitable instruction.",
  },
  {
    question: "Which pranayama is suitable for beginners?",
    answer:
      "The appropriate technique depends on individual circumstances. Beginners should first learn comfortable natural breathing and seek guidance before practising specific techniques.",
  },
  {
    question: "How long should I meditate every day?",
    answer:
      "Beginners can start with a short, manageable period and gradually develop a consistent routine according to their comfort and schedule.",
  },
  {
    question: "Can meditation help with relaxation?",
    answer:
      "Meditation can provide dedicated time for mindfulness, concentration and relaxation. Individual experiences and results can vary.",
  },
  {
    question: "Can I practise meditation and pranayama at home?",
    answer:
      "Yes. Many basic practices can be explored at home after learning suitable techniques. Appropriate guidance is important, especially for more advanced breathing methods.",
  },
  {
    question: "Where can I enquire about meditation classes in Gurgaon?",
    answer:
      "You can contact Satvik Yoga through our website to ask about meditation and pranayama practice options, availability and schedules in Gurgaon.",
  },
];

/* Internal links (your own links are kept; /corporate-yoga-gurgaon is corrected to /corporate) */
const hubLinks = [
  { title: "Yoga Classes", text: "Browse every class we offer.", href: "/classes", bg: "bg-[#D5F3E4]" },
  { title: "Hatha Yoga Classes in Gurgaon", text: "Postures, breathing and mindful movement.", href: "/hatha-yoga-gurgaon", bg: "bg-[#FFE9C2]" },
  { title: "Ashtanga Yoga Classes in Gurgaon", text: "A structured approach to movement and breath.", href: "/ashtanga-yoga-gurgaon", bg: "bg-[#FFD9CC]" },
  { title: "Yoga for Fitness in Gurgaon", text: "Strength, flexibility and a regular routine.", href: "/yoga-for-fitness-gurgaon", bg: "bg-[#FBD3E1]" },
  { title: "Therapeutic Yoga", text: "Guided therapeutic-oriented practice.", href: "/therapeutic-yoga-gurgaon", bg: "bg-[#E8E1FA]" },
  { title: "Corporate Yoga Classes in Gurgaon", text: "Workplace wellness sessions for teams.", href: "/corporate", bg: "bg-[#D6E8FB]" },
  { title: "Yoga Trainer at Home", text: "Personalized home yoga sessions.", href: "/yoga-trainer-at-home-gurgaon", bg: "bg-[#FFE9C2]" },
  { title: "Contact Satvik Yoga", text: "Ask about timings and availability.", href: "/contact", bg: "bg-[#D5F3E4]" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Meditation and Pranayama Classes in Gurgaon",
      serviceType: "Meditation and pranayama guidance",
      provider: { "@type": "Organization", name: "Satvik Yoga", url: SITE },
      areaServed: [
        { "@type": "City", name: "Gurgaon" },
        { "@type": "City", name: "Gurugram" },
      ],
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
          name: "Meditation and Pranayama Classes in Gurgaon",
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
          light ? "text-[#FBB02D]" : "text-[#8B6FD6]"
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
export default function MeditationPranayamaGurgaonPage() {
  return (
    <main className="overflow-x-hidden bg-[#F6F3FC] text-[#1B2B2E]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ============================ HERO ============================ */}
      <section className="relative overflow-hidden bg-[#0E3B43] text-white">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#8B6FD6]/35 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-[#1FA68A]/25 blur-3xl"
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
              <span>Meditation and Pranayama</span>
            </nav>

            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Meditation and Pranayama Classes in Gurgaon
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-teal-50/90">
              Satvik Yoga offers guidance for people interested in meditation,
              pranayama and mindful breathing practices in Gurgaon. These
              traditional practices encourage awareness of breathing,
              concentration, relaxation and a balanced approach to daily life.
            </p>
            <p className="mt-3 max-w-xl leading-relaxed text-teal-50/80">
              Whether you are new to meditation or want to develop a more
              consistent pranayama routine, learning with appropriate guidance
              can help you understand the foundations of these practices.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton label="Enquire on WhatsApp" />
              <PillLink href="/contact">Contact Page</PillLink>
            </div>

            <ul className="mt-8 flex flex-wrap gap-2 text-sm font-semibold">
              {["Beginners welcome", "Guided meditation", "Breathing awareness"].map((t) => (
                <li
                  key={t}
                  className="rounded-full bg-white/10 px-4 py-1.5 text-teal-50 ring-1 ring-white/20"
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
                alt="Yoga teacher in seated meditation with eyes closed and hands resting on knees during a meditation and pranayama practice"
                fill
                priority
                sizes="(min-width: 768px) 40vw, 90vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===================== SAFETY NOTICE ===================== */}
      <section className="relative z-10 -mt-6 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl items-start gap-4 rounded-2xl bg-[#FFF4D6] p-5 shadow-xl ring-1 ring-amber-300/60">
          <span
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#F59E0B] font-extrabold text-[#2A1A00]"
            aria-hidden="true"
          >
            !
          </span>
          <p className="text-sm leading-relaxed text-[#5A3A00] sm:text-base">
            <strong>Practise safely:</strong> breathing practices should never
            involve forcing the breath. If you are pregnant or have a medical
            condition, consult a qualified healthcare professional before
            starting new breathing practices. Stop any practice that causes
            dizziness, discomfort or breathlessness.
          </p>
        </div>
      </section>

      {/* ===================== WHAT IS MEDITATION / PRANAYAMA ===================== */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
            <h2 className="text-2xl font-extrabold text-[#0E3B43] sm:text-3xl">What Is Meditation?</h2>
            <p className="mt-4 leading-relaxed text-[#3D5558]">
              Meditation is a practice that involves directing attention and
              developing awareness. It can include focusing on the breath,
              observing thoughts, repeating a mantra or practising guided
              relaxation.
            </p>
            <p className="mt-3 leading-relaxed text-[#3D5558]">
              Regular meditation provides dedicated time to practise
              concentration, mindfulness and self-awareness. Beginners can
              start with simple techniques and gradually develop a comfortable
              routine.
            </p>
          </article>

          <article className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
            <h2 className="text-2xl font-extrabold text-[#0E3B43] sm:text-3xl">What Is Pranayama in Yoga?</h2>
            <p className="mt-4 leading-relaxed text-[#3D5558]">
              Pranayama is a traditional yogic practice involving awareness and
              regulation of breathing. It is an important part of many yoga
              traditions and is practised through different breathing
              techniques.
            </p>
            <p className="mt-3 leading-relaxed text-[#3D5558]">
              Pranayama encourages students to observe the breath and learn
              appropriate breathing patterns. Techniques should be introduced
              progressively, without forcing the breath or holding it beyond
              individual comfort.
            </p>
          </article>
        </div>

        <div className="mt-6 rounded-3xl bg-gradient-to-r from-[#8B6FD6] to-[#1FA68A] p-6 text-white sm:p-8">
          <h2 className="text-2xl font-extrabold sm:text-3xl">
            Difference Between Meditation and Pranayama
          </h2>
          <div className="mt-3 grid gap-4 md:grid-cols-2">
            <p className="leading-relaxed text-white/95">
              Meditation and pranayama are related but have different areas of
              focus. Pranayama focuses on breathing awareness and breathing
              techniques, while meditation focuses on attention, concentration
              and awareness.
            </p>
            <p className="leading-relaxed text-white/95">
              Both practices can be included in a yoga routine. Some students
              prefer to practise gentle breathing exercises before meditation
              as part of their personal practice.
            </p>
          </div>
        </div>
      </section>

      {/* ============================ BENEFITS ============================ */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="What you may explore" title="Benefits of Meditation and Pranayama" />
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#3D5558]">
            Consistent and suitable meditation and pranayama practice may
            support different aspects of personal well-being, including:
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b) => (
              <li
                key={b}
                className="flex items-start gap-3 rounded-2xl bg-[#F6F3FC] p-4 ring-1 ring-black/5"
              >
                <span
                  className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#0E3B43] text-sm font-bold text-white"
                  aria-hidden="true"
                >
                  ✓
                </span>
                <span className="font-semibold text-[#0E3B43]">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============================ PRANAYAMA TYPES ============================ */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <SectionTitle eyebrow="Breathing techniques" title="Different Types of Pranayama" />
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#3D5558]">
          There are several traditional pranayama techniques. Each has its own
          method and should be learnt with appropriate guidance. Some commonly
          known practices include:
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pranayamaTypes.map((p) => (
            <article
              key={p.name}
              className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5"
            >
              <div className={`h-2 ${p.bar}`} aria-hidden="true" />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-xl font-extrabold text-[#0E3B43]">{p.name}</h3>
                  {p.caution ? (
                    <span className="rounded-full bg-[#FFE9C2] px-3 py-1 text-xs font-bold text-[#7A4B00]">
                      Learn with guidance only
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 leading-relaxed text-[#3D5558]">{p.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ============================ MEDITATION TYPES ============================ */}
      <section className="bg-gradient-to-br from-[#E8E1FA] via-[#FDE4EC] to-[#E1F5EF] py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="Ways to meditate" title="Different Types of Meditation" />
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#3D5558]">
            Meditation can be approached in different ways. A suitable
            technique depends on personal preference, experience and comfort.
          </p>
          <ul className="mt-8 flex flex-wrap gap-3">
            {meditationTypes.map((m) => (
              <li
                key={m}
                className="rounded-full bg-white px-5 py-3 text-sm font-bold text-[#0E3B43] shadow-sm ring-1 ring-black/5 sm:text-base"
              >
                {m}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============================ BEGINNERS ============================ */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl ring-4 ring-white">
            <Image
              src="/yoga-studio-meditation-class-gurgaon.webp"
              alt="Group of students practicing seated meditation and breathing together in the Satvik Yoga studio in Gurgaon"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionTitle eyebrow="Start gently" title="Meditation and Pranayama for Beginners" />
            <p className="mt-4 text-lg leading-relaxed text-[#3D5558]">
              Beginners do not need previous meditation experience to start. A
              simple introduction can focus on comfortable sitting, observing
              natural breathing and practising short periods of attention.
            </p>
            <p className="mt-3 leading-relaxed text-[#3D5558]">
              Pranayama should also be introduced gradually. Students should
              first become familiar with natural breathing before learning
              more specific techniques. Breathing should never be forced.
            </p>
            <WhatsAppButton
              label="Ask About Beginner Sessions"
              href={waLink(
                "Hello Satvik Yoga, I am a beginner and want to learn meditation and pranayama in Gurgaon."
              )}
              className="mt-6 w-full sm:w-auto"
            />
          </div>
        </div>
      </section>

      {/* ============================ ROUTINE / RELAXATION / PROFESSIONALS ============================ */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="Make it a habit" title="Daily Practice, Relaxation and Busy Schedules" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <article className="rounded-3xl bg-[#FFE9C2] p-6">
              <h3 className="text-xl font-extrabold text-[#0E3B43]">
                Daily Meditation and Pranayama Practice
              </h3>
              <p className="mt-3 leading-relaxed text-[#4A3420]">
                A regular routine can help you make time for mindful breathing
                and meditation. Some people prefer morning practice, while
                others choose a convenient time during the day.
              </p>
              <p className="mt-3 leading-relaxed text-[#4A3420]">
                A simple routine may include sitting comfortably, observing
                natural breathing, practising a suitable breathing technique
                and spending a few minutes in meditation. The duration should
                be appropriate for your experience and comfort.
              </p>
            </article>

            <article className="rounded-3xl bg-[#E8E1FA] p-6">
              <h3 className="text-xl font-extrabold text-[#0E3B43]">
                Meditation and Pranayama for Relaxation
              </h3>
              <p className="mt-3 leading-relaxed text-[#3D2F6B]">
                Many people explore meditation and breathing awareness as part
                of their relaxation routine. These practices offer dedicated
                time to slow down, observe the breath and bring attention to
                the present moment.
              </p>
              <p className="mt-3 leading-relaxed text-[#3D2F6B]">
                Meditation is not about forcing the mind to stop thinking.
                Instead, students gradually learn to notice thoughts and
                return their attention to a chosen point of focus.
              </p>
            </article>

            <article className="rounded-3xl bg-[#D5F3E4] p-6">
              <h3 className="text-xl font-extrabold text-[#0E3B43]">
                Meditation and Pranayama for Working Professionals
              </h3>
              <p className="mt-3 leading-relaxed text-[#1F4A3C]">
                Busy schedules can make it difficult to find time for personal
                wellness. Meditation and pranayama can provide an opportunity
                to include breathing awareness and relaxation in a daily
                routine.
              </p>
              <p className="mt-3 leading-relaxed text-[#1F4A3C]">
                Working professionals and organisations can also explore
                workplace wellness sessions. Visit our{" "}
                <Link
                  href="/corporate"
                  className="font-bold underline decoration-2 underline-offset-4"
                >
                  Corporate Yoga Classes in Gurgaon
                </Link>{" "}
                page for more information.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ============================ YOGA CONNECTION + WHY SATVIK ============================ */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
            <h2 className="text-2xl font-extrabold text-[#0E3B43] sm:text-3xl">
              Meditation and Pranayama as Part of Yoga Practice
            </h2>
            <p className="mt-4 leading-relaxed text-[#3D5558]">
              Yoga includes more than physical postures. Breathing practices,
              concentration and meditation are also important parts of
              traditional yoga practice.
            </p>
            <p className="mt-3 leading-relaxed text-[#3D5558]">
              Combining appropriate yoga postures with breathing awareness and
              meditation can create a more complete personal yoga routine.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <PillLink href="/hatha-yoga-gurgaon" variant="outline-dark" className="!py-2.5 text-sm">
                Hatha Yoga
              </PillLink>
              <PillLink href="/classes" variant="outline-dark" className="!py-2.5 text-sm">
                All Yoga Classes
              </PillLink>
            </div>
          </article>

          <article className="rounded-3xl bg-[#0E3B43] p-6 text-white sm:p-8">
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Why Explore Meditation and Pranayama with Satvik Yoga?
            </h2>
            <p className="mt-4 leading-relaxed text-teal-50/90">
              Satvik Yoga encourages students to explore yoga through
              postures, breathing awareness and mindful practice. Whether you
              are a beginner or already familiar with meditation, you can
              discuss your interests and learning goals with us.
            </p>
            <p className="mt-3 leading-relaxed text-teal-50/90">
              The aim is to approach these practices progressively and
              understand techniques according to individual experience and
              comfort.
            </p>
          </article>
        </div>
      </section>

      {/* ============================ GURGAON + SAFETY ============================ */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
          <article className="rounded-3xl bg-gradient-to-br from-[#FFE9C2] to-[#FFD9CC] p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold text-[#0E3B43] sm:text-3xl">
              Meditation and Pranayama Classes in Gurgaon and Gurugram
            </h2>
            <p className="mt-4 leading-relaxed text-[#4A3420]">
              If you are searching for meditation classes, pranayama training
              or breathing exercises in Gurgaon, contact Satvik Yoga to
              enquire about available practice options and schedules. You can
              share your location, experience and preferred timings to discuss
              suitable sessions.
            </p>
            <WhatsAppButton
              label="Share My Location"
              href={waLink(
                "Hello Satvik Yoga, my location in Gurgaon is: ____. My experience: ____. Preferred timings: ____. I am interested in meditation and pranayama."
              )}
              className="mt-5 w-full sm:w-auto"
            />
          </article>

          <article className="rounded-3xl bg-white p-6 shadow-sm ring-2 ring-[#F59E0B]/60 sm:p-8">
            <h2 className="text-2xl font-extrabold text-[#0E3B43] sm:text-3xl">
              Practising Meditation and Pranayama Safely
            </h2>
            <p className="mt-4 leading-relaxed text-[#3D5558]">
              Breathing practices should be learnt carefully and should never
              involve forcing the breath or uncomfortable breath retention.
              Some techniques may not be appropriate for people with
              particular health conditions. If you are pregnant or have a
              medical condition, consult a qualified healthcare professional
              before starting new breathing practices. Stop any practice that
              causes dizziness, discomfort or breathlessness.
            </p>
          </article>
        </div>
      </section>

      {/* ================================ FAQ ================================ */}
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <SectionTitle eyebrow="Questions" title="Frequently Asked Questions About Meditation and Pranayama" />
        <div className="mt-8 space-y-3">
          {faqs.map((f) => (
            <details
              key={f.question}
              className="group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 open:ring-[#8B6FD6]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 focus:outline-none focus-visible:ring-4 focus-visible:ring-violet-300">
                <h3 className="text-lg font-bold text-[#0E3B43]">{f.question}</h3>
                <span
                  aria-hidden="true"
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#E8E1FA] text-xl text-[#4B2FA0] transition group-open:rotate-45"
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
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0E3B43] to-[#145766] px-6 py-12 text-center text-white shadow-2xl sm:px-12">
          <div
            className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-[#8B6FD6]/35 blur-3xl"
            aria-hidden="true"
          />
          <h2 className="relative text-3xl font-extrabold tracking-tight sm:text-4xl">
            Start Your Meditation and Pranayama Journey with Satvik Yoga
          </h2>
          <p className="relative mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-teal-50/90">
            Explore mindful breathing, meditation and traditional pranayama
            practices as part of your yoga journey. Whether you are a beginner
            or a regular practitioner, Satvik Yoga welcomes your enquiry.
          </p>
          <p className="relative mx-auto mt-3 max-w-2xl leading-relaxed text-teal-50/80">
            Contact Satvik Yoga to learn about available meditation and
            pranayama sessions in Gurgaon.
          </p>
          <div className="relative mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <WhatsAppButton label="Enquire on WhatsApp" />
            <PillLink href="/contact" variant="solid-amber">
              Contact Satvik Yoga
            </PillLink>
          </div>
        </div>
      </section>

      {/* ============================ INTERNAL LINKS ============================ */}
      <section className="mx-auto max-w-6xl px-4 pb-28 pt-16 sm:px-6 md:pb-20 md:pt-24 lg:px-8">
        <SectionTitle eyebrow="Keep exploring" title="Explore More Yoga Classes at Satvik Yoga" />
        <p className="mt-4 max-w-2xl leading-relaxed text-[#3D5558]">
          Explore other yoga practices and services available through Satvik
          Yoga.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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

      {/* ===================== FLOATING WHATSAPP BUTTON ===================== */}
      <a
        href={mainWhatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire about meditation and pranayama classes on WhatsApp"
        className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 font-bold text-[#06301A] shadow-2xl shadow-green-900/40 transition hover:bg-[#1FBF5B] focus:outline-none focus-visible:ring-4 focus-visible:ring-green-300 active:scale-95"
      >
        <WhatsAppIcon className="h-6 w-6" />
        <span className="text-sm sm:text-base">WhatsApp</span>
      </a>
    </main>
  );
}
