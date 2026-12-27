import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getAuthContext } from '../_lib/auth.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const auth = await getAuthContext(req);
  if (!auth) {
    return res.status(200).json({ authenticated: false, userId: null, isAdmin: false });
  }

  return res.status(200).json({
    authenticated: true,
    userId: auth.userId,
    isAdmin: auth.isAdmin,
  });
}
