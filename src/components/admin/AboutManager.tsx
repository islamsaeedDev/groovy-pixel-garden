import { useState, useEffect } from 'react';
import { useAuth } from '@clerk/clerk-react';
import { apiRequest, type AboutContent } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';
const AboutManager = () => {
  const { getToken } = useAuth();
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
    try {
      const data = await apiRequest<AboutContent | null>('/api/about');
      if (data) {
        setContent(data);
        setFormData({
          subtitle: data.subtitle || '',
          content: data.content,
        });
      }
    } catch {
      toast.error('Error fetching about content');
    }
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const token = await getToken();
      await apiRequest<AboutContent>('/api/about', {
        method: 'PUT',
        token,
        body: JSON.stringify({
          id: content?.id,
          ...formData,
        }),
      });
      toast.success(content ? 'About content updated successfully' : 'About content created successfully');
      fetchContent();
    } catch {
      toast.error(content ? 'Error updating about content' : 'Error creating about content');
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
