import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";

const ProjectsSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    const element = document.getElementById("projects");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      title: "Smart Building Inspection System",
      description:
        "Full‑stack AI platform that uses computer vision to detect structural damage and streamline inspection workflows, helping cut manual inspection effort and costs.",
      image:
        "https://raw.githubusercontent.com/swaran-nani022/images/main/Screenshot%202026-02-08%20213259.png",
      techStack: ["Python", "Flask", "YOLO", "MongoDB", "REST APIs", "Firebase Auth"],
      liveUrl: "https://smartbuild-six.vercel.app/",
      githubUrl: "https://github.com/swaran-nani022/smartbuild.git",
      featured: true,
    },
    {
      title: "Travel Diaries – MERN Web App",
      description:
        "Travel journaling platform with secure CRUD operations, mood‑based trip suggestions, and hotel information to help users log and explore travel experiences.",
      image:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600&h=400&fit=crop",
      techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT/Auth"],
      liveUrl: "https://travel-diaries-sigma.vercel.app/login",
      githubUrl: "https://github.com/swaran-nani022/travel_diaries.git",
      featured: true,
    },
    {
      title: "Locate My Professor",
      description:
        "Campus web app that shows real‑time faculty location and availability using Google Maps and Firebase, reducing time spent searching for professors.",
      image:
        "https://raw.githubusercontent.com/swaran-nani022/images/main/Screenshot%202026-02-08%20214651.png",
      techStack: ["React.js", "Firebase Firestore", "Google Maps API", "Node.js", "CSS"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false,
    },
    {
      title: "RFID Lab Attendance System",
      description:
        "Embedded system that automates lab attendance with RFID and an ESP module, writing logs to Excel and reducing manual tracking work.",
      image:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=400&fit=crop",
      techStack: ["C", "Arduino", "ESP Module", "Python"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false,
    },
    {
      title: "Xkernal Club Website & Registration",
      description:
        "Production‑style club website and event registration system for GRIET’s Xkernal club, supporting real‑time updates and managing participant data.",
      image:
        "https://raw.githubusercontent.com/swaran-nani022/images/main/Screenshot%202026-02-08%20214945.png",
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB Atlas", "REST APIs"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false,
    },
    {
      title: "Mini Projects & Experiments",
      description:
        "Smaller experiments in web, data, and AI, including Generative AI APIs, basic Android apps, and UI prototypes to explore new tools and ideas.",
      image:
        "https://assets.skyfilabs.com/images/blog/cse-mini-projects.webp",
      techStack: ["Python", "Java", "Android (Basics)", "APIs"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false,
    },
  ];

  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "animate-slide-up" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Featured <span className="gradient-text">Projects</span>
          </h2>

          <div className="grid gap-8">
            {/* Featured Projects - Large Cards */}
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {projects
                .filter((p) => p.featured)
                .map((project, index) => (
                  <div
                    key={project.title}
                    className={`group glass-card overflow-hidden tech-border hover-glow transition-all duration-500 hover:scale-[1.02] ${
                      isVisible ? "animate-fade-in" : "opacity-0"
                    }`}
                    style={{ animationDelay: `${index * 0.2}s` }}
                  >
                    {/* Project Image */}
                    <div className="relative overflow-hidden h-64">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 lg:via-transparent to-transparent" />

                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-gradient-cyber opacity-0 group-hover:opacity-20 transition-opacity duration-300" />

                      {/* Action Buttons - Visible on mobile, hover on desktop */}
                      <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-100 lg:opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <Button
                          variant="hero"
                          size="sm"
                          className="backdrop-blur-md"
                          asChild
                        >
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => project.liveUrl === "#" && e.preventDefault()}
                          >
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Live Demo
                          </a>
                        </Button>
                        <Button
                          variant="outline-glow"
                          size="sm"
                          className="backdrop-blur-md bg-black/50 hover:bg-black/80"
                          asChild
                        >
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => project.githubUrl === "#" && e.preventDefault()}
                          >
                            <Github className="w-4 h-4 mr-2" />
                            Code
                          </a>
                        </Button>
                      </div>
                    </div>

                    {/* Project Info */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-cyber-cyan mb-3">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground mb-4 leading-relaxed">
                        {project.description}
                      </p>

                      {/* Tech Stack */}
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech) => (
                          <Badge key={tech} variant="cyber" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
            </div>

            {/* Regular Projects - Smaller Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {projects
                .filter((p) => !p.featured)
                .map((project, index) => (
                  <div
                    key={project.title}
                    className={`group glass-card overflow-hidden tech-border hover-glow transition-all duration-500 hover:scale-105 ${
                      isVisible ? "animate-fade-in" : "opacity-0"
                    }`}
                    style={{ animationDelay: `${(index + 2) * 0.1}s` }}
                  >
                    {/* Project Image */}
                    <div className="relative overflow-hidden h-48">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 lg:via-transparent to-transparent" />

                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-gradient-cyber opacity-0 group-hover:opacity-20 transition-opacity duration-300" />

                      {/* Action Buttons - Visible on mobile, hover on desktop */}
                      <div className="absolute inset-0 flex items-center justify-center gap-2 opacity-100 lg:opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <Button
                          variant="hero"
                          size="sm"
                          className="backdrop-blur-md text-xs px-3 py-1"
                          asChild
                        >
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => project.liveUrl === "#" && e.preventDefault()}
                          >
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </Button>
                        <Button
                          variant="outline-glow"
                          size="sm"
                          className="backdrop-blur-md text-xs px-3 py-1 bg-black/50 hover:bg-black/80"
                          asChild
                        >
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => project.githubUrl === "#" && e.preventDefault()}
                          >
                            <Github className="w-3 h-3" />
                          </a>
                        </Button>
                      </div>
                    </div>

                    {/* Project Info */}
                    <div className="p-4">
                      <h3 className="text-lg font-bold text-cyber-cyan mb-2">
                        {project.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                        {project.description}
                      </p>

                      {/* Tech Stack */}
                      <div className="flex flex-wrap gap-1">
                        {project.techStack.slice(0, 3).map((tech) => (
                          <Badge key={tech} variant="cyber" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                        {project.techStack.length > 3 && (
                          <Badge variant="outline" className="text-xs border-cyber-cyan text-cyber-light">
                            +{project.techStack.length - 3}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;