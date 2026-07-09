import React from 'react';
import Menu from './Menu.tsx';

export default function About({ setRoute }: { setRoute: (r: string) => void }) {
  return (
    <div style={{ minHeight: '100vh', width: '100%' }}>
      <div className="frame">
        <div className="frame__title-wrap flex items-center gap-4">
          <button onClick={() => setRoute('work')} className="hover:opacity-80 transition-opacity cursor-pointer">
            <img src="https://i.ibb.co/cKgThdfz/New-Project-20.png" alt="Logo" className="w-10 h-10 object-contain" />
          </button>
        </div>
        <Menu setRoute={setRoute} currentRoute="about" />
      </div>
                  <div className="w-full h-[70vh] md:h-screen relative mt-16 md:mt-0 overflow-hidden flex items-center justify-center">
        <img 
          src="https://i.ibb.co/Kpx92qmb/psd.png" 
          alt="Yash Borane - Graphic Designer" 
          className="w-full h-full object-cover absolute inset-0"
        />
        
        {/* Floating Logos */}
        <div className="absolute top-[15%] left-[10%] md:left-[20%] w-10 h-10 md:w-14 md:h-14 animate-float-1">
          <img src="https://i.ibb.co/VYPLNXSy/photoshop-lightroom.png" alt="Lightroom" className="w-full h-full object-contain drop-shadow-2xl opacity-90" />
        </div>
        <div className="absolute top-[25%] right-[15%] md:right-[25%] w-12 h-12 md:w-16 md:h-16 animate-float-2">
          <img src="https://i.ibb.co/LhBddwtY/photoshop.png" alt="Photoshop" className="w-full h-full object-contain drop-shadow-2xl opacity-90" />
        </div>
        <div className="absolute bottom-[20%] left-[15%] md:left-[25%] w-10 h-10 md:w-14 md:h-14 animate-float-3">
          <img src="https://i.ibb.co/cKwmfd1T/illustrator.png" alt="Illustrator" className="w-full h-full object-contain drop-shadow-2xl opacity-90" />
        </div>
        <div className="absolute bottom-[30%] right-[10%] md:right-[20%] w-10 h-10 md:w-12 md:h-12 animate-float-4">
          <img src="https://i.ibb.co/hRwsbfX9/premiere-pro.png" alt="Premiere Pro" className="w-full h-full object-contain drop-shadow-2xl opacity-90" />
        </div>
        <div className="absolute top-[45%] left-[5%] md:left-[15%] w-8 h-8 md:w-12 md:h-12 animate-float-5">
          <img src="https://i.ibb.co/hx80x40x/after-effects.png" alt="After Effects" className="w-full h-full object-contain drop-shadow-2xl opacity-90" />
        </div>
        <div className="absolute top-[55%] right-[5%] md:right-[15%] w-8 h-8 md:w-12 md:h-12 animate-float-6">
          <img src="https://i.ibb.co/ymL0BrmG/figma.png" alt="Figma" className="w-full h-full object-contain drop-shadow-2xl opacity-90" />
        </div>
        <div className="absolute bottom-[10%] right-[30%] md:right-[40%] w-14 h-14 md:w-20 md:h-20 animate-float-7">
          <img src="https://i.ibb.co/LXCWxQc4/Digital-show.png" alt="Digital Show" className="w-full h-full object-contain drop-shadow-2xl opacity-90" />
        </div>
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
