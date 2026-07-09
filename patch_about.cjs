const fs = require('fs');
let code = fs.readFileSync('src/About.tsx', 'utf8');
code = `import React from 'react';

export default function About({ setRoute }: { setRoute: (r: string) => void }) {
  return (
    <div style={{ minHeight: '100vh', width: '100%' }}>
      <div className="frame">
        <div className="frame__title-wrap flex items-center gap-4">
          <img src="https://i.ibb.co/cKgThdfz/New-Project-20.png" alt="Logo" className="w-10 h-10 object-contain" /><div><h1 className="frame__title m-0">Yash Borane</h1>
          <p className="frame__tagline m-0">Graphic Designer</p></div>
        </div>
        <nav className="frame__links">
          <a href="#" onClick={(e) => { e.preventDefault(); setRoute('work'); }}>Work</a>
          <a href="#" onClick={(e) => { e.preventDefault(); setRoute('about'); }}>About</a>
          <a href="#" onClick={(e) => { e.preventDefault(); setRoute('contact'); }}>Contact</a>
        </nav>
      </div>
      <div className="w-full pt-20">
        <img 
          src="https://i.ibb.co/Kpx92qmb/psd.png" 
          alt="Yash Borane - Graphic Designer" 
          className="w-full h-auto object-cover"
        />
      </div>
      <div className="max-w-5xl mx-auto px-6 pt-16 pb-20">
        <div className="flex flex-col gap-8">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter mb-4" style={{ fontFamily: 'quiche-sans, sans-serif' }}>
              Creative Vision. <br/> Technical Precision.
            </h2>
            <p className="text-lg opacity-80 leading-relaxed font-sans max-w-3xl">
              Hello, I'm Yash Borane. I specialize in crafting visually striking, deeply conceptual graphic designs that communicate ideas clearly and powerfully. With a keen eye for typography, color theory, and spatial balance, I bring concepts to life through digital and print mediums.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-8">
            <div>
              <h3 className="text-2xl font-bold uppercase tracking-tight mb-4" style={{ fontFamily: 'quiche-sans, sans-serif' }}>Core Expertise</h3>
              <ul className="space-y-2 opacity-80 font-sans">
                <li>&mdash; Brand Identity & Logo Design</li>
                <li>&mdash; Poster & Editorial Layouts</li>
                <li>&mdash; Digital Art & Surreal Composition</li>
                <li>&mdash; Typography & Kinetic Motion</li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-bold uppercase tracking-tight mb-4" style={{ fontFamily: 'quiche-sans, sans-serif' }}>Tools of the Trade</h3>
              <div className="flex flex-wrap gap-3 font-sans">
                <span className="px-4 py-2 border border-black rounded-full text-sm font-medium border-current">Adobe Photoshop</span>
                <span className="px-4 py-2 border border-black rounded-full text-sm font-medium border-current">Adobe Illustrator</span>
                <span className="px-4 py-2 border border-black rounded-full text-sm font-medium border-current">Adobe InDesign</span>
                <span className="px-4 py-2 border border-black rounded-full text-sm font-medium border-current">Figma</span>
                <span className="px-4 py-2 border border-black rounded-full text-sm font-medium border-current">Midjourney / AI</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
`;
fs.writeFileSync('src/About.tsx', code);
