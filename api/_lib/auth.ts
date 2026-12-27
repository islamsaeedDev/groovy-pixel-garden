import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClerkClient, verifyToken } from '@clerk/backend';
import { prisma } from './prisma.js';

export interface AuthContext {
  userId: string;
  isAdmin: boolean;
}

function getBearerToken(req: VercelRequest): string | null {
  const header = req.headers.authorization;
  if (!header || typeof header !== 'string') return null;
  const match = header.match(/^Bearer\s+(.+)$/i);
  return match ? match[1] : null;
}

export async function getAuthContext(req: VercelRequest): Promise<AuthContext | null> {
  const token = getBearerToken(req);
  const secretKey = process.env.CLERK_SECRET_KEY;

  if (!token || !secretKey) {
    return null;
  }

  try {
    const payload = await verifyToken(token, { secretKey });
    const userId = payload.sub;
    if (!userId) return null;

    // 1. Check user_roles table in Postgres
    const dbRole = await prisma.userRole.findFirst({
      where: { user_id: userId, role: 'admin' },
    });
    if (dbRole) {
      return { userId, isAdmin: true };
    }

    // 2. Check Clerk user publicMetadata.role or ADMIN_EMAIL
    const clerk = createClerkClient({ secretKey });
    const user = await clerk.users.getUser(userId);
    const metaRole = (user.publicMetadata as Record<string, unknown> | undefined)?.role;
    const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const matchesAdminEmail =
      Boolean(adminEmail) &&
      user.emailAddresses.some((e) => e.emailAddress.toLowerCase() === adminEmail);

    const isAdmin = metaRole === 'admin' || matchesAdminEmail;
    return { userId, isAdmin };
  } catch (error) {
    console.error('Auth verification failed:', error);
    return null;
  }
}

export async function requireAdmin(
  req: VercelRequest,
  res: VercelResponse,
): Promise<AuthContext | null> {
  const auth = await getAuthContext(req);
  if (!auth) {
    res.status(401).json({ error: 'Unauthorized' });
    return null;
  }
  if (!auth.isAdmin) {
    res.status(403).json({ error: 'Forbidden: admin access required' });
    return null;
  }
  return auth;
}
