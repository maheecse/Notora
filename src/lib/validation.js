const INSTITUTIONAL = /^[^\s@]+@([a-z0-9-]+\.)*ac\.bd$/i;

export const isInstitutionalEmail = (email = '') => INSTITUTIONAL.test(email.trim());

export function validateRegister({ name, email, password, confirm }) {
  const errors = {};
  if (!name.trim()) errors.name = 'Full name is required';
  if (!isInstitutionalEmail(email)) errors.email = 'Use an email ending in ac.bd';
  if (password.length < 8) errors.password = 'Password must be at least 8 characters';
  if (confirm !== password) errors.confirm = 'Passwords do not match';
  return errors;
}
