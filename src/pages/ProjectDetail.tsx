
import { useParams, Link } from 'react-router-dom';
import { Github, ExternalLink, ArrowLeft, Calendar, Users, Code } from 'lucide-react';

const ProjectDetail = () => {
  const { id } = useParams();

  const projects = [
    {
      id: "ecommerce-dashboard",
      title: "E-Commerce Dashboard",
      description: "A comprehensive admin dashboard for managing online store operations with real-time analytics and inventory management.",
      longDescription: "This project is a full-featured e-commerce admin dashboard built with modern React technologies. It provides store owners with comprehensive tools to manage their online business operations, including real-time sales analytics, inventory tracking, customer management, and order processing. The dashboard features an intuitive interface with interactive charts, data visualization, and responsive design that works seamlessly across all devices.",
      technologies: ["React", "TypeScript", "Redux", "Chart.js", "Tailwind CSS", "Node.js"],
      mainImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
      images: [
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1543286386-713bdd548da4?w=800&h=600&fit=crop"
      ],
      github: "https://github.com/islamsaeed",
      demo: "https://demo-ecommerce.com",
      category: "Web App",
      color: "from-blue-500 to-purple-600",
      duration: "3 months",
      team: "Solo Project",
      features: [
        "Real-time sales analytics and reporting",
        "Inventory management with low stock alerts",
        "Customer relationship management (CRM)",
        "Order processing and tracking system",
        "Product catalog management",
        "Revenue forecasting and trends analysis"
      ]
    },
    {
      id: "task-management",
      title: "Task Management System",
      description: "Collaborative project management tool with drag-and-drop functionality, team collaboration features, and progress tracking.",
      longDescription: "A sophisticated project management application designed for teams to collaborate effectively. The system includes advanced features like drag-and-drop task organization, real-time collaboration, progress tracking, and team communication tools. Built with modern web technologies to ensure smooth performance and excellent user experience.",
      technologies: ["React", "Node.js", "MongoDB", "Socket.io", "Express", "JWT"],
      mainImage: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop",
      images: [
        "https://images.unsplash.com/photo-1587560699334-cc4ff634909a?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop"
      ],
      github: "https://github.com/islamsaeed",
      demo: "https://demo-taskmanager.com",
      category: "Web App",
      color: "from-green-500 to-teal-600",
      duration: "4 months",
      team: "Team of 3",
      features: [
        "Drag-and-drop task organization",
        "Real-time team collaboration",
        "Progress tracking and reporting",
        "Time tracking and productivity metrics",
        "File sharing and document management",
        "Team communication and notifications"
      ]
    },
    {
      id: "weather-app",
      title: "Weather Forecast App",
      description: "Modern weather application with location-based forecasts, interactive maps, and detailed weather analytics.",
      longDescription: "A comprehensive weather forecasting application that provides accurate weather information with beautiful visualizations. The app features location-based forecasts, interactive weather maps, detailed analytics, and a clean, intuitive interface that makes checking the weather a delightful experience.",
      technologies: ["React", "API Integration", "CSS3", "Geolocation", "Charts.js"],
      mainImage: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800&h=600&fit=crop",
      images: [
        "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1601134467661-3d55c044dee6?w=800&h=600&fit=crop"
      ],
      github: "https://github.com/islamsaeed",
      demo: "https://demo-weather.com",
      category: "Mobile App",
      color: "from-orange-500 to-red-600",
      duration: "2 months",
      team: "Solo Project",
      features: [
        "Location-based weather forecasts",
        "Interactive weather maps",
        "7-day weather predictions",
        "Weather alerts and notifications",
        "Historical weather data",
        "Beautiful weather animations"
      ]
    },
    {
      id: "restaurant-website",
      title: "Restaurant Website",
      description: "Responsive restaurant website with online reservation system, menu showcase, and customer review management.",
      longDescription: "A complete restaurant website solution featuring online reservations, menu showcase, customer reviews, and restaurant information. The website is fully responsive and optimized for both desktop and mobile users, providing an excellent dining experience from browsing to booking.",
      technologies: ["React", "Bootstrap", "PHP", "MySQL", "Stripe API"],
      mainImage: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop",
      images: [
        "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop"
      ],
      github: "https://github.com/islamsaeed",
      demo: "https://demo-restaurant.com",
      category: "Website",
      color: "from-purple-500 to-pink-600",
      duration: "2.5 months",
      team: "Solo Project",
      features: [
        "Online reservation system",
        "Interactive menu showcase",
        "Customer review management",
        "Photo gallery and virtual tour",
        "Contact and location information",
        "Social media integration"
      ]
    }
  ];

  const project = projects.find(p => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Project Not Found</h1>
          <Link to="/" className="text-portfolio-primary hover:underline">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 page-transition">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-gray-600 hover:text-portfolio-primary transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Portfolio
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <div className={`bg-gradient-to-r ${project.color} text-white py-20`}>
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">{project.title}</h1>
            <p className="text-xl mb-8 opacity-90">{project.description}</p>
            <div className="flex justify-center gap-4">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 px-6 py-3 rounded-full transition-all duration-300"
              >
                <Github className="w-5 h-5" />
                View Code
              </a>
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-gray-800 hover:bg-gray-100 px-6 py-3 rounded-full transition-all duration-300"
              >
                <ExternalLink className="w-5 h-5" />
                Live Demo
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-16">
        <div className="max-w-6xl mx-auto">
          {/* Project Info */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center gap-3 mb-3">
                <Calendar className="w-5 h-5 text-portfolio-primary" />
                <h3 className="font-semibold text-gray-800">Duration</h3>
              </div>
              <p className="text-gray-600">{project.duration}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center gap-3 mb-3">
                <Users className="w-5 h-5 text-portfolio-primary" />
                <h3 className="font-semibold text-gray-800">Team</h3>
              </div>
              <p className="text-gray-600">{project.team}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center gap-3 mb-3">
                <Code className="w-5 h-5 text-portfolio-primary" />
                <h3 className="font-semibold text-gray-800">Category</h3>
              </div>
              <p className="text-gray-600">{project.category}</p>
            </div>
          </div>

          {/* Main Image */}
          <div className="mb-16">
            <img
              src={project.mainImage}
              alt={project.title}
              className="w-full h-96 object-cover rounded-2xl shadow-lg"
            />
          </div>

          {/* Description and Features */}
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">About This Project</h2>
              <p className="text-gray-600 leading-relaxed mb-8">{project.longDescription}</p>
              
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Technologies Used</h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-6">Key Features</h3>
              <ul className="space-y-3">
                {project.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-portfolio-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Image Gallery */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Project Gallery</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {project.images.map((image, index) => (
                <div key={index} className="group cursor-pointer">
                  <img
                    src={image}
                    alt={`${project.title} screenshot ${index + 1}`}
                    className="w-full h-64 object-cover rounded-xl shadow-lg group-hover:shadow-xl transition-all duration-300 transform group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center bg-white p-12 rounded-2xl shadow-lg">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Interested in This Project?</h2>
            <p className="text-gray-600 mb-8">Check out the live demo or view the source code</p>
            <div className="flex justify-center gap-4">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gray-800 text-white px-8 py-3 rounded-full hover:bg-gray-700 transition-all duration-300"
              >
                <Github className="w-5 h-5" />
                View Code
              </a>
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 bg-gradient-to-r ${project.color} text-white px-8 py-3 rounded-full hover:shadow-lg transition-all duration-300`}
              >
                <ExternalLink className="w-5 h-5" />
                Live Demo
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
