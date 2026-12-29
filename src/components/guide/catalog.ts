import { frontmatter } from '../../content/guide/catalog.md';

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

export const results = [
  ...tips.map(tip => ({
    ...tip, label: '사용 팁', href: '#tip-' + tip.id, ready: true,
    keywords: [tip.path, tip.keywords, tip.how, tip.result].join(' '),
  })),
  ...categories.flatMap(category => category.topics.map(topic => ({
    ...topic, label: topic.url ? '상세 가이드' : '상세 가이드 · 준비 중',
    href: topic.url ?? '#topic-' + topic.id, ready: Boolean(topic.url),
    keywords: category.title + ' ' + topic.keywords,
  }))),
  { ...install, label: '설치 안내', href: '#install', ready: true },
];
