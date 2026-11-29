import type { BookMeta } from '../../../types/book';
import { part1Sections } from './part-1';
import { part2Sections } from './part-2';
import { part3Sections } from './part-3';
import { part4Sections } from './part-4';
import { part5Sections } from './part-5';

export const elColoquioDeLosPerros: BookMeta = {
  slug: 'el-coloquio-de-los-perros',
  vol: 'VOL. 21',
  langOriginal: 'ES',
  categories: ['literature'],
  aiModel: 'Gemini-4-Carbon',
  titleOriginal: 'El coloquio de los perros',
  subtitleOriginal:
    'Novela y coloquio que pasó entre Cipión y Berganza, perros del Hospital de la Resurrección',
  titleZh: '狗的对话',
  subtitleZh: '巴利亚多利德复活医院两犬西皮翁与贝尔甘萨的奇异夜谈',
  authorOriginal: 'Miguel de Cervantes Saavedra',
  authorZh: '米格尔·德·塞万提斯',
  authorNoteLabel: '作者原注',
  year: '1613',
  publisher: 'Juan de la Cuesta, Madrid',
  collection: 'Novelas ejemplares (XII)',
  descriptionZh:
    '1613 年，米格尔·德·塞万提斯在马德里出版《模范小说集》，压卷第十二篇《狗的对话》与前一篇《骗婚记》构成一组首尾相扣的嵌套叙事：刚在巴利亚多利德复活医院熬完发汗疗法的康波萨诺少尉，声称在病房深夜亲耳听见院中两条提灯募捐的护院犬——西皮翁与贝尔甘萨——口吐人言，并将自己凭记忆录下的对话手稿交给好友佩拉尔塔硕士阅读，自己则倚榻睡去。\n\n借着这一真幻莫辨的夜谈框格，塞万提斯将西班牙黄金时代**流浪汉小说**的自传体社会见闻同古典哲学对话录结合起来。趁着不知天明后是否还会留存的说话奇缘，贝尔甘萨向同伴讲述自己自塞维利亚屠宰场出世以来频繁易主的经历，穿行于牧羊场、富商宅邸、耶稣会学堂、捕快衙门、吉普赛营地、摩里斯科果园与剧团之间，照见各色世态与行当积弊；西皮翁则不时打断它的枝蔓漫谈，反复提醒它警惕借道德训诫之名行恶意攻讦之实的口舌之患，使整场夜谈始终在世情讽刺与语言伦理的自省之间推进。',
  chapters: [
    {
      id: 'el-coloquio-de-los-perros-ch1',
      number: 'Novelas ejemplares (1613)',
      titleOriginal:
        'Novela y coloquio que pasó entre Cipión y Berganza, perros del Hospital de la Resurrección',
      titleZh: '巴利亚多利德复活医院两犬西皮翁与贝尔甘萨的对话录',
      sections: [
        ...part1Sections,
        ...part2Sections,
        ...part3Sections,
        ...part4Sections,
        ...part5Sections
      ]
    }
  ]
};
