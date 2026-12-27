import type { VercelRequest, VercelResponse } from '@vercel/node';
import { prisma } from './_lib/prisma.js';
import { requireAdmin } from './_lib/auth.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    if (req.method === 'GET') {
      const id = typeof req.query.id === 'string' ? req.query.id : undefined;
      if (id) {
        const project = await prisma.project.findUnique({ where: { id } });
        if (!project) return res.status(404).json({ error: 'Project not found' });
        return res.status(200).json(project);
      }

      const projects = await prisma.project.findMany({
        orderBy: [{ order_index: 'asc' }, { created_at: 'desc' }],
      });
      return res.status(200).json(projects);
    }

    const admin = await requireAdmin(req, res);
    if (!admin) return;

    if (req.method === 'POST') {
      const body = req.body ?? {};
      if (body.action === 'reorder' && Array.isArray(body.items)) {
        await prisma.$transaction(
          body.items.map((item: { id: string; order_index: number }) =>
            prisma.project.update({
              where: { id: item.id },
              data: { order_index: item.order_index },
            }),
          ),
        );
        return res.status(200).json({ ok: true });
      }

      const created = await prisma.project.create({
        data: {
          title: body.title,
          description: body.description,
          image: body.image ?? null,
          tags: Array.isArray(body.tags) ? body.tags : [],
          github_url: body.github_url ?? null,
          demo_url: body.demo_url ?? null,
          order_index: typeof body.order_index === 'number' ? body.order_index : 0,
        },
      });
      return res.status(201).json(created);
    }

    if (req.method === 'PUT') {
      const body = req.body ?? {};
      const id = (typeof req.query.id === 'string' ? req.query.id : undefined) || body.id;
      if (!id) return res.status(400).json({ error: 'Missing project id' });

      const updated = await prisma.project.update({
        where: { id },
        data: {
          title: body.title,
          description: body.description,
          image: body.image ?? null,
          tags: Array.isArray(body.tags) ? body.tags : [],
          github_url: body.github_url ?? null,
          demo_url: body.demo_url ?? null,
          ...(typeof body.order_index === 'number' ? { order_index: body.order_index } : {}),
        },
      });
      return res.status(200).json(updated);
    }

    if (req.method === 'DELETE') {
      const id = (typeof req.query.id === 'string' ? req.query.id : undefined) || req.body?.id;
      if (!id) return res.status(400).json({ error: 'Missing project id' });

      await prisma.project.delete({ where: { id } });
      return res.status(200).json({ ok: true });
    }

    res.setHeader('Allow', 'GET, POST, PUT, DELETE');
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('Projects API error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
