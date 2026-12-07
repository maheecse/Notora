import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/5 bg-bg/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-accent to-lime-700">
            <BookOpen className="text-bg" size={18} />
          </span>
          <div>
            <p className="font-semibold">Notora</p>
            <p className="text-xs text-muted">Your Knowledge. Your Space.</p>
            <p className="text-[11px] text-muted/70">By Maheecse</p>
          </div>
        </div>
        <nav className="flex gap-6 text-sm text-muted">
          <Link to="/login" className="hover:text-accent">
            Login
          </Link>
          <Link to="/register" className="hover:text-accent">
            Register
          </Link>
          <a href="/#features" className="hover:text-accent">
            Features
          </a>
          <a href="/#benefits" className="hover:text-accent">
            Benefits
          </a>
        </nav>
        <p className="text-xs text-muted">
          © {new Date().getFullYear()} Notora. For ac.bd students. · By Maheecse
        </p>
      </div>
    </footer>
  );
}
