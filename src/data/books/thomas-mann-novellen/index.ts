import type { BookMeta } from '../../../types/book';
import { tonioPart1Sections } from './tonio-1';
import { tonioPart2Sections } from './tonio-2';
import { venedigPart1Sections } from './venedig-1';
import { venedigPart2Sections } from './venedig-2';

export const thomasMannNovellen: BookMeta = {
  slug: 'thomas-mann-novellen',
  vol: 'VOL. 31',
  langOriginal: 'de',
  categories: ['literature'],
  aiModel: 'Gemini-4-Carbon',
  titleOriginal: 'Tonio Kröger & Der Tod in Venedig',
  subtitleOriginal: 'Zwei Novellen (1903 / 1912)',
  titleZh: '托尼奥·克勒格尔与威尼斯之死',
  subtitleZh: '托马斯·曼中篇小说双璧',
  authorOriginal: 'Thomas Mann',
  authorZh: '托马斯·曼',
  authorNoteLabel: '作者原注',
  year: '1903 / 1912',
  publisher: 'S. Fischer Verlag, Berlin',
  collection: 'Tristan. Sechs Novellen (1903) & Einzelausgabe (1912/1913)',
  descriptionZh:
    '继二十六岁问世的家族长篇《布登勃洛克一家》（1901）确立文坛声誉之后，托马斯·曼在第一次世界大战爆发前的十年间，将自己最核心的精神母题——**艺术与生活、智性认识与市民秩序、古典形式自律与生命迷狂**之间的张力——凝练于中篇小说体裁之中。本卷依德文原刊底本，收录这一时期前后呼应、构成正反两极变奏的两部代表作：《托尼奥·克勒格尔》（1903）与《威尼斯之死》（1912）。\n\n《托尼奥·克勒格尔》带有鲜明的精神自传色彩。主人公出身北德汉萨自由市百年谷物商贾世家，体内同时流淌着父亲沉思谨严的北方清教徒血脉与母亲炽烈散漫的南国艺术血液。从少年时代对金发蓝眼、同日常世界和睦相安的同窗汉斯·汉森与少女英格博格·霍尔姆那份隐忍忧郁的倾慕，到离乡南下投身文学苦役后的「认识的恶心」，再到慕尼黑谢林街画室里同俄国女画家丽萨薇塔·伊万诺夫娜的长篇论辩与重返故城及丹麦海滨的北游之旅，作品以瓦格纳式的「主导动机」反复回旋，最终将「迷了路的市民」对平凡人间既疏离又眷恋的市民之爱，确立为使文学匠人化为诗人的伦理根基。\n\n九年后的《威尼斯之死》则将同一命题推向严峻的悲剧极境。年届五旬、以普鲁士式的坚毅自律与「挺住」信条赢得官方尊荣甚至晋封贵族的古典主义文学大师古斯塔夫·冯·阿申巴赫，在创作阻滞之际离家南游，于亚得里亚海与威尼斯丽都岛海滨偶遇宛如古希腊雕塑化身的波兰贵族少年塔齐奥。作品在绵密庄重的古典长句中层层织入荷马史诗、柏拉图《斐德罗篇》与《会饮篇》的爱欲哲学，以及阿图尔·叔本华与弗里德里希·尼采关于日神造型与酒神迷狂的思想潜流，审视纯粹形式与脱离怀疑的道德决断在感性之美冲击下所潜藏的双重面孔。',
  chapters: [
    {
      id: 'ch1-tonio-kroeger',
      number: '第一篇 (1903)',
      titleOriginal: 'Tonio Kröger',
      titleZh: '托尼奥·克勒格尔',
      sections: [...tonioPart1Sections, ...tonioPart2Sections],
    },
    {
      id: 'ch2-der-tod-in-venedig',
      number: '第二篇 (1912)',
      titleOriginal: 'Der Tod in Venedig',
      titleZh: '威尼斯之死',
      sections: [...venedigPart1Sections, ...venedigPart2Sections],
    },
  ],
};
