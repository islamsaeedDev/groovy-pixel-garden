/**
 * Typed client for the standalone Prisma/Express API (see /server).
 * Set VITE_API_URL to the deployed API base URL.
 */

const API_URL = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '') ?? '';

export type HeroContent = {
  id: string;
  name: string;
  title: string;
  description: string;
  profileImage: string | null;
  cvUrl: string | null;
  viewMoreProjectsUrl: string | null;
};

export type AboutContent = {
  id: string;
  subtitle: string | null;
  content: string;
};

export type ContactInfo = {
  id: string;
  email: string;
  phone: string | null;
  location: string | null;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  image: string | null;
  tags: string[];
  demoUrl: string | null;
  githubUrl: string | null;
  orderIndex: number | null;
};

export type Experience = {
  id: string;
  title: string;
  company: string;
  period: string;
  description: string;
  technologies: string[];
  orderIndex: number | null;
};

export type Skill = {
  id: string;
  name: string;
  category: string;
  level: number | null;
  orderIndex: number | null;
};

function authHeaders(): Record<string, string> {
  const token = localStorage.getItem('admin_api_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  if (!API_URL) {
    throw new Error('VITE_API_URL is not configured — deploy the Prisma API and set it.');
  }

  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...authHeaders(),
      ...(init?.headers ?? {}),
    },
  });

  if (!res.ok) {
    throw new Error(`API ${res.status}: ${await res.text()}`);
  }

  return res.status === 204 ? (undefined as T) : ((await res.json()) as T);
}

const crud = <T>(path: string) => ({
  list: () => request<T[]>(path),
  get: (id: string) => request<T>(`${path}/${id}`),
  create: (data: Partial<T>) => request<T>(path, { method: 'POST', body: JSON.stringify(data) }),
  update: (id: string, data: Partial<T>) =>
    request<T>(`${path}/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  remove: (id: string) => request<void>(`${path}/${id}`, { method: 'DELETE' }),
});

const single = <T>(path: string) => ({
  get: () => request<T | null>(path),
  save: (data: Partial<T>) => request<T>(path, { method: 'PUT', body: JSON.stringify(data) }),
});

export const api = {
  hero: single<HeroContent>('/api/hero'),
  about: single<AboutContent>('/api/about'),
  contact: single<ContactInfo>('/api/contact'),
  projects: crud<Project>('/api/projects'),
  experiences: crud<Experience>('/api/experiences'),
  skills: crud<Skill>('/api/skills'),
};
