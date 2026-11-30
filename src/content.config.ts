// Describes the shape of everything in the /content folder. If someone makes
// a typo in a content file (missing field, wrong option), the build stops with
// a message pointing to the exact file and field instead of breaking the site.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const optionalText = z.string().trim().optional().default('');
const optionalUrl = z.union([z.literal(''), z.url()]).optional().default('');
// A picture in public/images, written like "/images/roses.webp". Empty hides it.
const image = optionalText;

const settings = defineCollection({
  loader: glob({ pattern: 'settings.yaml', base: './content' }),
  schema: z.object({
    businessName: z.string(),
    therapistName: z.string(),
    logo: image,
    logoPortrait: image,
    logoAlt: optionalText,
    credentials: optionalText,
    license: optionalText,
    description: z.string(),
    phone: z.string(),
    email: z.email(),
    bookingUrl: z.url(),
    facebookUrl: optionalUrl,
    instagramUrl: optionalUrl,
    serviceArea: optionalText,
    hours: optionalText,
    contactFormUrl: optionalUrl,
  }),
});

const services = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/services' }),
  schema: z.object({
    name: z.string(),
    category: z.string(),
    booking: z.enum(['online', 'contact']).default('online'),
    // Each length/price this service comes in. `link` is that option's page
    // on Square; without one, the general booking page is used.
    options: z
      .array(z.object({ length: z.string(), price: z.string(), link: optionalUrl }))
      .min(1, 'Add at least one option (length and price).'),
    featured: z.boolean().default(false),
    note: optionalText,
    hidden: z.boolean().default(false),
  }),
});

const icon = z.enum(['home', 'office', 'leaf', 'gather']);

const home = z.object({
  title: z.string(),
  pageBackground: image,
  hero: z.object({
    eyebrow: z.string(),
    heading: z.string(),
    text: z.string(),
    image,
  }),
  marquee: z.array(z.string()).default([]),
  places: z.object({
    heading: z.string(),
    background: image,
    items: z.array(
      z.object({ title: z.string(), subtitle: z.string(), text: z.string(), icon }),
    ),
  }),
  services: z.object({ heading: z.string(), text: z.string(), background: image }),
  about: z.object({ heading: z.string(), quote: z.string(), text: z.string() }),
  cta: z.object({ heading: z.string(), text: z.string(), image }),
});

const servicesPage = z.object({
  title: z.string(),
  pageBackground: image,
  heading: z.string(),
  intro: z.string(),
  headerImage: image,
  categories: z.array(
    z.object({ id: z.string(), title: z.string(), text: optionalText, background: image }),
  ),
});

const about = z.object({
  title: z.string(),
  pageBackground: image,
  heading: z.string(),
  headerImage: image,
  photo: optionalText,
  photoAlt: optionalText,
  vision: z.object({ heading: z.string(), text: z.string(), background: image }),
});

const contact = z.object({
  title: z.string(),
  pageBackground: image,
  heading: z.string(),
  intro: z.string(),
  headerImage: image,
});

// One collection per page file, so an error names the exact page and field.
const page = <T extends z.ZodType>(file: string, schema: T) =>
  defineCollection({ loader: glob({ pattern: file, base: './content/pages' }), schema });

export const collections = {
  settings,
  services,
  homePage: page('home.md', home),
  servicesPage: page('services.md', servicesPage),
  aboutPage: page('about.md', about),
  contactPage: page('contact.md', contact),
};
