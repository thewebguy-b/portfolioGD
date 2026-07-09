const fs = require('fs');
let css = fs.readFileSync('src/index.css', 'utf8');

// Update .frame for mobile
css = css.replace(
  /\.frame \{\n\tpadding: 1rem;\n\tmargin-bottom: 2rem;\n\tdisplay: flex;\n\tflex-wrap: wrap;\n\tposition: relative;\n\tz-index: 1000;\n\ttext-transform: uppercase;\n\}/,
  '.frame {\n\tpadding: 1rem 2vw;\n\tdisplay: flex;\n\tjustify-content: space-between;\n\tposition: fixed;\n\ttop: 0;\n\tleft: 0;\n\twidth: 100%;\n\tz-index: 2000;\n\ttext-transform: uppercase;\n}'
);

// We need to add padding-top to item-wrap on mobile so it clears the fixed frame
css = css.replace(
  /grid-template-columns: repeat\(auto-fit, minmax\(280px, 1fr\)\);\n\tgap: 2rem;\n\tpadding: 0 1rem;\n\theight: 100vh;\n\toverflow-y: auto;\n\toverflow-x: hidden;\n\tpadding-bottom: 5rem;/,
  'grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));\n\tgap: 2rem;\n\tpadding: 5rem 1rem 5rem 1rem;\n\theight: 100vh;\n\toverflow-y: auto;\n\toverflow-x: hidden;'
);

fs.writeFileSync('src/index.css', css);
