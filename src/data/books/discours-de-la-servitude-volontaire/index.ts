import type { BookMeta } from '../../../types/book';
import { servitudePart1Sections } from './part-1';
import { servitudePart2Sections } from './part-2';
import { servitudePart3Sections } from './part-3';

export const discoursDeLaServitudeVolontaire: BookMeta = {
  slug: 'discours-de-la-servitude-volontaire',
  vol: 'VOL. 26',
  langOriginal: 'fr',
  categories: ['politics', 'philosophy'],
  aiModel: 'Gemini-4-Carbon',
  titleOriginal: 'Discours de la servitude volontaire',
  subtitleOriginal: 'Ou le Contr’un (Manuscrit De Mesmes / Édition Paul Bonnefon, 1922)',
  titleZh: '论自愿奴役',
  subtitleZh: '又名《反一夫论》（约一五四八年撰，德·梅姆抄本）',
  authorOriginal: 'Étienne de La Boétie',
  authorZh: '艾蒂安·德·拉博埃西',
  authorNoteLabel: '拉博埃西原注',
  year: '1548',
  publisher: 'Simon Goulart, Genève (1576) / Éditions Bossard, Paris (1922)',
  collection: 'Manuscrit De Mesmes (BnF fr. 839, éd. Paul Bonnefon)',
  descriptionZh:
    '约 1548 年法国西南部吉耶讷盐税暴动遭王室铁腕镇压之际，年方十八岁、负笈奥尔良大学研习罗马法的佩里戈尔青年人文主义者艾蒂安·德·拉博埃西写下《论自愿奴役》，并于 1552 至 1553 年间略作增订，呈赠波尔多高等法院前辈吉约姆·德·吕尔·德·隆加。手稿在挚友间秘传，成为米歇尔·德·蒙田与他缔结生死之交的媒介；1572 年圣巴托罗缪惨案后，胡格诺派反暴君论者将其冠以**《反一夫论》**之名付梓刊行，迫使蒙田放弃将全文嵌入《随笔集》第一卷核心章节《论友谊》的原定计划。本卷据保罗·博纳丰 1922 年依法国国家图书馆藏「德·梅姆抄本」校订之权威底本逐段精译。\n\n拉博埃西悬置了古今聚讼不休的政体优劣之争，直指政治哲学最根本的悖论：千百座城邑与千百万民众何以甘愿引颈就轭，屈从于一个既非赫拉克勒斯亦无超凡德能的**「独夫」**？既然独夫唯有两眼、双手与一具凡胎，他用以窥伺、鞭笞与践踏民众的耳目手足皆取自民众自身，暴政的存续便并非源于武力强制，而是源于受支配者的自愿共谋——民众无需挥剑推翻僭主，只需撤回供养与顺从，庞然巨像便会如抽去底座般因自身重量崩塌。\n\n围绕「人何以遗忘天赋自由而执意为奴」，全篇展开三重递进的政治解剖：其一是**习俗与教养**对自然本性的遮蔽，生于枷锁之下的人将既成奴役误认作天命，唯有少数经学问砥砺的清明心智仍守望自由的滋味；其二是僭主借戏剧、角斗、酒食赏赐与神圣奇迹织就的**愚民幻术**；其三则是支配最隐秘的枢纽——由五六名宠臣统摄六百名党羽、再层层豢养六千乃至千百万分赃者的**「小僭主利益链」**。终篇将这一互害共谋网络与唯在正直平等之人间成立的**神圣友谊**相对照，揭示僭主与宠臣在相互猜忌中沦为全天下唾弃的「食民者」的必然归宿。',
  chapters: [
    {
      id: 'servitude-volontaire-ch1',
      number: 'Discours (c. 1548–1553 / éd. 1922)',
      titleOriginal: 'Discours de la servitude volontaire',
      titleZh: '论自愿奴役',
      sections: [
        ...servitudePart1Sections,
        ...servitudePart2Sections,
        ...servitudePart3Sections,
      ],
    },
  ],
};
