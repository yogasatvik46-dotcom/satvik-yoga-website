import type { Metadata } from "next";
import type { ComponentType, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Globe,
  GraduationCap,
  Home,
  ListChecks,
  Smile,
  Timer,
  Users,
  Video,
  Wind,
  Flower2,
  Sparkles,
  Route,
  HeartPulse,
  Briefcase,
  Leaf,
} from "lucide-react";

/* ───────────── METADATA (unchanged – keeps your SEO) ───────────── */
export const metadata: Metadata = {
  title: "Online Yoga Classes in India | Satvik Yoga",

  description:
    "Join online yoga classes with Satvik Yoga from anywhere in India. Guided yoga sessions for beginners and regular practitioners with postures, breathing practices, mindful movement and relaxation.",

  keywords: [
    "Online Yoga Classes in India",
    "Online Yoga Classes",
    "Online Yoga Classes for Beginners",
    "Online Hatha Yoga Classes",
    "Online Yoga Classes India",
    "Yoga Classes Online India",
    "Online Yoga Instructor India",
    "Online Yoga for Beginners",
    "Online Therapeutic Yoga",
    "Online Yoga Classes from Home",
  ],

  alternates: {
    canonical: "https://www.satvikyog.co.in/online-yoga-classes",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Online Yoga Classes in India | Satvik Yoga",
    description:
      "Join guided online yoga classes with Satvik Yoga from anywhere in India. Practice yoga from home with structured instruction for beginners and regular practitioners.",
    url: "https://www.satvikyog.co.in/online-yoga-classes",
    siteName: "Satvik Yoga",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.satvikyog.co.in/online-yoga-classes-india-guided-practice.webp",
        width: 1600,
        height: 1066,
        alt: "Online yoga classes in India - students practising guided yoga postures on yoga mats",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Online Yoga Classes in India | Satvik Yoga",
    description:
      "Join guided online yoga classes from anywhere in India with Satvik Yoga.",
    images: [
      "https://www.satvikyog.co.in/online-yoga-classes-india-guided-practice.webp",
    ],
  },
};

/* ───────────── Button styles (reused everywhere) ───────────── */
const btnBase =
  "group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:-translate-y-0.5";

// gold gradient – main call to action
const btnGold = `${btnBase} bg-gradient-to-r from-accent to-amber-300 text-text-dark shadow-lg shadow-accent/30 hover:shadow-xl hover:shadow-accent/40`;
// glass – on dark / green backgrounds
const btnGlass = `${btnBase} border-2 border-white/40 bg-white/10 backdrop-blur-md text-white hover:bg-white hover:text-primary`;
// solid green – on light backgrounds
const btnSolid = `${btnBase} bg-primary text-white shadow-lg shadow-primary/25 hover:bg-primary-dark hover:shadow-xl`;
// outline – on light backgrounds
const btnOutline = `${btnBase} border-2 border-primary text-primary bg-white hover:bg-primary hover:text-white`;
// small version for card links
const btnSmall =
  "group inline-flex items-center gap-2 mt-5 px-5 py-2.5 rounded-full text-sm font-semibold bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all duration-300";

const Arrow = () => (
  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
);

/* ───────────── Layout helpers ───────────── */
function Heading({
  children,
  center = false,
}: {
  children: ReactNode;
  center?: boolean;
}) {
  return (
    <AnimateOnScroll>
      <div className={`mb-10 md:mb-14 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-text-dark leading-tight">
          {children}
        </h2>
        <div
          className={`mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-primary to-accent ${
            center ? "mx-auto" : ""
          }`}
        />
      </div>
    </AnimateOnScroll>
  );
}

function ParaCards({ paras }: { paras: ReactNode[] }) {
  return (
    <div
      className={`grid gap-6 md:gap-8 mb-10 ${
        paras.length > 1 ? "md:grid-cols-2" : "max-w-3xl"
      }`}
    >
      {paras.map((p, i) => (
        <AnimateOnScroll key={i} delay={i * 0.1}>
          <div className="h-full bg-white p-8 rounded-3xl shadow-sm border border-primary/5 hover:border-primary/20 hover:shadow-xl transition-all duration-300">
            <p className="text-text-light text-lg leading-relaxed">{p}</p>
          </div>
        </AnimateOnScroll>
      ))}
    </div>
  );
}

type IconItem = { label: string; icon: ComponentType<{ className?: string }> };

function IconGrid({ items, tone = "cream" }: { items: IconItem[]; tone?: "cream" | "white" }) {
  return (
    <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {items.map((it, i) => (
        <li key={it.label}>
          <AnimateOnScroll delay={(i % 3) * 0.08}>
            <div
              className={`h-full flex items-center gap-4 p-6 rounded-3xl border border-primary/5 hover:border-primary/20 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group ${
                tone === "cream" ? "bg-cream" : "bg-white"
              }`}
            >
              <div className="w-14 h-14 shrink-0 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <it.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
              </div>
              <span className="font-heading text-lg font-bold text-text-dark leading-snug">
                {it.label}
              </span>
            </div>
          </AnimateOnScroll>
        </li>
      ))}
    </ul>
  );
}

function CheckGrid({ items }: { items: string[] }) {
  return (
    <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((t, i) => (
        <li key={t}>
          <AnimateOnScroll delay={(i % 3) * 0.06}>
            <div className="h-full flex items-start gap-3 bg-white p-5 rounded-2xl border border-primary/5 hover:border-primary/20 hover:shadow-lg transition-all duration-300">
              <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
              <span className="font-heading font-semibold text-text-dark leading-snug">
                {t}
              </span>
            </div>
          </AnimateOnScroll>
        </li>
      ))}
    </ul>
  );
}

/* ───────────── Content ───────────── */
const anywhere: IconItem[] = [
  { label: "Practice from the comfort of your home", icon: Home },
  { label: "Guided instruction during the session", icon: Video },
  { label: "Suitable options for beginners and regular practitioners", icon: Users },
  { label: "Structured yoga practice", icon: ListChecks },
  { label: "Breathing and relaxation practices", icon: Wind },
  { label: "Convenient access from different locations across India", icon: Globe },
];

const whoCanJoin = [
  "Beginners who want to learn yoga step by step",
  "Regular yoga practitioners",
  "Working professionals",
  "Students",
  "People who prefer practicing yoga at home",
  "People who cannot regularly attend an in-person class",
];

const classTypes = [
  {
    icon: Flower2,
    title: "Online Hatha Yoga",
    text: "Learn Hatha Yoga through guided online sessions focusing on yoga postures, breathing awareness, mindful movement and relaxation.",
    href: "/hatha-yoga-gurgaon",
    cta: "Explore Hatha Yoga",
  },
  {
    icon: HeartPulse,
    title: "Online Therapeutic Yoga",
    text: "Explore guided yoga practices designed around individual movement, breathing and relaxation needs. Contact Satvik Yoga to understand which online practice may be appropriate for you.",
    href: "/therapeutic-yoga-gurgaon",
    cta: "Explore Therapeutic Yoga",
  },
  {
    icon: Leaf,
    title: "Online Yoga for Beginners",
    text: "Beginners can learn foundational postures, movement patterns, breathing awareness and relaxation gradually with appropriate instruction.",
  },
  {
    icon: Briefcase,
    title: "Online Yoga for Working Professionals",
    text: "Online yoga can provide working professionals with a convenient way to include movement, breathing and relaxation in a busy routine.",
    href: "/corporate-yoga-gurgaon",
    cta: "Explore Corporate Yoga",
  },
] as {
  icon: ComponentType<{ className?: string }>;
  title: string;
  text: string;
  href?: string;
  cta?: string;
}[];

const classFlow = [
  "Preparation and gentle movement",
  "Guided yoga postures",
  "Breathing awareness",
  "Mindful movement",
  "Relaxation",
];

const benefits: IconItem[] = [
  { label: "Convenient practice from home", icon: Home },
  { label: "Less travel time", icon: Timer },
  { label: "Structured guidance during sessions", icon: GraduationCap },
  { label: "Opportunity to develop a consistent routine", icon: Route },
  { label: "Greater awareness of movement and breathing", icon: Wind },
  { label: "Time for relaxation and mindful practice", icon: Sparkles },
];

const joinSteps = [
  "Contact Satvik Yoga about online class availability.",
  "Tell us about your experience and practice requirements.",
  "Choose an available class or practice option.",
  "Receive the information needed to join the online session.",
  "Join the class from a suitable space at home.",
];

const faqs = [
  {
    q: "Do you offer online yoga classes across India?",
    a: "Yes. Satvik Yoga accepts enquiries from students across India who are interested in guided online yoga classes.",
  },
  {
    q: "Are online yoga classes suitable for beginners?",
    a: "Online yoga can be suitable for beginners when the class and instruction match their experience level. Beginners can learn foundational postures, breathing awareness and mindful movement gradually.",
  },
  {
    q: "Can I join online yoga classes from Delhi?",
    a: "Yes. Students in Delhi and other parts of India can enquire about available online yoga classes with Satvik Yoga.",
  },
  {
    q: "Can I join from Mumbai, Bengaluru or another city?",
    a: "Yes. Online classes are intended for students who cannot or do not want to attend an in-person class in Gurgaon. Contact Satvik Yoga to ask about current online options.",
  },
  {
    q: "What types of yoga can I learn online?",
    a: "Available options may include Hatha Yoga, beginner yoga, therapeutic-oriented practices and other guided sessions. Contact Satvik Yoga for current class availability.",
  },
  {
    q: "Do I need any special equipment?",
    a: "A comfortable space and a suitable yoga mat are generally helpful for online practice. Any additional requirements depend on the particular class.",
  },
  {
    q: "How can I enquire about online yoga classes?",
    a: "Contact Satvik Yoga with your location, experience level and preferred type of yoga. We can then provide information about available online practice options.",
  },
];

/* ───────────── STRUCTURED DATA (helps Google understand the page) ───────────── */
const SITE = "https://www.satvikyog.co.in";
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        {
          "@type": "ListItem",
          position: 2,
          name: "Online Yoga Classes in India",
          item: `${SITE}/online-yoga-classes`,
        },
      ],
    },
    {
      "@type": "Service",
      name: "Online Yoga Classes in India",
      serviceType: "Online yoga classes",
      url: `${SITE}/online-yoga-classes`,
      image: `${SITE}/online-yoga-classes-india-guided-practice.webp`,
      description:
        "Guided online yoga classes for beginners and regular practitioners across India, covering yoga postures, breathing practices, mindful movement and relaxation.",
      areaServed: { "@type": "Country", name: "India" },
      provider: {
        "@type": "LocalBusiness",
        name: "Satvik Yoga",
        url: SITE,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Sector 47, near Subhash Chowk",
          addressLocality: "Gurugram",
          addressRegion: "Haryana",
          addressCountry: "IN",
        },
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

/* ───────────── PAGE ───────────── */
export default function OnlineYogaClassesPage() {
  return (
    <main className="pb-24 md:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ── HERO ── */}
      <section className="relative overflow-hidden bg-text-dark pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="absolute -top-32 -left-32 w-[28rem] h-[28rem] rounded-full bg-primary/30 blur-3xl" />
        <div className="absolute -bottom-40 -right-24 w-[30rem] h-[30rem] rounded-full bg-accent/20 blur-3xl" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
          <AnimateOnScroll>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-accent font-semibold text-sm mb-6 backdrop-blur-md">
              <Video className="w-4 h-4" />
              <span>Live Online · Across India</span>
            </div>

            <h1 className="font-heading text-4xl md:text-5xl xl:text-6xl font-bold text-white mb-6 leading-[1.1]">
              Online Yoga Classes in <span className="text-accent">India</span>
            </h1>

            <p className="text-white/90 text-lg md:text-xl leading-relaxed mb-5">
              Satvik Yoga offers guided online yoga classes for students across
              India. Practice yoga from the comfort of your home with structured
              sessions covering yoga postures, mindful movement, breathing
              practices and relaxation.
            </p>
            <p className="text-white/70 text-base md:text-lg leading-relaxed mb-10">
              Whether you are a beginner starting your yoga journey or an
              experienced practitioner looking for a consistent routine, online
              yoga classes can provide a convenient way to learn and practice
              with instructor guidance.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-4">
              <Link href="/contact" className={btnGold}>
                Enquire About Online Yoga Classes
                <Arrow />
              </Link>
              <Link href="/yoga-classes-gurgaon" className={btnGlass}>
                Yoga Classes in Gurgaon
                <Arrow />
              </Link>
            </div>
          </AnimateOnScroll>

          {/* Visual card */}
          <AnimateOnScroll delay={0.2}>
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute -inset-4 rounded-[3rem] bg-gradient-to-tr from-accent/30 via-primary/30 to-transparent blur-2xl" />
              <div className="relative rounded-[2.5rem] border border-white/20 bg-white/10 backdrop-blur-xl p-8 shadow-2xl">
                <div className="flex items-center gap-2 mb-6">
                  <span className="w-3 h-3 rounded-full bg-rose-400" />
                  <span className="w-3 h-3 rounded-full bg-amber-300" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400" />
                </div>
                <div className="relative aspect-video rounded-2xl overflow-hidden mb-6 bg-primary-dark">
                  <Image
                    src="/online-yoga-classes-india-guided-practice.webp"
                    alt="Online yoga classes in India - two students practising a guided cat-cow side stretch on yoga mats"
                    fill
                    priority
                    sizes="(min-width: 1024px) 448px, 90vw"
                    className="object-cover"
                  />
                  <div className="absolute left-3 top-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/50 backdrop-blur text-white text-xs font-semibold">
                    <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse" />
                    <Video className="w-4 h-4" />
                    Live
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {["Practice from home", "Across India", "Guided instruction"].map(
                    (c) => (
                      <span
                        key={c}
                        className="px-4 py-2 rounded-full bg-white/15 border border-white/20 text-white text-sm font-semibold"
                      >
                        {c}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── JOIN FROM ANYWHERE ── */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Heading>Join Online Yoga Classes From Anywhere in India</Heading>
          <ParaCards
            paras={[
              "You do not need to be located in Gurgaon to learn with Satvik Yoga. Our online yoga classes allow students from different cities and parts of India to practice from their own homes.",
              "Online sessions can be especially convenient for people with busy schedules, students who travel frequently, working professionals and anyone who prefers practicing yoga at home.",
            ]}
          />
          <IconGrid items={anywhere} tone="white" />
        </div>
      </section>

      {/* ── WHO CAN JOIN ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Heading>Who Can Join Our Online Yoga Classes?</Heading>
          <AnimateOnScroll>
            <p className="text-text-light text-lg leading-relaxed mb-10 max-w-3xl -mt-4">
              Online yoga classes can be suitable for people with different
              levels of experience. The appropriate class and practice should
              always depend on your individual needs, experience and comfort.
            </p>
          </AnimateOnScroll>
          <div className="rounded-[2rem] bg-cream p-6 md:p-8 border border-primary/5">
            <CheckGrid items={whoCanJoin} />
          </div>
        </div>
      </section>

      {/* ── TYPES ── */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Heading center>Types of Online Yoga Classes</Heading>
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {classTypes.map((c, i) => (
              <AnimateOnScroll key={c.title} delay={(i % 2) * 0.1}>
                <div className="group relative h-full bg-white p-8 rounded-3xl border border-primary/5 hover:border-primary/30 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                  <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-primary to-accent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <c.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-text-dark mb-3">
                    {c.title}
                  </h3>
                  <p className="text-text-light leading-relaxed">{c.text}</p>
                  {c.href && c.cta && (
                    <a href={c.href} className={btnSmall}>
                      {c.cta}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                  )}
                </div>
              </AnimateOnScroll>
            ))}
          </div>

          {/* Photo gallery */}
          <div className="mt-14 md:mt-20 grid md:grid-cols-3 gap-4 md:gap-6">
            <div className="md:col-span-2 relative aspect-[4/3] md:aspect-auto md:h-[460px] rounded-3xl overflow-hidden shadow-lg border-4 border-white">
              <Image
                src="/group-yoga-class-warrior-pose-practice.webp"
                alt="Group yoga class practising warrior pose together on yoga mats"
                fill
                sizes="(min-width: 768px) 66vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[3/4] md:aspect-auto md:h-[460px] rounded-3xl overflow-hidden shadow-lg border-4 border-white">
              <Image
                src="/satvik-yoga-meditation-breathing-practice.webp"
                alt="Satvik Yoga students practising seated meditation and breathing awareness"
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── CLASS EXPERIENCE ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Heading>What Happens in an Online Yoga Class?</Heading>
          <ParaCards
            paras={[
              "The exact structure of an online class can vary according to the type of session, the instructor and the students participating.",
              "A session may include preparation movements, yoga postures, breathing awareness, mindful movement and relaxation.",
            ]}
          />
          <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {classFlow.map((t, i) => (
              <li key={t}>
                <AnimateOnScroll delay={i * 0.08}>
                  <div className="h-full bg-cream p-6 rounded-3xl border border-primary/5 hover:border-primary/20 hover:shadow-xl transition-all duration-300 text-center">
                    <div className="mx-auto w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary-dark text-white flex items-center justify-center font-heading font-bold mb-4 shadow-md">
                      {i + 1}
                    </div>
                    <span className="font-heading font-bold text-text-dark leading-snug">
                      {t}
                    </span>
                  </div>
                </AnimateOnScroll>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── BENEFITS ── */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Heading>Benefits of Practicing Yoga Online</Heading>
          <AnimateOnScroll>
            <p className="text-text-light text-lg leading-relaxed mb-10 max-w-3xl -mt-4">
              Online yoga can make regular practice more convenient by removing
              the need to travel to a studio. The benefits of yoga practice vary
              from person to person and depend on the nature and consistency of
              the practice.
            </p>
          </AnimateOnScroll>
          <IconGrid items={benefits} tone="white" />
        </div>
      </section>

      {/* ── GUIDANCE ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Heading>Guided Yoga Practice With Satvik Yoga</Heading>
          <ParaCards
            paras={[
              "Learning yoga with appropriate guidance can help students understand postures, movement and breathing practices more clearly. Online classes provide an opportunity to learn while practicing in your own home environment.",
              "Students should practice within a comfortable range and communicate with the instructor about relevant limitations or concerns before participating in practices that may not be suitable for them.",
            ]}
          />
          <AnimateOnScroll>
            <a href="/about" className={btnOutline}>
              Meet the Satvik Yoga Team
              <Arrow />
            </a>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── INDIA ── */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Heading>Online Yoga Classes for Students Across India</Heading>
          <ParaCards
            paras={[
              "Satvik Yoga welcomes enquiries from students across India who want to learn yoga online. Whether you are in Delhi, Mumbai, Bengaluru, Ahmedabad, Jaipur, Pune, Hyderabad, Chennai, Kolkata or another city, you can contact us to ask about available online classes.",
              "Online classes are particularly useful when distance makes regular studio attendance difficult. You can practice from your own home while receiving guided instruction during the session.",
            ]}
          />
        </div>
      </section>

      {/* ── GURGAON ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Heading>Satvik Yoga in Gurgaon</Heading>
          <ParaCards
            paras={[
              "Satvik Yoga also offers in-person yoga options in Gurgaon, Gurugram. Our local classes are based in Sector 47, near Subhash Chowk.",
              "If you are located in Gurgaon and prefer to attend classes in person, explore our local yoga classes. If you live elsewhere in India, our online classes provide another way to practice with Satvik Yoga.",
            ]}
          />
          <AnimateOnScroll>
            <a href="/yoga-classes-gurgaon" className={btnSolid}>
              Explore Yoga Classes in Gurgaon
              <Arrow />
            </a>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── HOW TO JOIN ── */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Heading center>How to Join an Online Yoga Class</Heading>

          <ol className="relative grid md:grid-cols-2 lg:grid-cols-5 gap-5 mb-10">
            <div className="hidden lg:block absolute top-10 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-primary/10 via-primary/40 to-primary/10" />
            {joinSteps.map((s, i) => (
              <li key={s}>
                <AnimateOnScroll delay={i * 0.08}>
                  <div className="relative h-full bg-white p-6 rounded-3xl border border-primary/5 hover:border-primary/20 hover:shadow-xl transition-all duration-300 text-center">
                    <div className="relative z-10 mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary-dark text-white flex items-center justify-center font-heading text-2xl font-bold shadow-lg mb-5">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <p className="text-text-light leading-relaxed">{s}</p>
                  </div>
                </AnimateOnScroll>
              </li>
            ))}
          </ol>

          <AnimateOnScroll>
            <div className="max-w-3xl mx-auto flex items-start gap-4 bg-white p-6 rounded-3xl border border-primary/10">
              <Smile className="w-7 h-7 text-primary shrink-0 mt-0.5" />
              <p className="text-text-light text-lg leading-relaxed">
                Contact us before joining if you have questions about whether a
                particular class is appropriate for your experience or needs.
              </p>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Heading center>Frequently Asked Questions About Online Yoga Classes</Heading>

          <div className="space-y-4">
            {faqs.map((f, i) => (
              <AnimateOnScroll key={f.q} delay={(i % 4) * 0.05}>
                <details className="group bg-cream rounded-2xl border border-primary/5 hover:border-primary/20 open:bg-white open:border-primary/30 open:shadow-lg transition-all duration-300">
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-6 md:p-7">
                    <h3 className="font-heading text-lg md:text-xl font-bold text-text-dark">
                      {f.q}
                    </h3>
                    <span className="shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-open:bg-primary transition-colors">
                      <ChevronDown className="w-5 h-5 text-primary group-open:text-white group-open:rotate-180 transition-transform duration-300" />
                    </span>
                  </summary>
                  <p className="px-6 md:px-7 pb-6 md:pb-7 text-text-light leading-relaxed">
                    {f.a}
                  </p>
                </details>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-primary-dark py-20 md:py-28">
        <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute -bottom-24 -right-16 w-96 h-96 rounded-full bg-white/10 blur-3xl" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <AnimateOnScroll>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Start Your Online Yoga Practice With Satvik Yoga
            </h2>
            <p className="text-white/90 text-lg mb-10 leading-relaxed max-w-2xl mx-auto">
              Looking for online yoga classes in India? Contact Satvik Yoga to
              learn about current online classes, schedules and practice
              options.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center items-stretch sm:items-center">
              <Link href="/contact" className={btnGold}>
                Enquire Now
                <Arrow />
              </Link>
              <Link href="/hatha-yoga-gurgaon" className={btnGlass}>
                Hatha Yoga Classes
                <Arrow />
              </Link>
              <WhatsAppButton
                size="lg"
                message="Hi, I am interested in online yoga classes. Can you share the details?"
                className="bg-white text-primary hover:bg-accent hover:text-text-dark border-none shadow-xl shadow-black/20 !mx-0 !w-auto"
              >
                Chat on WhatsApp
              </WhatsAppButton>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── Sticky WhatsApp bar (mobile only) ── */}
      <div className="fixed bottom-4 inset-x-4 z-40 md:hidden">
        <WhatsAppButton
          size="lg"
          message="Hi, I am interested in online yoga classes. Can you share the details?"
          className="w-full bg-gradient-to-r from-accent to-amber-300 text-text-dark border-none shadow-xl shadow-black/30"
        >
          Enquire on WhatsApp
        </WhatsAppButton>
      </div>
    </main>
  );
}
