import { type ReactNode, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronRight,
  Clock3,
  Compass,
  Cross,
  HeartHandshake,
  Home,
  MapPin,
  Menu,
  MessageCircleHeart,
  Sparkles,
  Users,
  X,
} from "lucide-react";

type Page = "home" | "gatherings" | "resources" | "events";

const NAV_ITEMS = [
  { id: "home", label: "Home", icon: Home },
  { id: "gatherings", label: "Gatherings", icon: MapPin },
  { id: "resources", label: "Resources", icon: BookOpen },
  { id: "events", label: "Events", icon: Calendar },
] as const;

const PULSE_STATS = [
  { value: "3", label: "Weekly touchpoints" },
  { value: "120+", label: "Community seats" },
  { value: "24/7", label: "Prayer support culture" },
];

const FEATURE_PANELS = [
  {
    icon: HeartHandshake,
    title: "Warm Community",
    description:
      "A welcoming environment where families, visitors, and longtime members can feel seen and supported.",
  },
  {
    icon: Compass,
    title: "Clear Direction",
    description:
      "Teaching, mentoring, and practical spiritual guidance designed to meet people where they are.",
  },
  {
    icon: Sparkles,
    title: "Living Faith",
    description:
      "More than services alone, the rhythm of the hall is built around service, reflection, and everyday encouragement.",
  },
];

const RESOURCE_GROUPS = [
  {
    name: "Study Tracks",
    items: [
      { title: "Foundation of Faith", meta: "12 min read", tag: "Start here" },
      { title: "Hope in Hard Seasons", meta: "Audio reflection", tag: "Care" },
      { title: "Family Worship Guide", meta: "Printable plan", tag: "Home" },
    ],
  },
  {
    name: "Recent Topics",
    items: [
      { title: "Walking in Peace", meta: "8 min read", tag: "Lifestyle" },
      { title: "Wisdom for Modern Times", meta: "15 min read", tag: "Guidance" },
      { title: "The Work of Forgiveness", meta: "10 min read", tag: "Relationships" },
    ],
  },
];

const UPCOMING_EVENTS = [
  {
    day: "12",
    month: "MAY",
    title: "Regional Convention Gathering",
    type: "Conference",
    detail: "Main sanctuary hall at 9:00 AM",
  },
  {
    day: "18",
    month: "MAY",
    title: "Community Care Saturday",
    type: "Outreach",
    detail: "Service teams depart from the courtyard at 8:30 AM",
  },
  {
    day: "24",
    month: "MAY",
    title: "Youth Encouragement Evening",
    type: "Youth",
    detail: "Fellowship lounge at 6:00 PM",
  },
  {
    day: "30",
    month: "MAY",
    title: "Memorial Reflection Night",
    type: "Worship",
    detail: "Main auditorium at 7:30 PM",
  },
];

const GATHERINGS = [
  {
    title: "Sunday Public Talk",
    time: "10:00 AM",
    description: "Bible-based teaching and an open invitation for visitors.",
  },
  {
    title: "Midweek Spiritual Enrichment",
    time: "7:15 PM",
    description: "A thoughtful evening of learning, discussion, and encouragement.",
  },
  {
    title: "Prayer and Support Circle",
    time: "First Friday, 6:30 PM",
    description: "An intimate gathering centered on testimony, care, and prayer.",
  },
];

const QUICK_LINKS = [
  "Plan your first visit",
  "View this month's schedule",
  "Find study resources",
  "Connect with a care team",
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-2xl space-y-3">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="font-display text-4xl leading-none text-ink sm:text-5xl">
        {title}
      </h2>
      <p className="text-base leading-7 text-ink/72 sm:text-lg">{description}</p>
    </div>
  );
}

function ShellCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`panel ${className}`.trim()}>{children}</div>;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [currentPage]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-canvas text-ink selection:bg-sun/30">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,rgba(214,177,111,0.16),transparent_34%),radial-gradient(circle_at_80%_20%,rgba(37,78,68,0.14),transparent_24%),linear-gradient(180deg,rgba(255,251,243,0.9),rgba(245,238,226,1))]" />
      <div className="pointer-events-none fixed inset-0 opacity-50 [background-image:linear-gradient(rgba(76,68,56,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(76,68,56,0.05)_1px,transparent_1px)] [background-size:96px_96px]" />

      <header className="sticky top-0 z-50 border-b border-white/40 bg-canvas/72 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <button
            onClick={() => setCurrentPage("home")}
            className="flex items-center gap-3 text-left"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink text-canvas shadow-lg shadow-ink/10">
              <Cross className="h-5 w-5" />
            </span>
            <span>
              <span className="block font-display text-2xl leading-none">Kingdom Hall</span>
              <span className="mt-1 block text-xs uppercase tracking-[0.28em] text-ink/55">
                Faith, fellowship, purpose
              </span>
            </span>
          </button>

          <nav className="hidden items-center gap-2 rounded-full border border-white/60 bg-white/70 p-2 shadow-lg shadow-ink/5 lg:flex">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const active = currentPage === id;
              return (
                <button
                  key={id}
                  onClick={() => setCurrentPage(id)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm transition-all ${
                    active
                      ? "bg-ink text-canvas shadow-md"
                      : "text-ink/68 hover:bg-clay/70 hover:text-ink"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </button>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <button className="rounded-full border border-ink/12 px-4 py-2 text-sm text-ink/72 transition hover:border-ink/24 hover:bg-white/60">
              Plan a Visit
            </button>
            <button className="rounded-full bg-olive px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-olive/20 transition hover:bg-olive-strong">
              Contact the Hall
            </button>
          </div>

          <button
            onClick={() => setMenuOpen(true)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 bg-white/70 text-ink shadow-lg shadow-ink/5 lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-ink/40 backdrop-blur-sm lg:hidden"
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="ml-auto flex h-full w-[88%] max-w-sm flex-col bg-canvas px-6 py-6 shadow-2xl"
            >
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="font-display text-3xl">Navigate</p>
                  <p className="mt-1 text-sm text-ink/60">Explore every part of the hall</p>
                </div>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-white"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-3">
                {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => setCurrentPage(id)}
                    className={`flex w-full items-center justify-between rounded-3xl px-5 py-4 text-left transition ${
                      currentPage === id
                        ? "bg-ink text-canvas"
                        : "bg-white/75 text-ink shadow-sm hover:bg-clay"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-5 w-5" />
                      <span className="font-medium">{label}</span>
                    </span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                ))}
              </div>

              <ShellCard className="mt-auto bg-ink text-canvas">
                <p className="eyebrow text-canvas/60">Quick welcome</p>
                <h3 className="mt-3 font-display text-3xl leading-none">
                  We saved space for your first visit.
                </h3>
                <p className="mt-4 text-sm leading-6 text-canvas/75">
                  Browse service times, discover helpful resources, and get a feel
                  for the community before you arrive.
                </p>
              </ShellCard>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {currentPage === "home" && <HomeScreen setCurrentPage={setCurrentPage} />}
            {currentPage === "gatherings" && <GatheringsScreen />}
            {currentPage === "resources" && <ResourcesScreen />}
            {currentPage === "events" && <EventsScreen />}
          </motion.div>
        </AnimatePresence>
      </main>

      <nav className="fixed bottom-4 left-1/2 z-50 w-[calc(100%-1.25rem)] max-w-lg -translate-x-1/2 rounded-full border border-white/60 bg-canvas/92 p-2 shadow-2xl shadow-ink/10 backdrop-blur-xl lg:hidden">
        <ul className="grid grid-cols-4 gap-1">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = currentPage === id;
            return (
              <li key={id}>
                <button
                  onClick={() => setCurrentPage(id)}
                  className={`relative flex w-full flex-col items-center gap-1 rounded-full px-2 py-2.5 text-[11px] font-medium transition ${
                    active ? "bg-ink text-canvas" : "text-ink/58"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

function HomeScreen({
  setCurrentPage,
}: {
  setCurrentPage: (page: Page) => void;
}) {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 pb-28 pt-6 sm:px-6 lg:gap-10 lg:px-8 lg:pb-16 lg:pt-10">
      <section className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
        <ShellCard className="hero-panel overflow-hidden p-0">
          <div className="grid h-full gap-8 p-6 sm:p-8 lg:grid-cols-[1.1fr_0.9fr] lg:p-10">
            <div className="flex flex-col justify-between gap-8">
              <div className="space-y-5">
                <p className="eyebrow">A living spiritual home</p>
                <h1 className="max-w-xl font-display text-5xl leading-[0.94] text-ink sm:text-6xl xl:text-7xl">
                  A welcoming place to gather, grow, and serve together.
                </h1>
                <p className="max-w-2xl text-base leading-7 text-ink/72 sm:text-lg">
                  Kingdom Hall is designed as an open invitation into worship,
                  encouragement, and meaningful community life. This experience now
                  gives visitors a clearer path to explore the hall before they ever
                  step through the doors.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={() => setCurrentPage("gatherings")}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-canvas shadow-lg shadow-ink/15 transition hover:bg-ink-soft"
                >
                  Explore Gatherings
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setCurrentPage("events")}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/12 bg-white/70 px-6 py-3.5 text-sm font-medium text-ink transition hover:border-ink/22 hover:bg-white"
                >
                  View Upcoming Events
                </button>
              </div>
            </div>

            <div className="relative min-h-[320px] overflow-hidden rounded-[2rem] bg-[url('https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center shadow-2xl shadow-ink/10">
              <div className="absolute inset-0 bg-gradient-to-t from-ink/72 via-ink/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-canvas">
                <p className="text-xs uppercase tracking-[0.28em] text-canvas/70">
                  This week at the hall
                </p>
                <p className="mt-3 font-display text-3xl leading-none">
                  Sunday teaching, midweek enrichment, and daily encouragement.
                </p>
                <div className="mt-5 flex flex-wrap gap-2 text-xs text-canvas/82">
                  <span className="rounded-full bg-white/12 px-3 py-1.5 backdrop-blur">
                    Open to all visitors
                  </span>
                  <span className="rounded-full bg-white/12 px-3 py-1.5 backdrop-blur">
                    Family friendly
                  </span>
                </div>
              </div>
            </div>
          </div>
        </ShellCard>

        <div className="grid gap-6">
          <ShellCard>
            <p className="eyebrow">Community pulse</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {PULSE_STATS.map((stat) => (
                <div key={stat.label} className="rounded-[1.6rem] bg-white/72 p-5 shadow-sm ring-1 ring-white/70">
                  <p className="font-display text-4xl leading-none text-olive">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-ink/66">{stat.label}</p>
                </div>
              ))}
            </div>
          </ShellCard>

          <ShellCard className="bg-ink text-canvas">
            <p className="eyebrow text-canvas/55">First visit help</p>
            <h2 className="mt-4 font-display text-4xl leading-none">
              Everything feels easier when you know what to expect.
            </h2>
            <div className="mt-5 space-y-3">
              {QUICK_LINKS.map((link) => (
                <div
                  key={link}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-sm text-canvas/82"
                >
                  <span>{link}</span>
                  <ChevronRight className="h-4 w-4" />
                </div>
              ))}
            </div>
          </ShellCard>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <ShellCard className="bg-olive text-white">
          <p className="eyebrow text-white/65">Weekly rhythm</p>
          <div className="mt-5 space-y-4">
            {GATHERINGS.map((item) => (
              <div
                key={item.title}
                className="rounded-[1.75rem] border border-white/10 bg-white/8 p-5"
              >
                <div className="flex items-center justify-between gap-4">
                  <p className="font-display text-2xl leading-none">{item.title}</p>
                  <span className="rounded-full bg-white/12 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white/80">
                    {item.time}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-white/78">{item.description}</p>
              </div>
            ))}
          </div>
        </ShellCard>

        <ShellCard>
          <SectionHeading
            eyebrow="What makes this hall feel alive"
            title="Built for reflection, designed for connection."
            description="The site now balances atmosphere with function: welcoming visuals, a clearer story, and practical paths for both newcomers and returning members."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {FEATURE_PANELS.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-[1.9rem] bg-white/72 p-6 shadow-sm ring-1 ring-white/70 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/5"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-clay text-olive">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-3xl leading-none text-ink">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-ink/68">{description}</p>
              </div>
            ))}
          </div>
        </ShellCard>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <ShellCard>
          <SectionHeading
            eyebrow="Upcoming moments"
            title="A calendar that keeps the community moving."
            description="Special gatherings, service opportunities, and worship milestones are surfaced more clearly so the website feels current instead of static."
          />
          <div className="mt-8 grid gap-4">
            {UPCOMING_EVENTS.slice(0, 3).map((event) => (
              <div
                key={event.title}
                className="flex flex-col gap-4 rounded-[1.8rem] bg-white/72 p-5 shadow-sm ring-1 ring-white/70 sm:flex-row sm:items-center"
              >
                <div className="flex h-20 w-20 flex-col items-center justify-center rounded-[1.4rem] bg-ink text-canvas">
                  <span className="font-display text-3xl leading-none">{event.day}</span>
                  <span className="mt-1 text-xs uppercase tracking-[0.24em] text-canvas/65">
                    {event.month}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="text-xs uppercase tracking-[0.22em] text-olive">
                    {event.type}
                  </p>
                  <h3 className="mt-2 font-display text-3xl leading-none text-ink">
                    {event.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-ink/66">{event.detail}</p>
                </div>
                <button className="inline-flex items-center gap-2 text-sm font-medium text-ink">
                  Learn more
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </ShellCard>

        <ShellCard className="overflow-hidden p-0">
          <div className="relative h-full min-h-[420px] bg-[url('https://images.unsplash.com/photo-1519817914152-22f90e66c76d?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center">
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/48 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-canvas sm:p-8">
              <p className="eyebrow text-canvas/60">Prayer, study, presence</p>
              <h2 className="mt-4 max-w-md font-display text-5xl leading-none">
                A calmer digital experience with stronger identity.
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-6 text-canvas/80 sm:text-base">
                The redesign leans into warmth, hospitality, and clarity rather than
                a thin mockup. That gives the hall a more credible online presence on
                both handheld and full-width screens.
              </p>
            </div>
          </div>
        </ShellCard>
      </section>
    </div>
  );
}

function GatheringsScreen() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 pb-28 pt-6 sm:px-6 lg:grid lg:grid-cols-[0.95fr_1.05fr] lg:px-8 lg:pb-16 lg:pt-10">
      <ShellCard className="bg-ink text-canvas">
        <SectionHeading
          eyebrow="Gather together"
          title="A steadier weekly rhythm for worship and fellowship."
          description="Visitors can quickly understand when to come, what each gathering offers, and how the hall supports different kinds of spiritual connection."
        />
        <div className="mt-8 grid gap-4">
          {GATHERINGS.map((item) => (
            <div
              key={item.title}
              className="rounded-[1.8rem] border border-white/10 bg-white/6 p-5"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="font-display text-3xl leading-none">{item.title}</h3>
                <span className="inline-flex w-fit rounded-full bg-white/12 px-3 py-1 text-xs uppercase tracking-[0.24em] text-canvas/78">
                  {item.time}
                </span>
              </div>
              <p className="mt-3 text-sm leading-6 text-canvas/74">{item.description}</p>
            </div>
          ))}
        </div>
      </ShellCard>

      <div className="grid gap-6">
        <ShellCard className="overflow-hidden p-0">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
            <div className="min-h-[260px] bg-[url('https://images.unsplash.com/photo-1438032005730-c779502df39b?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center" />
            <div className="p-6 sm:p-8">
              <p className="eyebrow">Primary location</p>
              <h2 className="mt-4 font-display text-4xl leading-none text-ink">
                Central Kingdom Hall
              </h2>
              <p className="mt-4 text-base leading-7 text-ink/68">
                442 Grace Avenue, Heritage District. The hall is accessible, family
                oriented, and designed to feel calm from the moment people arrive.
              </p>
              <div className="mt-6 grid gap-3 text-sm text-ink/68">
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-olive" />
                  Easy visitor parking and nearby transit access
                </div>
                <div className="flex items-center gap-3">
                  <Clock3 className="h-4 w-4 text-olive" />
                  Doors open 30 minutes before major gatherings
                </div>
                <div className="flex items-center gap-3">
                  <Users className="h-4 w-4 text-olive" />
                  Greeters and support volunteers available on arrival
                </div>
              </div>
            </div>
          </div>
        </ShellCard>

        <div className="grid gap-6 md:grid-cols-2">
          <ShellCard>
            <p className="eyebrow">Visitor notes</p>
            <h3 className="mt-4 font-display text-4xl leading-none text-ink">
              What to expect
            </h3>
            <div className="mt-5 space-y-3">
              {[
                "A peaceful atmosphere with guided seating support",
                "Bible-centered talks and practical life application",
                "Time before and after services for connection",
              ].map((item) => (
                <div key={item} className="rounded-2xl bg-clay px-4 py-3 text-sm text-ink/72">
                  {item}
                </div>
              ))}
            </div>
          </ShellCard>

          <ShellCard className="bg-sun/22">
            <p className="eyebrow">Helpful actions</p>
            <h3 className="mt-4 font-display text-4xl leading-none text-ink">
              Plan your arrival smoothly.
            </h3>
            <div className="mt-5 space-y-3">
              {[
                "Save gathering times to your calendar",
                "Reach out with accessibility questions",
                "Ask for family seating or welcome support",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-between rounded-2xl bg-white/78 px-4 py-3 text-sm text-ink shadow-sm"
                >
                  <span>{item}</span>
                  <ChevronRight className="h-4 w-4 text-olive" />
                </div>
              ))}
            </div>
          </ShellCard>
        </div>
      </div>
    </div>
  );
}

function ResourcesScreen() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 pb-28 pt-6 sm:px-6 lg:px-8 lg:pb-16 lg:pt-10">
      <ShellCard>
        <SectionHeading
          eyebrow="Resources"
          title="Spiritual materials organized for real use."
          description="Instead of a flat list, resources are grouped by intent so visitors can find a starting point, return for encouragement, or study by topic."
        />
      </ShellCard>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="grid gap-6">
          {RESOURCE_GROUPS.map((group) => (
            <ShellCard key={group.name}>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="eyebrow">{group.name}</p>
                  <h3 className="mt-3 font-display text-4xl leading-none text-ink">
                    Curated for clarity
                  </h3>
                </div>
                <button className="hidden text-sm font-medium text-olive md:inline-flex">
                  See all
                </button>
              </div>

              <div className="mt-6 grid gap-4">
                {group.items.map((item) => (
                  <motion.div
                    key={item.title}
                    whileHover={{ y: -4 }}
                    className="rounded-[1.8rem] bg-white/72 p-5 shadow-sm ring-1 ring-white/70"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-clay px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-olive">
                        {item.tag}
                      </span>
                      <span className="text-xs text-ink/48">{item.meta}</span>
                    </div>
                    <h4 className="mt-4 font-display text-3xl leading-none text-ink">
                      {item.title}
                    </h4>
                    <div className="mt-4 inline-flex items-center gap-2 text-sm text-ink/64">
                      Open resource
                      <ChevronRight className="h-4 w-4" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </ShellCard>
          ))}
        </div>

        <div className="grid gap-6">
          <ShellCard className="bg-olive text-white">
            <p className="eyebrow text-white/64">Conversation support</p>
            <h3 className="mt-4 font-display text-4xl leading-none">
              Need guidance on where to begin?
            </h3>
            <p className="mt-4 text-sm leading-6 text-white/78">
              The new layout makes room for pastoral and peer support, not just content.
              That keeps the site feeling human instead of purely informational.
            </p>
            <button className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-olive">
              Start a conversation
              <MessageCircleHeart className="h-4 w-4" />
            </button>
          </ShellCard>

          <ShellCard className="overflow-hidden p-0">
            <div className="min-h-[360px] bg-[url('https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center" />
            <div className="p-6">
              <p className="eyebrow">Study atmosphere</p>
              <h3 className="mt-4 font-display text-4xl leading-none text-ink">
                Gentle visuals, clearer pathways.
              </h3>
              <p className="mt-4 text-sm leading-6 text-ink/68">
                Resource discovery is now easier to scan on mobile while still feeling
                spacious and deliberate on larger screens.
              </p>
            </div>
          </ShellCard>
        </div>
      </div>
    </div>
  );
}

function EventsScreen() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 pb-28 pt-6 sm:px-6 lg:grid lg:grid-cols-[0.85fr_1.15fr] lg:px-8 lg:pb-16 lg:pt-10">
      <ShellCard className="bg-sun/24">
        <SectionHeading
          eyebrow="Events and milestones"
          title="A calendar with more energy and context."
          description="This section now presents a stronger sense of movement, helping the hall feel active and current throughout the month."
        />
        <div className="mt-8 rounded-[2rem] bg-white/82 p-5 shadow-sm">
          <p className="text-xs uppercase tracking-[0.22em] text-olive">Featured month</p>
          <h3 className="mt-3 font-display text-4xl leading-none text-ink">May Focus</h3>
          <p className="mt-4 text-sm leading-6 text-ink/68">
            Fellowship, outreach, and teaching moments are distributed clearly so
            visitors can understand both the worship life and service culture of the hall.
          </p>
        </div>
      </ShellCard>

      <ShellCard>
        <div className="space-y-4">
          {UPCOMING_EVENTS.map((event) => (
            <div
              key={event.title}
              className="grid gap-4 rounded-[2rem] bg-white/72 p-5 shadow-sm ring-1 ring-white/70 md:grid-cols-[88px_1fr_auto] md:items-center"
            >
              <div className="flex h-[88px] w-[88px] flex-col items-center justify-center rounded-[1.5rem] bg-ink text-canvas">
                <span className="font-display text-4xl leading-none">{event.day}</span>
                <span className="mt-1 text-xs uppercase tracking-[0.2em] text-canvas/62">
                  {event.month}
                </span>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-olive">{event.type}</p>
                <h3 className="mt-2 font-display text-3xl leading-none text-ink">
                  {event.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-ink/66">{event.detail}</p>
              </div>
              <button className="inline-flex w-fit items-center gap-2 rounded-full border border-ink/10 px-4 py-2 text-sm text-ink transition hover:bg-clay">
                Add reminder
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </ShellCard>
    </div>
  );
}
