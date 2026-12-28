import type { BookMeta } from '../../../types/book';
import { russellPart1Sections } from './part-1';
import { russellPart2Sections } from './part-2';
import { russellPart3Sections } from './part-3';
import { russellPart4Sections } from './part-4';
import { russellPart5Sections } from './part-5';
import { russellPart6Sections } from './part-6';
import { russellPart7Sections } from './part-7';

export const introductionToMathematicalPhilosophy: BookMeta = {
  slug: 'introduction-to-mathematical-philosophy',
  vol: 'VOL. 17',
  langOriginal: 'EN',
  categories: ['philosophy'],
  aiModel: 'Gemini-4-Carbon',
  titleOriginal: 'Introduction to Mathematical Philosophy',
  subtitleOriginal:
    'Preface & Chapters I–XVIII: From Natural Numbers and Transfinite Cardinals to Descriptions, Classes and Logic',
  titleZh: '数理哲学导论',
  subtitleZh: '全十八章完备本：从自然数、超穷算术与连续统到摹状词、类型论与逻辑基础',
  authorOriginal: 'Bertrand Russell',
  authorZh: '伯特兰·罗素',
  authorNoteLabel: '罗素原注',
  year: '1919',
  publisher: 'George Allen & Unwin, London',
  collection: 'Library of Philosophy (2nd ed., 1920)',
  descriptionZh:
    '1918 年夏，伯特兰·罗素在伦敦布里克斯顿监狱服刑期间撰成《数理哲学导论》，旨在省去《数学原理》中繁复的形式符号，向一般读者阐明现代数理逻辑对纯粹数学基础的分析重构。罗素在开篇区分了两种相反的研究取向：普通数学从整数与四则运算出发，沿构造方向推演出微积分与高等数学体系；数理哲学则采取回溯式的**分析方向**，从日常算术中习以为常却未经省察的命题往后追问，探求足以定义并推出全部纯粹数学的最少基本逻辑概念。\n\n本卷完整译出 1919 年原书序言及全部十八章。前半程（第一至十二章）展示从算术通往超穷分析与关系结构的逻辑构造链条：首先剖析皮亚诺五条公理为何仅刻画一般递进序列的形式结构而无法确定算术项的日常意义，进而借类间一一对应确立基数的**弗雷格—罗素定义**，以遗传性质与后裔类严格界定数学归纳法及有穷性，并将「序」归结为非对称、传递且连通的**序列关系**与同构**关系数**；随后贯彻「以逻辑构造取代公设」的原则，依次将有符号整数、比数、基于戴德金截段的**实数**及有序偶**复数**纳入逻辑定义，阐明康托尔超穷基数与超穷序数算术，剥离无穷小迷思而纯用序关系重构极限、康托尔连续统与连续函数，并借怀特海的选择子理论辨析**乘法公理**（策梅洛选择公理）的等价命题与理论边界。\n\n后半程（第十三至十八章）折返纯粹逻辑的最底层根基：围绕**无穷公理**与罗素悖论揭示构建**逻辑类型**层级的必要性；继而引入谢弗与尼科仅凭单一「不相容」真值函数归约命题演绎的成果，严格区分命题与**命题函数**，澄清存在量词与模态的真实逻辑语法；再以著名的**摹状词理论**与「无类论」将限定摹状词及类消解为不完全符号，坦诚省察**可还原性公理**的权宜性质；最终在数学与逻辑合流为一的边疆处，将纯粹数学命题归结为仅含变元与逻辑常项的纯粹形式，并引出维特根斯坦所提示的**重言式**难题。',
  chapters: [
    {
      id: 'imp-complete',
      number: 'Preface & Chapters I–XVIII (1919)',
      titleOriginal: 'Introduction to Mathematical Philosophy (Chapters I–XVIII)',
      titleZh: '数理哲学导论（1919 年全本：序言与第一至十八章）',
      aiModel: 'Gemini-4-Carbon',
      sections: [
        ...russellPart1Sections,
        ...russellPart2Sections,
        ...russellPart3Sections,
        ...russellPart4Sections,
        ...russellPart5Sections,
        ...russellPart6Sections,
        ...russellPart7Sections,
      ],
    },
  ],
};
