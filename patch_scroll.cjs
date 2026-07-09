const fs = require('fs');
let code = fs.readFileSync('src/Home.tsx', 'utf8');

code = code.replace("gsap.set(itemsWrap, { pointerEvents: 'none' });", "gsap.set(itemsWrap, { pointerEvents: 'none' });\n            const wrap = document.querySelector('.article-wrap'); if(wrap) { wrap.pointerEvents = 'auto'; wrap.scrollTop = 0; }");

code = code.replace("gsap.set(itemsWrap, { pointerEvents: 'auto' });\n            gsap.set(document.querySelector('.article-wrap'), { pointerEvents: 'none' });", "gsap.set(itemsWrap, { pointerEvents: 'auto' });\n            const wrap2 = document.querySelector('.article-wrap'); if(wrap2) { wrap2.style.pointerEvents = 'none'; }");

// Also replace the previous gsap.set('.article-wrap') if it was added
code = code.replace("gsap.set(document.querySelector('.article-wrap'), { pointerEvents: 'auto' });", "");

fs.writeFileSync('src/Home.tsx', code);
