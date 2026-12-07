import { Link } from "react-router-dom";
import {
  BookOpen,
  ShieldCheck,
  Cloud,
  Search,
  Layers,
  Lock,
  Cloud as CloudIcon,
  Sparkles,
  UserPlus,
  MailCheck,
  NotebookPen,
} from "lucide-react";

const features = [
  {
    icon: Layers,
    title: "Organised by type",
    text: "Lectures, assignments, exam prep and research in clear categories.",
  },
  {
    icon: Search,
    title: "Search everything",
    text: "Find any note by title or content in a single keystroke.",
  },
  {
    icon: ShieldCheck,
    title: "Institution-only access",
    text: "Only verified ac.bd accounts can enter the workspace.",
  },
  {
    icon: Cloud,
    title: "Synced in the cloud",
    text: "Your notes follow you across devices, instantly.",
  },
];

const steps = [
  {
    icon: UserPlus,
    title: "Register",
    text: "Create an account with your institutional ac.bd email.",
  },
  {
    icon: MailCheck,
    title: "Verify",
    text: "Confirm your email from the link we send you.",
  },
  {
    icon: NotebookPen,
    title: "Write",
    text: "Open your workspace and start organising notes.",
  },
];

const benefits = [
  "Revise faster with notes organised by subject and type",
  "Never lose a lecture summary or assignment idea again",
  "Keep exam preparation material in one searchable place",
  "Focused, distraction-free space built for studying",
];
function HeroPreview() {
  return (
    <div className="relative mx-auto h-[26rem] w-full max-w-md">
      {/* Soft pulsing glow */}
      <div
        aria-hidden
        className="absolute inset-4 -z-10 rounded-full bg-accent/30 blur-3xl animate-glow"
      />

      {/* Back card */}
      <div className="absolute left-0 top-2 w-56 -rotate-6 rounded-2xl border border-white/10 bg-card/40 p-5 opacity-60 backdrop-blur-md animate-floatSlow">
        <div className="h-2 w-14 rounded-full bg-accent/60" />
        <div className="mt-4 space-y-2">
          <div className="h-2 w-full rounded-full bg-border" />
          <div className="h-2 w-4/5 rounded-full bg-border" />
        </div>
      </div>

      {/* Main card, gently floating */}
      <div className="absolute inset-x-4 bottom-6 top-12 animate-float">
        <div className="h-full rounded-3xl bg-gradient-to-b from-white/15 via-white/5 to-transparent p-px shadow-2xl shadow-black/50">
          <div className="flex h-full flex-col rounded-3xl bg-card/85 p-6 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-accent to-lime-700 shadow-lg shadow-accent/30">
                  <BookOpen className="text-bg" size={18} />
                </span>
                <span className="font-semibold">Notora</span>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-accent/15 px-2.5 py-1 text-[11px] font-medium text-accent">
                <ShieldCheck size={12} /> Verified
              </span>
            </div>

            <div className="mt-6">
              <span className="inline-flex rounded-full border border-lime-200/35 bg-lime-200/15 px-2.5 py-0.5 text-[11px] font-medium text-lime-100">
                Exam Preparation
              </span>
              <h3 className="mt-3 text-xl font-bold">Chapter 4 revision</h3>
            </div>

            <div className="mt-4 space-y-2.5">
              <div className="h-2 w-full rounded-full bg-border/80" />
              <div className="h-2 w-11/12 rounded-full bg-border/80" />
              <div className="h-2 w-3/4 rounded-full bg-border/80" />
            </div>

            <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-4 text-xs text-muted">
              <span>3 notes this week</span>
              <span className="h-1.5 w-24 overflow-hidden rounded-full bg-border">
                <span className="block h-full w-2/3 rounded-full bg-gradient-to-r from-accent to-lime-300 shadow-[0_0_10px_rgba(163,230,53,0.6)]" />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating chips */}
      <div className="absolute -right-2 top-0 flex items-center gap-2 rounded-full border border-accent/30 bg-bg/80 px-3 py-1.5 text-xs font-medium text-accent shadow-lg backdrop-blur animate-float">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
        </span>
        <CloudIcon size={14} /> Synced
      </div>
      <div className="absolute -bottom-2 left-0 flex items-center gap-1.5 rounded-full border border-white/10 bg-bg/80 px-3 py-1.5 text-xs text-muted shadow-lg backdrop-blur animate-floatSlow">
        <Lock size={14} className="text-accent" /> ac.bd only
      </div>
    </div>
  );
}
const sectionLabel =
  "text-xs font-semibold uppercase tracking-widest text-accent";

export default function Home() {
  return (
    <div className="space-y-28 py-10">
      {/* Hero */}
      <section className="relative isolate grid gap-12 md:grid-cols-2 md:items-center">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-20 -top-20 -z-10 h-80 w-80 rounded-full bg-accent/25 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-10 top-20 -z-10 h-72 w-72 rounded-full bg-lime-600/20 blur-3xl"
        />
        <div className="animate-fadeUp">
          <span className="chip">Campus Workspace</span>
          <h1 className="mt-5 bg-gradient-to-r from-text via-accent to-lime-200 bg-clip-text text-5xl font-extrabold leading-tight text-transparent md:text-6xl">
            Your Knowledge.
            <br />
            Your Space.
          </h1>
          <p className="mt-5 max-w-lg text-lg text-muted">
            A private notes workspace for students. Sign in with your ac.bd
            email, verify it, and keep every study note in one calm place.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/register" className="btn-primary">
              Get started
            </Link>
            <Link to="/login" className="btn-ghost">
              Login
            </Link>
          </div>
          <p className="mt-5 text-xs text-muted">
            🔒 Your notes are visible only to your own account.
          </p>
        </div>
        <div className="animate-fadeUp">
          <HeroPreview />
        </div>
      </section>

      {/* Features */}
      <section id="features" className="scroll-mt-24">
        <div className="mb-10 max-w-2xl">
          <p className={sectionLabel}>Features</p>
          <h2 className="mt-2 text-3xl font-bold md:text-4xl">
            Everything you need for study notes
          </h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card group">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-accent/15 text-accent transition group-hover:scale-110">
                <Icon size={22} />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="scroll-mt-24">
        <div className="mb-10 max-w-2xl">
          <p className={sectionLabel}>How it works</p>
          <h2 className="mt-2 text-3xl font-bold md:text-4xl">
            Three steps to your workspace
          </h2>
        </div>
        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="card relative overflow-hidden">
              <span className="absolute right-5 top-4 text-6xl font-extrabold text-border/60">
                {i + 1}
              </span>
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-accent text-bg shadow-lg shadow-accent/20">
                <Icon size={22} />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Benefits */}
      <section
        id="benefits"
        className="scroll-mt-24 grid gap-12 md:grid-cols-2 md:items-center"
      >
        <div>
          <p className={sectionLabel}>Benefits</p>
          <h2 className="mt-2 text-3xl font-bold md:text-4xl">
            Why keep academic notes in Notora?
          </h2>
          <p className="mt-4 text-muted">
            One organised place for your learning means less time searching and
            more time understanding.
          </p>
        </div>
        <ul className="space-y-4">
          {benefits.map((b) => (
            <li
              key={b}
              className="flex items-center gap-4 rounded-2xl border border-border/70 bg-card/80 p-5 transition hover:border-accent/40"
            >
              <Layers className="shrink-0 text-accent" size={20} />
              <span className="text-text/90">{b}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden rounded-3xl border border-border/70 bg-card/80 p-10 text-center shadow-2xl shadow-black/30 md:p-16">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 h-48 w-96 -translate-x-1/2 rounded-full bg-accent/20 blur-3xl"
        />
        <div className="relative">
          <Sparkles className="mx-auto text-accent" size={28} />
          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            Start organising your knowledge today
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">
            Use your institutional ac.bd email to create your free workspace.
          </p>
          <Link
            to="/register"
            className="btn-primary mt-8 !px-10 !py-3 text-base"
          >
            Get Started
          </Link>
        </div>
      </section>
    </div>
  );
}
