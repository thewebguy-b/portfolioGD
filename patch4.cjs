const fs = require('fs');
let css = fs.readFileSync('src/index.css', 'utf8');
css = css.replace(/\.article-wrap\s*\{[\s\S]*?\}/, (match) => {
    return match.replace('position: absolute;', 'position: fixed;\n\tz-index: 100;');
});
fs.writeFileSync('src/index.css', css);
