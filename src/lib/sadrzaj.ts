// Članci i stranice iz src/content.
// Astro od verzije 5 ne jamči redoslijed zapisa, pa ih ovdje uvijek slažemo po nazivu datoteke
// (članci istog datuma tako ostaju istim redom). `slug` je dio adrese izveden iz naziva datoteke.
import { getCollection } from 'astro:content';

function poRedu<T extends { id: string; filePath?: string }>(zapisi: T[]) {
  return zapisi
    .map((z) => ({ ...z, slug: z.id }))
    .sort((a, b) => ((a.filePath ?? a.id) < (b.filePath ?? b.id) ? -1 : 1));
}

export const sviClanci = async () => poRedu(await getCollection('articles'));
export const sveStranice = async () => poRedu(await getCollection('pages'));
