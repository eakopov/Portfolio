import { useState, useEffect, useRef } from "react";
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  ArrowUpRight,
  Leaf,
  Sprout,
  Sun,
  Flower2,
  TreePine,
  Bird,
  Mountain,
  GraduationCap,
  Briefcase,
  MapPin,
  FileText,
  Menu,
  X,
  Heart,
  Sparkles,
  Smartphone,
} from "lucide-react";

/* ============================================================
   EDIT EVERYTHING HERE 🌿
   Swap the placeholder values below for your real info.
   The whole site renders from this one friendly object.
   ============================================================ */
const DATA = {
  name: "Elizabeth Akopov",
  role: "Software Engineer",
  tagline:
    "A Software Engineering grad building Android apps in Kotlin & Jetpack Compose — and putting Anthropic Claude and Claude Code to work every day to design, generate, and review code. I grow reliable software and automate the boring stuff.",
  location: "Seattle, WA",
  availability: "Open to SWE & tech roles · Seattle area or remote",
  resumeUrl: "#", // TODO: link to your hosted résumé PDF
  email: "elizabethakopov@gmail.com",
  socials: {
    github: "https://github.com/eakopov",
    linkedin: "https://linkedin.com/in/eakopov",
  },
  about:
    "Hi! I'm Elizabeth — a Software Engineering graduate from Arizona State who builds Android apps in Kotlin with Jetpack Compose, Room, and Hilt, and uses Anthropic Claude and Claude Code every day for design, code generation, prompt engineering, and reviewing LLM output before it ships. I love working across the stack with Java, JavaScript, Python, and AWS, and I've put AI to work in my own life too — an agent that automates my job search and a Claude-powered inbox that filters my mail and sends me a daily digest. Five+ years leading shifts at Starbucks taught me to stay calm under pressure and keep a team running. I'm looking for a software or tech role in the Seattle area (or remote) on a team that values reliability, learning, and shipping with AI.",
  highlights: [
    {
      icon: Smartphone,
      title: "Android engineering",
      blurb:
        "Kotlin + Jetpack Compose, Material 3, Room, Hilt, and MVVM. I build reactive, reliable apps — from schema design to reminders that survive a reboot.",
      tags: ["Kotlin", "Jetpack Compose", "Room", "Hilt"],
    },
    {
      icon: Sparkles,
      title: "Building with AI",
      blurb:
        "Anthropic Claude & Claude Code in my daily workflow — generating and reviewing code, engineering prompts, and automating real tasks like my job search and inbox.",
      tags: ["Claude", "Claude Code", "Prompt Engineering", "MCP"],
    },
  ],
  stats: [
    { label: "Projects shipped", value: "4", icon: Sprout },
    { label: "Years leading teams", value: "5+", icon: Sun },
    { label: "Languages I code in", value: "5", icon: Leaf },
    { label: "ASU SWE grad", value: "2025", icon: Mountain },
  ],
  projects: [
    {
      title: "ReKeep — Android Notes App",
      blurb:
        "A Google Keep-style notes & reminders app in Kotlin with Jetpack Compose and Material 3. I pair-programmed with Claude and Claude Code on architecture, schema, and debugging — reviewing every AI-generated line before merging. Room database (notes, labels, checklist items) with a many-to-many cross-reference, Hilt DI across an MVVM stack, and AlarmManager reminders that survive reboots (Doze-aware exact alarms on API 31+).",
      tags: ["Kotlin", "Jetpack Compose", "Room", "Hilt", "MVVM", "Coroutines"],
      featured: true,
      emoji: "🤖",
    },
    {
      title: "AI Job-Search Agent",
      blurb:
        "An AI agent that hunts and filters job postings for me — pulling company and role details and matching them against my résumé so the tedious parts of the job hunt run themselves. Built on Claude with a custom MCP connector.",
      tags: ["Claude", "MCP", "Prompt Engineering", "Automation"],
      featured: true,
      emoji: "🔎",
    },
    {
      title: "Smart Inbox + Daily Digest",
      blurb:
        "A Claude-powered inbox that auto-labels and filters incoming mail, then sends me a daily notification summarizing what actually matters — so nothing important gets buried. Built with Claude, a Gmail connector, and scheduled tasks.",
      tags: ["Claude", "MCP", "Scheduled Tasks", "Automation"],
      featured: true,
      emoji: "📬",
    },
    {
      title: "Psyche Mission Llama Diner",
      blurb:
        "🦙 Senior capstone sponsored by NASA's Psyche Mission education program — a single-room restaurant-sim game. I built the core gameplay loop and state management plus customer seating, order management, and delivery mechanics in GameMaker Language, grown by a 5-person Agile team on two-week sprints.",
      tags: ["GameMaker Language", "Game Design", "Agile", "Git"],
      featured: false,
      emoji: "🦙",
    },
    {
      title: "Distributed To-Do List",
      blurb:
        "A distributed client-server task manager in Java using gRPC and Protocol Buffers, with thread-safe server-side locking to support concurrent clients. Deployed on AWS EC2 with remote task creation and updates; builds and dependencies automated with Gradle.",
      tags: ["Java", "gRPC", "Protobuf", "AWS EC2", "Gradle"],
      featured: false,
      emoji: "🌐",
    },
    {
      title: "Scheduling Software",
      blurb:
        "Refactored a legacy Java codebase ('Memoranda') into a gym scheduling app — login, home, scheduling, and settings tabs with full add / edit / remove of schedule items. Built with a 5-person Agile Scrum team and automated build & testing via Gradle and GitHub CI.",
      tags: ["Java", "Agile Scrum", "Gradle", "GitHub CI"],
      featured: false,
      emoji: "📅",
    },
    {
      title: "Library Search Database",
      blurb:
        "A relational MySQL database for managing a library catalog, with advanced queries to search books by author, title, genre, and availability.",
      tags: ["MySQL", "SQL", "Database Design"],
      featured: false,
      emoji: "📚",
    },
  ],
  experience: [
    {
      role: "Shift Supervisor",
      org: "Starbucks",
      period: "Aug 2020 – Mar 2026",
      points: [
        "Supervised teams of 8+ during high-volume shifts, adjusting station workflows for efficiency and on-time task completion.",
        "Trained new baristas and shift-supervisor hires on store operations, safety procedures, and customer service standards.",
        "Managed daily cash operations — till balancing, safe management, and weekly tip distribution.",
        "Oversaw inventory with daily product orders, outage tracking, and biweekly audits to keep stock accurate.",
      ],
    },
  ],
  education: {
    school: "Arizona State University",
    degree: "B.S. in Software Engineering",
    period: "May 2025",
    detail:
      "Relevant coursework: Web-Based Applications, Mobile Systems, Software Systems, Database Management, Software Enterprise.",
  },
  skills: {
    "AI Workflow": ["Anthropic Claude", "Claude Code", "Prompt Engineering", "LLM Output Review", "MCP", "Code Generation"],
    Android: ["Android SDK", "Jetpack Compose", "Material 3", "Room", "Hilt", "Coroutines", "Kotlin Flow", "MVVM", "Navigation Compose"],
    Languages: ["Kotlin", "Java", "JavaScript", "Python", "C/C++", "PHP"],
    Frontend: ["HTML", "CSS", "React.js", "Bootstrap"],
    Backend: ["Node.js", "gRPC", "Protobuf", "REST APIs", "MySQL", "MongoDB"],
    Toolshed: ["AWS (EC2)", "Git", "GitHub", "Gradle", "Android Studio", "VirtualBox"],
  },
};

/* ---------- gentle animations injected once ---------- */
function Keyframes() {
  return (
    <style>{`
      @keyframes floaty { 0%,100%{ transform: translateY(0) } 50%{ transform: translateY(-12px) } }
      @keyframes floaty-slow { 0%,100%{ transform: translateY(0) rotate(0deg) } 50%{ transform: translateY(-18px) rotate(6deg) } }
      @keyframes sway { 0%,100%{ transform: rotate(-6deg) } 50%{ transform: rotate(6deg) } }
      @keyframes blob { 0%,100%{ border-radius: 42% 58% 63% 37% / 41% 44% 56% 59% } 50%{ border-radius: 58% 42% 38% 62% / 63% 51% 49% 37% } }
      .a-floaty { animation: floaty 6s ease-in-out infinite }
      .a-floaty-slow { animation: floaty-slow 9s ease-in-out infinite }
      .a-sway { animation: sway 4s ease-in-out infinite; transform-origin: bottom center }
      .a-blob { animation: blob 12s ease-in-out infinite }
      @media (prefers-reduced-motion: reduce) {
        .a-floaty, .a-floaty-slow, .a-sway, .a-blob { animation: none }
      }
    `}</style>
  );
}

/* ---------- reveal-on-scroll ---------- */
function useReveal() {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, shown];
}

function Reveal({ children, className = "" }) {
  const [ref, shown] = useReveal();
  return (
    <div
      ref={ref}
      className={
        "transition-all duration-700 ease-out " +
        (shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8") +
        " " +
        className
      }
    >
      {children}
    </div>
  );
}

function SectionTitle({ icon: Icon, eyebrow, title, color }) {
  return (
    <div className="mb-10">
      <div className={"flex items-center gap-2 text-sm font-semibold uppercase tracking-widest " + color}>
        <Icon size={18} className="a-sway" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="mt-2 text-3xl font-extrabold text-stone-800 sm:text-4xl font-display">{title}</h2>
    </div>
  );
}

/* ---------- nav ---------- */
function Nav({ active }) {
  const [open, setOpen] = useState(false);
  const links = [
    ["focus", "AI · Android"],
    ["about", "About"],
    ["projects", "Projects"],
    ["experience", "Journey"],
    ["skills", "Skills"],
    ["contact", "Say hi"],
  ];
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-emerald-100 bg-amber-50/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3">
        <a href="#top" className="flex items-center gap-2 text-lg font-extrabold text-stone-800 font-display">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-lime-400 text-white shadow-sm">
            <Leaf size={16} />
          </span>
          {DATA.name.split(" ")[0]}
        </a>
        <nav className="hidden items-center gap-7 md:flex">
          {links.map(([id, label]) => (
            <a
              key={id}
              href={"#" + id}
              className={
                "text-sm font-medium transition-colors hover:text-emerald-600 " +
                (active === id ? "text-emerald-600" : "text-stone-500")
              }
            >
              {label}
            </a>
          ))}
          <a
            href={DATA.resumeUrl}
            className="rounded-full bg-gradient-to-r from-emerald-500 to-lime-500 px-4 py-1.5 text-sm font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5"
          >
            Resume
          </a>
        </nav>
        <button className="text-stone-600 md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t border-emerald-100 px-6 py-3 md:hidden">
          {links.map(([id, label]) => (
            <a
              key={id}
              href={"#" + id}
              onClick={() => setOpen(false)}
              className="rounded-xl px-2 py-2 text-sm font-medium text-stone-600 hover:bg-emerald-50"
            >
              {label}
            </a>
          ))}
          <a href={DATA.resumeUrl} className="rounded-xl px-2 py-2 text-sm font-semibold text-emerald-600 hover:bg-emerald-50">
            Resume
          </a>
        </nav>
      )}
    </header>
  );
}

/* ---------- hero ---------- */
function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-6 pt-36 pb-24">
      {/* organic blob backdrops */}
      <div className="a-blob pointer-events-none absolute -top-24 -left-16 h-80 w-80 bg-lime-200 opacity-60 blur-2xl" />
      <div className="a-blob pointer-events-none absolute top-10 right-0 h-72 w-72 bg-sky-200 opacity-60 blur-2xl" style={{ animationDelay: "2s" }} />
      <div className="a-blob pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 bg-rose-200 opacity-50 blur-2xl" style={{ animationDelay: "4s" }} />

      {/* floating friends */}
      <Sun className="a-floaty-slow pointer-events-none absolute top-28 right-10 text-amber-400 opacity-80" size={44} />
      <Bird className="a-floaty pointer-events-none absolute top-44 left-8 text-sky-500 opacity-70" size={30} />
      <Flower2 className="a-floaty pointer-events-none absolute bottom-16 right-1/4 text-rose-400 opacity-70" size={28} style={{ animationDelay: "1.5s" }} />

      <div className="relative mx-auto max-w-5xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/70 px-3 py-1 text-xs font-semibold text-emerald-700 shadow-sm">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
          {DATA.availability}
        </div>
        <h1 className="mt-6 text-5xl font-extrabold tracking-tight text-stone-800 sm:text-7xl font-display">
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-emerald-500 via-lime-500 to-amber-500 bg-clip-text text-transparent">
            {DATA.name.split(" ")[0]}
          </span>{" "}
          <span className="a-sway inline-block">🌿</span>
        </h1>
        <p className="mt-3 text-xl font-semibold text-stone-600 sm:text-2xl">{DATA.role}</p>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-500">{DATA.tagline}</p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-lime-500 px-6 py-3 text-sm font-semibold text-white shadow-md transition-transform hover:-translate-y-0.5"
          >
            See what I've grown
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href={"mailto:" + DATA.email}
            className="inline-flex items-center gap-2 rounded-full border-2 border-emerald-200 bg-white px-6 py-3 text-sm font-semibold text-stone-700 transition-colors hover:border-emerald-400 hover:text-emerald-700"
          >
            <Mail size={16} /> Say hello
          </a>
          <div className="flex items-center gap-1 pl-1">
            <a href={DATA.socials.github} aria-label="GitHub" className="rounded-full p-2 text-stone-500 transition-colors hover:bg-emerald-100 hover:text-stone-800">
              <Github size={20} />
            </a>
            <a href={DATA.socials.linkedin} aria-label="LinkedIn" className="rounded-full p-2 text-stone-500 transition-colors hover:bg-emerald-100 hover:text-stone-800">
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- highlights: AI & Android ---------- */
function Highlights() {
  return (
    <section id="focus" className="px-6 pt-8 pb-4">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border-2 border-violet-100 bg-gradient-to-br from-violet-50 via-white to-lime-50 p-8 shadow-sm sm:p-10">
            <Sparkles className="a-floaty pointer-events-none absolute -right-2 -top-2 text-violet-200" size={90} />
            <div className="relative">
              <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-violet-600">
                <Sparkles size={18} className="a-sway" />
                <span>what i'm growing right now</span>
              </div>
              <h2 className="mt-2 text-3xl font-extrabold text-stone-800 sm:text-4xl font-display">
                Building with AI &amp; Android
              </h2>
              <div className="mt-7 grid gap-5 md:grid-cols-2">
                {DATA.highlights.map((h) => {
                  const Icon = h.icon;
                  return (
                    <div
                      key={h.title}
                      className="rounded-3xl border-2 border-white bg-white/70 p-6 shadow-sm backdrop-blur transition-transform hover:-translate-y-1"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-400 to-sky-400 text-white shadow-sm">
                          <Icon size={20} />
                        </span>
                        <h3 className="text-lg font-bold text-stone-800 font-display">{h.title}</h3>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-stone-600">{h.blurb}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {h.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-stone-200 bg-white px-2.5 py-1 text-xs font-medium text-stone-600"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- about ---------- */
function About() {
  return (
    <section id="about" className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <SectionTitle icon={Sprout} eyebrow="a little about me" title="Roots & curiosities" color="text-emerald-600" />
        </Reveal>
        <div className="grid gap-10 md:grid-cols-3">
          <Reveal className="md:col-span-2">
            <div className="rounded-3xl border-2 border-emerald-100 bg-white p-7 shadow-sm">
              <p className="text-lg leading-relaxed text-stone-600">{DATA.about}</p>
              <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-sm font-medium text-emerald-700">
                <MapPin size={16} /> {DATA.location}
              </div>
            </div>
          </Reveal>
          <Reveal>
            <div className="grid grid-cols-2 gap-4">
              {DATA.stats.map((s) => {
                const Icon = s.icon;
                return (
                  <div
                    key={s.label}
                    className="rounded-3xl border-2 border-amber-100 bg-gradient-to-br from-white to-amber-50 p-4 text-center shadow-sm transition-transform hover:-translate-y-1"
                  >
                    <Icon size={22} className="mx-auto text-amber-500" />
                    <div className="mt-2 text-2xl font-extrabold text-stone-800">{s.value}</div>
                    <div className="mt-1 text-xs font-medium text-stone-500">{s.label}</div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- projects ---------- */
const CARD_ACCENTS = [
  "border-emerald-100 hover:border-emerald-300",
  "border-sky-100 hover:border-sky-300",
  "border-rose-100 hover:border-rose-300",
  "border-amber-100 hover:border-amber-300",
  "border-violet-100 hover:border-violet-300",
  "border-lime-100 hover:border-lime-300",
];

function ProjectCard({ p, i }) {
  return (
    <div
      className={
        "group flex h-full flex-col rounded-3xl border-2 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md " +
        CARD_ACCENTS[i % CARD_ACCENTS.length]
      }
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-stone-50 text-2xl transition-transform group-hover:scale-110 group-hover:-rotate-6">
            {p.emoji}
          </span>
          <div>
            <h3 className="text-lg font-bold text-stone-800 font-display">{p.title}</h3>
            {p.featured && (
              <span className="text-xs font-semibold uppercase tracking-wide text-emerald-500">★ Favorite</span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-1">
          {p.code && (
            <a href={p.code} aria-label="Source code" className="rounded-full p-1.5 text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-700">
              <Github size={18} />
            </a>
          )}
          {p.live && (
            <a href={p.live} aria-label="Live demo" className="rounded-full p-1.5 text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-700">
              <ExternalLink size={18} />
            </a>
          )}
        </div>
      </div>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-stone-500">{p.blurb}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {p.tags.map((t) => (
          <span key={t} className="rounded-full bg-stone-50 px-2.5 py-1 text-xs font-medium text-stone-600">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden px-6 py-20">
      <TreePine className="a-floaty-slow pointer-events-none absolute -right-4 top-10 text-emerald-200" size={120} />
      <div className="relative mx-auto max-w-5xl">
        <Reveal>
          <SectionTitle icon={Leaf} eyebrow="things i've built" title="My little garden of projects" color="text-emerald-600" />
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {DATA.projects.map((p, i) => (
            <Reveal key={p.title} className={p.featured ? "lg:col-span-1" : ""}>
              <ProjectCard p={p} i={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- experience ---------- */
function Experience() {
  return (
    <section id="experience" className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <SectionTitle icon={Mountain} eyebrow="how i got here" title="The trail so far" color="text-sky-600" />
        </Reveal>
        <div className="relative border-l-2 border-dashed border-emerald-200 pl-8">
          {DATA.experience.map((e) => (
            <Reveal key={e.role + e.org}>
              <div className="relative mb-10">
                <span className="absolute -left-9 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-lime-400 ring-4 ring-amber-50">
                  <Briefcase size={9} className="text-white" />
                </span>
                <div className="rounded-3xl border-2 border-stone-100 bg-white p-5 shadow-sm">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-bold text-stone-800 font-display">
                      {e.role} <span className="text-emerald-600">· {e.org}</span>
                    </h3>
                    <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700">{e.period}</span>
                  </div>
                  <ul className="mt-3 space-y-2">
                    {e.points.map((pt, i) => (
                      <li key={i} className="flex gap-2 text-sm leading-relaxed text-stone-500">
                        <Leaf size={15} className="mt-0.5 flex-shrink-0 text-emerald-400" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
          <Reveal>
            <div className="relative">
              <span className="absolute -left-9 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-violet-400 ring-4 ring-amber-50">
                <GraduationCap size={9} className="text-white" />
              </span>
              <div className="rounded-3xl border-2 border-sky-100 bg-gradient-to-br from-white to-sky-50 p-5 shadow-sm">
                <div className="flex items-center gap-2">
                  <GraduationCap size={18} className="text-sky-500" />
                  <h3 className="text-lg font-bold text-stone-800 font-display">{DATA.education.degree}</h3>
                </div>
                <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-semibold text-sky-600">{DATA.education.school}</span>
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-stone-500">{DATA.education.period}</span>
                </div>
                <p className="mt-2 text-sm text-stone-500">{DATA.education.detail}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- skills ---------- */
const SKILL_THEMES = {
  "AI Workflow": "from-violet-50 to-white border-violet-100 text-violet-700",
  Android: "from-lime-50 to-white border-lime-100 text-lime-700",
  Languages: "from-emerald-50 to-white border-emerald-100 text-emerald-700",
  Frontend: "from-sky-50 to-white border-sky-100 text-sky-700",
  Backend: "from-amber-50 to-white border-amber-100 text-amber-700",
  Toolshed: "from-rose-50 to-white border-rose-100 text-rose-700",
};

function Skills() {
  return (
    <section id="skills" className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <SectionTitle icon={Sun} eyebrow="what's in my toolshed" title="Things I love working with" color="text-amber-600" />
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2">
          {Object.entries(DATA.skills).map(([cat, items]) => {
            const theme = SKILL_THEMES[cat] || "from-stone-50 to-white border-stone-100 text-stone-700";
            return (
              <Reveal key={cat}>
                <div className={"rounded-3xl border-2 bg-gradient-to-br p-6 shadow-sm " + theme}>
                  <h3 className="mb-4 text-sm font-bold uppercase tracking-widest">{cat}</h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-stone-200 bg-white px-3 py-1.5 text-sm font-medium text-stone-600 transition-transform hover:-translate-y-0.5"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- contact ---------- */
function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden px-6 py-24">
      <div className="a-blob pointer-events-none absolute -bottom-20 -left-10 h-72 w-72 bg-lime-200 opacity-50 blur-2xl" />
      <div className="a-blob pointer-events-none absolute -top-10 right-0 h-64 w-64 bg-rose-200 opacity-50 blur-2xl" style={{ animationDelay: "3s" }} />
      <div className="relative mx-auto max-w-3xl text-center">
        <Reveal>
          <Flower2 className="a-sway mx-auto text-rose-400" size={40} />
          <h2 className="mt-4 text-4xl font-extrabold text-stone-800 sm:text-5xl font-display">Let's grow something together 🌻</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-stone-500">
            I'm on the hunt for a software or tech role in the Seattle area (or remote). If you're hiring,
            collaborating, or just want to swap garden tips — my inbox is wide open.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={"mailto:" + DATA.email}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-lime-500 px-6 py-3 text-sm font-semibold text-white shadow-md transition-transform hover:-translate-y-0.5"
            >
              <Mail size={16} /> {DATA.email}
            </a>
            <a
              href={DATA.resumeUrl}
              className="inline-flex items-center gap-2 rounded-full border-2 border-emerald-200 bg-white px-6 py-3 text-sm font-semibold text-stone-700 transition-colors hover:border-emerald-400 hover:text-emerald-700"
            >
              <FileText size={16} /> Grab my résumé
            </a>
          </div>
          <div className="mt-8 flex items-center justify-center gap-3">
            <a href={DATA.socials.github} aria-label="GitHub" className="rounded-full p-2 text-stone-500 transition-colors hover:bg-emerald-100 hover:text-stone-800">
              <Github size={22} />
            </a>
            <a href={DATA.socials.linkedin} aria-label="LinkedIn" className="rounded-full p-2 text-stone-500 transition-colors hover:bg-emerald-100 hover:text-stone-800">
              <Linkedin size={22} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- root ---------- */
export default function Portfolio() {
  const [active, setActive] = useState("about");

  useEffect(() => {
    const ids = ["focus", "about", "projects", "experience", "skills", "contact"];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <div className="min-h-screen scroll-smooth bg-amber-50 font-sans text-stone-600 antialiased selection:bg-emerald-200">
      <Keyframes />
      <Nav active={active} />
      <main>
        <Hero />
        <Highlights />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <footer className="border-t border-emerald-100 bg-amber-50 px-6 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 text-sm text-stone-500 sm:flex-row">
          <span className="flex items-center gap-2 font-bold text-stone-700 font-display">
            <Leaf size={16} className="text-emerald-500" /> {DATA.name.split(" ")[0]}
          </span>
          <span className="flex items-center gap-1.5">
            Made with <Heart size={14} className="text-rose-400" /> and too much coffee · © {new Date().getFullYear()} {DATA.name}
          </span>
        </div>
      </footer>
    </div>
  );
}
