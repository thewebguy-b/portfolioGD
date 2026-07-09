/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import Menu from './Menu.tsx';
import { preloadImages } from './utils.js';
import { gsap } from 'gsap';
import { motion, AnimatePresence } from 'motion/react';
import { TypeTransition } from './typeTransition.js';
import { Item } from './item.js';


function Counter({ duration }: { duration: number }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const end = 100;
    let startTime: number | null = null;
    let animationFrameId: number;
    const step = (timestamp: number) => {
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

export default function Home({ setRoute }: { setRoute: (r: string) => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!containerRef.current) return;

    // preload images then remove loader
    Promise.all([
      preloadImages('.item__img, .article__img'),
      new Promise(resolve => setTimeout(resolve, 2500))
    ]).then(() => setLoading(false));

    // text transition
    const typeT = new TypeTransition(containerRef.current.querySelector('[data-type-transition]'));

    // true if there's an animation running
    let isAnimating = false;

    // frame element
    const frameEl = containerRef.current.querySelector('.frame');

    /**** Items ****/
    // items array
    let itemsInstanceArr: any[] = [];
    // current item's index
    let currentItem = -1;

    // Items wrap 
    const itemsWrap = containerRef.current.querySelector('.item-wrap');
    [...(itemsWrap?.querySelectorAll('.item') || [])].forEach(itemEl => {
        // create a new Item
        const item = new Item(itemEl);
        // add it to the array of Item's indexes
        itemsInstanceArr.push(item);
        
        // on click action
        item.DOM.el.addEventListener('click', () => openItem(item));
    });

    // back button
    const backCtrl = containerRef.current.querySelector('.back');

    const openItem = (item: any) => {
        if ( isAnimating ) return;
        isAnimating = true;
        
        // update currentItem index
        currentItem = itemsInstanceArr.indexOf(item);
        
        // gsap timeline
        const openTimeline = gsap.timeline({
            onComplete: () => isAnimating = false
        });
        
        // labels
        openTimeline.addLabel('start', 0)
        // type transition starts a bit after the items animation
        .addLabel('typeTransition', 0.3)
        // the article will show a bit before the text transition ends
        .addLabel('articleOpening', typeT.in().totalDuration()*.75 + openTimeline.labels.typeTransition)
        
        // fade out the items
        .to(itemsInstanceArr.map(item => item.DOM.el), {
            duration: 0.8,
            ease: 'power2.inOut',
            opacity: 0,
            y: (pos) => pos%2 ? '25%' : '-25%'
        }, 'start')
        
        // fade out the page frame
        .to(frameEl, {
            duration: 0.8,
            ease: 'power3',
            opacity: 0,
            onComplete: () => gsap.set(frameEl, {pointerEvents: 'none'})
        }, 'start')
        
        // text transition starts here
        .add(typeT.in().play(), 'typeTransition')
        
        // add current class to the item's article and set the pointer events
        .add(() => {
            gsap.set(backCtrl, {pointerEvents: 'auto'})
            gsap.set(itemsWrap, { pointerEvents: 'none' });
            const wrap = document.querySelector('.article-wrap') as HTMLElement; if(wrap) { wrap.style.pointerEvents = 'auto'; wrap.scrollTop = 0; }
            
            itemsInstanceArr[currentItem].DOM.article.classList.add('article--current');
        }, 'articleOpening')
        
        // show the back button
        .to(backCtrl, {
            duration: 0.7,
            opacity: 1
        }, 'articleOpening')
        
        // initially hide all the article elements so we can animate them in
        .set([item.article.DOM.title, item.article.DOM.number, item.article.DOM.intro, item.article.DOM.description], {
            opacity: 0,
            y: '50%'
        }, 'articleOpening')
        
        // the image wrap and image elements will have opposite translate values (reveal/unreveal effect)
        .set(item.article.DOM.imageWrap, {y: '100%'}, 2)
        .set(item.article.DOM.image, {y: '-100%'}, 2)
        
        // now fade in and translate the article's elements
        .to([item.article.DOM.title, item.article.DOM.number, item.article.DOM.intro, item.article.DOM.description], {
            duration: 1,
            ease: 'expo',
            opacity: 1,
            y: '0%',
            stagger: 0.04
        }, 'articleOpening')
        
        // and reveal the image
        .to([item.article.DOM.imageWrap, item.article.DOM.image], {
            duration: 1,
            ease: 'expo',
            y: '0%'
        }, 'articleOpening');
    }

    const closeItem = () => {
        if ( isAnimating ) return;
        isAnimating = true;

        // current open item
        const item = itemsInstanceArr[currentItem];

        // gsap timeline
        const closeTimeline = gsap.timeline({
            onComplete: () => isAnimating = false
        });

        // labels
        closeTimeline.addLabel('start', 0)
        .addLabel('typeTransition', 0.5)
        .addLabel('showItems', typeT.out().totalDuration()*0.7 + closeTimeline.labels.typeTransition)

        .to(backCtrl, {
            duration: 0.7,
            ease: 'power1',
            opacity: 0
        }, 'start')
        .to([item.article.DOM.title, item.article.DOM.number, item.article.DOM.intro, item.article.DOM.description], {
            duration: 1,
            ease: 'power4.in',
            opacity: 0,
            y: '50%',
            stagger: -0.04
        }, 'start')
        .to(item.article.DOM.imageWrap, {
            duration: 1,
            ease: 'power4.in',
            y: '100%'
        }, 'start')
        .to(item.article.DOM.image, {
            duration: 1,
            ease: 'power4.in',
            y: '-100%'
        }, 'start')
        
        // remove current class from the item's article and set the pointer events
        .add(() => {
            gsap.set(backCtrl, {pointerEvents: 'none'})
            gsap.set(itemsWrap, { pointerEvents: 'auto' });
            const wrap2 = document.querySelector('.article-wrap') as HTMLElement; if(wrap2) { wrap2.style.pointerEvents = 'none'; }
            item.DOM.article.classList.remove('article--current');
        })
        
        // text transition starts here
        .add(typeT.out().play(), 'typeTransition')

        .to(frameEl, {
            duration: 0.8,
            ease: 'power3',
            opacity: 1,
            onStart: () => gsap.set(frameEl, {pointerEvents: 'auto'})
        }, 'showItems')
        .to(itemsInstanceArr.map(item => item.DOM.el), {
            duration: 1,
            ease: 'power3.inOut',
            opacity: 1,
            y: '0%'
        }, 'showItems');
    }

    backCtrl?.addEventListener('click', closeItem);

    return () => {
       backCtrl?.removeEventListener('click', closeItem);
    }
  }, []);

  return (
            <div ref={containerRef} className={loading ? 'loading' : ''} style={{ height: '100%', width: '100%' }}>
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
      </AnimatePresence>
      <main>
        <div className="type" data-type-transition aria-hidden="true">
          <div className="type__line">yash yash yash</div>
          <div className="type__line">borane borane borane</div>
          <div className="type__line">graphic graphic graphic </div>
          <div className="type__line">designer designer designer</div>
          <div className="type__line">yash yash yash</div>
          <div className="type__line">borane borane borane</div>
          <div className="type__line">graphic graphic graphic</div>
          <div className="type__line">designer designer designer</div>
          <div className="type__line">yash yash yash</div>
          <div className="type__line">borane borane borane</div>
          <div className="type__line">graphic graphic graphic</div>
        </div>
        <div className="frame">
          <div className="frame__title-wrap flex items-center gap-4">
          <button onClick={() => setRoute('work')} className="hover:opacity-80 transition-opacity cursor-pointer">
            <img src="https://i.ibb.co/cKgThdfz/New-Project-20.png" alt="Logo" className="w-10 h-10 object-contain" />
          </button>
        </div>
          <Menu setRoute={setRoute} currentRoute="work" />
        </div>
        <section className="item-wrap">
          <figure className="item" data-article="article-1">
            <img className="item__img" src="https://i.ibb.co/23Zd4Jth/what-if-you-fly.png" alt="What If You Fly"/>
            <figcaption className="item__caption">
              <h2 className="item__caption-title">01 &mdash; What If You Fly</h2>
              <p className="item__caption-description">A bold exploration of typography and motivational messaging.</p>
            </figcaption>
          </figure>
          <figure className="item" data-article="article-2">
            <img className="item__img" src="https://i.ibb.co/F4fFSVvS/thewebguy-b-poster-1770982353029.png" alt="The Web Guy"/>
            <figcaption className="item__caption">
              <h2 className="item__caption-title">02 &mdash; The Web Guy</h2>
              <p className="item__caption-description">A striking brand identity poster blending contemporary graphic design principles.</p>
            </figcaption>
          </figure>
          <figure className="item" data-article="article-3">
            <img className="item__img" src="https://i.ibb.co/Z1BpM53h/New-Project-red-1.png" alt="Lumina Genesis"/>
            <figcaption className="item__caption">
              <h2 className="item__caption-title">03 &mdash; Lumina Genesis</h2>
              <p className="item__caption-description">An editorial piece focusing on light, texture, and visual storytelling.</p>
            </figcaption>
          </figure>
          <figure className="item" data-article="article-4">
            <img className="item__img" src="https://i.ibb.co/Cp2Yt9Nk/New-Project-black.png" alt="Lumina Ascendant"/>
            <figcaption className="item__caption">
              <h2 className="item__caption-title">04 &mdash; Lumina Ascendant</h2>
              <p className="item__caption-description">Expanding on ethereal aesthetics and modern digital art techniques.</p>
            </figcaption>
          </figure>
          <figure className="item" data-article="article-5">
            <img className="item__img" src="https://i.ibb.co/FLJwKddG/red-lady.png" alt="Neural Echoes"/>
            <figcaption className="item__caption">
              <h2 className="item__caption-title">05 &mdash; Neural Echoes</h2>
              <p className="item__caption-description">A surreal, AI-assisted exploration of form and vivid chromatics.</p>
            </figcaption>
          </figure>
          <figure className="item" data-article="article-6">
            <img className="item__img" src="https://i.ibb.co/F1PmPCH/lumina-edit-1775976631160.png" alt="Synthwave Dream"/>
            <figcaption className="item__caption">
              <h2 className="item__caption-title">06 &mdash; Synthwave Dream</h2>
              <p className="item__caption-description">Retro-futuristic aesthetics combining neon tones and bold contrasts.</p>
            </figcaption>
          </figure>
          <figure className="item" data-article="article-7">
            <img className="item__img" src="https://i.ibb.co/5h2SVPPg/lumina-edit-1775975991903.png" alt="Chromatic Shift"/>
            <figcaption className="item__caption">
              <h2 className="item__caption-title">07 &mdash; Chromatic Shift</h2>
              <p className="item__caption-description">A study in gradients and color theory, pushing visual boundaries.</p>
            </figcaption>
          </figure>
          <figure className="item" data-article="article-8">
            <img className="item__img" src="https://i.ibb.co/wNT9hNLg/blue.png" alt="Digital Mirage"/>
            <figcaption className="item__caption">
              <h2 className="item__caption-title">08 &mdash; Digital Mirage</h2>
              <p className="item__caption-description">Blending typography, glitch art, and deep color palettes.</p>
            </figcaption>
          </figure>
          <figure className="item" data-article="article-9">
            <img className="item__img" src="https://i.ibb.co/fYsPcQ10/Gemini-Generated-Image-bah9b3bah9b3bah9-1.png" alt="One Brick Band"/>
            <figcaption className="item__caption">
              <h2 className="item__caption-title">09 &mdash; One Brick Band</h2>
              <p className="item__caption-description">Logo design crafted for One Brick Band.</p>
            </figcaption>
          </figure>
          <figure className="item" data-article="article-10">
            <img className="item__img" src="https://i.ibb.co/20dk8sxZ/Generated-Image-November-13-2025-12-35-PM.png" alt="Loopbits"/>
            <figcaption className="item__caption">
              <h2 className="item__caption-title">10 &mdash; Loopbits</h2>
              <p className="item__caption-description">Logo identity designed for the Loopbits website.</p>
            </figcaption>
          </figure>
        </section>
        <section className="article-wrap">
          <button className="back"><svg viewBox="0 0 50 9" width="100%"><path d="M0 4.5l5-3M0 4.5l5 3M50 4.5h-77"></path></svg></button>
          <article className="article" id="article-1">
            <div className="article__img-wrap"><div className="article__img" style={{backgroundImage: 'url(https://i.ibb.co/23Zd4Jth/what-if-you-fly.png)'}}></div></div>
            <span className="article__number">01</span>
            <h2 className="article__title">What If You Fly</h2>
            <p className="article__intro">A bold exploration of typography and motivational messaging.</p>
            <p className="article__description">This piece pushes the boundaries of negative space and contrast, creating a visual narrative that inspires action and fearless creativity. The juxtaposition of weight and lightness perfectly mirrors the concept of taking a leap of faith.</p>
          </article>
          <article className="article" id="article-2">
            <div className="article__img-wrap"><div className="article__img" style={{backgroundImage: 'url(https://i.ibb.co/F4fFSVvS/thewebguy-b-poster-1770982353029.png)'}}></div></div>
            <span className="article__number">02</span>
            <h2 className="article__title">The Web Guy</h2>
            <p className="article__intro">A striking brand identity poster blending contemporary graphic design principles.</p>
            <p className="article__description">Built on strong structural composition and vibrant color theory, this poster communicates technical proficiency wrapped in modern aesthetics. Every element is deliberately placed to guide the viewer's eye through the brand story.</p>
          </article>
          <article className="article" id="article-3">
            <div className="article__img-wrap"><div className="article__img" style={{backgroundImage: 'url(https://i.ibb.co/7J2cdLTc/lumina-edit-1775650119684.png)'}}></div></div>
            <span className="article__number">03</span>
            <h2 className="article__title">Lumina Genesis</h2>
            <p className="article__intro">An editorial piece focusing on light, texture, and visual storytelling.</p>
            <p className="article__description">Crafted with meticulous attention to detail, this composition explores the interplay between shadow and illumination. It serves as a study in atmospheric design, bringing a cinematic quality to a static medium.</p>
          </article>
          <article className="article" id="article-4">
            <div className="article__img-wrap"><div className="article__img" style={{backgroundImage: 'url(https://i.ibb.co/Y7J7dxRc/lumina-edit-1775649975390.png)'}}></div></div>
            <span className="article__number">04</span>
            <h2 className="article__title">Lumina Ascendant</h2>
            <p className="article__intro">Expanding on ethereal aesthetics and modern digital art techniques.</p>
            <p className="article__description">The continuation of the Lumina series dives deeper into surrealism and mood. By manipulating digital textures and surreal lighting, it evokes a sense of otherworldly calm and precise artistic vision.</p>
          </article>
          <article className="article" id="article-5">
            <div className="article__img-wrap"><div className="article__img" style={{backgroundImage: 'url(https://i.ibb.co/NdkH4rK0/lumina-edit-1775808978266.png)'}}></div></div>
            <span className="article__number">05</span>
            <h2 className="article__title">Neural Echoes</h2>
            <p className="article__intro">A surreal, AI-assisted exploration of form and vivid chromatics.</p>
            <p className="article__description">This piece represents a collaboration between human direction and artificial intelligence. By iterating through complex prompts and digital overpainting, the result is a mesmerizing blend of organic flow and structural abstraction, characterized by intensely saturated, dream-like tones.</p>
          </article>
          <article className="article" id="article-6">
            <div className="article__img-wrap"><div className="article__img" style={{backgroundImage: 'url(https://i.ibb.co/F1PmPCH/lumina-edit-1775976631160.png)'}}></div></div>
            <span className="article__number">06</span>
            <h2 className="article__title">Synthwave Dream</h2>
            <p className="article__intro">Retro-futuristic aesthetics combining neon tones and bold contrasts.</p>
            <p className="article__description">An homage to the iconic aesthetics of the 1980s retro-future movement, this artwork leverages sharp vector linework and glowing gradients. The composition pulls the viewer into an endless digital horizon, evoking nostalgia wrapped in modern fidelity.</p>
          </article>
          <article className="article" id="article-7">
            <div className="article__img-wrap"><div className="article__img" style={{backgroundImage: 'url(https://i.ibb.co/5h2SVPPg/lumina-edit-1775975991903.png)'}}></div></div>
            <span className="article__number">07</span>
            <h2 className="article__title">Chromatic Shift</h2>
            <p className="article__intro">A study in gradients and color theory, pushing visual boundaries.</p>
            <p className="article__description">Focusing purely on the emotional impact of color, this piece strips away complex subjects to highlight smooth, liquid transitions. It demonstrates how dynamic range and careful hue selection can create a sense of movement and volume without explicit geometry.</p>
          </article>
          <article className="article" id="article-8">
            <div className="article__img-wrap"><div className="article__img" style={{backgroundImage: 'url(https://i.ibb.co/HpGCD5DJ/lumina-edit-1775807601607.png)'}}></div></div>
            <span className="article__number">08</span>
            <h2 className="article__title">Digital Mirage</h2>
            <p className="article__intro">Blending typography, glitch art, and deep color palettes.</p>
            <p className="article__description">Exploring the concept of digital decay and memory, this artwork introduces subtle glitch techniques and distressed typography. It tells a story of fragmented data and forgotten archives, utilizing rich, dark tones to establish a mysterious, cyber-noir atmosphere.</p>
          </article>
          <article className="article" id="article-9">
            <div className="article__img-wrap"><div className="article__img" style={{backgroundImage: 'url(https://i.ibb.co/fYsPcQ10/Gemini-Generated-Image-bah9b3bah9b3bah9-1.png)'}}></div></div>
            <span className="article__number">09</span>
            <h2 className="article__title">One Brick Band</h2>
            <p className="article__intro">Logo design crafted for One Brick Band.</p>
            <p className="article__description">A bold and memorable logo mark capturing the energetic and creative spirit of One Brick Band. The design uses strong geometric forms and striking typography to ensure high impact across all mediums.</p>
          </article>
          <article className="article" id="article-10">
            <div className="article__img-wrap"><div className="article__img" style={{backgroundImage: 'url(https://i.ibb.co/20dk8sxZ/Generated-Image-November-13-2025-12-35-PM.png)'}}></div></div>
            <span className="article__number">10</span>
            <h2 className="article__title">Loopbits</h2>
            <p className="article__intro">Logo identity designed for the Loopbits website.</p>
            <p className="article__description">A modern and abstract identity system designed for Loopbits. The logo features continuous, flowing lines and an interconnected motif that speaks to continuous improvement and digital connectivity.</p>
          </article>
        </section>
      </main>
    </div>
  );
}
