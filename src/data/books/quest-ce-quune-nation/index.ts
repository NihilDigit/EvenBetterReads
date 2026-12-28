import type { BookMeta } from '../../../types/book';
import { qcnPart1Sections } from './part-1';
import { qcnPart2Sections } from './part-2';
import { qcnPart3Sections } from './part-3';

export const questCeQuuneNation: BookMeta = {
  slug: 'quest-ce-quune-nation',
  vol: 'VOL. 27',
  langOriginal: 'fr',
  categories: ['politics', 'history'],
  aiModel: 'Gemini-4-Carbon',
  titleOriginal: 'Qu’est-ce qu’une nation ?',
  subtitleOriginal: 'Conférence faite en Sorbonne, le 11 mars 1882',
  titleZh: '什么是民族？',
  subtitleZh: '一八八二年三月十一日索邦大学演讲',
  authorOriginal: 'Ernest Renan',
  authorZh: '埃内斯特·勒南',
  authorNoteLabel: '勒南原注',
  year: '1882',
  publisher: 'Calmann Lévy, Éditeur, Paris',
  collection: 'Deuxième édition (1882) / Discours et conférences (1887)',
  descriptionZh:
    '1870 至 1871 年普法战争法国战败，依《法兰克福条约》将阿尔萨斯及洛林部分地区割让予德意志帝国。围绕这两处省区的归属，大卫·弗里德里希·施特劳斯、特奥多尔·蒙森与海因里希·冯·特赖茨克等德国学者先后援引日耳曼族裔血缘与方言传统为吞并辩护；法兰西学院希伯来语教授、语文学家与历史学家埃内斯特·勒南自 1870 年致施特劳斯的两封公开信起持续回应这一论争，并于 1882 年 3 月 11 日应法国科学协会之邀在巴黎索邦大学发表了这篇影响深远的演讲。\n\n演讲第一部分回溯西欧现代民族的历史生成：民族既非古代东方大帝国或希腊罗马城邦，亦非奥斯曼帝国按教派隔离臣民的社群体制，而是五至十世纪日耳曼蛮族征服后战胜者与战败者在改宗与忘却母语中深度融合的产物；**遗忘**——乃至历史谬误——构成了民族凝聚不可或缺的要素。第二部分逐一辨析并否定了王朝权利以及**种族**、**语言**、**宗教**、**经济利益**（如关税同盟）与**天然或战略疆界**五项客观判准，严格区分体质人类学的血缘种群与比较语文学的历史文化共同体，指出欧洲各大民族皆系血统高度混融的产物，任何先验物质特征均无权凌驾于居民自身的意愿之上。\n\n第三部分正面提出现代民族的著名定义：民族是一种**灵魂**，一种**精神原则**，由共同享有往昔丰厚记忆遗产（尤其是共同承受的苦难与哀恸）的过去，与明确表达继续共同生活意愿的当下共同构成——民族的存在就是一场**「每一天的公民投票」**。勒南在卷末断言民族并非永恒不变的实体，未来终将被欧洲邦联所取代，但在当下仍是抵御单一霸权、守护自由的必要保障；任何边疆归属争议，唯有征询争议地区居民自身的意愿方具正当性。',
  chapters: [
    {
      id: 'qcn-ch1',
      number: 'Conférence faite en Sorbonne (11 mars 1882)',
      titleOriginal: 'Qu’est-ce qu’une nation ?',
      titleZh: '什么是民族？',
      aiModel: 'Gemini-4-Carbon',
      sections: [
        ...qcnPart1Sections,
        ...qcnPart2Sections,
        ...qcnPart3Sections,
      ],
    },
  ],
};
