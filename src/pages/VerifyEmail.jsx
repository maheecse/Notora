import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { MailCheck } from 'lucide-react';
import { toast } from 'sonner';
import AuthShell from '../components/AuthShell.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { resendVerification, logout } from '../services/authService.js';

export default function VerifyEmail() {
  const { user, loading, refresh } = useAuth();
  const [busy, setBusy] = useState(false);
  const nav = useNavigate();

  if (loading) return <p className="p-10 text-center text-muted">Loading…</p>;
  if (!user) return <Navigate to="/login" replace />;
  if (user.emailVerified) return <Navigate to="/dashboard" replace />;

  async function onCheck() {
    setBusy(true);
    try {
      const u = await refresh();
      if (u?.emailVerified) nav('/dashboard');
      else toast.error('Not verified yet. Open the link in your email first.');
    } finally {
      setBusy(false);
    }
  }

  async function onResend() {
    try {
      await resendVerification();
      toast.success('Verification email sent');
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function onLogout() {
    await logout();
    nav('/login');
  }

  return (
    <AuthShell>
      <div className="space-y-5 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-accent/15 text-accent"><MailCheck size={26} /></div>
        <div>
          <h1 className="text-2xl font-bold">Verify your email</h1>
          <p className="mt-2 text-sm text-muted">
            We sent a link to <span className="font-medium text-text">{user.email}</span>. Verify it to enter your workspace.
          </p>
        </div>
        <button onClick={onCheck} className="btn-primary w-full" disabled={busy}>I have verified</button>
        <button onClick={onResend} className="btn-ghost w-full">Resend verification email</button>
        <button onClick={onLogout} className="text-sm text-muted hover:text-text">Sign out</button>
      </div>
    </AuthShell>
  );
}
