const fs = require('fs');
let css = fs.readFileSync('src/index.css', 'utf8');

css = css.replace(
  /grid-template-columns: 50% 50%;/,
  'grid-template-columns: 1fr;\n\tgap: 2rem;\n\tpadding: 0 1rem;'
);

fs.writeFileSync('src/index.css', css);
