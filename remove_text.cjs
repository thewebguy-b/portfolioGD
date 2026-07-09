const fs = require('fs');

const updateFile = (filename) => {
  let code = fs.readFileSync(filename, 'utf8');
  
  // Replace the title wrap content to just keep the logo
  code = code.replace(
    /<div className="frame__title-wrap flex items-center gap-4">\s*<img src="https:\/\/i\.ibb\.co\/cKgThdfz\/New-Project-20\.png" alt="Logo" className="w-10 h-10 object-contain" \/><div><h1 className="frame__title m-0">Yash Borane<\/h1>\s*<p className="frame__tagline m-0">Graphic Designer<\/p><\/div>\s*<\/div>/g,
    `<div className="frame__title-wrap flex items-center gap-4">\n            <img src="https://i.ibb.co/cKgThdfz/New-Project-20.png" alt="Logo" className="w-10 h-10 object-contain" />\n          </div>`
  );
  
  // Try another regex in case formatting is slightly different
  code = code.replace(
    /<div><h1 className="frame__title m-0">Yash Borane<\/h1>\s*<p className="frame__tagline m-0">Graphic Designer<\/p><\/div>/g,
    ''
  );
  
  fs.writeFileSync(filename, code);
};

updateFile('src/Home.tsx');
updateFile('src/About.tsx');
updateFile('src/Contact.tsx');
