import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import AuthShell from '../components/AuthShell.jsx';
import { register } from '../services/authService.js';
import { validateRegister } from '../lib/validation.js';

const empty = { name: '', email: '', password: '', confirm: '' };

export default function Register() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const nav = useNavigate();

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  async function onSubmit(e) {
    e.preventDefault();
    const errs = validateRegister(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setBusy(true);
    try {
      await register(form);
      toast.success('Account created. Check your email to verify.');
      nav('/verify-email');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  }

  const Field = ({ id, label, type = 'text', ...rest }) => (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm text-muted">{label}</label>
      <input id={id} className="input" type={type} value={form[id]} onChange={set(id)} {...rest} />
      {errors[id] && <p className="mt-1 text-xs text-red-300">{errors[id]}</p>}
    </div>
  );

  return (
    <AuthShell>
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <h1 className="text-2xl font-bold">Create your account</h1>
          <p className="text-sm text-muted">Only ac.bd emails are accepted.</p>
        </div>
        <Field id="name" label="Full name" />
        <Field id="email" label="Institutional email" type="email" />
        <Field id="password" label="Password" type={show ? 'text' : 'password'} />
        <Field id="confirm" label="Confirm password" type={show ? 'text' : 'password'} />
        <label className="flex cursor-pointer items-center gap-2 text-sm text-muted">
          <input type="checkbox" className="accent-lime-400" checked={show} onChange={(e) => setShow(e.target.checked)} /> Show passwords
        </label>
        <button type="submit" className="btn-primary w-full" disabled={busy}>{busy ? 'Creating…' : 'Create account'}</button>
        <p className="text-center text-sm text-muted">Already have an account? <Link to="/login" className="text-accent hover:underline">Login</Link></p>
      </form>
    </AuthShell>
  );
}
