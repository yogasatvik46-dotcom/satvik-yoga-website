import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

/* ------------------------------------------------------------------ */
/*  SETTINGS                                                           */
/* ------------------------------------------------------------------ */
const SITE = "https://www.satvikyog.co.in";
const PAGE_URL = `${SITE}/yoga-vs-gym-gurgaon`;
const WHATSAPP_NUMBER = "919992725545"; // country code + number, digits only

const waLink = (msg: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

const mainWhatsapp = waLink(
  "Hello Satvik Yoga, I read your yoga vs gym page and want to know about yoga classes in Gurgaon."
);

export const metadata: Metadata = {
  title: "Yoga vs Gym: Which Is Better for You? | Satvik Yoga Gurgaon",
  description:
    "Yoga vs gym: compare strength, flexibility, weight loss, stress, beginners and cost. Find out which is better for you, or how to combine both. Yoga classes in Gurgaon.",
  keywords: [
    "yoga vs gym",
    "gym vs yoga",
    "yoga or gym which is better",
    "yoga vs gym for weight loss",
    "yoga vs gym for beginners",
    "yoga vs gym for flexibility",
    "yoga vs gym for strength",
    "yoga vs gym for stress",
    "yoga and gym together",
    "yoga vs gym Gurgaon",
    "yoga classes in Gurgaon",
  ],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Yoga vs Gym: Which Is Better for You?",
    description:
      "A balanced comparison of yoga and gym workouts for strength, flexibility, weight loss, stress and beginners.",
    url: PAGE_URL,
    siteName: "Satvik Yoga",
    locale: "en_IN",
    type: "article",
    images: [
      {
        url: `${SITE}/yoga-vs-gym-og.jpg`,
        width: 1200,
        height: 630,
        alt: "Group of women practicing tree pose in a park for a yoga vs gym comparison",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yoga vs Gym: Which Is Better for You?",
    description:
      "Compare yoga and gym for strength, flexibility, weight loss, stress and beginners.",
    images: [`${SITE}/yoga-vs-gym-og.jpg`],
  },
};

const rows = [
  {
    label: "Main focus",
    yoga: "Posture, breathing, mindful movement and body awareness.",
    gym: "Muscle building, strength and cardio training.",
  },
  {
    label: "Strength",
    yoga: "Builds bodyweight strength, balance and stability.",
    gym: "Progressive loading with weights can build strength and muscle faster.",
  },
  {
    label: "Flexibility and mobility",
    yoga: "A core part of the practice. Regular sessions support flexibility.",
    gym: "Usually secondary. Stretching is often added separately.",
  },
  {
    label: "Cardio and stamina",
    yoga: "Mostly light to moderate. Faster flowing styles raise the heart rate.",
    gym: "Treadmills, cycles and intervals give measurable cardio work.",
  },
  {
    label: "Stress and relaxation",
    yoga: "Breathing, meditation and relaxation are built into the session.",
    gym: "Exercise can lift mood, but relaxation is not usually part of training.",
  },
  {
    label: "For beginners",
    yoga: "Start with basic poses at your own pace with guidance.",
    gym: "Needs learning machines and lifting form. A trainer helps.",
  },
  {
    label: "Equipment",
    yoga: "A mat. Blocks and straps are optional.",
    gym: "Machines, weights and usually a membership.",
  },
  {
    label: "Where you can do it",
    yoga: "Studio, home, online or outdoors.",
    gym: "Mostly at gym premises.",
  },
];

const faqs = [
  {
    question: "Is yoga better than the gym?",
    answer:
      "Neither is better for everyone. Yoga focuses on flexibility, balance, breathing and relaxation, while the gym is built around strength and cardio training. The better choice depends on your goals, health and what you enjoy enough to keep doing.",
  },
  {
    question: "Can yoga replace the gym?",
    answer:
      "For some people, yes. Regular yoga can build bodyweight strength, flexibility and balance. If your goal is heavy strength training or significant muscle gain, weights usually offer more progression, so many people combine both.",
  },
  {
    question: "Which is better for weight loss, yoga or gym?",
    answer:
      "Weight change depends on overall activity, food habits, sleep and consistency. Gym cardio and strength training can burn more energy per session, while yoga can support a regular routine and mindful habits. If you have a health condition, speak to a healthcare professional.",
  },
  {
    question: "Which is better for beginners, yoga or gym?",
    answer:
      "Both are beginner friendly with guidance. Yoga lets you start with basic postures and breathing at your own pace. A gym needs some time to learn equipment and lifting form, so a trainer is helpful.",
  },
  {
    question: "Can I do yoga and gym on the same day?",
    answer:
      "Many people do. Gentle yoga or stretching after a workout is common, and a separate lighter yoga session can help on rest days. Listen to your body and avoid overdoing it.",
  },
  {
    question: "Which is better for flexibility, yoga or gym?",
    answer:
      "Yoga usually gives more focus to flexibility and mobility because stretching and movement control are central to the practice.",
  },
  {
    question: "Which is better for stress, yoga or gym?",
    answer:
      "Both forms of exercise can help many people feel better. Yoga adds breathing practices and meditation, which some students find useful for relaxation. Individual experiences vary.",
  },
  {
    question: "Where can I try yoga classes in Gurgaon?",
    answer:
      "Satvik Yoga offers yoga classes in Gurgaon, home yoga sessions and online yoga classes. Message us on WhatsApp to ask about timings and availability.",
  },
];

const hubLinks = [
  { title: "Yoga Classes in Gurgaon", text: "Studio classes for every level.", href: "/yoga-classes-gurgaon", bg: "bg-[#E9E3FF]" },
  { title: "Yoga for Fitness in Gurgaon", text: "Strength, flexibility and routine.", href: "/yoga-for-fitness-gurgaon", bg: "bg-[#DDF8EF]" },
  { title: "Hatha Yoga Gurgaon", text: "Postures, breath and mindful movement.", href: "/hatha-yoga-gurgaon", bg: "bg-[#FFE1E1]" },
  { title: "Ashtanga Yoga Gurgaon", text: "A structured, energetic practice.", href: "/ashtanga-yoga-gurgaon", bg: "bg-[#E9E3FF]" },
  { title: "Meditation and Pranayama", text: "Breathing and relaxation practices.", href: "/meditation-pranayama-gurgaon", bg: "bg-[#DDF8EF]" },
  { title: "Therapeutic Yoga", text: "Guided, individual-focused practice.", href: "/therapeutic-yoga-gurgaon", bg: "bg-[#FFE1E1]" },
  { title: "Yoga Trainer at Home", text: "Personal sessions at your home.", href: "/yoga-trainer-at-home-gurgaon", bg: "bg-[#E9E3FF]" },
  { title: "Online Yoga Classes", text: "Practise from anywhere.", href: "/online-yoga-classes", bg: "bg-[#DDF8EF]" },
  { title: "Corporate Yoga", text: "Wellness sessions for your team.", href: "/corporate", bg: "bg-[#FFE1E1]" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Yoga vs Gym: Which Is Better for You?",
      description:
        "A balanced comparison of yoga and gym workouts for strength, flexibility, weight loss, stress and beginners.",
      image: `${SITE}/yoga-vs-gym-og.jpg`,
      author: { "@type": "Organization", name: "Satvik Yoga", url: SITE },
      publisher: { "@type": "Organization", name: "Satvik Yoga", url: SITE },
      mainEntityOfPage: PAGE_URL,
      datePublished: "2026-12-29",
      dateModified: "2026-12-29",
      inLanguage: "en-IN",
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
        { "@type": "ListItem", position: 3, name: "Yoga vs Gym", item: PAGE_URL },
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
  variant?: "outline-light" | "outline-dark" | "solid-violet" | "solid-coral";
  className?: string;
}) {
  const styles = {
    "outline-light":
      "border-2 border-white/60 text-white hover:bg-white hover:text-[#15123A] focus-visible:ring-white/50",
    "outline-dark":
      "border-2 border-[#15123A] text-[#15123A] hover:bg-[#15123A] hover:text-white focus-visible:ring-violet-300",
    "solid-violet":
      "bg-[#6D4AFF] text-white hover:bg-[#5A38E6] focus-visible:ring-violet-300",
    "solid-coral":
      "bg-[#FF5A5F] text-white hover:bg-[#E94247] focus-visible:ring-red-300",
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
          light ? "text-[#7CF0CB]" : "text-[#6D4AFF]"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-2 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl ${
          light ? "text-white" : "text-[#15123A]"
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
export default function YogaVsGymPage() {
  return (
    <main className="overflow-x-hidden bg-[#F7F6FB] text-[#1D1A3B]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ============================ HERO ============================ */}
      <section className="relative overflow-hidden bg-[#15123A] text-white">
        <div
          className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#2DD4A7]/25 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#FF5A5F]/25 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 md:pb-28 md:pt-16 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-violet-100/80">
            <Link href="/" className="underline-offset-4 hover:underline">
              Home
            </Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <Link href="/yoga-classes-gurgaon" className="underline-offset-4 hover:underline">
              Yoga Classes in Gurgaon
            </Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span>Yoga vs Gym</span>
          </nav>

          <div className="mx-auto max-w-3xl text-center">
            <p className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-bold uppercase tracking-widest text-[#7CF0CB] ring-1 ring-white/20">
              Honest comparison
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Yoga vs Gym:{" "}
              <span className="bg-gradient-to-r from-[#2DD4A7] to-[#FF5A5F] bg-clip-text text-transparent">
                Which Is Better for You?
              </span>
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-violet-50/90">
              Not sure whether to join a gym or start yoga? This guide compares
              strength, flexibility, weight loss, stress and beginner
              friendliness, so you can pick what suits your goals, or combine
              both.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <WhatsAppButton
                label="Try a Yoga Session"
                href={waLink("Hello Satvik Yoga, I want to try a yoga session in Gurgaon.")}
              />
              <PillLink href="#compare">See the Comparison</PillLink>
            </div>
          </div>

          {/* VS visual */}
          <div className="relative mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-3 sm:gap-5">
            <figure className="relative aspect-[4/3] overflow-hidden rounded-3xl ring-4 ring-[#2DD4A7]/60">
              <Image
                src="/yoga-vs-gym-group-tree-pose-yoga-class.webp"
                alt="Four women practicing tree pose on yoga mats in a park during a group yoga class"
                fill
                priority
                sizes="(min-width: 768px) 40vw, 50vw"
                className="object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B3B30]/90 to-transparent p-3 pt-10 text-sm font-extrabold text-white sm:p-4 sm:text-base">
                Yoga
              </figcaption>
            </figure>
            <figure className="relative aspect-[4/3] overflow-hidden rounded-3xl ring-4 ring-[#FF5A5F]/60">
              <Image
                src="/gym-dumbbell-rack-weights.webp"
                alt="Rack of rubber dumbbells in a gym used for strength training"
                fill
                priority
                sizes="(min-width: 768px) 40vw, 50vw"
                className="object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#4A0F12]/90 to-transparent p-3 pt-10 text-sm font-extrabold text-white sm:p-4 sm:text-base">
                Gym
              </figcaption>
            </figure>
            <span
              className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-lg font-extrabold text-[#15123A] shadow-2xl ring-4 ring-[#6D4AFF] sm:h-20 sm:w-20 sm:text-2xl"
              aria-hidden="true"
            >
              VS
            </span>
          </div>
        </div>
      </section>

      {/* ============================ QUICK ANSWER ============================ */}
      <section className="relative z-10 -mt-8 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl rounded-3xl bg-white p-6 shadow-2xl ring-1 ring-black/5 sm:p-8">
          <p className="text-sm font-bold uppercase tracking-widest text-[#FF5A5F]">Quick answer</p>
          <h2 className="mt-2 text-2xl font-extrabold text-[#15123A] sm:text-3xl">
            Is yoga or gym better?
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-[#403C66]">
            Neither wins for everyone. Choose <strong>yoga</strong> if you want
            flexibility, balance, posture, breathing and relaxation. Choose the{" "}
            <strong>gym</strong> if you want faster strength and muscle gains
            or measurable cardio. Many people get the best results by doing
            both. The best option is the one you can enjoy and keep doing.
          </p>
        </div>
      </section>

      {/* ============================ COMPARISON TABLE ============================ */}
      <section id="compare" className="mx-auto max-w-5xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <SectionTitle eyebrow="Side by side" title="Yoga vs Gym Comparison" />
        <div className="mt-8 overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-black/5">
          <table className="w-full table-fixed border-collapse text-left">
            <caption className="sr-only">Comparison of yoga and gym workouts</caption>
            <thead>
              <tr>
                <th scope="col" className="w-[26%] bg-[#15123A] p-3 text-xs font-bold uppercase tracking-wider text-white sm:p-4 sm:text-sm">
                  Compare
                </th>
                <th scope="col" className="w-[37%] bg-[#2DD4A7] p-3 text-sm font-extrabold text-[#073D30] sm:p-4 sm:text-lg">
                  Yoga
                </th>
                <th scope="col" className="w-[37%] bg-[#FF5A5F] p-3 text-sm font-extrabold text-white sm:p-4 sm:text-lg">
                  Gym
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.label} className={i % 2 === 0 ? "bg-white" : "bg-[#F7F6FB]"}>
                  <th scope="row" className="p-3 align-top text-xs font-extrabold text-[#15123A] sm:p-4 sm:text-base">
                    {r.label}
                  </th>
                  <td className="p-3 align-top text-xs leading-relaxed text-[#403C66] sm:p-4 sm:text-base">
                    {r.yoga}
                  </td>
                  <td className="p-3 align-top text-xs leading-relaxed text-[#403C66] sm:p-4 sm:text-base">
                    {r.gym}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ============================ WEIGHT LOSS + STRENGTH ============================ */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="relative mx-auto aspect-[9/16] w-full max-w-xs overflow-hidden rounded-3xl shadow-xl ring-4 ring-[#FFE1E1] md:max-w-sm">
            <Image
              src="/gym-strength-training-dumbbell-grip.webp"
              alt="Close-up of a hand gripping a heavy dumbbell from a gym rack during strength training"
              fill
              sizes="(min-width: 768px) 30vw, 80vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionTitle eyebrow="Goals" title="Yoga vs Gym for Weight Loss and Strength" />
            <p className="mt-4 text-lg leading-relaxed text-[#403C66]">
              For <strong>weight loss</strong>, results depend on total
              activity, food habits, sleep and consistency, not on one workout
              type. Gym cardio and weight training can burn more energy in a
              session. Yoga can support a regular routine, body awareness and
              mindful habits.
            </p>
            <p className="mt-4 leading-relaxed text-[#403C66]">
              For <strong>strength and muscle</strong>, the gym has the
              advantage because weights let you increase load step by step.
              Yoga builds bodyweight strength, balance and control, which
              suits many people and supports other training.
            </p>
            <p className="mt-4 rounded-2xl bg-[#FFE1E1] p-4 text-sm font-semibold leading-relaxed text-[#6B1519]">
              If you have a medical condition, injury or special health need,
              speak to a healthcare professional before starting any new
              exercise programme.
            </p>
          </div>
        </div>
      </section>

      {/* ============================ FLEXIBILITY + STRESS ============================ */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="order-2 md:order-1">
            <SectionTitle eyebrow="Body and mind" title="Yoga vs Gym for Flexibility and Stress" />
            <p className="mt-4 text-lg leading-relaxed text-[#403C66]">
              <strong>Flexibility and mobility</strong> are central to yoga.
              Regular practice of stretches and controlled movement helps you
              move more comfortably. In a gym, flexibility work is usually
              added separately, if at all.
            </p>
            <p className="mt-4 leading-relaxed text-[#403C66]">
              For <strong>stress and relaxation</strong>, any regular exercise
              can lift mood for many people. Yoga adds breathing practices,
              meditation and relaxation, which some students find helpful for
              slowing down. Individual experiences vary.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <PillLink href="/meditation-pranayama-gurgaon" variant="solid-violet">
                Meditation and Pranayama
              </PillLink>
              <PillLink href="/hatha-yoga-gurgaon" variant="outline-dark">
                Hatha Yoga
              </PillLink>
            </div>
          </div>
          <div className="relative order-1 mx-auto aspect-[2/3] w-full max-w-xs overflow-hidden rounded-3xl shadow-xl ring-4 ring-[#DDF8EF] md:order-2 md:max-w-sm">
            <Image
              src="/yoga-childs-pose-stretch-group-class.webp"
              alt="Students resting in child pose on yoga mats during a relaxing group yoga stretch"
              fill
              sizes="(min-width: 768px) 30vw, 80vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* ============================ BEGINNERS + CARDIO ============================ */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="relative aspect-[3/4] overflow-hidden rounded-3xl shadow-xl ring-4 ring-[#E9E3FF]">
            <Image
              src="/gym-cardio-machines-treadmills-ellipticals.webp"
              alt="Rows of treadmills and elliptical cardio machines in a bright gym"
              fill
              sizes="(min-width: 768px) 45vw, 90vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionTitle eyebrow="Getting started" title="Yoga vs Gym for Beginners" />
            <p className="mt-4 text-lg leading-relaxed text-[#403C66]">
              A gym offers machines, free weights and cardio equipment. It
              takes a little time to learn the equipment and correct lifting
              form, so a trainer can make early sessions safer and easier.
            </p>
            <p className="mt-4 leading-relaxed text-[#403C66]">
              Yoga needs only a mat. Beginners can start with basic postures
              and breathing at their own pace, and a teacher can adjust each
              pose to your comfort. In both cases, starting gently and building
              slowly works best.
            </p>
            <WhatsAppButton
              label="Ask About Beginner Yoga"
              href={waLink("Hello Satvik Yoga, I am a beginner and want to start yoga in Gurgaon.")}
              className="mt-6 w-full sm:w-auto"
            />
          </div>
        </div>
      </section>

      {/* ============================ WHO SHOULD CHOOSE WHAT ============================ */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <SectionTitle eyebrow="Decide" title="Who Should Choose Yoga, Gym or Both?" />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <article className="rounded-3xl bg-[#DDF8EF] p-6 ring-1 ring-[#2DD4A7]/40">
            <h3 className="text-xl font-extrabold text-[#073D30]">Choose yoga if you</h3>
            <ul className="mt-4 space-y-2 text-[#14503F]">
              <li>• Want flexibility, balance and better posture</li>
              <li>• Prefer a calm, low-equipment workout</li>
              <li>• Like breathing and relaxation practices</li>
              <li>• Want to exercise at home or online</li>
            </ul>
          </article>
          <article className="rounded-3xl bg-[#FFE1E1] p-6 ring-1 ring-[#FF5A5F]/40">
            <h3 className="text-xl font-extrabold text-[#6B1519]">Choose the gym if you</h3>
            <ul className="mt-4 space-y-2 text-[#7A2024]">
              <li>• Want to build muscle and heavy strength</li>
              <li>• Enjoy measurable progress with weights</li>
              <li>• Like machine cardio and interval training</li>
              <li>• Prefer a structured gym environment</li>
            </ul>
          </article>
          <article className="rounded-3xl bg-[#E9E3FF] p-6 ring-1 ring-[#6D4AFF]/40">
            <h3 className="text-xl font-extrabold text-[#2B1A82]">Choose both if you</h3>
            <ul className="mt-4 space-y-2 text-[#3A2A92]">
              <li>• Want strength plus flexibility</li>
              <li>• Need recovery and mobility after workouts</li>
              <li>• Have a busy schedule and want balance</li>
              <li>• Want a long-term, sustainable routine</li>
            </ul>
          </article>
        </div>
      </section>

      {/* ============================ CAN YOU DO BOTH ============================ */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl rounded-3xl bg-[#15123A] p-6 text-white sm:p-10">
          <SectionTitle eyebrow="Best of both" title="Can You Do Yoga and Gym Together?" light />
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            <p className="leading-relaxed text-violet-50/90">
              Yes. Many people lift weights or do cardio on some days and keep
              yoga for flexibility, recovery and relaxation. Gentle yoga or
              stretching after a workout is common, and a lighter session can
              fit on rest days.
            </p>
            <p className="leading-relaxed text-violet-50/90">
              Listen to your body, avoid overdoing it and build up gradually.
              If you are unsure how to plan your week, talk to your yoga
              teacher or gym trainer about a routine that suits you.
            </p>
          </div>
          <WhatsAppButton
            label="Plan Yoga Around My Workouts"
            href={waLink("Hello Satvik Yoga, I go to the gym and want to add yoga to my routine in Gurgaon.")}
            className="mt-6 w-full sm:w-auto"
          />
        </div>
      </section>

      {/* ============================ FAQ ============================ */}
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <SectionTitle eyebrow="Questions" title="Yoga vs Gym: Frequently Asked Questions" />
        <div className="mt-8 space-y-3">
          {faqs.map((f) => (
            <details
              key={f.question}
              className="group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 open:ring-[#6D4AFF]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 focus:outline-none focus-visible:ring-4 focus-visible:ring-violet-300">
                <h3 className="text-lg font-bold text-[#15123A]">{f.question}</h3>
                <span
                  aria-hidden="true"
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#E9E3FF] text-xl text-[#4B2FA0] transition group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 leading-relaxed text-[#403C66]">{f.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ============================ CTA ============================ */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#15123A] to-[#2B2370] px-6 py-12 text-center text-white shadow-2xl sm:px-12">
          <div
            className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-[#2DD4A7]/30 blur-3xl"
            aria-hidden="true"
          />
          <h2 className="relative text-3xl font-extrabold tracking-tight sm:text-4xl">
            Ready to Try Yoga in Gurgaon?
          </h2>
          <p className="relative mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-violet-50/90">
            Satvik Yoga offers yoga classes in Gurgaon, home sessions and
            online classes for beginners and regular practitioners. Message us
            to ask about timings and availability.
          </p>
          <div className="relative mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <WhatsAppButton label="Enquire on WhatsApp" />
            <PillLink href="/yoga-classes-gurgaon" variant="solid-coral">
              Yoga Classes in Gurgaon
            </PillLink>
          </div>
        </div>
      </section>

      {/* ============================ INTERNAL LINKS ============================ */}
      <section className="mx-auto max-w-6xl px-4 pb-28 pt-16 sm:px-6 md:pb-20 md:pt-24 lg:px-8">
        <SectionTitle eyebrow="Keep exploring" title="Explore Yoga at Satvik Yoga" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {hubLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`group rounded-2xl p-5 transition hover:-translate-y-1 hover:shadow-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-violet-300 ${l.bg}`}
            >
              <p className="text-lg font-extrabold text-[#15123A]">{l.title}</p>
              <p className="mt-1 text-sm font-semibold text-[#403C66]">{l.text}</p>
              <span className="mt-3 inline-block text-sm font-bold text-[#15123A] underline underline-offset-4">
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
        aria-label="Enquire about yoga classes on WhatsApp"
        className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 font-bold text-[#06301A] shadow-2xl shadow-green-900/40 transition hover:bg-[#1FBF5B] focus:outline-none focus-visible:ring-4 focus-visible:ring-green-300 active:scale-95"
      >
        <WhatsAppIcon className="h-6 w-6" />
        <span className="text-sm sm:text-base">WhatsApp</span>
      </a>
    </main>
  );
}
