const fs = require('fs');
let css = fs.readFileSync('src/index.css', 'utf8');

// The problematic string left behind:
css = css.replace("  50% { transform: translateY(-20px) rotate(5deg); }\n  100% { transform: translateY(0px) rotate(0deg); }}\n", "");
css = css.replace("  50% { transform: translateY(-20px) rotate(5deg); }\n  100% { transform: translateY(0px) rotate(0deg); }}\n\n", "");

// Let's just use string replace without regex to be safe
const toRemove = "  50% { transform: translateY(-20px) rotate(5deg); }  100% { transform: translateY(0px) rotate(0deg); }}";
css = css.replace(toRemove, "");

fs.writeFileSync('src/index.css', css);
