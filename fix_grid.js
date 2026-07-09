const fs = require('fs');
let css = fs.readFileSync('src/index.css', 'utf8');
css = css.replace(/grid-template-areas: 'number title'[\s\n]*'number title'/g, "grid-template-areas: 'img img'\\n\\t\\t\\t\\t\\t\\t'number title'");
fs.writeFileSync('src/index.css', css);
