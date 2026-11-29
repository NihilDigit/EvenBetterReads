import type { BookMeta } from '../../../types/book';
import { vppPart1Sections } from './part-1';
import { vppPart2Sections } from './part-2';
import { vppPart3Sections } from './part-3';

export const valuePriceAndProfit: BookMeta = {
  slug: 'value-price-and-profit',
  vol: 'VOL. 24',
  langOriginal: 'EN',
  categories: ['economics', 'politics'],
  aiModel: 'Gemini-4-Carbon',
  titleOriginal: 'Value, Price and Profit',
  subtitleOriginal: 'Addressed to Working Men (June 1865)',
  titleZh: '工资、价格和利润',
  subtitleZh: '一八六五年六月在国际工人协会总委员会上的报告',
  authorOriginal: 'Karl Marx',
  authorZh: '卡尔·马克思',
  authorNoteLabel: '马克思原注',
  year: '1865',
  publisher: 'Swan Sonnenschein & Co., London (1898)',
  collection: 'International Working Men’s Association Papers',
  descriptionZh:
    '1865 年春，欧洲大陆罢工浪潮频发，国际工人协会总委员会委员、欧文派工匠约翰·韦斯顿提出议案，断言国民生产总额与实际工资总额皆属恒定常数，工会争取加薪非但徒劳，反而会推高物价并损害工人利益。正在撰写《资本论》第一卷手稿的马克思于同年 6 月 20 日和 27 日分两次在伦敦总委员会用英语宣读这篇长篇答辩报告。原稿生前未曾付梓，1898 年始由幼女艾琳娜·马克思整理刊行。\n\n报告前半部分援引英国《十小时工作日法案》实施后的官方统计、谷物法废除及银行券流通规律，逐层拆解「工资决定价格」的循环论证；自第六节起首次向公众扼要呈示成熟形态的劳动价值论与**剩余价值**学说。通过严格区分工人出卖的**「劳动力」**与其在生产中支出的劳动，马克思阐明了商品按真实价值等价交换的前提下利润何以产生：工作日分为补偿劳动力价值的必要劳动与无偿创造剩余价值的剩余劳动，地租、利息与产业利润皆系同一剩余价值的分割形态。\n\n由此，普遍加薪只会改变新创造价值在工资与利润间的分配比例而不会影响商品价值。终章一面肯定工会日常经济斗争抗衡资本压价的必要性，一面指明唯有以「消灭雇佣劳动制度」取代保守格言，工人阶级方能获得根本解放。',
  chapters: [
    {
      id: 'vpp-ch1',
      number: 'Preliminary & Chapters I–XIV (1865 / 1898)',
      titleOriginal: 'Value, Price and Profit',
      titleZh: '工资、价格和利润',
      aiModel: 'Gemini-4-Carbon',
      sections: [
        ...vppPart1Sections,
        ...vppPart2Sections,
        ...vppPart3Sections,
      ],
    },
  ],
};
