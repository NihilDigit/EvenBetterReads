import type { BookMeta } from '../../../types/book';
import { tlcPrefaceCh1Sections } from './preface-ch1';
import { tlcCh2Sections } from './ch2';
import { tlcCh3Sections } from './ch3';
import { tlcCh4Sections } from './ch4';
import { tlcCh5Sections } from './ch5';

export const theoryOfTheLeisureClass: BookMeta = {
  slug: 'theory-of-the-leisure-class',
  vol: 'VOL. 23',
  langOriginal: 'EN',
  categories: ['economics', 'history'],
  aiModel: 'Gemini-4-Carbon',
  titleOriginal: 'The Theory of the Leisure Class',
  subtitleOriginal: 'An Economic Study in the Evolution of Institutions (Preface & Chapters I–V)',
  titleZh: '有闲阶级论',
  subtitleZh: '关于制度演化的经济学研究（上卷：原序与第一至五章）',
  authorOriginal: 'Thorstein Veblen',
  authorZh: '索尔斯坦·凡勃伦',
  authorNoteLabel: '凡勃伦原注',
  year: '1899',
  publisher: 'The Macmillan Company, New York',
  collection: 'First Edition (February 1899)',
  descriptionZh:
    '1899 年出版的《有闲阶级论》，是美国制度经济学代表人物索尔斯坦·凡勃伦的成名作。面对十九世纪末美国「镀金时代」的财富集中与豪门排场，凡勃伦摒弃了古典经济学与边际效用学派把人视为静态苦乐计算器的假定，将演化论与人类学视野引入经济分析，考察社会制度与思维习惯如何随物质技术条件的变迁而经历累积汰选。全书不设学院式的文献脚注，而以平实的民族志观察笔调，将部落时代的禁忌、封建贵族的礼法与现代都会的日常消费习惯置于同一演化脉络中加以审视。\n\n本卷收录初版原序与第一至五章。凡勃伦追溯了人类社会从早期和平劳作向尚武掠夺阶段过渡时形成的职业等级观念：征战、政务、祭祀与围猎被奉为彰显实力的尊荣**功勋**，日常生产劳动则沦为有失身份的卑贱**苦役**。当武力掠夺演变为围绕财产积累的金钱竞赛后，财富若要换取社会敬重，就必须转化为众人可见的公开凭证，由此衍生出以非生产性方式消耗时间的**炫耀性闲暇**、超出生理所需的**炫耀性消费**，以及借妻眷与仆从排场代为展示财力的代理机制，并经由体面标准的层层下渗重塑各阶层的日常支出结构。',
  chapters: [
    {
      id: 'tlc-vol1',
      number: 'Preface & Chapters I–V (1899)',
      titleOriginal: 'The Theory of the Leisure Class (Preface & Chapters I–V)',
      titleZh: '有闲阶级论（上卷：原序与第一至五章）',
      sections: [
        ...tlcPrefaceCh1Sections,
        ...tlcCh2Sections,
        ...tlcCh3Sections,
        ...tlcCh4Sections,
        ...tlcCh5Sections,
      ],
    },
  ],
};
