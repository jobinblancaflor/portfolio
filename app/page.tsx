import Image from "next/image";
import {
  capabilities,
  demos,
  experience,
  featuredProjects,
  moreProjects,
  stats,
} from "../components/content";

const container = "mx-auto max-w-4xl px-6 sm:px-8";
const section = "scroll-mt-16 py-16 sm:py-24";
const card = "rounded-xl border border-line p-6";
const textLink = "font-semibold text-ember underline-offset-4 hover:underline";

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <>
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-ember">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">{title}</h2>
    </>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li key={tag} className="rounded-full bg-paper px-3 py-1 text-xs font-medium text-ink">
          {tag}
        </li>
      ))}
    </ul>
  );
}

function number(index: number) {
  return String(index + 1).padStart(2, "0");
}

export default function Home() {
  return (
    <main className="bg-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-night text-paper">
        <nav className={`${container} flex h-16 items-center justify-between`}>
          <a href="#top" className="font-bold tracking-tight">
            Jobin Blancaflor
          </a>
          <div className="hidden items-center gap-7 text-sm text-paper/70 md:flex">
            <a href="#what-i-do" className="hover:text-paper">What I do</a>
            <a href="#projects" className="hover:text-paper">Projects</a>
            <a href="#experience" className="hover:text-paper">Experience</a>
            <a href="#contact" className="hover:text-paper">Contact</a>
          </div>
          <a
            href="https://calendar.app.google/p8LkewkGg9MKoGr58"
            className="rounded-full bg-amber px-4 py-2 text-sm font-semibold text-night hover:bg-amber/90"
          >
            Let's Talk
          </a>
        </nav>
      </header>

      {/* Cover */}
      <section id="top" className="bg-night text-paper">
        <div className={`${container} py-12 sm:py-16`}>
          <div className="flex flex-wrap justify-between gap-2 text-xs uppercase tracking-[0.16em] text-paper/60">
            <p>Portfolio 2026</p>
            <p>Cebu, Philippines · Remote</p>
          </div>

          <h1 className="mt-16 text-5xl font-extrabold leading-[0.98] tracking-[-0.035em] sm:mt-24 sm:text-7xl md:text-8xl">
            Jobin
            <br />
            Blancaflor
          </h1>
          <p className="mt-6 max-w-2xl text-lg font-semibold leading-snug text-amber sm:text-xl">
            Senior Fullstack Developer · Bubble.io · AI Integration · API & Workflow Automation
          </p>
          <h2 className="mt-8 max-w-2xl text-xl font-normal leading-relaxed text-paper/90 sm:text-2xl">
            I turn ambiguous problems into software teams actually rely on: marketplaces, booking
            platforms, CRMs and AI-powered products, built with Bubble.io and hand-written code.
          </h2>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href="https://calendar.app.google/p8LkewkGg9MKoGr58"
              className="rounded-full bg-amber px-7 py-3 text-center text-sm font-semibold text-night hover:bg-amber/90"
            >
              Let's Talk
            </a>
            <a
              href="/cv.pdf"
              className="rounded-full border border-paper/25 px-7 py-3 text-center text-sm font-semibold hover:border-paper/60"
            >
              Download CV (PDF)
            </a>
          </div>

          <dl className="mt-16 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col border-t-[3px] border-amber pt-5">
                <dt className="order-2 mt-2 text-sm leading-relaxed text-paper/60">{stat.label}</dt>
                <dd className="text-3xl font-bold tracking-tight sm:text-4xl">{stat.value}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-14 max-w-3xl leading-relaxed text-paper/80">
            Most recently Fullstack Lead at Conserva, leading Bubble.io delivery, code review and
            mentoring, shipping OpenAI and Claude features, and building automation with Make.com,
            Zapier and n8n. I talk to users, ship in small increments and measure results.
          </p>

          <ul className="mt-14 grid gap-x-8 gap-y-3 border-t border-paper/15 pt-8 text-sm sm:grid-cols-2">
            <li className="grid grid-cols-[6rem_minmax(0,1fr)]">
              <span className="text-paper/50">Email</span>
              <a href="mailto:jobinblancaflor31@gmail.com" className="break-words hover:text-amber">
                jobinblancaflor31@gmail.com
              </a>
            </li>
            <li className="grid grid-cols-[6rem_minmax(0,1fr)]">
              <span className="text-paper/50">Phone</span>
              <a href="tel:+639565134921" className="hover:text-amber">+63 956 513 4921</a>
            </li>
            <li className="grid grid-cols-[6rem_minmax(0,1fr)]">
              <span className="text-paper/50">GitHub</span>
              <a href="https://github.com/jobinblancaflor" className="break-words hover:text-amber">
                github.com/jobinblancaflor
              </a>
            </li>
            <li className="grid grid-cols-[6rem_minmax(0,1fr)]">
              <span className="text-paper/50">LinkedIn</span>
              <a
                href="https://www.linkedin.com/in/jobin-blancaflor-760191161/"
                className="break-words hover:text-amber"
              >
                linkedin.com/in/jobin-blancaflor-760191161
              </a>
            </li>
          </ul>
        </div>
      </section>

      {/* What I do */}
      <section id="what-i-do" className={section}>
        <div className={container}>
          <div className="flex flex-col-reverse gap-8 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-2xl">
              <SectionHeading eyebrow="What I do" title="Product-minded fullstack engineering" />
              <p className="mt-4 text-lg leading-relaxed text-body">
                I work where product thinking and systems design meet. I&rsquo;ve led greenfield
                builds, rescued stalled migrations and handled on-call support, mixing low-code
                platforms with custom code where each fits best.
              </p>
            </div>
            <div className="relative aspect-square w-40 shrink-0 overflow-hidden rounded-xl border border-line sm:w-48">
              <Image
                src="/headshot.png"
                alt="Jobin Blancaflor"
                fill
                sizes="192px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {capabilities.map((item) => (
              <article key={item.title} className={`${card} ${item.wide ? "sm:col-span-2" : ""}`}>
                <h3 className="text-lg font-bold text-ink">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-body">{item.text}</p>
                <Tags tags={item.tags} />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Selected work */}
      <section id="projects" className="scroll-mt-16 border-t border-line py-16 sm:py-24">
        <div className={container}>
          <SectionHeading eyebrow="Selected work" title="Projects" />

          <div className="mt-10 space-y-16">
            {featuredProjects.map((project, index) => (
              <article key={project.name}>
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line sm:aspect-[47/20]">
                  <Image
                    src={project.image}
                    alt={`Screenshot of ${project.name}`}
                    fill
                    sizes="(min-width: 896px) 832px, 100vw"
                    className={`object-cover ${project.imagePosition ?? "object-top"}`}
                  />
                </div>
                <div className="mt-5 grid gap-6 md:grid-cols-[minmax(0,1fr)_15rem] md:gap-8">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-ember">
                      {number(index)} · {project.category}
                    </p>
                    <h3 className="mt-2 text-2xl font-bold tracking-tight text-ink">{project.name}</h3>
                    <p className="mt-3 leading-relaxed text-body">{project.description}</p>
                  </div>
                  <dl className="space-y-4 border-l-2 border-line pl-5 text-sm">
                    {project.role && (
                      <div>
                        <dt className="text-xs font-bold uppercase tracking-[0.14em] text-muted">Role</dt>
                        <dd className="mt-1 text-body">{project.role}</dd>
                      </div>
                    )}
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-[0.14em] text-muted">Stack</dt>
                      <dd className="mt-1 text-body">{project.stack}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-[0.14em] text-muted">Live</dt>
                      <dd className="mt-1 break-words">
                        <a href={project.url} target="_blank" rel="noopener noreferrer" className={textLink}>
                          {project.domain}
                        </a>
                      </dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* More work */}
      <section id="more-work" className="scroll-mt-16 border-t border-line py-16 sm:py-24">
        <div className={container}>
          <SectionHeading eyebrow="More work" title="Systems, plugins & internal tools" />

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {moreProjects.map((project, index) => (
              <article key={project.name} className={card}>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-ember">
                  {number(index + featuredProjects.length)} · {project.category}
                </p>
                <h3 className="mt-2 text-xl font-bold tracking-tight text-ink">{project.name}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-body">{project.description}</p>
                <Tags tags={project.tags} />
                {project.url && (
                  <p className="mt-4 break-words text-sm text-body">
                    <a href={project.url} target="_blank" rel="noopener noreferrer" className={textLink}>
                      {project.domain}
                    </a>{" "}
                    {project.note}
                  </p>
                )}
              </article>
            ))}

            <article className={`${card} sm:col-span-2`}>
              <h3 className="text-lg font-bold text-ink">Also built</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-body">
                PopSnap, a wedding camera PWA (Next.js + Supabase). GoHighLevel automations, funnels
                and agency-level API work across sub-accounts. AI chatbots and assistants with
                retrieval over business documents.
              </p>
            </article>

            <article className="rounded-xl border border-amber p-6 sm:col-span-2">
              <h3 className="text-lg font-bold text-ink">Video demos</h3>
              <p className="mt-3 text-[15px] text-body">Short Loom walkthroughs of my work:</p>
              <ul className="mt-3 space-y-1 text-sm">
                {demos.map((url) => (
                  <li key={url} className="break-all">
                    <a href={url} target="_blank" rel="noopener noreferrer" className={textLink}>
                      {url.replace("https://www.", "")}
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="scroll-mt-16 border-t border-line py-16 sm:py-24">
        <div className={container}>
          <SectionHeading eyebrow="Experience" title="Where I've built" />

          <ol className="ml-1.5 mt-10 border-l-2 border-paper">
            {experience.map((job) => (
              <li key={job.period} className="relative pb-8 pl-8 last:pb-0">
                <span className="absolute -left-[7px] top-1 h-3 w-3 rounded-full bg-ember-bright" />
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted">{job.period}</p>
                <h3 className="mt-1 text-body">
                  <span className="font-bold text-ink">{job.role}</span> · {job.company}
                </h3>
                <p className="mt-1 text-[15px] leading-relaxed text-body">{job.text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <article className={card}>
              <h3 className="text-lg font-bold text-ink">Certifications</h3>
              <ul className="mt-3 space-y-1 text-[15px] leading-relaxed text-body">
                <li>Bubble.io Certified Developer, MVP.dev (2024)</li>
                <li>Fortinet NSE 1 (2017) · Bitdefender Technical Specialist (2016)</li>
                <li>Civil Service Professional (2014) · TESDA CHS II (2013)</li>
              </ul>
            </article>
            <article className={card}>
              <h3 className="text-lg font-bold text-ink">Education & languages</h3>
              <ul className="mt-3 space-y-1 text-[15px] leading-relaxed text-body">
                <li>BS Information Technology, Central Luzon State University (2010–2014)</li>
                <li>English, Tagalog</li>
              </ul>
            </article>
          </div>

          <div
            id="contact"
            className="mt-10 grid scroll-mt-24 gap-8 rounded-2xl bg-night p-7 text-paper sm:p-9 md:grid-cols-2"
          >
            <div>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Let&rsquo;s build something people rely on.
              </h2>
              <p className="mt-4 leading-relaxed text-paper/70">
                Available immediately, Monday to Friday, 30–40 hours a week, and happy to overlap
                with your team&rsquo;s hours.
              </p>
              <a
                href="https://calendar.app.google/p8LkewkGg9MKoGr58"
                className="mt-6 inline-block rounded-full bg-amber px-7 py-3 text-sm font-semibold text-night hover:bg-amber/90"
              >
                Let's Talk
              </a>
            </div>
            <dl className="space-y-3 text-sm">
              <div className="grid grid-cols-[6rem_minmax(0,1fr)]">
                <dt className="text-paper/50">Email</dt>
                <dd className="break-words">
                  <a href="mailto:jobinblancaflor31@gmail.com" className="text-amber hover:underline">
                    jobinblancaflor31@gmail.com
                  </a>
                </dd>
              </div>
              <div className="grid grid-cols-[6rem_minmax(0,1fr)]">
                <dt className="text-paper/50">Phone</dt>
                <dd>
                  <a href="tel:+639565134921" className="hover:underline">+63 956 513 4921</a>
                </dd>
              </div>
              <div className="grid grid-cols-[6rem_minmax(0,1fr)]">
                <dt className="text-paper/50">Book a call</dt>
                <dd>
                  <a href="https://calendar.app.google/p8LkewkGg9MKoGr58" className="text-amber hover:underline">
                    Google Calendar
                  </a>
                </dd>
              </div>
              <div className="grid grid-cols-[6rem_minmax(0,1fr)]">
                <dt className="text-paper/50">CV</dt>
                <dd>
                  <a href="/cv.pdf" className="text-amber hover:underline">Download (PDF)</a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <footer className="border-t border-line py-8">
        <div className={`${container} flex flex-wrap items-center justify-between gap-4 text-sm text-muted`}>
          <p>Jobin Blancaflor · Portfolio</p>
          <div className="flex gap-5">
            <a href="https://github.com/jobinblancaflor" className="hover:text-ember">GitHub</a>
            <a href="https://www.linkedin.com/in/jobin-blancaflor-760191161/" className="hover:text-ember">LinkedIn</a>
            <a href="/cv.pdf" className="hover:text-ember">CV</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
