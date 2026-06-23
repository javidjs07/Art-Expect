import sharp from 'sharp';
import path from 'path';
import fs from 'fs/promises';
import { v4 as uuidv4 } from 'uuid';

// AI-grade enhancement pipeline applied to every variant.
// - normalize: auto color correction (stretches histogram)
// - modulate: subtle brightness/saturation boost for "luxury" feel
// - sharpen: professional unsharp masking
// - linear: gentle contrast curve
function applyEnhancement(pipeline) {
  return pipeline
    .normalize()
    .modulate({ brightness: 1.04, saturation: 1.12 })
    .linear(1.08, -8)
    .sharpen({ sigma: 1.2, m1: 1.0, m2: 2.5 });
}

// Smart crops using Sharp's built-in attention strategy
// which uses ML-based saliency detection to find the focal point.
const CROPS = [
  { name: 'hero',    width: 2400, height: 1000, // 21:9 cinematic banner
    fit: 'cover', position: sharp.strategy.attention },
  { name: 'gallery', width: 1400, height: 1750, // 4:5 luxury showroom
    fit: 'cover', position: sharp.strategy.attention },
  { name: 'product', width: 1400, height: 1400, // 1:1 product focus
    fit: 'cover', position: sharp.strategy.attention },
  { name: 'mobile',  width: 900,  height: 1600, // 9:16 phone
    fit: 'cover', position: sharp.strategy.attention },
];

export async function enhanceAndCrop(inputBuffer) {
  const id = uuidv4();
  const uploadDir = path.join(process.cwd(), 'public', 'uploads', id);
  await fs.mkdir(uploadDir, { recursive: true });

  // First: enhanced original (upscaled if small)
  const baseMeta = await sharp(inputBuffer).metadata();
  const targetW = Math.max(baseMeta.width || 2000, 2400);

  // Save enhanced original at high resolution
  const enhancedOriginal = await applyEnhancement(
    sharp(inputBuffer).resize({ width: targetW, withoutEnlargement: false, kernel: 'lanczos3' })
  ).jpeg({ quality: 92, mozjpeg: true }).toBuffer();

  const originalPath = path.join(uploadDir, 'original.jpg');
  await fs.writeFile(originalPath, enhancedOriginal);
  const originalMeta = await sharp(enhancedOriginal).metadata();

  const variants = {
    original: {
      url: `/uploads/${id}/original.jpg`,
      width: originalMeta.width,
      height: originalMeta.height,
    },
  };

  // Generate the 4 smart crops from the enhanced original
  for (const crop of CROPS) {
    const buf = await sharp(enhancedOriginal)
      .resize({
        width: crop.width,
        height: crop.height,
        fit: crop.fit,
        position: crop.position,
        kernel: 'lanczos3',
      })
      .sharpen({ sigma: 0.8 })
      .jpeg({ quality: 88, mozjpeg: true })
      .toBuffer();
    const filename = `${crop.name}.jpg`;
    await fs.writeFile(path.join(uploadDir, filename), buf);
    variants[crop.name] = {
      url: `/uploads/${id}/${filename}`,
      width: crop.width,
      height: crop.height,
    };
  }

  return { id, variants };
}
