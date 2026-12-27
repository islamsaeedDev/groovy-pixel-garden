import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { apiRequest } from "@/lib/api";
import { fallbackAbout, fallbackContact } from "@/lib/fallbackData";

type AboutContent = {
  id: string;
  subtitle: string | null;
  content: string;
};

type ContactInfo = {
  email: string;
  phone: string | null;
  location: string | null;
};

const About = () => {
  const [aboutContent, setAboutContent] = useState<AboutContent | null>(null);
  const [contactInfo, setContactInfo] = useState<ContactInfo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const [aboutRes, contactRes] = await Promise.allSettled([
        apiRequest<AboutContent | null>("/api/about"),
        apiRequest<ContactInfo | null>("/api/contact"),
      ]);

      setAboutContent(
        aboutRes.status === "fulfilled" && aboutRes.value
          ? aboutRes.value
          : fallbackAbout,
      );
      setContactInfo(
        contactRes.status === "fulfilled" && contactRes.value
          ? contactRes.value
          : fallbackContact,
      );
      setLoading(false);
    };

    fetchData();
  }, []);

  const highlights = [
    { title: "Experience", value: "4-5 years in IT" },
    { title: "Location", value: contactInfo?.location || "Cairo, Egypt" },
    { title: "Email", value: contactInfo?.email || "islamsaeedw@gmail.com" },
    { title: "Phone", value: contactInfo?.phone || "(+2) 01022660017" },
  ];

  if (loading) {
    return (
      <section id="about" className="py-20 bg-background">
        <div className="container mx-auto px-6 text-center">
          <div className="animate-pulse">Loading...</div>
        </div>
      </section>
    );
  }

  return (
    <section id="about" className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 md:mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              About Me
            </h2>
            <div className="w-20 md:w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-start">
            <Card className="bg-gradient-to-br from-primary to-accent border-0 text-primary-foreground animate-fade-in">
              <CardContent className="p-5 sm:p-8">
                <h3 className="text-xl sm:text-2xl font-bold mb-4">
                  {aboutContent?.subtitle || "Frontend Developer"}
                </h3>
                <p className="text-lg leading-relaxed mb-6 text-primary-foreground/90">
                  {aboutContent?.content ||
                    "I am an ambitious person looking for challenges in a creative environment to learn new things and upgrade my skills. I can work in large teams and do my best under pressure."}
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary-foreground/20 rounded-full flex items-center justify-center text-2xl">
                    🎯
                  </div>
                  <div>
                    <p className="font-semibold">Goal-Oriented</p>
                    <p className="text-sm text-primary-foreground/80">
                      Work creatively with demonstrated history
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4 animate-fade-in">
              {highlights.map((item) => (
                <Card
                  key={item.title}
                  className="bg-card hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
                >
                  <CardContent className="p-5">
                    <h4 className="text-lg font-bold text-foreground mb-1">
                      {item.title}
                    </h4>
                    <p className="text-muted-foreground">{item.value}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
