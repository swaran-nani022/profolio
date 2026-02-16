import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Download } from "lucide-react";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });
  
  const navRef = useRef<HTMLDivElement>(null);

  const navItems = [
    { label: "Home", href: "#hero" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const updateIndicator = () => {
      const parent = navRef.current;
      if (!parent) return;
      // Index + 1 because the indicator div is the first child
      const activeElement = parent.children[activeIdx + 1] as HTMLElement;
      if (activeElement) {
        setIndicatorStyle({
          left: activeElement.offsetLeft,
          width: activeElement.offsetWidth,
        });
      }
    };

    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [activeIdx]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      const sections = navItems.map(item => document.querySelector(item.href));
      const scrollPos = window.scrollY + 200;

      sections.forEach((section, idx) => {
        if (section instanceof HTMLElement) {
          if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
            setActiveIdx(idx);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string, index: number) => {
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: "smooth"
      });
      setActiveIdx(index);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? "py-3 bg-black/20 backdrop-blur-lg" : "py-6 bg-transparent"
    }`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo */}
          <button 
            onClick={() => scrollToSection("#hero", 0)} 
            className="text-2xl font-bold tracking-tighter text-white hover:opacity-80 transition-opacity"
          >
            SWARAN<span className="text-[#22d3ee]">.</span>
          </button>

          {/* Sliding Blue Glass Nav */}
          <div className="hidden md:block">
            <div 
              ref={navRef}
              className="relative flex items-center p-1 bg-[#083344]/20 backdrop-blur-2xl border border-white/10 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.4)]"
            >
              {/* Animated Highlighter */}
              <div 
                className="absolute h-[calc(100%-8px)] transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] bg-gradient-to-r from-[#06b6d4]/20 to-[#3b82f6]/20 border border-[#22d3ee]/30 rounded-full"
                style={{
                  left: `${indicatorStyle.left}px`,
                  width: `${indicatorStyle.width}px`,
                }}
              />

              {navItems.map((item, idx) => (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.href, idx)}
                  className={`relative z-10 px-5 py-2 text-sm font-medium transition-colors duration-300 ${
                    activeIdx === idx ? "text-[#22d3ee]" : "text-slate-300 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Button
              variant="ghost"
              className="text-slate-300 hover:text-[#22d3ee] hover:bg-white/5 rounded-full"
              onClick={() => {/* logic for CV */}}
            >
              <Download className="w-4 h-4 mr-2" />
              CV
            </Button>
            <Button
              onClick={() => scrollToSection("#contact", 4)}
              className="rounded-full bg-gradient-to-r from-[#06b6d4] to-[#3b82f6] text-white hover:brightness-110 transition-all shadow-[0_0_20px_rgba(34,211,238,0.3)]"
            >
              Hire Me
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
            className="md:hidden p-2 text-[#22d3ee] bg-[#083344]/40 rounded-full border border-white/10"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        <div className={`md:hidden absolute top-24 left-6 right-6 p-2 rounded-3xl bg-[#020617]/90 backdrop-blur-3xl border border-white/10 shadow-2xl transition-all duration-500 ${
          isMobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
        }`}>
          {navItems.map((item, idx) => (
            <button
              key={item.label}
              onClick={() => scrollToSection(item.href, idx)}
              className={`w-full text-left px-5 py-4 rounded-2xl transition-all ${
                activeIdx === idx ? "bg-[#22d3ee]/10 text-[#22d3ee]" : "text-slate-400"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;