import {
  createUserWithEmailAndPassword,
  updateProfile,
  sendEmailVerification,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  setPersistence,
  browserLocalPersistence,
  signOut,
} from 'firebase/auth';
import { auth } from '../firebase/config.js';
import { isInstitutionalEmail } from '../lib/validation.js';

export async function register({ name, email, password }) {
  const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
  await updateProfile(cred.user, { displayName: name.trim() });
  await sendEmailVerification(cred.user);
  return cred.user;
}

export async function login(email, password) {
  if (!isInstitutionalEmail(email)) throw new Error('Use an institutional email ending in ac.bd.');
  await setPersistence(auth, browserLocalPersistence);
  const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
  return cred.user;
}

export const resetPassword = (email) => sendPasswordResetEmail(auth, email.trim());
export const resendVerification = () => sendEmailVerification(auth.currentUser);
export const logout = () => signOut(auth);
