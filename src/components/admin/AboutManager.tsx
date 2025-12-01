import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';
import type { Tables } from '@/integrations/supabase/types';

type AboutContent = Tables<'about_content'>;

const AboutManager = () => {
  const [content, setContent] = useState<AboutContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    subtitle: '',
    content: ''
  });

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    const { data, error } = await supabase
      .from('about_content')
      .select('*')
      .single();

    if (error && error.code !== 'PGRST116') {
      toast.error('Error fetching about content');
    } else if (data) {
      setContent(data);
      setFormData({
        subtitle: data.subtitle || '',
        content: data.content
      });
    }
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    if (content) {
      const { error } = await supabase
        .from('about_content')
        .update(formData)
        .eq('id', content.id);

      if (error) {
        toast.error('Error updating about content');
      } else {
        toast.success('About content updated successfully');
        fetchContent();
      }
    } else {
      const { error } = await supabase
        .from('about_content')
        .insert([formData]);

      if (error) {
        toast.error('Error creating about content');
      } else {
        toast.success('About content created successfully');
        fetchContent();
      }
    }
    setSaving(false);
  };

  if (loading) {
    return <div className="flex justify-center"><Loader2 className="w-6 h-6 animate-spin" /></div>;
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>About Section Content</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="subtitle">Subtitle</Label>
              <Input
                id="subtitle"
                value={formData.subtitle}
                onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                placeholder="A brief tagline or subtitle"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="content">Content *</Label>
              <Textarea
                id="content"
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                required
                rows={8}
                placeholder="About section main content"
              />
            </div>

            <Button type="submit" disabled={saving}>
              {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {content ? 'Update' : 'Create'} About Content
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default AboutManager;
