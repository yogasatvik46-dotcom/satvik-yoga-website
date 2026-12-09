import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

/* ------------------------------------------------------------------ */
/*  SETTINGS                                                           */
/* ------------------------------------------------------------------ */
// WhatsApp number: country code + number, digits only
const WHATSAPP_NUMBER = "919992725545";

const SITE = "https://www.satvikyog.co.in";
const PAGE_URL = `${SITE}/yoga-classes-delhi`;

const waLink = (msg: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

export const metadata: Metadata = {
  title: "Yoga Classes in Delhi | Hatha & Online Yoga | Satvik Yoga",
  description:
    "Explore yoga classes in Delhi with Satvik Yoga. Enquire about Hatha Yoga, therapeutic yoga and guided online yoga classes for beginners and regular practitioners in Delhi.",
  keywords: [
    "Yoga Classes in Delhi",
    "Yoga Classes Delhi",
    "Yoga Teacher in Delhi",
    "Hatha Yoga Classes Delhi",
    "Hatha Yoga Delhi",
    "Therapeutic Yoga Delhi",
    "Online Yoga Classes Delhi",
    "Yoga for Beginners Delhi",
    "Yoga Instructor Delhi",
  ],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Yoga Classes in Delhi | Satvik Yoga",
    description:
      "Enquire about guided yoga classes in Delhi with Satvik Yoga, including Hatha Yoga, therapeutic-oriented practices and online yoga classes.",
    url: PAGE_URL,
    siteName: "Satvik Yoga",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${SITE}/yoga-wheel-class-delhi.jpeg`,
        width: 1152,
        height: 648,
        alt: "Yoga wheel practice during a guided Satvik Yoga class",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yoga Classes in Delhi | Satvik Yoga",
    description:
      "Explore guided yoga options for students in Delhi with Satvik Yoga.",
    images: [`${SITE}/yoga-wheel-class-delhi.jpeg`],
  },
};

const faqs = [
  {
    question: "Do you offer yoga classes for students in Delhi?",
    answer:
      "Satvik Yoga welcomes enquiries from students in Delhi who are interested in guided yoga practice. Contact us to ask about current class availability and suitable options.",
  },
  {
    question: "Can beginners join yoga classes in Delhi?",
    answer:
      "Yes. Beginners can enquire about suitable yoga sessions based on their experience level. Yoga practice can be introduced gradually with appropriate guidance.",
  },
  {
    question: "Do you offer Hatha Yoga for students in Delhi?",
    answer:
      "Satvik Yoga offers Hatha Yoga as part of its guided yoga practice. Students in Delhi can contact us to enquire about available options.",
  },
  {
    question: "Can I join online yoga classes from Delhi?",
    answer:
      "Yes. Students in Delhi can enquire about Satvik Yoga's online yoga classes and practice from home with guided instruction.",
  },
  {
    question: "Do you offer therapeutic yoga for students in Delhi?",
    answer:
      "Students in Delhi can contact Satvik Yoga to enquire about therapeutic-oriented yoga practices and whether a particular practice is appropriate for their individual needs.",
  },
  {
    question: "How can I enquire about yoga classes in Delhi?",
    answer:
      "Contact Satvik Yoga with your location, experience level and preferred type of yoga. We can then provide information about available classes and online practice options.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    {
      "@type": "Service",
      name: "Yoga Classes in Delhi",
      serviceType: "Yoga classes and online yoga classes",
      provider: { "@type": "Organization", name: "Satvik Yoga", url: SITE },
      areaServed: [
        { "@type": "City", name: "Delhi" },
        { "@type": "Country", name: "India" },
      ],
      url: PAGE_URL,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        {
          "@type": "ListItem",
          position: 2,
          name: "Yoga Classes in Delhi",
          item: PAGE_URL,
        },
      ],
    },
  ],
};

const cities = [
  "Gurgaon",
  "Mumbai",
  "Bengaluru",
  "Ahmedabad",
  "Jaipur",
  "Pune",
  "Hyderabad",
  "Chennai",
  "Kolkata",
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

function GhostLink({
  href,
  children,
  dark = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  const tone = dark
    ? "border-[#0F3D37] text-[#0F3D37] hover:bg-[#0F3D37] hover:text-white focus-visible:ring-emerald-300"
    : "border-white/60 text-white hover:bg-white hover:text-[#0F3D37] focus-visible:ring-white/50";
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-full border-2 px-6 py-3.5 text-base font-bold transition focus:outline-none focus-visible:ring-4 ${tone} ${className}`}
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
          light ? "text-[#FBB02D]" : "text-[#D6456F]"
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
export default function YogaClassesDelhiPage() {
  const classCards = [
    {
      title: "Yoga Classes",
      text: "Guided yoga practice with movement, breathing awareness and relaxation.",
      bar: "from-[#F59E0B] to-[#FBB02D]",
      label: "Ask About Classes",
      msg: "Hi Satvik Yoga! I am in Delhi and want to know about yoga classes.",
    },
    {
      title: "Online Yoga Classes",
      text: "Practice from home in Delhi with live, guided instruction.",
      bar: "from-[#1FA68A] to-[#2F7FD1]",
      label: "Ask About Online Classes",
      msg: "Hi Satvik Yoga! I am in Delhi and want to join online yoga classes.",
    },
    {
      title: "Hatha Yoga",
      text: "A structured practice of postures, breath and relaxation.",
      bar: "from-[#D6456F] to-[#E8672C]",
      label: "Ask About Hatha Yoga",
      msg: "Hi Satvik Yoga! I am in Delhi and want to know about Hatha Yoga classes.",
    },
    {
      title: "Therapeutic Yoga",
      text: "Therapeutic-oriented practice shaped around individual needs.",
      bar: "from-[#8B6FD6] to-[#D6456F]",
      label: "Ask About Therapeutic Yoga",
      msg: "Hi Satvik Yoga! I am in Delhi and want to enquire about therapeutic yoga.",
    },
  ];

  const audience = [
    "Beginners learning yoga for the first time",
    "Regular yoga practitioners",
    "Working professionals",
    "Students",
    "People who prefer practicing yoga at home",
    "People looking for guided online yoga classes",
  ];

  const steps = [
    "Contact Satvik Yoga about your yoga practice requirements.",
    "Share your location and experience level.",
    "Tell us which type of yoga you are interested in.",
    "Ask about current class or online practice availability.",
    "Choose a suitable available practice option.",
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
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#F59E0B]/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-[#D6456F]/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-10 sm:px-6 md:grid-cols-[1.1fr_0.9fr] md:pb-24 md:pt-16 lg:px-8">
          <div>
            <nav aria-label="Breadcrumb" className="mb-5 text-sm text-emerald-100/80">
              <Link href="/" className="underline-offset-4 hover:underline">
                Home
              </Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <span>Yoga Classes in Delhi</span>
            </nav>

            <p className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-bold uppercase tracking-widest text-[#FBB02D] ring-1 ring-white/20">
              Satvik Yoga
            </p>

            <h1 className="mt-4 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Yoga Classes in Delhi
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-emerald-50/90">
              Satvik Yoga welcomes enquiries from students in Delhi who are
              looking for guided yoga practice. Explore Hatha Yoga, therapeutic
              yoga-oriented practices and online yoga classes designed for
              beginners and regular practitioners.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton
                label="Enquire on WhatsApp"
                message="Hi Satvik Yoga! I found your Delhi yoga classes page and want to enquire."
              />
              <WhatsAppButton
                label="Online Yoga Classes"
                message="Hi Satvik Yoga! I am in Delhi and want to join online yoga classes."
                className="!bg-[#F59E0B] !text-[#2A1A00] !shadow-amber-900/20 hover:!bg-[#FBB02D]"
              />
            </div>

            <ul className="mt-8 flex flex-wrap gap-2 text-sm font-semibold">
              {["Hatha Yoga", "Therapeutic Yoga", "Online from home", "Beginner friendly"].map(
                (t) => (
                  <li
                    key={t}
                    className="rounded-full bg-white/10 px-4 py-1.5 text-emerald-50 ring-1 ring-white/20"
                  >
                    {t}
                  </li>
                )
              )}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-sm md:max-w-none">
            <div
              className="absolute -inset-3 -rotate-3 rounded-[2rem] bg-gradient-to-br from-[#F59E0B] to-[#D6456F]"
              aria-hidden="true"
            />
            <div className="relative aspect-[3/4] overflow-hidden rounded-[1.75rem] shadow-2xl ring-4 ring-white/10 md:aspect-[4/5]">
              <Image
                src="/yoga-teacher-arm-balance-delhi.jpeg"
                alt="Yoga teacher demonstrating an arm balance pose in a Satvik Yoga class for students in Delhi"
                fill
                priority
                sizes="(min-width: 768px) 40vw, 90vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-4 left-4 rounded-2xl bg-white px-4 py-3 text-[#0F3D37] shadow-xl">
              <p className="text-xs font-bold uppercase tracking-wider text-[#D6456F]">
                Studio and online
              </p>
              <p className="text-sm font-bold">Guided by an instructor</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================== WHATSAPP QUICK ACTION CARDS ================== */}
      <section
        aria-label="Quick enquiry on WhatsApp"
        className="relative z-10 -mt-6 px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {classCards.map((c) => (
            <div
              key={c.title}
              className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-black/5"
            >
              <div className={`h-2 bg-gradient-to-r ${c.bar}`} aria-hidden="true" />
              <div className="flex flex-1 flex-col p-5">
                <h2 className="text-lg font-extrabold text-[#0F3D37]">{c.title}</h2>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-[#3D524D]">
                  {c.text}
                </p>
                <a
                  href={waLink(c.msg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-[#06301A] transition hover:bg-[#1FBF5B] focus:outline-none focus-visible:ring-4 focus-visible:ring-green-300 active:scale-[0.98]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  {c.label}
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================== INTRODUCTION ========================== */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl shadow-xl ring-4 ring-white">
            <Image
              src="/yoga-wheel-class-delhi.jpeg"
              alt="Student practicing a backbend over a yoga wheel during a guided yoga class"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionTitle
              eyebrow="Welcome"
              title="Guided Yoga Practice for Students in Delhi"
            />
            <p className="mt-4 text-lg leading-relaxed text-[#3D524D]">
              Yoga can be practiced at different levels and adapted according
              to a student experience, comfort and goals. Satvik Yoga focuses
              on guided practice that may include yoga postures, mindful
              movement, breathing awareness and relaxation.
            </p>
            <p className="mt-4 leading-relaxed text-[#3D524D]">
              If you are based in Delhi and want to learn yoga with instructor
              guidance, contact Satvik Yoga to enquire about available options.
              Online classes are also available for students who prefer to
              practice from home.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <GhostLink href="/about" dark>
                About Satvik Yoga
              </GhostLink>
              <GhostLink href="/contact" dark>
                Contact Us
              </GhostLink>
            </div>
          </div>
        </div>
      </section>

      {/* ========================== TYPES OF YOGA ========================== */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="What you can learn"
            title="Yoga Classes Available for Delhi Students"
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {/* Hatha */}
            <article className="flex flex-col rounded-3xl bg-gradient-to-br from-[#FFF4D6] to-white p-6 ring-1 ring-black/5 sm:p-8">
              <h3 className="text-2xl font-extrabold text-[#0F3D37]">Hatha Yoga</h3>
              <p className="mt-3 flex-1 leading-relaxed text-[#3D524D]">
                Hatha Yoga can provide a structured approach to yoga practice
                through postures, movement, breathing awareness and relaxation.
                Students in Delhi can enquire about Hatha Yoga options with
                Satvik Yoga.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/hatha-yoga-gurgaon"
                  className="inline-flex items-center rounded-full bg-[#0F3D37] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#165A51] focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
                >
                  Explore Hatha Yoga
                </Link>
              </div>
            </article>

            {/* Therapeutic */}
            <article className="flex flex-col rounded-3xl bg-gradient-to-br from-[#FDE4EC] to-white p-6 ring-1 ring-black/5 sm:p-8">
              <h3 className="text-2xl font-extrabold text-[#0F3D37]">Therapeutic Yoga</h3>
              <p className="mt-3 flex-1 leading-relaxed text-[#3D524D]">
                Therapeutic-oriented yoga practices can be considered according
                to an individual movement, breathing, comfort and practice
                requirements. Contact Satvik Yoga to discuss available options.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/therapeutic-yoga-gurgaon"
                  className="inline-flex items-center rounded-full bg-[#0F3D37] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#165A51] focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
                >
                  Explore Therapeutic Yoga
                </Link>
              </div>
            </article>

            {/* Beginners */}
            <article className="flex flex-col rounded-3xl bg-gradient-to-br from-[#E1F5EF] to-white p-6 ring-1 ring-black/5 sm:p-8">
              <h3 className="text-2xl font-extrabold text-[#0F3D37]">Yoga for Beginners</h3>
              <p className="mt-3 flex-1 leading-relaxed text-[#3D524D]">
                Beginners can learn foundational yoga postures, movement
                patterns, breathing awareness and relaxation gradually with
                appropriate instruction.
              </p>
              <div className="mt-5">
                <WhatsAppButton
                  label="I am a Beginner"
                  message="Hi Satvik Yoga! I am a beginner in Delhi and want to start yoga."
                  className="w-full sm:w-auto"
                />
              </div>
            </article>

            {/* Online */}
            <article className="flex flex-col rounded-3xl bg-gradient-to-br from-[#E4EEFB] to-white p-6 ring-1 ring-black/5 sm:p-8">
              <h3 className="text-2xl font-extrabold text-[#0F3D37]">
                Online Yoga Classes from Delhi
              </h3>
              <p className="mt-3 flex-1 leading-relaxed text-[#3D524D]">
                If you are in Delhi and prefer practicing from home, Satvik
                Yoga also offers online yoga classes for students across India.
                Online sessions provide guided instruction without requiring
                regular travel to a physical class.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/online-yoga-classes"
                  className="inline-flex items-center rounded-full bg-[#0F3D37] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#165A51] focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
                >
                  Explore Online Classes
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ============================ GALLERY ============================ */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <SectionTitle eyebrow="Inside our classes" title="Practice With Satvik Yoga" />

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-2xl shadow-lg md:col-span-2 md:row-span-2 md:aspect-auto">
            <Image
              src="/yoga-studio-gurgaon-meditation-class.jpeg"
              alt="Group meditation and pranayama session in the Satvik Yoga studio"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-square overflow-hidden rounded-2xl shadow-lg">
            <Image
              src="/rooftop-yoga-class-gurgaon.jpeg"
              alt="Evening yoga class with yoga blocks on a lantern-lit rooftop"
              fill
              sizes="(min-width: 768px) 25vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-square overflow-hidden rounded-2xl shadow-lg">
            <Image
              src="/yoga-wheel-class-delhi.jpeg"
              alt="Yoga wheel backbend practice under instructor guidance"
              fill
              sizes="(min-width: 768px) 25vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-2xl shadow-lg md:aspect-auto">
            <Image
              src="/yoga-teacher-arm-balance-delhi.jpeg"
              alt="Yoga instructor demonstrating an arm balance on a yoga mat"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* ========================== WHO CAN JOIN ========================== */}
      <section className="bg-gradient-to-br from-[#FDE4EC] via-[#FFF4D6] to-[#E1F5EF] py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="Open to everyone" title="Who Can Join Yoga Classes in Delhi?" />
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#3D524D]">
            Yoga practice can be suitable for people with different levels of
            experience. The appropriate class should depend on individual
            requirements, experience and comfort.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {audience.map((a) => (
              <li
                key={a}
                className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5"
              >
                <span
                  className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#0F3D37] text-sm font-bold text-white"
                  aria-hidden="true"
                >
                  ✓
                </span>
                <span className="font-semibold text-[#0F3D37]">{a}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ====================== WHY SATVIK + ACROSS INDIA ====================== */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-[#0F3D37] p-6 text-white sm:p-8">
            <SectionTitle eyebrow="Our approach" title="Guided Yoga Practice With Satvik Yoga" light />
            <p className="mt-4 leading-relaxed text-emerald-50/90">
              Satvik Yoga provides guided yoga practice focused on mindful
              movement, yoga postures, breathing awareness and relaxation.
              Students can enquire about available practice options according
              to their experience and preferences.
            </p>
            <p className="mt-4 leading-relaxed text-emerald-50/90">
              If you are in Delhi, share your location, experience level and
              preferred type of yoga when contacting us. This helps us
              understand which available practice option may be suitable for
              you.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex font-bold text-[#FBB02D] underline underline-offset-4 hover:text-white"
            >
              Learn More About Satvik Yoga
            </Link>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
            <SectionTitle
              eyebrow="Delhi and beyond"
              title="Yoga Classes for Students in Delhi and Across India"
            />
            <p className="mt-4 leading-relaxed text-[#3D524D]">
              Satvik Yoga accepts enquiries from students in Delhi as well as
              students from other parts of India who want to learn yoga online.
              Online classes can be a convenient option when distance or
              schedule makes regular in-person attendance difficult.
            </p>
            <p className="mt-4 leading-relaxed text-[#3D524D]">
              Students from cities such as these can also enquire about
              available online yoga practice options:
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {cities.map((c) => (
                <li
                  key={c}
                  className="rounded-full bg-[#E1F5EF] px-4 py-1.5 text-sm font-bold text-[#0B5E4B]"
                >
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* =========================== GURGAON LINK =========================== */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl items-center gap-6 rounded-3xl bg-gradient-to-r from-[#F59E0B] to-[#FBB02D] p-6 sm:p-8 md:grid-cols-[1fr_auto]">
          <div>
            <h2 className="text-2xl font-extrabold text-[#2A1A00] sm:text-3xl">
              Satvik Yoga in Gurgaon
            </h2>
            <p className="mt-2 max-w-2xl leading-relaxed text-[#3B2600]">
              Satvik Yoga also offers local yoga options in Gurgaon, Gurugram.
              Students looking specifically for Gurgaon yoga classes can
              explore the dedicated local page.
            </p>
          </div>
          <Link
            href="/yoga-classes-gurgaon"
            className="inline-flex items-center justify-center rounded-full bg-[#0F3D37] px-6 py-3.5 text-base font-bold text-white shadow-lg transition hover:bg-[#165A51] focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
          >
            Explore Gurgaon Yoga Classes
          </Link>
        </div>
      </section>

      {/* ============================ HOW TO ENQUIRE ============================ */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <SectionTitle eyebrow="Simple steps" title="How to Enquire About Yoga Classes in Delhi" />
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((s, i) => (
            <li
              key={s}
              className="relative rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#D6456F] text-lg font-extrabold text-white">
                {i + 1}
              </span>
              <p className="mt-3 text-sm font-semibold leading-relaxed text-[#0F3D37]">
                {s}
              </p>
            </li>
          ))}
        </ol>
        <div className="mt-8">
          <WhatsAppButton
            label="Start the Enquiry on WhatsApp"
            message="Hi Satvik Yoga! My location in Delhi is: ____. My yoga experience: ____. I am interested in: ____."
            className="w-full sm:w-auto"
          />
        </div>
      </section>

      {/* ================================ FAQ ================================ */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Questions"
            title="Frequently Asked Questions About Yoga Classes in Delhi"
          />
          <div className="mt-8 space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl bg-[#F3F8F5] p-5 ring-1 ring-black/5 open:bg-white open:ring-[#F59E0B]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-300">
                  <h3 className="text-lg font-bold text-[#0F3D37]">{faq.question}</h3>
                  <span
                    aria-hidden="true"
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#FFF4D6] text-xl text-[#7A4B00] transition group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-[#3D524D]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ================================ CTA ================================ */}
      <section className="px-4 pb-28 pt-16 sm:px-6 md:pb-20 lg:px-8">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-[#0F3D37] px-6 py-12 text-center text-white shadow-2xl sm:px-12">
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#F59E0B]/25 blur-3xl"
            aria-hidden="true"
          />
          <h2 className="relative text-3xl font-extrabold tracking-tight sm:text-4xl">
            Looking for Yoga Classes in Delhi?
          </h2>
          <p className="relative mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-emerald-50/90">
            Contact Satvik Yoga to enquire about available yoga classes, Hatha
            Yoga, therapeutic-oriented practices and online yoga classes for
            students in Delhi.
          </p>
          <div className="relative mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <WhatsAppButton
              label="Enquire Now on WhatsApp"
              message="Hi Satvik Yoga! I want to enquire about yoga classes in Delhi."
            />
            <GhostLink href="/online-yoga-classes">Online Yoga Classes</GhostLink>
            <GhostLink href="/yoga-classes-gurgaon">Gurgaon Yoga Classes</GhostLink>
          </div>
          <p className="relative mt-8 text-sm text-emerald-100/80">
            Also see:{" "}
            <Link href="/contact" className="font-semibold underline underline-offset-4 hover:text-white">
              Contact
            </Link>
            {" · "}
            <Link href="/about" className="font-semibold underline underline-offset-4 hover:text-white">
              About
            </Link>
            {" · "}
            <Link href="/hatha-yoga-gurgaon" className="font-semibold underline underline-offset-4 hover:text-white">
              Hatha Yoga
            </Link>
            {" · "}
            <Link href="/therapeutic-yoga-gurgaon" className="font-semibold underline underline-offset-4 hover:text-white">
              Therapeutic Yoga
            </Link>
          </p>
        </div>
      </section>

      {/* ===================== FLOATING WHATSAPP BUTTON ===================== */}
      <a
        href={waLink("Hi Satvik Yoga! I want to enquire about yoga classes in Delhi.")}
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
