import type { BookSection } from '../../../types/book';

export const part1aSection: BookSection = {
  id: 'premiere-partie-1',
  roman: 'Première partie I',
  titleOriginal: 'Exorde et Première partie : L’homme physique dans l’état de nature',
  titleZh: '第一部分（上）：论题破题与自然人的体质禀赋',
  aiModel: 'Gemini-4-Carbon',
  epigraph: {
    quoteZh: '去认清神命你成为怎样的人，以及你在人类事务中被安置于何种位置。',
    authorZh: '佩尔西乌斯',
    sourceZh: '《讽刺诗集》第三首第 71—73 行',
  },
  blocks: [
    {
      id: 'di-p1a-p01',
      type: 'paragraph',
      num: '§ 01',
      fr: 'C’est de l’homme que j’ai à parler ; et la question que j’examine m’apprend que je vais parler à des hommes ; car on n’en propose point de semblables quand on craint d’honorer la vérité. Je défendrai donc avec confiance la cause de l’humanité devant les sages qui m’y invitent, et je ne serai pas mécontent de moi-même si je me rends digne de mon sujet et de mes juges.',
      zh: '[我要谈论的是人]{#g-di-p1a-01}，而我所探讨的这一问题告诉我，我即将对着真正的人发言；因为凡是畏惧尊崇真理的地方，是绝不会提出这类问题的。因此，我将满怀信心地在邀我作答的诸位哲人面前为人类的大业辩护；倘若我能不辱没我的论题与我的评判者，我便不会对自己感到不满。',
      glosses: [
        {
          id: 'g-di-p1a-01',
          anchor: '我要谈论的是人',
          content:
            '1755 年阿姆斯特丹初版除全书总扉页印有亚里士多德《政治学》拉丁译句外，在《献辞》《序言》及第戎学院征文题页之后、本篇总引（Exorde）正文开端之前，另置罗马斯多葛派讽刺诗人奥卢斯·佩尔西乌斯·弗拉库斯（Aulus Persius Flaccus，34—62，师从斯多葛派哲学家科尔努图斯）《讽刺诗集》第三首第 71—73 行作为正文卷首题词：**Quem te Deus esse / Jussit, et humanâ qua parte locatus es in re, / Disce**。原诗第 66—73 行训诫沉溺宴乐与功名的罗马贵族青年钻研斯多葛派道德哲学，省察人生的本分、财富的限度以及神在人类秩序中为每个人指定的位置。',
        },
      ],
    },
    {
      id: 'di-p1a-p02',
      type: 'paragraph',
      num: '§ 02',
      fr: 'Je conçois dans l’espèce humaine deux sortes d’inégalités : l’une, que j’appelle naturelle ou physique, parce qu’elle est établie par la nature, et qui consiste dans la différence des âges, de la santé, des forces du corps et des qualités de l’esprit ou de l’ame ; l’autre qu’on peut appeler inégalité morale ou politique parce qu’elle dépend d’une sorte de convention, et qu’elle est établie ou du moins autorisée par le consentement des hommes. Celle-ci consiste dans les différents privilèges dont quelques-uns jouissent au préjudice des autres, comme d’être plus riches, plus honorés, plus puissants qu’eux, ou même de s’en faire obéir.',
      zh: '我认为人类之中存在两种不平等：一种我称之为**自然的或生理的不平等**，因为它是由自然确立的，在于年龄、健康、体力以及心智或灵魂品质上的差异；另一种可以称为[道德的或政治的不平等]{#g-di-p1a-02}，因为它取决于某种约定，并且是由人们的同意所确立、或至少是由人们的同意所认可的。后者在于某一些人以损害另一些人为代价而享有的种种特权，例如比别人更富有、更受尊崇、更有权势，甚或迫使别人服从自己。',
      glosses: [
        {
          id: 'g-di-p1a-02',
          anchor: '道德的或政治的不平等',
          content:
            '法语 **inégalité morale ou politique**。在十七至十八世纪法语及近代自然法拉丁语传统中，**moral**（对应拉丁语 **moralis**，如普芬道夫《自然法与万民法》卷一第一章区分「自然实体」**entia physica** 与「道德实体」**entia moralia**，让·巴贝拉克法译本作 **êtres moraux**）并非指伦理品行的善恶，而是严格与 **physique**（自然生理禀赋）相对，指一切由人的自由意志、习俗（**mœurs**）、人为约定与社会制度所创设的身份、权利和关系。',
        },
      ],
    },
    {
      id: 'di-p1a-p03',
      type: 'paragraph',
      num: '§ 03',
      fr: 'On ne peut pas demander quelle est la source de l’inégalité naturelle, parce que la réponse se trouverait énoncée dans la simple définition du mot. On peut encore moins chercher s’il n’y aurait point quelque liaison essentielle entre les deux inégalités ; car ce serait demander en d’autres termes si ceux qui commandent valent nécessairement mieux que ceux qui obéissent, et si la force du corps ou de l’esprit, la sagesse ou la vertu, se trouvent toujours dans les mêmes individus en proportion de la puissance ou de la richesse : question bonne peut-être à agiter entre des esclaves entendus de leurs maîtres, mais qui ne convient pas à des hommes raisonnables et libres, qui cherchent la vérité.',
      zh: '人们无从追问自然的不平等源于何处，因为答案早已写在这一语词的简单定义之中。人们更不能去探求这两种不平等之间是否存在某种本质联系；因为换句话说，这就等于在追问[发号施令者是否必然优越于俯首听命者]{#g-di-p1a-03}，追问体力或心力、智慧或德行在同一些人身上是否总是同权势或财富成正比：这样的问题，或许适合让奴隶们在主人听得见的地方去争论，却不配由追求真理的理性而自由的人来探讨。',
      glosses: [
        {
          id: 'g-di-p1a-03',
          anchor: '发号施令者是否必然优越于俯首听命者',
          content:
            '此处隐括西方政治哲学史上的「自然奴隶制」论题：亚里士多德在《政治学》第一卷第五章（1254a—1255a）中主张，自然原本便造就了一部分在理性与灵魂禀赋上适宜统治的主人，以及另一部分仅具躯体劳作能力、天生适宜受统治的奴隶（**physei doulos**），尽管亚里士多德本人亦承认自然未必总能使自由人的灵魂与躯体相匹配。',
        },
      ],
    },
    {
      id: 'di-p1a-p04',
      type: 'paragraph',
      num: '§ 04',
      fr: 'De quoi s’agit-il donc précisément dans ce Discours ? De marquer dans le progrès des choses le moment où, le droit succédant à la violence, la nature fut soumise à la loi ; d’expliquer par quel enchaînement de prodiges le fort put se résoudre à servir le faible, et le peuple à acheter un repos en idée au prix d’une félicité réelle.',
      zh: '那么，本篇论文究竟要讨论什么呢？就是要标明在事物演进的历程中，**法权取代暴力、自然服从于法律**的那一时刻；就是要阐明究竟经过怎样一连串不可思议的奇变，强者竟会甘心效劳于弱者，而人民又竟会以真实的幸福为代价去换取观念中的安宁。',
    },
    {
      id: 'di-p1a-p05',
      type: 'paragraph',
      num: '§ 05',
      fr: 'Les philosophes qui ont examiné les fondements de la société ont tous senti la nécessité de remonter jusqu’à l’état de nature, mais aucun d’eux n’y est arrivé. Les uns n’ont point balancé à supposer à l’homme dans cet état la notion du juste et de l’injuste, sans se soucier de montrer qu’il dût avoir cette notion, ni même qu’elle lui fût utile. D’autres ont parlé du droit naturel que chacun a de conserver ce qui lui appartient, sans expliquer ce qu’ils entendaient par appartenir. D’autres, donnant d’abord au plus fort l’autorité sur le plus faible, ont aussitôt fait naître le gouvernement, sans songer au temps qui dut s’écouler avant que le sens des mots d’autorité et de gouvernement pût exister parmi les hommes. Enfin tous, parlant sans cesse de besoin, d’avidité, d’oppression, de désirs, et d’orgueil, ont transporté à l’état de nature des idées qu’ils avaient prises dans la société : ils parlaient de l’homme sauvage, et ils peignaient l’homme civil. Il n’est pas même venu dans l’esprit de la plupart des nôtres de douter que l’état de nature eût existé, tandis qu’il est évident, par la lecture des livres sacrés, que le premier homme, ayant reçu immédiatement de Dieu des lumières et des préceptes, n’était point lui-même dans cet état, et qu’en ajoutant aux écrits de Moïse la foi que leur doit tout philosophe chrétien, il faut nier que, même avant le déluge, les hommes se soient jamais trouvés dans le pur état de nature, à moins qu’ils n’y soient retombés par quelque événement extraordinaire : paradoxe fort embarrassant à défendre et tout-à-fait impossible à prouver.',
      zh: '凡是考察过社会基础的哲学家，全都感到了追溯至自然状态的必要，但他们当中却没有一个人真正抵达过那里。有些人毫不犹豫地假定处在这一状态中的人已经拥有公正与不公正的观念，却不去费心证明他必定拥有这种观念，甚或证明这种观念对他有用。另一些人谈论[每个人保卫自身所属之物的自然法权]{#g-di-p1a-04}，却并不解释他们所谓的「属于」究竟是什么意思。还有一些人[起初便把支配弱者的权威赋予强者，随即凭空生出政府]{#g-di-p1a-05}，却根本不去想一想，在「权威」与「政府」这两个词的含义能够存在于人间之前，必定先要流逝多么漫长的岁月。总之，所有这些人都在喋喋不休地谈论匮乏、贪婪、压迫、欲望与骄傲，把他们从社会中拾来的观念搬进了自然状态：**他们口中谈论的是野蛮人，笔下描绘的却是文明人。**我们这边的绝大多数哲学家甚至从未动念怀疑过自然状态是否真实存在过；然而只要读一读圣经便不难明白，最初的人既已直接从上帝那里领受了理智之光与诫命，他本人便根本不曾处在这一状态之中；倘若对[摩西的著作]{#g-di-p1a-06}抱持每一个基督教哲学家理应抱持的信念，那就必须否认哪怕在大洪水之前，人类曾有任何一刻处在纯粹自然状态之中——除非说他们是因某场异乎寻常的变故才重新跌回其中的：而这却是一个极难自圆其说、也绝对无从证实的奇谈。',
      glosses: [
        {
          id: 'g-di-p1a-04',
          anchor: '每个人保卫自身所属之物的自然法权',
          content:
            '前一句假定自然人已具「公正与不公正的观念」，指向格劳秀斯《战争与和平法》、普芬道夫《自然法与万民法》与布尔拉马基《自然法原理》等理性自然法学派将道德理性投射回自然状态的前提；本句则直接指向罗马法与近代自然法中的「各保其所有」（**suum cuique**）公设，尤以英国经验主义哲学家与近代自由主义政治思想奠基人约翰·洛克（John Locke，1632—1704；代表作《人类理解论》与《政府论（上下篇）》均于 1689 年底印行、扉页署 1690 年，即 1689/1690）为代表——洛克在《政府论（下篇）》（1689/1690）第二章第 4—6 节及第五章第 25—27 节中，直接预设自然状态中的个人对自身生命、自由与产业（**property**）享有天赋的保全权与排他占有权。',
        },
        {
          id: 'g-di-p1a-05',
          anchor: '起初便把支配弱者的权威赋予强者，随即凭空生出政府',
          content:
            '指向近代政治思想中两路将实力支配直接等同于统治权威（**autorité**）的学说：其一是霍布斯在《论公民》第一卷第十四节、第八卷第一节及《利维坦》第二十章中将自然状态里不可抗拒的强力（**potentia irresistibilis**）视为支配权的自然起源；其二是罗伯特·菲尔默《父权论》（1680）等父权王权论者，主张亚当对软弱后代的天然父权自始即构成君主政治政府。',
        },
        {
          id: 'g-di-p1a-06',
          anchor: '摩西的著作',
          content:
            '基督教与犹太教传统将《旧约》前五卷（《摩西五经》）归于摩西名下。据《创世记》第 1—11 章，亚当受造之初即由上帝直接赋予道德禁令（2:16—17）与命名万物的语言能力（2:19—20）；诺亚大洪水之前的早期人类已在从事农耕畜牧、建造城市、弹奏琴箫并锻造铜铁利器（4:17—22），从未处于孤立无语的「纯粹自然状态」。为调和《创世记》叙事与美洲等地无国家部落的存在，普芬道夫（《自然法与万民法》卷二第二章第二节）及若干护教学者曾假定大洪水或巴别塔变乱后部分散落人群丧失技艺而「跌回」野蛮状态。此外，巴黎索邦神学院刚于 1751 年谴责布封《自然史》第一卷的地球形成假说与摩西创世叙事相悖，迫使布封在 1753 年第四卷卷首刊布服从摩西圣典权威的声明。',
        },
      ],
    },
    {
      id: 'di-p1a-p06',
      type: 'paragraph',
      num: '§ 06',
      fr: 'Commençons donc par écarter tous les faits, car ils ne touchent point à la question. Il ne faut pas prendre les recherches dans lesquelles on peut entrer sur ce sujet pour des vérités historiques, mais seulement pour des raisonnements hypothétiques et conditionnels, plus propres à éclaircir la nature des choses qu’à en montrer la véritable origine, et semblables à ceux que font tous les jours nos physiciens sur la formation du monde. La religion nous ordonne de croire que Dieu lui-même ayant tiré les hommes de l’état de nature immédiatement après la création, ils sont inégaux parce qu’il a voulu qu’ils le fussent ; mais elle ne nous défend pas de former des conjectures tirées de la seule nature de l’homme et des êtres qui l’environnent, sur ce qu’aurait pu devenir le genre humain s’il fût resté abandonné à lui-même. Voilà ce qu’on me demande, et ce que je me propose d’examiner dans ce Discours. Mon sujet intéressant l’homme en général, je tâcherai de prendre un langage qui convienne à toutes les nations ; ou plutôt, oubliant les temps et les lieux pour ne songer qu’aux hommes à qui je parle, je me supposerai dans le lycée d’Athènes, répétant les leçons de mes maîtres, ayant les Platon et les Xénocrate pour juges, et le genre humain pour auditeur.',
      zh: '因此，首先让我们把一切事实撇在一边，因为它们毫不触及这一问题。我们在这个题目上所能展开的种种探究，绝不可当作历史真相来看待，而只能当作假定性的、有条件的推论；这类推论更适宜用来阐明事物的本性，而非揭示事物真实的起源，恰如[我们的物理学家每天就世界的形成所作的那类推论]{#g-di-p1a-07}一样。宗教命令我们相信，既然上帝亲自在创世之后立即将人类拔出了自然状态，那么人们之所以不平等，是因为上帝意欲使他们如此；但宗教却并不禁止我们单凭人的本性以及环绕于人四周的万物本性作出推测，去推想倘若人类当初一直处于自生自灭的境地，原本会演变成什么模样。这正是人们向我提出的问题，也是我拟在本篇论文中加以省察的问题。既然我的论题关乎普遍意义上的人，我便力求采用一种适合一切民族的语言；或者更确切地说，我将忘却时代与地域，只念及我向之发言的人们，设想自己[置身于雅典吕克昂学园之中，复述我诸位先师的教诲，以柏拉图与克塞诺克拉底之辈为评判者]{#g-di-p1a-08}，而以全人类为听众。',
      glosses: [
        {
          id: 'g-di-p1a-07',
          anchor: '我们的物理学家每天就世界的形成所作的那类推论',
          content:
            '悬置《创世记》记载的「神圣历史事实」而以自然发生假说阐明事物本性，直接承袭勒内·笛卡尔在《世界》（**Le Monde**，1633 年完稿、1664 年遗作刊行，第六章）、《谈谈方法》（1637，第五部分）及《哲学原理》（1644，第三部分第 44—45 节）中确立的经典方法论防线：笛卡尔声明自己全然尊奉上帝一次性创造成熟万物的神学教义，同时构建一套由物质与运动定律自行演化出「新世界」的假说模型，认为从种子推演生成远比仅描述成品更能洞明万物本性。十八世纪中叶，布封《自然史》第一卷《地球理论》（1749）与莫佩尔蒂《宇宙学试论》（1750）亦均援引这一「纯粹哲学假定」体例规避神学审查。',
        },
        {
          id: 'g-di-p1a-08',
          anchor: '置身于雅典吕克昂学园之中，复述我诸位先师的教诲，以柏拉图与克塞诺克拉底之辈为评判者',
          content:
            '吕克昂（古希腊语 **Lykeion**，法语 **Lycée**）本为雅典城东吕刻俄斯阿波罗圣林旁的体育场，苏格拉底曾常在此论辩（见柏拉图《欧绪德谟篇》271a），公元前 335 年亚里士多德在此创立逍遥学派；而柏拉图（前 427—前 347）及其弟子克塞诺克拉底（卡尔西顿的克塞诺克拉底，前 396—前 314，前 339—前 314 年任阿卡德米学园第三任掌门，在古希腊罗马传统中以刚正清廉著称，雅典法庭特许其无需宣誓即可作证，见第欧根尼·拉尔修《名哲言行录》卷四第七节及西塞罗《为巴尔布斯辩护》第 12 节）实属雅典城西北的阿卡德米学园（**Akadēmeia**）。十八世纪法语古典修辞常以 **Lycée** 泛指古希腊哲人公开讲学的最高殿堂，此处将亚里士多德讲学圣地与阿卡德米学园两代宗师合举，借前基督教时代的古典哲学法庭超越第戎地方学院与教权审查的局限。',
        },
      ],
    },
    {
      id: 'di-p1a-p07',
      type: 'paragraph',
      num: '§ 07',
      fr: 'Ô homme, de quelque contrée que tu sois, quelles que soient tes opinions, écoute ; voici ton histoire, telle que j’ai cru la lire, non dans les livres de tes semblables, qui sont menteurs, mais dans la nature, qui ne ment jamais. Tout ce qui sera d’elle sera vrai ; Il n’y aura de faux que ce que j’y aurai mêlé du mien sans le vouloir. Les temps dont je vais parler sont bien éloignés : combien tu as changé de ce que tu étais ! C’est, pour ainsi dire, la vie de ton espèce que je te vais décrire d’après les qualités que tu as reçues, que ton éducation et tes habitudes ont pu dépraver, mais qu’elles n’ont pu détruire. Il y a, je le sens, un âge auquel l’homme individuel voudrait s’arrêter : tu chercheras l’âge auquel tu désirerais que ton espèce se fût arrêtée. Mécontent de ton état présent par des raisons qui annoncent à ta postérité malheureuse de plus grands mécontentements encore, peut-être voudrais-tu pouvoir rétrograder ; et ce sentiment doit faire l’éloge de tes premiers aïeux, la critique de tes contemporains, et l’effroi de ceux qui auront le malheur de vivre après toi.',
      zh: '人啊，无论你来自哪片土地，无论你抱持何种见解，倾听吧：这就是你的历史，是我自以为读出的历史——不是从你那些满口谎言的同类所写的书本中读出的，而是从永不说谎的自然之中读出的。凡是出自自然的，必皆真实；其中若有虚假，只可能是我无意间掺入了自己的一己之见。我即将讲述的年代已十分遥远：**你同昔日的你相比，已经改变了多少啊！**我几乎可以说是在依照你当初禀受的那些品质，为你描绘你这一物种的一生；你的教育与习惯固然能够败坏这些品质，却终究无法将它们毁灭。我深感在个体的一生中，总有一个人愿驻足停留的年龄；而你也将去寻觅那个你但愿自己的物种本该驻足停留的时代。你因种种缘由对今日的处境心怀不满，而这些缘由更预示着你不幸的后代将承受深重得多的不满；或许你会巴望自己能够倒退回去；而这一心绪，理当成为对你远古先祖的礼赞、对你同时代人的针砭，以及对那些不幸生在你之后的人的惊惧。',
    },
    {
      id: 'di-p1a-div01',
      type: 'divider',
      zh: '',
    },
    {
      id: 'di-p1a-p08',
      type: 'paragraph',
      num: '§ 08',
      fr: 'Quelque important qu’il soit, pour bien juger de l’état naturel de l’homme, de le considérer dès son origine et de l’examiner, pour ainsi dire, dans le premier embryon de l’espèce, je ne suivrai point son organisation à travers ses développements successifs : je ne m’arrêterai pas à rechercher dans le système animal ce qu’il put être au commencement pour devenir enfin ce qu’il est. Je n’examinerai pas si, comme le pense Aristote, ses ongles allongés ne furent point d’abord des griffes crochues ; s’il n’était point velu comme un ours ; et si, marchant à quatre pieds (Note 3), ses regards dirigés vers la terre, et bornés à un horizon de quelques pas, ne marquaient point à la fois le caractère et les limites de ses idées. Je ne pourrais former sur ce sujet que des conjectures vagues et presque imaginaires. L’anatomie comparée a fait encore trop peu de progrès, les observations des naturalistes sont encore trop incertaines, pour qu’on puisse établir sur de pareils fondements la base d’un raisonnement solide : ainsi, sans avoir recours aux connaissances surnaturelles que nous avons sur ce point, et sans avoir égard aux changements qui ont dû survenir dans la conformation, tant intérieure qu’extérieure, de l’homme, à mesure qu’il appliquait ses membres à de nouveaux usages et qu’il se nourrissait de nouveaux aliments, je le supposerai conformé de tout temps comme je le vois aujourd’hui, marchant à deux pieds, se servant de ses mains comme nous faisons des nôtres, portant ses regards sur toute la nature, et mesurant des yeux la vaste étendue du ciel.',
      zh: '要妥善评判人的自然状态，从人的起源处加以考察，甚或可以说在这个物种最初的胚胎之中加以审视，固然关系重大；但我并不打算沿着他机体构造的历次演进一路追踪下去：我不会驻足于动物谱系之中，去探究他起初可能是什么模样，才终于变成今日这般模样。我不会去考察，他的长指甲起初是否[如亚里士多德所认为的那样曾是弯曲的利爪]{#g-di-p1a-09}；他当初是否浑身像熊一样长满毛发；以及他当初倘若四足行走，目光朝向地面、视野局限在几步之遥的范围内，这是否同时标示出了他观念的性质与界限。在这个题目上，我只能作出含糊不清、近乎臆想的揣测。比较解剖学至今进展甚微，博物学家们的观察也依然过于捉摸不定，人们还无法在这样的地基上确立稳固推理的根基：因此，我既不诉诸我们在这一点上所拥有的超自然知识，也不去管随着人把四肢用于新的用途、以新的食物果腹，他的内部与外部构造必定发生过怎样的变化；我权且假定他的形体构造向来便如我今日所见一般——双足直立行走，像我们一样使用双手，[将目光投向整个自然界，用双眼丈量广袤无垠的苍穹]{#g-di-p1a-10}。',
      glosses: [
        {
          id: 'g-di-p1a-09',
          anchor: '如亚里士多德所认为的那样曾是弯曲的利爪',
          content:
            '亚里士多德在《动物部分论》（**De partibus animalium**）第四卷第十章（687a—687b）与《动物志》第三卷第九章（517a—b）中详细比较过人手扁平指甲（**onyches**）与猛兽弯曲钩爪、蹄角之间的解剖同源性与功能差异。不过亚里士多德本人在该处持严格的目的论与物种固定论，反驳阿那克萨哥拉「人因有手而最聪慧」之说，论证自然正因人最具智慧才赋予人可执百器的双手（「工具的工具」，**organon pro organōn**）及护指扁甲，以别于兽类单一用途的钩爪，并未提出人指甲由钩爪演化而来的物种渐变假说；此处系凭记忆将亚里士多德的人甲兽爪同源比较与十八世纪中叶博物学界的物种形变讨论相嫁接。',
        },
        {
          id: 'g-di-p1a-10',
          anchor: '将目光投向整个自然界，用双眼丈量广袤无垠的苍穹',
          content:
            '化用古典拉丁文学颂扬人类直立姿态的经典母题：奥维德《变形记》第一卷第 84—86 行写道，「其余动物皆俯首凝视大地，神却赐予人昂扬的面庞，命他仰望苍穹，朝星辰举起直立的容颜」（**Pronaque cum spectent animalia cetera terram, / Os homini sublime dedit, caelumque videre / Iussit, et erectos ad sidera tollere vultus**）；西塞罗《论神性》第二卷第 140 节与《论法律》第一卷第 26 节亦有同类表述。',
        },
      ],
    },
    {
      id: 'di-p1a-p09',
      type: 'paragraph',
      num: '§ 09',
      fr: 'En dépouillant cet être ainsi constitué de tous les dons surnaturels qu’il a pu recevoir, et de toutes les facultés artificielles qu’il n’a pu acquérir que par de longs progrès ; en le considérant en un mot tel qu’il a dû sortir des mains de la nature, je vois un animal moins fort que les uns, moins agile que les autres, mais, à tout prendre, organisé le plus avantageusement de tous : je le vois se rassasiant sous un chêne, se désaltérant au premier ruisseau, trouvant son lit au pied du même arbre qui lui a fourni son repas ; et voilà ses besoins satisfaits.',
      zh: '倘若把这样一个构造定型的存在者身上所可能禀受的一切超自然恩赐统统剥去，再把他唯有历经漫长演进方能获得的种种人为能力尽数剔除，简言之，如其走出自然之手时本该具有的模样来端详他，我便看到这样一个动物：他不如某些动物强壮，不如另一些动物敏捷，但通盘衡量起来，他的机体构造却比一切动物都更为得天独厚。我看见他[在一棵橡树下果腹，在偶遇的第一条溪流边解渴]{#g-di-p1a-11}，就在为他提供餐食的同一棵树下寻得卧榻；于是，他的全部需要便都得到了满足。',
      glosses: [
        {
          id: 'g-di-p1a-11',
          anchor: '在一棵橡树下果腹，在偶遇的第一条溪流边解渴',
          content:
            '以橡子（**glandes**）充饥、以林间山泉解渴、席树根而卧，源自古希腊罗马文献描绘农耕出现前远古初民生活的传统原型，尤见于卢克莱修《物性论》第五卷第 937—965 行（记初民不事犁耕，专食橡树坠落的橡实与野果、俯饮山涧流水、夜宿林莽树荫之下）以及维吉尔《农事诗》第一卷第 7—8、147—148 行与奥维德《变形记》第一卷第 106 行。',
        },
      ],
    },
    {
      id: 'di-p1a-p10',
      type: 'paragraph',
      num: '§ 10',
      fr: 'La terre, abandonnée à sa fertilité naturelle (Note 4), et couverte de forêts immenses que la cognée ne mutila jamais, offre à chaque pas des magasins et des retraites aux animaux de toute espèce. Les hommes, dispersés parmi eux, observent, imitent leur industrie, et s’élèvent ainsi jusqu’à l’instinct des bêtes ; avec cet avantage que chaque espèce n’a que le sien propre, et que l’homme, n’en ayant peut-être aucun qui lui appartienne, se les approprie tous, se nourrit également de la plupart des aliments divers (Note 5) que les autres animaux se partagent, et trouve par conséquent sa subsistance plus aisément que ne peut faire aucun d’eux.',
      zh: '大地任凭其自然的丰饶自行生长，覆盖着从未遭斧斤摧残的莽莽森林，步步皆为形形色色的动物提供着粮仓与栖身之所。人们散居在百兽之间，观察并模仿它们的谋生本领，由此将自己提升到野兽本能的水准；而且人还占有一项优势：每一种动物都只具备专属于它自己的那种本能，而人或许没有任何一种专属于自身的本能，却能将一切本能化为己有，同样能以其他动物各自赖以为生的大多数不同食物果腹，因而也比任何一种动物都更容易觅得生计。',
    },
    {
      id: 'di-p1a-p11',
      type: 'paragraph',
      num: '§ 11',
      fr: 'Accoutumés dès l’enfance aux intempéries de l’air et à la rigueur des saisons, exercés à la fatigue, et forcés de défendre nus et sans armes leur vie et leur proie contre les autres bêtes féroces, ou de leur échapper à la course, les hommes se forment un tempérament robuste et presque inaltérable ; les enfants, apportant au monde l’excellente constitution de leurs pères et la fortifiant par les mêmes exercices qui l’ont produite, acquièrent ainsi toute la vigueur dont l’espèce humaine est capable. La nature en use précisément avec eux comme la loi de Sparte avec les enfants des citoyens ; elle rend forts et robustes ceux qui sont bien constitués, et fait périr tous les autres : différente en cela de nos sociétés, où l’état, en rendant les enfants onéreux aux pères, les tue indistinctement avant leur naissance.',
      zh: '人们自幼习惯于气候的变幻无常与四季的严酷，经受劳顿的磨砺，又被迫赤身空拳地抵御其他猛兽以保卫自己的性命和猎物，或是靠奔跑逃脱兽口，因而练就了强健而几乎不可动摇的体魄；孩子们带着父辈优良的体质降生于世，又借着造就了这种体质的同样锻炼加以巩固，由此获得了人类物种所能达到的全部精力。自然对待他们的方式，恰如[斯巴达的法律对待公民子女的做法]{#g-di-p1a-12}：她使天生体质优良者变得强壮结实，而让其余的人统统夭折；在这一点上，自然有别于我们的社会——在我们的社会里，国家使子女成了父辈沉重的负担，因而在他们出生之前便不加甄别地将他们扼杀了。',
      glosses: [
        {
          id: 'g-di-p1a-12',
          anchor: '斯巴达的法律对待公民子女的做法',
          content:
            '据普鲁塔克《希腊罗马名人传》之《莱库古传》第十六章第 1—2 节记载，斯巴达新生儿并不由生父自行决定是否抚养，而须抱至名为「列斯刻」（**Leschē**）的议事所，交由部族长老查验体格：凡肢体端正强健者，长老命其抚育并拨给九千份公民份地之一；凡天生孱弱畸形者，则认为其存活对自身与城邦皆无益处，命弃置于泰格托斯山（**Taygetos**）麓名为「阿波泰台」（**Apothetai**，意为弃置处）的深壑旁。获准抚养的婴儿以酒代水洗浴以试其禀赋，且不裹襁褓，自幼习惯赤足耐寒与粗茶淡饭。',
        },
      ],
    },
    {
      id: 'di-p1a-p12',
      type: 'paragraph',
      num: '§ 12',
      fr: 'Le corps de l’homme sauvage étant le seul instrument qu’il connaisse, il l’emploie à divers usages, dont, par le défaut d’exercice, les nôtres sont incapables, et c’est notre industrie qui nous ôte la force et l’agilité que la nécessité l’oblige d’acquérir. S’il avait eu une hache, son poignet romprait-il de si fortes branches ? S’il avait eu une fronde, lancerait-il de la main une pierre avec tant de roideur ? s’il avait eu une échelle, grimperait-il si légèrement sur un arbre ? s’il avait eu un cheval, serait-il si vite à la course ? Laissez à l’homme civilisé le temps de rassembler toutes ses machines autour de lui, on ne peut douter qu’il ne surmonte facilement l’homme sauvage : mais si vous voulez voir un combat plus inégal encore, mettez-les nus et désarmés vis-à-vis l’un de l’autre, et vous reconnaîtrez bientôt quel est l’avantage d’avoir sans cesse toutes ses forces à sa disposition, d’être toujours prêt à tout événement, et de se porter, pour ainsi dire, toujours tout entier avec soi (Note 6).',
      zh: '野蛮人的身体是他所知晓的唯一工具，他将这具身体用于种种不同的用途，而我们的身体由于缺乏锻炼，早已无力胜任；正是我们的巧艺，夺走了他在必然性逼迫下不得不练就的力量与敏捷。倘若他有一把斧头，他的手腕还能折断如此粗壮的树枝吗？倘若他有一具投石索，他还能徒手将石块掷得如此劲疾吗？倘若他有一架梯子，他还能如此轻捷地攀上大树吗？倘若他有一匹马，他奔跑起来还能如此迅捷吗？给文明人留出时间把他的种种器械都聚拢到身边，毫无疑问，他能轻易胜过野蛮人；但你若想见识一场实力更为悬殊的较量，不妨让他们赤身露体、手无寸铁地面对面站在一起，你很快便会认清，时刻能够调动自身的全部力量、随时准备好应对一切突发变故，并且[几乎可以说是时刻将完整的自己随身携带]{#g-di-p1a-13}，究竟具有何等优势。',
      glosses: [
        {
          id: 'g-di-p1a-13',
          anchor: '几乎可以说是时刻将完整的自己随身携带',
          content:
            '法语 **se porter, pour ainsi dire, toujours tout entier avec soi**，化用古希腊七贤之一普里耶涅的比阿斯（Bias）及麦加拉哲学家斯蒂尔波（Stilpo）在城破逃难时所说的著名格言「我的一切都随身带着」（拉丁语 **Omnia mea mecum porto**，见西塞罗《斯多葛派悖论》第一章第八节与塞涅卡《道德书简》第九封第 18—19 节），将古典哲人无需外物累赘的精神自足转用于自然人无需器械假借的躯体自足。',
        },
      ],
    },
    {
      id: 'di-p1a-p13',
      type: 'paragraph',
      num: '§ 13',
      fr: 'Hobbes prétend que l’homme est naturellement intrépide, et ne cherche qu’à attaquer et combattre. Un philosophe illustre pense, au contraire, et Cumberland et Puffendorf l’assurent aussi, que rien n’est si timide que l’homme dans l’état de nature, et qu’il est toujours tremblant et prêt à fuir au moindre bruit qui le frappe, au moindre mouvement qu’il aperçoit. Cela peut être ainsi pour les objets qu’il ne connaît pas ; et je ne doute point qu’il ne soit effrayé par tous les nouveaux spectacles qui s’offrent à lui toutes les fois qu’il ne peut distinguer le bien et le mal physiques qu’il en doit attendre, ni comparer ses forces avec les dangers qu’il a à courir ; circonstances rares dans l’état de nature, où toutes choses marchent d’une manière si uniforme, et où la face de la terre n’est point sujette à ces changements brusques et continuels qu’y causent les passions et l’inconstance des peuples réunis. Mais l’homme sauvage, vivant dispersé parmi les animaux, et se trouvant de bonne heure dans le cas de se mesurer avec eux, il en fait bientôt la comparaison ; et, sentant qu’il les surpasse plus en adresse qu’ils ne le surpassent en force, il apprend à ne les plus craindre. Mettez un ours ou un loup aux prises avec un sauvage robuste, agile, courageux, comme ils sont tous, armé de pierres et d’un bon bâton, et vous verrez que le péril sera tout au moins réciproque, et qu’après plusieurs expériences pareilles, les bêtes féroces, qui n’aiment point à s’attaquer l’une à l’autre, s’attaqueront peu volontiers à l’homme, qu’elles auront trouvé tout aussi féroce qu’elles. À l’égard des animaux qui ont réellement plus de force qu’il n’a d’adresse, il est vis-à-vis d’eux dans le cas des autres espèces plus faibles, qui ne laissent pas de subsister ; avec cet avantage pour l’homme que, non moins dispos qu’eux à la course, et trouvant sur les arbres un refuge presque assuré, il a partout le prendre et le laisser dans la rencontre, et le choix de la fuite ou du combat. Ajoutons qu’il ne paraît pas qu’aucun animal fasse naturellement la guerre à l’homme hors le cas de sa propre défense ou d’une extrême faim, ni témoigne contre lui de ces violentes antipathies qui semblent annoncer qu’une espèce est destinée par la nature à servir de pâture à l’autre.',
      zh: '[霍布斯]{#g-di-p1a-14}宣称人生性无所畏惧，一味只想进攻与搏斗。相反，[一位著名的哲学家]{#g-di-p1a-15}却认为——而且[坎伯兰]{#g-di-p1a-16}与[普芬道夫]{#g-di-p1a-17}也同样断定——没有任何东西比处在自然状态中的人更为胆怯，稍有一丝声响惊动他，稍有一点动静映入他眼帘，他便总是战战兢兢，随时准备逃窜。面对他所不认识的事物，情形或许确实如此；每当有崭新的景象呈现在他面前，只要他既分辨不出自己将从中遭遇生理上的利还是害，又无从拿自身的力量去衡量眼前的危险，我毫不怀疑他必定会感到惊恐；然而这类情形在自然状态中极为罕见，因为那里万事万物都沿着如此齐一的轨道运行，大地的面貌也绝不致遭受联合起来的人群因其激情与反复无常而造成的那些急剧而持续的变迁。可是野蛮人散居在百兽之间，很早便面临同它们较量的处境，他很快就会在彼此之间作出比较；一旦察觉自己在灵巧上胜过百兽的程度，远超百兽在力气上胜过自己的程度，他便学会了不再惧怕它们。试让一头熊或一匹狼同一个像所有野蛮人那样强健、敏捷而勇敢的野蛮人搏斗——他手里还握着石块和一根结实的木棒——你便会看到，危险至少是双方对等的；经过几次类似的较量之后，原本就不喜自相攻击的猛兽发现人竟同它们一样凶悍，也就绝不情愿再去袭击人了。至于那些力气确实大过人的灵巧的动物，人面对它们时的处境，与其他照样能够繁衍生息的较弱物种并无二致；何况人还占有一项优势：他奔跑起来毫不逊色于那些猛兽，又能随时在树上找到几乎万无一失的避难所，因而在遭遇时处处进退自如，既可选择逃走，亦可选择迎战。更何况，除了自卫或极度饥饿的情形之外，似乎没有任何一种动物天然会与人为敌，也没有任何一种动物对人流露出那种酷烈的天然恶感，仿佛预示着自然注定要让某一物种充当另一物种的口中之食。',
      glosses: [
        {
          id: 'g-di-p1a-14',
          anchor: '霍布斯',
          content:
            '托马斯·霍布斯（Thomas Hobbes，1588—1679），英国政治哲学家，著有《论公民》（**De Cive**，1642 年初版、1647 年增订，塞缪尔·索比埃 1649 年法译本为十八世纪法语世界主要通行底本）与《利维坦》（**Leviathan**，1651）。在《论公民》第一卷第 3—12 节及《利维坦》第十三章中，霍布斯虽把人类结成国家的动因归于彼此间的「相互恐惧」（**mutuus metus**），但同时断定自然状态中的人因竞争、猜忌与虚荣而普遍怀有互相加害的意志（**voluntas laedendi**）与先发制人的支配欲，致使自然状态沦为「一切人对一切人的战争」（**bellum omnium contra omnes**）；十八世纪法国哲人遂普遍将霍布斯概括为「自然好斗说」的代表。',
        },
        {
          id: 'g-di-p1a-15',
          anchor: '一位著名的哲学家',
          content:
            '指孟德斯鸠（夏尔-路易·德·塞孔达，孟德斯鸠男爵，1689—1755；1755 年 2 月本书在阿姆斯特丹付印期间刚于巴黎逝世）。孟德斯鸠在 1748 年出版的《论法的精神》第一卷第二章《论自然法》中直接反驳霍布斯的好斗假定，指出人在结成社会之前首先感受到的只是自身的极度软弱与怯懦，并以森林中发现的野人为证：「一切都令他们战栗，一切都令他们逃窜」（**tout les fait trembler, tout les fait fuir**）。',
        },
        {
          id: 'g-di-p1a-16',
          anchor: '坎伯兰',
          content:
            '理查德·坎伯兰（Richard Cumberland，1631—1718），英国哲学家、圣公会彼得伯勒主教。1672 年在伦敦出版《论自然法则》（**De legibus naturae disquisitio philosophica**，让·巴贝拉克 1744 年法译本《自然法则哲学论》通行于法语学界），专门系统驳斥霍布斯哲学，从人类孤立个体在生理上的脆弱无助与彼此依赖出发，论证普遍仁爱与互助合作而非相互攻击才是首要的自然法则。',
        },
        {
          id: 'g-di-p1a-17',
          anchor: '普芬道夫',
          content:
            '塞缪尔·冯·普芬道夫（Samuel von Pufendorf，1632—1694），德意志法学家、近代世俗自然法体系集大成者，历任海德堡大学与瑞典隆德大学自然法和万民法教授及瑞典、勃兰登堡宫廷史官。代表作《自然法与万民法》（**De jure naturae et gentium**，1672；次年节缩为《论人与公民的义务》；巴贝拉克 1706 年法译注释本为启蒙时代标准参考书）。在该书第二卷第一章第八节及第二章第二节中，普芬道夫以荒野独处之人的赤贫无助（**imbecillitas**）与闻风丧胆的怯懦为起点，推导出人类唯有靠「社会性」（**socialitas**）结群互助方能自存。',
        },
      ],
    },
    {
      id: 'di-p1a-p14',
      type: 'paragraph',
      num: '§ 14',
      fr: "Voilà sans doute les raisons pourquoi les nègres et les sauvages se mettent si peu en peine des bêtes féroces qu'ils peuvent rencontrer dans les bois. Les Caraïbes de Venezuela vivent entre autres à cet égard dans la plus profonde sécurité et sans le moindre inconvénient. Quoiqu’ils soient presque nus, dit François Corréal, ils ne laissent pas de s’exposer hardiment dans les bois, armés seulement de la flèche et de l’arc ; mais on n’a jamais ouï dire qu’aucun d’eux ait été dévoré des bêtes.",
      zh: '这无疑正是黑人与野蛮人为何几乎毫不担忧在林中可能遭遇猛兽的缘故。[委内瑞拉的加勒比人]{#g-di-p1a-18}在这方面尤其生活得安然无虞，毫无半点困扰。[弗朗索瓦·科雷亚尔]{#g-di-p1a-19}说道，尽管他们几乎赤身露体，却照样仅凭弓箭便大胆地深入森林，而且从未听说他们当中有谁被野兽吞食过。',
      glosses: [
        {
          id: 'g-di-p1a-18',
          anchor: '委内瑞拉的加勒比人',
          content:
            '指聚居于南美洲北部委内瑞拉沿岸、奥里诺科河流域及圭亚那一带的大陆加勒比语系原住民（卡里尼亚人，与小安的列斯群岛的岛屿加勒比人同源）。十七至十八世纪法国传教士与旅行文献常以加勒比人作为不设常备君长、散居热带雨林的美洲原住民典型。',
        },
        {
          id: 'g-di-p1a-19',
          anchor: '弗朗索瓦·科雷亚尔',
          content:
            '指 1722 年在阿姆斯特丹与巴黎直接以法文出版的两卷本《弗朗索瓦·科雷亚尔西印度游记》（**Voyages de François Coreal aux Indes Occidentales**），署名西班牙卡塔赫纳旅行家弗朗西斯科·科雷亚尔（号称生于 1648 年，1666—1697 年间游历西属美洲，1708 年卒）；本段引文出自该书第一部分第十一章论委内瑞拉省土著。后世文献学考明此书并无西班牙文原稿，实为书商据托马斯·盖奇、埃雷拉、莱特等多部真实美洲游记熔裁托名的汇编本，但孟德斯鸠、布封与十八世纪法国学界均将其视作可靠的亲历实录加以征引。',
        },
      ],
    },
    {
      id: 'di-p1a-p15',
      type: 'paragraph',
      num: '§ 15',
      fr: 'D’autres ennemis plus redoutables, et dont l’homme n’a pas les mêmes moyens de se défendre, sont les infirmités naturelles, l’enfance, la vieillesse, et les maladies de toute espèce ; tristes signes de notre faiblesse, dont les deux premiers sont communs à tous les animaux, et dont le dernier appartient principalement à l’homme vivant en société. J’observe même, au sujet de l’enfance, que la mère, portant partout son enfant avec elle, a beaucoup plus de facilité à le nourrir que n’ont les femelles de plusieurs animaux, qui sont forcées d’aller et venir sans cesse avec beaucoup de fatigue, d’un côté pour chercher leur pâture, et de l’autre, pour allaiter ou nourrir leurs petits. Il est vrai que, si la femme vient à périr, l’enfant risque fort de périr avec elle ; mais ce danger est commun à cent autres espèces dont les petits ne sont de long-temps en état d’aller chercher eux-mêmes leur nourriture ; et si l’enfance est plus longue parmi nous, la vie étant plus longue aussi, tout est encore à peu près égal en ce point (Note 7) ; quoiqu’il y ait sur la durée du premier âge, et sur le nombre des petits (Note 8), d’autres règles qui ne sont pas de mon sujet. Chez les vieillards, qui agissent et transpirent peu, le besoin d’aliments diminue avec la faculté d’y pourvoir ; et comme la vie sauvage éloigne d’eux la goutte et les rhumatismes, et que la vieillesse est de tous les maux celui que les secours humains peuvent le moins soulager, ils s’éteignent enfin, sans qu’on s’aperçoive qu’ils cessent d’être, et presque sans s’en apercevoir eux-mêmes.',
      zh: '还有另一些更为可怕、而人也无法用同样手段加以抵御的敌人，那便是自然的孱弱：幼年、衰老以及形形色色的疾病；这些都是我们软弱可怜的悲哀表征，其中前两项为一切动物所共有，最后一项则主要属于生活在社会中的人。就幼年而言，我甚至注意到，母亲无论走到哪里都能将孩子带在身边，因此她哺育孩子要比许多动物的雌兽容易得多——那些雌兽不得不疲惫不堪地来回奔波，一方面要为自己觅食，另一方面又要给幼崽哺乳或喂食。诚然，倘若妇人不幸丧生，孩子多半也会随之夭折；但这种危险乃上百种其他物种所共有的，它们的幼崽同样在很长时期内无力自行觅食；即便我们人类的幼年期更为漫长，由于我们的寿命也同样更长，在这一点上大体依然是均衡的——尽管关于幼年期的长短以及每胎幼崽的数目，另有一些不属于我论题范围的规律。至于老年人，他们活动少、出汗也少，对食物的需求便随着觅食能力的衰退而一同减少；又因为野蛮生活使他们免受痛风与风湿病的折磨，而衰老更是所有苦患之中最难靠人力救助加以缓解的一种，于是他们最终便悄然油尽灯枯，旁人察觉不到他们已不再存世，就连他们自己也几乎浑然不觉。',
    },
    {
      id: 'di-p1a-p16',
      type: 'paragraph',
      num: '§ 16',
      fr: "À l’égard des maladies, je ne répèterai point les vaines et fausses déclamations que font contre la médecine la plupart des gens en santé ; mais je demanderai s’il y a quelque observation solide de laquelle on puisse conclure que, dans les pays où cet art est le plus négligé, la vie moyenne de l’homme soit plus courte que dans ceux où il est cultivé avec le plus de soin. Et comment cela pourrait-il être, si nous nous donnons plus de maux que la médecine ne peut nous fournir de remèdes ? L’extrême inégalité dans la manière de vivre, l’excès d’oisiveté dans les uns, l’excès de travail dans les autres, la facilité d’irriter et de satisfaire nos appétits et notre sensualité, les aliments trop recherchés des riches, qui les nourrissent de sucs échauffants et les accablent d’indigestions, la mauvaise nourriture des pauvres, dont ils manquent même le plus souvent, et dont le défaut les porte à surcharger avidement leur estomac dans l’occasion, les veilles, les excès de toute espèce, les transports immodérés de toutes les passions, les fatigues et l’épuisement d’esprit, les chagrins et les peines sans nombre qu’on éprouve dans tous les états, et dont les âmes sont perpétuellement rongées : voilà les funestes garants que la plupart de nos maux sont notre propre ouvrage, et que nous les aurions presque tous évités en conservant la manière de vivre simple, uniforme, et solitaire, qui nous était prescrite par la nature. Si elle nous a destinés à être sains, j’ose presque assurer que l’état de réflexion est un état contre nature, et que l’homme qui médite est un animal dépravé. Quand on songe à la bonne constitution des sauvages, au moins de ceux que nous n’avons pas perdus avec nos liqueurs fortes ; quand on sait qu’ils ne connaissent presque d’autres maladies que les blessures et la vieillesse, on est très-porté à croire qu’on ferait aisément l’histoire des maladies humaines en suivant celle des sociétés civiles. C’est au moins l’avis de Platon, qui juge, sur certains remèdes employés ou approuvés par Podalyre et Macaon au siége de Troie, que diverses maladies que ces remèdes devaient exciter n’étaient point encore alors connues parmi les hommes ; et Celse rapporte que la diète, aujourd'hui si nécessaire, ne fut inventée que par Hippocrate.",
      zh: '至于疾病，我不打算重复大多数健康人对医学发出的那些空洞而虚妄的抨击；但我倒要追问：是否有任何确凿可靠的观察，能让人断定在最忽视医术的国度里，人的平均寿命竟比在最精心钻研医术的国度里更短？倘若我们给自己招致的病痛比医学所能提供的药物还要多，情况又怎会不是如此呢？生活方式上的极端悬殊，一部分人过度的游手好闲，另一部分人过度的劳役奔波，我们的食欲与感官享乐极易受到撩拨又极易得到满足，富人过于考究的珍馐美味——用种种燥热的汁液滋养他们，又使他们饱受消化不良之苦——穷人粗劣的饮食——他们甚至十有八九连粗食也匮乏，一旦有机会便因平日的饥馑而贪婪地暴饮暴食、撑坏肠胃——再加上熬夜、形形色色的纵欲无度、一切激情的狂热发作、心智的劳顿与枯竭，以及人们在各行各业中经受的数不清的忧烦与苦楚，时刻啃噬着人的灵魂：这便是不祥的明证，证明我们的大多数病痛都是我们自己一手造就的，证明我们倘若一直保持自然为我们规定的那种简朴、齐一而独处的生活方式，原本几乎可以避开这一切病痛。倘若自然注定要让我们保持健康，我几乎敢断言：**沉思的状态乃是一种违背自然的状态，而冥思苦想的人乃是一头堕落的动物。**每当人们想到野蛮人优良的体质——至少是那些还不曾被我们的烈酒毁掉的野蛮人——每当人们得知他们除了外伤与衰老之外几乎不知其他疾病为何物，便很容易相信，只要循着文明社会的历史一路追索，就能轻而易举地写出一部人类疾病史。这至少是柏拉图的看法：他根据[波达利里奥斯与玛卡翁在特洛伊围城战中所采用或认可的某些疗法]{#g-di-p1a-20}推断，这些疗法本会诱发的若干疾病在当时的人类当中还不为人所知；[塞尔苏斯也记载说，在今日如此不可或缺的节食摄生法，直到希波克拉底才被发明出来]{#g-di-p1a-21}。',
      glosses: [
        {
          id: 'g-di-p1a-20',
          anchor: '波达利里奥斯与玛卡翁在特洛伊围城战中所采用或认可的某些疗法',
          content:
            '波达利里奥斯（Podalirius）与玛卡翁（Machaon）是医神阿斯克勒庇俄斯的两个儿子，在《伊利亚特》（第二卷第 731—732 行）中随希腊联军出征特洛伊并兼任军医。柏拉图在《理想国》第三卷（405d—408a）中引述《伊利亚特》第十一卷（第 624—641 行）：玛卡翁负伤后，侍女与帕特罗克洛斯让他饮用拌入大麦粉、擦碎的山羊奶酪并佐以洋葱的普拉姆诺斯烈性红酒——这套极易助长燥热与体液郁积的饮食并未受到波达利里奥斯与玛卡翁的责难；苏格拉底由此推知，荷马时代的医术仅限于吮血敷药的外伤处置，而因懒散奢靡滋生的体液失调与慢性内科杂症在当时并不存在，直到后世塞林布里亚的赫罗狄库斯（Herodicus）才创立拖延残喘的慢性病调养术。',
        },
        {
          id: 'g-di-p1a-21',
          anchor: '塞尔苏斯也记载说，在今日如此不可或缺的节食摄生法，直到希波克拉底才被发明出来',
          content:
            '奥卢斯·科尔内利乌斯·塞尔苏斯（Aulus Cornelius Celsus，公元一世纪罗马百科全书学者）在《医学论》（**De medicina**）卷首序言（第 4—9 节）中梳理医学史：指出荷马笔下的古人风俗淳朴，医术仅治刀剑创伤而不治内科疾患；随着文雅学术、久坐不动与奢华习气兴起，慢性内科疾病方才蔓生，至科斯的希波克拉底（Hippocrates，约前 460—约前 370）始将医学与哲学分离，确立通过饮食起居节制（拉丁语 **victus**，希腊语 **diaita**，法语译作 **la diète**）调理疾病的临床摄生疗法，并与药物（**medicamenta**）、外科手术（**manus**）并列为古典医学三大门类。',
        },
      ],
    },
    {
      id: 'di-p1a-p17',
      type: 'paragraph',
      num: '§ 17',
      fr: 'Avec si peu de sources de maux, l’homme dans l’état de nature n’a donc guère besoin de remèdes, moins encore de médecins ; l’espèce humaine n’est point non plus à cet égard de pire condition que toutes les autres, et il est aisé de savoir des chasseurs si dans leurs courses ils trouvent beaucoup d’animaux infirmes. Plusieurs en trouvent qui ont reçu des blessures considérables très-bien cicatrisées, qui ont eu des os et même des membres rompus, et repris sans autre chirurgien que le temps, sans autre régime que leur vie ordinaire, et qui n’en sont pas moins parfaitement guéris pour n’avoir point été tourmentés d’incisions, empoisonnés de drogues, ni exténués de jeûnes. Enfin, quelque utile que puisse être parmi nous la médecine bien administrée, il est toujours certain que si le sauvage malade, abandonné à lui-même, n’a rien à espérer que de la nature, en revanche il n’a rien à craindre que de son mal ; ce qui rend souvent sa situation préférable à la nôtre.',
      zh: '既然病痛的根源如此寥寥，处在自然状态中的人便几乎用不着药物，更用不着医生；人类物种在这方面的处境也绝不比其他一切物种更糟，只要向猎人们打听一下他们在狩猎途中是否常遇到病弱残废的动物，便不难知晓底细。许多猎人都曾发现过受过重伤却愈合得极好的动物，它们曾摔断骨头甚或折断肢体，却除了时间之外别无外科医生，除了日常起居之外别无疗养食谱，不曾受过开刀切割的折磨、不曾中过汤药的毒害、也不曾被禁食饿得精疲力竭，却照样痊愈如初。总之，即便施行得当的医术在我们当中再怎么有益，有一点却始终确定无疑：生了病的野蛮人虽孤立无援，除了指望自然之外别无所恃，但反过来，他除了自己的病症之外也别无所惧；这往往使他的处境反倒优于我们。',
    },
    {
      id: 'di-p1a-p18',
      type: 'paragraph',
      num: '§ 18',
      fr: 'Gardons-nous donc de confondre l’homme sauvage avec les hommes que nous avons sous les yeux. La nature traite tous les animaux abandonnés à ses soins avec une prédilection qui semble montrer combien elle est jalouse de ce droit. Le cheval, le chat, le taureau, l’âne même, ont la plupart une taille plus haute, tous une constitution plus robuste, plus de vigueur, de force, et de courage, dans les forêts que dans nos maisons : ils perdent la moitié de ces avantages en devenant domestiques, et l’on dirait que tous nos soins à bien traiter et nourrir ces animaux n’aboutissent qu’à les abâtardir. Il en est ainsi de l’homme même : en devenant sociable et esclave il devient faible, craintif, rampant ; et sa manière de vivre molle et efféminée achève d’énerver à la fois sa force et son courage. Ajoutons qu’entre les conditions sauvage et domestique la différence d’homme à homme doit être plus grande encore que celle de bête à bête : car l’animal et l’homme ayant été traités également par la nature, toutes les commodités que l’homme se donne de plus qu’aux animaux qu’il apprivoise sont autant de causes particulières qui le font dégénérer plus sensiblement.',
      zh: '因此，我们切不可把野蛮人同我们眼前的这些人混为一谈。自然对一切托付给她照管的动物都怀有一种偏爱，似乎意在表明她何等珍视并独占这一权利。马、猫、公牛，乃至驴子，在森林中时大都身躯更为高大，无一不体质更为强健，精力、力量与胆气也更为充沛，远非饲养在我们屋舍里时可比：一旦沦为家畜，它们便丧失了这一半的优势，仿佛我们悉心照料和喂养这些动物的全部心血，到头来只不过使它们退化变种。人本身也是如此：**当他变得合群而沦为奴隶时，他也就变得软弱、怯懦、卑躬屈膝；他那娇气而柔靡的生活方式，更把他的力量与勇气一并消磨殆尽。**更何况，野蛮状态与驯养状态之间，人与人的差距必定比兽与兽的差距还要悬殊：因为自然原本一视同仁地对待动物与人，而人在自己驯化的动物之外为自身额外添置的一切安逸享受，全都是使他退化得尤为显著的特殊根源。',
    },
    {
      id: 'di-p1a-p19',
      type: 'paragraph',
      num: '§ 19',
      fr: 'Ce n’est donc pas un si grand malheur à ces premiers hommes, ni surtout un si grand obstacle à leur conservation, que la nudité, le défaut d’habitation, et la privation de toutes ces inutilités que nous croyons si nécessaires. S’ils n’ont pas la peau velue, ils n’en ont aucun besoin dans les pays chauds ; et ils savent bientôt, dans les pays froids, s’approprier celles des bêtes qu’ils ont vaincues : s’ils n’ont que deux pieds pour courir, ils ont deux bras pour pourvoir à leur défense et à leurs besoins. Leurs enfants marchent peut-être tard et avec peine, mais les mères les portent avec facilité ; avantage qui manque aux autres espèces, où la mère, étant poursuivie, se voit contrainte d’abandonner ses petits ou de régler son pas sur le leur[1]. Enfin, à moins de supposer ces concours singuliers et fortuits de circonstances dont je parlerai dans la suite, et qui pouvaient fort bien ne jamais arriver, il est clair, en tout état de cause, que le premier qui se fit des habits ou un logement se donna en cela des choses peu nécessaires, puisqu’il s’en était passé jusqu’alors, et qu’on ne voit pas pourquoi il n’eût pu supporter, homme fait, un genre de vie qu’il supportait dès son enfance.',
      zh: '因此，对于最初的那些人来说，赤身露体、没有居所，以及缺乏我们自以为不可或缺的一切无用之物，既算不上多大的不幸，尤其算不上妨碍他们自我保存的莫大障碍。他们即便没有长满毛发的皮肤，在炎热地带也根本用不着它；而在寒冷地带，他们很快便懂得把被自己制服的野兽的毛皮据为己用。他们虽然只有两条腿用来奔跑，却有两条手臂用来防卫自身并供给所需。他们的孩子或许学步较晚且步履艰难，但母亲们却能轻而易举地抱着孩子行走；其他物种却缺乏这一优势，在那里，[母兽一旦遭到追逐，不是被迫抛弃幼崽，就是不得不迁就幼崽的步子]{#g-di-p1a-22}[^fn-di-p1-1]。总之，除非假定出现了我将在下文谈到的那些奇特而偶然的机缘巧合——而那些巧合原本大有可能永远不会发生——否则无论如何都显而易见：第一个给自己制作衣服或建造居所的人，不过是在给自己添置大可不必之物，因为在此之前他一直没有这些东西也照样过活，人们实在看不出，他自幼便能承受的生活方式，为何到了成年反倒承受不了。',
      authorNotes: [
        {
          id: 'fn-di-p1-1',
          fr: "Il peut y avoir à ceci quelques exceptions : celle, par exemple, de cet animal de la province de Nicaraga, qui ressemble à un renard, qui a les pieds comme les mains d'un homme, et qui, selon Corréal, a sous le ventre un sac où la mère met ses petits lorsqu’elle est obligée de fuir. C'est sans doute le même animal qu'on appelle tlaquatzin au Mexique, et à la femelle duquel Laët donne un semblable sac pour le même usage.",
          zh: '这一点或许也有若干例外：例如尼加拉瓜省那种形似狐狸、足爪如同人手的动物，据科雷亚尔记载，其腹下生有一囊，母兽被迫逃遁时便将幼崽装入囊中。这无疑就是墨西哥人称为特拉夸津兽的那种动物，莱特也曾记载其雌兽生有类似的腹囊，以供同样的用途。',
        },
      ],
      glosses: [
        {
          id: 'g-di-p1a-22',
          anchor: '母兽一旦遭到追逐，不是被迫抛弃幼崽，就是不得不迁就幼崽的步子',
          content:
            '本句页底附有全书正文除卷末十九则长篇附注之外唯一一条页脚原注。原注所引「科雷亚尔」见 1722 年法文本《弗朗索瓦·科雷亚尔西印度游记》第一部分第六章论尼加拉瓜省物产；所引「莱特」指佛兰德地理学家、荷兰西印度公司董事约翰内斯·德·莱特（Johannes de Laet，1581—1649），他在《新世界志》（1633 年拉丁文本 **Novus Orbis**；1640 年莱顿法译本 **L’Histoire du Nouveau Monde**，第五卷第五章，据西班牙御医弗朗西斯科·埃尔南德斯墨西哥博物手稿编纂）中记述了墨西哥的「特拉夸津兽」（古典纳瓦特尔语 **tlacuatzin**，现代墨西哥西班牙语作 **tlacuache**），即美洲负鼠（**Didelphis marsupialis** 与 **Didelphis virginiana**）——美洲大陆原生有袋目哺乳动物，后足拇趾可如人手对握，雌兽腹部育儿袋可供携幼逃生。',
        },
      ],
    },
    {
      id: 'di-p1a-p20',
      type: 'paragraph',
      num: '§ 20',
      fr: 'Seul, oisif, et toujours voisin du danger, l’homme sauvage doit aimer à dormir, et avoir le sommeil léger, comme les animaux, qui, pensant peu, dorment, pour ainsi dire, tout le temps qu’ils ne pensent point. Sa propre conservation faisant presque son unique soin, ses facultés les plus exercées doivent être celles qui ont pour objet principal l’attaque et la défense, soit pour subjuguer sa proie, soit pour se garantir d’être celle d’un autre animal ; au contraire, les organes qui ne se perfectionnent que par la mollesse et la sensualité doivent rester dans un état de grossièreté qui exclut en lui toute espèce de délicatesse ; et ses sens se trouvant partagés sur ce point, il aura le toucher et le goût d’une rudesse extrême, la vue, l’ouïe et l’odorat, de la plus grande subtilité. Tel est l’état animal en général, et c’est aussi, selon le rapport des voyageurs, celui de la plupart des peuples sauvages. Ainsi il ne faut point s’étonner que les Hottentots du cap de Bonne-Espérance découvrent à la simple vue des vaisseaux en haute mer d’aussi loin que les Hollandais avec des lunettes ; ni que les sauvages de l’Amérique sentissent les Espagnols à la piste comme auraient pu faire les meilleurs chiens ; ni que toutes ces nations barbares supportent sans peine leur nudité, aiguisent leur goût à force de piment, et boivent les liqueurs européennes comme de l’eau.',
      zh: '野蛮人独来独往、闲散无事，却又时刻毗邻危险，因此他必定嗜睡，而且睡眠极浅，一如那些极少思考的动物——几乎可以说，它们凡是不思考的时候便都在睡觉。既然自我保存几乎是他唯一的挂虑，他最常得到锻炼的能力，就必定是那些主要以进攻和防卫为目的的能力，不是为了制服自己的猎物，就是为了防止自己沦为别的动物的猎物；相反，那些唯有靠安逸享乐与感官纵欲才能日趋精微的器官，则必定停留在粗疏迟钝的状态，在他身上绝无任何纤巧细腻可言；因此他的诸般感官在这一点上便分道扬镳：他的触觉与味觉必定粗糙到了极点，他的视觉、听觉与嗅觉却敏锐到了极点。这便是动物界的一般状态，而且据旅行家们报告，大多数野蛮民族的状态也同样如此。因此，[好望角的霍屯督人单凭肉眼便能望见远海上的船只，其视距之远竟不亚于手持望远镜的荷兰人]{#g-di-p1a-23}；[美洲的野蛮人能像最出色的猎犬那样凭气味追踪西班牙人的足迹]{#g-di-p1a-24}；所有这些蛮族都能毫不费力地忍受赤身露体，靠大量辣椒来刺激味觉，喝起欧洲烈酒来就像喝水一样——这一切便都毫不令人惊奇了。',
      glosses: [
        {
          id: 'g-di-p1a-23',
          anchor: '好望角的霍屯督人单凭肉眼便能望见远海上的船只，其视距之远竟不亚于手持望远镜的荷兰人',
          content:
            '「霍屯督人」（**Hottentots**）是十七世纪荷属东印度公司开普殖民者对南部非洲好望角原住民科伊科伊人（Khoikhoi）所起的殖民外名。此处远海裸眼视力之记载，源出德意志天文学家与民族志学者彼得·科尔本（Peter Kolben，亦作 Kolb，1675—1726；1705—1713 年居留好望角观测天文并任斯泰伦博斯殖民区秘书）所著德文《今日好望角》（**Caput Bonae Spei Hodiernum**，1719 年纽伦堡版；瑞士学者让·贝尔特朗编译为三卷本法文《好望角志》**Description du cap de Bonne-Espérance**，1741 年阿姆斯特丹版，第一卷第十三章），后亦转引于法国作家安托万·弗朗索瓦·普雷沃神父（Antoine François Prévost，1697—1763）自 1746 年起在巴黎主持编译的《游记总汇》（**Histoire générale des voyages**）第五卷（1748）及布封《自然史》第三卷《论人类物种中的变种》（1749）。',
        },
        {
          id: 'g-di-p1a-24',
          anchor: '美洲的野蛮人能像最出色的猎犬那样凭气味追踪西班牙人的足迹',
          content:
            '连同后文「靠大量辣椒刺激味觉」及「豪饮欧洲烈酒如水」的记述，一并源自法国多明我会传教士让-巴蒂斯特·杜特尔特神父（Jean-Baptiste Du Tertre，1610—1687；1640 年起赴法属安的列斯群岛传教并考察岛屿博物与原住民风俗凡十八载）所著四卷本《安的列斯群岛通史》（**Histoire générale des Antilles habitées par les François**，1667—1671 年巴黎版，第二卷第七篇第一章）对加勒比人的观察，经布封《自然史》第三卷《论嗅觉》（1749）摘要引述：该书记载当地加勒比人嗅觉敏锐如猎犬，能沿林间小径单凭气味辨别走过的是西班牙人、法兰西人还是黑人，日常饮食嗜食极辣的番椒（**piment**），饮用欧洲白兰地烈酒亦毫无难色。',
        },
      ],
    },
    {
      id: 'di-p1a-p21',
      type: 'paragraph',
      num: '§ 21',
      fr: 'Je n’ai considéré jusqu’ici que l’homme physique ; tâchons de le regarder maintenant par le côté métaphysique et moral.',
      zh: '直到此处，我所考察的还只是生理层面的人；现在，让我们试着从[形而上学与道德的侧面]{#g-di-p1a-25}来端详他吧。',
      glosses: [
        {
          id: 'g-di-p1a-25',
          anchor: '形而上学与道德的侧面',
          content:
            '法语 **le côté métaphysique et moral**。在十八世纪法国启蒙哲学语汇中（如让·达朗贝尔 1751 年《百科全书序论》、孔狄亚克《人类知识起源论》及布封《自然史》之《论人的本性》），「形而上学」（**métaphysique**）并非指经院哲学的超验本体论，而是指沿袭洛克传统的心智能力学说（自由意志、观念与语言的生成机制）；「道德」（**moral**）则指人的情感、欲求与非纯生理层面的精神活动，二者合起来与前文探讨解剖构造、营养与五官知觉的「生理人」（**l’homme physique**）相对。',
        },
      ],
    },
  ],
};
