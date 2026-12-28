import type { BookMeta } from '../../../types/book';
import {
  laNauseeDedication,
  laNauseeEpigraph,
  laNauseePart1ASections
} from './part-1a';
import { laNauseePart1BSections } from './part-1b';
import { laNauseePart1CSections } from './part-1c';
import { laNauseePart1DSections } from './part-1d';
import { laNauseePart2ASections } from './part-2a';
import { laNauseePart2BSections } from './part-2b';
import { laNauseePart2CSections } from './part-2c';
import { laNauseePart2DSections } from './part-2d';
import { laNauseePart3ASections } from './part-3a';
import { laNauseePart3BSections } from './part-3b';
import { laNauseePart3CSections } from './part-3c';
import { laNauseePart3DSections } from './part-3d';
import { laNauseePart4ASections } from './part-4a';
import { laNauseePart4BSections } from './part-4b';
import { laNauseePart4CSections } from './part-4c';
import { laNauseePart4DSections } from './part-4d';

export const laNausee: BookMeta = {
  slug: 'la-nausee',
  vol: 'VOL. 14',
  langOriginal: 'FR',
  categories: ['literature', 'philosophy'],
  aiModel: 'Gemini-4-Argon',
  descriptionAiModel: 'Gemini-4-Carbon',
  titleOriginal: 'La Nausée',
  subtitleOriginal: 'Journal d’Antoine Roquentin (Texte intégral, 1938)',
  titleZh: '恶心',
  subtitleZh: '安托万·洛冈丹日记（一九三八年法文全本）',
  authorOriginal: 'Jean-Paul Sartre',
  authorZh: '让-保罗·萨特',
  authorNoteLabel: '原书底注',
  year: '1938',
  publisher: 'Éditions Gallimard, Paris',
  collection: 'Collection Blanche (NRF)',
  descriptionZh:
    '一九三八年由巴黎伽利玛出版社出版的《恶心》，脱胎于让-保罗·萨特一九三一至一九三六年间在勒阿弗尔执教中学哲学及赴柏林法兰西学院研读胡塞尔现象学期间撰写的《论偶然性的檄文》手稿。小说以一九三二年冬春之交的私人日记体裁完整展开：三十岁的安托万·洛冈丹结束六年海外游历后定居虚构海港城市布维尔，在市立图书馆整理十八世纪政治人物罗尔邦侯爵的史料档案；在此期间，他在海滩鹅卵石、门闩、啤酒杯与淡紫色背带等日常物件上感受到一种难以名状的「恶心」——当覆盖在事物表面的日常实用功能与语言分类剥落，事物的存在便显露出偶然、黏滞且无法还原为概念的本来面目。\n\n在首周日记关于时间与叙事的省察中，洛冈丹确立了**「人必须作出选择：活着还是讲述（vivre ou raconter）」**的区分：真实的「活着」处于不可逆且无预设目的的直接时间流中，而所谓的「奇遇（aventure）」则是从已知结局出发的逆向重构。循此脉络，日记穿行于布维尔的礼拜日街景、咖啡馆与市立美术馆肖像厅之间，剖示法兰西第三共和国外省资产阶级名流如何借家世、财产与道德义务替自己伪造「先天存在权利（droit d’exister）」的自欺秩序。\n\n随着省察向纵深推进，小说从外省社会风俗批判步步逼入存在论的核心：无论是借文献档案重构往昔人物的历史书写、试图在他人身上或过往记忆里封存「完美时刻」的执念，还是将具体个人收编进抽象概念的各色「人文主义」信条，都在层层剥离中显露出以理性秩序与叙事假象掩饰生存无据性的底色。当附着于万物表层的语言命名、实用分类与几何本质尽数退潮，赤裸的实存便呈现为无法从任何先验概念中演绎出来的绝对事实——**「本质的东西乃是偶然性（contingence）」**，一切具体存在者皆无必然根据，只是无端在场、**「纯属多余（de trop）」**的涌现。\n\n在这一彻底祛魅的偶然世界里，小说进而在散漫黏滞的日常知觉时间与严格有序的审美时间之间勘探出另一重张力：物理载体不免磨损消逝，一段爵士乐旋律却能依托音响而又超脱于实存流变之外，以紧扣内在必然节律的非实在绵延纯粹地「是（être）」。《恶心》由此将现象学的意向性直观同现代派日记体叙事熔为一炉，把外省资产阶级的自欺秩序、历史重构与往昔记忆的虚妄、纯粹实存的偶然性与多余感，连同艺术旋律能否在偶然生命之外辟出澄明维度的追问交织并置，奠定了法国存在主义文学与《存在与虚无》的思想基石。',
  chapters: [
    {
      id: 'la-nausee-premiere-partie',
      number: 'Première partie (I–VIII)',
      titleOriginal: 'Journal d’Antoine Roquentin (Première partie)',
      titleZh: '安托万·洛冈丹日记（第一卷）',
      dedication: laNauseeDedication,
      epigraph: laNauseeEpigraph,
      sections: [
        ...laNauseePart1ASections,
        ...laNauseePart1BSections,
        ...laNauseePart1CSections,
        ...laNauseePart1DSections
      ]
    },
    {
      id: 'la-nausee-deuxieme-partie',
      number: 'Deuxième partie (IX–XIII)',
      titleOriginal: 'Journal d’Antoine Roquentin (Deuxième partie)',
      titleZh: '安托万·洛冈丹日记（第二卷）',
      aiModel: 'Gemini-4-Carbon',
      sections: [
        ...laNauseePart2ASections,
        ...laNauseePart2BSections,
        ...laNauseePart2CSections,
        ...laNauseePart2DSections
      ]
    },
    {
      id: 'la-nausee-troisieme-partie',
      number: 'Troisième partie (XIV–XVII)',
      titleOriginal: 'Journal d’Antoine Roquentin (Troisième partie)',
      titleZh: '安托万·洛冈丹日记（第三卷）',
      aiModel: 'Gemini-4-Carbon',
      sections: [
        ...laNauseePart3ASections,
        ...laNauseePart3BSections,
        ...laNauseePart3CSections,
        ...laNauseePart3DSections
      ]
    },
    {
      id: 'la-nausee-quatrieme-partie',
      number: 'Quatrième partie (XVIII–XXII)',
      titleOriginal: 'Journal d’Antoine Roquentin (Quatrième partie)',
      titleZh: '安托万·洛冈丹日记（第四卷）',
      aiModel: 'Gemini-4-Carbon',
      sections: [
        ...laNauseePart4ASections,
        ...laNauseePart4BSections,
        ...laNauseePart4CSections,
        ...laNauseePart4DSections
      ]
    }
  ]
};
