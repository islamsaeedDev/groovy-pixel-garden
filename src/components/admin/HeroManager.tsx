import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Save, Loader2 } from 'lucide-react';
import ImageUpload from './ImageUpload';

interface HeroContent {
  id: string;
  name: string;
  title: string;
  description: string;
  profile_image: string | null;
  cv_url: string | null;
  view_more_projects_url: string | null;
}

const HeroManager = () => {
  const [heroContent, setHeroContent] = useState<HeroContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchHeroContent();
  }, []);

  const fetchHeroContent = async () => {
    const { data, error } = await supabase
      .from('hero_content')
      .select('*')
      .single();

    if (error) {
      console.error('Error fetching hero content:', error);
    } else {
      setHeroContent(data);
    }
    setLoading(false);
  };

  const handleSave = async () => {
    if (!heroContent) return;

    setSaving(true);
    const { error } = await supabase
      .from('hero_content')
      .update({
        name: heroContent.name,
        title: heroContent.title,
        description: heroContent.description,
        profile_image: heroContent.profile_image,
        cv_url: heroContent.cv_url,
        view_more_projects_url: heroContent.view_more_projects_url,
      })
      .eq('id', heroContent.id);

    if (error) {
      toast({
        title: 'Error',
        description: 'Failed to save hero content',
        variant: 'destructive',
      });
    } else {
      toast({
        title: 'Success',
        description: 'Hero content saved successfully',
      });
    }
    setSaving(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!heroContent) {
    return <div className="text-center py-8 text-muted-foreground">No hero content found</div>;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Hero Section</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            value={heroContent.name}
            onChange={(e) => setHeroContent({ ...heroContent, name: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="title">Title/Role</Label>
          <Input
            id="title"
            value={heroContent.title}
            onChange={(e) => setHeroContent({ ...heroContent, title: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={heroContent.description}
            onChange={(e) => setHeroContent({ ...heroContent, description: e.target.value })}
            rows={3}
          />
        </div>

        <ImageUpload
          value={heroContent.profile_image}
          onChange={(url) => setHeroContent({ ...heroContent, profile_image: url })}
          folder="profile"
          label="Profile Image"
        />

        <div className="space-y-2">
          <Label htmlFor="cv_url">CV/Resume URL</Label>
          <Input
            id="cv_url"
            value={heroContent.cv_url || ''}
            onChange={(e) => setHeroContent({ ...heroContent, cv_url: e.target.value })}
            placeholder="/cv.pdf or https://example.com/cv.pdf"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="view_more_projects_url">View More Projects URL (Optional)</Label>
          <Input
            id="view_more_projects_url"
            value={heroContent.view_more_projects_url || ''}
            onChange={(e) => setHeroContent({ ...heroContent, view_more_projects_url: e.target.value })}
            placeholder="https://github.com/username or https://portfolio.com/projects"
          />
        </div>

        <Button onClick={handleSave} disabled={saving} className="w-full">
          {saving ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Save className="h-4 w-4 mr-2" />}
          Save Changes
        </Button>
      </CardContent>
    </Card>
  );
};

export default HeroManager;
