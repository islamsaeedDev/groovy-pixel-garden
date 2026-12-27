import type { VercelRequest, VercelResponse } from '@vercel/node';
import { prisma } from './_lib/prisma.js';
import { requireAdmin } from './_lib/auth.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    if (req.method === 'GET') {
      const experiences = await prisma.experience.findMany({
        orderBy: [{ order_index: 'asc' }, { created_at: 'desc' }],
      });
      return res.status(200).json(experiences);
    }

    const admin = await requireAdmin(req, res);
    if (!admin) return;

    if (req.method === 'POST') {
      const body = req.body ?? {};
      const created = await prisma.experience.create({
        data: {
          title: body.title,
          company: body.company,
          period: body.period,
          description: body.description,
          technologies: Array.isArray(body.technologies) ? body.technologies : [],
          order_index: typeof body.order_index === 'number' ? body.order_index : 0,
        },
      });
      return res.status(201).json(created);
    }

    if (req.method === 'PUT') {
      const body = req.body ?? {};
      const id = (typeof req.query.id === 'string' ? req.query.id : undefined) || body.id;
      if (!id) return res.status(400).json({ error: 'Missing experience id' });

      const updated = await prisma.experience.update({
        where: { id },
        data: {
          title: body.title,
          company: body.company,
          period: body.period,
          description: body.description,
          technologies: Array.isArray(body.technologies) ? body.technologies : [],
          ...(typeof body.order_index === 'number' ? { order_index: body.order_index } : {}),
        },
      });
      return res.status(200).json(updated);
    }

    if (req.method === 'DELETE') {
      const id = (typeof req.query.id === 'string' ? req.query.id : undefined) || req.body?.id;
      if (!id) return res.status(400).json({ error: 'Missing experience id' });

      await prisma.experience.delete({ where: { id } });
      return res.status(200).json({ ok: true });
    }

    res.setHeader('Allow', 'GET, POST, PUT, DELETE');
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('Experiences API error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
