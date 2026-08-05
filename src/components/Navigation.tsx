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
      isScrolled ? "py-3 bg-black border-b border-white/5" : "py-4 md:py-6 bg-transparent"
    }`}>
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">

          {/* Brand Logo */}
          <button
            onClick={() => scrollToSection("#hero", 0)}
            className="text-xl md:text-2xl font-bold tracking-tighter text-white hover:opacity-80 transition-opacity z-50 flex items-center"
          >
            <img src="/favicon.ico" alt="Logo" className="w-6 h-6 object-contain" />
          </button>

          {/* Sliding Blue Glass Nav (Desktop) */}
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

          {/* Action Buttons (Desktop) */}
          <div className="hidden md:flex items-center gap-4">
            <Button
              variant="ghost"
              className="text-slate-300 hover:text-[#22d3ee] hover:bg-white/5 rounded-full"
              asChild
            >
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
            className="md:hidden p-2 text-[#22d3ee] bg-[#083344]/40 rounded-full border border-white/10 z-50"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        <div className={`md:hidden fixed inset-x-4 top-20 p-4 rounded-3xl bg-[#020617]/95 backdrop-blur-3xl border border-white/10 shadow-2xl transition-all duration-500 ease-in-out ${
          isMobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
        }`}>
          <div className="flex flex-col space-y-2">
            {navItems.map((item, idx) => (
              <button
                key={item.label}
                onClick={() => scrollToSection(item.href, idx)}
                className={`w-full text-left px-5 py-4 rounded-2xl transition-all font-medium ${
                  activeIdx === idx ? "bg-[#22d3ee]/10 text-[#22d3ee]" : "text-slate-300 hover:bg-white/5"
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-4 mt-2 border-t border-white/10 flex flex-col gap-3">
               <Button
                className="w-full rounded-xl bg-white/5 text-white hover:bg-white/10"
                asChild
               >
                 <a href="https://raw.githubusercontent.com/swaran-nani022/resume/main/swaranresume.pdf" download>
                    <Download className="w-4 h-4 mr-2" /> Download CV
                 </a>
               </Button>
               <Button
                onClick={() => scrollToSection("#contact", 4)}
                className="w-full rounded-xl bg-gradient-to-r from-[#06b6d4] to-[#3b82f6] text-white shadow-[0_0_15px_rgba(34,211,238,0.3)]"
              >
                Hire Me
              </Button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;