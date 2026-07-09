const fs = require('fs');
let css = fs.readFileSync('src/index.css', 'utf8');
css = css.replace(/\.article--current\s*\{[\s\S]*?\}/g, (match) => {
    if(match.includes('overflow-y')) return match;
    return match.replace('pointer-events: auto;', 'pointer-events: auto;\n\toverflow-y: auto;\n\tmax-height: 90vh;\n\tpadding-bottom: 5rem;');
});
fs.writeFileSync('src/index.css', css);
