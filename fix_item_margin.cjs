const fs = require('fs');
let css = fs.readFileSync('src/index.css', 'utf8');

css = css.replace(
  /\.item \{\n\t--base: 7vh;\n\t--interval: 9vh;\n\tpadding: 1rem;\n\tmargin: 1rem 0;\n\tcursor: pointer;\n\twidth: 100%;\n\tposition: relative;\n\tflex: none;\n\twill-change: transform, opacity;\n\}/,
  '.item {\n\t--base: 7vh;\n\t--interval: 9vh;\n\tpadding: 0;\n\tmargin: 0;\n\tcursor: pointer;\n\twidth: 100%;\n\tposition: relative;\n\tflex: none;\n\twill-change: transform, opacity;\n}'
);

fs.writeFileSync('src/index.css', css);
