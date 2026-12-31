import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar, ArrowRight } from 'lucide-react';

const SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1920&q=80",
    title: "Sigiriya Rock Fortress",
    subtitle: "Cultural Heritage",
    tagline: "Climb the majestic 8th Wonder of the World and explore ancient palaces floating in the clouds."
  },
  {
    image: "https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=1920&q=80",
    title: "Nine Arch Bridge, Ella",
    subtitle: "Misty Mountain Highlands",
    tagline: "Watch old colonial trains steam across towering arches surrounded by lush green tea plantations."
  },
  {
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80",
    title: "Southern Beach Paradises",
    subtitle: "Coastal Getaways",
    tagline: "Relax on golden sands under leaning palms and experience legendary Mirissa whale watching tours."
  }
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % SLIDES.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const scrollToSection = (id) => {
    const targetElement = document.querySelector(id);
    if (targetElement) {
      const navHeight = 80;
      const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative h-[88vh] min-h-[560px] sm:h-screen w-full overflow-hidden bg-slate-950">
      {/* Slides Container */}
      <div className="absolute inset-0 w-full h-full">
        {SLIDES.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
              idx === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            {/* Editorial contrast scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-slate-950/40 z-10"></div>
            <img
              src={slide.image}
              alt={slide.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-[6000ms]"
              style={{ transform: idx === current ? 'scale(1.0)' : 'scale(1.04)' }}
            />
          </div>
        ))}
      </div>

      {/* Desktop Slide Navigation Buttons (hidden on mobile to prevent text overlap) */}
      <button
        onClick={prevSlide}
        className="hidden sm:flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full border border-white/25 bg-slate-950/45 text-white items-center justify-center hover:bg-emerald-700 hover:border-emerald-600 transition-colors duration-200"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={nextSlide}
        className="hidden sm:flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full border border-white/25 bg-slate-950/45 text-white items-center justify-center hover:bg-emerald-700 hover:border-emerald-600 transition-colors duration-200"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className="p-2 flex items-center justify-center"
            aria-label={`Go to slide ${idx + 1}`}
          >
            <span
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === current ? 'w-7 bg-amber-400' : 'w-2 bg-white/45 hover:bg-white/75'
              }`}
            />
          </button>
        ))}
      </div>

      {/* Main Hero Content */}
      <div className="absolute inset-0 z-15 flex items-center pt-16 sm:pt-0">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl text-left">
            {SLIDES.map((slide, idx) => (
              <div
                key={idx}
                className={`transition-all duration-700 ease-out ${
                  idx === current
                    ? 'opacity-100 translate-y-0 relative'
                    : 'opacity-0 translate-y-6 absolute pointer-events-none'
                }`}
              >
                {idx === current && (
                  <>
                    <span className="inline-block text-[11px] font-semibold tracking-[0.2em] uppercase text-amber-400 mb-3">
                      {slide.subtitle}
                    </span>
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold font-display text-white tracking-tight leading-[1.1] mb-4 sm:mb-6">
                      {slide.title.split(',')[0]}
                      {slide.title.includes(',') && (
                        <span className="block text-emerald-400 text-2xl sm:text-4xl md:text-5xl mt-1.5">
                          {slide.title.split(',')[1]}
                        </span>
                      )}
                    </h1>
                    <p className="text-base sm:text-lg text-slate-200 max-w-xl mb-7 sm:mb-8 leading-relaxed">
                      {slide.tagline}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                      <button
                        onClick={() => scrollToSection('#planner')}
                        className="inline-flex items-center justify-center gap-2 px-7 min-h-[48px] rounded-lg bg-emerald-700 hover:bg-emerald-600 border border-emerald-500/40 text-white font-semibold transition-colors duration-200 group"
                      >
                        <span>Plan Your Tour</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                      <button
                        onClick={() => scrollToSection('#rates')}
                        className="inline-flex items-center justify-center gap-2 px-7 min-h-[48px] rounded-lg bg-slate-950/75 hover:bg-slate-900 border border-white/20 text-white font-semibold transition-colors duration-200"
                      >
                        <Calendar className="w-4 h-4 text-amber-400" />
                        <span>Airport Transfers</span>
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
