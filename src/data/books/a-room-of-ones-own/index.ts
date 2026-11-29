import type { BookMeta } from '../../../types/book';
import { woolfCh1Section } from './ch1';
import { woolfCh2Section } from './ch2';
import { woolfCh3Section } from './ch3';
import { woolfCh4Section } from './ch4';
import { woolfCh5Section } from './ch5';
import { woolfCh6Section } from './ch6';

export const aRoomOfOnesOwn: BookMeta = {
  slug: 'a-room-of-ones-own',
  vol: 'VOL. 22',
  langOriginal: 'EN',
  categories: ['literature', 'philosophy', 'history'],
  aiModel: 'Gemini-4-Carbon',
  titleOriginal: 'A Room of One’s Own',
  subtitleOriginal:
    'Six Essays Based upon Two Papers Read to the Arts Society at Newnham and the Odtaa at Girton',
  titleZh: '一间只属于自己的房间',
  subtitleZh: '基于纽纳姆与格顿两所女子学院演讲扩充而成的女性与小说六论',
  authorOriginal: 'Virginia Woolf',
  authorZh: '弗吉尼亚·伍尔夫',
  authorNoteLabel: '伍尔夫原注',
  year: '1929',
  publisher: 'The Hogarth Press, London',
  collection: 'First Edition (October 1929)',
  descriptionZh:
    '1928 年 10 月，弗吉尼亚·伍尔夫应邀赴剑桥大学纽纳姆与格顿两所女子学院，就「女性与小说」发表两场讲演，次年秋将其扩充改写为六章专书《一间只属于自己的房间》。面对这个极易流于现成教条或作家点名录的讲题，伍尔夫放弃了居高临下的讲坛结论，转而借虚构的叙述者「玛丽·比顿」之口，如实铺陈自己在两日间的漫步、受阻、进餐与翻阅书架时生发的思绪，一步步引出那个具体而朴素的论断：**「女人要想写小说，就必须有钱，还要有一间只属于自己的房间。」**\n\n从男子学院世代累积的丰裕捐赠与女子学院的寒素膳食，到大英博物馆里汗牛充栋的男性论女性专著，伍尔夫将文学史拉回普通法产权制度、教育壁垒与性别权力心理的现实地基之上，追问为何十六世纪不可能诞生写出莎士比亚戏剧的女性，以及十八世纪末中产阶级女性开始靠笔墨自食其力在历史上意味着什么。在此基础上，后半部进一步探讨摆脱个人怨怼与性别对立的敌意之后，自由而澄明的创造心智如何成为可能。',
  chapters: [
    {
      id: 'rw-complete',
      number: 'Chapters I–VI (1929)',
      titleOriginal: 'A Room of One’s Own',
      titleZh: '一间只属于自己的房间（全六章）',
      sections: [
        woolfCh1Section,
        woolfCh2Section,
        woolfCh3Section,
        woolfCh4Section,
        woolfCh5Section,
        woolfCh6Section
      ]
    }
  ]
};
