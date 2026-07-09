const fs = require('fs');
let css = fs.readFileSync('src/index.css', 'utf8');

css = css.replace(
  /grid-template-columns: repeat\(auto-fit, minmax\(280px, 1fr\)\);\n\tgap: 2rem;\n\tpadding: 0 1rem;/,
  'grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));\n\tgap: 2rem;\n\tpadding: 0 1rem;\n\theight: 100vh;\n\toverflow-y: auto;\n\toverflow-x: hidden;\n\tpadding-bottom: 5rem;'
);

fs.writeFileSync('src/index.css', css);
