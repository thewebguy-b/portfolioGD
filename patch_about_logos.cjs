const fs = require('fs');
let code = fs.readFileSync('src/About.tsx', 'utf8');

const heroSection = `      <div className="w-full h-[70vh] md:h-screen relative mt-16 md:mt-0 overflow-hidden flex items-center justify-center">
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
      </div>`;

// Replace the old floating logos section
code = code.replace(/<div className="w-full h-\[70vh\] md:h-screen relative mt-16 md:mt-0 overflow-hidden flex items-center justify-center">[\s\S]*?<\/div>\s*<div className="max-w-5xl mx-auto px-6 pt-16 pb-20">/, heroSection + '\n      <div className="max-w-5xl mx-auto px-6 pt-16 pb-20">');

fs.writeFileSync('src/About.tsx', code);
