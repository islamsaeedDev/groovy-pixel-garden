import type { VercelRequest, VercelResponse } from '@vercel/node';
import { prisma } from './_lib/prisma.js';
import { requireAdmin } from './_lib/auth.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    if (req.method === 'GET') {
      const skills = await prisma.skill.findMany({
        orderBy: [{ order_index: 'asc' }, { created_at: 'asc' }],
      });
      return res.status(200).json(skills);
    }

    const admin = await requireAdmin(req, res);
    if (!admin) return;

    if (req.method === 'POST') {
      const body = req.body ?? {};
      const created = await prisma.skill.create({
        data: {
          name: body.name,
          category: body.category,
          level: typeof body.level === 'number' ? body.level : 0,
          order_index: typeof body.order_index === 'number' ? body.order_index : 0,
        },
      });
      return res.status(201).json(created);
    }

    if (req.method === 'PUT') {
      const body = req.body ?? {};
      const id = (typeof req.query.id === 'string' ? req.query.id : undefined) || body.id;
      if (!id) return res.status(400).json({ error: 'Missing skill id' });

      const updated = await prisma.skill.update({
        where: { id },
        data: {
          name: body.name,
          category: body.category,
          level: typeof body.level === 'number' ? body.level : 0,
          ...(typeof body.order_index === 'number' ? { order_index: body.order_index } : {}),
        },
      });
      return res.status(200).json(updated);
    }

    if (req.method === 'DELETE') {
      const id = (typeof req.query.id === 'string' ? req.query.id : undefined) || req.body?.id;
      if (!id) return res.status(400).json({ error: 'Missing skill id' });

      await prisma.skill.delete({ where: { id } });
      return res.status(200).json({ ok: true });
    }

    res.setHeader('Allow', 'GET, POST, PUT, DELETE');
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('Skills API error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
