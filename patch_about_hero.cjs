const fs = require('fs');
let code = fs.readFileSync('src/About.tsx', 'utf8');

code = code.replace(
  /<div className="w-full pt-20">[\s\S]*?<\/div>/,
  `<div className="w-full h-[70vh] md:h-screen relative mt-16 md:mt-0">
        <img 
          src="https://i.ibb.co/Kpx92qmb/psd.png" 
          alt="Yash Borane - Graphic Designer" 
          className="w-full h-full object-cover"
        />
      </div>`
);

fs.writeFileSync('src/About.tsx', code);
