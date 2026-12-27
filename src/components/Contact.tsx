import { useEffect, useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  ExternalLink,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { apiRequest } from "@/lib/api";
import { fallbackContact } from "@/lib/fallbackData";

type ContactInfo = {
  email: string;
  phone: string | null;
  location: string | null;
};

const socialLinks = [
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/islam-saeed2/",
  },
  { icon: Github, label: "GitHub", href: "https://github.com/islamsaeed" },
  {
    icon: ExternalLink,
    label: "Portfolio",
    href: "https://islamsaeed.cv.notify.app",
  },
];

const Contact = () => {
  const [contactInfo, setContactInfo] = useState<ContactInfo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContactInfo = async () => {
      try {
        const data = await apiRequest<ContactInfo | null>("/api/contact");
        setContactInfo(data ?? fallbackContact);
      } catch {
        setContactInfo(fallbackContact);
      }
      setLoading(false);
    };

    fetchContactInfo();
  }, []);

  const contactItems = [
    {
      icon: Mail,
      label: "Email",
      value: contactInfo?.email || "islamsaeed891@gmail.com",
      href: `mailto:${contactInfo?.email || "islamsaeed891@gmail.com"}`,
    },
    {
      icon: Phone,
      label: "Phone",
      value: contactInfo?.phone || "(+2) 01022660017",
      href: `tel:${contactInfo?.phone?.replace(/[^0-9+]/g, "") || "+201022660017"}`,
    },
    {
      icon: MapPin,
      label: "Location",
      value: contactInfo?.location || "Cairo, Egypt",
      href: "#",
    },
  ];

  if (loading) {
    return (
      <section
        id="contact"
        className="py-20 section-gradient-dark text-primary-foreground"
      >
        <div className="container mx-auto px-6 text-center">
          <div className="animate-pulse">Loading...</div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="contact"
      className="py-12 md:py-20 section-gradient-dark text-primary-foreground"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 md:mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Get In Touch
          </h2>
          <div className="w-20 md:w-24 h-1 bg-gradient-to-r from-portfolio-accent to-primary-foreground mx-auto rounded-full" />
          <p className="text-base sm:text-lg md:text-xl text-primary-foreground/80 mt-4 md:mt-6 max-w-2xl mx-auto px-4">
            Ready to bring your ideas to life? Let's collaborate and create
            something amazing together.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {/* Contact Information */}
          <div className="animate-fade-in space-y-6">
            <h3 className="text-2xl font-bold mb-6">Contact Information</h3>

            {contactItems.map((info, index) => (
              <a key={index} href={info.href} className="block group">
                <Card className="bg-primary-foreground/10 border-0 backdrop-blur-sm hover:bg-primary-foreground/20 transition-all duration-200 hover:scale-[1.02]">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center group-hover:rotate-6 transition-transform duration-200">
                      <info.icon className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="text-primary-foreground/70 text-sm">
                        {info.label}
                      </p>
                      <p className="text-primary-foreground font-medium">
                        {info.value}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </a>
            ))}

            {/* Social Links */}
            {/* <div className="pt-6">
              <h4 className="text-xl font-bold mb-4">Connect With Me</h4>
              <div className="flex gap-3">
                {socialLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-primary-foreground/20 hover:bg-primary rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                    title={link.label}
                  >
                    <link.icon className="w-5 h-5 text-primary-foreground" />
                  </a>
                ))}
              </div>
            </div> */}
          </div>

          {/* CTA Section */}
          <Card className="bg-primary-foreground/10 border-0 backdrop-blur-sm animate-fade-in">
            <CardContent className="p-5 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-bold mb-4 text-white">
                Let's Work Together
              </h3>
              <p className="text-sm sm:text-base text-primary-foreground/80 leading-relaxed mb-4 sm:mb-6">
                I'm always interested in new opportunities and exciting
                projects. Whether you have a question, want to discuss a
                collaboration, or just want to say hello, feel free to reach
                out!
              </p>

              <ul className="space-y-3 mb-8">
                {[
                  "Available for freelance work",
                  "Open to full-time opportunities",
                  "Quick response time",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-portfolio-accent rounded-full" />
                    <span className="text-primary-foreground/90">{item}</span>
                  </li>
                ))}
              </ul>

              <Button
                asChild
                className="bg-gradient-to-r from-portfolio-accent to-primary-foreground text-portfolio-dark hover:opacity-90 rounded-full px-6"
              >
                <a
                  href={`mailto:${contactInfo?.email || "islamsaeed891@gmail.com"}`}
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Send Email
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
