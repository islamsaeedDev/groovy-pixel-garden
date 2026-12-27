export interface Project {
  id: string;
  title: string;
  description: string;
  image: string | null;
  tags: string[];
  github_url: string | null;
  demo_url: string | null;
  order_index: number;
  created_at?: string;
  updated_at?: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  level: number;
  order_index: number;
  created_at?: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  period: string;
  description: string;
  technologies: string[];
  order_index: number;
  created_at?: string;
  updated_at?: string;
}

export interface AboutContent {
  id: string;
  content: string;
  subtitle: string | null;
  updated_at?: string;
}

export interface ContactInfo {
  id: string;
  email: string;
  phone: string | null;
  location: string | null;
  updated_at?: string;
}

export interface HeroContent {
  id: string;
  name: string;
  title: string;
  description: string;
  profile_image: string | null;
  cv_url: string | null;
  view_more_projects_url: string | null;
  updated_at?: string;
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit & { token?: string | null } = {},
): Promise<T> {
  const { token, headers, ...rest } = options;
  const res = await fetch(path, {
    ...rest,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed with status ${res.status}`);
  }

  return res.json() as Promise<T>;
}
