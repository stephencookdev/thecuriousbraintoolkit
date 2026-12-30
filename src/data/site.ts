// Add only confirmed contact and social destinations.
export const site = {
  name: 'The Curious Brain Toolkit®️',
  creator: { name: 'Dr Sarah Cook', role: 'Clinical Psychologist' },
  tagline: 'Psychology-informed tools, made curious and accessible.',
  etsyUrl: 'https://www.etsy.com/uk/shop/CuriousBrainToolkit' as string | null,
  instagramUrl: 'https://www.instagram.com/thecuriousbraintoolkit/' as string | null,
  tiktokUrl: 'https://www.tiktok.com/@curiousbraintoolkit',
  contactEmail: 'hello@thecuriousbraintoolkit.co.uk',
};

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'Resources', href: '/resources/' },
  { label: 'About Sarah', href: '/about/' },
];

export const policyPages = [
  { slug: 'privacy-policy', title: 'Privacy Policy' },
  { slug: 'cookie-policy', title: 'Cookie Policy' },
  { slug: 'terms-of-use', title: 'Terms of Use' },
  { slug: 'resource-licensing', title: 'Resource Licensing' },
];
