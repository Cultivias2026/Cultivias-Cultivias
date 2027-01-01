import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const authorsCollection = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/authors' }),
  schema: z.object({
    name: z.string(),
    slug: z.string(),
    title: z.string(),
    role: z.enum(['expert', 'editor']),
    bio_short: z.string(),
    bio_long: z.string(),
    avatar: z.string(),
    expertise: z.array(z.string()).optional(),
    social: z.object({
      linkedin: z.string().optional(),
      web: z.string().optional(),
      email: z.string().optional(),
    }).optional(),
  }),
});

const articlesCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(['voce', 'povrce', 'bilje', 'vijesti']),
    author: z.string(), // slug autora
    expert_reviewed: z.boolean().default(false),
    publishedAt: z.union([z.string(), z.date()]).transform(v =>
      v instanceof Date ? v.toISOString().split('T')[0] : v
    ),
    updatedAt: z.union([z.string(), z.date()]).nullable().optional().transform(v =>
      v instanceof Date ? v.toISOString().split('T')[0] : (v ?? undefined)
    ),
    readTime: z.number(),
    perex: z.string(),
    image: z.string(),
    // Naslovna slika je generirana umjetnom inteligencijom: na njoj se prikazuje oznaka "AI" i kratki tekst.
    imageAI: z.boolean().default(false),
    // Opisni alternativni tekst naslovne slike (što je na fotografiji). Ako nije zadan, koristi se naslov članka.
    imageAlt: z.string().optional(),
    tags: z.array(z.string()).default([]),
    related_articles: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    editors_pick: z.boolean().default(false),
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
    canonicalUrl: z.string().optional(),
    ogImage: z.string().optional(),
    noindex: z.boolean().default(false),
    // Dijeljenje na društvenim mrežama: 'ne' = nigdje gumba, 'bez-clanka' = bez gumba za cijeli članak.
    // Zdravstveni članci (oznake zdravlje, kalorije, cajevi) ionako nemaju gumb za cijeli članak.
    dijeljenje: z.enum(['ne', 'bez-clanka']).optional(),
    // Kartica "Pročitajte sljedeće" na kraju članka (slug članka i kratki razlog)
    sljedece: z.object({ slug: z.string(), tekst: z.string().optional() }).optional(),
    // Okvir "Ukratko" (profil biljke) – umeće se iza uvodnog odlomka
    ukratko: z.object({
      naslov: z.string().optional(),
      stavke: z.array(z.object({ k: z.string(), v: z.string() })),
      izvori: z.array(z.string()).optional(),
    }).optional(),
    // Kalendar radova po mjesecima (prikazuje se unutar okvira Ukratko)
    kalendar: z.object({
      napomena: z.string().optional(),
      redovi: z.array(z.object({
        radnja: z.string(),
        vrsta: z.enum(['sjetva', 'sadnja', 'cvatnja', 'berba', 'rezidba', 'njega']),
        mjeseci: z.array(z.number().int().min(1).max(12)),
        moguce: z.array(z.number().int().min(1).max(12)).optional(),
        opis: z.string().optional(),
      })),
    }).optional(),
    // Crveni okvir "Oprez" – umeće se iza uvodnog odlomka (iza okvira Ukratko)
    oprez: z.object({
      stavke: z.array(z.string()),
      vise: z.string().optional(),
      viseTekst: z.string().optional(),
    }).optional(),
    // Video s YouTubea – sam se umeće ispod uvodnog odlomka, iznad okvira Ukratko.
    // Sličica videa: public/images/video/<id>.webp (960×540) i <id>-640.webp (640×360).
    // Player se učitava tek na zahtjev posjetitelja, pa video ne usporava učitavanje stranice.
    video: z.object({
      id: z.string().regex(/^[A-Za-z0-9_-]{11}$/), // YouTube ID, npr. wxtMVmZMwuo
      naslov: z.string(),
      trajanje: z.string().optional(), // npr. "1:14"
    }).optional(),
  }),
});

const settingsCollection = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/settings' }),
  schema: z.object({
    siteName: z.string(),
    tagline: z.string(),
    description: z.string(),
    colorPrimary: z.string(),
    colorPrimaryDark: z.string(),
    colorAccent: z.string(),
    colorAccentDark: z.string(),
    colorDark: z.string(),
    colorBgMint: z.string(),
    colorBgPale: z.string(),
    navLinks: z.array(z.object({ label: z.string(), href: z.string() })),
    social: z.object({
      facebook: z.string().optional(),
      instagram: z.string().optional(),
      youtube: z.string().optional(),
    }),
    footerCopyright: z.string(),
    footerTagline: z.string(),
    newsletterHeading: z.string(),
    newsletterSubtext: z.string(),
    newsletterNote: z.string(),
    // slug članka koji stoji na vrhu naslovnice (neobavezno)
    naslovnicaGlavniClanak: z.string().optional(),
    // 3 članka u fokusu naslovnice: prvi je glavni, ostala dva su bočne kartice (neobavezno)
    naslovnicaFokus: z.array(z.string()).optional(),
  }),
});

const pagesCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    ogImage: z.string().optional(),
    noindex: z.boolean().default(false),
    showInNav: z.boolean().default(false),
  }),
});

export const collections = {
  authors: authorsCollection,
  articles: articlesCollection,
  settings: settingsCollection,
  pages: pagesCollection,
};
