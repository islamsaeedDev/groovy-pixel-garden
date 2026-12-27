import { useState, useEffect } from 'react';
import { useAuth } from '@clerk/clerk-react';
import { apiRequest, type Skill } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { Plus, Edit, Trash2, Loader2 } from 'lucide-react';
const SkillsManager = () => {
  const { getToken } = useAuth();
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    level: 0
  });

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      const data = await apiRequest<Skill[]>('/api/skills');
      setSkills(data || []);
    } catch {
      toast.error('Error fetching skills');
    }
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const token = await getToken();
      if (editing) {
        await apiRequest<Skill>(`/api/skills?id=${encodeURIComponent(editing)}`, {
          method: 'PUT',
          token,
          body: JSON.stringify(formData),
        });
        toast.success('Skill updated successfully');
      } else {
        await apiRequest<Skill>('/api/skills', {
          method: 'POST',
          token,
          body: JSON.stringify(formData),
        });
        toast.success('Skill created successfully');
      }
      resetForm();
      fetchSkills();
    } catch {
      toast.error(editing ? 'Error updating skill' : 'Error creating skill');
    }
  };

  const handleEdit = (skill: Skill) => {
    setEditing(skill.id);
    setFormData({
      name: skill.name,
      category: skill.category,
      level: skill.level || 0
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this skill?')) return;

    try {
      const token = await getToken();
      await apiRequest(`/api/skills?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
        token,
      });
      toast.success('Skill deleted successfully');
      fetchSkills();
    } catch {
      toast.error('Error deleting skill');
    }
  };

  const resetForm = () => {
    setEditing(null);
    setFormData({
      name: '',
      category: '',
      level: 0
    });
  };

  if (loading) {
    return <div className="flex justify-center"><Loader2 className="w-6 h-6 animate-spin" /></div>;
  }

  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{editing ? 'Edit Skill' : 'Add New Skill'}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Skill Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category *</Label>
                <Input
                  id="category"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  placeholder="Frontend, Backend, etc."
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="level">Level (0-100)</Label>
                <Input
                  id="level"
                  type="number"
                  min="0"
                  max="100"
                  value={formData.level}
                  onChange={(e) => setFormData({ ...formData, level: parseInt(e.target.value) })}
                />
              </div>
            </div>

            <div className="flex gap-2">
              <Button type="submit">
                {editing ? 'Update' : <><Plus className="w-4 h-4 mr-2" /> Add</>} Skill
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
        {Object.entries(groupedSkills).map(([category, categorySkills]) => (
          <Card key={category}>
            <CardHeader>
              <CardTitle>{category}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {categorySkills.map((skill) => (
                  <div key={skill.id} className="flex items-center justify-between p-2 border rounded">
                    <div>
                      <span className="font-medium">{skill.name}</span>
                      {skill.level !== null && skill.level > 0 && (
                        <span className="text-sm text-muted-foreground ml-2">({skill.level}%)</span>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => handleEdit(skill)}>
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => handleDelete(skill.id)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default SkillsManager;
