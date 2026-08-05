import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import heroBackground from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      id="hero"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />

      {/* Animated particles overlay */}
      <div className="absolute inset-0 pointer-events-none hidden sm:block">
        <div className="absolute top-20 left-20 w-4 h-4 bg-cyber-cyan rounded-full animate-float opacity-60" />
        <div
          className="absolute top-40 right-32 w-3 h-3 bg-cyber-blue rounded-full animate-float opacity-80"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute bottom-32 left-40 w-2 h-2 bg-cyber-light rounded-full animate-float opacity-70"
          style={{ animationDelay: "2s" }}
        />
        <div className="absolute top-60 left-1/3 w-5 h-5 bg-cyber-cyan rounded-full animate-pulse-glow opacity-50" />
        <div
          className="absolute bottom-40 right-20 w-3 h-3 bg-cyber-blue rounded-full animate-pulse-glow opacity-60"
          style={{ animationDelay: "0.5s" }}
        />
      </div>

      {/* Content */}
      <div
        className={`relative z-10 text-center px-4 transition-all duration-1000 ${
          isVisible ? "animate-fade-in" : "opacity-0"
        }`}
      >
        <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter mb-4 drop-shadow-xl">
          <span className="gradient-text">Swaran</span>
        </h1>

        <p className="font-sans text-sm md:text-base lg:text-lg text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-400 font-bold tracking-widest uppercase mb-6">
          Final‑Year CSE (Data Science) Student & Aspiring Software Engineer
        </p>

        <p className="font-sans text-sm md:text-base lg:text-lg text-cyber-light font-light tracking-wide max-w-2xl mx-auto leading-relaxed mb-10 opacity-90">
          I build full‑stack, data‑driven applications using React, Node.js, Python, and cloud
          services, focusing on scalable systems, clean REST APIs, and practical AI integration.
        </p>

        <div className="flex gap-4 md:gap-6 justify-center flex-col sm:flex-row flex-wrap mt-2">
          <Button variant="hero" size="lg" onClick={scrollToProjects} className="hover-glow w-full sm:w-auto font-semibold tracking-wide">
            View My Work
          </Button>
          <a
            href="https://raw.githubusercontent.com/swaran-nani022/resume/main/swaranresume.pdf"
            download={"swaranresume.pdf"}
            aria-label="Download Swaran's CV"
            className="w-full sm:w-auto"
          >
            {/* <Button variant="outline-glow" size="lg" className="hover-glow w-full sm:w-auto font-semibold tracking-wide">
              Download CV
            </Button> */}
          </a>
        </div>

        {/* Scroll indicator - Centered properly for all screens */}
        {/* <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-cyber-cyan" />
        </div> */}
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/50 pointer-events-none" />
    </section>
  );
};

export default HeroSection;