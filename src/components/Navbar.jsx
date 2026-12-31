import { useState, useEffect } from 'react';
import { Menu, X, PhoneCall } from 'lucide-react';
import { DRIVER_CONTACT, DRIVER_CONTACT_DISPLAY } from '../utils/pricing';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Our Fleet', href: '#fleet' },
    { name: 'Airport Rates', href: '#rates' },
    { name: 'Tour Planner', href: '#planner' },
    { name: 'Reviews', href: '#reviews' },
  ];

  const whatsappUrl = `https://wa.me/${DRIVER_CONTACT}?text=${encodeURIComponent(`Hello Premier Lanka Tours! I'm interested in booking a private vehicle in Sri Lanka. (Reached via ${DRIVER_CONTACT_DISPLAY})`)}`;

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const navHeight = 80; // height of navbar
      const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-950/95 backdrop-blur-md border-b border-slate-800/80 py-3'
          : 'bg-gradient-to-b from-slate-950/75 to-transparent py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          {/* Logo */}
          <a href="#home" onClick={(e) => handleLinkClick(e, '#home')} className="flex items-center gap-2.5 group min-h-[44px]">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-emerald-700 border border-emerald-600/60 flex items-center justify-center shrink-0">
              <span className="text-white font-bold text-xs sm:text-sm tracking-tight">PLT</span>
            </div>
            <div>
              <span className="text-base sm:text-lg font-bold text-white tracking-wide block leading-none font-display">
                PREMIER LANKA TOURS
              </span>
              <span className="text-[10px] text-amber-400/90 font-medium tracking-[0.16em] uppercase mt-0.5 block">
                Private Chauffeur Tours
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-sm font-medium text-slate-200 hover:text-amber-400 transition-colors duration-200 py-2"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* WhatsApp CTA */}
          <div className="hidden md:block">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 min-h-[44px] rounded-lg bg-emerald-700 hover:bg-emerald-600 border border-emerald-500/40 text-white text-sm font-semibold transition-colors duration-200"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-200 hover:text-white min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border border-slate-800/80 bg-slate-900/60"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-slate-950 border-b border-slate-800 transition-all duration-200 ${
          isOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-2 invisible pointer-events-none'
        }`}
      >
        <div className="px-4 py-4 flex flex-col divide-y divide-slate-900">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-base font-medium text-slate-200 hover:text-amber-400 min-h-[48px] flex items-center transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 pb-1">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="w-full min-h-[48px] flex items-center justify-center gap-2 px-5 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white font-semibold transition-colors"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
