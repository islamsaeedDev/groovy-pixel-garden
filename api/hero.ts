import type { VercelRequest, VercelResponse } from '@vercel/node';
import { prisma } from './_lib/prisma.js';
import { requireAdmin } from './_lib/auth.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    if (req.method === 'GET') {
      const hero = await prisma.heroContent.findFirst();
      return res.status(200).json(hero);
    }

    const admin = await requireAdmin(req, res);
    if (!admin) return;

    if (req.method === 'PUT' || req.method === 'POST') {
      const body = req.body ?? {};
      const existing = body.id
        ? await prisma.heroContent.findUnique({ where: { id: body.id } })
        : await prisma.heroContent.findFirst();

      if (existing) {
        const updated = await prisma.heroContent.update({
          where: { id: existing.id },
          data: {
            name: body.name,
            title: body.title,
            description: body.description,
            profile_image: body.profile_image ?? null,
            cv_url: body.cv_url ?? null,
            view_more_projects_url: body.view_more_projects_url ?? null,
          },
        });
        return res.status(200).json(updated);
      }

      const created = await prisma.heroContent.create({
        data: {
          name: body.name,
          title: body.title,
          description: body.description,
          profile_image: body.profile_image ?? null,
          cv_url: body.cv_url ?? null,
          view_more_projects_url: body.view_more_projects_url ?? null,
        },
      });
      return res.status(201).json(created);
    }

    res.setHeader('Allow', 'GET, POST, PUT');
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('Hero API error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
