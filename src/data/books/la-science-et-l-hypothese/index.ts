import type { BookMeta } from '../../../types/book';
import { poincareIntroCh1Sections } from './intro-ch1';
import { poincareCh2Sections } from './ch2';
import { poincareCh3Sections } from './ch3';
import { poincareCh4Ch5Sections } from './ch4-ch5';

export const laScienceEtLHypothese: BookMeta = {
  slug: 'la-science-et-l-hypothese',
  vol: 'VOL. 18',
  langOriginal: 'FR',
  categories: ['philosophy'],
  aiModel: 'Gemini-4-Carbon',
  titleOriginal: 'La Science et l’Hypothèse',
  subtitleOriginal:
    'Introduction, Première partie (Le nombre et la grandeur) et Deuxième partie (L’espace)',
  titleZh: '科学与假设',
  subtitleZh: '上卷：作者引言、第一编「数与量」与第二编「空间」',
  authorOriginal: 'Henri Poincaré',
  authorZh: '昂利·庞加莱',
  authorNoteLabel: '庞加莱原注',
  year: '1902',
  publisher: 'Ernest Flammarion, Paris',
  collection: 'Bibliothèque de philosophie scientifique',
  descriptionZh:
    '《科学与假设》（1902）由法国数学家、物理学家昂利·庞加莱汇集其十余年间的科学认识论论文编订而成。针对将科学视为绝对必然真理的独断论与将其贬为人为规定的唯名论，庞加莱依科学对象的层级逐一辨析了不同性质的「假设」：可经实验证伪的自然概括、辅助推理的直观模型，以及实为隐蔽定义的形式约定。本上卷收录《作者引言》及讨论算术与几何基础的第一、二两编。\n\n第一编《数与量》追问纯粹数学何以在保持绝对严密的同时并未沦为同义反复。庞加莱指出，使算术跨越有限迈向无限的核心机制，是将无穷多个假言三段论收束于单一公式的**数学归纳法**——它既非经验归纳亦非任意约定，而是心智确知同一行动可无限重复的先天综合判断。第二编《空间》则借助罗巴切夫斯基与黎曼非欧几何的逻辑相容性，证明几何公理既非逻辑必然律，亦非先验直观，更无法由针对具体物理固体的实验来裁决真伪，而是心智在经验引导下确立的**约定**；欧几里得几何之所以通行，只因它对人类的感官与运动经验而言**最为便利**。',
  chapters: [
    {
      id: 'sh-vol1',
      number: 'Première & Deuxième parties (1902)',
      titleOriginal: 'La Science et l’Hypothèse (Introduction & Chapitres I–V)',
      titleZh: '科学与假设（上卷：引言与第一至五章）',
      sections: [
        ...poincareIntroCh1Sections,
        ...poincareCh2Sections,
        ...poincareCh3Sections,
        ...poincareCh4Ch5Sections
      ]
    }
  ]
};
