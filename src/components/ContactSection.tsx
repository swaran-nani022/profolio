import React, { useState, useEffect } from "react";
import { Github, Linkedin, Twitter, Mail, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import emailjs from "@emailjs/browser";

const ContactSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const { toast } = useToast();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsVisible(true),
      { threshold: 0.3 }
    );

    const element = document.getElementById("contact");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Validation Error",
        description: "Please fill in all fields.",
        variant: "destructive",
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }

    emailjs
      .send(
        "service_llkhwjl",
        "template_w5slwfg",
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        "_c0Mh773OI8932ekG"
      )
      .then(() => {
        toast({
          title: "Message Sent!",
          description: "Your email has been delivered successfully.",
        });
        setFormData({ name: "", email: "", message: "" });
      })
      .catch((err) => {
        console.error(err);
        toast({
          title: "Error",
          description: "Failed to send email.",
          variant: "destructive",
        });
      });
  };

  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      url: "https://github.com/swaran-nani022",
      color: "hover:text-cyber-cyan",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/swaran-nani-0977552b0/",
      color: "hover:text-cyber-blue",
    },
    {
      icon: Twitter,
      label: "Twitter",
      url: "https://twitter.com/your-handle",
      color: "hover:text-cyber-light",
    },
    {
      icon: Mail,
      label: "Email",
      url: "mailto:swaran.nani022@gmail.com",
      color: "hover:text-cyber-cyan",
    },
  ];

  return (
    <section id="contact" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "animate-slide-up" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-center mb-16">
            Get In <span className="gradient-text">Touch</span>
          </h2>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Contact Info */}
            <div className="space-y-8 text-center md:text-left">
              <div>
                <h3 className="text-2xl font-heading font-bold text-cyber-cyan mb-4">
                  Let’s Build Something Impactful
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  I’m open to software engineering internships, freelance collaborations, and tech
                  communities. If you have an idea, opportunity, or question, feel free to reach
                  out.
                </p>
                <p className="text-muted-foreground">
                  I usually respond within a day. Looking forward to connecting!
                </p>
              </div>

              <div className="flex flex-col items-center md:items-start">
                <h4 className="text-lg font-semibold text-cyber-light mb-4">
                  Connect With Me
                </h4>
                <div className="flex gap-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-3 glass-card rounded-full transition-all duration-300 hover:scale-110 hover-glow ${social.color}`}
                      aria-label={social.label}
                    >
                      <social.icon className="w-6 h-6" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="glass-card p-4 text-center">
                  <div className="text-2xl font-bold text-cyber-cyan">&lt;24h</div>
                  <div className="text-sm text-muted-foreground">Typical Response Time</div>
                </div>
                <div className="glass-card p-4 text-center">
                  <div className="text-2xl font-bold text-cyber-blue">1</div>
                  <div className="text-sm text-muted-foreground">Industrial Training</div>
                </div>
                <div className="glass-card p-4 text-center">
                  <div className="text-2xl font-bold text-cyber-light">10+</div>
                  <div className="text-sm text-muted-foreground">
                    Academic & Personal Projects
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="glass-card p-8 pointer-events-auto">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-cyber-light mb-2 text-left">
                    Name *
                  </label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-cyber-light mb-2 text-left">
                    Email *
                  </label>
                  <input
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-cyber-light mb-2 text-left">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full rounded-md border border-input bg-background/50 px-3 py-2 min-h-[120px]"
                    placeholder="Tell me about your project or just say hello!"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center rounded-md bg-cyber-cyan px-4 py-2 text-sm font-medium text-black hover:bg-cyber-blue hover-glow"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;