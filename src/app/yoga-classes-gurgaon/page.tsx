import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const WHATSAPP_NUMBER = "9992725545";

const LINKS = {
  home: "/",
  about: "/about",
  teacher: "/yoga-teacher",
  sattvic: "/classes",
  hatha: "/hatha-yoga-gurgaon",
  ashtanga: "/ashtanga-yoga-gurgaon",
  prenatal: "/prenatal-yoga-gurgaon",
  pranayama: "/pranayama-meditation-gurgaon",
  corporate: "/corporate",
  contact: "/contact",
  blog: "/blog",
};

const SITE = "https://www.satvikyog.co.in";
const PAGE_URL = `${SITE}/yoga-classes-gurgaon`;

const waLink = (msg: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
const WA_DEFAULT = waLink(
  "Hi Satvik Yoga! I found your website and want to know about yoga classes in Gurgaon."
);

export const metadata: Metadata = {
  title: "Best Yoga Classes in Gurgaon | Satvik Yoga",
  description:
    "Explore yoga classes in Gurgaon at Satvik Yoga. Learn Hatha, Ashtanga, Prenatal Yoga, Meditation and Pranayama with sessions for beginners and experienced practitioners.",
  keywords: [
    "yoga classes in Gurgaon",
    "best yoga classes in Gurgaon",
    "yoga studio in Gurgaon",
    "yoga center in Gurgaon",
    "yoga trainer in Gurgaon",
    "Hatha Yoga Gurgaon",
    "Ashtanga Yoga Gurgaon",
    "Prenatal Yoga Gurgaon",
    "Meditation classes Gurgaon",
    "Pranayama classes Gurgaon",
  ],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Best Yoga Classes in Gurgaon | Satvik Yoga",
    description:
      "Hatha, Ashtanga, Prenatal Yoga, Meditation and Pranayama in Gurgaon. Beginner-friendly and personalized sessions.",
    url: PAGE_URL,
    siteName: "Satvik Yoga",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: `${SITE}/images/yoga-studio-gurgaon-meditation-class.jpeg`,
        width: 1600,
        height: 1200,
        alt: "Group meditation class at Satvik Yoga studio in Gurgaon",
      },
    ],
  },
};

const faqs = [
  {
    q: "Are yoga classes suitable for beginners?",
    a: "Yes. Beginners can start with basic yoga postures, breathing techniques and mindful practices while gradually developing their confidence and flexibility.",
  },
  {
    q: "What types of yoga are available at Satvik Yoga?",
    a: "Satvik Yoga offers practices including Hatha Yoga, Ashtanga Yoga, Prenatal Yoga, Pranayama, Meditation and yoga for beginners.",
  },
  {
    q: "Do you offer corporate yoga sessions in Gurgaon?",
    a: "Yes, Satvik Yoga offers corporate yoga sessions for organizations interested in incorporating yoga, mindful movement and wellness into their workplace.",
  },
  {
    q: "Do you offer personalized yoga sessions in Gurgaon?",
    a: "Yes. Satvik Yoga offers personalized yoga sessions that can be adapted according to your experience level, comfort and individual yoga goals.",
  },
  {
    q: "How can I join Satvik Yoga classes?",
    a: "You can message us on WhatsApp or use the contact page to learn about available classes, timings, session options and registration.",
  },
];

const styles = [
  {
    title: "Hatha Yoga",
    href: LINKS.hatha,
    bar: "bg-[#F59E0B]",
    body: "Physical postures, breathing and mindful movement. A good foundation for beginners and for anyone who wants better body awareness, balance and flexibility.",
  },
  {
    title: "Ashtanga Yoga",
    href: LINKS.ashtanga,
    bar: "bg-[#D6456F]",
    body: "A structured approach that combines movement, breathing and concentration. Regular practice can help develop strength, flexibility, coordination and focus.",
  },
  {
    title: "Prenatal Yoga",
    href: LINKS.prenatal,
    bar: "bg-[#8B6FD6]",
    body: "Mindful movement and relaxation during pregnancy. Sessions should be adapted to the individual and practiced with appropriate professional guidance.",
  },
  {
    title: "Pranayama",
    href: LINKS.pranayama,
    bar: "bg-[#1FA68A]",
    body: "Conscious breathing and breath awareness, added to a regular routine to encourage relaxation, concentration and mindful breathing.",
  },
  {
    title: "Meditation",
    href: LINKS.pranayama,
    bar: "bg-[#2F7FD1]",
    body: "A chance to slow down, build awareness and create a quiet space in your daily routine. It complements your regular yoga sessions.",
  },
  {
    title: "Corporate Yoga",
    href: LINKS.corporate,
    bar: "bg-[#E8672C]",
    body: "Movement, breathing and mindfulness for your team. We run corporate yoga sessions in Gurgaon for organizations interested in workplace wellness.",
  },
];

function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

function WhatsAppButton({
  label = "Chat on WhatsApp",
  message,
  className = "",
}: {
  label?: string;
  message?: string;
  className?: string;
}) {
  return (
    <a
      href={message ? waLink(message) : WA_DEFAULT}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-base font-bold text-[#06301A] shadow-lg shadow-green-900/20 transition hover:bg-[#1FBF5B] focus:outline-none focus-visible:ring-4 focus-visible:ring-green-300 active:scale-[0.98] ${className}`}
    >
      <WhatsAppIcon />
      {label}
    </a>
  );
}

function PrimaryLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#F59E0B] px-6 py-3.5 text-base font-bold text-[#2A1A00] shadow-lg shadow-amber-900/20 transition hover:bg-[#FBB02D] focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 active:scale-[0.98] ${className}`}
    >
      {children}
    </Link>
  );
}

export default function YogaClassesGurgaonPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HealthClub",
        "@id": `${SITE}/#business`,
        name: "Satvik Yoga",
        url: SITE,
        image: `${SITE}/images/yoga-studio-gurgaon-meditation-class.jpeg`,
        description:
          "Yoga classes in Gurgaon: Hatha, Ashtanga, Prenatal Yoga, Pranayama, Meditation, corporate and personalized sessions.",
        areaServed: { "@type": "City", name: "Gurgaon" },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Gurgaon",
          addressRegion: "Haryana",
          addressCountry: "IN",
        },
        // Add "telephone" and full street address here once you are ready
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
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
            item: PAGE_URL,
          },
        ],
      },
    ],
  };

  return (
    <main className="overflow-x-hidden bg-[#F3F8F5] text-[#1B2B27]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ============================ HERO ============================ */}
      <section className="relative bg-[#0F3D37] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-10 sm:px-6 md:grid-cols-2 md:pb-24 md:pt-16 lg:px-8">
          <div>
            <nav aria-label="Breadcrumb" className="mb-5 text-sm text-emerald-100/80">
              <Link href={LINKS.home} className="underline-offset-4 hover:underline">
                Home
              </Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <span>Yoga Classes in Gurgaon</span>
            </nav>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Best Yoga Classes in Gurgaon
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-emerald-50/90">
              Satvik Yoga offers yoga classes in Gurgaon for beginners,
              experienced practitioners, and anyone looking to build a regular
              practice. Traditional postures, mindful movement, breathing,
              meditation and relaxation, at a pace that suits you.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton
                label="Book a Free Trial on WhatsApp"
                message="Hi Satvik Yoga! I would like to book a trial yoga class in Gurgaon."
              />
              <Link
                href="#styles"
                className="inline-flex items-center justify-center rounded-full border-2 border-white/60 px-6 py-3.5 text-base font-bold text-white transition hover:bg-white hover:text-[#0F3D37] focus:outline-none focus-visible:ring-4 focus-visible:ring-white/50"
              >
                See Yoga Styles
              </Link>
            </div>

            <ul className="mt-8 flex flex-wrap gap-2 text-sm font-semibold">
              {["Beginner friendly", "Personalized sessions", "Corporate yoga"].map(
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

          <div className="relative">
            <div className="absolute -inset-3 rotate-2 rounded-[2rem] bg-[#F59E0B]/90" aria-hidden="true" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] shadow-2xl ring-4 ring-white/10">
              <Image
                src="/images/yoga-studio-gurgaon-meditation-class.jpeg"
                alt="Students practicing seated meditation in a group yoga class at Satvik Yoga studio in Gurgaon"
                fill
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ======================= QUICK INTERNAL LINKS ======================= */}
      <section aria-label="Explore Satvik Yoga" className="-mt-6 px-4 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-6xl rounded-2xl bg-white p-3 shadow-xl ring-1 ring-black/5">
          <ul className="grid grid-cols-2 gap-2 text-center text-sm font-bold sm:grid-cols-4">
            <li>
              <Link href={LINKS.sattvic} className="block rounded-xl bg-[#FFF4D6] px-3 py-3 text-[#7A4B00] transition hover:bg-[#FFE7A8]">
                Sattvic Classes
              </Link>
            </li>
            <li>
              <Link href={LINKS.teacher} className="block rounded-xl bg-[#FDE4EC] px-3 py-3 text-[#8C1F45] transition hover:bg-[#FBCFDD]">
                Yoga Teacher
              </Link>
            </li>
            <li>
              <Link href={LINKS.about} className="block rounded-xl bg-[#E1F5EF] px-3 py-3 text-[#0B5E4B] transition hover:bg-[#C9EDE3]">
                About Satvik Yoga
              </Link>
            </li>
            <li>
              <Link href={LINKS.contact} className="block rounded-xl bg-[#E4EEFB] px-3 py-3 text-[#1A4F8F] transition hover:bg-[#CFE0F7]">
                Contact &amp; Timings
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* ======================== INTRO + AREAS ======================== */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0F3D37] sm:text-4xl">
              Yoga Classes at Satvik Yoga
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#3D524D]">
              At Satvik Yoga, we provide a welcoming environment where you can
              develop a regular and mindful yoga practice. Our sessions focus
              on movement, breathing, posture, flexibility, balance and
              relaxation. Classes are designed for different experience levels,
              from beginners learning the basics to practitioners who want to
              develop their existing practice.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-[#3D524D]">
              Want to know who will guide you? Meet your{" "}
              <Link href={LINKS.teacher} className="font-bold text-[#B4236A] underline decoration-2 underline-offset-4 hover:text-[#8C1F45]">
                yoga teacher in Gurgaon
              </Link>{" "}
              or read{" "}
              <Link href={LINKS.about} className="font-bold text-[#B4236A] underline decoration-2 underline-offset-4 hover:text-[#8C1F45]">
                more about Satvik Yoga
              </Link>
              .
            </p>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-[#FFF4D6] to-[#FDE4EC] p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold text-[#0F3D37] sm:text-3xl">
              Yoga Classes in Gurgaon Areas We Serve
            </h2>
            <p className="mt-3 leading-relaxed text-[#3D524D]">
              Satvik Yoga serves students across several areas of
              Gurgaon/Gurugram, with yoga sessions available depending on the
              class format and location. We aim to make yoga accessible to
              students looking for regular, personalized and beginner-friendly
              practice.
            </p>
            <WhatsAppButton
              label="Ask About Your Area"
              message="Hi Satvik Yoga! Do you have yoga classes in my area in Gurgaon? My area is: "
              className="mt-5 w-full sm:w-auto"
            />
          </div>
        </div>
      </section>

      {/* ========================= YOGA STYLES ========================= */}
      <section id="styles" className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight text-[#0F3D37] sm:text-4xl">
            Yoga Classes in Gurgaon for Every Level
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#3D524D]">
            Whether you are new to yoga or have practiced for years, Satvik
            Yoga offers different approaches to help you build a consistent
            practice. Our instructors guide you through movement, breathing and
            mindful practice at a comfortable pace.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {styles.map((s) => (
              <article
                key={s.title}
                className="flex flex-col overflow-hidden rounded-2xl bg-[#F3F8F5] ring-1 ring-black/5"
              >
                <div className={`h-2 ${s.bar}`} aria-hidden="true" />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold text-[#0F3D37]">{s.title}</h3>
                  <p className="mt-2 flex-1 leading-relaxed text-[#3D524D]">{s.body}</p>
                  <Link
                    href={s.href}
                    className="mt-5 inline-flex w-fit items-center rounded-full bg-[#0F3D37] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#165A51] focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
                  >
                    Learn about {s.title}
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Beginners highlight */}
          <div className="mt-8 grid items-center gap-6 rounded-3xl bg-[#0F3D37] p-6 text-white sm:p-8 md:grid-cols-[1fr_auto]">
            <div>
              <h3 className="text-2xl font-extrabold">Yoga for Beginners</h3>
              <p className="mt-2 max-w-2xl leading-relaxed text-emerald-50/90">
                New to yoga? Beginner-friendly sessions help you understand
                basic postures, breathing techniques and mindful movement. The
                goal is to build confidence and develop a regular practice at a
                comfortable pace.
              </p>
            </div>
            <WhatsAppButton
              label="Start as a Beginner"
              message="Hi Satvik Yoga! I am a beginner and want to start yoga classes in Gurgaon."
              className="w-full md:w-auto"
            />
          </div>
        </div>
      </section>

      {/* ======================== WHY CHOOSE US ======================== */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl ring-4 ring-white">
            <Image
              src="/images/rooftop-yoga-class-gurgaon.jpeg"
              alt="Students practicing yoga with blocks on a lantern-lit rooftop terrace during an evening Satvik Yoga class in Gurgaon"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0F3D37] sm:text-4xl">
              Why Choose Satvik Yoga?
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#3D524D]">
              Choosing the right yoga studio can make it easier to build a
              regular and enjoyable practice. Satvik Yoga combines traditional
              yoga practices with a practical approach suitable for modern
              lifestyles.
            </p>
            <p className="mt-4 leading-relaxed text-[#3D524D]">
              Our sessions encourage mindful movement, breathing awareness,
              balance, flexibility and relaxation. Whether you are taking your
              first steps into yoga or deepening your existing practice, you
              learn at a pace that feels comfortable for you.
            </p>
            <p className="mt-4 leading-relaxed text-[#3D524D]">
              Yoga is not only about physical postures. A regular practice can
              also help you develop body awareness, create healthier routines
              and make time for relaxation and mindfulness in everyday life.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <PrimaryLink href={LINKS.sattvic}>Explore Sattvic Classes</PrimaryLink>
              <Link
                href={LINKS.teacher}
                className="inline-flex items-center justify-center rounded-full border-2 border-[#0F3D37] px-6 py-3.5 text-base font-bold text-[#0F3D37] transition hover:bg-[#0F3D37] hover:text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
              >
                Meet Your Yoga Teacher
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== PERSONALIZED SESSIONS ===================== */}
      <section className="bg-gradient-to-br from-[#FDE4EC] via-[#FFF4D6] to-[#E1F5EF] py-16 md:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 md:grid-cols-[1fr_320px] lg:px-8">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0F3D37] sm:text-4xl">
              Personalized Yoga Sessions in Gurgaon
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#3D524D]">
              Personalized yoga sessions can be adapted to your experience
              level, comfort and individual goals. Satvik Yoga helps you
              understand movement, breathing and mindful practice while
              building a consistent yoga routine.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton
                label="Plan My Personal Session"
                message="Hi Satvik Yoga! I am interested in personalized yoga sessions in Gurgaon."
              />
              <Link
                href={LINKS.contact}
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3.5 text-base font-bold text-[#0F3D37] shadow ring-1 ring-black/10 transition hover:bg-[#0F3D37] hover:text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
              >
                View Timings
              </Link>
            </div>
          </div>
          <div className="relative mx-auto aspect-[3/4] w-full max-w-[320px] overflow-hidden rounded-3xl shadow-xl ring-4 ring-white">
            <Image
              src="/images/personalized-yoga-session-gurgaon.jpg"
              alt="Woman practicing a side-angle yoga pose on a mat during a personalized yoga session"
              fill
              sizes="(min-width: 768px) 320px, 80vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* ============================== FAQ ============================== */}
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight text-[#0F3D37] sm:text-4xl">
          Frequently Asked Questions About Yoga Classes in Gurgaon
        </h2>
        <div className="mt-8 space-y-3">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 open:ring-[#F59E0B]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-[#0F3D37] focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-300">
                <h3 className="text-lg font-bold">{f.q}</h3>
                <span
                  aria-hidden="true"
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#FFF4D6] text-xl text-[#7A4B00] transition group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 leading-relaxed text-[#3D524D]">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ============================== CTA ============================== */}
      <section className="px-4 pb-28 sm:px-6 md:pb-20 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-[2rem] bg-[#0F3D37] px-6 py-12 text-center text-white shadow-2xl sm:px-12">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Start Your Yoga Journey
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-emerald-50/90">
            Looking for yoga classes in Gurgaon? Explore Satvik Yoga and
            discover a mindful approach to movement, breathing and wellness.
            Message us to learn about available classes, sessions and timings.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <WhatsAppButton label="Connect on WhatsApp" />
            <PrimaryLink href={LINKS.contact}>Contact Us</PrimaryLink>
          </div>
          <p className="mt-8 text-sm text-emerald-100/80">
            Also read:{" "}
            <Link href={LINKS.sattvic} className="font-semibold underline underline-offset-4 hover:text-white">
              Sattvic classes
            </Link>
            {" · "}
            <Link href={LINKS.teacher} className="font-semibold underline underline-offset-4 hover:text-white">
              Yoga teacher
            </Link>
            {" · "}
            <Link href={LINKS.corporate} className="font-semibold underline underline-offset-4 hover:text-white">
              Corporate yoga
            </Link>
            {" · "}
            <Link href={LINKS.blog} className="font-semibold underline underline-offset-4 hover:text-white">
              Yoga blog
            </Link>
          </p>
        </div>
      </section>

      {/* ============ FLOATING WHATSAPP (always visible on mobile) ============ */}
      <a
        href={WA_DEFAULT}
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
