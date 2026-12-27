import type { VercelRequest, VercelResponse } from '@vercel/node';
import { prisma } from './_lib/prisma.js';
import { requireAdmin } from './_lib/auth.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    if (req.method === 'GET') {
      const about = await prisma.aboutContent.findFirst();
      return res.status(200).json(about);
    }

    const admin = await requireAdmin(req, res);
    if (!admin) return;

    if (req.method === 'PUT' || req.method === 'POST') {
      const body = req.body ?? {};
      const existing = body.id
        ? await prisma.aboutContent.findUnique({ where: { id: body.id } })
        : await prisma.aboutContent.findFirst();

      if (existing) {
        const updated = await prisma.aboutContent.update({
          where: { id: existing.id },
          data: {
            content: body.content,
            subtitle: body.subtitle ?? null,
          },
        });
        return res.status(200).json(updated);
      }

      const created = await prisma.aboutContent.create({
        data: {
          content: body.content,
          subtitle: body.subtitle ?? null,
        },
      });
      return res.status(201).json(created);
    }

    res.setHeader('Allow', 'GET, POST, PUT');
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('About API error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
