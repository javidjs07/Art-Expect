'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import {
  Phone, Mail, MapPin, MessageCircle, Instagram, ArrowRight, ArrowUpRight,
  Sparkles, Hammer, Scissors, Wrench, Palette, Crown, Star, X, ChevronLeft, ChevronRight,
  Send, Loader2, Award, Compass, Layers, CircleDot, Quote
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1665418003723-a01ae9016966?crop=entropy&cs=srgb&fm=jpg&w=2400&q=85',
  'https://images.unsplash.com/photo-1657106413904-676ae8a78eaa?crop=entropy&cs=srgb&fm=jpg&w=2400&q=85',
  'https://images.unsplash.com/photo-1683458173338-6aa276c427bb?crop=entropy&cs=srgb&fm=jpg&w=2400&q=85',
];

const COLLECTIONS = [
  { id: 'interior-art', title: 'Interior Art', subtitle: 'Wall installations & decorative storytelling', cover: 'https://images.unsplash.com/photo-1760467830297-32e60f77d51d?crop=entropy&cs=srgb&fm=jpg&w=1600&q=85', count: 24, icon: Palette },
  { id: 'wooden-crafts', title: 'Wooden Crafts', subtitle: 'Sculpted bowls, hand-turned sculptures', cover: 'https://images.unsplash.com/photo-1665418003723-a01ae9016966?crop=entropy&cs=srgb&fm=jpg&w=1600&q=85', count: 38, icon: Hammer },
  { id: 'furniture', title: 'Furniture Designs', subtitle: 'Luxury tables & designer pieces', cover: 'https://images.unsplash.com/photo-1628826726906-e98c830f8cc5?crop=entropy&cs=srgb&fm=jpg&w=1600&q=85', count: 19, icon: Crown },
  { id: 'laser-cnc', title: 'Laser & CNC Projects', subtitle: 'Precision-cut bespoke creations', cover: 'https://images.unsplash.com/photo-1736718651273-c925f5de1a2f?crop=entropy&cs=srgb&fm=jpg&w=1600&q=85', count: 31, icon: Scissors },
  { id: 'antiques', title: 'Antique & Decorative', subtitle: 'Heritage craftsmanship reimagined', cover: 'https://images.pexels.com/photos/27059631/pexels-photo-27059631.jpeg?auto=compress&cs=tinysrgb&w=1600', count: 17, icon: Award },
];

const GALLERY = [
  { id: 1, src: 'https://images.unsplash.com/photo-1665418003723-a01ae9016966?crop=entropy&cs=srgb&fm=jpg&w=1400&q=85', title: 'Ebony Crescent Vase', material: 'Sheesham & Mango Wood', category: 'Wooden Crafts' },
  { id: 2, src: 'https://images.unsplash.com/photo-1628826726906-e98c830f8cc5?crop=entropy&cs=srgb&fm=jpg&w=1400&q=85', title: 'Linear Lounge Table', material: 'Solid Walnut + CNC', category: 'Furniture' },
  { id: 3, src: 'https://images.unsplash.com/photo-1760467830297-32e60f77d51d?crop=entropy&cs=srgb&fm=jpg&w=1400&q=85', title: 'Jali Wall Symphony', material: 'Birch ply, Laser-cut', category: 'Interior Art' },
  { id: 4, src: 'https://images.pexels.com/photos/10894119/pexels-photo-10894119.jpeg?auto=compress&cs=tinysrgb&w=1400', title: 'Heritage Bowl Series', material: 'Reclaimed Teak', category: 'Wooden Crafts' },
  { id: 5, src: 'https://images.unsplash.com/photo-1683458173338-6aa276c427bb?crop=entropy&cs=srgb&fm=jpg&w=1400&q=85', title: 'Geometric Console', material: 'Oak + Brass Inlay', category: 'Furniture' },
  { id: 6, src: 'https://images.unsplash.com/photo-1736718651273-c925f5de1a2f?crop=entropy&cs=srgb&fm=jpg&w=1400&q=85', title: 'Mandala Cut Panel', material: 'MDF, Laser Precision', category: 'Laser & CNC' },
  { id: 7, src: 'https://images.unsplash.com/photo-1566989304192-53fd3940be27?crop=entropy&cs=srgb&fm=jpg&w=1400&q=85', title: 'Twilight Sculpture', material: 'Burnt Mango Wood', category: 'Wooden Crafts' },
  { id: 8, src: 'https://images.pexels.com/photos/18499039/pexels-photo-18499039.jpeg?auto=compress&cs=tinysrgb&w=1400', title: 'Carved Heritage Door', material: 'Hand-carved Sheesham', category: 'Interior Art' },
  { id: 9, src: 'https://images.unsplash.com/photo-1634822929331-ee4dc2c97fc4?crop=entropy&cs=srgb&fm=jpg&w=1400&q=85', title: 'Royal Dining Centerpiece', material: 'Solid Acacia', category: 'Furniture' },
  { id: 10, src: 'https://images.unsplash.com/photo-1657106413904-676ae8a78eaa?crop=entropy&cs=srgb&fm=jpg&w=1400&q=85', title: 'Skull Study', material: 'Carved Rosewood', category: 'Wooden Crafts' },
  { id: 11, src: 'https://images.pexels.com/photos/37870822/pexels-photo-37870822.jpeg?auto=compress&cs=tinysrgb&w=1400', title: 'Atelier Moment', material: 'Process Study', category: 'Workshop' },
  { id: 12, src: 'https://images.unsplash.com/photo-1690489965043-ec15758cce71?crop=entropy&cs=srgb&fm=jpg&w=1400&q=85', title: 'Curated Living Suite', material: 'Mixed Hardwoods', category: 'Furniture' },
];

const TIMELINE = [
  { year: '2008', title: 'The Beginning', desc: 'Started apprenticeship under master carvers of Rajasthan, learning age-old wood-shaping traditions.' },
  { year: '2013', title: 'Studio Founded', desc: 'Established the New Vision Of Interior Art studio in Bhilwara \u2014 a dream taking shape.' },
  { year: '2017', title: 'CNC Revolution', desc: 'Integrated CNC & laser precision \u2014 marrying centuries-old craft with cutting-edge technology.' },
  { year: '2020', title: 'National Recognition', desc: 'Featured across India for luxury hotel & villa installations. Pieces shipped pan-India.' },
  { year: '2023', title: 'Global Clients', desc: 'Bespoke commissions for clients in Dubai, Singapore & London. The world discovers Bhilwara.' },
  { year: '2025', title: 'A New Vision', desc: 'Today \u2014 leading a 12-artisan studio crafting heirloom pieces that last generations.' },
];

const PROCESS = [
  { step: '01', title: 'The Idea', desc: 'Every masterpiece begins as a whispered vision.', icon: Sparkles },
  { step: '02', title: 'The Sketch', desc: 'Hand-drawn explorations on paper, refined with intent.', icon: Compass },
  { step: '03', title: 'CNC Design', desc: '3D modeling and precision-engineered blueprints.', icon: Layers },
  { step: '04', title: 'Laser Cutting', desc: 'Sub-millimeter precision meets centuries-old materials.', icon: Scissors },
  { step: '05', title: 'Crafting', desc: 'Master artisans bring soul to surface with hand tools.', icon: Hammer },
  { step: '06', title: 'Finishing', desc: 'Hand-rubbed oils, lacquers, and patinas applied in layers.', icon: Wrench },
  { step: '07', title: 'Final Piece', desc: 'A signed, numbered heirloom \u2014 ready for its home.', icon: Crown },
];

const PHONE = '919829736943';
const EMAIL = 'artexpertsajjan@gmail.com';

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const links = [
    { href: '#about', label: 'About' },
    { href: '#collections', label: 'Collections' },
    { href: '#gallery', label: 'Gallery' },
    { href: '#process', label: 'Process' },
    { href: '#testimonials', label: 'Reviews' },
    { href: '#contact', label: 'Contact' },
  ];
  return (
    <motion.nav initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass py-3' : 'py-6 bg-transparent'}`}>
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full border border-[#D4AF37] flex items-center justify-center group-hover:rotate-180 transition-transform duration-700">
            <span className="font-serif text-[#D4AF37] text-lg italic">S</span>
          </div>
          <div className="leading-none">
            <div className="font-serif text-lg tracking-wide">Sajjan Suthar</div>
            <div className="text-[10px] tracking-[0.3em] text-[#BFBFBF] uppercase mt-0.5">Atelier &middot; Bhilwara</div>
          </div>
        </a>
        <div className="hidden lg:flex items-center gap-10">
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-sm tracking-wide text-[#BFBFBF] hover:text-[#D4AF37] transition-colors relative group">
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#D4AF37] group-hover:w-full transition-all duration-500" />
            </a>
          ))}
        </div>
        <a href="/admin" className="hidden md:inline-flex items-center gap-2 border border-[#D4AF37]/50 text-[#D4AF37] px-5 py-2.5 text-xs tracking-[0.2em] uppercase hover:bg-[#D4AF37] hover:text-black transition-all duration-500">
          Studio Admin <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </motion.nav>
  );
}

function Hero() {
  const [imgIdx, setImgIdx] = useState(0);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 200]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);
  useEffect(() => {
    const t = setInterval(() => setImgIdx(i => (i + 1) % HERO_IMAGES.length), 6000);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div key={imgIdx} initial={{ opacity: 0, scale: 1.15 }} animate={{ opacity: 1, scale: 1.05 }} exit={{ opacity: 0, scale: 1 }} transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }} className="absolute inset-0">
            <img src={HERO_IMAGES[imgIdx]} alt="" className="w-full h-full object-cover" />
          </motion.div>
        </AnimatePresence>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/30" />
      <div className="absolute inset-0 grain" />
      {[...Array(20)].map((_, i) => (
        <motion.div key={i} className="absolute w-1 h-1 rounded-full bg-[#D4AF37]/40" style={{ left: `${(i * 53) % 100}%`, top: `${(i * 37) % 100}%` }} animate={{ y: [0, -100, 0], opacity: [0, 1, 0] }} transition={{ duration: 8 + (i % 6), repeat: Infinity, delay: i * 0.3 }} />
      ))}
      <motion.div style={{ opacity }} className="relative h-full flex flex-col justify-center max-w-[1600px] mx-auto px-6 lg:px-12 z-10">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.5, delay: 0.5 }} className="flex items-center gap-3 mb-8">
          <div className="w-12 h-px bg-[#D4AF37]" />
          <span className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase">Est. 2008 &middot; Bhilwara, Rajasthan</span>
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.5, delay: 0.7, ease: [0.16, 1, 0.3, 1] }} className="font-serif text-5xl md:text-7xl lg:text-[8.5rem] leading-[0.95] tracking-tight max-w-6xl text-shadow-luxury">
          Where <em className="italic gradient-gold">Art</em>
          <br />
          Meets <span className="italic font-light">Craftsmanship.</span>
        </motion.h1>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.5, delay: 1.1 }} className="mt-10 max-w-2xl">
          <p className="text-lg md:text-xl text-[#BFBFBF] font-light leading-relaxed">
            Custom interior art. Luxury handcrafted creations. A CNC &amp; laser design studio in the heart of Rajasthan, sculpting heirlooms for a world that values the rare.
          </p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.5, delay: 1.4 }} className="mt-12 flex flex-wrap gap-4">
          <a href="#gallery" className="group inline-flex items-center gap-3 bg-[#D4AF37] text-black px-8 py-4 text-sm tracking-[0.2em] uppercase font-medium hover:bg-white transition-all duration-500">
            View Gallery <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#collections" className="group inline-flex items-center gap-3 border border-white/30 text-white px-8 py-4 text-sm tracking-[0.2em] uppercase hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all duration-500">
            Explore Collections
          </a>
          <a href="#inquiry" className="group inline-flex items-center gap-3 text-[#D4AF37] px-2 py-4 text-sm tracking-[0.2em] uppercase border-b border-[#D4AF37]/40 hover:border-[#D4AF37] transition-all">
            Request Custom Design <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </motion.div>
      </motion.div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3">
        <span className="text-[10px] tracking-[0.4em] text-[#BFBFBF] uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }} className="w-px h-12 bg-gradient-to-b from-[#D4AF37] to-transparent" />
      </motion.div>
      <div className="absolute bottom-10 right-12 z-10 hidden md:flex gap-2">
        {HERO_IMAGES.map((_, i) => (
          <div key={i} className={`h-px transition-all duration-700 ${i === imgIdx ? 'w-12 bg-[#D4AF37]' : 'w-6 bg-white/30'}`} />
        ))}
      </div>
    </section>
  );
}

function Marquee() {
  const items = ['Interior Art', 'Wooden Crafts', 'CNC Mastery', 'Laser Precision', 'Custom Furniture', 'Bespoke Decor', 'Heritage Craft', 'Modern Vision'];
  return (
    <div className="border-y border-white/5 py-8 overflow-hidden bg-black">
      <div className="scroll-marquee whitespace-nowrap">
        {[...items, ...items, ...items].map((it, i) => (
          <span key={i} className="inline-flex items-center gap-12 px-12 font-serif text-3xl md:text-5xl italic text-[#BFBFBF]/30">
            {it}
            <CircleDot className="w-3 h-3 text-[#D4AF37]" />
          </span>
        ))}
      </div>
    </div>
  );
}

function About() {
  const roles = ['Artist', 'Interior Designer', 'Handicraft Specialist', 'Laser Design Expert', 'CNC Creator', 'Furniture Artist', 'Custom Decor Designer'];
  return (
    <section id="about" className="relative py-32 lg:py-48 max-w-[1600px] mx-auto px-6 lg:px-12">
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }} className="lg:col-span-5">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-px bg-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase">The Artist</span>
          </div>
          <h2 className="font-serif text-5xl md:text-6xl leading-[1.05] mb-8">
            A vision <em className="italic gradient-gold">carved</em> in wood, light <span className="italic font-light">&amp; brass.</span>
          </h2>
          <div className="space-y-6 text-[#BFBFBF] leading-relaxed text-lg">
            <p>
              <span className="text-white font-medium">Sajjan Suthar</span> is the founder &amp; principal artisan of New Vision Of Interior Art &mdash; a Bhilwara-based atelier devoted to the rare alchemy of heritage handcraft and contemporary precision design.
            </p>
            <p>
              From wood that whispers stories to brass that catches the morning light, every piece is conceived, sketched, engineered and finished under his eye. He works closely with architects, hoteliers, designers and private collectors across India and abroad.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-2">
            {roles.map((r) => (
              <span key={r} className="px-4 py-2 border border-[#D4AF37]/30 text-[#D4AF37] text-xs tracking-[0.15em] uppercase hover:bg-[#D4AF37]/10 transition-colors">
                {r}
              </span>
            ))}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.2 }} className="lg:col-span-7">
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden">
              <img src="https://images.pexels.com/photos/37870822/pexels-photo-37870822.jpeg?auto=compress&cs=tinysrgb&w=1400" alt="Sajjan Suthar at work" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
            </div>
            <div className="absolute -bottom-8 -left-8 glass p-6 hidden md:block">
              <div className="font-serif text-5xl gradient-gold">17+</div>
              <div className="text-xs tracking-[0.3em] uppercase text-[#BFBFBF] mt-2">Years of Craft</div>
            </div>
            <div className="absolute -top-8 -right-8 glass-gold p-6 hidden md:block">
              <div className="font-serif text-5xl text-[#D4AF37]">500+</div>
              <div className="text-xs tracking-[0.3em] uppercase text-[#BFBFBF] mt-2">Pieces Crafted</div>
            </div>
          </div>
        </motion.div>
      </div>
      <div className="mt-32 lg:mt-40">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1 }} className="flex items-center gap-3 mb-12">
          <div className="w-12 h-px bg-[#D4AF37]" />
          <span className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase">Journey of an Artisan</span>
        </motion.div>
        <div className="relative">
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#D4AF37]/40 to-transparent" />
          {TIMELINE.map((t, i) => (
            <motion.div key={t.year} initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.1 }} className={`relative pl-12 md:pl-0 mb-16 md:flex ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12`}>
              <div className={`md:w-1/2 ${i % 2 === 0 ? 'md:text-right md:pr-16' : 'md:pl-16'}`}>
                <div className="font-serif italic text-5xl md:text-7xl gradient-gold mb-3">{t.year}</div>
                <h3 className="font-serif text-2xl mb-3">{t.title}</h3>
                <p className="text-[#BFBFBF] leading-relaxed">{t.desc}</p>
              </div>
              <div className="absolute left-0 md:left-1/2 top-3 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 w-4 h-4 rounded-full bg-black border-2 border-[#D4AF37] pulse-gold" />
              <div className="md:w-1/2" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Collections() {
  return (
    <section id="collections" className="relative py-32 lg:py-48 bg-gradient-to-b from-black via-[#0a0a0a] to-black">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }} className="flex flex-col md:flex-row md:items-end md:justify-between mb-20 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-px bg-[#D4AF37]" />
              <span className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase">Curated Collections</span>
            </div>
            <h2 className="font-serif text-5xl md:text-7xl leading-[1.05] max-w-3xl">
              Five worlds, <em className="italic gradient-gold">one</em> obsession.
            </h2>
          </div>
          <p className="text-[#BFBFBF] max-w-md text-lg leading-relaxed">
            Each collection tells a different story &mdash; bound by the same uncompromising standards of materials, craft and finish.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 md:gap-6">
          {COLLECTIONS.map((c, i) => {
            const Icon = c.icon;
            const isLarge = i === 0 || i === 3;
            return (
              <motion.a key={c.id} href="#gallery" initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.1 }} className={`group relative overflow-hidden ${isLarge ? 'lg:col-span-4' : 'lg:col-span-2'} aspect-[4/5] lg:aspect-auto lg:h-[520px] cursor-pointer`}>
                <img src={c.cover} alt={c.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                <div className="absolute inset-0 bg-[#D4AF37]/0 group-hover:bg-[#D4AF37]/10 transition-all duration-700" />
                <div className="absolute inset-0 p-8 flex flex-col justify-between">
                  <div className="flex items-start justify-between">
                    <div className="w-12 h-12 rounded-full glass-gold flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#D4AF37]" />
                    </div>
                    <span className="text-xs tracking-[0.3em] uppercase text-[#D4AF37]">{String(c.count).padStart(2, '0')} pieces</span>
                  </div>
                  <div>
                    <h3 className="font-serif text-3xl md:text-4xl mb-2 group-hover:text-[#D4AF37] transition-colors">{c.title}</h3>
                    <p className="text-[#BFBFBF] mb-6">{c.subtitle}</p>
                    <div className="inline-flex items-center gap-3 text-sm tracking-[0.2em] uppercase text-white group-hover:text-[#D4AF37] transition-colors">
                      Explore <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function GalleryCard({ item, onOpen }) {
  const cardRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-100, 100], [8, -8]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-100, 100], [-8, 8]), { stiffness: 200, damping: 20 });
  const handleMove = (e) => {
    if (!cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    x.set(e.clientX - r.left - r.width / 2);
    y.set(e.clientY - r.top - r.height / 2);
  };
  const handleLeave = () => { x.set(0); y.set(0); };
  return (
    <motion.div ref={cardRef} onMouseMove={handleMove} onMouseLeave={handleLeave} onClick={() => onOpen(item)} style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }} className="relative overflow-hidden cursor-pointer group break-inside-avoid mb-6">
      <img src={item.src} alt={item.title} className="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute inset-0 ring-0 group-hover:ring-1 ring-[#D4AF37]/60 transition-all duration-500" />
      <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
        <div className="text-[10px] tracking-[0.3em] uppercase text-[#D4AF37] mb-2">{item.category}</div>
        <h3 className="font-serif text-2xl mb-1">{item.title}</h3>
        <p className="text-sm text-[#BFBFBF] opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">{item.material}</p>
      </div>
      <div className="absolute top-4 right-4 w-10 h-10 rounded-full glass-gold flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <ArrowUpRight className="w-4 h-4 text-[#D4AF37]" />
      </div>
    </motion.div>
  );
}

function Gallery({ onOpen }) {
  const [filter, setFilter] = useState('All');
  const [userWorks, setUserWorks] = useState([]);

  useEffect(() => {
    fetch('/api/works')
      .then(r => r.json())
      .then(d => {
        const mapped = (d.works || []).map(w => ({
          id: `u-${w.id}`,
          src: w.variants?.gallery?.url || w.variants?.product?.url || w.variants?.original?.url,
          title: w.title,
          material: w.material,
          category: w.category,
          description: w.description,
          variants: w.variants,
          isUserWork: true,
        }));
        setUserWorks(mapped);
      })
      .catch(() => {});
  }, []);

  const ALL = [...userWorks, ...GALLERY];
  const categories = ['All', ...Array.from(new Set(ALL.map(g => g.category)))];
  const filtered = filter === 'All' ? ALL : ALL.filter(g => g.category === filter);
  return (
    <section id="gallery" className="relative py-32 lg:py-48 max-w-[1600px] mx-auto px-6 lg:px-12">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }} className="text-center mb-20">
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="w-12 h-px bg-[#D4AF37]" />
          <span className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase">The Showcase</span>
          <div className="w-12 h-px bg-[#D4AF37]" />
        </div>
        <h2 className="font-serif text-5xl md:text-7xl leading-[1.05]">
          A <em className="italic gradient-gold">portfolio</em> of obsessions.
        </h2>
        <p className="text-[#BFBFBF] mt-8 max-w-2xl mx-auto text-lg">
          Hand-selected pieces from our atelier &mdash; click any work to enter its world.
        </p>
      </motion.div>
      <div className="flex flex-wrap justify-center gap-2 mb-16">
        {categories.map((c) => (
          <button key={c} onClick={() => setFilter(c)} className={`px-5 py-2.5 text-xs tracking-[0.2em] uppercase border transition-all duration-500 ${filter === c ? 'border-[#D4AF37] bg-[#D4AF37] text-black' : 'border-white/15 text-[#BFBFBF] hover:border-[#D4AF37] hover:text-[#D4AF37]'}`}>
            {c}
          </button>
        ))}
      </div>
      <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
        {filtered.map((item) => (
          <GalleryCard key={item.id} item={item} onOpen={onOpen} />
        ))}
      </div>
    </section>
  );
}

function Lightbox({ item, onClose, onNav }) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNav(-1);
      if (e.key === 'ArrowRight') onNav(1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [item, onClose, onNav]);
  return (
    <AnimatePresence>
      {item && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 md:p-12" onClick={onClose}>
          <button className="absolute top-6 right-6 w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-[#D4AF37] hover:text-black transition-all z-10" onClick={onClose}>
            <X className="w-5 h-5" />
          </button>
          <button className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-[#D4AF37] hover:text-black transition-all z-10" onClick={(e) => { e.stopPropagation(); onNav(-1); }}>
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-[#D4AF37] hover:text-black transition-all z-10" onClick={(e) => { e.stopPropagation(); onNav(1); }}>
            <ChevronRight className="w-5 h-5" />
          </button>
          <motion.div key={item.id} initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} className="grid lg:grid-cols-5 gap-8 max-w-7xl w-full max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
            <div className="lg:col-span-3 overflow-hidden flex items-center justify-center bg-black">
              <img src={item.src} alt={item.title} className="max-h-[85vh] w-auto object-contain" />
            </div>
            <div className="lg:col-span-2 flex flex-col justify-center text-left p-4 md:p-8">
              <div className="text-xs tracking-[0.3em] uppercase text-[#D4AF37] mb-4">{item.category}</div>
              <h3 className="font-serif text-4xl md:text-5xl leading-tight mb-6">{item.title}</h3>
              <div className="luxury-divider w-24 mb-6" />
              <div className="space-y-4 text-[#BFBFBF]">
                <div>
                  <div className="text-[10px] tracking-[0.3em] uppercase text-white mb-1">Material</div>
                  <div>{item.material}</div>
                </div>
                <div>
                  <div className="text-[10px] tracking-[0.3em] uppercase text-white mb-1">Studio</div>
                  <div>New Vision Of Interior Art &middot; Bhilwara</div>
                </div>
                <div>
                  <div className="text-[10px] tracking-[0.3em] uppercase text-white mb-1">Availability</div>
                  <div>Made-to-order &middot; 6&ndash;10 weeks</div>
                </div>
              </div>
              <a href={`https://wa.me/${PHONE}?text=I'm interested in commissioning "${item.title}"`} target="_blank" rel="noreferrer" className="mt-10 inline-flex items-center justify-center gap-3 bg-[#D4AF37] text-black px-8 py-4 text-sm tracking-[0.2em] uppercase hover:bg-white transition-all">
                Commission Similar <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Process() {
  return (
    <section id="process" className="relative py-32 lg:py-48 bg-gradient-to-b from-black via-[#0a0a0a] to-black overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }} className="text-center mb-24">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-px bg-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase">The Atelier</span>
            <div className="w-12 h-px bg-[#D4AF37]" />
          </div>
          <h2 className="font-serif text-5xl md:text-7xl leading-[1.05] max-w-4xl mx-auto">
            From <em className="italic gradient-gold">whisper</em> to <em className="italic gradient-gold">heirloom.</em>
          </h2>
          <p className="text-[#BFBFBF] mt-8 max-w-2xl mx-auto text-lg">Seven deliberate steps. Hundreds of unhurried hours. One singular result.</p>
        </motion.div>
        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent -translate-y-1/2" />
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-8 relative">
            {PROCESS.map((p, i) => {
              const Icon = p.icon;
              return (
                <motion.div key={p.step} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.1 }} className="relative group">
                  <div className="flex flex-col items-center text-center">
                    <div className="text-[10px] tracking-[0.4em] uppercase text-[#D4AF37] mb-4">{p.step}</div>
                    <div className="w-20 h-20 rounded-full glass-gold flex items-center justify-center mb-6 relative group-hover:scale-110 transition-transform duration-500">
                      <Icon className="w-7 h-7 text-[#D4AF37]" />
                    </div>
                    <h3 className="font-serif text-xl mb-3">{p.title}</h3>
                    <p className="text-xs text-[#BFBFBF] leading-relaxed">{p.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  useEffect(() => {
    fetch('/api/testimonials').then(r => r.json()).then(d => setTestimonials(d.testimonials || [])).catch(() => {});
  }, []);
  return (
    <section id="testimonials" className="relative py-32 lg:py-48 max-w-[1600px] mx-auto px-6 lg:px-12">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }} className="text-center mb-20">
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="w-12 h-px bg-[#D4AF37]" />
          <span className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase">Voices</span>
          <div className="w-12 h-px bg-[#D4AF37]" />
        </div>
        <h2 className="font-serif text-5xl md:text-7xl leading-[1.05]">
          Trusted by <em className="italic gradient-gold">connoisseurs.</em>
        </h2>
      </motion.div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <motion.div key={t.id} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.1 }} className="glass p-8 lg:p-10 relative group hover:border-[#D4AF37]/40 transition-all duration-500">
            <Quote className="absolute top-6 right-6 w-12 h-12 text-[#D4AF37]/10 group-hover:text-[#D4AF37]/30 transition-colors" />
            <div className="flex gap-1 mb-6">
              {[...Array(t.rating)].map((_, k) => (
                <Star key={k} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
              ))}
            </div>
            <p className="font-serif text-lg italic leading-relaxed mb-8 text-white/90">&ldquo;{t.text}&rdquo;</p>
            <div className="luxury-divider w-12 mb-4" />
            <div className="font-medium text-white">{t.name}</div>
            <div className="text-xs tracking-[0.2em] uppercase text-[#BFBFBF] mt-1">{t.role}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function InquiryForm() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', project_type: '', budget: '', description: '' });
  const [submitting, setSubmitting] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch('/api/inquiries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      if (res.ok) {
        toast.success('Inquiry sent. Sajjan ji will respond within 24 hours.');
        setForm({ name: '', phone: '', email: '', project_type: '', budget: '', description: '' });
      } else {
        toast.error('Something went wrong. Please try again or WhatsApp directly.');
      }
    } catch {
      toast.error('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };
  const upd = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  return (
    <section id="inquiry" className="relative py-32 lg:py-48 bg-gradient-to-b from-black via-[#0a0a0a] to-black">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 1 }} id="contact">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-px bg-[#D4AF37]" />
              <span className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase">Custom Commission</span>
            </div>
            <h2 className="font-serif text-5xl md:text-6xl leading-[1.05] mb-8">
              Begin your <em className="italic gradient-gold">heirloom.</em>
            </h2>
            <p className="text-[#BFBFBF] text-lg leading-relaxed mb-8">
              Tell us about your space, your vision, your story. Every commission begins with a conversation.
            </p>
            <div className="space-y-5 text-[#BFBFBF]">
              <a href={`tel:+${PHONE}`} className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full glass-gold flex items-center justify-center group-hover:bg-[#D4AF37] group-hover:text-black transition-all">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] tracking-[0.3em] uppercase text-white">Call Studio</div>
                  <div>+91 98297 36943</div>
                </div>
              </a>
              <a href={`https://wa.me/${PHONE}`} target="_blank" rel="noreferrer" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full glass-gold flex items-center justify-center group-hover:bg-[#D4AF37] group-hover:text-black transition-all">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] tracking-[0.3em] uppercase text-white">WhatsApp</div>
                  <div>Direct message Sajjan</div>
                </div>
              </a>
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full glass-gold flex items-center justify-center group-hover:bg-[#D4AF37] group-hover:text-black transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] tracking-[0.3em] uppercase text-white">Email</div>
                  <div>{EMAIL}</div>
                </div>
              </a>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full glass-gold flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <div className="text-[10px] tracking-[0.3em] uppercase text-white">Atelier</div>
                  <div>Bhilwara 311001, Rajasthan, India</div>
                </div>
              </div>
            </div>
            <div className="mt-10 overflow-hidden border border-white/10">
              <iframe
                src="https://maps.google.com/maps?q=Bhilwara+Rajasthan&t=&z=13&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="250"
                style={{ border: 0, filter: 'invert(0.92) hue-rotate(180deg) brightness(0.9)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </motion.div>
          <motion.form onSubmit={submit} initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 1 }} className="glass p-8 lg:p-10 space-y-5 self-start">
            <div className="grid md:grid-cols-2 gap-5">
              <Input value={form.name} onChange={upd('name')} required placeholder="Your Name" className="bg-transparent border-0 border-b border-white/20 rounded-none focus-visible:ring-0 focus-visible:border-[#D4AF37] px-0 py-4 text-base" />
              <Input value={form.phone} onChange={upd('phone')} required placeholder="Phone" className="bg-transparent border-0 border-b border-white/20 rounded-none focus-visible:ring-0 focus-visible:border-[#D4AF37] px-0 py-4 text-base" />
            </div>
            <Input type="email" value={form.email} onChange={upd('email')} required placeholder="Email Address" className="bg-transparent border-0 border-b border-white/20 rounded-none focus-visible:ring-0 focus-visible:border-[#D4AF37] px-0 py-4 text-base" />
            <div className="grid md:grid-cols-2 gap-5">
              <select value={form.project_type} onChange={upd('project_type')} required className="bg-transparent border-0 border-b border-white/20 rounded-none px-0 py-4 text-base text-white focus:outline-none focus:border-[#D4AF37] [&>option]:bg-black">
                <option value="">Project Type</option>
                <option>Interior Art Installation</option>
                <option>Custom Furniture</option>
                <option>Wooden Sculpture</option>
                <option>CNC / Laser Project</option>
                <option>Decorative Pieces</option>
                <option>Full Interior Design</option>
              </select>
              <select value={form.budget} onChange={upd('budget')} className="bg-transparent border-0 border-b border-white/20 rounded-none px-0 py-4 text-base text-white focus:outline-none focus:border-[#D4AF37] [&>option]:bg-black">
                <option value="">Budget Range</option>
                <option>&#x20B9;25k &ndash; &#x20B9;1L</option>
                <option>&#x20B9;1L &ndash; &#x20B9;5L</option>
                <option>&#x20B9;5L &ndash; &#x20B9;15L</option>
                <option>&#x20B9;15L+</option>
              </select>
            </div>
            <Textarea value={form.description} onChange={upd('description')} required rows={4} placeholder="Describe your vision, space, references..." className="bg-transparent border-0 border-b border-white/20 rounded-none focus-visible:ring-0 focus-visible:border-[#D4AF37] px-0 py-4 text-base resize-none" />
            <Button type="submit" disabled={submitting} className="w-full bg-[#D4AF37] text-black hover:bg-white py-7 text-xs tracking-[0.3em] uppercase font-medium rounded-none mt-6">
              {submitting ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Sending</> : <>Submit Inquiry <Send className="w-4 h-4 ml-2" /></>}
            </Button>
            <p className="text-xs text-[#BFBFBF]/60 text-center">Your inquiry is private. Sajjan ji responds personally within 24 hours.</p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-16 px-6 lg:px-12 max-w-[1600px] mx-auto">
      <div className="grid md:grid-cols-4 gap-12 mb-16">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full border border-[#D4AF37] flex items-center justify-center">
              <span className="font-serif text-[#D4AF37] italic">S</span>
            </div>
            <div>
              <div className="font-serif text-lg">Sajjan Suthar</div>
              <div className="text-[10px] tracking-[0.3em] uppercase text-[#BFBFBF]">Atelier &middot; Est. 2008</div>
            </div>
          </div>
          <p className="text-[#BFBFBF] max-w-md text-sm leading-relaxed mb-6">
            New Vision Of Interior Art &mdash; Bespoke handcrafted creations, custom furniture, CNC &amp; laser design from the heart of Rajasthan to the world.
          </p>
          <div className="flex gap-3">
            <a href="https://instagram.com/cnc_artexpert_9829736943" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-[#D4AF37] hover:text-black transition-all">
              <Instagram className="w-4 h-4" />
            </a>
            <a href={`https://wa.me/${PHONE}`} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-[#D4AF37] hover:text-black transition-all">
              <MessageCircle className="w-4 h-4" />
            </a>
            <a href={`mailto:${EMAIL}`} className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-[#D4AF37] hover:text-black transition-all">
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
        <div>
          <div className="text-[10px] tracking-[0.3em] uppercase text-[#D4AF37] mb-4">Explore</div>
          <ul className="space-y-2 text-sm text-[#BFBFBF]">
            <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
            <li><a href="#collections" className="hover:text-white transition-colors">Collections</a></li>
            <li><a href="#gallery" className="hover:text-white transition-colors">Gallery</a></li>
            <li><a href="#process" className="hover:text-white transition-colors">Process</a></li>
            <li><a href="#inquiry" className="hover:text-white transition-colors">Commission</a></li>
          </ul>
        </div>
        <div>
          <div className="text-[10px] tracking-[0.3em] uppercase text-[#D4AF37] mb-4">Studio</div>
          <ul className="space-y-2 text-sm text-[#BFBFBF]">
            <li>Bhilwara 311001</li>
            <li>Rajasthan, India</li>
            <li>+91 98297 36943</li>
            <li className="break-all">{EMAIL}</li>
            <li className="text-xs">Tue&ndash;Sun &middot; 9 AM &ndash; 6 PM</li>
          </ul>
        </div>
      </div>
      <div className="luxury-divider mb-8" />
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#BFBFBF]/60">
        <div>&copy; {new Date().getFullYear()} Sajjan Suthar &middot; New Vision Of Interior Art. All rights reserved.</div>
        <div className="font-serif italic">Crafted in Bhilwara, Rajasthan</div>
      </div>
    </footer>
  );
}

function FloatingContacts() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      <a href={`https://wa.me/${PHONE}`} target="_blank" rel="noreferrer" className="w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-2xl hover:scale-110 transition-transform pulse-gold" title="WhatsApp">
        <MessageCircle className="w-6 h-6 text-white" />
      </a>
      <a href={`tel:+${PHONE}`} className="w-14 h-14 rounded-full bg-[#D4AF37] flex items-center justify-center shadow-2xl hover:scale-110 transition-transform" title="Call">
        <Phone className="w-5 h-5 text-black" />
      </a>
    </div>
  );
}

function App() {
  const [openItem, setOpenItem] = useState(null);
  const onNav = (dir) => {
    if (!openItem) return;
    const idx = GALLERY.findIndex(g => g.id === openItem.id);
    const next = (idx + dir + GALLERY.length) % GALLERY.length;
    setOpenItem(GALLERY[next]);
  };
  return (
    <div className="bg-[#080808] text-white min-h-screen overflow-x-hidden">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Collections />
        <Gallery onOpen={setOpenItem} />
        <Process />
        <Testimonials />
        <InquiryForm />
      </main>
      <Footer />
      <FloatingContacts />
      <Lightbox item={openItem} onClose={() => setOpenItem(null)} onNav={onNav} />
    </div>
  );
}

export default App;
