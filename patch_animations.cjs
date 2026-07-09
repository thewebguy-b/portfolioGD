const fs = require('fs');
let css = fs.readFileSync('src/index.css', 'utf8');

css = css.replace(/@keyframes float \{[\s\S]*?\}\n/, '');
css = css.replace(/\.animate-float \{[\s\S]*?\}\n/, '');
css = css.replace(/\.animate-float-delayed-[123] \{[\s\S]*?\}\n/g, '');

const newAnimations = `
@keyframes float-1 {
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  25% { transform: translate(15px, -20px) rotate(5deg); }
  50% { transform: translate(5px, 15px) rotate(-3deg); }
  75% { transform: translate(-15px, -5px) rotate(2deg); }
}

@keyframes float-2 {
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  33% { transform: translate(-20px, 10px) rotate(-5deg); }
  66% { transform: translate(15px, -15px) rotate(4deg); }
}

@keyframes float-3 {
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  25% { transform: translate(-10px, -25px) rotate(-2deg); }
  50% { transform: translate(20px, 5px) rotate(6deg); }
  75% { transform: translate(-5px, 20px) rotate(-4deg); }
}

@keyframes float-4 {
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  30% { transform: translate(25px, -10px) rotate(5deg); }
  60% { transform: translate(-15px, 20px) rotate(-5deg); }
}

.animate-float-1 { animation: float-1 8s ease-in-out infinite; }
.animate-float-2 { animation: float-2 10s ease-in-out infinite; }
.animate-float-3 { animation: float-3 9s ease-in-out infinite; }
.animate-float-4 { animation: float-4 11s ease-in-out infinite; }
.animate-float-5 { animation: float-1 12s ease-in-out infinite reverse; }
.animate-float-6 { animation: float-2 9.5s ease-in-out infinite reverse; }
.animate-float-7 { animation: float-3 10.5s ease-in-out infinite reverse; }
`;

css += newAnimations;
fs.writeFileSync('src/index.css', css);
