import { NavLink, Link, useNavigate } from 'react-router-dom';
import { BookOpen, LogOut } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../context/AuthContext.jsx';
import { logout } from '../services/authService.js';

const linkCls = ({ isActive }) =>
  `rounded-full px-4 py-1.5 text-sm transition ${
    isActive ? 'bg-accent/15 text-accent font-medium' : 'text-muted hover:text-text'
  }`;

export default function Navbar() {
  const { user } = useAuth();
  const nav = useNavigate();
  const verified = !!user?.emailVerified;

  async function onLogout() {
    await logout();
    toast.success('Signed out');
    nav('/');
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-bg/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-3">
        <Link to="/" className="flex items-center gap-2.5 font-bold tracking-tight">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-accent to-lime-700 shadow-md shadow-accent/20">
            <BookOpen className="text-bg" size={18} />
          </span>
          Notora
        </Link>
        <div className="flex items-center gap-1">
          <NavLink to="/" end className={linkCls}>Home</NavLink>
          {verified ? (
            <>
              <NavLink to="/dashboard" className={linkCls}>Dashboard</NavLink>
              <NavLink to="/notes" className={linkCls}>My Notes</NavLink>
              <span className="ml-3 hidden max-w-[12rem] truncate text-xs text-muted lg:inline">{user.email}</span>
              <button onClick={onLogout} className="btn-ghost ml-2 !px-3 !py-1.5 text-sm">
                <LogOut size={14} /> Sign out
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={linkCls}>Login</NavLink>
              <NavLink to="/register" className={linkCls}>Register</NavLink>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
