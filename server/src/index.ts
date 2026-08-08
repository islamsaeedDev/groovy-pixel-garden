import express from 'express';
import cors from 'cors';
import { prisma } from './prisma.js';

const app = express();

app.use(
  cors({
    origin: (process.env.CORS_ORIGIN ?? 'http://localhost:8080').split(',').map((o) => o.trim()),
  })
);
app.use(express.json({ limit: '1mb' }));

/** Require a shared admin token for any mutating request. */
const requireAdmin: express.RequestHandler = (req, res, next) => {
  const expected = process.env.ADMIN_API_TOKEN;
  const provided = req.header('authorization')?.replace(/^Bearer\s+/i, '');
  if (!expected || provided !== expected) {
    res.status(401).json({ error: 'Unauthorized' });
    return;
  }
  next();
};

const wrap =
  (handler: express.RequestHandler): express.RequestHandler =>
  async (req, res, next) => {
    try {
      await handler(req, res, next);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Internal server error' });
    }
  };

app.get('/health', (_req, res) => res.json({ ok: true }));

/* ---------------- singletons: hero / about / contact ---------------- */

const singleton = (path: string, model: any) => {
  app.get(
    path,
    wrap(async (_req, res) => {
      res.json(await model.findFirst());
    })
  );

  app.put(
    path,
    requireAdmin,
    wrap(async (req, res) => {
      const existing = await model.findFirst();
      const row = existing
        ? await model.update({ where: { id: existing.id }, data: req.body })
        : await model.create({ data: req.body });
      res.json(row);
    })
  );
};

singleton('/api/hero', prisma.heroContent);
singleton('/api/about', prisma.aboutContent);
singleton('/api/contact', prisma.contactInfo);

/* ---------------- collections: projects / experiences / skills ---------------- */

const collection = (path: string, model: any, orderBy: any) => {
  app.get(
    path,
    wrap(async (_req, res) => {
      res.json(await model.findMany({ orderBy }));
    })
  );

  app.get(
    `${path}/:id`,
    wrap(async (req, res) => {
      const row = await model.findUnique({ where: { id: req.params.id } });
      if (!row) {
        res.status(404).json({ error: 'Not found' });
        return;
      }
      res.json(row);
    })
  );

  app.post(
    path,
    requireAdmin,
    wrap(async (req, res) => {
      res.status(201).json(await model.create({ data: req.body }));
    })
  );

  app.put(
    `${path}/:id`,
    requireAdmin,
    wrap(async (req, res) => {
      res.json(await model.update({ where: { id: req.params.id }, data: req.body }));
    })
  );

  app.delete(
    `${path}/:id`,
    requireAdmin,
    wrap(async (req, res) => {
      await model.delete({ where: { id: req.params.id } });
      res.status(204).end();
    })
  );
};

collection('/api/projects', prisma.project, [{ orderIndex: 'asc' }, { createdAt: 'desc' }]);
collection('/api/experiences', prisma.experience, [{ orderIndex: 'asc' }]);
collection('/api/skills', prisma.skill, [{ orderIndex: 'asc' }]);

const port = Number(process.env.PORT ?? 4000);
app.listen(port, () => console.log(`Prisma API listening on :${port}`));
