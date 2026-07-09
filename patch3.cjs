const fs = require('fs');
let css = fs.readFileSync('src/index.css', 'utf8');
css = css.replace(/\.article--current\s*\{[\s\S]*?\}/g, (match) => {
    return `.article--current {
	opacity: 1;
	pointer-events: auto;
	position: relative;
	overflow-y: auto;
	max-height: 90vh;
	padding-bottom: 8rem;
    -ms-overflow-style: none;  /* IE and Edge */
    scrollbar-width: none;  /* Firefox */
}
.article--current::-webkit-scrollbar {
    display: none;
}`;
});
fs.writeFileSync('src/index.css', css);
