'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import {
  Phone, Mail, MapPin, MessageCircle, Instagram, ArrowRight, ArrowUpRight,
  Sparkles, Hammer, Scissors, Wrench, Palette, Crown, Star, X, ChevronLeft, ChevronRight,
  Send, Loader2, Award, Compass, Layers, CircleDot, Quote, Cpu, Maximize2, Brush, Zap, Lightbulb,
  Type, Building2, Shapes
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

// ---- BRAND CONSTANTS ----
const BRAND = {
  name: 'Sajjan Art Expert',
  hindi: 'सज्जन',
  founder: 'Sajjan K Suthar',
  studio: 'New Vision Of Interior Art',
  tagline: "Quality isn't expensive; it's PRICELESS",
  years: 17,
  phone1: '918690555736',
  phone1Display: '+91 86905 55736',
  phone2: '919829736943',
  phone2Display: '+91 98297 36943',
  email: 'artexpertsajjan@gmail.com',
  address: 'Art Expert, SK Plaza to Mirchi Mandi Road, Near Ranbanka Hotel, Bhilwara (311001)',
  city: 'Bhilwara',
  state: 'Rajasthan',
  instagram: 'cnc_artexpert_9829736943',
};

const HERO_IMAGES = [
  '/brand/storefront.jpg',
  'https://images.unsplash.com/photo-1760467830297-32e60f77d51d?crop=entropy&cs=srgb&fm=jpg&w=2400&q=85',
  '/brand/wooden-bowl.jpg',
];

// ---- COLLECTIONS (Real services) ----
const COLLECTIONS = [
  { id: 'interior-art', title: 'Interior Art', subtitle: 'Wall installations, decorative panels & jali screens', cover: 'https://images.unsplash.com/photo-1760467830297-32e60f77d51d?crop=entropy&cs=srgb&fm=jpg&w=1600&q=85', count: 24, icon: Palette },
  { id: 'wooden-crafts', title: 'Wooden Crafts', subtitle: 'Sculpted bowls, vases & hand-turned sculptures', cover: '/brand/wooden-bowl.jpg', count: 38, icon: Hammer },
  { id: 'temple-art', title: 'Temple & Pooja Art', subtitle: 'Carved doors, mandirs & sacred architectural elements', cover: 'https://images.pexels.com/photos/18499039/pexels-photo-18499039.jpeg?auto=compress&cs=tinysrgb&w=1600', count: 19, icon: Crown },
  { id: 'sculpture', title: 'Stone & Wood Sculpture', subtitle: 'Precision 2D / 3D carvings in stone & wood', cover: 'https://images.unsplash.com/photo-1657106413904-676ae8a78eaa?crop=entropy&cs=srgb&fm=jpg&w=1600&q=85', count: 31, icon: Award },
  { id: 'furniture', title: 'Custom Furniture', subtitle: 'Designer tables & architectural furniture', cover: 'https://images.unsplash.com/photo-1628826726906-e98c830f8cc5?crop=entropy&cs=srgb&fm=jpg&w=1600&q=85', count: 17, icon: Shapes },
];

// ---- GALLERY (Real photos mixed with curated portfolio pieces) ----
const GALLERY = [
  { id: 1, src: 'https://images.unsplash.com/photo-1760467830297-32e60f77d51d?crop=entropy&cs=srgb&fm=jpg&w=1400&q=85', title: 'Wooden Jali Pergola Corridor', material: 'CNC-cut Wood &amp; Stone', category: 'Interior Art' },
  { id: 2, src: 'https://images.unsplash.com/photo-1657106413904-676ae8a78eaa?crop=entropy&cs=srgb&fm=jpg&w=1400&q=85', title: 'Stone Carving Study', material: 'Hand-carved Sand Stone', category: 'Sculpture' },
  { id: 3, src: '/brand/wooden-bowl.jpg', title: 'Ebony &amp; Burl Wood Vessel', material: 'Solid Ebony &amp; Burl', category: 'Wooden Crafts' },
  { id: 4, src: '/brand/storefront.jpg', title: '\u0938\u091C\u094D\u091C\u0928 Art Expert Studio', material: 'Our Bhilwara Workshop', category: 'Workshop' },
  { id: 5, src: 'https://images.unsplash.com/photo-1628826726906-e98c830f8cc5?crop=entropy&cs=srgb&fm=jpg&w=1400&q=85', title: 'CNC Linear Lounge Table', material: 'Solid Walnut + CNC', category: 'Furniture' },
  { id: 6, src: 'https://images.pexels.com/photos/18499039/pexels-photo-18499039.jpeg?auto=compress&cs=tinysrgb&w=1400', title: 'Carved Heritage Temple Door', material: 'Hand-carved Sheesham', category: 'Temple Art' },
  { id: 7, src: 'https://images.unsplash.com/photo-1566989304192-53fd3940be27?crop=entropy&cs=srgb&fm=jpg&w=1400&q=85', title: 'Twilight Wooden Sculpture', material: 'Burnt Mango Wood', category: 'Wooden Crafts' },
  { id: 8, src: 'https://images.unsplash.com/photo-1736718651273-c925f5de1a2f?crop=entropy&cs=srgb&fm=jpg&w=1400&q=85', title: 'Mandala Laser-Cut Panel', material: 'MDF, Laser Precision', category: 'Interior Art' },
  { id: 9, src: 'https://images.unsplash.com/photo-1683458173338-6aa276c427bb?crop=entropy&cs=srgb&fm=jpg&w=1400&q=85', title: 'Geometric Console Table', material: 'Oak + Brass Inlay', category: 'Furniture' },
  { id: 10, src: '/brand/cnc-machine-1.jpg', title: 'CNC Stone Carving in Progress', material: 'Stone &amp; Marble Workshop', category: 'Workshop' },
  { id: 11, src: '/brand/cnc-machine-2.jpg', title: 'Mandala CNC Detail Cut', material: 'MDF &amp; Wood', category: 'Workshop' },
  { id: 12, src: '/brand/laser-cutting.jpg', title: 'Precision Laser Cutting', material: 'Steel, Brass &amp; ACP', category: 'Workshop' },
];

const WHY_US = [
  { title: 'Clean, Accurate Cuts', desc: 'Sub-millimeter precision on every edge.', icon: Scissors },
  { title: 'Advanced CNC Machinery', desc: 'Industrial-grade routers, laser & waterjet.', icon: Cpu },
  { title: 'Large Bed Size Capacity', desc: 'Big formats other studios simply can\u2019t handle.', icon: Maximize2 },
  { title: 'Professional Finishing', desc: 'Hand-rubbed lacquers, oils & patinas.', icon: Brush },
  { title: 'Fast & Reliable Service', desc: 'On time, every time, for 17 years.', icon: Zap },
  { title: 'New Creation & Ideas', desc: 'Original design \u2014 never copy-paste.', icon: Lightbulb },
];

const MATERIALS = [
  'MS', 'SS', 'Brass', 'Wood', 'MDF', 'Acrylic', 'Copper', 'WPC', 'ACP', 'Ply',
  'Mica', 'HPL', 'Corian', 'Veneer', 'Artificial Marble', 'Sand Stone', 'Cement Sheet', 'Alabaster'
];

const WHAT_WE_OFFER = [
  { title: 'Decorative Panels', desc: 'Statement wall art, jali screens, room dividers.', icon: Layers, img: 'https://images.unsplash.com/photo-1760467830297-32e60f77d51d?crop=entropy&cs=srgb&fm=jpg&w=1200&q=85' },
  { title: '2D / 3D Carvings', desc: 'Deities, portraits & architectural reliefs.', icon: Shapes, img: 'https://images.unsplash.com/photo-1657106413904-676ae8a78eaa?crop=entropy&cs=srgb&fm=jpg&w=1200&q=85' },
  { title: 'Signage & Lettering', desc: 'Premium branded signage in any material.', icon: Type, img: '/brand/storefront.jpg' },
  { title: 'Furniture Components', desc: 'CNC parts, inlays & one-of-one tables.', icon: Hammer, img: 'https://images.unsplash.com/photo-1628826726906-e98c830f8cc5?crop=entropy&cs=srgb&fm=jpg&w=1200&q=85' },
  { title: 'Architectural Elements', desc: 'Temple doors, mandirs & heritage details.', icon: Building2, img: 'https://images.pexels.com/photos/18499039/pexels-photo-18499039.jpeg?auto=compress&cs=tinysrgb&w=1200' },
];

const TIMELINE = [
  { year: '2008', title: 'The Beginning', desc: 'Sajjan K Suthar begins his journey in handcraft, learning the wood-shaping traditions of Rajasthan.' },
  { year: '2013', title: 'Art Expert Founded', desc: 'Studio opens in Bhilwara under the banner "New Vision Of Interior Art" \u2014 the सज्जन ART EXPERT brand is born.' },
  { year: '2017', title: 'CNC & Laser Era', desc: 'Industrial CNC routers, laser & waterjet integrated. Craftsmanship now meets technology.' },
  { year: '2020', title: 'Temples, Hotels & Villas', desc: 'Commissions for temples, boutique hotels & luxury villas across Rajasthan, Gujarat, Maharashtra.' },
  { year: '2023', title: 'Global Reach', desc: 'Bespoke pieces shipped to Dubai, Singapore & beyond. The world discovers Bhilwara.' },
  { year: '2025', title: '17 Years Strong', desc: 'A 12-artisan studio crafting heirloom pieces in 18+ materials \u2014 from MS to Alabaster.' },
];

const PROCESS = [
  { step: '01', title: 'The Idea', desc: 'Every commission begins with your story.', icon: Sparkles },
  { step: '02', title: 'The Sketch', desc: 'Hand-drawn explorations refined with intent.', icon: Compass },
  { step: '03', title: 'CNC Design', desc: '3D modeling and precision blueprints.', icon: Layers },
  { step: '04', title: 'Laser Cutting', desc: 'Sub-millimeter precision in any material.', icon: Scissors },
  { step: '05', title: 'Crafting', desc: 'Master artisans bring soul to surface.', icon: Hammer },
  { step: '06', title: 'Finishing', desc: 'Hand-rubbed oils, lacquers and patinas.', icon: Wrench },
  { step: '07', title: 'Installation', desc: 'A signed, finished heirloom in your space.', icon: Crown },
];

// ---- BRAND LOGO COMPONENT ----
function BrandLogo({ size = 40 }) {
  return (
    <div className="relative flex items-center justify-center rounded-full border-2 border-[#D4AF37]" style={{ width: size, height: size }}>
      <svg viewBox="0 0 40 40" className="absolute inset-1.5">
        <text x="20" y="27" textAnchor="middle" className="font-serif" fontSize="22" fill="#D4AF37" fontStyle="italic" fontWeight="600">Æ</text>
      </svg>
    </div>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const links = [
    { href: '#about', label: 'About' },
    { href: '#offer', label: 'Services' },
    { href: '#collections', label: 'Collections' },
    { href: '#gallery', label: 'Gallery' },
    { href: '#materials', label: 'Materials' },
    { href: '#contact', label: 'Contact' },
  ];
  return (
    <motion.nav initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass py-3' : 'py-6 bg-transparent'}`}>
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <BrandLogo />
          <div className="leading-none">
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-xl tracking-wide" style={{ fontFamily: "'Tiro Devanagari Hindi', serif" }}>{BRAND.hindi}</span>
              <span className="font-serif text-lg tracking-wide">ART EXPERT</span>
            </div>
            <div className="text-[9px] tracking-[0.3em] text-[#BFBFBF] uppercase mt-0.5">{BRAND.studio} &middot; Bhilwara</div>
          </div>
        </a>
        <div className="hidden lg:flex items-center gap-9">
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-sm tracking-wide text-[#BFBFBF] hover:text-[#D4AF37] transition-colors relative group">
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#D4AF37] group-hover:w-full transition-all duration-500" />
            </a>
          ))}
        </div>
        <a href="#inquiry" className="hidden md:inline-flex items-center gap-2 border border-[#D4AF37]/50 text-[#D4AF37] px-5 py-2.5 text-xs tracking-[0.2em] uppercase hover:bg-[#D4AF37] hover:text-black transition-all duration-500">
          Request Design <ArrowUpRight className="w-3.5 h-3.5" />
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
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-black/40" />
      <div className="absolute inset-0 grain" />
      {[...Array(20)].map((_, i) => (
        <motion.div key={i} className="absolute w-1 h-1 rounded-full bg-[#D4AF37]/40" style={{ left: `${(i * 53) % 100}%`, top: `${(i * 37) % 100}%` }} animate={{ y: [0, -100, 0], opacity: [0, 1, 0] }} transition={{ duration: 8 + (i % 6), repeat: Infinity, delay: i * 0.3 }} />
      ))}
      <motion.div style={{ opacity }} className="relative h-full flex flex-col justify-center max-w-[1600px] mx-auto px-6 lg:px-12 z-10">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.5, delay: 0.5 }} className="flex items-center gap-3 mb-8">
          <div className="w-12 h-px bg-[#D4AF37]" />
          <span className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase">सज्जन Art Expert &middot; Est. 2008 &middot; Bhilwara</span>
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.5, delay: 0.7, ease: [0.16, 1, 0.3, 1] }} className="font-serif text-5xl md:text-7xl lg:text-[8rem] leading-[0.95] tracking-tight max-w-6xl text-shadow-luxury">
          Where <em className="italic gradient-gold">Art</em>
          <br />
          Meets <span className="italic font-light">Craftsmanship.</span>
        </motion.h1>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.5, delay: 1.1 }} className="mt-10 max-w-2xl">
          <p className="text-lg md:text-xl text-[#BFBFBF] font-light leading-relaxed">
            <span className="text-white">17 years</span> of precision &amp; passion in temple doors, stone art, wooden art, MDF design, ACP cutting, sculpture &amp; artistic work.
            High-precision CNC &amp; laser cutting in 18+ materials.
          </p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.5, delay: 1.4 }} className="mt-12 flex flex-wrap gap-4">
          <a href="#gallery" className="group inline-flex items-center gap-3 bg-[#D4AF37] text-black px-8 py-4 text-sm tracking-[0.2em] uppercase font-medium hover:bg-white transition-all duration-500">
            View Gallery <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#offer" className="group inline-flex items-center gap-3 border border-white/30 text-white px-8 py-4 text-sm tracking-[0.2em] uppercase hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all duration-500">
            What We Offer
          </a>
          <a href={`https://wa.me/${BRAND.phone1}`} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-3 text-[#D4AF37] px-2 py-4 text-sm tracking-[0.2em] uppercase border-b border-[#D4AF37]/40 hover:border-[#D4AF37] transition-all">
            WhatsApp Sajjan <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5, delay: 1.8 }} className="mt-16 max-w-md hidden md:block">
          <p className="font-serif italic text-2xl text-[#D4AF37]/80">&ldquo;{BRAND.tagline}&rdquo;</p>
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
  const items = ['Temple Doors', 'Stone Art', 'Wooden Art', 'MDF Design', 'ACP Cutting', 'CNC Carving', 'Laser Cutting', 'Sculpture', 'Decorative Panels'];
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
  return (
    <section id="about" className="relative py-32 lg:py-48 max-w-[1600px] mx-auto px-6 lg:px-12">
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }} className="lg:col-span-5">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-px bg-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase">About Us</span>
          </div>
          <h2 className="font-serif text-5xl md:text-6xl leading-[1.05] mb-8">
            <span className="font-serif" style={{ fontFamily: "'Tiro Devanagari Hindi', serif" }}>सज्जन</span> <em className="italic gradient-gold">Art Expert</em>
          </h2>
          <div className="space-y-5 text-[#BFBFBF] leading-relaxed text-lg">
            <p>
              We are a company that prioritizes <span className="text-white">creativity and functionality</span> to create your dream space. With high experience and dedication, we not only design, but also provide innovative solutions that enhance the comfort and aesthetics of your space.
            </p>
            <p>
              Every project we work on with <span className="text-[#D4AF37]">full attention to detail</span>, because we believe that every space has its own story.
            </p>
          </div>
          <div className="mt-10 p-6 glass-gold">
            <div className="font-serif text-4xl gradient-gold mb-2">17 Years</div>
            <div className="text-sm text-[#BFBFBF] leading-relaxed">
              Of precision &amp; passion in Temple Door, Stone Art, Wooden Art, MDF Design, ACP Cutting, Wooden &amp; Stone Sculpture &amp; Artistic Work.
            </div>
          </div>
          <div className="mt-8">
            <div className="font-serif text-xl text-white">{BRAND.founder}</div>
            <div className="text-xs tracking-[0.3em] uppercase text-[#D4AF37] mt-1">Founder &middot; Master Artisan</div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.2 }} className="lg:col-span-7">
          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[4/5] overflow-hidden col-span-1">
              <img src="/brand/sajjan-portrait-pro.jpg" alt="Sajjan K Suthar" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="font-serif text-xl">Sajjan K Suthar</div>
                <div className="text-xs tracking-[0.2em] uppercase text-[#D4AF37] mt-1">Founder</div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="aspect-[4/3] overflow-hidden">
                <img src="/brand/storefront.jpg" alt="Art Expert Storefront, Bhilwara" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-square overflow-hidden">
                <img src="/brand/cnc-machine-1.jpg" alt="CNC carving" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 mt-4">
            <div className="aspect-square overflow-hidden">
              <img src="/brand/laser-cutting.jpg" alt="Laser cutting" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-square overflow-hidden">
              <img src="/brand/cnc-machine-2.jpg" alt="Mandala CNC" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-square overflow-hidden glass-gold flex items-center justify-center text-center p-4">
              <div>
                <div className="font-serif text-3xl gradient-gold">500+</div>
                <div className="text-[10px] tracking-[0.2em] uppercase text-[#BFBFBF] mt-2">Projects Delivered</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Timeline */}
      <div className="mt-32">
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

function WhyChooseUs() {
  return (
    <section id="why-us" className="relative py-24 lg:py-32 bg-gradient-to-b from-black via-[#0a0a0a] to-black">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }} className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-px bg-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase">Why Choose Us</span>
            <div className="w-12 h-px bg-[#D4AF37]" />
          </div>
          <h2 className="font-serif text-5xl md:text-6xl leading-[1.05]">
            Craftsmanship meets <em className="italic gradient-gold">technology.</em>
          </h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_US.map((w, i) => {
            const Icon = w.icon;
            return (
              <motion.div key={w.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.08 }} className="glass p-8 group hover:border-[#D4AF37]/40 transition-all duration-500">
                <div className="w-14 h-14 rounded-full glass-gold flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <div className="text-[10px] tracking-[0.3em] uppercase text-[#D4AF37] mb-2">{String(i + 1).padStart(2, '0')}</div>
                <h3 className="font-serif text-2xl mb-3">{w.title}</h3>
                <p className="text-[#BFBFBF] leading-relaxed">{w.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function WhatWeOffer() {
  return (
    <section id="offer" className="relative py-32 lg:py-40 max-w-[1600px] mx-auto px-6 lg:px-12">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }} className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-px bg-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase">What We Offer</span>
          </div>
          <h2 className="font-serif text-5xl md:text-7xl leading-[1.05]">
            High-precision CNC &amp; <em className="italic gradient-gold">laser cutting</em>
            <br />for all custom requirements.
          </h2>
        </div>
      </motion.div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {WHAT_WE_OFFER.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div key={s.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.08 }} className="group relative aspect-[3/4] overflow-hidden cursor-pointer">
              <img src={s.img} alt={s.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <div className="absolute inset-0 p-6 flex flex-col justify-between">
                <div className="w-12 h-12 rounded-full glass-gold flex items-center justify-center">
                  <Icon className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <h3 className="font-serif text-xl md:text-2xl mb-2 group-hover:text-[#D4AF37] transition-colors">{s.title}</h3>
                  <p className="text-sm text-[#BFBFBF] opacity-90">{s.desc}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

function Materials() {
  return (
    <section id="materials" className="relative py-32 lg:py-40 bg-gradient-to-b from-black via-[#0a0a0a] to-black overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }} className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-px bg-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase">Materials We Master</span>
            <div className="w-12 h-px bg-[#D4AF37]" />
          </div>
          <h2 className="font-serif text-5xl md:text-6xl leading-[1.05]">
            Your <em className="italic gradient-gold">choice</em> of material,
            <br />our precision cutting.
          </h2>
          <p className="text-[#BFBFBF] mt-8 max-w-2xl mx-auto text-lg">
            18+ materials. One uncompromising standard of finish.
          </p>
        </motion.div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
          {MATERIALS.map((m, i) => (
            <motion.div
              key={m}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.04 }}
              className="glass p-6 text-center group hover:bg-[#D4AF37]/10 hover:border-[#D4AF37]/40 transition-all duration-500 cursor-default"
            >
              <div className="text-[10px] tracking-[0.3em] uppercase text-[#D4AF37] mb-2">{String(i + 1).padStart(2, '0')}</div>
              <div className="font-serif text-lg md:text-xl group-hover:text-[#D4AF37] transition-colors">{m}</div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10 text-[#BFBFBF] italic">&hellip; and many more on request</div>
      </div>
    </section>
  );
}

function Collections() {
  return (
    <section id="collections" className="relative py-32 lg:py-40 max-w-[1600px] mx-auto px-6 lg:px-12">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }} className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-px bg-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase">Collections</span>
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
            <motion.a key={c.id} href="#gallery" initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.1 }} className={`group relative overflow-hidden ${isLarge ? 'lg:col-span-3' : 'lg:col-span-2'} aspect-[4/5] lg:aspect-auto lg:h-[480px] cursor-pointer`}>
              <img src={c.cover} alt={c.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
              <div className="absolute inset-0 bg-[#D4AF37]/0 group-hover:bg-[#D4AF37]/10 transition-all duration-700" />
              <div className="absolute inset-0 p-6 lg:p-8 flex flex-col justify-between">
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-full glass-gold flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                </div>
                <div>
                  <h3 className="font-serif text-2xl md:text-3xl mb-2 group-hover:text-[#D4AF37] transition-colors">{c.title}</h3>
                  <p className="text-[#BFBFBF] text-sm mb-4">{c.subtitle}</p>
                  <div className="inline-flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-white group-hover:text-[#D4AF37] transition-colors">
                    Explore <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </div>
            </motion.a>
          );
        })}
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
        <h3 className="font-serif text-2xl mb-1" dangerouslySetInnerHTML={{ __html: item.title }} />
        <p className="text-sm text-[#BFBFBF] opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100" dangerouslySetInnerHTML={{ __html: item.material }} />
      </div>
      <div className="absolute top-4 right-4 w-10 h-10 rounded-full glass-gold flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <ArrowUpRight className="w-4 h-4 text-[#D4AF37]" />
      </div>
    </motion.div>
  );
}

function Gallery({ onOpen }) {
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...Array.from(new Set(GALLERY.map(g => g.category)))];
  const filtered = filter === 'All' ? GALLERY : GALLERY.filter(g => g.category === filter);
  return (
    <section id="gallery" className="relative py-32 lg:py-40 max-w-[1600px] mx-auto px-6 lg:px-12">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }} className="text-center mb-16">
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="w-12 h-px bg-[#D4AF37]" />
          <span className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase">The Showcase</span>
          <div className="w-12 h-px bg-[#D4AF37]" />
        </div>
        <h2 className="font-serif text-5xl md:text-7xl leading-[1.05]">
          A <em className="italic gradient-gold">portfolio</em> of obsessions.
        </h2>
        <p className="text-[#BFBFBF] mt-8 max-w-2xl mx-auto text-lg">
          Real pieces, real photos &mdash; from the Sajjan Art Expert atelier in Bhilwara.
        </p>
      </motion.div>
      <div className="flex flex-wrap justify-center gap-2 mb-12">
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
              <h3 className="font-serif text-4xl md:text-5xl leading-tight mb-6" dangerouslySetInnerHTML={{ __html: item.title }} />
              <div className="luxury-divider w-24 mb-6" />
              <div className="space-y-4 text-[#BFBFBF]">
                <div>
                  <div className="text-[10px] tracking-[0.3em] uppercase text-white mb-1">Material</div>
                  <div dangerouslySetInnerHTML={{ __html: item.material }} />
                </div>
                <div>
                  <div className="text-[10px] tracking-[0.3em] uppercase text-white mb-1">Studio</div>
                  <div>{BRAND.name} &middot; Bhilwara</div>
                </div>
                <div>
                  <div className="text-[10px] tracking-[0.3em] uppercase text-white mb-1">Availability</div>
                  <div>Made-to-order &middot; 4&ndash;10 weeks</div>
                </div>
              </div>
              <a href={`https://wa.me/${BRAND.phone1}?text=Hi Sajjan ji, I'm interested in commissioning ${item.title.replace(/&amp;/g,'&')}`} target="_blank" rel="noreferrer" className="mt-10 inline-flex items-center justify-center gap-3 bg-[#D4AF37] text-black px-8 py-4 text-sm tracking-[0.2em] uppercase hover:bg-white transition-all">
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
    <section id="process" className="relative py-32 lg:py-40 bg-gradient-to-b from-black via-[#0a0a0a] to-black overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }} className="text-center mb-24">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-px bg-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase">The Atelier Process</span>
            <div className="w-12 h-px bg-[#D4AF37]" />
          </div>
          <h2 className="font-serif text-5xl md:text-7xl leading-[1.05] max-w-4xl mx-auto">
            From <em className="italic gradient-gold">idea</em> to <em className="italic gradient-gold">installation.</em>
          </h2>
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
    <section id="testimonials" className="relative py-32 lg:py-40 max-w-[1600px] mx-auto px-6 lg:px-12">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }} className="text-center mb-16">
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
    <section id="inquiry" className="relative py-32 lg:py-40 bg-gradient-to-b from-black via-[#0a0a0a] to-black">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 1 }} id="contact">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-px bg-[#D4AF37]" />
              <span className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase">Contact Us</span>
            </div>
            <h2 className="font-serif text-5xl md:text-6xl leading-[1.05] mb-6">
              Begin your <em className="italic gradient-gold">heirloom.</em>
            </h2>
            <p className="font-serif italic text-xl text-[#D4AF37]/80 mb-8">&ldquo;{BRAND.tagline}&rdquo;</p>

            <div className="space-y-5 text-[#BFBFBF]">
              <a href={`https://wa.me/${BRAND.phone1}`} target="_blank" rel="noreferrer" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full glass-gold flex items-center justify-center group-hover:bg-[#25D366] group-hover:text-white transition-all">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] tracking-[0.3em] uppercase text-white">WhatsApp Primary</div>
                  <div>{BRAND.phone1Display}</div>
                </div>
              </a>
              <a href={`https://wa.me/${BRAND.phone2}`} target="_blank" rel="noreferrer" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full glass-gold flex items-center justify-center group-hover:bg-[#25D366] group-hover:text-white transition-all">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] tracking-[0.3em] uppercase text-white">WhatsApp / Call</div>
                  <div>{BRAND.phone2Display}</div>
                </div>
              </a>
              <a href={`mailto:${BRAND.email}`} className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full glass-gold flex items-center justify-center group-hover:bg-[#D4AF37] group-hover:text-black transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] tracking-[0.3em] uppercase text-white">Email</div>
                  <div className="break-all">{BRAND.email}</div>
                </div>
              </a>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full glass-gold flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <div className="text-[10px] tracking-[0.3em] uppercase text-white">Studio Address</div>
                  <div className="leading-relaxed">{BRAND.address}</div>
                </div>
              </div>
            </div>
            <div className="mt-10 overflow-hidden border border-white/10">
              <iframe
                src="https://maps.google.com/maps?q=Ranbanka+Hotel+Bhilwara+Rajasthan&t=&z=15&ie=UTF8&iwloc=&output=embed"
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
                <option>Decorative Panels</option>
                <option>2D / 3D Carvings</option>
                <option>Temple Doors / Pooja</option>
                <option>Custom Furniture</option>
                <option>Wooden Sculpture</option>
                <option>Stone Sculpture</option>
                <option>Signage &amp; Lettering</option>
                <option>Architectural Elements</option>
                <option>Full Interior Project</option>
              </select>
              <select value={form.budget} onChange={upd('budget')} className="bg-transparent border-0 border-b border-white/20 rounded-none px-0 py-4 text-base text-white focus:outline-none focus:border-[#D4AF37] [&>option]:bg-black">
                <option value="">Budget Range</option>
                <option>&#x20B9;25k &ndash; &#x20B9;1L</option>
                <option>&#x20B9;1L &ndash; &#x20B9;5L</option>
                <option>&#x20B9;5L &ndash; &#x20B9;15L</option>
                <option>&#x20B9;15L+</option>
              </select>
            </div>
            <Textarea value={form.description} onChange={upd('description')} required rows={4} placeholder="Tell us about your space, material preferences, references..." className="bg-transparent border-0 border-b border-white/20 rounded-none focus-visible:ring-0 focus-visible:border-[#D4AF37] px-0 py-4 text-base resize-none" />
            <Button type="submit" disabled={submitting} className="w-full bg-[#D4AF37] text-black hover:bg-white py-7 text-xs tracking-[0.3em] uppercase font-medium rounded-none mt-6">
              {submitting ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Sending</> : <>Submit Inquiry <Send className="w-4 h-4 ml-2" /></>}
            </Button>
            <p className="text-xs text-[#BFBFBF]/60 text-center">Sajjan ji responds personally within 24 hours.</p>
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
            <BrandLogo />
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-lg" style={{ fontFamily: "'Tiro Devanagari Hindi', serif" }}>{BRAND.hindi}</span>
                <span className="font-serif text-lg">ART EXPERT</span>
              </div>
              <div className="text-[10px] tracking-[0.3em] uppercase text-[#BFBFBF]">{BRAND.studio}</div>
            </div>
          </div>
          <p className="text-[#BFBFBF] max-w-md text-sm leading-relaxed mb-4">
            17 years of precision &amp; passion in temple doors, stone art, wooden art, MDF design, ACP cutting, sculpture &amp; artistic work. High-precision CNC &amp; laser cutting in 18+ materials.
          </p>
          <p className="font-serif italic text-[#D4AF37]/80 mb-6">&ldquo;{BRAND.tagline}&rdquo;</p>
          <div className="flex gap-3">
            <a href={`https://instagram.com/${BRAND.instagram}`} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-[#D4AF37] hover:text-black transition-all">
              <Instagram className="w-4 h-4" />
            </a>
            <a href={`https://wa.me/${BRAND.phone1}`} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-[#D4AF37] hover:text-black transition-all">
              <MessageCircle className="w-4 h-4" />
            </a>
            <a href={`mailto:${BRAND.email}`} className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-[#D4AF37] hover:text-black transition-all">
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
        <div>
          <div className="text-[10px] tracking-[0.3em] uppercase text-[#D4AF37] mb-4">Explore</div>
          <ul className="space-y-2 text-sm text-[#BFBFBF]">
            <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
            <li><a href="#offer" className="hover:text-white transition-colors">What We Offer</a></li>
            <li><a href="#materials" className="hover:text-white transition-colors">Materials</a></li>
            <li><a href="#gallery" className="hover:text-white transition-colors">Gallery</a></li>
            <li><a href="#inquiry" className="hover:text-white transition-colors">Commission</a></li>
          </ul>
        </div>
        <div>
          <div className="text-[10px] tracking-[0.3em] uppercase text-[#D4AF37] mb-4">Studio</div>
          <ul className="space-y-2 text-sm text-[#BFBFBF]">
            <li>{BRAND.address}</li>
            <li className="pt-2">{BRAND.phone1Display}</li>
            <li>{BRAND.phone2Display}</li>
            <li className="break-all">{BRAND.email}</li>
            <li className="text-xs pt-2">Tue&ndash;Sun &middot; 9 AM &ndash; 6 PM</li>
          </ul>
        </div>
      </div>
      <div className="luxury-divider mb-8" />
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#BFBFBF]/60">
        <div>&copy; {new Date().getFullYear()} {BRAND.founder} &middot; {BRAND.name}. All rights reserved.</div>
        <div className="font-serif italic">Crafted in {BRAND.city}, {BRAND.state}</div>
      </div>
    </footer>
  );
}

function FloatingContacts() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      <a href={`https://wa.me/${BRAND.phone1}`} target="_blank" rel="noreferrer" className="w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-2xl hover:scale-110 transition-transform pulse-gold" title="WhatsApp">
        <MessageCircle className="w-6 h-6 text-white" />
      </a>
      <a href={`tel:+${BRAND.phone2}`} className="w-14 h-14 rounded-full bg-[#D4AF37] flex items-center justify-center shadow-2xl hover:scale-110 transition-transform" title="Call">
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
        <WhyChooseUs />
        <WhatWeOffer />
        <Materials />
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
