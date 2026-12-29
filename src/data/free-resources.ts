export const freeResources = [
  { slug: 'safety-alarm-support-cards', title: 'Safety Alarm Support Cards', description: 'Four printable cards to help you and your child explore what might help when things feel overwhelming.', width: 1440, height: 810 },
  { slug: 'after-a-child-has-felt-overwhelmed', title: 'After a Child Has Felt Overwhelmed', description: 'Five curious questions to help you talk together after an overwhelming moment.', width: 1019, height: 1440 },
  { slug: 'when-a-child-says-i-cant', title: 'When a Child Says “I Can’t”', description: 'Prompts to explore what feels difficult and what might make a next step possible.', width: 1019, height: 1440 },
];

type Preview = Pick<(typeof freeResources)[number], 'slug' | 'width' | 'height'>;

export function previewVariants({ slug, width, height }: Preview) {
  const widths = width > height
    ? [96, 106, 116, 130, 160, 192, 232, 260, 288, 320, 346, 390, 426, 512, 624, 692, 852, 1040, 1280]
    : [170, 192, 219, 256, 288, 340, 384, 438, 510, 576, 657, 876];
  return widths.filter(w => w < width).map(w => ({
    width: w,
    src: `/images/free-resources/${slug}-preview-${w}.webp`,
  }));
}

export function previewImage(resource: Preview) {
  const { slug, width, height } = resource;
  const src = `/images/free-resources/${slug}-preview.webp`;
  const srcset = [...previewVariants(resource), { src, width }]
    .map(image => `${image.src} ${image.width}w`).join(', ');
  return { src, srcset, width, height };
}
