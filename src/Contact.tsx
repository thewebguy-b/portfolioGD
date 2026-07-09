import React, { useState } from 'react';
import Menu from './Menu.tsx';
import { motion } from 'motion/react';
import { ArrowUpRight, Mail, MapPin, Instagram, Linkedin, Youtube, Send } from 'lucide-react';

export default function Contact({ setRoute }: { setRoute: (r: string) => void }) {
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [details, setDetails] = useState('');

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { ease: [0.16, 1, 0.3, 1], duration: 1 } }
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi, I am ${name}.\nMy Email: ${email}\n\nProject Details:\n${details}`;
    const url = `https://wa.me/917559421749?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen w-full bg-[#0a0a0a] text-white overflow-hidden relative">
      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://i.ibb.co/cKgThdfz/New-Project-20.png')] bg-repeat bg-[length:100px_100px] pointer-events-none"></div>
      
      {/* Navigation Frame */}
      <div className="frame !fixed top-0 left-0 w-full z-50 p-4 md:p-8 mix-blend-difference text-white">
        <div className="frame__title-wrap flex items-center gap-4">
          <button onClick={() => setRoute('work')} className="hover:opacity-80 transition-opacity cursor-pointer">
            <img src="https://i.ibb.co/cKgThdfz/New-Project-20.png" alt="Logo" className="w-10 h-10 object-contain invert" />
          </button>
        </div>
        <Menu setRoute={setRoute} currentRoute="contact" />
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="pt-32 md:pt-40 pb-20 px-6 md:px-12 max-w-7xl mx-auto relative z-10"
      >
        <motion.div variants={itemVariants} className="mb-12 md:mb-20">
          <h1 className="text-5xl sm:text-6xl md:text-[9rem] leading-[0.85] font-bold uppercase tracking-tighter" style={{ fontFamily: 'quiche-sans, sans-serif' }}>
            Let's <span className="text-[#D60001] italic">Create</span><br />
            Together
          </h1>
          <p className="mt-8 text-xl md:text-2xl font-sans max-w-2xl opacity-70">
            Open for collaborations, interesting projects, and creative opportunities. Let's make something that matters.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Contact Form Block */}
          <motion.div 
            variants={itemVariants}
            className="md:col-span-8 bg-[#151515] rounded-3xl p-8 md:p-12 relative overflow-hidden"
          >
            <h3 className="text-3xl font-bold uppercase tracking-widest mb-8" style={{ fontFamily: 'quiche-sans, sans-serif' }}>Send a Message</h3>
            <form className="flex flex-col gap-6" onSubmit={handleWhatsAppSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full bg-transparent border-b border-white/20 pb-4 text-lg font-sans focus:outline-none focus:border-[#D60001] transition-colors placeholder:opacity-50"
                />
                <input 
                  type="email" 
                  placeholder="Your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-transparent border-b border-white/20 pb-4 text-lg font-sans focus:outline-none focus:border-[#D60001] transition-colors placeholder:opacity-50"
                />
              </div>
              <textarea 
                placeholder="Tell me about your project..." 
                rows={4}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                required
                className="w-full bg-transparent border-b border-white/20 pb-4 text-lg font-sans focus:outline-none focus:border-[#D60001] transition-colors placeholder:opacity-50 resize-none mt-4"
              ></textarea>
              <button type="submit" className="self-end mt-4 bg-white text-black hover:bg-[#D60001] hover:text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest transition-all duration-300 flex items-center gap-3 group" style={{ fontFamily: 'quiche-sans, sans-serif' }}>
                Send <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>

          <div className="md:col-span-4 flex flex-col gap-6">
            {/* Main Email Block */}
            <motion.a 
              href="mailto:yashborane6@gmail.com"
              variants={itemVariants}
              className="bg-[#151515] hover:bg-[#D60001] transition-colors duration-500 rounded-3xl p-8 flex flex-col justify-between group overflow-hidden relative flex-1"
            >
              <div className="absolute top-0 right-0 p-6 translate-x-4 -translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500 ease-out opacity-0 group-hover:opacity-100">
                <ArrowUpRight size={60} className="text-black opacity-20" />
              </div>
              <div>
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-6 group-hover:bg-black/20 transition-colors">
                  <Mail size={24} />
                </div>
                <h3 className="text-xl font-bold uppercase tracking-widest mb-1 opacity-50" style={{ fontFamily: 'quiche-sans, sans-serif' }}>Email</h3>
                <p className="text-2xl font-bold tracking-tighter break-words" style={{ fontFamily: 'quiche-sans, sans-serif' }}>yashborane6<br/>@gmail.com</p>
              </div>
            </motion.a>

            {/* Location Block */}
            <motion.div 
              variants={itemVariants}
              className="bg-[#151515] rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden group flex-1"
            >
              <div className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-700 bg-[url('https://images.unsplash.com/photo-1557672172-298e090bd0f1?auto=format&fit=crop&q=80&w=600')] bg-cover bg-center mix-blend-luminosity"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-6 backdrop-blur-md">
                  <MapPin size={24} />
                </div>
                <h3 className="text-xl font-bold uppercase tracking-widest mb-1 opacity-50" style={{ fontFamily: 'quiche-sans, sans-serif' }}>Location</h3>
                <p className="text-2xl font-bold tracking-tighter" style={{ fontFamily: 'quiche-sans, sans-serif' }}>Based in India</p>
              </div>
            </motion.div>
          </div>

          {/* Social Links */}
          <motion.div 
            variants={itemVariants}
            className="md:col-span-12 grid grid-cols-1 sm:grid-cols-3 gap-6"
          >
            {[
              { name: 'Instagram', icon: Instagram, url: 'https://www.instagram.com/lessbutreal.u' },
              { name: 'LinkedIn', icon: Linkedin, url: 'https://www.linkedin.com/in/thewebguyb/' },
              { name: 'YouTube', icon: Youtube, url: 'https://youtube.com/@lessbutreal?si=IcBzrTgD9PPtgE08' }
            ].map((social, idx) => (
              <a 
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="bg-[#151515] hover:bg-white hover:text-black transition-all duration-300 rounded-3xl p-6 md:p-8 flex items-center justify-between group"
              >
                <div className="flex items-center gap-4">
                  <social.icon size={24} className="opacity-50 group-hover:opacity-100 group-hover:text-[#D60001] transition-colors" />
                  <span className="text-xl md:text-2xl font-bold tracking-tighter uppercase" style={{ fontFamily: 'quiche-sans, sans-serif' }}>{social.name}</span>
                </div>
                <ArrowUpRight size={24} className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-[#D60001]" />
              </a>
            ))}
          </motion.div>
        </div>
      </motion.div>
      
      {/* Infinite scrolling marquee at bottom */}
      <div className="relative w-full overflow-hidden py-8 md:py-10 bg-[#D60001] text-black flex items-center mt-12 md:mt-24">
        <motion.div 
          className="flex whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 15 }}
        >
          {[...Array(4)].map((_, i) => (
            <span key={i} className="text-6xl md:text-[8rem] font-bold uppercase tracking-tighter px-8" style={{ fontFamily: 'quiche-sans, sans-serif' }}>
              GET IN TOUCH • 
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
