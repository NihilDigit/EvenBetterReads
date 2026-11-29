import type { BookMeta } from '../../../types/book';
import { iliadePart1Sections } from './part-1';
import { iliadePart2Sections } from './part-2';
import { iliadePart3Sections } from './part-3';

export const lIliadeOuLePoemeDeLaForce: BookMeta = {
  slug: 'l-iliade-ou-le-poeme-de-la-force',
  vol: 'VOL. 16',
  langOriginal: 'FR',
  categories: ['philosophy', 'literature', 'politics'],
  aiModel: 'Gemini-4-Carbon',
  titleOriginal: 'L’Iliade ou le poème de la force',
  subtitleOriginal: 'Cahiers du Sud (décembre 1940 – janvier 1941) / La Source grecque',
  titleZh: '伊利亚特，或力量之诗',
  subtitleZh: '一九四〇至一九四一年发表于马赛《南方手册》',
  authorOriginal: 'Simone Weil',
  authorZh: '西蒙娜·薇依',
  authorNoteLabel: '薇依原注',
  year: '1940',
  publisher: 'Les Cahiers du Sud, Marseille / Éditions Gallimard, Paris',
  collection: 'La Source grecque (Collection Espoir, 1953)',
  descriptionZh:
    '1939 至 1940 年间，西蒙娜·薇依在第二次世界大战爆发与法兰西陷落之际写成《伊利亚特，或力量之诗》，以笔名发表于马赛《南方手册》，文中所有荷马诗行均由她据希腊文原典逐行重译。\n\n薇依在开篇指出，《伊利亚特》真正的主题与中心是**力量**——即把一切受制于它的人变成**「物」**的机制。力量行使到底时将活人直接化为尸骸；作为悬而未决的威胁笼罩于人时，又将尚存呼吸的活人压抑为模仿虚无的麻木躯壳。然而没有任何人能够真正据有力量：暂居上风的战胜者同样受其盲目惯性支配，因逾越自身实力的边界而招致如几何学般严整的报应，阿开亚人与特洛伊人在战局的往复倾覆中概莫能外。\n\n整部史诗之所以在人类文学中罕有其匹，正因它绝无对战胜者的崇拜或对战败者的轻蔑，而是以不偏不倚的苦涩目光看待一切终有一死的凡人，并在战争的石化法则缝隙间，留存了宾主、亲人、战友乃至死敌之间短暂闪现的清明情谊。',
  chapters: [
    {
      id: 'l-iliade-ch1',
      number: 'Cahiers du Sud (1940–1941)',
      titleOriginal: 'L’Iliade ou le poème de la force',
      titleZh: '伊利亚特，或力量之诗',
      sections: [
        ...iliadePart1Sections,
        ...iliadePart2Sections,
        ...iliadePart3Sections,
      ],
    },
  ],
};
