import type { BookMeta } from '../../../types/book';
import { rashomonSection } from './rashomon';
import { hanaSection } from './hana';
import { imogayuSection } from './imogayu';
import { jigokuhenPart1Sections } from './jigokuhen-1';
import { jigokuhenPart2Sections } from './jigokuhen-2';

export const rashomonShortStories: BookMeta = {
  slug: 'rashomon-short-stories',
  vol: 'VOL. 19',
  langOriginal: 'JA',
  categories: ['literature'],
  aiModel: 'Gemini-4-Carbon',
  titleOriginal: '羅生門・鼻・芋粥・地獄変',
  subtitleOriginal: '王朝物四篇 (1915–1918)',
  titleZh: '罗生门与王朝物语四篇',
  subtitleZh: '罗生门、鼻子、芋粥与地狱变',
  authorOriginal: '芥川龍之介',
  authorZh: '芥川龙之介',
  authorNoteLabel: '作者原注',
  year: '1915–1918',
  publisher: '阿蘭陀書房 / 新潮社 / 春陽堂, 東京',
  collection: '羅生門 (1917) & 傀儡師 (1919)',
  descriptionZh:
    '1915 至 1918 年间，青年时代的芥川龙之介陆续发表了一组取材于平安时代古籍的短篇小说，后分收于《罗生门》与《傀儡师》等集。本卷据《芥川龙之介全集》底本，按发表顺序收录这组「王朝物」中最具代表性的四篇：《罗生门》（1915）、《鼻子》（1916）、《芋粥》（1916）与《地狱变》（1918）。\n\n四篇作品的故事情节均脱胎于平安末期至镰仓初期的说话集《今昔物语集》与《宇治拾遗物语》。面对当时主导日本文坛的自然主义「私小说」风气，芥川在随笔《昔》中曾说明自己借用古代题材的初衷：并非出于怀古趣味，而是为了剥离现代日常琐事的纠缠，使某一具体的心理主题得以清晰呈现。从灾荒废都城门下进退失据的失业仆役、池尾寺院中终日为长鼻苦恼的高僧、摄政府内只求饱啖一顿芋粥的底层侍卫，到权门画师与专制权贵围绕屏风画展开的较量，质朴的古典民间奇闻在冷隽节制的笔致下，转化为审视**利己心、自尊、欲望与艺术执念**的心理切片。',
  chapters: [
    {
      id: 'ch1-rashomon',
      number: '第一篇 (1915)',
      titleOriginal: '羅生門',
      titleZh: '罗生门',
      sections: [rashomonSection]
    },
    {
      id: 'ch2-hana',
      number: '第二篇 (1916)',
      titleOriginal: '鼻',
      titleZh: '鼻子',
      sections: [hanaSection]
    },
    {
      id: 'ch3-imogayu',
      number: '第三篇 (1916)',
      titleOriginal: '芋粥',
      titleZh: '芋粥',
      sections: [imogayuSection]
    },
    {
      id: 'ch4-jigokuhen',
      number: '第四篇 (1918)',
      titleOriginal: '地獄変',
      titleZh: '地狱变',
      sections: [...jigokuhenPart1Sections, ...jigokuhenPart2Sections]
    }
  ]
};
