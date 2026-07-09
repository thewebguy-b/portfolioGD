const fs = require('fs');
let code = fs.readFileSync('src/Contact.tsx', 'utf8');

code = code.replace("https://images.unsplash.com/photo-1514222365215-668b3d68e594?auto=format&fit=crop&q=80&w=600", "https://images.unsplash.com/photo-1557672172-298e090bd0f1?auto=format&fit=crop&q=80&w=600"); // A nice dark abstract gradient texture

fs.writeFileSync('src/Contact.tsx', code);
