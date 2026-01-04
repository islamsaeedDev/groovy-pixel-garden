import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { Plus, Edit, Trash2, Loader2, ChevronUp, ChevronDown, GripVertical } from 'lucide-react';
import type { Tables } from '@/integrations/supabase/types';
import ImageUpload from './ImageUpload';

type Project = Tables<'projects'>;

const ProjectsManager = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image: '',
    github_url: '',
    demo_url: '',
    tags: ''
  });

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('order_index', { ascending: true });

    if (error) {
      toast.error('Error fetching projects');
    } else {
      setProjects(data || []);
    }
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const projectData = {
      title: formData.title,
      description: formData.description,
      image: formData.image || null,
      github_url: formData.github_url || null,
      demo_url: formData.demo_url || null,
      tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
    };

    if (editing) {
      const { error } = await supabase
        .from('projects')
        .update(projectData)
        .eq('id', editing);

      if (error) {
        toast.error('Error updating project');
      } else {
        toast.success('Project updated successfully');
        resetForm();
        fetchProjects();
      }
    } else {
      const { error } = await supabase
        .from('projects')
        .insert([projectData]);

      if (error) {
        toast.error('Error creating project');
      } else {
        toast.success('Project created successfully');
        resetForm();
        fetchProjects();
      }
    }
  };

  const handleEdit = (project: Project) => {
    setEditing(project.id);
    setFormData({
      title: project.title,
      description: project.description,
      image: project.image || '',
      github_url: project.github_url || '',
      demo_url: project.demo_url || '',
      tags: (project.tags || []).join(', ')
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return;

    const { error } = await supabase
      .from('projects')
      .delete()
      .eq('id', id);

    if (error) {
      toast.error('Error deleting project');
    } else {
      toast.success('Project deleted successfully');
      fetchProjects();
    }
  };

  const handleMoveUp = async (index: number) => {
    if (index === 0) return;
    
    const currentProject = projects[index];
    const previousProject = projects[index - 1];
    
    const updates = [
      { id: currentProject.id, order_index: previousProject.order_index },
      { id: previousProject.id, order_index: currentProject.order_index }
    ];

    for (const update of updates) {
      const { error } = await supabase
        .from('projects')
        .update({ order_index: update.order_index })
        .eq('id', update.id);
      
      if (error) {
        toast.error('Error reordering projects');
        return;
      }
    }
    
    fetchProjects();
  };

  const handleMoveDown = async (index: number) => {
    if (index === projects.length - 1) return;
    
    const currentProject = projects[index];
    const nextProject = projects[index + 1];
    
    const updates = [
      { id: currentProject.id, order_index: nextProject.order_index },
      { id: nextProject.id, order_index: currentProject.order_index }
    ];

    for (const update of updates) {
      const { error } = await supabase
        .from('projects')
        .update({ order_index: update.order_index })
        .eq('id', update.id);
      
      if (error) {
        toast.error('Error reordering projects');
        return;
      }
    }
    
    fetchProjects();
  };

  const resetForm = () => {
    setEditing(null);
    setFormData({
      title: '',
      description: '',
      image: '',
      github_url: '',
      demo_url: '',
      tags: ''
    });
  };

  if (loading) {
    return <div className="flex justify-center"><Loader2 className="w-6 h-6 animate-spin" /></div>;
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{editing ? 'Edit Project' : 'Add New Project'}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>
            </div>

            <ImageUpload
              value={formData.image || null}
              onChange={(url) => setFormData({ ...formData, image: url || '' })}
              folder="projects"
              label="Project Image"
            />

            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
                rows={3}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="github_url">GitHub URL</Label>
                <Input
                  id="github_url"
                  value={formData.github_url}
                  onChange={(e) => setFormData({ ...formData, github_url: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="demo_url">Demo URL</Label>
                <Input
                  id="demo_url"
                  value={formData.demo_url}
                  onChange={(e) => setFormData({ ...formData, demo_url: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="tags">Tags (comma separated)</Label>
              <Input
                id="tags"
                value={formData.tags}
                onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                placeholder="React, TypeScript, Node.js"
              />
            </div>

            <div className="flex gap-2">
              <Button type="submit">
                {editing ? 'Update' : <><Plus className="w-4 h-4 mr-2" /> Add</>} Project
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

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <GripVertical className="w-5 h-5 text-muted-foreground" />
            Reorder Projects
          </CardTitle>
          <p className="text-sm text-muted-foreground">Use the arrows to change the display order of your projects</p>
        </CardHeader>
        <CardContent className="space-y-2">
          {projects.map((project, index) => (
            <div 
              key={project.id} 
              className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg border"
            >
              <div className="flex flex-col gap-1">
                <Button 
                  size="icon" 
                  variant="ghost" 
                  className="h-6 w-6"
                  onClick={() => handleMoveUp(index)}
                  disabled={index === 0}
                >
                  <ChevronUp className="w-4 h-4" />
                </Button>
                <Button 
                  size="icon" 
                  variant="ghost" 
                  className="h-6 w-6"
                  onClick={() => handleMoveDown(index)}
                  disabled={index === projects.length - 1}
                >
                  <ChevronDown className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-muted-foreground bg-background px-2 py-0.5 rounded">
                    #{index + 1}
                  </span>
                  <h4 className="font-medium truncate">{project.title}</h4>
                </div>
                <p className="text-sm text-muted-foreground truncate">{project.description}</p>
              </div>
              
              <div className="flex gap-2 shrink-0">
                <Button size="sm" variant="outline" onClick={() => handleEdit(project)}>
                  <Edit className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="destructive" onClick={() => handleDelete(project.id)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

export default ProjectsManager;
