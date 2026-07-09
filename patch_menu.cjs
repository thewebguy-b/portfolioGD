const fs = require('fs');

const updateFile = (filename, currentRoute) => {
  let code = fs.readFileSync(filename, 'utf8');
  
  // Replace the old nav block with the Menu component
  code = code.replace(/<nav className="frame__links">[\s\S]*?<\/nav>/, `<Menu setRoute={setRoute} currentRoute="${currentRoute}" />`);
  
  // Add import if not present
  if (!code.includes("import Menu")) {
    // find first import and add Menu
    code = code.replace(/import\s+[^;]+;/, match => match + "\nimport Menu from './Menu.tsx';");
  }
  
  fs.writeFileSync(filename, code);
};

updateFile('src/Home.tsx', 'work');
updateFile('src/About.tsx', 'about');
updateFile('src/Contact.tsx', 'contact');
