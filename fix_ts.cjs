const fs = require('fs');
let code = fs.readFileSync('src/Home.tsx', 'utf8');

code = code.replace(
  "const wrap = document.querySelector('.article-wrap'); if(wrap) { wrap.style.pointerEvents = 'auto'; wrap.scrollTop = 0; }",
  "const wrap = document.querySelector('.article-wrap') as HTMLElement; if(wrap) { wrap.style.pointerEvents = 'auto'; wrap.scrollTop = 0; }"
);

code = code.replace(
  "const wrap2 = document.querySelector('.article-wrap'); if(wrap2) { wrap2.style.pointerEvents = 'none'; }",
  "const wrap2 = document.querySelector('.article-wrap') as HTMLElement; if(wrap2) { wrap2.style.pointerEvents = 'none'; }"
);

fs.writeFileSync('src/Home.tsx', code);
