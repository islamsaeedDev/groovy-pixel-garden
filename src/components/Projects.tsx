
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Github, ExternalLink, Code, Eye } from 'lucide-react';

const Projects = () => {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const projects = [
    {
      id: "ecommerce-dashboard",
      title: "E-Commerce Dashboard",
      description: "A comprehensive admin dashboard for managing online store operations with real-time analytics and inventory management.",
      technologies: ["React", "TypeScript", "Redux", "Chart.js"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop",
      github: "https://github.com/islamsaeed",
      demo: "https://demo-ecommerce.com",
      category: "Web App",
      color: "from-blue-500 to-purple-600"
    },
    {
      id: "task-management",
      title: "Task Management System",
      description: "Collaborative project management tool with drag-and-drop functionality, team collaboration features, and progress tracking.",
      technologies: ["React", "Node.js", "MongoDB", "Socket.io"],
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=500&h=300&fit=crop",
      github: "https://github.com/islamsaeed",
      demo: "https://demo-taskmanager.com",
      category: "Web App",
      color: "from-green-500 to-teal-600"
    },
    {
      id: "weather-app",
      title: "Weather Forecast App",
      description: "Modern weather application with location-based forecasts, interactive maps, and detailed weather analytics.",
      technologies: ["React", "API Integration", "CSS3", "Geolocation"],
      image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=500&h=300&fit=crop",
      github: "https://github.com/islamsaeed",
      demo: "https://demo-weather.com",
      category: "Mobile App",
      color: "from-orange-500 to-red-600"
    },
    {
      id: "restaurant-website",
      title: "Restaurant Website",
      description: "Responsive restaurant website with online reservation system, menu showcase, and customer review management.",
      technologies: ["React", "Bootstrap", "PHP", "MySQL"],
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&h=300&fit=crop",
      github: "https://github.com/islamsaeed",
      demo: "https://demo-restaurant.com",
      category: "Website",
      color: "from-purple-500 to-pink-600"
    }
  ];

  const categories = ["All", "Web App", "Mobile App", "Website"];
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-6">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-portfolio-primary to-portfolio-accent mx-auto rounded-full"></div>
          <p className="text-xl text-gray-600 dark:text-gray-300 mt-6 max-w-2xl mx-auto">
            Explore some of my recent work and personal projects that showcase my skills in frontend development
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center mb-12">
          <div className="flex flex-wrap gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-200 hover:scale-105 ${
                  activeCategory === category
                    ? 'bg-gradient-to-r from-portfolio-primary to-portfolio-secondary text-white shadow-lg'
                    : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 shadow-md'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {filteredProjects.map((project, index) => (
            <div
              key={index}
              className="group relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg animate-fade-in hover:-translate-y-2 transition-all duration-200"
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden rounded-t-2xl">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-200 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-200"></div>
                
                {/* Overlay Icons */}
                <div className={`absolute top-4 right-4 flex gap-2 transition-all duration-200 ${
                  hoveredProject === index ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
                }`}>
                  <Link
                    to={`/project/${project.id}`}
                    className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-all duration-200 hover:scale-110"
                  >
                    <Eye className="w-5 h-5 text-gray-700" />
                  </Link>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-all duration-200 hover:scale-110"
                  >
                    <Github className="w-5 h-5 text-gray-700" />
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-all duration-200 hover:scale-110"
                  >
                    <ExternalLink className="w-5 h-5 text-gray-700" />
                  </a>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium text-white bg-gradient-to-r ${project.color}`}>
                    {project.category}
                  </span>
                  <div className="flex items-center gap-1">
                    <Code className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-500 dark:text-gray-400">{project.technologies.length} techs</span>
                  </div>
                </div>

                <Link to={`/project/${project.id}`}>
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-3 group-hover:text-portfolio-primary transition-colors duration-200 cursor-pointer">
                    {project.title}
                  </h3>
                </Link>
                
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* View Details Button */}
                <Link
                  to={`/project/${project.id}`}
                  className="inline-flex items-center gap-2 text-portfolio-primary hover:text-portfolio-secondary transition-colors duration-200 font-medium"
                >
                  <Eye className="w-4 h-4" />
                  View Details
                </Link>
              </div>

              {/* Bottom Border Animation */}
              <div className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${project.color} transition-all duration-200 ${
                hoveredProject === index ? 'w-full' : 'w-0'
              }`}></div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <a
            href="https://github.com/islamsaeed"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-portfolio-primary to-portfolio-secondary text-white px-8 py-3 rounded-full font-medium hover:shadow-lg transition-all duration-200 hover:scale-105"
          >
            <Github className="w-5 h-5" />
            <span>View More Projects</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
