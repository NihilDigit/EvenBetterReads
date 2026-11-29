import type { BookMeta } from '../../../types/book';
import { dedicationTelescopeSections } from './dedication-telescope';
import { moonStarsSections } from './moon-stars';
import { mediceanPlanetsJanSections } from './medicean-planets-jan';
import { mediceanPlanetsFebMarSections } from './medicean-planets-feb-mar';

export const sidereusNuncius: BookMeta = {
  slug: 'sidereus-nuncius',
  vol: 'VOL. 20',
  langOriginal: 'LA',
  categories: ['philosophy', 'history'],
  aiModel: 'Gemini-4-Carbon',
  titleOriginal: 'Sidereus Nuncius',
  subtitleOriginal:
    'Magna, longeque admirabilia spectacula pandens, suspiciendaque proponens unicuique, praesertim vero philosophis, atque astronomis',
  titleZh: '星际信使',
  subtitleZh: '向世人尤其是哲学家与天文学家展布伟大而奇异的星空景象',
  authorOriginal: 'Galileo Galilei',
  authorZh: '伽利略·伽利莱',
  authorNoteLabel: '伽利略原注',
  year: '1610',
  publisher: 'Thomas Baglionus, Venetiis',
  collection: 'Editio Princeps (Venice, March 1610)',
  descriptionZh:
    '1609 年夏，任教于帕多瓦大学的伽利略·伽利莱听闻尼德兰工匠制成双透镜望远器的消息，遂依折射原理自行磨制镜片，在数月内将线性放大倍率提升至二十倍以上，并于同年秋冬将窥镜对准夜空。1610 年 3 月，这册记录首批望远镜天文观测的拉丁语论著《星际信使》在威尼斯刊行。\n\n全书依次呈示了三组直接冲击亚里士多德—托勒密宇宙论的观测证据：首先，月球并非经院自然哲学所认定的光滑正球体，而是如地球一般遍布山岭与深谷，伽利略不仅通过晨昏线外受光孤峰的几何关系测算出月山高度，还由新月暗面的「地球反照」推证地球同样是一颗反射日光的明亮天体；其次，窥镜消除了肉眼视象中的虚幻光晕，将银河与历代争讼不决的「星云星」还原为密集的恒星群；最后，自 1610 年 1 月至 3 月初，伽利略连续追踪记录了环绕木星运转的四颗新卫星，以直接的视觉证据打破了「一切天体皆只能绕地球单一中心运行」的传统信条，并将这四颗星命名为**「美第奇之星」**题献予托斯卡纳大公科西莫二世。',
  chapters: [
    {
      id: 'sidereus-nuncius-1610',
      number: 'Editio Princeps (Venetiis, MDCX)',
      titleOriginal: 'Sidereus Nuncius (Astronomicus Nuncius)',
      titleZh: '星际信使（一六一〇年威尼斯初版全本）',
      sections: [
        ...dedicationTelescopeSections,
        ...moonStarsSections,
        ...mediceanPlanetsJanSections,
        ...mediceanPlanetsFebMarSections
      ]
    }
  ]
};
