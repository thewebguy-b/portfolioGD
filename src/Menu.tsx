import React, { useState, useEffect } from 'react';

export default function Menu({ setRoute, currentRoute }: { setRoute: (r: string) => void, currentRoute: string }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const navItems = [
    { name: 'Work', route: 'work' },
    { name: 'About', route: 'about' },
    { name: 'Contact', route: 'contact' },
  ];

  return (
    <>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="relative z-[2000] w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white/10 transition-colors ml-auto"
        aria-label="Toggle menu"
      >
        <div className="flex flex-col items-end justify-center w-5 h-4">
          <span 
            className={`block h-[2px] bg-white transition-all duration-300 ease-out absolute origin-center ${isOpen ? 'w-5 rotate-45' : 'w-5 -translate-y-1.5'}`}
          />
          <span 
            className={`block h-[2px] bg-white transition-all duration-300 ease-out absolute origin-center ${isOpen ? 'w-0 opacity-0' : 'w-3'}`}
          />
          <span 
            className={`block h-[2px] bg-white transition-all duration-300 ease-out absolute origin-center ${isOpen ? 'w-5 -rotate-45' : 'w-4 translate-y-1.5'}`}
          />
        </div>
      </button>

      {/* Fullscreen Overlay */}
      <div 
        className={`fixed inset-0 bg-[#0a0a0a] z-[1999] flex items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
        style={{
          clipPath: isOpen ? 'circle(150% at calc(100% - 3rem) 3rem)' : 'circle(0% at calc(100% - 3rem) 3rem)'
        }}
      >
        <div className="absolute inset-0 opacity-5 bg-[url('https://i.ibb.co/cKgThdfz/New-Project-20.png')] bg-repeat bg-[length:100px_100px]"></div>
        
        <div className="relative flex flex-col items-center gap-6 md:gap-10">
          {navItems.map((item, index) => (
            <div key={item.route} className="overflow-hidden">
              <button
                onClick={() => {
                  setIsOpen(false);
                  setTimeout(() => setRoute(item.route), 600);
                }}
                className={`group relative text-6xl md:text-8xl font-bold uppercase tracking-tighter transition-all duration-500 ease-out ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}
                style={{ 
                  fontFamily: 'quiche-sans, sans-serif',
                  transitionDelay: isOpen ? `${0.1 + index * 0.1}s` : '0s'
                }}
              >
                <span className={`relative z-10 ${currentRoute === item.route ? 'text-[#D60001]' : 'text-white group-hover:text-[#D60001] transition-colors duration-300'}`}>
                  {item.name}
                </span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
