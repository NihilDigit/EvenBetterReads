import type { BookMeta } from '../../../types/book';
import { russellPart1Sections } from './part-1';
import { russellPart2Sections } from './part-2';
import { russellPart3Sections } from './part-3';

export const introductionToMathematicalPhilosophy: BookMeta = {
  slug: 'introduction-to-mathematical-philosophy',
  vol: 'VOL. 17',
  langOriginal: 'EN',
  categories: ['philosophy'],
  aiModel: 'Gemini-4-Carbon',
  titleOriginal: 'Introduction to Mathematical Philosophy',
  subtitleOriginal: 'Chapters I–VI: Natural Numbers, Induction, Order and Relations',
  titleZh: '数理哲学导论',
  subtitleZh: '第一卷（第一章至第六章）：自然数、数学归纳法、序与关系',
  authorOriginal: 'Bertrand Russell',
  authorZh: '伯特兰·罗素',
  authorNoteLabel: '罗素原注',
  year: '1919',
  publisher: 'George Allen & Unwin, London',
  collection: 'Library of Philosophy (2nd ed., 1920)',
  descriptionZh:
    '1918 年夏，伯特兰·罗素在伦敦布里克斯顿监狱服刑期间撰成《数理哲学导论》，旨在省去《数学原理》中繁复的形式符号，向一般读者阐明现代数理逻辑对纯粹数学基础的分析重构。罗素在开篇区分了两种相反的研究取向：普通数学从整数与四则运算出发，沿构造方向推演出微积分与高等数学体系；数理哲学则采取回溯式的**分析方向**，从日常算术中习以为常却未经省察的命题往后追问，探求足以定义并推出全部纯粹数学的最少基本逻辑概念。\n\n循此路径，本卷所收序言及前六章展示了从自然数算术通往关系逻辑的推演链条：首先说明皮亚诺五条公理为何仅刻画一般递进序列的形式结构而无法确定算术项的日常意义，进而借命题函数与类之间的一一对应确立基数的**弗雷格—罗素定义**；随后以遗传性质与后裔类严格界定数学归纳法及有穷性，并将「序」从集合本身剥离出来，归结为非对称、传递且连通的**序列关系**，最终把算术中的相似概念推广至一般关系结构的同构分析。',
  chapters: [
    {
      id: 'imp-vol1',
      number: 'Chapters I–VI (1919)',
      titleOriginal: 'Introduction to Mathematical Philosophy (Chapters I–VI)',
      titleZh: '数理哲学导论（第一卷：序言与第一至六章）',
      sections: [...russellPart1Sections, ...russellPart2Sections, ...russellPart3Sections],
    },
  ],
};
