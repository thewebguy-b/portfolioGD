const fs = require('fs');
let code = fs.readFileSync('src/Home.tsx', 'utf8');

const counterComponent = `
function Counter({ duration }: { duration: number }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const end = 100;
    let startTime = null;
    let animationFrameId;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min((progress / (duration * 1000)), 1);
      // easeOut cubic
      const easeOutProgress = 1 - Math.pow(1 - percentage, 3);
      setCount(Math.floor(easeOutProgress * end));
      if (progress < duration * 1000) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };
    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, [duration]);
  return <span>{count}</span>;
}
`;

if (!code.includes('function Counter')) {
  // insert after imports
  const importEnd = code.indexOf('export default function Home');
  code = code.slice(0, importEnd) + counterComponent + '\n' + code.slice(importEnd);
}

// update the loader logic to give it a bit more time for the counter to shine
code = code.replace(
  /new Promise\(resolve => setTimeout\(resolve, 2000\)\)/,
  'new Promise(resolve => setTimeout(resolve, 2500))'
);

const newLoader = `    <div ref={containerRef} className={loading ? 'loading' : ''} style={{ height: '100%', width: '100%' }}>
      <AnimatePresence>
        {loading && (
          <motion.div 
            initial={{ opacity: 1 }} 
            exit={{ y: "-100%", transition: { duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.2 } }} 
            className="fixed inset-0 z-[9999] bg-[#0a0a0a] flex items-center justify-center overflow-hidden"
          >
            <div className="absolute inset-0 opacity-[0.03] bg-[url('https://i.ibb.co/cKgThdfz/New-Project-20.png')] bg-repeat bg-[length:100px_100px]"></div>
            
            <div className="relative z-10 w-full px-8 md:px-20 flex flex-col justify-between h-[100dvh] py-10 md:py-16">
              <div className="flex justify-between items-start">
                <motion.div
                   initial={{ opacity: 0, x: -20 }}
                   animate={{ opacity: 1, x: 0 }}
                   transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  <img src="https://i.ibb.co/cKgThdfz/New-Project-20.png" alt="Logo" className="w-12 h-12 object-contain invert" />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="text-right"
                >
                  <span className="block text-white text-sm tracking-[0.3em] uppercase mb-1 font-bold" style={{ fontFamily: 'quiche-sans, sans-serif' }}>Yash Borane</span>
                  <span className="block text-white/50 text-xs tracking-[0.2em] uppercase font-sans">Portfolio &copy; {new Date().getFullYear()}</span>
                </motion.div>
              </div>

              <div className="flex flex-col md:flex-row items-start md:items-end justify-between overflow-hidden gap-12 md:gap-0">
                <motion.div
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
                  className="flex flex-col"
                >
                  <span className="text-white/50 text-sm tracking-[0.2em] uppercase mb-4" style={{ fontFamily: 'quiche-sans, sans-serif' }}>Loading Experience</span>
                  <div className="text-8xl md:text-[14rem] leading-none font-bold text-white tracking-tighter flex items-start md:items-end" style={{ fontFamily: 'quiche-sans, sans-serif' }}>
                    <Counter duration={2.5} />
                    <span className="text-4xl md:text-8xl text-[#D60001] pb-2 md:pb-8 ml-2">%</span>
                  </div>
                </motion.div>
                
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: "30vh" }}
                  transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
                  className="w-[1px] bg-white/20 hidden md:block mb-4"
                />
                
                <motion.div
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
                  className="flex flex-col items-start md:items-end text-left md:text-right max-w-sm mb-4"
                >
                  <p className="text-white/70 font-sans text-sm leading-relaxed uppercase tracking-widest">
                    Initializing High-Resolution Assets
                    <br/>&amp; Surreal Compositions...
                  </p>
                </motion.div>
              </div>
            </div>
            
            <motion.div 
              className="absolute bottom-0 left-0 h-2 bg-[#D60001]"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 2.5, ease: [0.76, 0, 0.24, 1] }}
            />
          </motion.div>
        )}
      </AnimatePresence>`;

code = code.replace(
  /<div ref=\{containerRef\} className=\{loading \? 'loading' : ''\} style=\{\{ height: '100%', width: '100%' \}\}>[\s\S]*?<\/AnimatePresence>/,
  newLoader
);

fs.writeFileSync('src/Home.tsx', code);
