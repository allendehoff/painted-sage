/**
 * All of the site's words and contact details live here.
 * Edit this file to change copy — no need to touch the components.
 */

// Images used by the testimonials below. To add a photo, put the file in
// src/assets/testimonials/ and import it here the same way.
import heroPhoto from '../assets/hero.jpg';

export const business = {
  name: 'Painted Sage',
  tagline: 'Animal Wellness',
  fullName: 'Painted Sage Animal Wellness',
  location: 'Lander, WY',
  serviceArea: 'Fremont County',
};

export const contact = {
  // TODO: fill in real details
  email: 'paintedsageanimalwellness@gmail.com',
  // TODO: add the phone number back once the Google Voice business number is
  // set up. Uncomment the line below with the new number, then uncomment the
  // phone code in src/components/Footer/Footer.tsx (search for "TODO").
  phone: '(307) 438-9363',
  facebookUrl: 'https://www.facebook.com/',
  instagramUrl: 'https://www.instagram.com/',
};

/** Where the "Book" / "Contact" buttons point. Swap for a booking link later. */
export const bookingHref = '#contact';

/**
 * Menu links in the header.
 *  - Links starting with "#/" go to another PAGE (e.g. "#/testimonials").
 *  - Links starting with just "#" jump to a SECTION of the home page
 *    (the part after # matches that section's id, e.g. "#rehab").
 */
export const navLinks = [
  { label: 'About rehab', href: '#rehab' },
  { label: 'Who I help', href: '#help' },
  // TODO: Testimonials page is hidden until real stories are ready.
  // To turn it back on, uncomment this line AND follow the TODOs in
  // src/App.tsx and src/routing/useRoute.ts.
  // { label: 'Testimonials', href: '#/testimonials' },
  { label: 'About Lisa', href: '#about' },
];

export const hero = {
  eyebrow: 'Fremont County, Wyoming',
  heading: 'Rehabilitative therapy and bodywork for your beloved animals.',
  body: 'Post-surgical recovery, injury rehab, senior care and conditioning and more',
  cta: 'Book a consultation',
  imageAlt: 'Lisa kneeling in a sunny field with two cattle dogs',
};

export const rehabInfo = {
  heading: 'Built for animals.',
  paragraphs: [
    'Animal rehabilitation applies the principles of human physical therapy — manual therapy, therapeutic exercise and careful progress tracking — to help animals regain strength, range of motion and comfort.',
    "I work as part of your animal's care team, alongside your veterinarian, so every step supports their medical plan.",
  ],
  sessionHeading: 'What a session can include',
  sessionItems: [
    'Gait and posture analysis',
    'Therapeutic massage and bodywork',
    'Strength, balance and gait exercises',
    'A personalized home exercise program for you to do with your pet',
    'Adjunctive modalities such as TENS, NMES, and PEMF',
    'Progress notes shared with you and your vet',
  ],
};

/** `accent` must be one of the keys in WhoIHelp.module.css (rust, brown, olive, sage). */
export const whoIHelp = {
  heading: 'Who I help',
  cards: [
    {
      title: 'After surgery',
      body: 'Safe, guided recovery following orthopedic and other procedures.',
      accent: 'rust',
    },
    {
      title: 'Injury & neurologic conditions',
      body: 'Rebuilding function after orthopedic or neurologic setbacks.',
      accent: 'brown',
    },
    {
      title: 'Senior animals',
      body: 'Easing stiffness and keeping older dogs and horses comfortable and mobile.',
      accent: 'olive',
    },
    {
      title: 'Active & working animals',
      body: 'Massage and conditioning for ranch, sport and performance animals.',
      accent: 'sage',
    },
  ],
} as const;

export const about = {
  eyebrow: 'Meet your practitioner',
  name: 'Lisa Zumbach',
  credentials: 'Certified in Veterinary Massage & Rehabilitative Therapy (CVMRT)',
  paragraphs: [
    // TODO: replace with Lisa's own words
    "[LISA'S STORY — her background, her own animals, and why she started Painted Sage.]",
    "Based in Lander and happy to travel throughout Fremont County to see clients where they're most comfortable.",
  ],
  imageAlt: 'Painted Sage illustration of a horse and dog with Indian paintbrush',
};

export const footer = {
  heading: 'Get in touch',
  body: 'Online booking is on the way. Until then, reach out directly to schedule.',
};

/**
 * TESTIMONIALS PAGE (#/testimonials)
 *
 * Each story becomes one card on the page, in the order listed here.
 * A story has:
 *  - headline:   the big title for the story
 *  - paragraphs: one or more paragraphs of text (each string = one paragraph)
 *  - attribution (optional): who it's from, e.g. "Sarah & Duke, Riverton"
 *  - images:     zero, one or several photos, each with `src` (an imported
 *                image from the top of this file) and `alt` (a short
 *                description of the photo for screen readers)
 *
 * To add a story, copy one of the { ... } blocks below and change it.
 */
export const testimonialsPage = {
  eyebrow: 'Client stories',
  heading: 'Testimonials',
  intro:
    'Every animal I work with has its own story. Here are a few from the dogs, horses and people I have been lucky to help.',
  stories: [
    {
      // TODO: replace with a real client story and photo
      headline: '[STORY HEADLINE — e.g. "Back on the trail after TPLO surgery"]',
      paragraphs: [
        '[What was going on with the animal, and why the owner reached out.]',
        '[How rehab helped, in the client’s own words if possible.]',
      ],
      attribution: '[Client name & animal, town]',
      images: [{ src: heroPhoto, alt: '[Describe the photo]' }],
    },
    {
      // TODO: replace with a real client story and photos
      headline: '[STORY HEADLINE]',
      paragraphs: ['[A short story with two photos — the page lays them out side by side.]'],
      attribution: '[Client name & animal, town]',
      images: [
        { src: heroPhoto, alt: '[Describe the first photo]' },
        { src: heroPhoto, alt: '[Describe the second photo]' },
      ],
    },
  ],
};
