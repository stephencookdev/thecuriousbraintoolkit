import sharp from 'sharp';
import { freeResources, previewImage, previewVariants } from '../../src/data/free-resources.ts';

for (const resource of freeResources) {
  const original = sharp('public' + previewImage(resource).src);
  const { width, height } = await original.metadata();
  if (width !== resource.width || height !== resource.height) {
    throw new Error(`Update dimensions for ${resource.slug} to ${width} × ${height}`);
  }
  for (const variant of previewVariants(resource)) {
    await original.clone()
      .resize({ width: variant.width, kernel: sharp.kernel.lanczos3, fastShrinkOnLoad: false })
      .sharpen({ sigma: 0.55, m1: 0.4, m2: 0.8 })
      .webp({ lossless: true, effort: 6 })
      .toFile('public' + variant.src);
  }
}
