import type { BookMeta } from '../../../types/book';
import { kohlhaasPart1Sections } from './kohlhaas-1';
import { kohlhaasPart2Sections } from './kohlhaas-2';
import { kohlhaasPart3Sections } from './kohlhaas-3';
import { kohlhaasPart4Sections } from './kohlhaas-4';
import { erdbebenSections } from './erdbeben';

export const kleistNovellen: BookMeta = {
  slug: 'kleist-novellen',
  vol: 'VOL. 33',
  langOriginal: 'de',
  categories: ['literature', 'politics'],
  aiModel: 'Gemini-4-Carbon',
  titleOriginal: 'Michael Kohlhaas & Das Erdbeben in Chili',
  subtitleOriginal: 'Zwei Erzählungen (1807–1810)',
  titleZh: '米夏埃尔·科尔哈斯与智利地震',
  subtitleZh: '克莱斯特中短篇名作集',
  authorOriginal: 'Heinrich von Kleist',
  authorZh: '海因里希·冯·克莱斯特',
  authorNoteLabel: '作者原注',
  year: '1807–1810',
  publisher: 'Realschulbuchhandlung, Berlin',
  collection: 'Erzählungen, Erster Band (1810)',
  descriptionZh:
    '1810 年秋，普鲁士剧作家与小说家海因里希·冯·克莱斯特在柏林实科学校书局出版《小说集》第一卷，收录《米夏埃尔·科尔哈斯（据一部古编年史）》《O 侯爵夫人》与《智利地震》三篇叙事作品。本卷据德语通行校勘底本，完整精译其中最具法哲学与政治神学张力的两部名作：《米夏埃尔·科尔哈斯》（1808 年于德累斯顿《福玻斯》月刊发表前部残篇，1810 年改订完稿）与《智利地震》（1807 年法国羁留期间构思定稿，同年九月以《赫罗尼莫与约瑟法》为题首发于科塔出版社《有教养阶层晨报》）。\n\n《米夏埃尔·科尔哈斯》脱胎于十六世纪勃兰登堡编年史家彼得·哈夫蒂茨所记商贩汉斯·科尔哈泽（1532—1540）向萨克森选侯国宣战的真实公案。哈弗尔河畔安分守己的马贩子米夏埃尔·科尔哈斯赴莱比锡集市途中，在易北河边特龙肯堡遭乡绅文策尔·冯·特龙卡非法设卡勒索，被迫留下两匹上等黑马作质；归途取马时，但见骏马已被折磨成皮包骨头的瘦畜，看马大马夫亦遭毒打驱逐。当德累斯顿与柏林两地衙门因权贵姻亲包庇接连压下诉状、连替夫进京呈递请愿书的妻子也含冤殒命后，这位「正义感精微得有如黄金天平」的良善公民判定自己已被逐出受法律庇护的国家共同体，遂援引古老的自然法自卫逻辑起兵私战，直至宗教改革领袖马丁·路德亲自出面干预计议。\n\n《智利地震》则将 1647 年 5 月圣地亚哥大地震转化为检验神义论、自然状态与群体狂热的极端实验室：一对因冲破贵族门第与修道院戒律而面临死刑与自尽绝境的青年恋人，在大地震摧毁监狱、法院、总督府与大教堂的瞬间死里逃生，并于城外石榴林谷地中见证了各阶层幸存者如同一家人般相濡以沫的短暂牧歌；然而随着震动平息、人群重新涌向城中唯一幸存的多米尼加会教堂参加祈祷弥撒，潜伏的秩序与狂热再度苏醒。克莱斯特摒弃浪漫派的抒情铺陈，以层层嵌套的从句、冷峻如法庭卷宗与古老编年史般的叙事步调，在瞬息倾覆的极境中勘探正义、律法与暴力的边界。',
  chapters: [
    {
      id: 'ch1-michael-kohlhaas',
      number: '第一篇 (1810)',
      titleOriginal: 'Michael Kohlhaas (Aus einer alten Chronik)',
      titleZh: '米夏埃尔·科尔哈斯（据一部古编年史）',
      sections: [
        ...kohlhaasPart1Sections,
        ...kohlhaasPart2Sections,
        ...kohlhaasPart3Sections,
        ...kohlhaasPart4Sections
      ]
    },
    {
      id: 'ch2-das-erdbeben-in-chili',
      number: '第二篇 (1807)',
      titleOriginal: 'Das Erdbeben in Chili',
      titleZh: '智利地震',
      sections: erdbebenSections
    }
  ]
};
