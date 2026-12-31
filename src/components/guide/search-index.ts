import { categories, demo, install, questionId, tips, type Section } from './catalog';

const articles = import.meta.glob<{ sections: Section[] }>('../../content/guide/*.md', {
  eager: true, import: 'frontmatter',
});

export interface SearchField {
  kind: 'title' | 'category' | 'heading' | 'path' | 'alias' | 'question' | 'keyword' | 'description';
  text: string;
  anchor?: string;
  section?: string;
  resultTitle?: string;
  resultLabel?: string;
}

function sectionFields(section: Section): SearchField[] {
  const fields: SearchField[] = [];
  const add = (kind: SearchField['kind'], text: string, anchor = section.id) => {
    fields.push({ kind, text, anchor, section: section.short });
  };
  add('heading', section.short);
  add('heading', section.title);
  if (section.path) {
    add('path', section.path);
    add('path', section.path.split('›').at(-1)!.trim());
  }
  section.aliases?.forEach(text => add('alias', text));
  section.questions?.forEach(({ question }, i) => add('question', question, questionId(section.id, i)));
  return fields;
}

function entry(title: string, label: string, href: string, keywords: string, fields: SearchField[]) {
  fields.unshift({ kind: 'title', text: title }, { kind: 'keyword', text: keywords });
  return { title, label, href, fields };
}

// Only navigation labels and questions leave the article at build time.
export const results = [
  ...categories.flatMap(category => category.topics.map(topic => {
    const fields: SearchField[] = [{ kind: 'category', text: category.title }];
    if (topic.url) {
      const article = articles['../../content/guide/' + topic.id + '.md'];
      fields.push(...article.sections.flatMap(sectionFields));
    }
    return entry(topic.title, topic.url ? '상세 가이드' : '상세 가이드 · 준비 중',
      topic.url ?? '#topic-' + topic.id, topic.keywords, fields);
  })),
  entry(demo.title, '상세 가이드', demo.url!, demo.keywords,
    articles['../../content/guide/demo.md'].sections.flatMap(sectionFields)),
  ...tips.map(tip => entry(tip.title, '사용 팁', '#tip-' + tip.id, tip.keywords, [
    { kind: 'path', text: tip.path },
    { kind: 'description', text: tip.steps.join(' ') },
    { kind: 'description', text: typeof tip.result === 'string' ? tip.result : tip.result.flat().join(' ') },
  ])),
  entry(install.title, '설치 안내', '#install', install.keywords, [
    ...['앱 사용 가이드 다시 보기', '가이드 재생', '사용법 다시 보기'].map(text => ({
      kind: 'alias' as const, text, anchor: 'install-guide',
      resultLabel: '앱 설정 · 사용 가이드', resultTitle: '앱 사용 가이드 다시 보기',
    })),
  ]),
];
