-- Create hero_content table
CREATE TABLE public.hero_content (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  title text NOT NULL,
  description text NOT NULL,
  profile_image text,
  cv_url text,
  updated_at timestamp with time zone NOT NULL DEFAULT timezone('utc'::text, now())
);

-- Enable RLS
ALTER TABLE public.hero_content ENABLE ROW LEVEL SECURITY;

-- RLS policies
CREATE POLICY "Anyone can view hero content"
ON public.hero_content FOR SELECT
USING (true);

CREATE POLICY "Admins can update hero content"
ON public.hero_content FOR UPDATE
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can insert hero content"
ON public.hero_content FOR INSERT
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

-- Create trigger for updated_at
CREATE TRIGGER update_hero_content_updated_at
BEFORE UPDATE ON public.hero_content
FOR EACH ROW
EXECUTE FUNCTION public.handle_updated_at();

-- Insert default content
INSERT INTO public.hero_content (name, title, description, profile_image, cv_url)
VALUES (
  'Islam Saeed Said',
  'Front End Developer',
  'Experienced Frontend Developer creating innovative digital experiences with React, TypeScript, and modern web technologies.',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=faces',
  '/cv.pdf'
);