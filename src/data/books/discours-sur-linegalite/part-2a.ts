import type { BookSection } from '../../../types/book';

export const part2aSection: BookSection = {
  id: 'seconde-partie-1',
  roman: 'Seconde partie I',
  titleOriginal:
    'Seconde partie : De la clôture du terrain à la métallurgie, l’agriculture et l’état de guerre',
  titleZh: '第二部分（上）：私有制的发端、初民聚落与冶金农耕革命',
  aiModel: 'Gemini-4-Carbon',
  blocks: [
    {
      id: 'di-p2a-p01',
      type: 'paragraph',
      num: '§ 01',
      fr: 'Le premier qui, ayant enclos un terrain, s’avisa de dire : Ceci est à moi, et trouva des gens assez simples pour le croire, fut le vrai fondateur de la société civile. Que de crimes, de guerres, de meurtres, que de misères et d’horreurs n’eût point épargnés au genre humain celui qui, arrachant les pieux ou comblant le fossé, eût crié à ses semblables : Gardez-vous d’écouter cet imposteur ; vous êtes perdus, si vous oubliez que les fruits sont à tous, et que la terre n’est à personne ! Mais il y a grande apparence qu’alors les choses en étaient déjà venues au point de ne pouvoir plus durer comme elles étaient : car cette idée de propriété, dépendant de beaucoup d’idées antérieures qui n’ont pu naître que successivement, ne se forma pas tout d’un coup dans l’esprit humain : il fallut faire bien des progrès, acquérir bien de l’industrie et des lumières, les transmettre et les augmenter d’âge en âge, avant que d’arriver à ce dernier terme de l’état de nature. Reprenons donc les choses de plus haut et tâchons de rassembler sous un seul point de vue cette lente succession d’événements et de connaissances dans leur ordre le plus naturel.',
      zh: '第一个把一块土地圈围起来，竟想到说出「[这块地是我的]{#g-di-p2a-01}」，并且找到一批足够天真的人相信他这番话的人，便是公民社会的真正奠基者。倘若当时有人[拔掉木桩或者填平沟堑]{#g-di-p2a-02}，向他的同类大声疾呼：「谨防听信这个骗子的话；一旦你们忘记了果实属于大家，土地不属于任何人，你们就毁灭了！」那么，他本可以为人类免去多少罪恶、战争、杀戮，免去多少苦难与惨剧啊！不过，极大可能的是，当时的事态早已演变到无法再照原样维持下去的地步；因为所有权这一观念依赖于许多只能相继产生的先导观念，并非一朝一夕便在人类心灵中成形：人们必定先已取得诸多进步，获得了相当多的技艺与智识，并代代相传、不断扩充，然后才抵达自然状态的这一最后终点。因此，让我们从更早的源头重新说起，试着把这一连串缓慢演进的事件与知识，按照它们最自然的顺序归拢在同一视野之下。',
      glosses: [
        {
          id: 'g-di-p2a-01',
          anchor: '这块地是我的',
          content:
            '法文原文作 **Ceci est à moi**，对应古罗马市民法所有权返还之诉（**rei vindicatio**）中的庄严宣示套语「我宣称此物属于我」（盖尤斯《法学阶梯》第四卷第 16 节：**hanc ego rem meam esse aio**），亦针对罗马法《学说汇纂》第四十一卷第一章第 3 节与近代自然法学奉为产权起点的「无主物先占原则」（**occupatio rei nullius**）。十八世纪以降的法文校勘本常在此处并列征引布莱兹·帕斯卡尔《思想录》中的著名断章作为思想史前奏（1670 年波尔-罗亚尔版第 29 章，1779 年夏尔·博絮编《帕斯卡尔全集》第一部第九篇第 53 节，拉福马编号第 64 条）：「『这条狗是我的』，那些可怜的孩子说，『这儿是我在阳光下的地盘』：这便是霸占全大地的开端与缩影。」（**Ce chien est à moi, disaient ces pauvres enfants ; c’est là ma place au soleil : voilà le commencement et l’image de l’usurpation de toute la terre.**）',
        },
        {
          id: 'g-di-p2a-02',
          anchor: '拔掉木桩或者填平沟堑',
          content:
            '木桩（**pieux**）与界沟（**fossé**）是古罗马农政与宗教法中最古老的田界标志。据哈利卡纳苏斯的狄奥尼修斯《罗马古事记》第二卷第 74 章记载，传说罗马王政时代努马·庞皮里乌斯立法将界桩与界石（**termini**）奉献给界神特耳米努斯，凡擅自拔除或犁毁田界者即被宣告为「受神诅咒之人」（**sacer**），人人得而诛之。后半句「果实属于大家，土地不属于任何人」则化用了拉丁诗歌关于黄金时代大地共有而无界标的古典母题，如维吉尔《农事诗》第一卷第 125—128 行（朱庇特治世前「甚至连立界划分田野亦属不法」）与奥维德《变形记》第一卷第 135—136 行（「先前有如日光与空气般共有的土地，被谨慎的丈量员划上了漫长的界线」）。',
        },
      ],
    },
    {
      id: 'di-p2a-p02',
      type: 'paragraph',
      num: '§ 02',
      fr: 'Le premier sentiment de l’homme fut celui de son existence ; son premier soin celui de sa conservation. Les productions de la terre lui fournissaient tous les secours nécessaires ; l’instinct le porta à en faire usage. La faim, d’autres appétits, lui faisant éprouver tour à tour diverses manières d’exister, il y en eut une qui l’invita à perpétuer son espèce ; et ce penchant aveugle, dépourvu de tout sentiment du cœur, ne produisait qu’un acte purement animal : le besoin satisfait, les deux sexes ne se reconnaissaient plus, et l’enfant même n’était plus rien à la mère sitôt qu’il pouvait se passer d’elle.',
      zh: '人的第一种感受是[对自身存在的感受]{#g-di-p2a-03}，他的第一桩关切是自我保存。大地的出产为他提供了一切必需的给养，本能驱使他去加以享用。饥饿与其他欲望使他轮番体验到种种不同的生存方式，其中有一种欲望诱导他繁衍自己的物种；然而这种盲目的倾向毫无心灵的情感可言，只产生一种纯粹动物性的行为：需求一旦满足，两性便不再彼此相认，就连孩子只要能够离开母亲独立生存，对母亲而言也就形同陌路了。',
      glosses: [
        {
          id: 'g-di-p2a-03',
          anchor: '对自身存在的感受',
          content:
            '法文作 **le sentiment de son existence**。在十八世纪法国感觉主义认识论中（见布封 1749 年《自然史》第四卷《论人的本性》、孔狄亚克 1754 年《感觉论》以及杜尔哥为《百科全书》撰写的 **Existence** 词条），「存在感」被确立为先于一切概念推理的原初知觉经验，用以取代笛卡尔「我思故我在」以纯粹理性反思作为自我意识起点的传统。',
        },
      ],
    },
    {
      id: 'di-p2a-p03',
      type: 'paragraph',
      num: '§ 03',
      fr: 'Telle fut la condition de l’homme naissant ; telle fut la vie d’un animal borné d’abord aux pures sensations, et profitant à peine des dons que lui offrait la nature, loin de songer à lui rien arracher ; mais il se présenta bientôt des difficultés, il fallut apprendre à les vaincre : la hauteur des arbres qui l’empêchait d’atteindre à leurs fruits, la concurrence des animaux qui cherchaient à s’en nourrir, la férocité de ceux qui en voulaient à sa propre vie, tout l’obligea de s’appliquer aux exercices du corps ; il fallut se rendre agile, vite à la course, vigoureux au combat. Les armes naturelles, qui sont les branches d’arbre et les pierres se trouvèrent bientôt sous sa main. Il apprit à surmonter les obstacles de la nature, à combattre au besoin les autres animaux, à disputer sa subsistance aux hommes mêmes, ou à se dédommager de ce qu’il fallait céder au plus fort.',
      zh: '初生人类的境况便是如此；一种起初局限于纯粹感觉的动物的生活便是如此——他连大自然主动馈赠的礼物都还只是勉强享用，更谈不上想从大自然手里强夺什么了。然而困难不久便接踵而至，他不得不学会加以克服：树木高耸使他够不到枝头的果实，同样觅食那些果实的动物与他争抢，觊觎他性命的猛兽凶残相逼，凡此种种都迫使他致力于身体的磨炼；他必须变得身手矫健、奔跑迅疾、搏斗勇猛。树枝与石块这类天然武器很快便顺手可得。他学会了克服自然的阻碍，在必要时与其他动物搏斗，甚至同其他人类争夺口粮，或者设法弥补不得不让给强者之物。',
    },
    {
      id: 'di-p2a-p04',
      type: 'paragraph',
      num: '§ 04',
      fr: 'À mesure que le genre humain s’étendit, les peines se multiplièrent avec les hommes. La différence des terrains, des climats, des saisons, put les forcer à en mettre dans leurs manières de vivre. Des années stériles, des hivers longs et rudes, des étés brûlants qui consument tout, exigèrent d’eux une nouvelle industrie. Le long de la mer, et des rivières, ils inventèrent la ligne et l’hameçon, et devinrent pêcheurs et ichtyophages. Dans les forêts ils se firent des arcs et des flèches, et devinrent chasseurs et guerriers. Dans les pays froids ils se couvrirent des peaux des bêtes qu’ils avaient tuées. Le tonnerre, un volcan, ou quelque heureux hasard, leur fit connaître le feu, nouvelle ressource contre la rigueur de l’hiver : ils apprirent à conserver cet élément, puis à le reproduire, et enfin à en préparer les viandes qu’auparavant ils dévoraient crues.',
      zh: '随着人类不断繁衍扩散，艰辛也随着人口一道成倍增加。地形、气候与季节的差异，迫使他们在生活方式上也作出相应的区分。荒歉的年景、漫长严酷的寒冬、焚毁一切的酷暑，都要求他们发展出新的技艺。沿着海岸与河畔，人们发明了钓线和鱼钩，成了渔人与[食鱼民族]{#g-di-p2a-04}。在森林里，人们制造出弓和箭，成了猎手与武士。在寒冷地带，人们披上了自己所猎杀野兽的皮毛。[雷电、火山或某次幸运的巧合]{#g-di-p2a-05}，使他们认识了火这一抵御严冬的新凭藉：他们先是学会保存火种，继而学会取火生火，最后学会用火烹调先前生吞活剥的兽肉。',
      glosses: [
        {
          id: 'g-di-p2a-04',
          anchor: '食鱼民族',
          content:
            '法文作 **ichtyophages**，源自古希腊地理志与民族志专门术语 **Ἰχθυοφάγοι**（字面义为「食鱼者」）。希罗多德《历史》第三卷第 19—23 章、阿伽塔尔基德斯《红海记》以及西西里的狄奥多罗斯《历史丛书》第三卷第 15—20 章，均以此名称呼分布于红海沿岸、东非海岸与格德罗西亚（今俾路支海岸）等荒瘠滨海地带、不事农耕而专靠捕食鱼类维生的原始部族。',
        },
        {
          id: 'g-di-p2a-05',
          anchor: '雷电、火山或某次幸运的巧合',
          content:
            '这一自然主义火源说直接承袭古罗马伊壁鸠鲁派诗人卢克莱修《物性论》第五卷第 1091—1101 行与建筑学家维特鲁威《建筑十书》第二卷第一章第 1 节：古典唯物论传统摒弃普罗米修斯盗天火的神话解释，认为初民系目睹雷电（**fulmen**）击燃林木或狂风吹动树枝剧烈摩擦起火，遂学会留存火种并用于御寒与熟食。',
        },
      ],
    },
    {
      id: 'di-p2a-p05',
      type: 'paragraph',
      num: '§ 05',
      fr: 'Cette application réitérée des êtres divers à lui-même, et les uns aux autres, dut naturellement engendrer dans l’esprit de l’homme les perceptions de certains rapports. Ces relations que nous exprimons par les mots de grand, de petit, de fort, de faible, de vite, de lent, de peureux, de hardi, et d’autres idées pareilles, comparées au besoin, et presque sans y songer, produisirent enfin chez lui quelque sorte de réflexion, ou plutôt une prudence machinale qui lui indiquait les précautions les plus nécessaires à sa sûreté.',
      zh: '把形形色色的外物反复运用于自身、又使它们彼此相作用，这自然而然会在人的心灵中孕育出对某些关系的知觉。这些被我们用**大**、**小**、**强**、**弱**、**快**、**慢**、**怯懦**、**大胆**等语词表达出来的关系，以及诸如此类的其他观念，在需要时几乎不假思索地加以比较，终于在他身上催生出某种反思，或者不如说催生出一种机械的审慎，向他指明保障自身安全最必需的戒备。',
    },
    {
      id: 'di-p2a-p06',
      type: 'paragraph',
      num: '§ 06',
      fr: 'Les nouvelles lumières qui résultèrent de ce développement augmentèrent sa supériorité sur les autres animaux, en la lui faisant connaître. Il s’exerça à leur dresser des pièges, il leur donna le change en mille manières, et quoique plusieurs le surpassassent en force au combat, ou en vitesse à la course, de ceux qui pouvaient lui servir ou lui nuire, il devint avec le temps le maître des uns, et le fléau des autres. C’est ainsi que le premier regard qu’il porta sur lui-même y produisit le premier mouvement d’orgueil ; c’est ainsi que sachant encore à peine distinguer les rangs, et se contemplant au premier par son espèce, il se préparait de loin à y prétendre par son individu.',
      zh: '这一发展所带来的新智识让他认清了自己对其他动物的优势，从而也扩大了这种优势。他练习给动物设下陷阱，用千百种伎俩瞒骗它们；尽管许多动物在搏斗的气力或奔跑的速度上胜过他，但对于那些能为他所用或能加害于他的动物，久而久之，他还是成了前者的主人、后者的灾星。就这样，他投向自身的第一道目光，在心中激起了第一阵骄傲的悸动；就这样，在还几乎不懂得分辨等级的时候，他便已从物种层面注视着自己高居首位，并遥遥准备着日后以个人身份去觊觎这一首位了。',
    },
    {
      id: 'di-p2a-p07',
      type: 'paragraph',
      num: '§ 07',
      fr: 'Quoique ses semblables ne fussent pas pour lui ce qu’ils sont pour nous, et qu’il n’eût guère plus de commerce avec eux qu’avec les autres animaux, ils ne furent pas oubliés dans ses observations. Les conformités que le temps put lui faire apercevoir entre eux, sa femelle et lui-même, le firent juger de celles qu’il n’apercevait pas, et voyant qu’ils se conduisaient tous, comme il aurait fait en de pareilles circonstances, il conclut que leur manière de penser et de sentir était entièrement conforme à la sienne, et cette importante vérité, bien établie dans son esprit, lui fit suivre par un pressentiment aussi sûr et plus prompt que la dialectique les meilleures règles de conduite que pour son avantage et sa sûreté il lui convînt de garder avec eux.',
      zh: '尽管同类对他而言还不是他们对我们而言的那种关系，他与同类的交往也并不比与其他动物的接触更多，但他的观察并未将同类遗漏。岁月使他得以察觉他们、他的雌伴与他自身之间的种种相似之处，这让他由此推知那些尚未直接察觉的相似之处；看到他们在同样境况下的举止与自己本会采取的做法如出一辙，他便断定他们思考和感受的方式与自己完全一致。这一重要真理一旦在他心中牢固确立，便使他凭着一种与辩证推理同样可靠、却比辩证推理更加迅捷的预感，在与同类相处时遵循那些最有利于自身利益与安全的行为准则。',
    },
    {
      id: 'di-p2a-p08',
      type: 'paragraph',
      num: '§ 08',
      fr: 'Instruit par l’expérience que l’amour du bien-être est le seul mobile des actions humaines, il se trouva en état de distinguer les occasions rares où l’intérêt commun devait le faire compter sur l’assistance de ses semblables, et celles plus rares encore où la concurrence devait le faire défier d’eux. Dans le premier cas il s’unissait avec eux en troupeau, ou tout au plus par quelque sorte d’association libre qui n’obligeait personne, et qui ne durait qu’autant que le besoin passager qui l’avait formée. Dans le second chacun cherchait à prendre ses avantages, soit à force ouverte s’il croyait le pouvoir, soit par adresse et subtilité s’il se sentait le plus faible.',
      zh: '经验教会了他：对安乐的喜爱乃是人类行动的唯一动因；于是他便能够分辨哪些罕见的场合由于共同利益所在而可以指望同类的协助，哪些更为罕见的场合由于利益冲突而必须对他们加以提防。在前一种情形下，他与同类聚集成群，至多结成某种对任何人都无约束力的自由联合，这种联合只延续到促成它的那一短暂需求结束为止。在后一种情形下，每个人都会设法占取先机：倘若自忖力所能及，便凭公开的武力；倘若自感处于弱势，便靠机巧与狡黠。',
    },
    {
      id: 'di-p2a-p09',
      type: 'paragraph',
      num: '§ 09',
      fr: 'Voilà comment les hommes purent insensiblement acquérir quelque idée grossière des engagements mutuels, et de l’avantage de les remplir, mais seulement autant que pouvait l’exiger l’intérêt présent et sensible ; car la prévoyance n’était rien pour eux, et loin de s’occuper d’un avenir éloigné, ils ne songeaient pas même au lendemain. S’agissait-il de prendre un cerf, chacun sentait bien qu’il devait pour cela garder fidèlement son poste ; mais si un lièvre venait à passer à la portée de l’un d’eux, il ne faut pas douter qu’il ne le poursuivît sans scrupule, et qu’ayant atteint sa proie il ne se souciât fort peu de faire manquer la leur à ses compagnons.',
      zh: '人们便是这样不知不觉地获得了关于相互承诺以及履行承诺之益处的某种粗浅观念，但这也仅仅以眼前切身利益所要求的限度为转移；因为远见对他们而言毫无意义，不要说筹划遥远的未来，他们甚至连明天都不曾想过。倘若事情关乎[围捕一头鹿]{#g-di-p2a-06}，每个人都很清楚自己为此应当忠实地守住岗位；然而只要有一只野兔恰巧从其中某个人触手可及的地方跑过，毫无疑问，他必定会毫无顾忌地追捕野兔而去，一旦抓获自己的猎物，便绝不会在意自己是否害得同伴们错失了他们的猎物。',
      glosses: [
        {
          id: 'g-di-p2a-06',
          anchor: '围捕一头鹿',
          content:
            '欧洲近代狩猎传统与北美民族志（如拉菲托《美洲野蛮人风俗与上古风俗比较》记印第安群落围猎鹿群）中，猎捕大型牡鹿须由众人分守林道要冲（法文 **garder son poste**）合围截击，猎取野兔则单人即可追获。此处借围鹿与逐兔的即时利害取舍，反驳格劳秀斯《战争与和平法》第二卷第十一章与普芬道夫《自然法与万民法》第三卷第四至五章将「信守相互承诺」（**engagements mutuels**，即自然法公理 **pacta sunt servanda**）视为自然状态中先验普遍道德义务的学说。',
        },
      ],
    },
    {
      id: 'di-p2a-p10',
      type: 'paragraph',
      num: '§ 10',
      fr: 'Il est aisé de comprendre qu’un pareil commerce n’exigeait pas un langage beaucoup plus raffiné que celui des corneilles ou des singes, qui s’attroupent à peu près de même. Des cris inarticulés, beaucoup de gestes et quelques bruits imitatifs durent composer pendant longtemps la langue universelle, à quoi joignant dans chaque contrée quelques sons articulés et conventionnels dont, comme je l’ai déjà dit, il n’est pas trop facile d’expliquer l’institution, on eut des langues particulières, mais grossières, imparfaites, et telles à peu près qu’en ont encore aujourd’hui diverses nations sauvages. Je parcours comme un trait des multitudes de siècles, forcé par le temps qui s’écoule, par l’abondance des choses que j’ai à dire, et par le progrès presque insensible des commencements ; car plus les événements étaient lents à se succéder, plus ils sont prompts à décrire.',
      zh: '不难理解，这样的交往并不需要一种比乌鸦或猿猴精细多少的语言，因为乌鸦和猿猴也是大致如此聚群而居的。在很长一段时期里，不分音节的呼喊、大量的手势以及若干摹声的响动必定构成了普遍语言；各个地区在此基础上又添入若干分音节的约定俗成的语音——正如我前文所言，这类语音的确立过程并不太容易解释——于是便有了各自特殊的语言，只是依旧粗陋、残缺，大致就像今天若干野蛮民族所拥有的语言那样。我如飞矢般掠过千百个世纪，这既是迫于流逝的时间，迫于有待陈述的繁多事项，也是由于起步阶段的进步几乎微不可察；因为事件相继发生得越是缓慢，叙述起来反而越是迅疾。',
    },
    {
      id: 'di-p2a-p11',
      type: 'paragraph',
      num: '§ 11',
      fr: 'Ces premiers progrès mirent enfin l’homme à portée d’en faire de plus rapides. Plus l’esprit s’éclairait, et plus l’industrie se perfectionna. Bientôt cessant de s’endormir sous le premier arbre, ou de se retirer dans des cavernes, on trouva quelques sortes de haches de pierres dures et tranchantes, qui servirent à couper du bois, creuser la terre et faire des huttes de branchages, qu’on s’avisa ensuite d’enduire d’argile et de boue. Ce fut là l’époque d’une première révolution qui forma l’établissement et la distinction des familles, et qui introduisit une sorte de propriété ; d’où peut-être naquirent déjà bien des querelles et des combats. Cependant comme les plus forts furent vraisemblablement les premiers à se faire des logements qu’ils se sentaient capables de défendre, il est à croire que les faibles trouvèrent plus court et plus sûr de les imiter que de tenter de les déloger ; et quant à ceux qui avaient déjà des cabanes, chacun dut peu chercher à s’approprier celle de son voisin, moins parce qu’elle ne lui appartenait pas que parce qu’elle lui était inutile et qu’il ne pouvait s’en emparer, sans s’exposer à un combat très vif avec la famille qui l’occupait.',
      zh: '这些初步进展终于使人有能力取得更迅速的进步。心灵越是开明，技艺也就越臻完善。不久，人们不再随便倒在遇到的第一棵树下酣睡，也不再退隐于山洞之中；人们找到了某种坚硬锋利的石斧，用来砍伐木材、掘松泥土，搭起树枝棚屋，随后又想到在棚屋上涂抹黏土与泥浆。这便是[第一次革命]{#g-di-p2a-07}的时代：它促成了家庭的建立与区分，并引入了某种形态的财产；由此或许已经滋生出不少争执与搏斗。不过，由于强者想必最先为自己建造了自忖有能力保卫的居所，可以想见，弱者会觉得效仿强者比试图将他们赶出居所更加省事，也更加稳妥；至于那些已经拥有茅屋的人，谁都犯不着非去侵占邻居的茅屋不可——这与其说是因为那间茅屋不属于他，不如说是因为它对他毫无用处，而且若不同住在里面的那户人家经历一场恶战，他也休想将其夺到手。',
      glosses: [
        {
          id: 'g-di-p2a-07',
          anchor: '第一次革命',
          content:
            '关于树枝编墙、外敷泥浆的初民棚屋形制，古典渊源见维特鲁威《建筑十书》第二卷第一章第 2—3 节对原始营造术的考述（**furcis erectis et virgulis interpositis luto parietes texerunt**，「立木杈、编枝条、涂泥成壁」）；而将磨制石斧确立为先于金属冶炼的普遍人类技术阶段，则吸收了十八世纪初比较民族志与古物学的新发现——法国植物学家安托万·德·朱西厄 1723 年向巴黎皇家科学院提交《论雷石的起源与用途》，通过比对加勒比与加拿大土著石斧，首次证实欧洲出土的所谓「雷石」（**pierres de foudre**）实为史前初民砍木掘土的石质工具。',
        },
      ],
    },
    {
      id: 'di-p2a-p12',
      type: 'paragraph',
      num: '§ 12',
      fr: 'Les premiers développements du cœur furent l’effet d’une situation nouvelle qui réunissait dans une habitation commune les maris et les femmes, les pères et les enfants ; l’habitude de vivre ensemble fit naître les plus doux sentiments qui soient connus des hommes, l’amour conjugal, et l’amour paternel. Chaque famille devint une petite société d’autant mieux unie que l’attachement réciproque et la liberté en étaient les seuls liens ; et ce fut alors que s’établit la première différence dans la manière de vivre des deux sexes, qui jusqu’ici n’en avaient eu qu’une. Les femmes devinrent plus sédentaires et s’accoutumèrent à garder la cabane et les enfants, tandis que l’homme allait chercher la subsistance commune. Les deux sexes commencèrent aussi par une vie un peu plus molle à perdre quelque chose de leur férocité et de leur vigueur : mais si chacun séparément devint moins propre à combattre les bêtes sauvages, en revanche il fut plus aisé de s’assembler pour leur résister en commun.',
      zh: '心灵情感的最初发育，源自一种把丈夫与妻子、父亲与子女聚拢在同一居所之中的新处境；共同生活的习惯孕育出人间已知最温存的情感，即夫妻之爱与父子之爱。每个家庭都成了一个小社会，而且正因为相互依恋与自由是维系它的唯一纽带，它反而结合得愈发紧密；也正是在此时，迄今一直过着同一种生活的男女两性，在生活方式上首次确立了差异。妇女变得更趋定居，习惯于看守茅屋与照料孩子，男子则外出觅取共同的口粮。[两性也由于生活变得稍趋温软，开始失去一部分原有的凶悍与强健]{#g-di-p2a-08}；但倘若每个人单打独斗时不如以往那样善于搏击猛兽，反过来大家却更容易聚集起来共同抵御它们了。',
      glosses: [
        {
          id: 'g-di-p2a-08',
          anchor: '两性也由于生活变得稍趋温软，开始失去一部分原有的凶悍与强健',
          content:
            '直接化用卢克莱修《物性论》第五卷第 1011—1018 行：初民在置备棚屋（**casas**）、兽皮与火种之后，男女始定居同栖并养育亲生子女，夫妻与亲子温情由此萌发，「人类自此初次变得温软」（**tunc genus humanum primum mollescere coepit**）。这一历史发生学解释同时背离了亚里士多德《政治学》第一卷第二章将家户（**oikos**）及男女分工视为自始天然存在的政治哲学传统，将核心家庭与性别分工界定为定居技术出现后的历史产物。',
        },
      ],
    },
    {
      id: 'di-p2a-p13',
      type: 'paragraph',
      num: '§ 13',
      fr: 'Dans ce nouvel état, avec une vie simple et solitaire, des besoins très bornés, et les instruments qu’ils avaient inventés pour y pourvoir, les hommes jouissant d’un fort grand loisir l’employèrent à se procurer plusieurs sortes de commodités inconnues à leurs pères ; et ce fut là le premier joug qu’ils s’imposèrent sans y songer, et la première source de maux qu’ils préparèrent à leurs descendants ; car outre qu’ils continuèrent ainsi à s’amollir le corps et l’esprit, ces commodités ayant par l’habitude perdu presque tout leur agrément, et étant en même temps dégénérées en de vrais besoins, la privation en devint beaucoup plus cruelle que la possession n’en était douce, et l’on était malheureux de les perdre, sans être heureux de les posséder.',
      zh: '在这种新状态中，人们过着简朴而孤寂的生活，需求极为有限，手中又握有自己为满足需求而发明的工具，因而享有极为充裕的闲暇；他们便利用这些闲暇去置办种种父辈未曾知晓的便利之物。这便是他们不知不觉加在自己身上的第一副枷锁，也是他们为子孙后代埋下的第一道祸根；因为这样一来，他们不仅身体与精神继续趋于柔弱，而且那些便利之物一旦因习以为常而几乎丧失全部快意，同时又退化为真正的需求，失去它们所带来的痛苦便远比拥有它们所带来的甘甜更为深重：人们拥有它们并不觉得幸福，失去它们却备感不幸。',
    },
    {
      id: 'di-p2a-p14',
      type: 'paragraph',
      num: '§ 14',
      fr: 'On entrevoit un peu mieux ici comment l’usage de la parole s’établit ou se perfectionne insensiblement dans le sein de chaque famille, et l’on peut conjecturer encore comment diverses causes particulières purent étendre le langage, et en accélérer le progrès en le rendant plus nécessaire. De grandes inondations ou des tremblements de terre environnèrent d’eaux ou de précipices des cantons habités ; des révolutions du globe détachèrent et coupèrent en îles des portions du continent. On conçoit qu’entre des hommes ainsi rapprochés et forcés de vivre ensemble, il dut se former un idiome commun plutôt qu’entre ceux qui erraient librement dans les forêts de la terre ferme. Ainsi il est très possible qu’après leurs premiers essais de navigation, des insulaires aient porté parmi nous l’usage de la parole ; et il est au moins très vraisemblable que la société et les langues ont pris naissance dans les îles et s’y sont perfectionnées avant que d’être connues dans le continent.',
      zh: '行文至此，我们便能稍许看清言语的使用是如何在每个家庭内部不知不觉地确立或完善的；而且我们还可以进一步推想，种种特殊原因为何能够使语言变得更加不可或缺，从而扩大语言的范围并加速其进步。巨大的洪灾或地震使有人栖居的地域四面环水或深渊阻隔；[地球的剧变]{#g-di-p2a-09}把大陆的若干部分撕裂并切割为岛屿。不难想见，在这样被迫聚拢、不得不共同生活的人们中间，要比在大陆森林里自由游荡的人们中间更容易形成一种共同的方言。因此，岛民在初次尝试航海之后把言语的使用带到我们中间，这是完全可能的；至少极为可信的是，社会与语言在为大陆所知晓之前，最初是在岛屿上诞生并趋于完善的。',
      glosses: [
        {
          id: 'g-di-p2a-09',
          anchor: '地球的剧变',
          content:
            '法文作 **révolutions du globe**，系十八世纪自然史与地球灾变论的核心术语。布封 1749 年《自然史》第一卷《地球理论》专门考证了海水漫溢、火山喷发与大地震如何将西西里、不列颠、锡兰及东印度群岛从相邻大陆割裂成岛；同期与百科全书派交往密切的尼古拉-安托万·布朗热亦将上古洪灾等地质剧变视为迫使幸存人类密集聚居的外在动力。卢梭借海岛的地理封闭性破解了本书第一部分提出的语言起源难题（即广袤森林中散居无求的初民何以产生约定语音的交往需要），并在其身后出版的《论语言的起源》第九章中再次沿用了这一自然灾变促成人类群居与言语的假说。',
        },
      ],
    },
    {
      id: 'di-p2a-p15',
      type: 'paragraph',
      num: '§ 15',
      fr: 'Tout commence à changer de face. Les hommes errant jusqu’ici dans les bois, ayant pris une assiette plus fixe, se rapprochent lentement, se réunissent en diverses troupes, et forment enfin dans chaque contrée une nation particulière, unie de mœurs et de caractères, non par des règlements et des lois, mais par le même genre de vie et d’aliments, et par l’influence commune du climat. Un voisinage permanent ne peut manquer d’engendrer enfin quelque liaison entre diverses familles. De jeunes gens de différents sexes habitent des cabanes voisines, le commerce passager que demande la nature en amène bientôt un autre non moins doux et plus permanent par la fréquentation mutuelle. On s’accoutume à considérer différents objets et à faire des comparaisons ; on acquiert insensiblement des idées de mérite et de beauté qui produisent des sentiments de préférence. À force de se voir, on ne peut plus se passer de se voir encore. Un sentiment tendre et doux s’insinue dans l’âme, et par la moindre opposition devient une fureur impétueuse : la jalousie s’éveille avec l’amour ; la discorde triomphe et la plus douce des passions reçoit des sacrifices de sang humain.',
      zh: '一切都开始改观了。迄今一直在树林里游荡的人们有了较为固定的落脚点之后，便慢慢彼此靠拢，聚合成一个个群落，最终在各个地区形成一个[特定的民族]{#g-di-p2a-10}——他们并非依靠规章与法律，而是凭借同样的生活方式与饮食，以及气候的共同影响，在风俗与性格上融为一体。长久的比邻而居终归免不了在不同家庭之间催生出某种联系。不同性别的青年男女住在相邻的茅屋里，自然所要求的那种露水相逢，不久便因彼此的频繁往来而引出另一种同样甘美却更为持久的交往。人们习惯于打量不同的对象并加以比较，不知不觉间获得了才德与美貌的观念，由此产生出偏爱之情。由于常常相见，人们便再也离不开彼此相见了。一种温柔甜美的情感潜入灵魂，可稍遇阻挠便化作狂暴的怒火：嫉妒随着爱情一同苏醒，纷争占了上风，最温柔的激情竟享有了人血的祭献。',
      glosses: [
        {
          id: 'g-di-p2a-10',
          anchor: '特定的民族',
          content:
            '法文 **nation** 此处取其拉丁语词源 **natio**（同源出生、共居一地的族类）的前政治人类学含义，指先于主权国家与成文法、仅由水土气候、饮食生计与习俗（**mœurs**）自然塑成的人类共同体，与孟德斯鸠 1748 年《论法的精神》第十四至十九卷关于气候、水土与风俗塑造各民族「普遍精神」的论述相呼应。',
        },
      ],
    },
    {
      id: 'di-p2a-p16',
      type: 'paragraph',
      num: '§ 16',
      fr: 'À mesure que les idées et les sentiments se succèdent, que l’esprit et le cœur s’exercent, le genre humain continue à s’apprivoiser, les liaisons s’étendent et les liens se resserrent. On s’accoutuma à s’assembler devant les cabanes ou autour d’un grand arbre : le chant et la danse, vrais enfants de l’amour et du loisir, devinrent l’amusement ou plutôt l’occupation des hommes et des femmes oisifs et attroupés. Chacun commença à regarder les autres et à vouloir être regardé soi-même, et l’estime publique eut un prix. Celui qui chantait ou dansait le mieux ; le plus beau, le plus fort, le plus adroit ou le plus éloquent devint le plus considéré, et ce fut là le premier pas vers l’inégalité, et vers le vice en même temps : de ces premières préférences naquirent d’un côté la vanité et le mépris, de l’autre la honte et l’envie ; et la fermentation causée par ces nouveaux levains produisit enfin des composés funestes au bonheur et à l’innocence.',
      zh: '随着观念与情感相继涌现，头脑与心灵不断历练，人类继续变得驯顺，往来愈发宽广，纽带也愈发紧密。人们习惯于[聚集在茅屋门前或一棵大树周围]{#g-di-p2a-11}：歌唱与舞蹈——这对爱情与闲暇的真正儿女——成了无所事事而又聚拢成群的男女们的消遣，或者不如说是他们的正经营生。每个人开始注视别人，也渴望被别人注视，于是公众的推崇有了价值。谁唱得最好或跳得最好，谁最俊美、最强壮、最灵巧或最善言辞，谁就最受敬重；这便是迈向不平等的第一步，同时也是迈向恶习的第一步：从这些最初的偏爱之中，一方面滋生出虚荣与轻蔑，另一方面滋生出羞惭与嫉妒；而[这些新酵头所引发的发酵，最终酿成了危害幸福与纯真的化合物]{#g-di-p2a-12}。',
      glosses: [
        {
          id: 'g-di-p2a-11',
          anchor: '聚集在茅屋门前或一棵大树周围',
          content:
            '这一初民歌舞图景兼具古典诗学与美洲民族志双重来源：卢克莱修《物性论》第五卷第 1392—1404 行描绘早期乡民饱食之后在溪畔高大树荫下（**sub ramis arboris altae**）闲聚欢歌、踏拍起舞；杜特尔特神父《安的列斯群岛通史》与约瑟夫-弗朗索瓦·拉菲托 1724 年《美洲野蛮人风俗与上古风俗比较》亦详载加勒比与北美土著在村落棚屋空地或大树下通宵歌舞的习俗。正是在这一非功利的节庆公共视线中，「公众推崇」（**estime publique**）与「敬重」（**considération**）首次使自然禀赋的差异转化为社会等级评价。',
        },
        {
          id: 'g-di-p2a-12',
          anchor: '这些新酵头所引发的发酵，最终酿成了危害幸福与纯真的化合物',
          content:
            '原文连用 **fermentation**（发酵）、**levains**（酵头、酵母）与 **composés**（化合物）三个十八世纪化学专门术语。卢梭于 1747 年随法兰西科学院化学家纪尧姆-弗朗索瓦·鲁埃尔研习实验化学，并亲笔撰有逾千页的《化学原理》（**Institutions chimiques**）手稿，书中专章论述外加「酵头」如何打破原有物质的静态平衡并不可逆地化合出性质迥异的新「化合物」。',
        },
      ],
    },
    {
      id: 'di-p2a-p17',
      type: 'paragraph',
      num: '§ 17',
      fr: 'Sitôt que les hommes eurent commencé à s’apprécier mutuellement et que l’idée de la considération fut formée dans leur esprit, chacun prétendit y avoir droit, et il ne fut plus possible d’en manquer impunément pour personne. De là sortirent les premiers devoirs de la civilité, même parmi les sauvages, et de là tout tort volontaire devint un outrage, parce qu’avec le mal qui résultait de l’injure, l’offensé y voyait le mépris de sa personne souvent plus insupportable que le mal même. C’est ainsi que chacun punissant le mépris qu’on lui avait témoigné d’une manière proportionnée au cas qu’il faisait de lui-même, les vengeances devinrent terribles, et les hommes sanguinaires et cruels. Voilà précisément le degré où étaient parvenus la plupart des peuples sauvages qui nous sont connus ; et c’est faute d’avoir suffisamment distingué les idées, et remarqué combien ces peuples étaient déjà loin du premier état de nature, que plusieurs se sont hâtés de conclure que l’homme est naturellement cruel et qu’il a besoin de police pour l’adoucir, tandis que rien n’est si doux que lui dans son état primitif, lorsque placé par la nature à des distances égales de la stupidité des brutes et des lumières funestes de l’homme civil, et borné également par l’instinct et par la raison à se garantir du mal qui le menace, il est retenu par la pitié naturelle de faire lui-même du mal à personne, sans y être porté par rien, même après en avoir reçu. Car, selon l’axiome du sage Locke, il ne saurait y avoir d’injure, où il n’y a point de propriété.',
      zh: '人们一旦开始彼此品评，心中一旦形成了敬重的观念，每个人便都自认有权享受到这种敬重，谁也不可能再对他人失敬而不受惩罚。即便在野蛮人中间，最初的礼仪义务也由此产生；任何蓄意的侵害也由此都变成了一种侮辱，因为在损害所造成的祸患之外，受害者更从中看到了对自己人格的轻蔑，而这种轻蔑往往比祸患本身更令人难以忍受。就这样，每个人都按照自己看重自身的程度去惩罚别人对他流露的轻蔑，复仇变得骇人听闻，人们也变得嗜血而残忍。这正是[绝大多数为我们所熟知的野蛮民族所抵达的阶段]{#g-di-p2a-13}；许多人正是由于未能充分辨析观念，未能察觉这些民族距离最初的自然状态已经有多么遥远，才急于断定人生来残忍、需要政制管束才能使其驯良；殊不知人在原始状态中再温和不过了——那时大自然将他安置在愚蠢的畜类与文明人致命的智识二者等距的位置上，他受本能与理性的同等限制，只求防范威胁自身的祸患，又受自然怜悯的约束而不去主动加害任何人，哪怕在自身遭受伤害之后，也毫无报复害人的冲动。因为按照哲人洛克的格言，「[哪里没有财产权，哪里就没有不义]{#g-di-p2a-14}。」',
      glosses: [
        {
          id: 'g-di-p2a-13',
          anchor: '绝大多数为我们所熟知的野蛮民族所抵达的阶段',
          content:
            '十七至十八世纪耶稣会北美传教士关系录与拉菲托《美洲野蛮人风俗与上古风俗比较》均记载，休伦人、易洛魁人与加勒比人在部族议事和日常往来中极重礼数（**civilité**），但一旦自认名誉受辱便会展开惨烈的血亲复仇。霍布斯《利维坦》第十三章曾援引「美洲许多地方的野蛮人」残酷嗜战的游记材料，作为原初自然状态即战争状态的经验明证，此处所批评的「许多人」即指霍布斯派自然法学家将业已进入部落荣誉社会的现存土著误认作原始自然人。',
        },
        {
          id: 'g-di-p2a-14',
          anchor: '哪里没有财产权，哪里就没有不义',
          content:
            '此处引述的法文格言 **Il ne saurait y avoir d’injure, où il n’y a point de propriété** 并非出自《政府论》，而是出自洛克《人类理解论》（1689/1690）第四卷第三章第 18 节（英文原句作 **Where there is no property, there is no injustice**），系洛克论证道德命题亦可如欧几里得几何学般加以演绎证明时所举的示范公理，由法国胡格诺派流亡学者皮埃尔·科斯特于 1700 年阿姆斯特丹法译本中译入法语世界。洛克原段紧接着将「财产权」（**property**）广义界定为「对任何事物的权利」，而法语 **injure**（源出拉丁语 **iniuria**）同时兼有法学上的「不义、侵权」与日常语境中的「侮辱、冒犯」二义。',
        },
      ],
    },
    {
      id: 'di-p2a-p18',
      type: 'paragraph',
      num: '§ 18',
      fr: 'Mais il faut remarquer que la société commencée et les relations déjà établies entre les hommes exigeaient en eux des qualités différentes de celles qu’ils tenaient de leur constitution primitive ; que la moralité commençant à s’introduire dans les actions humaines, et chacun avant les lois étant seul juge et vengeur des offenses qu’il avait reçues, la bonté convenable au pur état de nature n’était plus celle qui convenait à la société naissante ; qu’il fallait que les punitions devinssent plus sévères à mesure que les occasions d’offenser devenaient plus fréquentes, et que c’était à la terreur des vengeances de tenir lieu du frein des lois. Ainsi quoique les hommes fussent devenus moins endurants, et que la pitié naturelle eût déjà souffert quelque altération, cette période du développement des facultés humaines, tenant un juste milieu entre l’indolence de l’état primitif et la pétulante activité de notre amour-propre, dut être l’époque la plus heureuse et la plus durable. Plus on y réfléchit, plus on trouve que cet état était le moins sujet aux révolutions, le meilleur à l’homme (Note 16), et qu’il n’en a dû sortir que par quelque funeste hasard qui pour l’utilité commune eût dû ne jamais arriver. L’exemple des sauvages qu’on a presque tous trouvés à ce point semble confirmer que le genre humain était fait pour y rester toujours, que cet état est la véritable jeunesse du monde, et que tous les progrès ultérieurs ont été en apparence autant de pas vers la perfection de l’individu, et en effet vers la décrépitude de l’espèce.',
      zh: '但必须注意到，已经发端的社会以及人与人之间业已确立的关系，要求人们具备不同于其原始禀赋的品质；随着道德性开始进入人类的行为，而在法律出现之前每个人又是自己所受冒犯的唯一裁判者与复仇者，适合于纯粹自然状态的那种良善便不再适合于初生的社会了；冒犯他人的机会越是频繁，惩罚就越是必须严厉，唯有靠复仇的威慑来充当法律的缰绳。因此，尽管人们变得不如从前能容忍，自然怜悯也已经受到某种折损，但人类能力发展的这一时期，恰恰在原始状态的慵懒与我们自尊的浮躁好动之间守持着恰当的中道，必定曾是最幸福、也最持久的时代。我们越是深思，便越会发现这一状态最不易发生剧变，对人而言最为适宜，而且人必定只是由于某种为了公共利益本不该发生的致命偶然事件，才脱离了这一状态。人们所发现的野蛮人几乎全都处在这一阶段，这一实例似乎也证实人类生来本是为了永远停留在这一阶段，证实这一状态乃是[世界真正的青春期]{#g-di-p2a-15}，而此后的一切进步，表面上看来都是迈向个人完善的步履，实际上却是走向物种衰老的历程。',
      glosses: [
        {
          id: 'g-di-p2a-15',
          anchor: '世界真正的青春期',
          content:
            '法文作 **la véritable jeunesse du monde**。古典文献中「世界的青春期」源出卢克莱修《物性论》第五卷（第 780、818、943 行：**novitas mundi** / **novitas florida mundi**），原指大地初辟、人类如孤兽般在林间散居觅食的洪荒太古；弗朗西斯·培根《新工具》第一卷第 84 条则反其意提出「远古实乃世界之幼稚期，今世方为世界之成熟期」（**Antiquitas saeculi juventus mundi**），以此论证近代经验科学较古人更为老成。',
        },
      ],
    },
    {
      id: 'di-p2a-p19',
      type: 'paragraph',
      num: '§ 19',
      fr: 'Tant que les hommes se contentèrent de leurs cabanes rustiques, tant qu’ils se bornèrent à coudre leurs habits de peaux avec des épines ou des arêtes, à se parer de plumes et de coquillages, à se peindre le corps de diverses couleurs, à perfectionner ou à embellir leurs arcs et leurs flèches, à tailler avec des pierres tranchantes quelques canots de pêcheurs ou quelques grossiers instruments de musique, en un mot tant qu’ils ne s’appliquèrent qu’à des ouvrages qu’un seul pouvait faire, et qu’à des arts qui n’avaient pas besoin du concours de plusieurs mains, ils vécurent libres, sains, bons et heureux autant qu’ils pouvaient l’être par leur nature, et continuèrent à jouir entre eux des douceurs d’un commerce indépendant : mais dès l’instant qu’un homme eut besoin du secours d’un autre ; dès qu’on s’aperçut qu’il était utile à un seul d’avoir des provisions pour deux, l’égalité disparut, la propriété s’introduisit, le travail devint nécessaire et les vastes forêts se changèrent en des campagnes riantes qu’il fallut arroser de la sueur des hommes, et dans lesquelles on vit bientôt l’esclavage et la misère germer et croître avec les moissons.',
      zh: '只要人们还满足于自己质朴的茅屋，只要他们还只限于用荆棘或鱼刺缝制兽皮衣裳，用羽毛和贝壳妆点自己，用各种颜料涂绘身体，改良或装饰自己的弓箭，用锋利的石器雕凿几只渔舟或几件粗陋的乐器——总而言之，只要他们还只从事单凭一人之力便能完成的活计，只钻研无需众人合力协作的技艺，他们便能照其本性所能企及的限度活得自由、健康、善良而幸福，并继续在彼此之间享受独立交往的甘美。然而，从一个人需要另一个人援助的那一刻起，从人们察觉到由一个人占有两个人的口粮大有利可图的那一刻起，平等便消失了，所有权便随之引入，劳动成了必不得已的事务，广袤的森林化作了明媚的田畴，却必须用人的汗水去浇灌；而在这些田畴之中，人们不久便看到奴役与贫困随着庄稼一同萌芽、一同生长。',
    },
    {
      id: 'di-p2a-p20',
      type: 'paragraph',
      num: '§ 20',
      fr: 'La métallurgie et l’agriculture furent les deux arts dont l’invention produisit cette grande révolution. Pour le poète, c’est l’or et l’argent, mais pour le philosophe ce sont le fer et le blé qui ont civilisé les hommes et perdu le genre humain ; aussi l’un et l’autre étaient-ils inconnus aux sauvages de l’Amérique qui pour cela sont toujours demeurés tels ; les autres peuples semblent même être restés barbares tant qu’ils ont pratiqué l’un de ces arts sans l’autre ; et l’une des meilleures raisons peut-être pourquoi l’Europe a été, sinon plus tôt, du moins plus constamment et mieux policée que les autres parties du monde, c’est qu’elle est à la fois la plus abondante en fer et la plus fertile en blé.',
      zh: '冶金术与农业这两门技艺的发明，促成了这场大革命。[在诗人眼中是金与银，在哲学家眼中却是铁与麦]{#g-di-p2a-16}使人类走向文明，同时也葬送了人类；正因如此，[美洲的野蛮人对这两者都一无所知]{#g-di-p2a-17}，也便始终停留在野蛮状态；甚至其他民族只要只掌握其中一门技艺而未兼通另一门，似乎也一直停留在蛮族状态；而欧洲之所以即便不是更早开化，至少也比世界其他地区开化得更为持久、更为完备，或许最有力的原因之一，就在于它既最富于铁矿，又最宜于产麦。',
      glosses: [
        {
          id: 'g-di-p2a-16',
          anchor: '在诗人眼中是金与银，在哲学家眼中却是铁与麦',
          content:
            '古希腊诗人赫西俄德《工作与时日》第 109—201 行与古罗马诗人奥维德《变形记》第一卷第 89—150 行确立了西方古典诗歌的金属时代退化谱系（黄金、白银、青铜、黑铁四时代），拉丁道德诗传统亦惯常将开采金银贵金属指为诱发人类贪欲与堕落的罪魁（如奥维德《变形记》第一卷第 140 行称掘地采金银为「诸恶的诱饵」**irritamenta malorum**，维吉尔《埃涅阿斯纪》第三卷第 57 行斥「对黄金的该诅咒的饥渴」**auri sacra fames**）。与之相对，此处以铁器冶炼（**le fer**）与旧大陆小麦犁耕（**le blé**）取代金银，从生产工具与粮食剩余的社会分工基础界定文明起源。',
        },
        {
          id: 'g-di-p2a-17',
          anchor: '美洲的野蛮人对这两者都一无所知',
          content:
            '十八世纪比较史学与博物学著作（如普雷沃神父主编《游记总汇》与孟德斯鸠《论法的精神》第十八卷）普遍指出，哥伦布航行以前的美洲原住民虽在墨西哥与秘鲁等地精湛掌握金、银、铜饰冶锻并栽培玉米与木薯，却从未冶炼铁矿，亦无旧大陆的小麦与铁铧畜力犁耕。紧随其后将「野蛮人」（**sauvages**，无铁亦无麦的渔猎群落）、「蛮族」（**barbares**，如知锻铁兵器而不事定居麦作的欧亚草原游牧民，或有农耕而无铁器者）与「开化民族」（**policés**，铁冶与麦作兼备的定居政体）作三分界定，亦与孟德斯鸠《论法的精神》第十八卷第十一章《论野蛮民族与蛮族的区别》的分析框架直接对话。',
        },
      ],
    },
    {
      id: 'di-p2a-p21',
      type: 'paragraph',
      num: '§ 21',
      fr: 'Il est très difficile de conjecturer comment les hommes sont parvenus à connaître et employer le fer : car il n’est pas croyable qu’ils aient imaginé d’eux-mêmes de tirer la matière de la mine et de lui donner les préparations nécessaires pour la mettre en fusion avant que de savoir ce qui en résulterait. D’un autre côté on peut d’autant moins attribuer cette découverte à quelque incendie accidentel que les mines ne se forment que dans des lieux arides et dénués d’arbres et de plantes, de sorte qu’on dirait que la nature avait pris des précautions pour nous dérober ce fatal secret. Il ne reste donc que la circonstance extraordinaire de quelque volcan qui, vomissant des matières métalliques en fusion, aura donné aux observateurs l’idée d’imiter cette opération de la nature ; encore faut-il leur supposer bien du courage et de la prévoyance pour entreprendre un travail aussi pénible et envisager d’aussi loin les avantages qu’ils en pouvaient retirer ; ce qui ne convient guère à des esprits déjà plus exercés que ceux-ci ne le devaient être.',
      zh: '我们很难推想人类究竟是如何认识并学会使用铁的：因为在预知结果之前，很难相信他们会凭空想到从矿脉中开采矿石，并对它进行熔炼所必需的种种预处理。另一方面，我们更不能把这一发现归因于[某场偶然的火灾]{#g-di-p2a-18}，因为矿藏只形成于寸草不生的荒瘠之地，简直让人觉得大自然早已采取了防范措施，存心要向我们隐瞒这一致命的秘密。因此，唯一剩下的可能便是某座火山喷发的非常境况：火山喷吐出熔融状态的金属物质，从而启发观察者萌生了模仿大自然这一运作过程的念头；即便如此，仍须假定他们具备莫大的勇气与远见，才肯去承担如此艰辛的劳作，并从那样遥远之处预见到自己能从中获取的益处——而即便对于已经比他们当时理应达到的水准更加老练的心智而言，这也殊难相称。',
      glosses: [
        {
          id: 'g-di-p2a-18',
          anchor: '某场偶然的火灾',
          content:
            '靶子直指卢克莱修《物性论》第五卷第 1241—1257 行著名的冶金起源假说（亦见西西里的狄奥多罗斯《历史丛书》第五卷第 35 章与斯特拉波《地理志》第三卷第二章第 9 节关于比利牛斯山森林大火熔化表层银矿的记载）：卢克莱修推测上古森林因雷击或部族交战燃起大火，烈焰炙烤富含矿脉的山林，使金属熔流成液并凝结于地面凹坑，初民遂由此识得冶金之术。卢梭依据近代矿物学与鲁埃尔化学讲义中「富铁矿脉多裸露于无林木覆盖的荒瘠岩层，且铁矿石还原熔点远非露天林火所能企及」的知识，否定了这一古典林火熔矿说。',
        },
      ],
    },
    {
      id: 'di-p2a-p22',
      type: 'paragraph',
      num: '§ 22',
      fr: 'Quant à l’agriculture, le principe en fut connu longtemps avant que la pratique en fût établie, et il n’est guère possible que les hommes sans cesse occupés à tirer leur subsistance des arbres et des plantes n’eussent assez promptement l’idée des voies que la nature emploie pour la génération des végétaux ; mais leur industrie ne se tourna probablement que fort tard de ce côté-là, soit parce que les arbres, qui avec la chasse et la pêche fournissaient à leur nourriture, n’avaient pas besoin de leurs soins, soit faute de connaître l’usage du blé, soit faute d’instruments pour le cultiver, soit faute de prévoyance pour le besoin à venir, soit enfin faute de moyens pour empêcher les autres de s’approprier le fruit de leur travail. Devenus plus industrieux, on peut croire qu’avec des pierres aiguës et des bâtons pointus ils commencèrent par cultiver quelques légumes ou racines autour de leurs cabanes, longtemps avant de savoir préparer le blé, et d’avoir les instruments nécessaires pour la culture en grand, sans compter que, pour se livrer à cette occupation et ensemencer des terres, il faut se résoudre à perdre d’abord quelque chose pour gagner beaucoup dans la suite ; précaution fort éloignée du tour d’esprit de l’homme sauvage qui, comme je l’ai dit, a bien de la peine à songer le matin à ses besoins du soir.',
      zh: '至于农业，它的原理早在其实践确立之前很久便为人所知了：终日忙于从树木与草本植物中获取口粮的人们，几乎不可能不很快就领悟大自然繁衍植物的途径；但他们的技艺想必直到很晚才转向这一方面——这或许是因为同渔猎一道提供食物的树木并不需要他们照料，或许是因为还不懂得麦子的用途，或许是因为缺乏耕种麦子的农具，或许是因为对未来的需求缺乏远见，最后也或许是因为缺乏手段来阻止他人侵占自己的劳动果实。等到他们变得更加心灵手巧之后，可以想见，在懂得加工麦子并拥有大规模耕作所需的农具之前很久，他们必定先是用尖石与削尖的木棒在茅屋四周栽种一些蔬菜或块根植物；更何况，要想投身于耕种事业并向土地播撒种子，就必须下定决心先损失一点眼前的东西，以便日后收获丰厚的回报——这种深谋远虑与野蛮人的思维习性相去甚远，正如我前文所说，野蛮人连在清晨预想自己傍晚的需求都极为困难。',
    },
    {
      id: 'di-p2a-p23',
      type: 'paragraph',
      num: '§ 23',
      fr: 'L’invention des autres arts fut donc nécessaire pour forcer le genre humain de s’appliquer à celui de l’agriculture. Dès qu’il fallut des hommes pour fondre et forger le fer, il fallut d’autres hommes pour nourrir ceux-là. Plus le nombre des ouvriers vint à se multiplier, moins il y eut de mains employées à fournir à la subsistance commune, sans qu’il y eût moins de bouches pour la consommer ; et comme il fallut aux uns des denrées en échange de leur fer, les autres trouvèrent enfin le secret d’employer le fer à la multiplication des denrées. De là naquirent d’un côté le labourage et l’agriculture, et de l’autre l’art de travailler les métaux et d’en multiplier les usages.',
      zh: '因此，必须先有其他技艺的发明，才能迫使人类致力于农业这门技艺。一旦需要有人去熔炼和锻造铁器，就必须有另一些人去养活他们。工匠的人数越是增多，用来供应共同口粮的人手就越是减少，而消耗口粮的嘴巴却并未减少；由于一部分人需要用粮食来交换他们的铁器，另一部分人终于发现了利用铁器来成倍增加粮食的奥秘。由此，一方面诞生了犁耕与农业，另一方面诞生了加工金属并扩充其用途的技艺。',
    },
    {
      id: 'di-p2a-p24',
      type: 'paragraph',
      num: '§ 24',
      fr: 'De la culture des terres s’ensuivit nécessairement leur partage, et de la propriété une fois reconnue les premières règles de justice : car pour rendre à chacun le sien, il faut que chacun puisse avoir quelque chose ; de plus les hommes commençant à porter leurs vues dans l’avenir, et se voyant tous quelques biens à perdre, il n’y en avait aucun qui n’eût à craindre pour soi la représaille des torts qu’il pouvait faire à autrui. Cette origine est d’autant plus naturelle, qu’il est impossible de concevoir l’idée de la propriété naissante d’ailleurs que de la main-d’œuvre ; car on ne voit pas ce que, pour s’approprier les choses qu’il n’a point faites, l’homme y peut mettre de plus que son travail. C’est le seul travail qui, donnant droit au cultivateur sur le produit de la terre qu’il a labourée, lui en donne par conséquent sur le fonds, au moins jusqu’à la récolte, et ainsi d’année en année, ce qui, faisant une possession continue, se transforme aisément en propriété. Lorsque les Anciens, dit Grotius, ont donné à Cérès l’épithète de législatrice, et à une fête célébrée en son honneur le nom de Thesmophories, ils ont fait entendre par là que le partage des terres a produit une nouvelle sorte de droit. C’est-à-dire le droit de propriété, différent de celui qui résulte de loi naturelle.',
      zh: '从土地的耕种必然引出土地的划分，而从一旦得到承认的所有权中，便产生了最初的正义准则：因为要想[把各人应得之物归于各人]{#g-di-p2a-19}，前提必须是每个人都能拥有某样东西；此外，人们开始把目光投向未来，看到自己人人都有若干可能失去的财产，于是谁都不得不担心自己加于他人的侵害会招致报复落到自己头上。这一起源之所以尤为自然，是因为除了手工劳作之外，我们根本无从设想初生的所有权观念还能从何而来；因为人们实在看不出，对于并非自己亲手造出的事物，人除了把自己的劳动投进去之外，还能往里面添入什么东西以将其据为己有。[唯有劳动赋予耕种者对自己所耕土地之出产的权利，因而也便赋予他对那块田地本身的权利——至少延续到收获时节为止；如此年复一年，构成一种连续占有，便轻而易举地转化为所有权]{#g-di-p2a-20}。格劳秀斯说道：「当古人把『立法女神』的称号赋予[谷神刻瑞斯，并把为尊崇她而举行的节日称作『立法节』]{#g-di-p2a-21}时，他们借此表明，土地的划分催生了一种新型的权利。」也就是说，催生了所有权，它不同于由自然法所产生的权利。',
      glosses: [
        {
          id: 'g-di-p2a-19',
          anchor: '把各人应得之物归于各人',
          content:
            '法文 **rendre à chacun le sien** 直译罗马法最经典的正义定义 **suum cuique tribuere**。查士丁尼《法学阶梯》第一卷第一题开篇与乌尔比安在《学说汇纂》第一卷第一章第 10 节中均界定：「正义乃是使各人得其应得之物的恒久不变的意志」（**Iustitia est constans et perpetua voluntas ius suum cuique tribuendi**）。',
        },
        {
          id: 'g-di-p2a-20',
          anchor:
            '唯有劳动赋予耕种者对自己所耕土地之出产的权利，因而也便赋予他对那块田地本身的权利——至少延续到收获时节为止；如此年复一年，构成一种连续占有，便轻而易举地转化为所有权',
          content:
            '此段吸收并改造了洛克《政府论（下篇）》第五章《论财产》（第 27—32 节）的劳动产权论。洛克主张人将自身身体的劳动（**travail** / **main-d’œuvre**）掺入自然物与所垦土地，即直接依自然法取得神圣不可侵犯的排他财产权；此处虽同样以耕作劳动解释土地产权的心理与历史生成机制——从对庄稼的权利推及至收获期为止的田地使用权，再借类似罗马法「时效取得」（**usucapio**）的年复一年「连续占有」（**possession continue**）滑向永久所有权——却在段末明确斩断了洛克的自然法结论，将土地所有权定性为背离自然法（**loi naturelle**）、随土地分割而新创的人为权利。',
        },
        {
          id: 'g-di-p2a-21',
          anchor: '谷神刻瑞斯，并把为尊崇她而举行的节日称作『立法节』',
          content:
            '引自格劳秀斯《战争与和平法》第二卷第二章第 2 节第 5 注，文字几乎逐字袭用让·巴贝拉克 1724 年阿姆斯特丹法译本。刻瑞斯（**Cérès**）系罗马农业与谷物女神，对应古希腊神话中的得墨忒耳（**Demeter**）。古希腊人尊称得墨忒耳为 **Thesmophoros**（「带来律法与规制者」，拉丁诗人维吉尔《埃涅阿斯纪》第四卷第 58 行及奥维德《变形记》第五卷第 341—343 行亦称谷神刻瑞斯「首创法律」**legifera Ceres** / **prima dedit leges**）；雅典及希腊诸邦每年秋季播种期由已婚公民妇女主持的祭典即称「立法节」（**Thesmophoria**，希腊语 **Θεσμοφόρια**）。古罗马注释家塞尔维乌斯在《埃涅阿斯纪注》中解释说，农耕发明前人类四处游食无定法，自谷物耕种确立后方才丈量划界、分割田亩并创制约束地产的成文法度。',
        },
      ],
    },
    {
      id: 'di-p2a-p25',
      type: 'paragraph',
      num: '§ 25',
      fr: 'Les choses en cet état eussent pu demeurer égales, si les talents eussent été égaux, et que, par exemple, l’emploi du fer et la consommation des denrées eussent toujours fait une balance exacte : mais la proportion que rien ne maintenait fut bientôt rompue ; le plus fort faisait plus d’ouvrage ; le plus adroit tirait meilleur parti du sien ; le plus ingénieux trouvait des moyens d’abréger le travail ; le laboureur avait plus besoin de fer, ou le forgeron plus besoin de blé, et en travaillant également, l’un gagnait beaucoup tandis que l’autre avait peine à vivre. C’est ainsi que l’inégalité naturelle se déploie insensiblement avec celle de combinaison et que les différences des hommes, développées par celles des circonstances, se rendent plus sensibles, plus permanentes dans leurs effets, et commencent à influer dans la même proportion sur le sort des particuliers.',
      zh: '倘若人们的才能本来相等，比方说铁器的使用与粮食的消耗也始终保持精确的平衡，那么处在这一状态下的事物原本可以维持平等；然而，这种毫无保障的比例不久便被打破了：最强壮的人干活更多，最灵巧的人更善于利用自己的成果，最聪慧的人找到了省工的办法；农夫更急需铁器，或者铁匠更急需麦子，于是同样辛勤劳作，一个人获利甚丰，另一个人却勉强糊口。自然的不平等便这样随着[组合而成的不平等]{#g-di-p2a-22}不知不觉地舒展开来；人与人之间的差异在境遇差异的催化下变得愈发显著，其后果也愈发持久，并开始按同样的比例左右着个人的命运。',
      glosses: [
        {
          id: 'g-di-p2a-22',
          anchor: '组合而成的不平等',
          content:
            '法文作 **inégalité de combinaison**。在十八世纪法语哲学术语中，**combinaison** 指多种外部要素、行业分工与交换关系的交织配搭：在纯粹自然状态中毫无社会后果的体力与心智差异（自然的不平等），一旦置入铁匠与农夫的供求弹性失衡及生产工具革新的复合网络之中，便首次被放大并固化为持久的贫富差距。',
        },
      ],
    },
    {
      id: 'di-p2a-p26',
      type: 'paragraph',
      num: '§ 26',
      fr: 'Les choses étant parvenues à ce point, il est facile d’imaginer le reste. Je ne m’arrêterai pas à décrire l’invention successive des autres arts, le progrès des langues, l’épreuve et l’emploi des talents, l’inégalité des fortunes, l’usage ou l’abus des richesses, ni tous les détails qui suivent ceux-ci, et que chacun peut aisément suppléer. Je me bornerai seulement à jeter un coup d’œil sur le genre humain placé dans ce nouvel ordre de choses.',
      zh: '事态既然发展到了这一步，其余的一切便不难想见了。我不再驻足描述其他技艺的相继发明、语言的进步、才能的检验与任用、财产的不均、财富的运用或滥用，以及紧随其后、人人都能轻易自行补足的一切细节。我只限于把目光投向置身于这一新秩序之中的人类。',
    },
    {
      id: 'di-p2a-p27',
      type: 'paragraph',
      num: '§ 27',
      fr: 'Voilà donc toutes nos facultés développées, la mémoire et l’imagination en jeu, l’amour-propre intéressé, la raison rendue active et l’esprit arrivé presque au terme de la perfection, dont il est susceptible. Voilà toutes les qualités naturelles mises en action, le rang et le sort de chaque homme établi, non seulement sur la quantité des biens et le pouvoir de servir ou de nuire, mais sur l’esprit, la beauté, la force ou l’adresse, sur le mérite ou les talents, et ces qualités étant les seules qui pouvaient attirer de la considération, il fallut bientôt les avoir ou les affecter, il fallut pour son avantage se montrer autre que ce qu’on était en effet. Être et paraître devinrent deux choses tout à fait différentes, et de cette distinction sortirent le faste imposant, la ruse trompeuse, et tous les vices qui en sont le cortège. D’un autre côté, de libre et indépendant qu’était auparavant l’homme, le voilà par une multitude de nouveaux besoins assujetti, pour ainsi dire, à toute la nature, et surtout à ses semblables dont il devient l’esclave en un sens, même en devenant leur maître ; riche, il a besoin de leurs services ; pauvre, il a besoin de leur secours, et la médiocrité ne le met point en état de se passer d’eux. Il faut donc qu’il cherche sans cesse à les intéresser à son sort, et à leur faire trouver en effet ou en apparence leur profit à travailler pour le sien : ce qui le rend fourbe et artificieux avec les uns, impérieux et dur avec les autres, et le met dans la nécessité d’abuser tous ceux dont il a besoin, quand il ne peut s’en faire craindre, et qu’il ne trouve pas son intérêt à les servir utilement. Enfin l’ambition dévorante, l’ardeur d’élever sa fortune relative, moins par un véritable besoin que pour se mettre au-dessus des autres, inspire à tous les hommes un noir penchant à se nuire mutuellement, une jalousie secrète d’autant plus dangereuse que, pour faire son coup plus en sûreté, elle prend souvent le masque de la bienveillance ; en un mot, concurrence et rivalité d’une part, de l’autre opposition d’intérêt, et toujours le désir caché de faire son profit aux dépens d’autrui, tous ces maux sont le premier effet de la propriété et le cortège inséparable de l’inégalité naissante.',
      zh: '至此，我们的一切能力都已充分展开，记忆与想象开始运转，自尊为利害所牵动，理性变得活跃，心智也几乎抵达了它所能企及的完善极限。至此，一切天赋品质都已付诸运用，每个人的地位与命运得以确立——这不仅取决于财产的多寡以及施惠或加害的能力，也取决于才智、容貌、气力或机巧，取决于功绩或才干；既然唯有这些品质才能博取敬重，人们不久便不得不或者真正拥有它们，或者假装拥有它们；为了自身的利益，人们不得不把自己装扮成与实际面目不同的样子。[存在与表象]{#g-di-p2a-23}变成了截然不同的两回事；从这一区分之中，涌现出炫人眼目的排场、欺世盗名的权诈，以及随之而来的种种恶习。另一方面，人从前本是自由而独立的，如今却因无数新生的需求，可以说受制于整个大自然，尤其受制于自己的同类——哪怕在成为同类的主人时，他在某种意义上也沦为了他们的奴隶：富人需要他们的效劳，穷人需要他们的周济，即便小康之家也无法离开他们而独活。因此，他必须无时无刻不设法让他们关心自己的命运，[设法让他们在实际上或表面上觉得，为他的利益效劳也就是在为他们自己谋利]{#g-di-p2a-24}：这使他对一部分人诡诈而工于心计，对另一部分人专横而冷酷无情，并迫使他在既无法令自己有求于人者畏惧、又觉得诚实服务于他们无利可图时，去欺哄一切他所仰赖的人。最后，吞噬一切的野心，以及那种并非出于真实需求、纯粹为了凌驾于他人之上而拼命抬高自身相对身家的狂热，在所有人心中激起一种相互倾轧的阴暗倾向，一种隐秘的嫉妒——这种嫉妒之所以愈发危险，是因为它为了更稳妥地得手，常常戴上仁慈的面具；总而言之，一方面是竞争与角逐，另一方面是利益的对立，人人心中始终怀着损人利己的隐秘欲望：这一切祸患，便是所有权的首要恶果，也是初生不平等形影不离的随从。',
      glosses: [
        {
          id: 'g-di-p2a-23',
          anchor: '存在与表象',
          content:
            '法文作 **Être et paraître**（亦译「实然与外貌」）。这一哲学对举远绍柏拉图《理想国》第二卷（361a—362a）关于「实际上正义还是仅仅显得正义」（希腊语 **εἶναι** 与 **δοκεῖν**）的辨析，以及古罗马史家萨卢斯特《喀提林阴谋》第 54 章称颂小加图「宁肯实为良善而不求显出良善」（**esse quam videri bonus malebat**）的格言，近承十七世纪法国道德家拉罗什富科《箴言集》对社交假面的剖析。卢梭早在 1750 年《论科学与艺术》中已将 **être** 与 **paraître** 的背离列为现代文明礼俗的核心病症。',
        },
        {
          id: 'g-di-p2a-24',
          anchor: '设法让他们在实际上或表面上觉得，为他的利益效劳也就是在为他们自己谋利',
          content:
            '1756 年 3 月，青年亚当·斯密在《致〈爱丁堡评论〉编者书》中向英语世界评介本篇论文，亲自将本段与第 19 段等三处核心段落译为英文，并将其与曼德维尔《蜜蜂的寓言》对读；斯密后来在 1776 年《国富论》第一卷第二章论市场交换并非诉诸他人仁慈、而是诉诸他人自利心（「向他们表明，替他效劳对他们自身有利」）的著名表述，在句式与题旨上均留有此段译文的直接印记。',
        },
      ],
    },
    {
      id: 'di-p2a-p28',
      type: 'paragraph',
      num: '§ 28',
      fr: 'Avant qu’on eût inventé les signes représentatifs des richesses, elles ne pouvaient guère consister qu’en terres et en bestiaux, les seuls biens réels que les hommes puissent posséder. Or quand les héritages se furent accrus en nombre et en étendue au point de couvrir le sol entier et de se toucher tous, les uns ne purent plus s’agrandir qu’aux dépens des autres, et les surnuméraires que la faiblesse ou l’indolence avaient empêchés d’en acquérir à leur tour, devenus pauvres sans avoir rien perdu, parce que, tout changeant autour d’eux, eux seuls n’avaient point changé, furent obligés de recevoir ou de ravir leur subsistance de la main des riches, et de là commencèrent à naître, selon les divers caractères des uns et des autres, la domination et la servitude, ou la violence et les rapines. Les riches de leur côté connurent à peine le plaisir de dominer, qu’ils dédaignèrent bientôt tous les autres, et se servant de leurs anciens esclaves pour en soumettre de nouveaux, ils ne songèrent qu’à subjuguer et asservir leurs voisins ; semblables à ces loups affamés qui ayant une fois goûté de la chair humaine rebutent toute autre nourriture et ne veulent plus que dévorer des hommes.',
      zh: '在人们发明[代表财富的符号]{#g-di-p2a-25}之前，财富几乎只能由土地与牲畜构成，因为这是人所能占有的唯一实在财产。然而，当一份份地产在数量与面积上不断扩张，终于铺满全部地面并彼此首尾相接时，一些人便唯有靠侵夺另一些人才能继续扩充家业；而那些因软弱或疏懒而未能及时置得一份产业的多余之人，尽管自己并未失去任何东西，却因为周遭一切都在改变、唯独他们自身毫无改变而沦为了穷人，不得不从富人手中乞取或抢夺口粮；于是，随着双方各自秉性的不同，支配与奴役、或者暴力与劫掠便由此开始滋生。至于富人那一边，他们才刚尝到支配他人的快感，不久便对其他一切乐趣都不屑一顾了；他们驱使原有的奴隶去征服新的奴隶，一心只想着制服并奴役自己的邻人，恰似[那些一旦尝过人肉便厌弃一切其他食物、一心只想吞噬活人的饿狼]{#g-di-p2a-26}。',
      glosses: [
        {
          id: 'g-di-p2a-25',
          anchor: '代表财富的符号',
          content:
            '法文作 **les signes représentatifs des richesses**，即货币（贵金属铸币与信用凭证），直接借用孟德斯鸠《论法的精神》第二十二卷第二章《论货币的性质》的定义（「货币是代表一切商品价值的符号」），同时回应洛克《政府论（下篇）》第五章第 36—48 节关于货币发明以前财富仅限于土地与牲畜等易朽或有限实物的政治经济学区分。',
        },
        {
          id: 'g-di-p2a-26',
          anchor: '那些一旦尝过人肉便厌弃一切其他食物、一心只想吞噬活人的饿狼',
          content:
            '化用柏拉图《理想国》第八卷（565d—566a）著名的阿卡迪亚吕卡亚宙斯祭坛狼人譬喻：传说凡在献祭脏腑中尝到一口人肉者必化为恶狼，柏拉图以此比喻民众领袖一旦尝过同胞鲜血与生杀予夺的滋味，便不可逆转地蜕变为专事吞噬公民的僭主。',
        },
      ],
    },
    {
      id: 'di-p2a-p29',
      type: 'paragraph',
      num: '§ 29',
      fr: 'C’est ainsi que les plus puissants ou les plus misérables, se faisant de leur force ou de leurs besoins une sorte de droit au bien d’autrui, équivalent, selon eux, à celui de propriété, l’égalité rompue fut suivie du plus affreux désordre : c’est ainsi que les usurpations des riches, les brigandages des pauvres, les passions effrénées de tous étouffant la pitié naturelle, et la voix encore faible de la justice, rendirent les hommes avares, ambitieux et méchants. Il s’élevait entre le droit du plus fort et le droit du premier occupant un conflit perpétuel qui ne se terminait que par des combats et des meurtres (Note 17). La société naissante fit place au plus horrible état de guerre : le genre humain avili et désolé, ne pouvant plus retourner sur ses pas ni renoncer aux acquisitions malheureuses qu’il avait faites et ne travaillant qu’à sa honte, par l’abus des facultés qui l’honorent, se mit lui-même à la veille de sa ruine.',
      zh: '就这样，最有权势的人或最赤贫的人，各自把自己的武力或自己的匮乏当作某种索取他人财物的权利——在他们看来，这种权利与所有权不分轩轾——平等一旦破裂，紧随而来的便是最骇人听闻的混乱；就这样，富人的巧取豪夺、穷人的啸聚劫掠，以及所有人肆无忌惮的激情，窒息了自然怜悯与尚还微弱的正义呼声，使人变得贪婪、野心勃勃而且凶恶。在最强者的权利与[最先占有者的权利]{#g-di-p2a-27}之间，掀起了永无休止的冲突，唯有靠搏斗与杀戮才能收场。[初生的社会让位于最惨烈的战争状态]{#g-di-p2a-28}：堕落而凄惨的人类既无法再回头折返，也无法舍弃自己所取得的那些不幸的收获，只知滥用那些本使自己增光的能力来加速自身的耻辱，终于亲手把自己推到了毁灭的边缘。',
      glosses: [
        {
          id: 'g-di-p2a-27',
          anchor: '最先占有者的权利',
          content:
            '法文作 **le droit du premier occupant**，即罗马法无主物先占（**occupatio**）与格劳秀斯、普芬道夫自然法体系中的「先占权」，与基于赤裸武力的「最强者的权利」（**le droit du plus fort**）相对。卢梭后来在 1762 年《社会契约论》第一卷第九章《论地产》中专门界定了先占权得以成立的三项严格条件：该土地无人居住、仅占有维持自身生存所需之份额，且须以实际劳动与耕作而非空言圈界作为占有的凭据。',
        },
        {
          id: 'g-di-p2a-28',
          anchor: '初生的社会让位于最惨烈的战争状态',
          content:
            '霍布斯在《论公民》第一章与《利维坦》第十三章中将原初自然状态直接判定为「一切人对一切人的战争」（**bellum omnium contra omnes**）。本书第一部分已论证孤立无求的原始自然人绝无陷入普遍战争的动机与社会条件，此处则将霍布斯笔下的全面战争状态重新定位于人类社会演进的晚期危机阶段——即土地私有与贫富对立业已形成、自然怜悯已被贪欲与野心窒息，而公共法律还未确立的「初生社会」（**société naissante**）解体时刻。',
        },
      ],
    },
    {
      id: 'di-p2a-p30',
      type: 'verse',
      num: '§ 30',
      fr: 'Attonitus novitate mali, divesque miserque,\nEffugere optat opes, et quoe modò voverat, odit.',
      zh: '闻所未闻的灾祸令他惊骇失色，既富足而又悲惨，\n他渴望逃离财富，[方才祈求的一切，如今却深恶痛绝]{#g-di-p2a-29}。',
      glosses: [
        {
          id: 'g-di-p2a-29',
          anchor: '方才祈求的一切，如今却深恶痛绝',
          content:
            '出自古罗马诗人普布利乌斯·奥维德·纳索《变形记》（**Metamorphoses**）第十一卷第 127—128 行，通行校勘本拉丁原诗作：**Attonitus novitate mali, divesque miserque, / effugere optat opes et quae modo voverat odit**（1755 年阿姆斯特丹初版依十八世纪排印习惯作 **quoe modò**）。诗句咏弗里吉亚国王弥达斯（Midas）点金成灾的神话：弥达斯因款待酒神巴克科斯的养父西勒诺斯，获酒神许诺实现任一心愿；他祈求凡身体触碰之物悉数化为黄金，不料面包与美酒入口亦瞬间凝为金块，坐拥金山却陷于饥渴待毙的绝境，遂惊恐痛恨自己方才求得的巨富，哀求酒神收回这项致命的恩赐。',
        },
      ],
    },
  ],
};
