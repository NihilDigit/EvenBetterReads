import type { BookMeta } from '../../../types/book';
import { conference1Sections } from './conference-1';
import { conference2Sections } from './conference-2';
import { conference3Sections } from './conference-3';
import { discussionSections } from './discussion';

export const existentialismeEstUnHumanisme: BookMeta = {
  slug: 'existentialisme-est-un-humanisme',
  vol: 'VOL. 15',
  langOriginal: 'FR',
  categories: ['philosophy'],
  aiModel: 'Gemini-4-Carbon',
  titleOriginal: "L'Existentialisme est un humanisme",
  subtitleOriginal: 'Conférence du 29 octobre 1945 suivie de la discussion',
  titleZh: '存在主义是一种人道主义',
  subtitleZh: '一九四五年十月二十九日公开演说附讨论实录',
  authorOriginal: 'Jean-Paul Sartre',
  authorZh: '让-保罗·萨特',
  authorNoteLabel: '萨特原注',
  year: '1946',
  publisher: 'Les Éditions Nagel, Paris',
  collection: 'Collection Pensées',
  descriptionZh:
    '1945 年 10 月，让-保罗·萨特在巴黎发表公开演说《存在主义是一种人道主义》，回应战后来自共产党与天主教两方面的批评：前者指责存在主义固守孤立的主体性，通向无所作为的「寂静主义」；后者则指责它渲染人性阴暗，并因取消上帝诫命而使道德评判沦为任意妄为。\n\n萨特以工匠按既定概念制造裁纸刀的技术图式对照传统造物论与启蒙「人性」观，阐明无神论存在主义的第一原理——**「存在先于本质」**：人首先在世界中涌现，随后才通过自身的选择与行动界定自己，并在为自己立法的同时为全人类承担责任。由此，所谓焦虑、被抛与绝望并非消极颓废的情绪，而是人在缺乏先验准则与外在担保的境况下独自承担自由的清醒意识；人在「我思」中直接把握自身之际，亦在主体间性的世界中发现他人是自身存在的条件。\n\n本卷收录演说全文及 1946 年初版附印的讨论实录，完整保留了萨特与马克思主义理论家皮埃尔·纳维尔围绕历史唯物主义、客观因果性与主体性支点展开的现场论辩。',
  chapters: [
    {
      id: 'existentialisme-est-un-humanisme-ch1',
      number: 'Collection Pensées (1946)',
      titleOriginal: "L'Existentialisme est un humanisme (1945 / 1946)",
      titleZh: '存在主义是一种人道主义（公开演说与讨论实录）',
      sections: [
        ...conference1Sections,
        ...conference2Sections,
        ...conference3Sections,
        ...discussionSections
      ]
    }
  ]
};
