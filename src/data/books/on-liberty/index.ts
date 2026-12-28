import type { BookMeta } from '../../../types/book';
import { millCh1Section, onLibertyDedication } from './ch1';
import { millCh2Section } from './ch2';
import { millCh3Section } from './ch3';
import { millCh4Section } from './ch4';
import { millCh5Section } from './ch5';

export const onLiberty: BookMeta = {
  slug: 'on-liberty',
  vol: 'VOL. 28',
  langOriginal: 'en',
  categories: ['politics', 'philosophy'],
  aiModel: 'Gemini-4-Carbon',
  titleOriginal: 'On Liberty',
  subtitleOriginal: 'First Edition (London, 1859)',
  titleZh: '论自由',
  subtitleZh: '论公民自由或社会自由的性质以及社会施于个人的权力界限',
  authorOriginal: 'John Stuart Mill',
  authorZh: '约翰·斯图亚特·密尔',
  authorNoteLabel: '密尔原注',
  year: '1859',
  publisher: 'John W. Parker and Son, London',
  collection: 'First Edition (February 1859)',
  descriptionZh:
    '1854 年，约翰·斯图亚特·密尔与妻子哈丽特·泰勒着手构思一篇关于人类自由边界的政论，次年扩充为五章专书，二人将全稿逐句往复推敲合撰；1858 年 11 月哈丽特在赴法途中猝逝于阿维尼翁，密尔未再改动原稿一字，于 1859 年 2 月在伦敦冠以痛切献辞付梓。全书开篇即撇开形而上学的「意志自由」争讼，将议题锁定于现代民主与大众社会最紧迫的政治哲学难题：当统治者不再是同民众对立的世袭君主，而变成定期由多数选民推选的代表时，「人民自治」在现实中往往演变为多数派支配少数派，而比官府刑罚更无处可逃的，则是渗入日常生活肌理、企图按单一模子削平一切异质品格的**社会暴政**。\n\n为在个人独立与社会控制之间划定清晰可辨的法理疆界，密尔拒绝诉诸先验抽象的自然权利，转而立足于「人作为进步存在者的恒久利益」这一广义功利原则，提出统摄法律强制与舆论胁迫的核心判准：**「权力的正当行使，若违背文明共同体任何成员的意愿而施于其身，其唯一目的只能是防止对他人造成伤害。」**据此，第二章从人类认识的可错性、局部真理的互补性以及公认教义免于交锋即退化为僵死教条的规律出发，论证思想与讨论自由的绝对不可侵犯；第三章援引威廉·冯·洪堡的人格发展学说，阐明**个性**的自发舒展与多元「生活实验」何以构成个人福祉与文明免于停滞的根本源泉。\n\n后两章进一步厘清个人在涉己领域的主权与在涉他领域对社会应负的义务，区别不涉权利侵害时他人自发的疏远反感与针对侵害他人利益行为的道德及法律惩罚，并以维多利亚时代英国与欧美的禁酒运动、安息日严守派立法、摩门教多妻制争议、自由贸易与毒药管制、普及义务教育（国家强制教育责任而绝不垄断教育内容）及现代竞争性官僚体制的集权危险为实例，在收束全书之际立下衡量一切现代国家机器的终极尺度：**「一个国家从长远看来的价值，归根结底就是构成它的那些个人的价值。」**',
  chapters: [
    {
      id: 'ol-complete',
      number: 'Chapters I–V (1859)',
      titleOriginal: 'On Liberty',
      titleZh: '论自由（全五章）',
      dedication: onLibertyDedication,
      sections: [
        millCh1Section,
        millCh2Section,
        millCh3Section,
        millCh4Section,
        millCh5Section
      ]
    }
  ]
};
