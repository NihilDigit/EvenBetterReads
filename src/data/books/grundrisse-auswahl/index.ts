import type { BookMeta } from '../../../types/book';
import { grundrisseEinleitung1Sections } from './einleitung-1';
import { grundrisseEinleitung2Sections } from './einleitung-2';
import { grundrisseMaschinen1Sections } from './maschinen-1';
import { grundrisseMaschinen2Sections } from './maschinen-2';

export const grundrisseAuswahl: BookMeta = {
  slug: 'grundrisse-auswahl',
  vol: 'VOL. 25',
  langOriginal: 'DE',
  categories: ['economics', 'philosophy'],
  aiModel: 'Gemini-4-Carbon',
  titleOriginal: 'Grundrisse der Kritik der politischen Ökonomie',
  subtitleOriginal: 'Einleitung (Heft M) & Das Maschinenfragment (Heft VI–VII)',
  titleZh: '1857—1858年经济学手稿（选篇）',
  subtitleZh: '政治经济学批判导言与机器论片段',
  authorOriginal: 'Karl Marx',
  authorZh: '卡尔·马克思',
  authorNoteLabel: '马克思原注',
  year: '1857–1858',
  publisher: 'Verlag für fremdsprachige Literatur, Moskau (1939–1941)',
  collection: 'Ökonomische Manuskripte 1857/1858 (MEW Bd. 42)',
  descriptionZh:
    '1857 年世界经济危机爆发之际，流亡伦敦的马克思在十余年经济学摘录基础上，于 1857 年夏至 1858 年春写下八册政治经济学批判手稿，后世通称《1857—1858 年经济学手稿》（《政治经济学批判大纲》）。这批手稿既是《资本论》的首部系统初稿，也在方法论、历史哲学与技术批判诸维度上保留了正式刊本未曾完全展开的视野。本卷依《马克思恩格斯全集》第 42 卷底本收录两篇核心文献。\n\n上篇《政治经济学批判导言》（M 册笔记，1857 年 8—9 月）批判斯密、李嘉图以孤立个人为历史起点的十八世纪「鲁滨逊故事」及穆勒割裂生产与分配的教条，阐明生产、分配、交换、消费作为有机总体的辩证关系，提出**「从抽象上升到具体」**的科学方法与五篇结构计划，并在篇末留下关于古希腊艺术与现代工业发展不平衡的札记。\n\n下篇《固定资本和社会生产力的发展》（第 VI—VII 册笔记，1858 年 2—3 月，通称「机器论片段」）追踪劳动资料向自动机器体系的转化：**对象化劳动**在机器中作为支配活劳动的异己力量矗立起来，社会头脑积累的科学知识与**「一般智力」**直接化为固定资本的生产力。资本一面把必要劳动时间压缩到最低限度，一面仍固执地以直接劳动时间衡量财富，由此在自身矛盾运动中为以「可自由支配的时间」取代剩余劳动的社会准备了物质条件。',
  chapters: [
    {
      id: 'grundrisse-ch1-einleitung',
      number: 'Heft M (August–September 1857)',
      titleOriginal: 'Einleitung zur Kritik der politischen Ökonomie',
      titleZh: '政治经济学批判导言',
      aiModel: 'Gemini-4-Carbon',
      sections: [
        ...grundrisseEinleitung1Sections,
        ...grundrisseEinleitung2Sections,
      ],
    },
    {
      id: 'grundrisse-ch2-maschinenfragment',
      number: 'Heft VI–VII (Februar–März 1858)',
      titleOriginal: 'Fixes Kapital und Entwicklung der Produktivkräfte der Gesellschaft',
      titleZh: '固定资本和社会生产力的发展（机器论片段）',
      aiModel: 'Gemini-4-Carbon',
      sections: [
        ...grundrisseMaschinen1Sections,
        ...grundrisseMaschinen2Sections,
      ],
    },
  ],
};
