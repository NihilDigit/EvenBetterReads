import type { BookMeta } from '../../../types/book';
import { tlcPrefaceCh1Sections } from './preface-ch1';
import { tlcCh2Sections } from './ch2';
import { tlcCh3Sections } from './ch3';
import { tlcCh4Sections } from './ch4';
import { tlcCh5Sections } from './ch5';
import { tlcCh6Sections } from './ch6';
import { tlcCh7Sections } from './ch7';
import { tlcCh8Sections } from './ch8';
import { tlcCh9Sections } from './ch9';
import { tlcCh10Sections } from './ch10';
import { tlcCh11Sections } from './ch11';
import { tlcCh12Sections } from './ch12';
import { tlcCh13Sections } from './ch13';
import { tlcCh14Sections } from './ch14';

export const theoryOfTheLeisureClass: BookMeta = {
  slug: 'theory-of-the-leisure-class',
  vol: 'VOL. 23',
  langOriginal: 'EN',
  categories: ['economics', 'history'],
  aiModel: 'Gemini-4-Carbon',
  titleOriginal: 'The Theory of the Leisure Class',
  subtitleOriginal: 'An Economic Study in the Evolution of Institutions',
  titleZh: '有闲阶级论',
  subtitleZh: '关于制度演化的经济学研究',
  authorOriginal: 'Thorstein Veblen',
  authorZh: '索尔斯坦·凡勃伦',
  authorNoteLabel: '凡勃伦原注',
  year: '1899',
  publisher: 'The Macmillan Company, New York',
  collection: 'First Edition (February 1899)',
  descriptionZh:
    '1899 年出版的《有闲阶级论》，是美国制度经济学代表人物索尔斯坦·凡勃伦的成名作。面对十九世纪末美国「镀金时代」的财富集中与豪门排场，凡勃伦摒弃了古典经济学与边际效用学派把人视为静态苦乐计算器的假定，将演化论与人类学视野引入经济分析，考察社会制度与思维习惯如何随物质技术条件的变迁而经历累积汰选。全书不设学院式的文献脚注，而以平实的民族志观察笔调，将部落时代的禁忌、封建贵族的礼法与现代都会的日常消费习惯置于同一演化脉络中加以审视。\n\n全书收录 1899 年初版原序与全部十四章。前半部（第一至五章）追溯人类社会从早期和平劳作向尚武掠夺阶段过渡时确立的职业等级观念：征战、政务、祭祀与围猎被奉为彰显实力的尊荣**功勋**，日常生产劳动则沦为有失身份的卑贱**苦役**；当武力掠夺演变为围绕财产积累的**金钱竞赛**后，财富转化为以非生产性方式消耗时间的**炫耀性闲暇**、超出生理所需的**炫耀性消费**，以及借妻眷与仆从排场展示财力的代理机制，并经由体面标准的层层下渗重塑各阶层的金钱生活水准。后半部（第六至十四章）进一步剖析**炫耀性浪费**法则如何渗透审美趣味、日常器物与男女礼服形制，论证有闲阶级因其免受物质生产压力的**产业豁免**地位而成为制度保守主义的壁垒，并逐章追踪远古掠夺气质与有灵论心智在现代竞技体育、赌博运气观念、**虔敬仪轨**、慈善改良与「新女性运动」以及古典主义**高等学术**中的遗存与流变。',
  chapters: [
    {
      id: 'tlc-complete',
      number: 'Preface & Chapters I–XIV (1899)',
      titleOriginal: 'The Theory of the Leisure Class',
      titleZh: '有闲阶级论（原序与全十四章）',
      aiModel: 'Gemini-4-Carbon',
      sections: [
        ...tlcPrefaceCh1Sections,
        ...tlcCh2Sections,
        ...tlcCh3Sections,
        ...tlcCh4Sections,
        ...tlcCh5Sections,
        ...tlcCh6Sections,
        ...tlcCh7Sections,
        ...tlcCh8Sections,
        ...tlcCh9Sections,
        ...tlcCh10Sections,
        ...tlcCh11Sections,
        ...tlcCh12Sections,
        ...tlcCh13Sections,
        ...tlcCh14Sections,
      ],
    },
  ],
};
