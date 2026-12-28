import type { BookMeta } from '../../../types/book';
import { dedicacePrefaceSections } from './dedicace-preface';
import { part1aSection } from './part-1a';
import { part1bSection } from './part-1b';
import { part2aSection } from './part-2a';
import { part2bSection } from './part-2b';
import { notes1Section } from './notes-1';
import { notes2Section } from './notes-2';

export const discoursSurLinegalite: BookMeta = {
  slug: 'discours-sur-linegalite',
  vol: 'VOL. 29',
  langOriginal: 'fr',
  categories: ['politics', 'philosophy'],
  aiModel: 'Gemini-4-Carbon',
  titleOriginal: 'Discours sur l’origine et les fondements de l’inégalité parmi les hommes',
  subtitleOriginal: 'Par Jean-Jacques Rousseau, Citoyen de Genève (Amsterdam, Marc-Michel Rey, 1755)',
  titleZh: '论人类不平等的起源和基础',
  subtitleZh: '应第戎学院一七五四年征文题而作（附致日内瓦共和国献辞、序言及卢梭原注十九则）',
  authorOriginal: 'Jean-Jacques Rousseau',
  authorZh: '让-雅克·卢梭',
  authorNoteLabel: '卢梭原注',
  year: '1755',
  publisher: 'Marc-Michel Rey, Amsterdam',
  collection: 'Édition originale intégrale (1755, avec les XIX Notes)',
  descriptionZh:
    '1753 年 11 月，勃艮第第戎学院继三年前使让-雅克·卢梭一举成名的科学艺术征文之后，再度刊布道德哲学竞赛题：「人类不平等的起源是什么，它是否为自然法所认可？」卢梭偕友隐入圣日耳曼森林深处沉思旬日，于 1754 年春完稿应征，同年夏专程返乡改宗加尔文派以恢复「日内瓦公民」头衔，增补《致日内瓦共和国献辞》与十九则长篇哲学及博物学原注，交阿姆斯特丹书商马克-米歇尔·雷伊于 1755 年正式付梓。这篇最终被第戎学院评委搁置的落选应征文，成为近代政治哲学与人类学影响最深远的奠基文献之一。\n\n全书首先在序言与第一部分悬置一切既成历史事实，批判格劳秀斯、普芬道夫、霍布斯与洛克等近代自然法学家均犯了同一时代错置之弊——将唯有在社会关系中才滋生出的贪婪、虚荣、财产权与攻击欲倒果为因地投射回自然状态，「口中谈论的是野蛮人，笔下描绘的却是文明人」。剥去漫长社会演进层积于人身上的外在雕琢后，纯粹自然状态中的人孤立散布于丰饶的原始森林，仅凭先于理性的两项原初禀赋行事：关切自身保存的**自爱**（amour de soi-même），以及目睹同类受苦时油然而生的**自然怜悯**（pitié）。他之所以区别于受固定本能支配的兽类，全在于其作为**自由施为者**的身份与潜藏未发的**自我完善能力**（perfectibilité）；而在缺乏恒常交往与语言媒介的原初岁月里，个体间的生理差异既无从巩固，更无从转化为人与人之间的依附与奴役。\n\n第二部分则以发生学假说重构人类如何在一连串偶然外因推动下走出自然状态：从搭建棚屋、结成核心家庭并萌发最初相互比较的「世界真正的青春期」，直至**冶金术与农业**（「铁与麦」）这两项需要分工协作的技艺彻底摧毁自足平等，由耕作引出土地圈占与私有制，使**自爱**蜕变为在他人目光中追逐优越地位的**自尊**（amour-propre），令「存在」与「表象」决裂，最终把新兴社会推入富人篡夺与穷人劫掠交织的惨烈战争状态。身家性命与地产皆暴露于险境的富人遂设计出人类心灵所能构想的最精明骗局，以保障弱者与确立公正和平为名诱使众人交出自然自由，缔结了「给弱者套上新枷锁、为富人增添新力量」的法律与政治共同体。自此，不平等循着三个阶段步步加深——法律与所有权确立**富人与穷人**之分，官职设立确立**强者与弱者**之分，合法权力蜕变为专断权力则确立**主人与奴隶**之分——直至专制暴政抹平一切法度与道德，使全体臣民因同样一无所有而在暴君面前重新沦为腐败极点上的「平等」。',
  chapters: [
    {
      id: 'discours-inegalite-1755',
      number: 'Édition originale (Amsterdam, 1755)',
      titleOriginal: 'Discours sur l’origine et les fondements de l’inégalité parmi les hommes',
      titleZh: '论人类不平等的起源和基础（一七五五年初版全本）',
      aiModel: 'Gemini-4-Carbon',
      sections: [
        ...dedicacePrefaceSections,
        part1aSection,
        part1bSection,
        part2aSection,
        part2bSection,
        notes1Section,
        notes2Section,
      ],
    },
  ],
};
