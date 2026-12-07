import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { NotebookPen, CalendarDays, MailCheck, Quote, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { listNotes } from '../services/notesService.js';
import { parseContent } from '../lib/noteType.js';

const QUOTES = [
  'Small, steady study beats last-minute cramming.',
  'Understanding is the goal; good grades follow.',
  'Write it in your own words, then test yourself.',
];
const ms = (n) => n.createdAt?.toMillis?.() ?? Date.now();

function Stat({ icon: Icon, label, value, tone }) {
  return (
    <div className="card flex items-center gap-4">
      <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${tone}`}>
        <Icon size={22} />
      </div>
      <div>
        <p className="text-sm text-muted">{label}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const [notes, setNotes] = useState(null);

  useEffect(() => {
    listNotes(user.uid).then(setNotes).catch(() => setNotes([]));
  }, [user.uid]);

  const list = notes ?? [];
  const thisWeek = list.filter((n) => Date.now() - ms(n) < 7 * 864e5).length;
  const quote = QUOTES[new Date().getDay() % QUOTES.length];

  return (
    <div className="animate-fadeUp space-y-8">
      <div className="glass !p-7">
        <p className="text-sm text-accent">Welcome back</p>
        <h1 className="mt-1 text-3xl font-bold">{user.displayName || 'Student'} 👋</h1>
        <p className="text-muted">{user.email}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Stat icon={NotebookPen} label="Total notes" value={notes ? list.length : '…'} tone="bg-accent/15 text-accent" />
        <Stat icon={CalendarDays} label="Added this week" value={notes ? thisWeek : '…'} tone="bg-sky-400/15 text-sky-300" />
        <Stat icon={MailCheck} label="Verification" value={user.emailVerified ? 'Verified' : 'Pending'} tone="bg-amber-400/15 text-amber-300" />
      </div>

      <div className="card">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Latest notes</h2>
          <Link to="/notes" className="inline-flex items-center gap-1 text-sm text-accent hover:underline">
            Open My Notes <ArrowRight size={14} />
          </Link>
        </div>
        {notes === null ? (
          <p className="text-muted">Loading…</p>
        ) : list.length === 0 ? (
          <div className="py-6 text-center">
            <p className="text-muted">No notes yet.</p>
            <Link to="/notes" className="btn-primary mt-4">Create your first note</Link>
          </div>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2">
            {list.slice(0, 4).map((n) => (
              <li key={n.id} className="rounded-xl border border-border/60 bg-bg/50 p-4 transition hover:border-accent/40">
                <p className="font-medium">{n.title}</p>
                <span className="chip mt-2 !py-0.5 text-[11px]">{parseContent(n.content).type}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="glass flex gap-4 !p-6">
        <Quote className="shrink-0 text-accent" size={28} />
        <blockquote className="text-lg italic text-muted">{quote}</blockquote>
      </div>
    </div>
  );
}
