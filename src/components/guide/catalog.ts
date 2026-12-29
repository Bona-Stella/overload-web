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
interface Topic extends Entry {
  id: string;
  url?: string;
}
interface Category {
  id: string;
  title: string;
  subtitle: string;
  topics: Topic[];
}
interface Tip extends Topic {
  caption?: string;
  topic?: string;
  path: string;
  how: string;
  result: string;
  note: string;
}

export const categories: Category[] = frontmatter.categories;
export const groups: { title: string; tips: Tip[] }[] = frontmatter.groups;
export const install: Entry = frontmatter.install;
export const topics = categories.flatMap(category => category.topics);
export const tips = groups.flatMap(group => group.tips);
export const featured = tips.filter(tip => tip.caption);

export function questionId(section: string, index: number) {
  return section + '-faq-' + (index + 1);
}
