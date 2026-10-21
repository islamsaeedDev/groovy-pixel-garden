import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Github, ExternalLink, Eye } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { fallbackProjects } from '@/lib/fallbackData';

type Project = {
  id: string;
  title: string;
  description: string;
  image: string | null;
  github_url: string | null;
  demo_url: string | null;
  tags: string[] | null;
  order_index: number | null;
};

const PROJECTS_PER_PAGE = 9;

const Projects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [visibleCount, setVisibleCount] = useState(PROJECTS_PER_PAGE);

  useEffect(() => {
    const fetchProjects = async () => {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('order_index', { ascending: true });

      if (error || !data || data.length === 0) {
        // Database unreachable or empty — show the saved snapshot instead
        setProjects(fallbackProjects);
      } else {
        setProjects(data);
      }
      setLoading(false);
    };

    fetchProjects();
  }, []);

  const handleLoadMore = () => {
    setLoadingMore(true);
    setTimeout(() => {
      setVisibleCount(prev => prev + PROJECTS_PER_PAGE);
      setLoadingMore(false);
    }, 300);
  };

  const visibleProjects = projects.slice(0, visibleCount);
  const hasMoreProjects = visibleCount < projects.length;

  if (loading) {
    return (
      <section id="projects" className="py-20 section-gradient-light">
        <div className="container mx-auto px-6 text-center">
          <div className="animate-pulse">Loading projects...</div>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="py-12 md:py-20 section-gradient-light">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 md:mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Featured Projects
          </h2>
          <div className="w-20 md:w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          <p className="text-base md:text-lg text-muted-foreground mt-4 md:mt-6 max-w-2xl mx-auto px-4">
            Explore some of my recent work showcasing frontend development skills
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-7xl mx-auto">
          {visibleProjects.map((project, index) => (
            <Card
              key={project.id}
              className="group overflow-hidden bg-card animate-fade-in hover:shadow-lg transition-all duration-200 hover:-translate-y-1"
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop'}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-200 group-hover:scale-105"
                />
                
                {/* Overlay Icons */}
                <div className={`absolute top-3 right-3 flex gap-2 transition-all duration-200 ${
                  hoveredProject === index ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
                }`}>
                  <Link
                    to={`/project/${project.id}`}
                    className="w-9 h-9 bg-background/90 rounded-full flex items-center justify-center hover:bg-background transition-colors"
                  >
                    <Eye className="w-4 h-4 text-foreground" />
                  </Link>
                  {project.github_url && (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 bg-background/90 rounded-full flex items-center justify-center hover:bg-background transition-colors"
                    >
                      <Github className="w-4 h-4 text-foreground" />
                    </a>
                  )}
                  {project.demo_url && (
                    <a
                      href={project.demo_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 bg-background/90 rounded-full flex items-center justify-center hover:bg-background transition-colors"
                    >
                      <ExternalLink className="w-4 h-4 text-foreground" />
                    </a>
                  )}
                </div>
              </div>

              {/* Project Content */}
              <CardContent className="p-5">
                <Link to={`/project/${project.id}`}>
                  <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                </Link>
                
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags?.map((tech) => (
                    <Badge key={tech} variant="outline" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>

                {/* View Details */}
                <Link
                  to={`/project/${project.id}`}
                  className="inline-flex items-center gap-1.5 text-primary hover:text-primary/80 transition-colors text-sm font-medium"
                >
                  <Eye className="w-4 h-4" />
                  View Details
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        {hasMoreProjects && (
          <div className="text-center mt-10 animate-fade-in">
            <Button 
              onClick={handleLoadMore} 
              disabled={loadingMore}
              variant="outline"
              className="rounded-full px-8"
            >
              {loadingMore ? 'Loading...' : `Load More (${projects.length - visibleCount} remaining)`}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;