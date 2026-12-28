import type { BookMeta } from '../../../types/book';
import { part1Sections } from './part-1';
import { part2Sections } from './part-2';
import { part3Sections } from './part-3';
import { part4Sections } from './part-4';
import { part5Sections } from './part-5';
import { part6Sections } from './part-6';
import { part7Sections } from './part-7';

export const operetteMorali: BookMeta = {
  slug: 'operette-morali',
  vol: 'VOL. 34',
  langOriginal: 'it',
  categories: ['literature', 'philosophy'],
  aiModel: 'Gemini-4-Carbon',
  titleOriginal: 'Operette morali',
  subtitleOriginal: "Edizione definitiva in ventiquattro prose con le note dell'Autore (1845)",
  titleZh: '道德小品',
  subtitleZh: '一八四五年定本全二十四篇（附作者原注）',
  authorOriginal: 'Giacomo Leopardi',
  authorZh: '贾科莫·莱奥帕尔迪',
  authorNoteLabel: '莱奥帕尔迪原注',
  year: '1827 / 1845',
  publisher: 'A. F. Stella, Milano (1827) / Felice Le Monnier, Firenze (1845)',
  collection: 'Opere di Giacomo Leopardi (Edizione Antonio Ranieri, vol. I)',
  descriptionZh:
    '《道德小品》是意大利诗人兼古典语文学家贾科莫·莱奥帕尔迪毕生哲学散文的结晶。1824 年，蛰居马尔凯山城雷卡纳蒂父宅藏书楼的莱奥帕尔迪在十个月内一气写成首批二十篇哲理对话与寓言，1827 年由米兰斯泰拉书局初版；其后又相继增写《兰普萨库斯的斯特拉同伪作残篇》（1825）、《哥白尼》与《普罗提诺与波菲利的对话》（1827），以及《卖历书小贩与过路人的对话》与《特里斯坦与一位朋友的对话》（1832）。在意大利复辟政权与教廷严苛的书报审查压力下，1835 年那不勒斯斯塔里塔版遭查禁扣押，触及唯物宇宙论、日心说思想震荡与理性自杀辩难的三篇重头新作生前始终未能全数面世，直至诗人逝世八年后，方由挚友安东尼奥·拉涅利依作者终审编次（删去曾收入前两版的《一位人文学读者与萨卢斯特的对话》）于 1845 年佛罗伦萨勒莫尼耶版《全集》推出二十四篇定本。本卷据 1845 年权威定本逐篇逐段完整精译，并悉数收录莱奥帕尔迪亲撰之六十二条文献原注。\n\n全书在体裁上取法古希腊语作家琉善的滑稽神话对话与柏拉图哲理问答，以晶莹洗练而富于音乐节律的古典意大利散文，将奥林波斯诸神、风精灵与地精、地球与月亮、塔索与守护精灵、鲁伊施标本室的亡灵木乃伊、哥伦布、帕里尼、哥白尼与街头卖历书小贩一并推上审视人类境况的舞台。题名所谓「小品」（Operette），既以谦抑轻灵的反讽笔调拆解十九世纪流行的宏大体系与报刊空话，又严格围绕「道德」（morali，即人性风俗与生存伦理）展开层层推进的形而上追问。\n\n从开卷创世寓言《人类史》到全书思想枢纽《自然与一个冰岛人的对话》，莱奥帕尔迪完成了由早期历史悲观主义向**宇宙悲观主义**的跨越：有情生灵因与生俱来的无限「自爱」而必然渴求无限欢愉，有限单调的物质实在却永远无法予以满足，遂使清醒的生命在「痛苦」与「厌倦」（noia）的两极之间往复摆荡；而自然并非垂怜子女的慈母，只是一台靠个体不断受苦与毁灭来维系物质循环的盲目宇宙机器。面对这一冰冷真相，压卷诸篇给出了冷峻而高贵的双重回答：在《普罗提诺与波菲利的对话》中，普罗提诺在承认自杀合乎算计理性之后，以亲友间不忍弃绝的体恤情谊唤回生者彼此扶持、共担苦役的伦理纽带；在终篇《特里斯坦与一位朋友的对话》中，特里斯坦则以反讽撤回声明痛击将人类苦难病理化的浅薄进步乐观主义，宣告拒绝一切理智自欺、直视生命荒漠的刚毅尊严。',
  chapters: [
    {
      id: 'operette-morali-ch1',
      number: 'Edizione definitiva (1824–1832 / 1845)',
      titleOriginal: 'Operette morali',
      titleZh: '道德小品',
      sections: [
        ...part1Sections,
        ...part2Sections,
        ...part3Sections,
        ...part4Sections,
        ...part5Sections,
        ...part6Sections,
        ...part7Sections
      ]
    }
  ]
};
