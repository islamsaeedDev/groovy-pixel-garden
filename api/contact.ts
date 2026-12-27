import type { VercelRequest, VercelResponse } from '@vercel/node';
import { prisma } from './_lib/prisma.js';
import { requireAdmin } from './_lib/auth.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    if (req.method === 'GET') {
      const contact = await prisma.contactInfo.findFirst();
      return res.status(200).json(contact);
    }

    const admin = await requireAdmin(req, res);
    if (!admin) return;

    if (req.method === 'PUT' || req.method === 'POST') {
      const body = req.body ?? {};
      const existing = body.id
        ? await prisma.contactInfo.findUnique({ where: { id: body.id } })
        : await prisma.contactInfo.findFirst();

      if (existing) {
        const updated = await prisma.contactInfo.update({
          where: { id: existing.id },
          data: {
            email: body.email,
            phone: body.phone ?? null,
            location: body.location ?? null,
          },
        });
        return res.status(200).json(updated);
      }

      const created = await prisma.contactInfo.create({
        data: {
          email: body.email,
          phone: body.phone ?? null,
          location: body.location ?? null,
        },
      });
      return res.status(201).json(created);
    }

    res.setHeader('Allow', 'GET, POST, PUT');
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('Contact API error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
