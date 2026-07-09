const fs = require('fs');
let css = fs.readFileSync('src/index.css', 'utf8');

css = css.replace(
  /\.item-wrap \{\n\t\theight: 100vh;\n\t\tdisplay: flex;\n\t\toverflow-x: auto;\n\t\toverflow-y: hidden;\n\t\twidth: 100vw;\n\t\tposition: relative;\n\t\tjustify-content: flex-start;\n\t\talign-items: center;\n\t\}/,
  '.item-wrap {\n\t\theight: 100vh;\n\t\tdisplay: flex;\n\t\toverflow-x: auto;\n\t\toverflow-y: hidden;\n\t\twidth: 100vw;\n\t\tposition: relative;\n\t\tjustify-content: flex-start;\n\t\talign-items: center;\n\t\tpadding: 0;\n\t}'
);

fs.writeFileSync('src/index.css', css);
