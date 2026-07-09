import Image from "next/image";
import { ArrowRight, Check, Clock3, Mail, MapPin, Phone, PlayCircle, Quote, Star, UsersRound } from "lucide-react";
import { BookingModal } from "@/components/BookingModal";
import { FAQAccordion } from "@/components/FAQAccordion";
import { Reveal } from "@/components/Motion";
import { Navbar } from "@/components/Navbar";
import { SectionHeader } from "@/components/SectionHeader";
import { LoadingSkeleton } from "@/components/Skeleton";
import {
  astrologer,
  contact,
  courses,
  credentials,
  faqs,
  features,
  posts,
  services,
  socialLinks,
  stats,
  testimonials,
  timeline
} from "@/data/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Devansh Astro",
  description: "Premium Vedic astrology consultations and professional astrology courses.",
  url: "https://devanshastro.com",
  image: "https://devanshastro.com/images/celestial-hero.png",
  telephone: contact.phone,
  email: contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: contact.address,
    addressCountry: "IN"
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "10000"
  }
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main id="home">
        <section className="cosmic min-h-[92vh] bg-slate-950 pt-28 text-white">
          <div className="container relative z-10 grid min-h-[calc(92vh-7rem)] items-center gap-12 px-4 pb-12 sm:px-6 lg:grid-cols-[1fr_0.95fr] lg:px-8">
            <Reveal>
              <div className="max-w-3xl">
                <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-sm font-semibold text-gold">
                  <Star size={16} fill="currentColor" />
                  Trusted Vedic guidance for modern decisions
                </p>
                <h1 className="font-serif text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">Transform Your Life Through Ancient Vedic Astrology</h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">Personalized horoscope readings, career guidance, relationship consultation, and professional astrology courses from an experienced astrologer.</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <BookingModal />
                  <a href="#courses" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur transition hover:border-gold hover:text-gold">
                    Explore Courses
                    <ArrowRight size={17} />
                  </a>
                </div>
                <div className="mt-10 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
                  {credentials.map(([label, text]) => (
                    <div key={label} className="glass rounded-lg p-4">
                      <p className="font-serif text-2xl font-semibold text-gold">{label}</p>
                      <p className="mt-2 text-xs leading-5 text-slate-300">{text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="relative">
                <div className="absolute -inset-8 rounded-full bg-gold/10 blur-3xl" />
                <Image
                  src="/images/celestial-hero.png"
                  alt="Luminous gold zodiac wheel and Vedic horoscope geometry on a cosmic background"
                  width={1200}
                  height={675}
                  priority
                  className="relative rounded-lg border border-white/10 shadow-glow"
                />
              </div>
            </Reveal>
          </div>
        </section>

        <section id="about" className="section bg-slate-50 dark:bg-slate-950">
          <div className="container grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <Reveal>
              <div className="light-card overflow-hidden rounded-lg shadow-card">
                <div className="cosmic grid aspect-[4/3] place-items-center bg-slate-950">
                  <div className="relative z-10 grid h-40 w-40 place-items-center rounded-full border border-gold/40 bg-gold/10">
                    <span className="font-serif text-6xl text-gold">DR</span>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">{astrologer.title}</p>
                  <h2 className="mt-2 font-serif text-3xl font-semibold text-slate-950 dark:text-white">{astrologer.name}</h2>
                  <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">{astrologer.experience} of practice with clients across career, marriage, business, finance and spiritual growth.</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div>
                <SectionHeader eyebrow="About" title="Calm guidance, classical depth and practical remedies" copy={astrologer.bio} />
                <div className="grid gap-4 sm:grid-cols-2">
                  {astrologer.qualifications.map((item) => (
                    <div key={item} className="light-card rounded-lg p-5">
                      <Check className="mb-4 h-5 w-5 text-gold" />
                      <p className="font-semibold text-slate-950 dark:text-white">{item}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {astrologer.expertise.map((item) => (
                    <span key={item} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">{item}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="services" className="section bg-white dark:bg-slate-900">
          <div className="container">
            <SectionHeader eyebrow="Services" title="Personal consultations for every major life question" copy="Choose focused readings that pair chart analysis with clear next steps, timelines and remedies." />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {services.map(([title, description, Icon], index) => (
                <Reveal key={title as string} delay={index * 0.025}>
                  <article className="light-card group h-full rounded-lg p-5 transition hover:-translate-y-1 hover:shadow-card">
                    <Icon className="h-8 w-8 text-gold" />
                    <h3 className="mt-5 font-serif text-xl font-semibold text-slate-950 dark:text-white">{title as string}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{description as string}</p>
                    <a href="#contact" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-gold">
                      Learn More
                      <ArrowRight size={15} />
                    </a>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="courses" className="section bg-slate-50 dark:bg-slate-950">
          <div className="container">
            <SectionHeader eyebrow="Courses" title="Structured astrology courses for serious learners" copy="Live instruction, recordings, practice charts, assignments and certificate-backed learning paths." />
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {courses.map((course, index) => (
                <Reveal key={course.name} delay={index * 0.04}>
                  <article className={`light-card h-full rounded-lg p-6 shadow-card ${course.featured ? "ring-2 ring-gold/50" : ""}`}>
                    <div className="cosmic mb-5 grid aspect-[16/9] place-items-center rounded-lg bg-slate-950">
                      <PlayCircle className="relative z-10 h-12 w-12 text-gold" />
                    </div>
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-serif text-2xl font-semibold text-slate-950 dark:text-white">{course.name}</h3>
                      {course.badge ? <span className="rounded-full bg-gold px-3 py-1 text-xs font-bold text-slate-950">{course.badge}</span> : null}
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-600 dark:text-slate-300">
                      <span className="inline-flex items-center gap-2"><Clock3 size={15} />{course.duration}</span>
                      <span>{course.level}</span>
                      <span>Instructor: Devansh</span>
                      <span className="inline-flex items-center gap-2"><Star size={15} className="text-gold" fill="currentColor" />{course.rating}</span>
                      <span className="inline-flex items-center gap-2"><UsersRound size={15} />{course.students} students</span>
                      <span className="font-bold text-slate-950 dark:text-white">{course.price}</span>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {course.topics.map((topic) => (
                        <span key={topic} className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700 dark:bg-white/10 dark:text-slate-200">{topic}</span>
                      ))}
                    </div>
                    <a href="#contact" className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white dark:bg-gold dark:text-slate-950">Enroll Now</a>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section bg-white dark:bg-slate-900">
          <div className="container">
            <SectionHeader eyebrow="Why Choose Us" title="Premium mentorship with grounded spiritual care" copy="A supportive path for both private guidance and long-term astrology study." />
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {features.map(([title, description, Icon]) => (
                <article key={title as string} className="light-card rounded-lg p-6">
                  <Icon className="h-8 w-8 text-gold" />
                  <h3 className="mt-5 font-semibold text-slate-950 dark:text-white">{title as string}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{description as string}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="testimonials" className="section cosmic bg-slate-950 text-white">
          <div className="container relative z-10">
            <SectionHeader eyebrow="Testimonials" title="Stories from clients and students" copy="Real outcomes from people who wanted clarity, timing and deeper self-understanding." />
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {testimonials.map(([name, country, review, rating]) => (
                <article key={name} className="glass rounded-lg p-6">
                  <Quote className="h-7 w-7 text-gold" />
                  <p className="mt-5 text-sm leading-6 text-slate-200">{review}</p>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="grid h-11 w-11 place-items-center rounded-full bg-gold/20 font-bold text-gold">{name.slice(0, 1)}</div>
                    <div>
                      <p className="font-semibold">{name}</p>
                      <p className="text-xs text-slate-300">{country} - {rating} rating</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section bg-slate-50 dark:bg-slate-950">
          <div className="container">
            <SectionHeader eyebrow="Learning Process" title="A clear path from question to transformation" copy="Each step is designed to reduce confusion and build confident action." />
            <div className="grid gap-4 md:grid-cols-5">
              {timeline.map((step, index) => (
                <div key={step} className="light-card rounded-lg p-5 text-center">
                  <span className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-gold font-bold text-slate-950">{index + 1}</span>
                  <p className="mt-4 font-semibold text-slate-950 dark:text-white">{step}</p>
                </div>
              ))}
            </div>
            <div className="mt-12 grid gap-4 sm:grid-cols-5">
              {stats.map(([value, label]) => (
                <div key={label} className="text-center">
                  <p className="font-serif text-4xl font-semibold text-gold">{value}</p>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="blog" className="section bg-white dark:bg-slate-900">
          <div className="container">
            <SectionHeader eyebrow="Blog" title="Latest astrology insights" copy="Readable articles for anyone exploring Vedic astrology, charts, matching and timing." />
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {posts.map(([title, category, readTime, date]) => (
                <article key={title} className="light-card overflow-hidden rounded-lg">
                  <div className="cosmic h-36 bg-slate-950" />
                  <div className="p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">{category}</p>
                    <h3 className="mt-3 font-serif text-xl font-semibold text-slate-950 dark:text-white">{title}</h3>
                    <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">{readTime} - {date}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="faqs" className="section bg-slate-50 dark:bg-slate-950">
          <div className="container grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <SectionHeader eyebrow="FAQs" title="Common questions, simple answers" copy="Everything you need to know before booking a consultation or joining a course." />
              <LoadingSkeleton />
            </div>
            <FAQAccordion items={faqs} />
          </div>
        </section>

        <section id="book" className="cosmic bg-slate-950 px-4 py-20 text-center text-white sm:px-6 lg:px-8">
          <div className="container relative z-10 max-w-4xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">Call To Action</p>
            <h2 className="mt-4 font-serif text-4xl font-semibold sm:text-5xl">Ready to Discover Your Future?</h2>
            <p className="mx-auto mt-5 max-w-2xl text-slate-200">Start with a private consultation or speak with the team about the right course for your goals.</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <BookingModal />
              <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-bold text-white hover:border-gold hover:text-gold">Contact Now</a>
            </div>
          </div>
        </section>

        <section id="contact" className="section bg-white dark:bg-slate-900">
          <div className="container grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <SectionHeader eyebrow="Contact" title="Book, enroll or ask a question" copy="Share a few details and receive a thoughtful response from the consultation team." />
              <div className="space-y-4">
                <p className="flex items-center gap-3 text-slate-700 dark:text-slate-200"><Phone className="text-gold" />{contact.phone}</p>
                <p className="flex items-center gap-3 text-slate-700 dark:text-slate-200"><Mail className="text-gold" />{contact.email}</p>
                <p className="flex items-center gap-3 text-slate-700 dark:text-slate-200"><MapPin className="text-gold" />{contact.address}</p>
                <a href={contact.whatsapp} className="inline-flex rounded-full bg-emerald-500 px-5 py-3 text-sm font-bold text-white">WhatsApp Button</a>
              </div>
              <div className="mt-8 grid h-56 place-items-center rounded-lg border border-slate-200 bg-slate-100 text-sm text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                Google Maps Integration
              </div>
            </div>
            <form className="light-card grid gap-4 rounded-lg p-6 shadow-card">
              <input aria-label="Full name" placeholder="Full name" className="rounded-md border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-gold dark:border-white/10 dark:bg-white/5" />
              <input aria-label="Email address" type="email" placeholder="Email address" className="rounded-md border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-gold dark:border-white/10 dark:bg-white/5" />
              <input aria-label="Phone number" placeholder="Phone number" className="rounded-md border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-gold dark:border-white/10 dark:bg-white/5" />
              <select aria-label="Interest" className="rounded-md border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-gold dark:border-white/10 dark:bg-slate-900">
                <option>Book a consultation</option>
                <option>Enroll in a course</option>
                <option>Ask a question</option>
              </select>
              <textarea aria-label="Message" placeholder="Tell us what you need guidance on" rows={5} className="rounded-md border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-gold dark:border-white/10 dark:bg-white/5" />
              <button type="submit" className="rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white dark:bg-gold dark:text-slate-950">Send Message</button>
            </form>
          </div>
        </section>
      </main>
      <footer className="bg-slate-950 px-4 py-12 text-white sm:px-6 lg:px-8">
        <div className="container grid gap-8 md:grid-cols-4">
          <div>
            <h2 className="font-serif text-2xl font-semibold">Devansh Astro</h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">Premium Vedic astrology guidance, courses and practical remedies for modern life.</p>
          </div>
          <div>
            <h3 className="font-semibold text-gold">Quick Links</h3>
            <div className="mt-4 grid gap-2 text-sm text-slate-300">
              {["About", "Services", "Courses", "Testimonials", "FAQs"].map((item) => <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>)}
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-gold">Courses</h3>
            <div className="mt-4 grid gap-2 text-sm text-slate-300">
              {courses.slice(0, 4).map((course) => <a key={course.name} href="#courses">{course.name}</a>)}
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-gold">Newsletter</h3>
            <form className="mt-4 flex gap-2">
              <input aria-label="Newsletter email" placeholder="Email" className="min-w-0 flex-1 rounded-md border border-white/10 bg-white/10 px-3 py-2 text-sm outline-none focus:border-gold" />
              <button type="submit" className="rounded-md bg-gold px-4 py-2 text-sm font-bold text-slate-950">Join</button>
            </form>
            <div className="mt-5 flex flex-wrap gap-2 text-xs text-slate-300">
              {socialLinks.map((item) => <a key={item} href="#" className="rounded-full border border-white/10 px-3 py-1">{item}</a>)}
            </div>
          </div>
        </div>
        <div className="container mt-10 border-t border-white/10 pt-6 text-sm text-slate-400">
          <p>Copyright 2026 Devansh Astro. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
