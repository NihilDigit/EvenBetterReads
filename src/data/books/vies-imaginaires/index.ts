import type { BookMeta } from '../../../types/book';
import { schwobDedication, schwobPart1Sections } from './part-1';
import { schwobPart2Sections } from './part-2';
import {
  septimaSection,
  clodiaSection,
  sufrahSection,
  ceccoAngiolieriSection
} from './part-3';
import { schwobPart4Sections } from './part-4';
import { schwobPart5Sections } from './part-5';
import { schwobPart6Sections } from './part-6';

const [
  lucreceSection,
  petroneSection,
  frateDolcinoSection,
  paoloUccelloSection,
  burkeEtHareSection
] = schwobPart2Sections;

export const viesImaginaires: BookMeta = {
  slug: 'vies-imaginaires',
  vol: 'VOL. 11',
  langOriginal: 'FR',
  categories: ['literature'],
  aiModel: 'Gemini-4-Argon',
  titleOriginal: 'Vies imaginaires',
  subtitleOriginal: 'L’Art de la Biographie',
  titleZh: '假想的传记',
  subtitleZh: '传记的艺术与二十二篇奇人列传',
  authorOriginal: 'Marcel Schwob',
  authorZh: '马塞尔·施沃布',
  authorNoteLabel: '施沃布原注',
  year: '1896',
  publisher: 'Charpentier et Fasquelle, Paris',
  collection: 'Édition originale de 1896',
  descriptionZh:
    '1896 年初版于巴黎的《假想的传记》，是法国十九世纪末博学鬼才与古典语文学家马塞尔·施沃布的代表作，也是豪尔赫·路易斯·博尔赫斯亲口承认的直接师承——博尔赫斯在处女作小说集《恶棍列传》（1935）序言中明言，其写法直接取法自施沃布的《假想的传记》。\n\n在开篇著名的理论宣言《传记的艺术》中，施沃布提出了一条彻底颠覆近代历史主义的准则：**「历史科学使我们对个体陷入不确定之中，而艺术则与普遍观念针锋相对，只描绘个别与独一无二之物。」**在他看来，传记家不必敬畏大人物的历史功业或道德教益，而应像日本浮世绘巨匠北斋一样，以同等的热情去捕捉最崇高圣哲与最卑劣恶棍身上那道独一无二的生命折痕——哪怕只是苏格拉底脖子上的赘疣、亚历山大大帝歪斜的脖颈，或是亚里士多德腹上系着的暖油皮袋。\n\n本卷自 1896 年法文初版完整译出《传记的艺术》及全部二十二篇奇人列传：从跃入埃特纳火山口的古希腊哲人**恩培多克勒**、焚毁以弗所神庙的**赫罗斯特拉图斯**、践行赤贫婚姻的犬儒学者**克拉特斯**，到北非墓园的施咒女奴**塞普蒂玛**、饮下春药的诗人**卢克莱修**、沉沦罗马暗巷的贵妇**克洛狄娅**与死于荒郊的**佩特罗尼乌斯**；从点沙寻访所罗门王印戒的马格里布术士**苏弗拉**、异端修士**多尔奇诺**、与但丁同日降生的怀恨诗人**切科·安焦列里**、痴迷几何透视的画师**乌切洛**，到设套构陷贞德的鲁昂法官**卢瓦泽勒尔**、维庸笔下十五世纪巴黎的风尘女子**卡特琳**与溃兵**阿兰**；再从伦敦舞台反串女角的少年男旦**斯宾塞**、远渡伦敦的印第安公主**波卡洪塔斯**、向苍穹挥拳的悲剧诗人**西里尔·图尔纳**，直至大西洋海底捞宝人**威廉·菲普斯**、被血水桶鬼魂纠缠的**基德船长**、文盲海盗**肯尼迪**、一时兴起买船出海的乡绅**邦尼特少校**，以及在爱丁堡浓雾中把窒息谋杀变成流水线手艺的**伯克与海尔先生**。',
  chapters: [
    {
      id: 'vies-imaginaires-ch1',
      number: 'Préface & XXII Vies (1896)',
      titleOriginal: 'Vies imaginaires',
      titleZh: '假想的传记',
      dedication: schwobDedication,
      sections: [
        ...schwobPart1Sections,
        septimaSection,
        lucreceSection,
        clodiaSection,
        petroneSection,
        sufrahSection,
        frateDolcinoSection,
        ceccoAngiolieriSection,
        paoloUccelloSection,
        ...schwobPart4Sections,
        ...schwobPart5Sections,
        ...schwobPart6Sections,
        burkeEtHareSection
      ]
    }
  ]
};
