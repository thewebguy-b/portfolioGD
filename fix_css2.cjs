const fs = require('fs');
let css = fs.readFileSync('src/index.css', 'utf8');

// Replace using a simple string operation
css = css.replace("  50% { transform: translateY(-20px) rotate(5deg); }\n  100% { transform: translateY(0px) rotate(0deg); }}", "");

// If the file still has that snippet
css = css.replace(/100% \{ transform: translateY\(0px\) rotate\(0deg\); \}\}/, "");

fs.writeFileSync('src/index.css', css);
