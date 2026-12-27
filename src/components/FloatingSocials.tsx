import { Github, Linkedin, Mail, Twitter } from "lucide-react";

const FloatingSocials = () => {
  const socials = [
    { icon: Github, href: "http://github.com/islamsaeedDev", label: "GitHub" },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/islam--saeed",
      label: "LinkedIn",
    },
    // { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
    { icon: Mail, href: "mailto:eslamsaeed892@gmail.com", label: "Email" },
  ];

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-4">
      {socials.map((social, index) => (
        <a
          key={index}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.label}
          className="group relative p-3 bg-background/80 backdrop-blur-sm border border-border rounded-full hover:bg-primary hover:border-primary transition-all duration-300 hover:scale-110 shadow-lg"
        >
          <social.icon className="w-5 h-5 text-foreground group-hover:text-primary-foreground transition-colors" />
          <span className="absolute right-full mr-3 px-3 py-1 bg-background border border-border rounded-md text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            {social.label}
          </span>
        </a>
      ))}
    </div>
  );
};

export default FloatingSocials;
