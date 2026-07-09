const fs = require('fs');
let css = fs.readFileSync('src/index.css', 'utf8');

// I will just find the substring and remove it
const badString1 = '  100% { transform: translateY(0px) rotate(0deg); }}';
const badString2 = '  100% { transform: translateY(0px) rotate(0deg); }}\n';

while(css.includes(badString1)) {
  css = css.replace(badString1, '');
}

fs.writeFileSync('src/index.css', css);
