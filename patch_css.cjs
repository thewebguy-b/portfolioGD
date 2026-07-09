const fs = require('fs');
let css = fs.readFileSync('src/index.css', 'utf8');

// Update .article-wrap
css = css.replace(/\.article-wrap\s*\{[\s\S]*?\}/, `.article-wrap {
\tposition: fixed;
\tz-index: 100;
\ttop: 0;
\tleft: 0;
\twidth: 100%;
\theight: 100vh;
\tpadding: 5vh 1rem 5rem 1rem;
\tpointer-events: none;
\toverflow-y: auto;
\toverflow-x: hidden;
\t-ms-overflow-style: none;
\tscrollbar-width: none;
}`);

// Add webkit scrollbar hidden for article-wrap
css = css.replace('.article--current::-webkit-scrollbar {', '.article-wrap::-webkit-scrollbar, .article--current::-webkit-scrollbar {');

// Remove max-height and overflow from .article--current
css = css.replace(/\.article--current\s*\{[\s\S]*?\}/, `.article--current {
\topacity: 1;
\tpointer-events: auto;
\tposition: relative;
\tpadding-bottom: 8rem;
}`);

// In media query, update .article-wrap and .article
css = css.replace(/\.article-wrap\s*\{\s*top:\s*20vh;\s*height:\s*80vh;\s*padding:\s*0;\s*\}/, `.article-wrap {
\t\ttop: 0;
\t\theight: 100vh;
\t\tpadding: 20vh 0 10vh 0;
\t}`);

css = css.replace(/\.article\s*\{\s*height:\s*100%;/, `.article {\n\t\theight: max-content;\n\t\tmin-height: 80vh;`);

fs.writeFileSync('src/index.css', css);
