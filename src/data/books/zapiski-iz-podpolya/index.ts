import type { BookMeta } from '../../../types/book';
import { podpolyePart1Sections } from './part-1';
import { podpolyePart2Sections } from './part-2';
import { podpolyePart3Sections } from './part-3';
import { podpolyePart2Epigraph, podpolyePart2_1Sections } from './part2-1';
import { podpolyePart2_2Sections } from './part2-2';
import { podpolyePart2_3Sections } from './part2-3';
import { podpolyePart2_4Sections } from './part2-4';

export const zapiskiIzPodpolya: BookMeta = {
  slug: 'zapiski-iz-podpolya',
  vol: 'VOL. 10',
  langOriginal: 'RU',
  categories: ['literature', 'philosophy'],
  aiModel: 'Gemini-4-Argon',
  titleOriginal: 'Записки из подполья',
  subtitleOriginal: 'Часть I. Подполье — Часть II. По поводу мокрого снега',
  titleZh: '地下室手记',
  subtitleZh: '地下室与关于湿雪的故事',
  authorOriginal: 'Fyodor Dostoevsky',
  authorZh: '费奥多尔·陀思妥耶夫斯基',
  authorNoteLabel: '陀思妥耶夫斯基原注',
  year: '1864',
  publisher: 'Журнал «Эпоха», Санкт-Петербург',
  collection: 'Полное собрание сочинений, Том V',
  descriptionZh:
    '1864 年春分两期连载于圣彼得堡《纪元》杂志的《地下室手记》，是陀思妥耶夫斯基步入后期五大长篇的转折之作，亦是现代存在主义文学的重要源头。全书由上下两部构成：第一部《地下室》（共十一章）是一名年届四十、隐居于彼得堡城市边缘半地下室的退休八品文官的哲学独白；第二部《关于湿雪的故事》（共十章）则是他因窗外浑浊湿雪而追记的二十四岁青年往事。\n\n在第一部中，地下室人将矛头直指十九世纪席卷欧洲与俄国知识界的启蒙乐观主义、边沁与密尔的功利主义算术，以及车尔尼雪夫斯基在《怎么办？》中奉为人类终极福祉的「理性利己主义」与「水晶宫」乌托邦。十九世纪的科学、统计学与自然法则试图将人类的一切欲望编入对数表与万年历，把活生生的人贬降为**「钢琴上的一个琴键」**或**「管风琴滚筒上的一枚音栓」**；然而在健康、安乐与算定无误的利益之上，人始终保有一项哪怕付出毁灭代价也绝不肯让渡的「最有利的利益」——**独立的自由意志与任性（своеволие）**。正如他在第九章所言：**「二二得四已经不再是生命，诸位先生，而是死神的开端了。」**\n\n在第二部中，这篇哲学独白转入残酷的心理叙事试验：以涅克拉索夫感伤救赎诗为反讽题词，叙述者回溯自己十六年前在衙署孤僻生涯、涅瓦大街军官撞肩风波与巴黎旅馆同窗饯行宴上的重重羞辱，剖示一个靠欧洲浪漫派书本与白日梦喂养出来的彼得堡「反英雄（антигерой）」，如何在真正面对他者与**「活生生的生活（живая жизнь）」**时陷入主宰欲同羞耻感的剧烈撕裂。二十三年后，尼采在尼斯旧书摊读到此作法译本，在致友人信中称陀思妥耶夫斯基是唯一令自己有所领教的心理学家。',
  chapters: [
    {
      id: 'zapiski-iz-podpolya-part-1',
      number: 'Часть I. Главы I–XI (1864)',
      titleOriginal: 'Часть I. Подполье',
      titleZh: '第一部：地下室',
      sections: [
        ...podpolyePart1Sections,
        ...podpolyePart2Sections,
        ...podpolyePart3Sections
      ]
    },
    {
      id: 'zapiski-iz-podpolya-part-2',
      number: 'Часть II. Главы I–X (1864)',
      titleOriginal: 'Часть II. По поводу мокрого снега',
      titleZh: '第二部：关于湿雪的故事',
      aiModel: 'Gemini-4-Carbon',
      epigraph: podpolyePart2Epigraph,
      sections: [
        ...podpolyePart2_1Sections,
        ...podpolyePart2_2Sections,
        ...podpolyePart2_3Sections,
        ...podpolyePart2_4Sections
      ]
    }
  ]
};
