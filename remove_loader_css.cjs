const fs = require('fs');
let css = fs.readFileSync('src/index.css', 'utf8');

css = css.replace(/\/\* Page Loader \*\/[\s\S]*?@keyframes loaderAnim \{[\s\S]*?\}\n\}/, '');

fs.writeFileSync('src/index.css', css);
