// Cloudflare Pages: Admin-Login unter /api/admin-login (Logik in server/admin-login.mjs)
import { handleLogin } from '../../server/admin-login.mjs';

export const onRequest = ({ request, env }) => handleLogin(request, (key) => env[key]);
