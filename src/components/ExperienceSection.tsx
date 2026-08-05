import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, MapPin } from "lucide-react";

const ExperienceSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById("experience");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const experiences = [
    {
      role: "Industrial Trainee – IT Department",
      company: "Singareni Collieries Company Limited (SCCL)",
      location: "Godavarikhani, Telangana",
      period: "Dec 2023 – May 2024",
      description:
        "Completed 6‑month industrial training in the IT department, gaining exposure to enterprise systems, networking, and SAP‑based data workflows.",
      achievements: [
        "Assisted in SAP‑based data management and day‑to‑day IT operations.",
        "Supported network analysis, connectivity setup, and infrastructure troubleshooting.",
        "Observed real‑world software deployment and maintenance processes in a large organization.",
      ],
      technologies: ["SAP (exposure)", "Networking Fundamentals", "Windows", "Basic Linux"],
    },
    {
      role: "Lead – Web Development Domain",
      company: "Xkernal Club, GRIET",
      location: "Hyderabad, Telangana",
      period: "2024 – Present",
      description:
        "Lead web development initiatives for the college tech club, focusing on real‑time web applications and event platforms.",
      achievements: [
        "Mentored juniors on React, Node.js, and Git, improving project code quality and collaboration.",
        "Contributed to building production‑style club websites and event registration systems.",
        "Helped organize technical events and hackathons, coordinating the web and tech stack.",
      ],
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Git", "GitHub"],
    },
  ];

  return (
    <section id="experience" className="py-20 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "animate-slide-up" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Professional <span className="gradient-text">Experience</span>
          </h2>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-cyber transform md:-translate-x-0.5" />

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div
                  key={`${exp.company}-${exp.role}`}
                  className={`relative flex flex-col md:flex-row gap-8 md:gap-12 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  } ${isVisible ? "animate-fade-in" : "opacity-0"}`}
                  style={{ animationDelay: `${index * 0.3}s` }}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-6 md:left-1/2 w-4 h-4 bg-cyber-cyan rounded-full border-4 border-background transform -translate-x-2 md:-translate-x-2 glow-primary mt-6 md:mt-0" />

                  {/* Content Card */}
                  <div
                    className={`flex-1 ml-14 md:ml-0 ${
                      index % 2 === 0 ? "md:pr-12" : "md:pl-12"
                    }`}
                  >
                    <div className="glass-card p-5 md:p-6 tech-border hover-glow transition-all duration-500 hover:scale-[1.02]">
                      {/* Header */}
                      <div className="mb-4">
                        <h3 className="text-xl font-bold text-cyber-cyan mb-1">{exp.role}</h3>
                        <h4 className="text-lg font-semibold text-foreground mb-2">
                          {exp.company}
                        </h4>

                        <div className="flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <CalendarDays className="w-4 h-4" />
                            <span>{exp.period}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            <span>{exp.location}</span>
                          </div>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-sm md:text-base text-muted-foreground mb-4 leading-relaxed">
                        {exp.description}
                      </p>

                      {/* Achievements */}
                      <div className="mb-4">
                        <h5 className="text-sm font-semibold text-cyber-light mb-2">
                          Key Achievements:
                        </h5>
                        <ul className="space-y-1">
                          {exp.achievements.map((achievement, i) => (
                            <li
                              key={i}
                              className="text-sm text-muted-foreground flex items-start gap-2"
                            >
                              <span className="w-1.5 h-1.5 bg-cyber-cyan rounded-full mt-2 flex-shrink-0" />
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technologies */}
                      <div>
                        <h5 className="text-sm font-semibold text-cyber-light mb-2">
                          Technologies Used:
                        </h5>
                        <div className="flex flex-wrap gap-2">
                          {exp.technologies.map((tech) => (
                            <Badge key={tech} variant="cyber" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;