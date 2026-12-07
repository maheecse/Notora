import { BookOpen } from 'lucide-react';

export default function AuthShell({ children }) {
  return (
    <div className="relative isolate flex min-h-[72vh] items-center justify-center py-10">
      <div aria-hidden className="pointer-events-none absolute -left-16 -top-10 -z-10 h-72 w-72 rounded-full bg-accent/30 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-10 -right-10 -z-10 h-80 w-80 rounded-full bg-lime-600/30 blur-3xl" />
      <div className="w-full max-w-md animate-fadeUp">
        <div className="mb-6 flex flex-col items-center">
          <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-accent to-lime-700 shadow-xl shadow-accent/30">
            <BookOpen className="text-bg" size={30} />
          </div>
          <p className="mt-3 text-2xl font-bold tracking-tight">Notora</p>
          <p className="text-sm text-muted">Your Knowledge. Your Space.</p>
        </div>
        <div className="glass">{children}</div>
      </div>
    </div>
  );
}
