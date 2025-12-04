import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Github, ExternalLink, Eye } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const projects = [
  {
    id: "ecommerce-dashboard",
    title: "E-Commerce Dashboard",
    description: "A comprehensive admin dashboard for managing online store operations with real-time analytics.",
    technologies: ["React", "TypeScript", "Redux", "Chart.js"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop",
    github: "https://github.com/islamsaeed",
    demo: "https://demo-ecommerce.com",
    category: "Web App",
  },
  {
    id: "task-management",
    title: "Task Management System",
    description: "Collaborative project management tool with drag-and-drop and progress tracking.",
    technologies: ["React", "Node.js", "MongoDB", "Socket.io"],
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=500&h=300&fit=crop",
    github: "https://github.com/islamsaeed",
    demo: "https://demo-taskmanager.com",
    category: "Web App",
  },
  {
    id: "weather-app",
    title: "Weather Forecast App",
    description: "Modern weather application with location-based forecasts and interactive maps.",
    technologies: ["React", "API Integration", "CSS3", "Geolocation"],
    image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=500&h=300&fit=crop",
    github: "https://github.com/islamsaeed",
    demo: "https://demo-weather.com",
    category: "Mobile App",
  },
  {
    id: "restaurant-website",
    title: "Restaurant Website",
    description: "Responsive restaurant website with online reservation and menu showcase.",
    technologies: ["React", "Bootstrap", "PHP", "MySQL"],
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&h=300&fit=crop",
    github: "https://github.com/islamsaeed",
    demo: "https://demo-restaurant.com",
    category: "Website",
  }
];

const categories = ["All", "Web App", "Mobile App", "Website"];

const Projects = () => {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
    <section id="projects" className="py-20 section-gradient-light">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          <p className="text-lg text-muted-foreground mt-6 max-w-2xl mx-auto">
            Explore some of my recent work showcasing frontend development skills
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center mb-10 animate-fade-in">
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <Button
                key={category}
                onClick={() => setActiveCategory(category)}
                variant={activeCategory === category ? "default" : "outline"}
                className="rounded-full"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {filteredProjects.map((project, index) => (
            <Card
              key={project.id}
              className="group overflow-hidden bg-card animate-fade-in hover:shadow-lg transition-all duration-200 hover:-translate-y-1"
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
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
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 bg-background/90 rounded-full flex items-center justify-center hover:bg-background transition-colors"
                  >
                    <Github className="w-4 h-4 text-foreground" />
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 bg-background/90 rounded-full flex items-center justify-center hover:bg-background transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 text-foreground" />
                  </a>
                </div>
              </div>

              {/* Project Content */}
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    {project.category}
                  </Badge>
                </div>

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
                  {project.technologies.map((tech) => (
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

        {/* View More */}
        <div className="text-center mt-10 animate-fade-in">
          <Button asChild className="rounded-full px-8">
            <a href="https://github.com/islamsaeed" target="_blank" rel="noopener noreferrer">
              <Github className="w-4 h-4 mr-2" />
              View More Projects
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
