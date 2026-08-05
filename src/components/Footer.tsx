import { Github, Linkedin, Twitter, Mail, Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, label: "GitHub", url: "https://github.com/swaran-nani022" },
    { icon: Linkedin, label: "LinkedIn", url: "https://www.linkedin.com/in/swaran-nani-0977552b0/" },
    { icon: Twitter, label: "Twitter", url: "https://twitter.com/your-handle" },
    { icon: Mail, label: "Email", url: "mailto:swaran.nani022@gmail.com" },
  ];

  const quickLinks = [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-background border-t border-border/30">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8 text-center md:text-left">
          {/* Brand */}
          <div className="space-y-4 flex flex-col items-center md:items-start">
            <h3 className="text-2xl font-bold gradient-text">Swaran.dev</h3>
            <p className="text-muted-foreground text-sm md:text-base max-w-sm">
              Aspiring Software Developer and 3rd‑year CSE (Data Science) student, building
              full‑stack and AI‑powered applications.
            </p>
            <div className="flex justify-center md:justify-start space-x-4 w-full">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 glass-card rounded-full transition-all duration-300 hover:scale-110 hover-glow hover:text-cyber-cyan"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-cyber-light">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-muted-foreground hover:text-cyber-cyan transition-colors duration-300 text-sm md:text-base"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-cyber-light">Let's Connect</h4>
            <div className="space-y-2 text-sm md:text-base">
              <p className="text-muted-foreground break-words">📧 swaran.nani022@gmail.com</p>
              <p className="text-muted-foreground">📍 Hyderabad, Telangana, India</p>
              <p className="text-muted-foreground">
                🌐 Open to software engineering internships and remote opportunities
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/30">
          <div className="flex flex-col items-center justify-center space-y-4">
            <p className="text-sm text-muted-foreground flex items-center gap-1">
              Created by Swaran © {currentYear}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;