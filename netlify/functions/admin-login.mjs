// Netlify: Admin-Login unter /api/admin-login (Logik in server/admin-login.mjs)
import { handleLogin } from '../../server/admin-login.mjs';

const env = (key) => {
  try {
    const v = globalThis.Netlify?.env?.get?.(key);
    if (v) return v;
  } catch (e) { /* ältere Laufzeit */ }
  return process.env[key];
};

export default (req) => handleLogin(req, env);
export const config = { path: '/api/admin-login' };
