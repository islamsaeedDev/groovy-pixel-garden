
import { Mail, Phone, MapPin, Linkedin, Github, ExternalLink } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "islamsaeed891@gmail.com",
      href: "mailto:islamsaeed891@gmail.com",
      color: "from-red-400 to-pink-500"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "(+2) 01022660017",
      href: "tel:+201022660017",
      color: "from-green-400 to-emerald-500"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Cairo, Egypt",
      href: "#",
      color: "from-blue-400 to-cyan-500"
    }
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/islam-saeed2/",
      color: "bg-blue-600 hover:bg-blue-700"
    },
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com/islamsaeed",
      color: "bg-gray-800 hover:bg-gray-900"
    },
    {
      icon: ExternalLink,
      label: "Portfolio",
      href: "https://islamsaeed.cv.notify.app",
      color: "bg-purple-600 hover:bg-purple-700"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-portfolio-dark to-portfolio-light text-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Get In Touch
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-portfolio-accent to-white mx-auto rounded-full"></div>
          <p className="text-xl text-white/80 mt-6 max-w-2xl mx-auto">
            Ready to bring your ideas to life? Let's collaborate and create something amazing together.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="animate-fade-in-left">
              <h3 className="text-2xl font-bold mb-8">Contact Information</h3>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <a
                    key={index}
                    href={info.href}
                    className="block group"
                  >
                    <div className="flex items-center space-x-4 p-4 rounded-xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                      <div className={`w-12 h-12 bg-gradient-to-r ${info.color} rounded-full flex items-center justify-center group-hover:rotate-12 transition-transform duration-300`}>
                        <info.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-white/70 text-sm">{info.label}</p>
                        <p className="text-white font-medium">{info.value}</p>
                      </div>
                    </div>
                  </a>
                ))}
              </div>

              {/* Social Links */}
              <div className="mt-12">
                <h4 className="text-xl font-bold mb-6">Connect With Me</h4>
                <div className="flex space-x-4">
                  {socialLinks.map((link, index) => (
                    <a
                      key={index}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-12 h-12 ${link.color} rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 hover:rotate-12`}
                      title={link.label}
                    >
                      <link.icon className="w-6 h-6 text-white" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="animate-fade-in-right">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all duration-300">
                <h3 className="text-2xl font-bold mb-6">Let's Work Together</h3>
                <p className="text-white/80 leading-relaxed mb-8">
                  I'm always interested in new opportunities and exciting projects. 
                  Whether you have a question about my experience, want to discuss a potential 
                  collaboration, or just want to say hello, feel free to reach out!
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-portfolio-accent rounded-full"></div>
                    <span className="text-white/90">Available for freelance work</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-portfolio-accent rounded-full"></div>
                    <span className="text-white/90">Open to full-time opportunities</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-portfolio-accent rounded-full"></div>
                    <span className="text-white/90">Quick response time</span>
                  </div>
                </div>

                <div className="mt-8">
                  <a
                    href="mailto:islamsaeed891@gmail.com"
                    className="inline-flex items-center space-x-2 bg-gradient-to-r from-portfolio-accent to-white text-portfolio-dark px-6 py-3 rounded-full font-medium hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                  >
                    <Mail className="w-5 h-5" />
                    <span>Send Email</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
