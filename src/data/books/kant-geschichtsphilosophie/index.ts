import type { BookMeta } from '../../../types/book';
import { kantAufklaerungSection } from './aufklaerung';
import { kantAllgemeineGeschichteSections } from './allgemeine-geschichte';
import { kantEwigerFrieden1Sections } from './ewiger-frieden-1';
import { kantEwigerFrieden2Sections } from './ewiger-frieden-2';

export const kantGeschichtsphilosophie: BookMeta = {
  slug: 'kant-geschichtsphilosophie',
  vol: 'VOL. 30',
  langOriginal: 'de',
  categories: ['philosophy', 'politics', 'history'],
  aiModel: 'Gemini-4-Carbon',
  titleOriginal: 'Schriften zur Geschichts- und politischen Philosophie',
  subtitleOriginal:
    'Was ist Aufklärung? (1784), Idee zu einer allgemeinen Geschichte (1784) & Zum ewigen Frieden (1795)',
  titleZh: '何为启蒙？与历史政治哲学论集',
  subtitleZh: '启蒙答问、世界公民普遍历史观念与永久和平论',
  authorOriginal: 'Immanuel Kant',
  authorZh: '伊曼努尔·康德',
  authorNoteLabel: '康德原注',
  year: '1784–1795',
  publisher: 'Haude und Spener, Berlin / Friedrich Nicolovius, Königsberg',
  collection: 'Berlinische Monatsschrift (1784) & Königsberger Erstausgabe (1795)',
  descriptionZh:
    '1781 年《纯粹理性批判》问世后，年逾六旬的伊曼努尔·康德在构建道德形而上学与法权体系的同时，将批判哲学的目光投向公共舆论、人类历史进程与国际法秩序。从腓特烈大帝晚年柏林思想界的启蒙论争，到法国大革命与 1795 年普法《巴塞尔和约》重塑欧洲地缘格局，康德以一系列篇幅精悍的政论与法哲学著作，奠定了现代自由宪政与世界公民主义的理论基石。本卷据 1784 年《柏林月刊》原刊本与 1795 年哥尼斯堡尼科洛维乌斯初版本，完整译注其中最核心的三篇经典文献。\n\n首篇《答「何为启蒙？」之问》（1784 年 12 月）将启蒙界定为人脱离**自己所招致的不成熟状态**，高举贺拉斯「要敢于认识！」（Sapere aude!）的箴言，创造性地划分**理性的公共运用**与**理性的私下运用**：公民在军政教职岗位上虽须履行职务服从，但以学者身份面向普遍读书界公开发言的自由却神圣不可侵犯，任何世代或君主均无权缔结阻碍人类继续启蒙的契约。次篇《世界公民观点之下的普遍历史观念》（1784 年 11 月）以九项命题为线索，在表面荒诞纷乱的人类自由行动背后探寻自然的隐秘引导线，指出自然正是借人类**「非社会的社会性」**这一内在对抗唤醒一切禀赋，迫使人类走出野蛮自由，对内建立普遍施行法权的公民宪政，对外迈向保障各国安全的国际联盟。\n\n末篇《永久和平论：一部哲学草案》（1795 年秋）特意仿照近代外交和约体例写成：第一部分以六项预备条款明令禁止秘密保留战端、国家联姻吞并与雇佣兵买卖、常备军竞赛、对外战争公债、武力干涉他国内政及毁灭和平信任的卑劣战法；第二部分以三项正式条款构建起**国内公民法（代议共和制）**、**国际法（自由国家的和平联盟）**与**世界公民法（基于地球球面共有的普遍友善探访权）**的三重公共法权架构，严厉谴责欧洲商业列强在美洲、印度与西印度糖岛的殖民暴行；并在补充条款与两篇附录中阐明自然机械机制与商业精神如何为和平提供实践保证，以**公共法权的先验公开性公式**一举斩断强权政治与道德之间的诡辩纠葛。',
  chapters: [
    {
      id: 'kant-ch1-aufklaerung',
      number: '第一篇 (1784)',
      titleOriginal: 'Beantwortung der Frage: Was ist Aufklärung?',
      titleZh: '答「何为启蒙？」之问',
      aiModel: 'Gemini-4-Carbon',
      sections: [kantAufklaerungSection],
    },
    {
      id: 'kant-ch2-allgemeine-geschichte',
      number: '第二篇 (1784)',
      titleOriginal: 'Idee zu einer allgemeinen Geschichte in weltbürgerlicher Absicht',
      titleZh: '世界公民观点之下的普遍历史观念',
      aiModel: 'Gemini-4-Carbon',
      sections: kantAllgemeineGeschichteSections,
    },
    {
      id: 'kant-ch3-ewiger-frieden',
      number: '第三篇 (1795)',
      titleOriginal: 'Zum ewigen Frieden. Ein philosophischer Entwurf',
      titleZh: '永久和平论：一部哲学草案',
      aiModel: 'Gemini-4-Carbon',
      sections: [...kantEwigerFrieden1Sections, ...kantEwigerFrieden2Sections],
    },
  ],
};
