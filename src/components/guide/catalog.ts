import { frontmatter } from '../../content/guide/catalog.md';

export interface Section {
  id: string;
  title: string;
  short: string;
  path?: string;
  aliases?: string[];
  questions?: { question: string; answer: string }[];
}

interface Entry {
  title: string;
  keywords: string;
}
export interface Topic extends Entry {
  id: string;
  url?: string;
}
interface Category {
  id: string;
  title: string;
  subtitle: string;
  topics: Topic[];
}
export interface Tip extends Topic {
  caption?: string;
  anchor?: string;
  topic?: string;
  path: string;
  steps: string[];
  result: string | [string, string][];
  note: string;
}

export const relatedSearch: { query: string; links: [topic: string, anchor: string, title: string][] }[] =
  frontmatter.relatedSearch;
export const categories: Category[] = frontmatter.categories;
export const groups: { title: string; tips: Tip[] }[] = frontmatter.groups;
export const install: Entry = frontmatter.install;
export const demo: Topic = frontmatter.demo;
export const topics = [...categories.flatMap(category => category.topics), demo];
export const tips = groups.flatMap(group => group.tips);

export function questionId(section: string, index: number) {
  return section + '-faq-' + (index + 1);
}
