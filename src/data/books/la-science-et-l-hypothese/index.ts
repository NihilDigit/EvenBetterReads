import type { BookMeta } from '../../../types/book';
import { poincareIntroCh1Sections } from './intro-ch1';
import { poincareCh2Sections } from './ch2';
import { poincareCh3Sections } from './ch3';
import { poincareCh4Ch5Sections } from './ch4-ch5';
import { poincareCh6Ch7Sections } from './ch6-ch7';
import { poincareCh8Ch9Sections } from './ch8-ch9';
import { poincareCh10Ch11Sections } from './ch10-ch11';
import { poincareCh12Ch14Sections } from './ch12-ch14';

export const laScienceEtLHypothese: BookMeta = {
  slug: 'la-science-et-l-hypothese',
  vol: 'VOL. 18',
  langOriginal: 'FR',
  categories: ['philosophy'],
  aiModel: 'Gemini-4-Carbon',
  titleOriginal: 'La Science et l’Hypothèse',
  subtitleOriginal:
    'Le nombre et la grandeur, L’espace, La force, La nature (Édition intégrale)',
  titleZh: '科学与假设',
  subtitleZh: '数与量、空间、力与自然（全四编定本）',
  authorOriginal: 'Henri Poincaré',
  authorZh: '昂利·庞加莱',
  authorNoteLabel: '庞加莱原注',
  year: '1902',
  publisher: 'Ernest Flammarion, Paris',
  collection: 'Bibliothèque de philosophie scientifique',
  descriptionZh:
    '《科学与假设》（1902 年初版，1907 年定本增补第十四章《物质的终结》）由法国数学家、物理学家昂利·庞加莱汇集其十余年间的科学认识论论文编订而成。针对将科学视为绝对必然真理的独断论与将其贬为人为规定的唯名论，庞加莱依科学对象的层级逐一辨析了不同性质的「假设」：可经实验证伪的自然概括、辅助推理的直观模型，以及实为隐蔽定义的形式约定。本卷完整收录《作者引言》及全书四编十四章。\n\n第一编《数与量》追问纯粹数学何以在保持绝对严密的同时并未沦为同义反复。庞加莱指出，使算术跨越有限迈向无限的核心机制，是将无穷多个假言三段论收束于单一公式的**数学归纳法**——它既非经验归纳亦非任意约定，而是心智确知同一行动可无限重复的先天综合判断。第二编《空间》则借助罗巴切夫斯基与黎曼非欧几何的逻辑相容性，证明几何公理既非逻辑必然律，亦非先验直观，更无法由针对具体物理固体的实验来裁决真伪，而是心智在经验引导下确立的**约定**；欧几里得几何之所以通行，只因它对人类的感官与运动经验而言**最为便利**。\n\n第三编《力》转向古典力学、相对运动与热力学：惯性定律、加速度定律以及能量守恒原理虽皆脱胎于针对近似孤立系统的实验定律，却在理论体系中被擢升为乔装的定义与普遍约定，从而兼具经验起源与不受实验直接推翻的严密地位；同时，脱离具体参照物的绝对空间与绝对旋转并无客观意义。第四编《自然》深入实验物理学、概率演算、波动光学与电动力学前沿，阐明真正的物理概括必须直面经验检验：物理理论中的直观图像（如热质、弹性以太或机械涡旋）虽屡经更迭，但微分方程所刻画的**真实关系**却在理论变迁中留存下来——自菲涅耳、麦克斯韦至洛伦兹电子论的演进莫不印证于此；而地球运动光学与电磁实验接连呈现的零结果，更促使庞加莱预示了一条对一切阶项严格成立的普遍相对性原理。',
  chapters: [
    {
      id: 'sh-vol1',
      number: 'Édition intégrale (1902 / 1907)',
      titleOriginal: 'La Science et l’Hypothèse (Introduction & Chapitres I–XIV)',
      titleZh: '科学与假设（全本：引言与第一至十四章）',
      aiModel: 'Gemini-4-Carbon',
      sections: [
        ...poincareIntroCh1Sections,
        ...poincareCh2Sections,
        ...poincareCh3Sections,
        ...poincareCh4Ch5Sections,
        ...poincareCh6Ch7Sections,
        ...poincareCh8Ch9Sections,
        ...poincareCh10Ch11Sections,
        ...poincareCh12Ch14Sections
      ]
    }
  ]
};
