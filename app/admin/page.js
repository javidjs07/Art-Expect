'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Sparkles, Loader2, Trash2, Check, X, Image as ImageIcon, Wand2, Eye, Crop, Camera, Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import Link from 'next/link';

const CATEGORIES = ['Interior Art', 'Wooden Crafts', 'Furniture', 'Laser & CNC', 'Antique & Decorative', 'Workshop'];

const CROPS = [
  { key: 'hero', label: 'Hero Banner', icon: ImageIcon, desc: '21:9 cinematic' },
  { key: 'gallery', label: 'Gallery', icon: Eye, desc: '4:5 showroom' },
  { key: 'product', label: 'Product', icon: Crop, desc: '1:1 focused' },
  { key: 'mobile', label: 'Mobile', icon: Smartphone, desc: '9:16 phone' },
];

function UploadForm({ onUploaded }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [title, setTitle] = useState('');
  const [material, setMaterial] = useState('');
  const [category, setCategory] = useState('Wooden Crafts');
  const [description, setDescription] = useState('');
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const [lastResult, setLastResult] = useState(null);

  const onFile = useCallback((f) => {
    if (!f || !f.type?.startsWith('image/')) {
      toast.error('Please choose a valid image file.');
      return;
    }
    setFile(f);
    setPreview(URL.createObjectURL(f));
    if (!title) setTitle(f.name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' '));
  }, [title]);

  const upload = async (e) => {
    e?.preventDefault();
    if (!file) return toast.error('Please pick an image first.');
    setUploading(true);
    setProgress(5);
    setStage('Uploading original...');

    const fd = new FormData();
    fd.append('file', file);
    fd.append('title', title || 'Untitled Work');
    fd.append('material', material || 'Mixed Media');
    fd.append('category', category);
    fd.append('description', description);

    // Simulated stage indicator while server processes
    const stages = [
      [15, 'Uploading original...'],
      [30, 'Normalizing color histogram...'],
      [45, 'AI upscaling to HD...'],
      [60, 'Sharpening details...'],
      [72, 'Smart-cropping Hero (21:9)...'],
      [80, 'Smart-cropping Gallery (4:5)...'],
      [88, 'Smart-cropping Product (1:1)...'],
      [94, 'Smart-cropping Mobile (9:16)...'],
    ];
    let stageIdx = 0;
    const stageT = setInterval(() => {
      if (stageIdx < stages.length) {
        setProgress(stages[stageIdx][0]);
        setStage(stages[stageIdx][1]);
        stageIdx += 1;
      }
    }, 700);

    try {
      const res = await fetch('/api/works/upload', { method: 'POST', body: fd });
      clearInterval(stageT);
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || 'Upload failed');
      }
      const data = await res.json();
      setProgress(100);
      setStage('Done.');
      toast.success('Image enhanced & added to gallery.');
      setLastResult(data.work);
      onUploaded?.();
      // Reset form (but keep last result visible)
      setFile(null);
      setPreview(null);
      setTitle('');
      setMaterial('');
      setDescription('');
    } catch (err) {
      clearInterval(stageT);
      toast.error(err.message);
    } finally {
      setUploading(false);
      setTimeout(() => { setProgress(0); setStage(''); }, 1500);
    }
  };

  return (
    <div className="grid lg:grid-cols-5 gap-8">
      {/* Dropzone */}
      <form onSubmit={upload} className="lg:col-span-3 space-y-6">
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => { e.preventDefault(); setDragOver(false); onFile(e.dataTransfer.files?.[0]); }}
          className={`relative border-2 border-dashed transition-all duration-300 ${dragOver ? 'border-[#D4AF37] bg-[#D4AF37]/5' : 'border-white/15 hover:border-[#D4AF37]/50'} aspect-[4/3] flex items-center justify-center overflow-hidden cursor-pointer`}
          onClick={() => document.getElementById('fileInput').click()}
        >
          {preview ? (
            <>
              <img src={preview} alt="" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/30" />
              <button type="button" onClick={(e) => { e.stopPropagation(); setFile(null); setPreview(null); }} className="absolute top-4 right-4 w-10 h-10 rounded-full glass-gold flex items-center justify-center z-10">
                <X className="w-4 h-4 text-[#D4AF37]" />
              </button>
              <div className="relative z-10 text-center">
                <Check className="w-12 h-12 mx-auto text-[#D4AF37] mb-3" />
                <div className="font-serif text-xl">{file?.name}</div>
                <div className="text-xs text-[#BFBFBF] mt-2">{(file?.size / 1024 / 1024).toFixed(2)} MB &middot; Click to change</div>
              </div>
            </>
          ) : (
            <div className="text-center px-8">
              <div className="w-20 h-20 rounded-full glass-gold flex items-center justify-center mx-auto mb-6">
                <Upload className="w-8 h-8 text-[#D4AF37]" />
              </div>
              <div className="font-serif text-2xl mb-2">Drop your photo here</div>
              <div className="text-sm text-[#BFBFBF] mb-6">Or click to browse &middot; JPG, PNG, WEBP up to 20MB</div>
              <div className="inline-flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase text-[#D4AF37] glass-gold px-4 py-2">
                <Sparkles className="w-3 h-3" /> AI Enhancement Active
              </div>
            </div>
          )}
          <input
            id="fileInput"
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(e) => onFile(e.target.files?.[0])}
          />
        </div>

        {/* Pipeline preview */}
        <div className="glass p-6">
          <div className="text-[10px] tracking-[0.3em] uppercase text-[#D4AF37] mb-4">AI Enhancement Pipeline</div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {['Auto Color Correct', 'HD Upscale', 'Pro Sharpen', 'Smart 4-Crops'].map((step, i) => (
              <div key={step} className="text-center">
                <div className="w-10 h-10 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 mx-auto mb-2 flex items-center justify-center">
                  <span className="text-[#D4AF37] text-xs">{String(i+1).padStart(2,'0')}</span>
                </div>
                <div className="text-[10px] tracking-wider text-[#BFBFBF]">{step}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Progress */}
        <AnimatePresence>
          {uploading && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="glass-gold p-6">
              <div className="flex items-center gap-3 mb-3">
                <Wand2 className="w-5 h-5 text-[#D4AF37] animate-pulse" />
                <span className="text-sm font-medium">{stage}</span>
                <span className="ml-auto text-[#D4AF37] font-medium">{progress}%</span>
              </div>
              <div className="h-1 bg-black/50 overflow-hidden rounded-full">
                <motion.div className="h-full bg-gradient-to-r from-[#D4AF37] to-[#B87333]" animate={{ width: `${progress}%` }} transition={{ duration: 0.4 }} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </form>

      {/* Side panel */}
      <div className="lg:col-span-2 space-y-5">
        <div className="space-y-2">
          <label className="text-[10px] tracking-[0.3em] uppercase text-[#D4AF37]">Title</label>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Ebony Crescent Vase" className="bg-transparent border-0 border-b border-white/20 rounded-none focus-visible:ring-0 focus-visible:border-[#D4AF37] px-0 py-3 text-base" />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] tracking-[0.3em] uppercase text-[#D4AF37]">Material</label>
          <Input value={material} onChange={(e) => setMaterial(e.target.value)} placeholder="Sheesham &amp; Mango Wood" className="bg-transparent border-0 border-b border-white/20 rounded-none focus-visible:ring-0 focus-visible:border-[#D4AF37] px-0 py-3 text-base" />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] tracking-[0.3em] uppercase text-[#D4AF37]">Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full bg-transparent border-0 border-b border-white/20 rounded-none px-0 py-3 text-base text-white focus:outline-none focus:border-[#D4AF37] [&>option]:bg-black">
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-[10px] tracking-[0.3em] uppercase text-[#D4AF37]">Description</label>
          <Textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} placeholder="A story about this piece..." className="bg-transparent border-0 border-b border-white/20 rounded-none focus-visible:ring-0 focus-visible:border-[#D4AF37] px-0 py-3 text-base resize-none" />
        </div>
        <Button type="submit" disabled={!file || uploading} onClick={upload} className="w-full bg-[#D4AF37] text-black hover:bg-white py-7 text-xs tracking-[0.3em] uppercase font-medium rounded-none">
          {uploading ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Processing</> : <><Wand2 className="w-4 h-4 mr-2" /> Enhance &amp; Publish</>}
        </Button>
      </div>

      {/* Result preview */}
      <AnimatePresence>
        {lastResult && (
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-5 mt-4">
            <div className="flex items-center gap-3 mb-6">
              <Sparkles className="w-5 h-5 text-[#D4AF37]" />
              <h3 className="font-serif text-2xl">Just enhanced: <em className="italic gradient-gold">{lastResult.title}</em></h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {CROPS.map(c => {
                const Icon = c.icon;
                const v = lastResult.variants?.[c.key];
                return (
                  <div key={c.key} className="glass p-3 group">
                    <div className="aspect-square overflow-hidden mb-3 bg-black/40">
                      {v && <img src={v.url} alt={c.label} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />}
                    </div>
                    <div className="flex items-center gap-2 mb-1">
                      <Icon className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <div className="text-[10px] tracking-[0.3em] uppercase text-[#D4AF37]">{c.label}</div>
                    </div>
                    <div className="text-xs text-[#BFBFBF]">{c.desc} &middot; {v?.width}&times;{v?.height}</div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function WorksList({ works, onDeleted }) {
  const del = async (id) => {
    if (!confirm('Remove this work from the gallery?')) return;
    try {
      const res = await fetch(`/api/works/${id}`, { method: 'DELETE' });
      if (res.ok) { toast.success('Removed.'); onDeleted?.(); }
    } catch { toast.error('Failed to delete'); }
  };
  if (!works.length) return null;
  return (
    <div className="mt-20">
      <div className="flex items-center justify-between mb-8">
        <h2 className="font-serif text-3xl">Your Published Works <span className="text-[#D4AF37]">({works.length})</span></h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {works.map((w) => (
          <motion.div key={w.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass group relative overflow-hidden">
            <div className="aspect-[4/5] overflow-hidden">
              <img src={w.variants?.gallery?.url || w.variants?.product?.url || w.variants?.original?.url} alt={w.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
            <div className="p-4">
              <div className="text-[10px] tracking-[0.3em] uppercase text-[#D4AF37] mb-1">{w.category}</div>
              <div className="font-serif text-lg leading-tight">{w.title}</div>
              <div className="text-xs text-[#BFBFBF] mt-1">{w.material}</div>
            </div>
            <button onClick={() => del(w.id)} className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/70 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-red-600">
              <Trash2 className="w-4 h-4 text-white" />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function AdminPage() {
  const [works, setWorks] = useState([]);
  const load = async () => {
    try {
      const res = await fetch('/api/works');
      const data = await res.json();
      setWorks(data.works || []);
    } catch {}
  };
  useEffect(() => { load(); }, []);

  return (
    <div className="bg-[#080808] text-white min-h-screen">
      <header className="border-b border-white/5 py-6">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full border border-[#D4AF37] flex items-center justify-center">
              <span className="font-serif text-[#D4AF37] italic">S</span>
            </div>
            <div className="leading-none">
              <div className="font-serif text-lg">Sajjan Suthar &middot; Studio Admin</div>
              <div className="text-[10px] tracking-[0.3em] uppercase text-[#BFBFBF] mt-0.5">AI-enhanced upload</div>
            </div>
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/admin/inquiries" className="text-xs tracking-[0.2em] uppercase text-[#D4AF37] hover:text-white transition-colors">Inquiries</Link>
            <Link href="/" className="text-xs tracking-[0.2em] uppercase text-[#BFBFBF] hover:text-[#D4AF37] transition-colors">View Public Site &rarr;</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto px-6 lg:px-12 py-16">
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-px bg-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase">Upload Studio</span>
          </div>
          <h1 className="font-serif text-5xl md:text-6xl leading-[1.05] mb-4">
            Upload &amp; <em className="italic gradient-gold">AI-enhance</em> your work.
          </h1>
          <p className="text-[#BFBFBF] text-lg max-w-2xl">
            Drop any photo. Our pipeline auto-upscales, denoises, sharpens, color-corrects, and crops it into four luxury-ready variants &mdash; then publishes it instantly to your gallery.
          </p>
        </div>

        <UploadForm onUploaded={load} />
        <WorksList works={works} onDeleted={load} />
      </main>
    </div>
  );
}
