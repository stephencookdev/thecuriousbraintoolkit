export const categories = [
  {
    id: 'emotional-literacy',
    path: '/emotional-literacy-resources-ks2/',
    title: 'Thoughts and feelings resources for children',
    label: 'Build emotional understanding',
    description: 'Explore thoughts, feelings and body clues, with activities and guidance for the adults alongside children.',
  },
  {
    id: 'worry-anxiety',
    path: '/worry-anxiety-resources-children/',
    title: 'Worry and anxiety resources for children',
    label: 'Explore worry and anxiety',
    description: 'Explore the brain’s Safety Alarm, make time for worries and try smaller steps when worry makes things harder.',
  },
  {
    id: 'problem-solving',
    path: '/problem-solving-skills-children/',
    title: 'Everyday problem-solving skills for children',
    label: 'Build everyday problem-solving skills',
    description: 'Use a practical prompt to name an everyday problem, consider possible options and choose what to try.',
  },
] as const;

export type CategoryId = (typeof categories)[number]['id'];

// Set to zero when the Etsy promotion ends.
export const etsyDiscountPercent = 25;

export interface Resource {
  id: string;
  title: string;
  category: CategoryId;
  description: string;
  catalogueTitle?: string;
  free: boolean;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  contents: string;
  standardPrice: number; // GBP
  previewUrl?: string;
  etsyUrl: string | null;
  tesUrl: string | null;
  downloadUrl: string | null;
}

// Verified against the supplied Etsy shop on 12 October 2026.
// TES destinations remain unset until the school licence terms/links are supplied.
export const resources: Resource[] = [
  {
    "id": "thoughts-feelings-bundle",
    "standardPrice": 9.59,
    "title": "Understanding Thoughts & Feelings",
    "contents": "2 learn pages · 6 explore activities · 2 adult guides",
    "category": "emotional-literacy",
    "description": "Not sure whether to start with what your child was thinking or how they felt? This bundle gives you both toolkits, so you can start wherever your child finds it easiest.",
    "free": false,
    "etsyUrl": "https://www.etsy.com/uk/listing/4551163236/printable-child-psychology-toolkit",
    "tesUrl": null,
    "downloadUrl": null,
    "image": "/images/products/thoughts-feelings-bundle-v2.webp",
    "imageAlt": "Understanding Thoughts & Feelings: cover and a selection of toolkit pages and activities."
  },
  {
    "id": "thoughts",
    "standardPrice": 5.99,
    "contents": "1 learn page · 3 explore worksheets · 1 adult guide",
    "catalogueTitle": "Understanding Thoughts Toolkit",
    "title": "Understanding Thoughts",
    "category": "emotional-literacy",
    "description": "“They didn’t ask me to join in. They must not like me.” When your child tells you what they think it meant, it’s tempting to jump in with “I’m sure that’s not what they meant.” Use the pictures and activities to explore what happened and what your child made of it, without telling them what to think.",
    "free": false,
    "etsyUrl": "https://www.etsy.com/uk/listing/4551552256/understanding-thoughts-printable",
    "tesUrl": null,
    "downloadUrl": null,
    "image": "/images/products/thoughts-fan.webp",
    "imageAlt": "Understanding Thoughts: cover and a selection of toolkit pages and activities."
  },
  {
    "id": "feelings",
    "standardPrice": 5.99,
    "contents": "1 learn page · 3 explore worksheets · 1 adult guide",
    "catalogueTitle": "Understanding Feelings Toolkit",
    "title": "Understanding Feelings",
    "category": "emotional-literacy",
    "description": "Your child is clearly upset, but when you ask how they feel, they say, “I don’t know.” The pictures and activities give you something to look at together, so your child can begin to put words to how they feel without having to explain it all at once.",
    "free": false,
    "etsyUrl": "https://www.etsy.com/uk/listing/4551572243/understanding-feelings-printable",
    "tesUrl": null,
    "downloadUrl": null,
    "image": "/images/products/feelings-fan.webp",
    "imageAlt": "Understanding Feelings: cover and a selection of toolkit pages and activities."
  },
  {
    "id": "body-clues",
    "standardPrice": 5.99,
    "contents": "1 learn page · 3 explore worksheets · 1 adult guide",
    "title": "Understanding Body Clues",
    "category": "emotional-literacy",
    "description": "If your child can notice a tight tummy or tense shoulders more easily than name a feeling, start there. Explore what they notice and what it might mean for them.",
    "free": false,
    "etsyUrl": "https://curiousbraintoolkit.etsy.com/listing/4551573721",
    "tesUrl": null,
    "downloadUrl": null,
    "image": "/images/products/body-clues-fan.webp",
    "imageWidth": 1200,
    "imageHeight": 780,
    "imageAlt": "Understanding Body Clues toolkit cover, adult guide and sample worksheets."
  },
  {
    "id": "safety-alarm",
    "standardPrice": 6.49,
    "contents": "2 learn pages · 2 explore worksheets · 1 adult guide · 1 co-regulation guide",
    "title": "Understanding My Safety Alarm",
    "category": "worry-anxiety",
    "description": "When a child suddenly freezes, gets upset or wants to leave, explore what their body might be telling them and what an adult could do to help them feel safer.",
    "free": false,
    "etsyUrl": "https://www.etsy.com/uk/listing/4563863872/child-anxiety-toolkit-o-understanding-my",
    "tesUrl": null,
    "downloadUrl": null,
    "image": "/images/products/safety-alarm-fan.webp",
    "imageAlt": "Understanding My Safety Alarm: preview of the cover and updated toolkit pages."
  },
  {
    "id": "worry-time",
    "standardPrice": 3.49,
    "previewUrl": "/resources/worry-time/",
    "contents": "1 learn page · 1 explore worksheet · 2 adult guides",
    "title": "Worry Time",
    "category": "worry-anxiety",
    "description": "Does one worry lead straight to the next, especially at bedtime? Give your child a way to note a worry for now and agree when you’ll come back to it together.",
    "free": false,
    "etsyUrl": "https://www.etsy.com/uk/listing/4596186205/worry-time-for-kids-ages-811-o-anxiety",
    "tesUrl": null,
    "downloadUrl": null,
    "image": "/images/products/worry-time-fan.webp",
    "imageAlt": "Worry Time: preview of the cover and printable worksheets."
  },
  {
    "id": "worry-and-avoidance",
    "standardPrice": 5.99,
    "previewUrl": "/resources/have-a-go/",
    "contents": "2 learn pages · 3 explore worksheets · 1 adult guide",
    "title": "Have a Go – Worry and Avoidance",
    "category": "worry-anxiety",
    "description": "For when your child wants to join in, but the first step feels too big. Start with a worked example, then use My Smaller Steps to decide what they’d like to try and what support would help — like going in with you rather than on their own.",
    "free": false,
    "etsyUrl": "https://www.etsy.com/uk/listing/4599583258/child-anxiety-worksheets-o-worry",
    "tesUrl": null,
    "downloadUrl": null,
    "image": "/images/products/have-a-go-fan.webp",
    "imageAlt": "Have a Go – Worry and Avoidance: preview of the cover and printable worksheets."
  },
  {
    "id": "problem-solving",
    "standardPrice": 6.49,
    "contents": "1 learn page · 3 explore worksheets · 1 adult guide",
    "title": "The Problem Solving Toolkit",
    "category": "problem-solving",
    "description": "When your child says, “I don’t know what to do,” it’s tempting to jump in with an answer. This toolkit gives you a way to work it out together: what’s getting in the way, what might help, and which idea to try first. That could mean asking for help, changing the plan or making a task easier to get started on.",
    "free": false,
    "etsyUrl": "https://www.etsy.com/uk/listing/4583081926/problem-solving-toolkit-for-kids-o",
    "tesUrl": null,
    "downloadUrl": null,
    "image": "/images/products/problem-solving-fan.webp",
    "imageWidth": 1200,
    "imageHeight": 780,
    "imageAlt": "The Problem Solving Toolkit cover and sample activities from the Etsy listing."
  }
];

export function resourceBackdrop(id: string) {
  const path = '/images/products/backgrounds/' + id;
  return {
    '--backdrop': 'url(' + path + '.webp)',
    '--left-art': 'url(' + path + '-left.svg)',
    '--right-art': 'url(' + path + '-right.svg)',
    '--mobile-art': 'url(' + path + '-mobile.svg)',
  };
}
