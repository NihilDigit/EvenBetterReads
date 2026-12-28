import type { BookMeta } from '../../../types/book';
import { palataPart1Sections } from './palata-1';
import { palataPart2Sections } from './palata-2';
import { palataPart3Sections } from './palata-3';
import { monakhSections } from './monakh';
import { mezoninSections } from './mezonin';

export const chekhovNovellas: BookMeta = {
  slug: 'chekhov-novellas',
  vol: 'VOL. 32',
  langOriginal: 'ru',
  categories: ['literature'],
  aiModel: 'Gemini-4-Carbon',
  titleOriginal: 'Палата № 6. Чёрный монах. Дом с мезонином',
  subtitleOriginal: 'Повести и рассказы (1892–1896)',
  titleZh: '第六病室与中篇小说三篇',
  subtitleZh: '第六病室、黑修士与带阁楼的房子',
  authorOriginal: 'Антон Павлович Чехов',
  authorZh: '安东·契诃夫',
  authorNoteLabel: '作者原注',
  year: '1892–1896',
  publisher: '«Русская мысль» / «Артист», Москва — Изд. А. Ф. Маркса, СПб',
  collection: 'Повести и рассказы (1894) & Собрание сочинений А. П. Чехова',
  descriptionZh:
    '1890 年只身横穿西伯利亚赴库页岛苦役流放地实地调查，以及 1892 年春迁居莫斯科近郊梅利霍沃庄园，构成安东·契诃夫创作生涯的重要分水岭。在亲历远东流刑监舍、投身 1891 至 1892 年俄国中部饥荒与霍乱防疫并长期兼任谢尔普霍夫县地方自治局卫生委员之后，契诃夫的叙事视野由早期短制速写转向对帝俄外省社会肌理与知识阶层精神困局的深层省察。本卷据俄国科学院版《契诃夫全集》与马尔克斯出版社生前定本，按发表顺序收录其梅利霍沃时期最具代表性的三部中篇小说：《第六病室》（1892）、《黑修士》（1894）与《带阁楼的房子》（1896）。\n\n三部作品分别切入十九世纪末俄国思想界的三重核心争鸣。《第六病室》以外省小城破败的慈善救济医院与疯人隔离厢房为舞台，在市立医院医师拉京与迫害狂病患格罗莫夫的连日辩难中，将晚期斯多葛派哲学及八九十年代风靡俄国的托尔斯泰「不以暴力抗恶」学说置于真切的制度暴力与肉体苦难面前加以检验；《黑修士》借哲学硕士科夫林在园艺家庄园休养期间的奇异际遇，审视世纪末欧洲精神病理学关于**天才、迷狂与退化**的流行话语，以及知识分子自我神圣化的心理潜流；第一人称抒情中篇《带阁楼的房子》（原副题「一位画家的故事」）则在日渐凋敝的乡间庄园风景中，展开地方自治派渐进改良实践与超越性精神诉求之间的正面交锋。冷峻精确的临床白描与温润节制的抒情笔致在此交织，不作居高临下的道德宣判，却将时代思潮与人性弱点的细微褶皱悉数呈露于日常对话与自然光影之中。',
  chapters: [
    {
      id: 'ch1-palata',
      number: '第一篇 (1892)',
      titleOriginal: 'Палата № 6',
      titleZh: '第六病室',
      sections: [
        ...palataPart1Sections,
        ...palataPart2Sections,
        ...palataPart3Sections
      ]
    },
    {
      id: 'ch2-monakh',
      number: '第二篇 (1894)',
      titleOriginal: 'Чёрный монах',
      titleZh: '黑修士',
      sections: monakhSections
    },
    {
      id: 'ch3-mezonin',
      number: '第三篇 (1896)',
      titleOriginal: 'Дом с мезонином',
      titleZh: '带阁楼的房子',
      sections: mezoninSections
    }
  ]
};
