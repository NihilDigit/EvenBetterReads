import type { BookSection } from '../../../types/book';

export const qcnPart1Sections: BookSection[] = [
  {
    id: 'qcn-exorde',
    roman: 'Exorde',
    titleOriginal: 'Les formes de la société humaine et leurs malentendus',
    titleZh: '引言：人类社会的诸种形态与概念混淆',
    aiModel: 'Gemini-4-Carbon',
    blocks: [
      {
        id: 'qcn-s0-b01',
        type: 'paragraph',
        num: '§ 01',
        fr: 'Je me propose d’analyser avec vous une idée, claire en apparence, mais qui prête aux plus graves malentendus. Les formes de la société humaine sont des plus variées. Les grandes agglomérations d’hommes à la façon de la Chine, de l’Égypte, de la plus ancienne Babylonie ; ― la tribu à la façon des Hébreux, des Arabes ; ― la cité à la façon d’Athènes et de Sparte ; ― les réunions de pays divers à la manière de l’empire achéménide, de l’empire romain, de l’empire carlovingien ; ― les communautés sans patrie, maintenues par le lien religieux, comme sont celles des Israélites, des parsis ; ― les nations comme la France, l’Angleterre et la plupart des modernes autonomies européennes ; ― les confédérations à la façon de la Suisse, de l’Amérique ; ― des parentés comme celles que la race, ou plutôt la langue, établit entre les Germains, les Slaves ; ― voilà des modes de groupements qui tous existent, ou bien ont existé, et qu’on ne saurait confondre les uns avec les autres sans les plus sérieux inconvénients. À l’époque de la révolution française, on croyait que les institutions de petites villes indépendantes, telles que Sparte et Rome, pouvaient s’appliquer à nos grandes nations de trente à quarante millions d’âmes. De nos jours, on commet une erreur plus grave : on confond la race avec la nation, et l’on attribue à des groupes ethnographiques ou plutôt linguistiques, une souveraineté analogue à celle des peuples réellement existants. Tâchons d’arriver à quelque précision en ces questions difficiles, où la moindre confusion sur le sens des mots, à l’origine du raisonnement, peut produire à la fin les plus funestes erreurs. Ce que nous allons faire est délicat ; c’est presque de la vivisection ; nous allons traiter les vivants comme d’ordinaire on traite les morts. Nous y mettrons la froideur et l’impartialité les plus absolues.',
        zh: '[我拟与诸位共同剖析一个表面上清晰明了、实则极易招致最严重误解的观念]{#g-qcn-s0-01}。人类社会的形态千差万别：中国、埃及、最古老的巴比伦尼亚那样庞大的人群聚合体；希伯来人、阿拉伯人那样的部落；雅典与斯巴达那样的城邦；阿契美尼德帝国、罗马帝国、加洛林帝国那样将不同地域归并一处的帝国；没有祖国、单凭宗教纽带维系的共同体，如以色列人与[帕西人]{#g-qcn-s0-02}的社群；法兰西、英格兰以及欧洲大多数现代自治政体那样的民族；瑞士、美利坚那样的邦联；种族——或者更确切地说是语言——在日耳曼人之间、斯拉夫人之间确立起来的那类亲缘关系——以上种种群体结合方式全都存在着，或者曾经存在过，倘若将它们彼此混为一谈，势必酿成最严重的弊害。[法国大革命时期，人们曾以为斯巴达和罗马这类独立小城邦的制度，可以照搬到我们这些拥有三四千万人口的大民族身上]{#g-qcn-s0-03}。到了我们这个时代，人们犯下了一种更为严重的错误：把种族与民族混为一谈，将一种类似于真实存在的各民族所享有的主权，赋予某些人种学群体——或者更确切地说是语言学群体。在这些棘手的问题上，倘若在推理的起点对词义有丝毫混淆，最终便可能产生最贻害无穷的谬误，让我们力求达到几分精确吧。我们即将从事的工作十分微妙，几乎近于[活体解剖]{#g-qcn-s0-04}；我们要像平日对待死者那样来对待活生生的事物。我们将抱持最彻底的冷静与不偏不倚。',
        glosses: [
          {
            id: 'g-qcn-s0-01',
            anchor: '我拟与诸位共同剖析一个表面上清晰明了、实则极易招致最严重误解的观念',
            content:
              '本篇演讲由埃内斯特·勒南（Ernest Renan，1823—1892）于 1882 年 3 月 11 日应天文学家乌尔班·勒维耶创立的「法国科学协会」（Association scientifique de France）之邀，在巴黎索邦大学大礼堂宣读，同月由卡尔曼·莱维书局印行单行本。1871 年 5 月《法兰克福条约》将阿尔萨斯及洛林部分地区割让予德意志帝国后，大卫·弗里德里希·施特劳斯（1870—1871 年与勒南往复发表四封公开论战书信）、特奥多尔·蒙森与海因里希·冯·特赖茨克等德国学者以日耳曼族裔与方言归属为由论证吞并正当，促使菲斯泰尔·德·古朗日（1870 年 10 月《阿尔萨斯是德意志的还是法兰西的？》）与勒南从政治共同体的历史成因与公民同意权出发予以系统辨正。',
          },
          {
            id: 'g-qcn-s0-02',
            anchor: '帕西人',
            content:
              '法语 **les parsis**（源自波斯语 **Pārsī**，「波斯法尔斯省人」），指留居印度的琐罗亚斯德教（拜火教）社群。七世纪阿拉伯人征服萨珊波斯帝国后，部分拒绝改宗伊斯兰教的琐罗亚斯德教徒于八至十世纪陆续渡海迁居印度西海岸古吉拉特邦（后以孟买为中心），在无领土主权的离散状态下世代保存《阿维斯陀》圣典、圣火庙礼仪与族内通婚传统。',
          },
          {
            id: 'g-qcn-s0-03',
            anchor: '法国大革命时期，人们曾以为斯巴达和罗马这类独立小城邦的制度，可以照搬到我们这些拥有三四千万人口的大民族身上',
            content:
              '1793 至 1794 年雅各宾派执政期间，罗伯斯庇尔与圣鞠斯特屡次援引来库古立法下的斯巴达与罗马共和国作为公民美德及公共教育的典范，试图施之于当时拥有约两千八百万人口（1881 年普查增至约三千七百六十七万）的法国。邦雅曼·贡斯当在 1819 年巴黎皇家雅典娜学院演讲《论古代人的自由与现代人的自由之比较》中，曾对这一时代错置作过经典剖析。',
          },
          {
            id: 'g-qcn-s0-04',
            anchor: '活体解剖',
            content:
              '法语 **vivisection**（源自拉丁语 **vivus**「活的」与 **sectio**「切开」）。十九世纪中叶，实验生理学家克洛德·贝尔纳（Claude Bernard，1813—1878）在法兰西公学以动物活体解剖实验奠定现代实验医学方法（《实验医学研究导论》，1865）；贝尔纳与勒南同为法兰西公学教授，1878 年贝尔纳逝世后，恰由勒南接替其法兰西学术院席位并于 1879 年 4 月发表入院悼词。',
          },
        ],
      },
    ],
  },
  {
    id: 'qcn-part-1',
    roman: 'I',
    titleOriginal: 'Formation historique des nations modernes : fusion et oubli',
    titleZh: '现代民族的历史形成：族群融合与遗忘',
    aiModel: 'Gemini-4-Carbon',
    blocks: [
      {
        id: 'qcn-s1-b01',
        type: 'paragraph',
        num: '§ 01',
        fr: 'Depuis la fin de l’empire romain, ou, mieux, depuis la dislocation de l’empire de Charlemagne, l’Europe occidentale nous apparaît divisée en nations, dont quelques-unes, à certaines époques, ont cherché à exercer une hégémonie sur les autres, sans jamais y réussir d’une manière durable. Ce que n’ont pu Charles-Quint, Louis XIV, Napoléon Ier, personne probablement ne le pourra dans l’avenir. L’établissement d’un nouvel empire romain ou d’un nouvel empire de Charlemagne est devenu une impossibilité. La division de l’Europe est trop grande pour qu’une tentative de domination universelle ne provoque pas très vite une coalition qui fasse rentrer la nation ambitieuse dans ses bornes naturelles. Une sorte d’équilibre est établi pour longtemps. La France, l’Angleterre, l’Allemagne, la Russie seront encore, dans des centaines d’années, et malgré les aventures qu’elles auront courues, des individualités historiques, les pièces essentielles d’un damier, dont les cases varient sans cesse, mais ne se confondent jamais tout à fait.',
        zh: '自罗马帝国终结以来，或者更确切地说，自查理曼帝国瓦解以来，西欧呈现在我们面前的便是一幅划分为诸多民族的图景；其中某些民族曾在特定时期试图对其他民族行使霸权，却从未获得持久的成功。[查理五世、路易十四、拿破仑一世未能办到的事]{#g-qcn-s1-01}，将来恐怕也不会有人能够办到。重建一个新的罗马帝国或一个新的查理曼帝国，已成不可能之事。欧洲的分化已如此深广，任何谋求普遍统治的企图都会迅速激起一场反抗同盟，迫使野心勃勃的民族退回其天然界限之内。某种均势已在漫长的岁月里确立下来。数百年之后，尽管法兰西、英格兰、德意志、俄罗斯各自经历过种种跌宕奇遇，它们仍将是一个个历史个体，仍将是一盘棋局上不可或缺的主力棋子——棋盘上的方格虽变幻不已，却永远不会彻底混同为一。',
        glosses: [
          {
            id: 'g-qcn-s1-01',
            anchor: '查理五世、路易十四、拿破仑一世未能办到的事',
            content:
              '指近代欧洲三次谋求「普世君主国」（monarchie universelle）而遭欧洲列强结盟遏制的霸权企图：哈布斯堡王朝神圣罗马帝国皇帝查理五世（1519—1556 年在位）身兼西班牙、尼德兰、奥地利与美洲领地，受法兰西、德意志新教诸侯及奥斯曼帝国牵制而退位分国；法王路易十四（1643—1715 年在位）在大同盟战争与西班牙王位继承战争中遭英、荷、奥等国联军阻击，1713 年《乌得勒支和约》正式将「欧洲均势」写入国际公法；拿破仑一世（1804—1814、1815 年在位）的大陆帝国最终覆灭于第六、第七次反法同盟与 1814 至 1815 年维也纳会议重建的欧洲协调体系。',
          },
        ],
      },
      {
        id: 'qcn-s1-b02',
        type: 'paragraph',
        num: '§ 02',
        fr: 'Les nations, entendues de cette manière, sont quelque chose d’assez nouveau dans l’histoire. L’antiquité ne les connut pas, l’Égypte, la Chine, l’antique Chaldée ne furent à aucun degré des nations. C’étaient des troupeaux menés par un fils du Soleil ou un fils du Ciel. Il n’y eut pas de citoyens égyptiens, pas plus qu’il n’y a de citoyens chinois. L’antiquité classique eut des républiques et des royautés municipales, des confédérations de républiques locales, des empires ; elle n’eut guère la nation au sens où nous la comprenons. Athènes, Sparte, Sidon, Tyr sont de petits centres d’admirable patriotisme ; mais ce sont des cités avec un territoire relativement restreint. La Gaule, l’Espagne, l’Italie, avant leur absorption dans l’empire romain, étaient des ensembles de peuplades, souvent liguées entre elles, mais sans institutions centrales, sans dynasties. L’empire assyrien, l’empire persan, l’empire d’Alexandre ne furent pas non plus des patries. Il n’y eut jamais de patriotes assyriens ; l’empire persan fut une vaste féodalité. Pas une nation ne rattache ses origines à la colossale aventure d’Alexandre, qui fut cependant si riche en conséquences pour l’histoire générale de la civilisation.',
        zh: '按这种方式理解的民族，在历史上乃是相当晚近的事物。古代世界并不知晓民族为何物；埃及、中国、古迦勒底在任何意义上都不是民族。它们只是由一位[太阳之子或天子]{#g-qcn-s1-02}牧领的羊群。历史上从未有过埃及公民，正如今日也没有中国公民一样。古典古代拥有过市镇共和国与市镇王政、地方共和国组成的邦联，以及大帝国，却几乎没有我们今日所理解的那种民族。雅典、斯巴达、[西顿、推罗]{#g-qcn-s1-03}都是令人赞叹的爱国主义小中心，但它们只是领土相对狭小的城邦。高卢、西班牙、意大利在并入罗马帝国之前，只是一簇簇部族的集合体，彼此间虽常结盟，却既无中央制度，亦无王朝。亚述帝国、波斯帝国、亚历山大帝国同样不是祖国。世上从未有过亚述爱国者；波斯帝国只是一片广袤的封建领地聚合体。没有一个民族将自身的起源追溯至亚历山大那场宏伟壮阔的远征——尽管那场远征对整个人类文明史产生过如此丰硕的后果。',
        glosses: [
          {
            id: 'g-qcn-s1-02',
            anchor: '太阳之子或天子',
            content:
              '古埃及自古王国第四、第五王朝起将「拉神之子」（埃及语 **Sa-Rê**）列为法老五重王衔的第五衔；中国君主称「天子」自十七世纪耶稣会士来华著作起即在法语文献中直译为 **Fils du Ciel**。',
          },
          {
            id: 'g-qcn-s1-03',
            anchor: '西顿、推罗',
            content:
              '东地中海黎凡特沿岸（今黎巴嫩南部）最重要的两座腓尼基航海商业城邦（Sidon 与 Tyr），各自以独立城邦王政或执政官体制运作而从未合并为统一领土国家。1860 至 1861 年间，勒南曾亲率法国考古队赴西顿、推罗、比布鲁斯等地主持发掘，撰成巨著《腓尼基考察报告》（Mission de Phénicie，1864—1874）。',
          },
        ],
      },
      {
        id: 'qcn-s1-b03',
        type: 'paragraph',
        num: '§ 03',
        fr: 'L’empire romain fut bien plus près d’être une patrie. En retour de l’immense bienfait de la cessation des guerres, la domination romaine, d’abord si dure, fut bien vite aimée. Ce fut une grande association, synonyme d’ordre, de paix et de civilisation. Dans les derniers temps de l’Empire, il y eut, chez les âmes élevées, chez les évêques éclairés, chez les lettrés, un vrai sentiment de « la paix romaine », opposée au chaos menaçant de la barbarie. Mais un empire, douze fois grand comme la France actuelle, ne saurait former un État dans l’acception moderne. La scission de l’Orient et de l’Occident était inévitable. Les essais d’un empire gaulois, au iiie siècle, ne réussirent pas. C’est l’invasion germanique qui introduisit dans le monde le principe qui, plus tard, a servi de base à l’existence des nationalités.',
        zh: '罗马帝国则要接近于一个祖国得多。罗马的统治起初虽极为严酷，但作为终结战乱这一莫大恩惠的回报，很快便赢得了人们的爱戴。它是一个宏大的联合体，成了秩序、和平与文明的代名词。在帝国晚期，那些高尚的心灵、开明的主教与文人学士心中，确实怀有一种真正的「[罗马和平]{#g-qcn-s1-04}」之感，以此与步步逼近的蛮族混乱相对抗。然而，一个版图相当于今日法国十二倍的大帝国，不可能构成现代意义上的国家。东方与西方的分裂势所难免。[三世纪建立高卢帝国的种种尝试]{#g-qcn-s1-05}终归失败。正是日耳曼人的入侵，向世界引入了后来成为各民族存立之根基的那一原则。',
        glosses: [
          {
            id: 'g-qcn-s1-04',
            anchor: '罗马和平',
            content:
              '拉丁语 **Pax Romana**（老普林尼《自然史》第 27 卷第 3 节称之为 **immensa Romanae pacis maiestas**，「罗马和平的无量威仪」）。四至五世纪西罗马帝国晚期，无论是基督教诗人普鲁登修斯、史家奥罗修斯，还是异教高卢贵族诗人鲁蒂利乌斯·纳马提安努斯（417 年《归乡赋》名句 **Fecisti patriam diversis gentibus unam**，「你使殊异万邦共成一国」），皆将罗马帝国的法制与和平视为抵御蛮族倾覆的共同精神家园。',
          },
          {
            id: 'g-qcn-s1-05',
            anchor: '三世纪建立高卢帝国的种种尝试',
            content:
              '罗马帝国「三世纪危机」期间，莱茵河防线统帅波斯图穆斯（Postumus）于公元 260 年脱离罗马皇帝加里恩努斯自立，建立以科隆和特里尔为中心、统辖高卢、不列颠及一度兼有西班牙的「高卢帝国」（Imperium Galliarum）。该政权沿用罗马元老院、执政官建制而无独立高卢民族意识，历维克托里努斯、泰特里库斯一世两代继承者，于 274 年在沙隆战役后被罗马皇帝奥勒良重新并入帝国。',
          },
        ],
      },
      {
        id: 'qcn-s1-b04',
        type: 'paragraph',
        num: '§ 04',
        fr: 'Que firent les peuples germaniques, en effet, depuis leurs grandes invasions du ve siècle jusqu’aux dernières conquêtes normandes au xe ? Ils changèrent peu le fond des races ; mais ils imposèrent des dynasties et une aristocratie militaire à des parties plus ou moins considérables de l’ancien empire d’Occident, lesquelles prirent le nom de leurs envahisseurs. De là une France, une Burgundie, une Lombardie ; plus tard, une Normandie. La rapide prépondérance que prit l’empire franc refait un moment l’unité de l’Occident ; mais cet empire se brise irrémédiablement vers le milieu du ixe siècle ; le traité de Verdun trace des divisions immuables en principe, et dès lors la France, l’Allemagne, l’Angleterre, l’Italie, l’Espagne s’acheminent par des voies, souvent détournées et à travers mille aventures, à leur pleine existence nationale, telle que nous la voyons s’épanouir aujourd’hui.',
        zh: '事实上，从五世纪的大举入侵直至十世纪最后几场诺曼征服，日耳曼诸族究竟做了些什么？他们几乎没有改变各地人口的种族底色，却把一个个王朝和一层军事贵族强加给昔日西罗马帝国那些大小不一的地区，而这些地区也随之取用了入侵者的族名。由此便有了[法兰西、勃艮第、伦巴第，以及后来的诺曼底]{#g-qcn-s1-06}。法兰克帝国迅速取得的优势地位，曾一度重塑西方的统一；但这一帝国在九世纪中叶无可挽回地崩解了；[《凡尔登条约》]{#g-qcn-s1-07}划定了一些在原则上不可更改的疆界区分，自此以后，法兰西、德意志、英格兰、意大利、西班牙便循着往往迂回曲折的道路、历经千百场跌宕奇遇，逐步迈向我们今日目睹其蔚然成型的那种完整的民族生存。',
        glosses: [
          {
            id: 'g-qcn-s1-06',
            anchor: '法兰西、勃艮第、伦巴第，以及后来的诺曼底',
            content:
              '四处以日耳曼或北欧征服者族名重新命名的原西罗马帝国领土：**法兰西**（Francia）得名于五世纪入据高卢北部的法兰克人；**勃艮第**（Burgundia）得名于 443 年移居罗讷河与索恩河流域的东日耳曼勃艮第人；**伦巴第**（Langobardia）得名于 568 年入侵北意大利的伦巴第人；**诺曼底**（Normandie）得名于 911 年依《埃普特河畔圣克莱尔条约》获封塞纳河下游鲁昂一带的北欧维京「北方人」（Nortmanni）。',
          },
          {
            id: 'g-qcn-s1-07',
            anchor: '《凡尔登条约》',
            content:
              '公元 843 年 8 月，查理曼的三位嫡孙（虔诚者路易之子）在凡尔登缔约瓜分加洛林帝国：秃头查理领有西法兰克王国（近代法兰西雏形），日耳曼人路易领有东法兰克王国（近代德意志雏形），长兄洛泰尔一世保有皇帝称号并领有自北海弗里斯兰经洛林、勃艮第直抵北意大利的狭长中法兰克王国。',
          },
        ],
      },
      {
        id: 'qcn-s1-b05',
        type: 'paragraph',
        num: '§ 05',
        fr: 'Qu’est-ce qui caractérise, en effet, ces différents États ? C’est la fusion des populations qui les composent. Dans les pays que nous venons d’énumérer, rien d’analogue à ce que vous trouverez en Turquie, où le Turc, le Slave, le Grec, l’Arménien, l’Arabe, le Syrien, le Kurde sont aussi distincts aujourd’hui qu’au jour de la conquête. Deux circonstances essentielles contribuèrent à ce résultat. D’abord le fait que les peuples germaniques adoptèrent le christianisme dès qu’ils eurent des contacts un peu suivis avec les peuples grecs et latins. Quand le vainqueur et le vaincu sont de la même religion, ou plutôt, quand le vainqueur adopte la religion du vaincu, le système turc, la distinction absolue des hommes d’après la religion, ne peut plus se produire. La seconde circonstance fut, de la part des conquérants, l’oubli de leur propre langue. Les petits-fils de Clovis, d’Alaric, de Gondebaud, d’Alboin, de Rollon, parlaient déjà roman. Ce fait était lui-même la conséquence d’une autre particularité importante : c’est que les Francs, les Burgondes, les Goths, les Lombards, les Normands, avaient avec eux très peu de femmes de leur race. Pendant plusieurs générations, les chefs ne se marient qu’avec des femmes germaines ; mais leurs concubines sont latines, les nourrices des enfants sont latines ; toute la tribu épouse des femmes latines ; ce qui fit que la lingua francica, la lingua gothica n’eurent, depuis l’établissement des Francs et des Goths en terres romaines, que de très courtes destinées. Il n’en fut pas ainsi en Angleterre ; car l’invasion anglo-saxonne avait sans doute des femmes avec elle ; la population bretonne s’enfuit, et, d’ailleurs, le latin n’était plus ou, même, ne fut jamais dominant dans la Bretagne. Si on eût généralement parlé gaulois dans la Gaule, au ve siècle, Clovis et les siens n’eussent pas abandonné le germanique pour le gaulois.',
        zh: '事实上，这些不同国家的基本特征是什么？是构成它们的不同人口的融合。在我们方才列举的那些国家里，绝无任何类似于你在土耳其所见到的那种情形——在土耳其，土耳其人、斯拉夫人、希腊人、亚美尼亚人、阿拉伯人、叙利亚人、库尔德人在今天依然像当初被征服之日那样壁垒分明。两项关键情势促成了这一结果。首先，日耳曼诸族一旦与希腊人和拉丁人有了较为持续的接触，便皈依了基督教。当战胜者与战败者信奉同一种宗教，或者更确切地说，当战胜者改宗了战败者的宗教时，[土耳其制度]{#g-qcn-s1-08}——即按照宗教把人绝对区分开来的做法——便无从产生。第二项情势，则是征服者忘却了自己的母语。[克洛维、阿拉里克、贡德博、阿尔博因、罗洛]{#g-qcn-s1-09}的孙辈，便已经在讲罗曼语了。这一事实本身又是另一项重要特殊情况的后果：法兰克人、勃艮第人、哥特人、伦巴第人、诺曼人随军携来的本族妇女极少。在好几代人的时间里，首领们虽然只娶日耳曼女子为正妻，但他们的姬妾是拉丁人，抚育孩童的乳母是拉丁人，整个部落迎娶的也都是拉丁妇女；这就使得自从法兰克人与哥特人在罗马土地上定居以来，[法兰克语与哥特语]{#g-qcn-s1-10}便只经历了极其短暂的命运。英格兰的情形却并非如此；因为盎格鲁-撒克逊人的入侵无疑携有本族妇女同行，不列颠原住民纷纷逃亡，况且拉丁语在不列颠已不再占据主导地位，甚至从来就不曾占据过主导地位。倘若五世纪的高卢普遍通行的是高卢语，克洛维和他的部众也绝不会舍弃日耳曼语而改说高卢语。',
        glosses: [
          {
            id: 'g-qcn-s1-08',
            anchor: '土耳其制度',
            content:
              '指奥斯曼帝国的「米勒特」（土耳其语 **millet**，源自阿拉伯语 **millah**，「教族共同体」）教派分治体制。帝国不按地域同化臣民，而是依宗教信仰将居民划分为穆斯林、东正教「罗马米勒特」（归君士坦丁堡普世牧首管辖）、亚美尼亚教会米勒特、犹太教米勒特等自治社群；各教派各自保留独立的宗教法庭、婚姻继承私法、学校与税赋摊派体系，从而长期阻断了跨教派通婚与族群融合。',
          },
          {
            id: 'g-qcn-s1-09',
            anchor: '克洛维、阿拉里克、贡德博、阿尔博因、罗洛',
            content:
              '依次为五支蛮族征服政权的奠基君主：**克洛维一世**（约 466—511），墨洛温王朝法兰克国王，约 496 年直接皈依尼西亚正统派天主教；**阿拉里克一世**（约 370—410，其西哥特王族后裔据有阿基坦与西班牙，阿拉里克二世编纂《罗马法摘要》）；**贡德博**（Gondebaud，卒于 516），勃艮第国王，《勃艮第法典》颁布者；**阿尔博因**（Alboin，卒于 572），568 年率伦巴第人入据意大利的国王；**罗洛**（Rollon，卒于约 932），诺曼底公国首任维京统治者，其孙无惧者理查一世在鲁昂宫廷已完全改操罗曼语。',
          },
          {
            id: 'g-qcn-s1-10',
            anchor: '法兰克语与哥特语',
            content:
              '原文采用中世纪拉丁语称谓 **lingua francica** 与 **lingua gothica**。古法兰克语属西日耳曼语支，虽在莱茵河与默兹河流域存续并演化为荷兰语及法兰克尼亚方言，但在罗曼语人口占压倒多数的高卢腹地迅速消亡；哥特语属东日耳曼语支，四世纪乌尔菲拉主教曾译有哥特语《圣经》，随西哥特王国与东哥特王国的拉丁化于六至七世纪在西班牙与意大利绝迹。',
          },
        ],
      },
      {
        id: 'qcn-s1-b06',
        type: 'paragraph',
        num: '§ 06',
        fr: 'De là ce fait capital que, malgré l’extrême violence des mœurs des envahisseurs germains, le moule qu’ils imposèrent devint, avec les siècles, le moule même de la nation. France devint très légitimement le nom d’un pays où il n’était entré qu’une imperceptible minorité de Francs. Au xe siècle, dans les premières chansons de geste, qui sont un miroir si parfait de l’esprit du temps, tous les habitants de la France sont des Français. L’idée d’une différence de races dans la population de la France, si évidente dans Grégoire de Tours, ne se présente à aucun degré chez les écrivains et les poètes français postérieurs à Hugues Capet. La différence du noble et du vilain est aussi accentuée que possible ; mais la différence de l’un à l’autre n’est en rien une différence de race ; c’est une différence de courage, d’habitudes et d’éducation transmise héréditairement ; l’idée que l’origine de tout cela soit une conquête ne vient à personne. Le faux système d’après lequel la noblesse dut son origine à un privilège conféré par le roi pour de grands services rendus à la nation, si bien que tout noble est un anobli, ce système est établi comme un dogme dès le xiiie siècle. La même chose se passa à la suite de presque toutes les conquêtes normandes. Au bout d’une ou deux générations, les envahisseurs normands ne se distinguaient plus du reste de la population ; leur influence n’en avait pas moins été profonde ; ils avaient donné au pays conquis une noblesse, des habitudes militaires, un patriotisme qu’il n’avait pas auparavant.',
        zh: '由此便产生了一项至关重要的事实：尽管日耳曼入侵者的习俗极为强暴，但他们强加的那具模具，随着几个世纪的推移，竟变成了民族本身的模具。在法兰克人仅仅作为微乎其微的少数派进入的这片国土上，「法兰西」名正言顺地成了整个国家的名称。到了十世纪，在完美映照出时代精神的早期[武功歌]{#g-qcn-s1-11}中，法兰西的一切居民便都已是法兰西人了。法兰西人口中存在种族差异的观念，在[都尔的格列高利]{#g-qcn-s1-12}笔下原本如此显豁，到了于格·卡佩之后的法国作家与诗人那里，却已丝毫不见踪影。贵族与平民的差别固然再鲜明不过，但二者之间的差别绝非种族差别，而是世代相传的勇武、习性与教养的差别；认为这一切的起源乃是源于一场征服的念头，当时连一个人也没有想过。[那种认为贵族的起源在于国王因某人立有报国大功而赐予特权、以致一切贵族皆系受封新贵的谬误体系，早在十三世纪便已作为教条确立下来]{#g-qcn-s1-13}。几乎所有诺曼征服之后都发生了同样的事情。不过一两代人的工夫，诺曼入侵者便与其余居民再无分别；然而他们留下的影响却同样深远——他们赋予了被征服的国土一层贵族阶层、一种尚武习气，以及一种该地此前从未有过的爱国精神。',
        glosses: [
          {
            id: 'g-qcn-s1-11',
            anchor: '武功歌',
            content:
              '法语 **chansons de geste**（拉丁语 **gesta** 意为「功业事迹」），流传于十一至十三世纪的古法语叙事史诗（十九世纪中叶莱昂·戈蒂埃等法国中世纪文学史家认为其口头创制可上溯至十世纪），以《罗兰之歌》最为著名。诗中无论人物祖源系日耳曼抑或高卢-罗马，皆统称为「法兰西人」（Franceis），并以「甜美的法兰西」（douce France）作为共同效忠的祖国。',
          },
          {
            id: 'g-qcn-s1-12',
            anchor: '都尔的格列高利',
            content:
              '都尔主教格列高利（Grégoire de Tours，538—594），出身高卢-罗马元老贵族世家，著有十卷本《法兰克人史》（Historia Francorum）。在六世纪墨洛温王朝「属人法」体制下，法兰克人与高卢-罗马人分别适用《萨利克法典》与罗马法，格列高利笔下仍处处可见两族身份界限；而 987 年于格·卡佩（Hugues Capet）建立卡佩王朝以后，属地习惯法取代属人法，族群界限随之湮灭。',
          },
          {
            id: 'g-qcn-s1-13',
            anchor: '那种认为贵族的起源在于国王因某人立有报国大功而赐予特权、以致一切贵族皆系受封新贵的谬误体系，早在十三世纪便已作为教条确立下来',
            content:
              '自腓力三世于 1270 年前后首颁国王「封贵敕书」（lettres d’anoblissement）及法学家菲利普·德·博马努瓦尔编纂《博韦习惯法》（1283）起，王室法学家确立了「一切贵族身份皆源出王权恩赐」的法理拟制。此处同时针对法国近代著名的「两种族征服论」：十八世纪贵族理论家亨利·德·布兰维利耶伯爵（1727 年《法国古代政制史》）宣称法国贵族系法兰克征服者后裔、平民系被征服的高卢-罗马人后裔；大革命前夕西耶斯神父在《什么是第三等级？》（1789）中以及复辟时期史家奥古斯丁·蒂埃里、基佐又将这一「法兰克贵族对高卢平民」的种族阶级叙事反转过来，为第三等级夺权张目。',
          },
        ],
      },
      {
        id: 'qcn-s1-b07',
        type: 'paragraph',
        num: '§ 07',
        fr: 'L’oubli, et je dirai même l’erreur historique, sont un facteur essentiel de la formation d’une nation, et c’est ainsi que le progrès des études historiques est souvent pour la nationalité un danger. L’investigation historique, en effet, remet en lumière les faits de violence qui se sont passés à l’origine de toutes les formations politiques, même de celles dont les conséquences ont été le plus bienfaisantes. L’unité se fait toujours brutalement ; la réunion de la France du Nord et de la France du Midi a été le résultat d’une extermination et d’une terreur continuée pendant près d’un siècle. Le roi de France, qui est, si j’ose le dire, le type idéal d’un cristallisateur séculaire ; le roi de France, qui a fait la plus parfaite unité nationale qu’il y ait ; le roi de France, vu de trop près, a perdu son prestige ; la nation qu’il avait formée l’a maudit, et, aujourd’hui, il n’y a que les esprits cultivés qui sachent ce qu’il valait et ce qu’il a fait.',
        zh: '**遗忘——我甚至要说历史谬误——乃是民族形成的一项基本要素**，正因如此，历史研究的进步对于民族性而言往往是一种危险。事实上，历史考据会重新揭出一切政治体在起源处发生过的暴力事实，哪怕是那些后果最为有益的政治体也不例外。统一总是以残暴的方式完成的；[北法兰西与南法兰西的合并，乃是近一个世纪持续不断的剿灭与恐怖的结果]{#g-qcn-s1-14}。法兰西国王——倘若我敢这样说的话——乃是历经数百年凝聚结晶作用的理想典范；法兰西国王缔造出了世上最完美的民族统一；然而一旦被凑得太近审视，法兰西国王便丧失了威望；他亲手塑造出来的民族诅咒了他，到了今天，唯有有教养的头脑才懂得他的价值与他的功业。',
        glosses: [
          {
            id: 'g-qcn-s1-14',
            anchor: '北法兰西与南法兰西的合并，乃是近一个世纪持续不断的剿灭与恐怖的结果',
            content:
              '指十三世纪针对南法奥克语地区（朗格多克）发动的阿尔比派十字军（1209—1229）及随后持续近百年的宗教裁判所镇压。1209 年教宗依诺增爵三世号召北方骑士讨伐南法清洁派（卡塔尔派），西蒙·德·蒙福尔率十字军攻陷贝济耶并屠城，继由法王路易八世与摄政王太后卡斯蒂利亚的布兰奇直接出兵，迫使图卢兹伯爵于 1229 年签署《巴黎条约》（1271 年图卢兹伯国正式并入王室直辖领地），并在图卢兹、卡尔卡松等地设立多明我会宗教裁判所（1233 年起，1244 年攻陷蒙塞居尔堡），彻底摧毁了南法独立的政治建制与游吟诗人宫廷文化。',
          },
        ],
      },
      {
        id: 'qcn-s1-b08',
        type: 'paragraph',
        num: '§ 08',
        fr: 'C’est par le contraste que ces grandes lois de l’histoire de l’Europe occidentale deviennent sensibles. Dans l’entreprise que le roi de France, en partie par sa tyrannie, en partie par sa justice, a si admirablement menée à terme, beaucoup de pays ont échoué. Sous la couronne de Saint-Étienne, les Madgyars et les Slaves sont restés aussi distincts qu’ils l’étaient il y a huit cents ans. Loin de fondre les éléments divers de ses domaines, la maison de Hapsbourg les a tenus distincts et souvent opposés les uns aux autres. En Bohême, l’élément tchèque et l’élément allemand sont superposés comme l’huile et l’eau dans un verre. La politique turque de la séparation des nationalités d’après la religion a eu de bien plus graves conséquences : elle a causé la ruine de l’Orient. Prenez une ville comme Salonique ou Smyrne, vous y trouverez cinq ou six communautés dont chacune a ses souvenirs et qui n’ont entre elles presque rien en commun. Or l’essence d’une nation est que tous les individus aient beaucoup de choses en commun, et aussi que tous aient oublié bien des choses. Aucun citoyen français ne sait s’il est Burgonde, Alain, Taïfale, Visigoth ; tout citoyen français doit avoir oublié la Saint-Barthélemy, les massacres du Midi au xiiie siècle. Il n’y a pas en France dix familles qui puissent fournir la preuve d’une origine franque, et encore une telle preuve serait-elle essentiellement défectueuse, par suite de mille croisements inconnus qui peuvent déranger tous les systèmes des généalogistes.',
        zh: '正是通过对比，西欧历史的这些宏大法则才变得清晰可感。法兰西国王一半靠专制、一半靠公义而如此出色地大功告成的这项事业，在许多国家都归于失败。在[圣伊什特万王冠]{#g-qcn-s1-15}治下，马扎尔人与斯拉夫人依然像八百年前那样泾渭分明。哈布斯堡王室非但没有将领地内的不同成分熔为一炉，反而使它们彼此隔绝，且往往相互对立。在波希米亚，捷克成分与德意志成分就像同一只玻璃杯里的油和水那样上下分层。土耳其按宗教隔离各民族的政策则造成了严重得多的后果：它招致了东方的毁灭。随便挑一座像[萨洛尼卡或士麦那]{#g-qcn-s1-16}那样的城市，你都会在里面发现五六个社群，各自怀有各自的记忆，彼此之间却几乎毫无共同之处。然而，**一个民族的本质，正在于所有个人都拥有许多共同之物，同时也在于所有人都已经遗忘了许多事情**。没有一个法国公民知道自己是勃艮第人、[阿兰人、泰法利人]{#g-qcn-s1-17}还是西哥特人；每一个法国公民都理应已经遗忘了[圣巴托罗缪之夜]{#g-qcn-s1-18}，遗忘了十三世纪南方的大屠杀。全法国找不出十个能够提供法兰克血统确证的家族，况且即便有这类证据，也必定在根本上残缺不全，因为千百次无从查考的血缘杂交足以打乱系谱学家的一切体系。',
        glosses: [
          {
            id: 'g-qcn-s1-15',
            anchor: '圣伊什特万王冠',
            content:
              '即匈牙利王国国制象征「圣斯蒂芬王冠领地」（匈牙利语 **Szent István koronája**）。公元 1000 年匈牙利首任基督教国王伊什特万一世受冠建国，1867 年《奥匈折衷方案》后该王冠领地构成奥匈帝国的外莱塔尼亚（即帝国的匈牙利半部），占统治地位的马扎尔贵族长期统辖斯洛伐克、克罗地亚、塞尔维亚、鲁塞尼亚与罗马尼亚等族裔，各族语言与认同始终未能融合。',
          },
          {
            id: 'g-qcn-s1-16',
            anchor: '萨洛尼卡或士麦那',
            content:
              '奥斯曼帝国晚期爱琴海两岸最具代表性的两座多族群港口城市：**萨洛尼卡**（今希腊塞萨洛尼基，1912 年前属奥斯曼帝国）城内以操拉迪诺语的塞法迪犹太人占多数，与土耳其穆斯林、希腊人、保加利亚人及法兰克侨民分区而居；**士麦那**（今土耳其伊兹密尔）则并存着希腊东正教徒、土耳其人、亚美尼亚人、犹太人与欧洲黎凡特商人五大街区，各设教堂、学校、领事法庭与历法。',
          },
          {
            id: 'g-qcn-s1-17',
            anchor: '阿兰人、泰法利人',
            content:
              '五世纪定居高卢后彻底消融于当地居民中的两支非日耳曼或边缘蛮族：**阿兰人**（Alains）系源自黑海-里海草原的伊朗语支游牧部族，五世纪以罗马同盟军身份安置在奥尔良与瓦朗斯一带；**泰法利人**（Taïfales）系早年随哥特人活动于多瑙河下游的部族，四世纪末被罗马帝国作为军垦民安置在普瓦图地区（中世纪尚存地名蒂福日，Tiffauges），至六世纪都尔的格列高利时代仍有记载，此后完全同化。',
          },
          {
            id: 'g-qcn-s1-18',
            anchor: '圣巴托罗缪之夜',
            content:
              '1572 年 8 月 23 至 24 日圣巴托罗缪瞻礼前夜，法国宗教战争期间借纳瓦拉的亨利（后来的亨利四世）与王妹玛格丽特联姻之机，天主教派在巴黎对胡格诺派（法国加尔文宗新教徒）发动突袭屠杀，并迅速蔓延至奥尔良、里昂、鲁昂、图卢兹等外省城市，遇害者逾万人。原文谓语 **doit avoir oublié** 以情态动词 **devoir** 加完成不定式，兼含「按公民身份理应已经遗忘」与「必定早已不再怀恨记取」双重语感。',
          },
        ],
      },
      {
        id: 'qcn-s1-b09',
        type: 'paragraph',
        num: '§ 09',
        fr: 'La nation moderne est donc un résultat historique amené par une série de faits convergeant dans le même sens. Tantôt l’unité a été réalisée par une dynastie, comme c’est le cas pour la France ; tantôt elle l’a été par la volonté directe des provinces, comme c’est le cas pour la Hollande, la Suisse, la Belgique ; tantôt par un esprit général, tardivement vainqueur des caprices de la féodalité, comme c’est le cas pour l’Italie et l’Allemagne. Toujours une profonde raison d’être a présidé à ces formations. Les principes, en pareils cas, se font jour par les surprises les plus inattendues. Nous avons vu, de nos jours, l’Italie unifiée par ses défaites, et la Turquie démolie par ses victoires. Chaque défaite avançait les affaires de l’Italie ; chaque victoire perdait la Turquie ; car l’Italie est une nation, et la Turquie, hors de l’Asie Mineure, n’en est pas une. C’est la gloire de la France d’avoir, par la révolution française, proclamé qu’une nation existe par elle-même. Nous ne devons pas trouver mauvais qu’on nous imite. Le principe des nations est le nôtre. Mais qu’est-ce donc qu’une nation ? Pourquoi la Hollande est-elle une nation, tandis que le Hanovre ou le grand-duché de Parme n’en sont pas une ? Comment la France persiste-t-elle à être une nation, quand le principe qui l’a créée a disparu ? Comment la Suisse, qui a trois langues, deux religions, trois ou quatre races, est-elle une nation, quand la Toscane, par exemple, qui est si homogène, n’en est pas une ? Pourquoi l’Autriche est-elle un État et non pas une nation ? En quoi le principe des nationalités diffère-t-il du principe des races ? Voilà des points sur lesquels un esprit réfléchi tient à être fixé, pour se mettre d’accord avec lui-même. Les affaires du monde ne se règlent guère par ces sortes de raisonnements ; mais les hommes appliqués veulent porter en ces matières quelque raison et démêler les confusions où s’embrouillent les esprits superficiels.',
        zh: '因此，现代民族乃是一系列朝着同一方向汇聚的事实所促成的历史结果。有时，统一是由一个王朝实现的，法兰西便是如此；有时，它是由各省的直接意志实现的，荷兰、瑞士、比利时便是如此；有时，它则是由一种迟迟才战胜封建割据之任性妄为的普遍精神实现的，意大利与德意志便是如此。在这些形成过程背后，始终有一种深沉的存在理由在主持大局。在此类事务中，原则往往借最出人意表的奇局显露出来。就在我们这个时代，我们亲眼目睹[意大利因屡战屡败而实现统一，土耳其却因连战连胜而分崩离析]{#g-qcn-s1-19}。每一次战败都把意大利的事业向前推进一步，每一次战胜都使土耳其走向败亡；因为意大利是一个民族，而土耳其除了小亚细亚之外，并不是一个民族。通过法国大革命向世人宣告一个民族凭其自身而存在，这是法兰西的荣耀。别人效法我们，我们不应当引以为忤。民族原则正是我们的原则。可是，究竟什么是民族呢？为什么荷兰是一个民族，而[汉诺威或帕尔马大公国]{#g-qcn-s1-20}却不是一个民族？为什么当初创造法兰西的那一原则已经消失，法兰西却依然作为一个民族存续不坠？为什么拥有三种语言、两种宗教、三四个种族的瑞士是一个民族，而比如如此同质的托斯卡纳却不是一个民族？为什么奥地利是一个国家而不是一个民族？民族性原则与种族原则究竟有何区别？这些都是深思熟虑的头脑为了在思想上自洽而力求弄清的要点。世间万事固然难得靠这类推理去裁断；但严谨认真的人总愿在这些事务上注入几分理性，厘清肤浅之辈缠夹不清的种种混乱。',
        glosses: [
          {
            id: 'g-qcn-s1-19',
            anchor: '意大利因屡战屡败而实现统一，土耳其却因连战连胜而分崩离析',
            content:
              '意大利复兴运动中，撒丁-皮埃蒙特王国在 1848 年库斯托扎战役、1849 年诺瓦拉战役，以及 1866 年第三次独立战争的第二次库斯托扎陆战与利萨海战中屡败于奥地利，却先后借法奥战争（1859）与普奥战争（1866）收回伦巴第与威尼托，并于 1870 年完成统一；反之，奥斯曼帝国虽在克里米亚战争（1853—1856）中跻身战胜国同盟，并在巴尔干镇压战事及 1876 年对塞尔维亚战争中屡获军事胜利，却在 1856 至 1878 年柏林会议间相继丧失对罗马尼亚、塞尔维亚、黑山及自治保加利亚的统治。',
          },
          {
            id: 'g-qcn-s1-20',
            anchor: '汉诺威或帕尔马大公国',
            content:
              '两个在十九世纪中叶并入民族国家后未形成独立民族诉求的王朝邦国：**汉诺威王国**于 1837 年维多利亚女王即位时因萨利克法解除与英国的共主邦联，1866 年普奥战争后被普鲁士直接吞并改设行省；**帕尔马公国**（口语常与托斯卡纳大公国并提为大公国）长期由波旁-帕尔马支系统治，1860 年 3 月经全民公投并入撒丁王国。',
          },
        ],
      },
    ],
  },
];
