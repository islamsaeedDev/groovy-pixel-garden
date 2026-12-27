import { useState, useEffect } from 'react';
import { useAuth } from '@clerk/clerk-react';
import { apiRequest, type Experience } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { Plus, Edit, Trash2, Loader2 } from 'lucide-react';
const ExperienceManager = () => {
  const { getToken } = useAuth();
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    period: '',
    description: '',
    technologies: ''
  });

  useEffect(() => {
    fetchExperiences();
  }, []);

  const fetchExperiences = async () => {
    try {
      const data = await apiRequest<Experience[]>('/api/experiences');
      setExperiences(data || []);
    } catch {
      toast.error('Error fetching experiences');
    }
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const experienceData = {
      title: formData.title,
      company: formData.company,
      period: formData.period,
      description: formData.description,
      technologies: formData.technologies.split(',').map(t => t.trim()).filter(Boolean),
    };

    try {
      const token = await getToken();
      if (editing) {
        await apiRequest<Experience>(`/api/experiences?id=${encodeURIComponent(editing)}`, {
          method: 'PUT',
          token,
          body: JSON.stringify(experienceData),
        });
        toast.success('Experience updated successfully');
      } else {
        await apiRequest<Experience>('/api/experiences', {
          method: 'POST',
          token,
          body: JSON.stringify(experienceData),
        });
        toast.success('Experience created successfully');
      }
      resetForm();
      fetchExperiences();
    } catch {
      toast.error(editing ? 'Error updating experience' : 'Error creating experience');
    }
  };

  const handleEdit = (experience: Experience) => {
    setEditing(experience.id);
    setFormData({
      title: experience.title,
      company: experience.company,
      period: experience.period,
      description: experience.description,
      technologies: (experience.technologies || []).join(', ')
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this experience?')) return;

    try {
      const token = await getToken();
      await apiRequest(`/api/experiences?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
        token,
      });
      toast.success('Experience deleted successfully');
      fetchExperiences();
    } catch {
      toast.error('Error deleting experience');
    }
  };

  const resetForm = () => {
    setEditing(null);
    setFormData({
      title: '',
      company: '',
      period: '',
      description: '',
      technologies: ''
    });
  };

  if (loading) {
    return <div className="flex justify-center"><Loader2 className="w-6 h-6 animate-spin" /></div>;
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{editing ? 'Edit Experience' : 'Add New Experience'}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">Job Title *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="company">Company *</Label>
                <Input
                  id="company"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="period">Period *</Label>
              <Input
                id="period"
                value={formData.period}
                onChange={(e) => setFormData({ ...formData, period: e.target.value })}
                placeholder="2020 - 2023"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
                rows={4}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="technologies">Technologies (comma separated)</Label>
              <Input
                id="technologies"
                value={formData.technologies}
                onChange={(e) => setFormData({ ...formData, technologies: e.target.value })}
                placeholder="React, Node.js, PostgreSQL"
              />
            </div>

            <div className="flex gap-2">
              <Button type="submit">
                {editing ? 'Update' : <><Plus className="w-4 h-4 mr-2" /> Add</>} Experience
              </Button>
              {editing && (
                <Button type="button" variant="outline" onClick={resetForm}>
                  Cancel
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {experiences.map((experience) => (
          <Card key={experience.id}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div>
                  <div>{experience.title}</div>
                  <div className="text-sm font-normal text-muted-foreground">
                    {experience.company} • {experience.period}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => handleEdit(experience)}>
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => handleDelete(experience.id)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-2">{experience.description}</p>
              {experience.technologies && experience.technologies.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {experience.technologies.map((tech, i) => (
                    <span key={i} className="text-xs bg-muted px-2 py-1 rounded">
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ExperienceManager;
