import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Code2, Database, Globe, Cloud, Brain } from "lucide-react";
import profileImage from "@/assets/profile.jpg";

const AboutSection = () => {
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

    const element = document.getElementById("about");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const skills = [
    { name: "Frontend", icon: Globe, techs: ["React.js", "Basic Angular", "TypeScript", "CSS"] },
    { name: "Backend", icon: Database, techs: ["Node.js", "Express.js", "Flask", "REST APIs"] },
    { name: "Databases", icon: Cloud, techs: ["MySQL", "MongoDB", "Firebase Firestore"] },
    { name: "AI & Data", icon: Brain, techs: ["Python", "YOLO", "Generative AI", "Data Structures"] },
    { name: "Languages", icon: Code2, techs: ["Python", "Java", "JavaScript", "C"] },
  ];

  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "animate-slide-up" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-7">
            About <span className="gradient-text">Me</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            {/* Profile Image */}
            <div className="flex justify-center md:justify-start order-first md:order-none">
              <div className="relative md:ml-10 lg:ml-20">
                <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-primary/30 hover-glow transition-all duration-500 hover:scale-105">
                  <img
                    src={profileImage}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute inset-0 rounded-full bg-gradient-cyber opacity-0 hover:opacity-20 transition-opacity duration-300" />
              </div>
            </div>

            {/* About Text */}
            <div className="space-y-6 text-center md:text-left">
              <h3 className="text-2xl font-bold text-cyber-cyan">
                CSE (Data Science) Student & Aspiring Software Developer
              </h3>

              <p className="text-base md:text-lg">
                I’m a Final‑year B.Tech CSE (Data Science) student with hands‑on experience in
                AIML and full‑stack development. I enjoy building real‑world, data‑driven
                applications that combine clean REST APIs, authentication, and modern UI.
              </p>
              <p className="text-base md:text-lg">
                My work spans Python, Flask, Node.js, Express, React, and cloud tools like
                Firebase and MongoDB Atlas. I’m interested in integrating data science and
                Generative AI into scalable web applications to solve practical problems.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div
                  className={`glass-card p-6 tech-border hover-glow transition-all duration-500 ${
                    isVisible ? "animate-fade-in" : "opacity-0"
                  }`}
                >
                  <div className="text-2xl font-bold text-cyber-cyan">Standard</div>
                  <div className="text-sm text-muted-foreground">Projects & Mini‑Projects</div>
                </div>
                <div
                  className={`glass-card p-6 tech-border hover-glow transition-all duration-500 ${
                    isVisible ? "animate-fade-in" : "opacity-0"
                  }`}
                >
                  <div className="text-2xl font-bold text-cyber-blue">6 months</div>
                  <div className="text-sm text-muted-foreground">
                    Industrial Training (SCCL IT Dept.)
                  </div>
                </div>
                <div
                  className={`glass-card p-6 tech-border hover-glow transition-all duration-500 ${
                    isVisible ? "animate-fade-in" : "opacity-0"
                  }`}
                >
                  <div className="text-2xl font-bold text-cyber-light">8+</div>
                  <div className="text-sm text-muted-foreground">Technologies Used</div>
                </div>
              </div>
            </div>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {skills.map((skill, index) => (
              <div
                key={skill.name}
                className={`glass-card p-6 tech-border hover-glow transition-all duration-500 hover:scale-105 ${
                  isVisible ? "animate-fade-in" : "opacity-0"
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <skill.icon className="w-8 h-8 text-cyber-cyan" />
                  <h4 className="font-semibold text-foreground">{skill.name}</h4>
                  <div className="space-y-2">
                    {skill.techs.map((tech) => (
                      <Badge key={tech} variant="cyber" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;