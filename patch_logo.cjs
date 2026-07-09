const fs = require('fs');

function patchLogo(filename, isInvert) {
  let code = fs.readFileSync(filename, 'utf8');
  
  const original = `<div className="frame__title-wrap flex items-center gap-4">\n\\s*<img src="https://i.ibb.co/cKgThdfz/New-Project-20.png" alt="Logo" className="w-10 h-10 object-contain( invert)?" />\n\\s*</div>`;
  
  const regex = new RegExp(original);
  const className = isInvert ? "w-10 h-10 object-contain invert" : "w-10 h-10 object-contain";
  
  const replaced = `<div className="frame__title-wrap flex items-center gap-4">
          <button onClick={() => setRoute('work')} className="hover:opacity-80 transition-opacity cursor-pointer">
            <img src="https://i.ibb.co/cKgThdfz/New-Project-20.png" alt="Logo" className="${className}" />
          </button>
        </div>`;
        
  if (regex.test(code)) {
    code = code.replace(regex, replaced);
    fs.writeFileSync(filename, code);
    console.log(`Patched ${filename}`);
  } else {
    // If exact regex fails, let's try a simpler one
    const simpleRegex = /<img src="https:\/\/i\.ibb\.co\/cKgThdfz\/New-Project-20\.png" alt="Logo" className="w-10 h-10 object-contain( invert)?" \/>/;
    if (simpleRegex.test(code)) {
       const newImg = `<button onClick={() => setRoute('work')} className="hover:opacity-80 transition-opacity cursor-pointer"><img src="https://i.ibb.co/cKgThdfz/New-Project-20.png" alt="Logo" className="${className}" /></button>`;
       code = code.replace(simpleRegex, newImg);
       fs.writeFileSync(filename, code);
       console.log(`Patched ${filename} (simple regex)`);
    } else {
       console.log(`Failed to patch ${filename}`);
    }
  }
}

patchLogo('src/Home.tsx', false);
patchLogo('src/About.tsx', false);
patchLogo('src/Contact.tsx', true);
