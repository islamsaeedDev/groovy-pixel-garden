import { useState, useEffect } from 'react';
import { useAuth } from '@clerk/clerk-react';
import { apiRequest, type Project } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { Plus, Loader2, GripVertical } from 'lucide-react';
import ImageUpload from './ImageUpload';
import SortableProjectItem from './SortableProjectItem';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';

const ProjectsManager = () => {
  const { getToken } = useAuth();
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

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const data = await apiRequest<Project[]>('/api/projects');
      setProjects(data || []);
    } catch {
      toast.error('Error fetching projects');
    }
    setLoading(false);
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = projects.findIndex((p) => p.id === active.id);
      const newIndex = projects.findIndex((p) => p.id === over.id);

      const newProjects = arrayMove(projects, oldIndex, newIndex);
      setProjects(newProjects);

      const items = newProjects.map((project, index) => ({
        id: project.id,
        order_index: index,
      }));

      try {
        const token = await getToken();
        await apiRequest('/api/projects', {
          method: 'POST',
          token,
          body: JSON.stringify({ action: 'reorder', items }),
        });
        toast.success('Order updated');
      } catch {
        toast.error('Error saving order');
        fetchProjects();
      }
    }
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

    try {
      const token = await getToken();
      if (editing) {
        await apiRequest<Project>(`/api/projects?id=${encodeURIComponent(editing)}`, {
          method: 'PUT',
          token,
          body: JSON.stringify(projectData),
        });
        toast.success('Project updated successfully');
      } else {
        await apiRequest<Project>('/api/projects', {
          method: 'POST',
          token,
          body: JSON.stringify({ ...projectData, order_index: projects.length }),
        });
        toast.success('Project created successfully');
      }
      resetForm();
      fetchProjects();
    } catch {
      toast.error(editing ? 'Error updating project' : 'Error creating project');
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

    try {
      const token = await getToken();
      await apiRequest(`/api/projects?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
        token,
      });
      toast.success('Project deleted successfully');
      fetchProjects();
    } catch {
      toast.error('Error deleting project');
    }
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
          <p className="text-sm text-muted-foreground">Drag and drop to change the display order</p>
        </CardHeader>
        <CardContent className="space-y-2">
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={projects.map((p) => p.id)}
              strategy={verticalListSortingStrategy}
            >
              {projects.map((project, index) => (
                <SortableProjectItem
                  key={project.id}
                  project={project}
                  index={index}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}
            </SortableContext>
          </DndContext>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProjectsManager;
