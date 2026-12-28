import type { BookSection } from '../../../types/book';

export const servitudePart1Sections: BookSection[] = [
  {
    id: 'contre-le-maitre-unique',
    roman: 'I',
    titleOriginal: 'Contre le maître unique : l’énigme de la servitude et le colosse sans base',
    titleZh: '驳「唯奉一主」：千万人屈从一夫之谜与抽去底座的巨像',
    aiModel: 'Gemini-4-Carbon',
    blocks: [
      {
        id: 'sv-s1-b01',
        type: 'verse',
        num: '§ 01',
        fr: 'D’avoir plusieurs seigneurs aucun bien je n’y voi :\nQu’un, sans plus, soit le maître et qu’un seul soit le roi,',
        zh: '多主并立，我未见有何益处：\n但教一人为主，[唯奉一君为王]{#g-sv-s1-01}，',
        glosses: [
          {
            id: 'g-sv-s1-01',
            anchor: '唯奉一君为王',
            content:
              '由拉博埃西自译自荷马《伊利亚特》第 2 卷第 204—205 行（**Οὐκ ἀγαθὸν πολυκοιρανίη· εἷς κοίρανος ἔστω, εἷς βασιλεύς**）。特洛伊城下阿伽门农试探军心引发阿开亚士兵争相奔向船只准备返航，奥德修斯（拉丁传统称尤利西斯）持阿伽门农祖传王杖痛斥并棒打平民士兵，引用此语弹压哗变。亚里士多德《形而上学》第 12 卷末句曾征引此诗论证宇宙唯有一最高本原，文艺复兴时期君主绝对主义法学家亦常奉此句为「一君统御」的古典格言。',
          },
        ],
      },
      {
        id: 'sv-s1-b02',
        type: 'paragraph',
        num: '§ 02',
        fr: 'ce disait Ulysse en Homère, parlant en public. S’il n’eût rien plus dit, sinon',
        zh: '荷马史诗中的尤利西斯当众演说时曾这样讲道。倘若他只说到',
      },
      {
        id: 'sv-s1-b03',
        type: 'verse',
        num: '§ 03',
        fr: 'D’avoir plusieurs seigneurs aucun bien je n’y voi…',
        zh: '多主并立，我未见有何益处……',
      },
      {
        id: 'sv-s1-b04',
        type: 'paragraph',
        num: '§ 04',
        fr: 'c’était autant bien dit que rien plus ; mais, au lieu que, pour le raisonner, il fallait dire que la domination de plusieurs ne pouvait être bonne, puisque la puissance d’un seul, dès lors qu’il prend ce titre de maître, est dure et déraisonnable, il est allé ajouter, tout au rebours,',
        zh: '便就此打住，那真是再恰当不过的至言；然而，若按道理推究，本该说既然[独夫一人]{#g-sv-s1-02}的权势一旦僭取「主人」的名号便已苛酷而悖理，众多主子的支配自然更无良善可言，他却偏偏反其道而行之，添上了后半句：',
        glosses: [
          {
            id: 'g-sv-s1-02',
            anchor: '独夫一人',
            content:
              '原文作 **un seul**（「单独一人」）。拉博埃西为本篇自拟原题为《论自愿奴役》（**Discours de la servitude volontaire**）；据米歇尔·德·蒙田《随笔集》第一卷第 28 章《论友谊》记载，1574 至 1576 年间胡格诺派新教徒刊印此文讨伐瓦卢瓦王室时，未悉原题，遂紧扣贯穿全篇的核心标靶 **un seul** 将其改题为 **Le Contr’un**（《反一夫论》或《讨独夫论》）。',
          },
        ],
      },
      {
        id: 'sv-s1-b05',
        type: 'verse',
        num: '§ 05',
        fr: 'Qu’un, sans plus, soit le maître, et qu’un seul soit le roi.',
        zh: '但教一人为主，唯奉一君为王。',
      },
      {
        id: 'sv-s1-b06',
        type: 'paragraph',
        num: '§ 06',
        fr: 'Il en faudrait, d’aventure, excuser Ulysse, auquel, possible, lors était besoin d’user de ce langage pour apaiser la révolte de l’armée ; conformant, je crois, son propos plus au temps qu’à la vérité. Mais, à parler à bon escient, c’est un extrême malheur d’être sujet à un maître, duquel on ne se peut jamais assurer qu’il soit bon, puisqu’il est toujours en sa puissance d’être mauvais quand il voudra ; et d’avoir plusieurs maîtres, c’est, autant qu’on en a, autant de fois être extrêmement malheureux. Si ne veux-je pas, pour cette heure, débattre cette question tant pourmenée, si les autres façons de république sont meilleures que la monarchie, encore voudrais-je savoir, avant que mettre en doute quel rang la monarchie doit avoir entre les républiques, si elle en y doit avoir aucun, pour ce qu’il est malaisé de croire qu’il y ait rien de public en ce gouvernement, où tout est à un. Mais cette question est réservée pour un autre temps, et demanderait bien son traité à part, ou plutôt amènerait quant et soi toutes les disputes politiques.',
        zh: '这话或许也该体谅尤利西斯，当时为了平息军中哗变，他大约不得不采用这般言辞；依我看，他这番话是迁就时势多于顺从真理。但平心而论，受制于一个主人乃是莫大的不幸，因为你永远无法确信他会行善，只要他愿意，他手中随时握有作恶的权力；而头顶有好几个主人，便是你有多少个主人，就承受多少重莫大的不幸。眼下我并不打算争辩那个被反复讨论的老问题，即其他形态的共和国是否优于君主制；不过，在探讨君主制究竟应当在各类共和国中排在何等名次之前，我倒很想先弄明白它究竟该不该在其中占有一席之地，因为[在一个万事万物悉归一人所有的政府里，实在难以相信还会有什么公共可言]{#g-sv-s1-03}。但这道难题且留待他日，它尽可单作一篇专论，或者不如说，势必会连带引出一切政治争讼。',
        glosses: [
          {
            id: 'g-sv-s1-03',
            anchor: '在一个万事万物悉归一人所有的政府里，实在难以相信还会有什么公共可言',
            content:
              '16 世纪法语中的 **république** 直接承袭拉丁语 **res publica**（「公共事务」或「属于人民的公产」），泛指一切合法政体（如让·博丹 1576 年《国家六论》法文原题即 **Les Six Livres de la République**），还未专指废除君主后的共和制。拉博埃西在此拆解该词的拉丁词源：西塞罗《论共和国》（第 1 卷第 25 节、第 3 卷第 31 节）界定 **res publica** 即 **res populi**（人民之物），一旦全部权柄与财产归一人私据，名义上的「政体」便丧失了任何 **public**（公共性）而不再成其为 **république**。',
          },
        ],
      },
      {
        id: 'sv-s1-b07',
        type: 'paragraph',
        num: '§ 07',
        fr: 'Pour ce coup, je ne voudrais sinon entendre comme il se peut faire que tant d’hommes, tant de bourgs, tant de villes, tant de nations endurent quelquefois un tyran seul, qui n’a puissance que celle qu’ils lui donnent ; qui n’a pouvoir de leur nuire, sinon qu’ils ont pouvoir de l’endurer ; qui ne saurait leur faire mal aucun, sinon lorsqu’ils aiment mieux le souffrir que lui contredire. Grand’chose certes, et toutefois si commune qu’il s’en faut de tant plus douloir et moins s’ébahir voir un million de millions d’hommes servir misérablement, ayant le col sous le joug, non pas contraints par une plus grande force, mais aucunement (ce semble) enchantés et charmés par le nom seul d’un, duquel ils ne doivent ni craindre la puissance, puisqu’il est seul, ni aimer les qualités, puisqu’il est en leur endroit inhumain et sauvage. La faiblesse d’entre nous hommes est telle, qu’il faut souvent que nous obéissions à la force, il est besoin de temporiser, nous ne pouvons pas toujours être les plus forts. Donc, si une nation est contrainte par la force de la guerre de servir à un, comme la cité d’Athènes aux trente tyrans, il ne se faut pas ébahir qu’elle serve, mais se plaindre de l’accident ; ou bien plutôt ne s’ébahir ni ne s’en plaindre, mais porter le mal patiemment et se réserver à l’avenir à meilleure fortune.',
        zh: '这一次，我只想弄明白：何以竟会有那么多的人、那么多的市镇、那么多的城邑、那么多的邦国，有时竟会忍受一个孤家寡人的僭主？须知**他除了他们赋予他的权势之外毫无权势；除了他们甘愿忍受的限度之外毫无加害他们的能力；除非他们宁肯吃苦受难也不愿出言违逆，否则他根本无法对他们施加分毫恶行。**这诚然是一桩咄咄怪事，却又如此司空见惯，以致当你目睹千千万万的人悲惨地为奴、引颈受轭——并非受制于某种更强大的武力，倒仿佛在某种程度上[单单被一个人的名号施了蛊惑与魔咒]{#g-sv-s1-04}，而这个人既不值得他们畏惧其权势（因为他不过孤身一人），也不值得他们爱慕其品格（因为他对他们残忍不仁、野蛮暴戾）——你只会愈发悲痛，反倒无暇惊诧了。我们凡人之间的软弱确乎如此：我们常常不得不屈从于武力，不得不委曲求全、等待时机，我们不可能永远做最强者。因此，倘若一个邦国是被战争的武力迫使着去侍奉一人，好比[雅典城之屈从于三十僭主]{#g-sv-s1-05}，那么它沦为奴仆并不足怪，只消哀叹这场横祸便是；或者更不如说，既不必惊诧也不必怨叹，而应耐着性子承受灾祸，留待日后时来运转。',
        glosses: [
          {
            id: 'g-sv-s1-04',
            anchor: '单单被一个人的名号施了蛊惑与魔咒',
            content:
              '原文作 **enchantés et charmés par le nom seul d’un**。法语动词 **enchanter**（源自拉丁语 **incantare**，「吟诵咒语」）与 **charmer**（源自拉丁语 **carmen**，「巫咒、符咒歌谣」）在 16 世纪均保留强烈的巫术与催眠本义，还未弱化为近代法语中「令人愉悦、富有魅力」的日常修辞。自此句以下的一大段文字，在 1574 年匿名胡格诺派政论集《法兰西人及其邻邦的晨钟》（**Le Réveille-matin des François**）第二篇对话中首次被摘录刊行。',
          },
          {
            id: 'g-sv-s1-05',
            anchor: '雅典城之屈从于三十僭主',
            content:
              '公元前 404 年伯罗奔尼撒战争结束，雅典遭斯巴达海军统帅吕山德围困投降，被迫拆毁长墙并废除民主政制。在斯巴达驻军武力挟持下，以克里提亚斯与塞拉门尼为首的三十名寡头执掌雅典政权，在短短八个月内不经审判处决约一千五百名公民并大肆没收家产，史称「三十僭主」（**οἱ Τριάκοντα**）。',
          },
        ],
      },
      {
        id: 'sv-s1-b08',
        type: 'paragraph',
        num: '§ 08',
        fr: 'Notre nature est ainsi, que les communs devoirs de l’amitié l’emportent une bonne partie du cours de notre vie ; il est raisonnable d’aimer la vertu, d’estimer les beaux faits, de reconnaître le bien d’où l’on l’a reçu, et diminuer souvent de notre aise pour augmenter l’honneur et avantage de celui qu’on aime et qui le mérite. Ainsi donc, si les habitants d’un pays ont trouvé quelque grand personnage qui leur ait montré par épreuve une grande prévoyance pour les garder, une grande hardiesse pour les défendre, un grand soin pour les gouverner ; si, de là en avant, ils s’apprivoisent de lui obéir et s’en fier tant que de lui donner quelques avantages, je ne sais si ce serait sagesse, de tant qu’on l’ôte de là où il faisait bien, pour l’avancer en lieu où il pourra mal faire ; mais certes, si ne pourrait-il faillir d’y avoir de la bonté, de ne craindre point mal de celui duquel on n’a reçu que bien.',
        zh: '我们的天性本是如此：[友情的寻常本分]{#g-sv-s1-06}占据了我们一生中很大一部分光阴；热爱美德、敬重高尚功业、对施恩于己者知恩图报，并且常常减损自身的安逸以增进所爱与堪受敬重之人的尊荣和利益，这都合乎情理。因此，倘若一国居民遇到某位伟岸人物，他已经过实事考验，展现出保境安民的深谋远虑、捍卫邦国的无畏胆识与治理政事的尽心竭虑；倘若从那以后，人们习于服从他、信赖他，乃至赋予他若干特权——把一个人从原本行善称职的位置上挪开，推举到足以作恶的权位上去，我固然不知这算不算明智；但对于一个素来只施恩惠的人不存防备之心，这里面终归不失忠厚良善之意。',
        glosses: [
          {
            id: 'g-sv-s1-06',
            anchor: '友情的寻常本分',
            content:
              '原文 **les communs devoirs de l’amitié** 对应西塞罗《论义务》（**De officiis**，第 1 卷第 15—17 节）中的 **officia**（道德本分、礼义责任）。罗马斯多葛伦理学认为，人类社会纽带建立在施恩（**beneficium**）与感恩回馈（**gratia**）的对等义务之上。',
          },
        ],
      },
      {
        id: 'sv-s1-b09',
        type: 'paragraph',
        num: '§ 09',
        fr: 'Mais, ô bon Dieu ! que peut être cela ? comment dirons-nous que cela s’appelle ? quel malheur est celui-là ? quel vice, ou plutôt quel malheureux vice ? Voir un nombre infini de personnes non pas obéir, mais servir ; non pas être gouvernés, mais tyrannisés ; n’ayant ni biens ni parents, femmes ni enfants, ni leur vie même qui soit à eux ! souffrir les pilleries, les paillardises, les cruautés, non pas d’une armée, non pas d’un camp barbare contre lequel il faudrait défendre son sang et sa vie devant, mais d’un seul ; non pas d’un Hercule ni d’un Samson, mais d’un seul hommeau, et le plus souvent le plus lâche et femelin de la nation ; non pas accoutumé à la poudre des batailles, mais encore à grand peine au sable des tournois ; non pas qui puisse par force commander aux hommes, mais tout empêché de servir vilement à la moindre femmelette ! Appellerons-nous cela lâcheté ? dirons-nous que ceux qui servent soient couards et recrus ? Si deux, si trois, si quatre ne se défendent d’un, cela est étrange, mais toutefois possible ; bien pourra-l’on dire, à bon droit, que c’est faute de cœur. Mais si cent, si mille endurent d’un seul, ne dira-l’on pas qu’ils ne veulent point, non qu’ils n’osent pas se prendre à lui, et que c’est non couardise, mais plutôt mépris ou dédain ? Si l’on voit, non pas cent, non pas mille hommes, mais cent pays, mille villes, un million d’hommes, n’assaillir pas un seul, duquel le mieux traité de tous en reçoit ce mal d’être serf et esclave, comment pourrons-nous nommer cela ? est-ce lâcheté ? Or, il y a en tous vices naturellement quelque borne, outre laquelle ils ne peuvent passer : deux peuvent craindre un, et possible dix ; mais mille, mais un million, mais mille villes, si elles ne se défendent d’un, cela n’est pas couardise, elle ne va point jusque-là ; non plus que la vaillance ne s’étend pas qu’un seul échelle une forteresse, qu’il assaille une armée, qu’il conquête un royaume. Donc quel monstre de vice est ceci qui ne mérite pas encore le titre de couardise, qui ne trouve point de nom assez vilain, que la nature désavoue avoir fait et la langue refuse de nommer ?',
        zh: '可是，苍天在上！这究竟是怎么一回事？我们该把这叫作什么？这是何等的灾祸？何等的恶习，或者不如说何等可悲的恶习？但见不计其数的人**不是在服从，而是在为奴；不是受治理，而是受暴政蹂躏**；没有一样财产、没有双亲、没有妻儿，甚至连他们自己的性命都不属于自己！他们忍受着劫掠、淫乱与残暴——不是出自一支大军，不是出自一座必须拼死喋血去抵御的蛮族军营，而是出自孤身一人；不是出自一个赫拉克勒斯或参孙，而是出自一个侏儒般的小丈夫，而且往往是举国之中最怯懦、最阴柔的匹夫；非但未曾习于战阵的硝烟尘土，就连[比武场的沙地]{#g-sv-s1-07}也勉强应付不来；非但不能凭武力号令男儿，自己反倒一味受制、卑贱地伺候着最微末的妇人！我们能把这称作怯懦吗？能说这些甘当奴仆的人是胆小鬼与力竭之辈吗？倘若两个人、三个人、四个人面对一个人竟不自卫，这固然蹊跷，却还说得过去；人们尽可名正言顺地说那是缺乏胆量。倘若一百个人、一千个人忍受孤身一人的欺凌，难道人们不会说他们是根本不愿动手，而非不敢同他较量，这并非胆怯，倒更像是轻蔑或不屑吗？可倘若我们看到的不是一百人、一千人，而是一百个邦国、一千座城邑、一百万民众，面对孤身一人竟不群起攻之，而在这人手下，境遇最优渥者所获的待遇也不过是沦为农奴与奴隶，我们又该如何称呼这种现象呢？这算怯懦吗？须知一切恶习按本性都有某种界限，越过这一界限便无从成立：两个人或许会怕一个人，十个人也有可能；但一千个人、一百万人、一千座城邑倘若面对一个人而不自卫，那就绝不是胆怯了，胆怯的跨度断乎到不了这一步；正犹如勇武的跨度也绝不可能延伸到单凭一人便去攀登要塞、冲击大军、征服一整个王国。那么，这究竟是一桩怎样的畸形怪恶——它甚至连「胆怯」的头衔都不配领受，世上找不到足够丑恶的字眼来形容它，大自然矢口否认曾造出过它，连语言也拒绝为它命名？',
        glosses: [
          {
            id: 'g-sv-s1-07',
            anchor: '比武场的沙地',
            content:
              '原文对比 **la poudre des batailles**（战场的尘土硝烟）与 **le sable des tournois**（宫廷骑士比武场的铺沙场地）。古罗马史家苏埃托尼乌斯与卡西乌斯·狄奥笔下的尼禄怯于领兵出征，只敢在铺沙竞技场（拉丁语 **harena** 本义即「沙地」）驾车献艺并受制于情妇波培娅与获释女奴阿克忒；在 16 世纪法国宫廷语境中，铺沙比武场亦是瓦卢瓦国王亨利二世酷爱的宫廷庆典（1559 年亨利二世正是在巴黎圣安托万街比武场上被蒙哥马利伯爵折断的木枪刺穿眼眶身亡）。',
          },
        ],
      },
      {
        id: 'sv-s1-b10',
        type: 'paragraph',
        num: '§ 10',
        fr: 'Qu’on mette d’un côté cinquante mille hommes en armes, d’un autre autant ; qu’on les range en bataille ; qu’ils viennent à se joindre, les uns libres, combattant pour leur franchise, les autres pour la leur ôter : auxquels promettra-l’on par conjecture la victoire ? Lesquels pensera-l’on qui plus gaillardement iront au combat, ou ceux qui espèrent pour guerdon de leurs peines l’entretènement de leur liberté, ou ceux qui ne peuvent attendre autre loyer des coups qu’ils donnent ou qu’ils reçoivent que la servitude d’autrui ? Les uns ont toujours devant les yeux le bonheur de la vie passée, l’attente de pareil aise à l’avenir ; il ne leur souvient pas tant de ce qu’ils endurent, le temps que dure une bataille, comme de ce qu’il leur conviendra à jamais endurer, à eux, à leurs enfants et à toute la postérité. Les autres n’ont rien qui les enhardie qu’une petite pointe de convoitise qui se rebouche soudain contre le danger et qui ne peut être si ardente qu’elle ne se doive, ce semble, éteindre par la moindre goutte de sang qui sorte de leurs plaies. Aux batailles tant renommées de Miltiade, de Léonide, de Thémistocle, qui ont été données deux mille ans y a et qui sont encore aujourd’hui aussi fraîches en la mémoire des livres et des hommes comme si c’eût été l’autre hier, qui furent données en Grèce pour le bien des Grecs et pour l’exemple de tout le monde, qu’est-ce qu’on pense qui donna à si petit nombre de gens comme étaient les Grecs, non le pouvoir, mais le cœur de soutenir la force de navires que la mer même en était chargée, de défaire tant de nations, qui étaient en si grand nombre que l’escadron des Grecs n’eût pas fourni, s’il eût fallu, des capitaines aux armées des ennemis, sinon qu’il semble qu’à ces glorieux jours-là ce n’était pas tant la bataille des Grecs contre les Perses, comme la victoire de la liberté sur la domination, de la franchise sur la convoitise ?',
        zh: '且让一边摆开五万披甲执锐之士，另一边也摆开同等兵力；让他们列阵对垒，短兵相接，一边是自由人，为捍卫自己的[自由身]{#g-sv-s1-08}而战，另一边则是为了夺走他们的自由而战：凭推想，人们会断定胜利属于哪一方？人们会认为哪一方将更昂扬奋发地奔赴战场——是那些指望以自身自由的保全作为辛苦酬劳的人，还是那些无论砍杀他人抑或自己挨刀、除了使别人沦为奴隶之外再无其他报偿可图的人？前一种人眼前始终浮现着往日生活的幸福，以及对来日同样安乐的期盼；他们心里念及的，与其说是交战片刻间所受的苦楚，不如说是一旦战败，他们自己、他们的儿女乃至世世代代子孙将要永世承受的苦难。后一种人则毫无激起勇气的凭藉，唯有一点微末的贪欲锋芒，一撞上危险便顿时卷刃钝折；那点贪火无论怎样炽热，只要伤口里渗出哪怕最小的一滴血，仿佛就足以将它浇灭。在两千年前打响、至今在典籍与世人记忆中仍历历如前日之事的那些赫赫名役——[米太亚得、列奥尼达与地米斯托克利]{#g-sv-s1-09}的战役之中，那些在希腊本土为了希腊人的福祉、也为了给全世界树立楷模而打响的战役里，试想是什么赋予了人数如此寥寥的希腊人——不是那种实力，而是那种胆魄，使他们能够抵挡住那支连大海都被压得不堪重负的庞大舰队，击溃那样多的邦国（敌军人数之众，倘若需要从希腊人的方阵里抽调军官去统领敌方各军，整个希腊方阵的人数加起来都还不够分配）？除了在那些光辉的日子里，那与其说是希腊人对抗波斯人的交战，不如说是自由对专制支配的凯旋、是自由天性对贪欲的胜利，还能有别的解释吗？',
        glosses: [
          {
            id: 'g-sv-s1-08',
            anchor: '自由身',
            content:
              '原文作 **franchise**。在中世纪至文艺复兴法语中，**liberté**（源自拉丁语 **libertas**）偏重哲学与罗马公民法上的自由概念，而 **franchise**（源自 **franc**，本义为「法兰克自由民」）则植根于封建习惯法，指免于农奴人身依附（**servage**）与领主任意摊派赋税的自由身份及自治特许权，同时兼有「率真、坦荡无畏」的品格涵义。拉博埃西在全篇中将二词交替互训。',
          },
          {
            id: 'g-sv-s1-09',
            anchor: '米太亚得、列奥尼达与地米斯托克利',
            content:
              '依次指希波战争三大战役的希腊统帅：雅典将军米太亚得于公元前 490 年马拉松战役率一万重装步兵击溃大流士一世的波斯登陆军；斯巴达国王列奥尼达一世于公元前 480 年温泉关战役率三百斯巴达精兵及联军阻击薛西斯一世大军直至战死；雅典政治家地米斯托克利于同年萨拉米斯海战诱波斯舰队入狭窄海峡将其重创。「希腊全军尚不够给波斯大军充当军官」的夸张修辞化用自古罗马修辞学家塞涅卡父子与查士丁《腓力史缩编》（第 2 卷第 10—11 章）对希波兵力悬殊的传统咏叹。',
          },
        ],
      },
      {
        id: 'sv-s1-b11',
        type: 'paragraph',
        num: '§ 11',
        fr: 'C’est chose étrange d’ouïr parler de la vaillance que la liberté met dans le cœur de ceux qui la défendent ; mais ce qui se fait en tous pays, par tous les hommes, tous les jours, qu’un homme mâtine cent mille et les prive de leur liberté, qui le croirait, s’il ne faisait que l’ouïr dire et non le voir ? Et, s’il ne se faisait qu’en pays étranges et lointaines terres, et qu’on le dit, qui ne penserait que cela fut plutôt feint et trouvé que non pas véritable ? Encore ce seul tyran, il n’est pas besoin de le combattre, il n’est pas besoin de le défaire, il est de soi-même défait, mais que le pays ne consente à sa servitude ; il ne faut pas lui ôter rien, mais ne lui donner rien ; il n’est pas besoin que le pays se mette en peine de faire rien pour soi, pourvu qu’il ne fasse rien contre soi. Ce sont donc les peuples mêmes qui se laissent ou plutôt se font gourmander, puisqu’en cessant de servir ils en seraient quittes ; c’est le peuple qui s’asservit, qui se coupe la gorge, qui, ayant le choix ou d’être serf ou d’être libre, quitte la franchise et prend le joug, qui consent à son mal, ou plutôt le pourchasse. S’il lui coûtait quelque chose à recouvrer sa liberté, je ne l’en presserais point, combien qu’est-ce que l’homme doit avoir plus cher que de se remettre en son droit naturel, et, par manière de dire, de bête revenir homme ; mais encore je ne désire pas en lui si grande hardiesse ; je lui permets qu’il aime mieux je ne sais quelle sûreté de vivre misérablement qu’une douteuse espérance de vivre à son aise. Quoi ? si pour avoir liberté il ne faut que la désirer, s’il n’est besoin que d’un simple vouloir, se trouvera-t-il nation au monde qui l’estime encore trop chère, la pouvant gagner d’un seul souhait, et qui plaigne la volonté à recouvrer le bien lequel il devrait racheter au prix de son sang, et lequel perdu, tous les gens d’honneur doivent estimer la vie déplaisante et la mort salutaire ? Certes, comme le feu d’une petite étincelle devient grand et toujours se renforce, et plus il trouve de bois, plus il est prêt d’en brûler, et, sans qu’on y mette de l’eau pour l’éteindre, seulement en n’y mettant plus de bois, n’ayant plus que consommer, il se consomme soi-même et vient sans force aucune et non plus feu : pareillement les tyrans, plus ils pillent, plus ils exigent, plus ils ruinent et détruisent, plus on leur baille, plus on les sert, de tant plus ils se fortifient et deviennent toujours plus forts et plus frais pour anéantir et détruire tout ; et si on ne leur baille rien, si on ne leur obéit point, sans combattre, sans frapper, ils demeurent nus et défaits et ne sont plus rien, sinon que comme la racine, n’ayant plus d’humeur ou aliment, la branche devient sèche et morte.',
        zh: '听人讲述自由在捍卫者心中激起的那种神勇，固然令人惊叹；然而在一切国度、一切世人中间日日上演的这一幕——区区一个人竟能像呵斥家犬般辖制十万人，剥夺他们的自由——倘若人们只是耳闻而未曾亲见，谁会相信呢？倘若这种事只发生在异域遐荒，由人传述过来，谁不会以为那多半是凭空捏造的奇谈，而非真有其事呢？更何况，**对付这孤身一人的僭主，根本无需同他交战，也无需动手将他推翻，只要一国民众不同意受奴役，他自己便不攻自破了；无需从他手里夺走任何东西，只消什么都不给他；一国民众根本无需费力为自己去做什么，只消不做任何坑害自己的事便够了。**因此，正是民众自己任人欺凌，或者不如说是自讨欺凌，因为他们只要停止侍奉，便立刻得以解脱；正是人民自己奴役自己，自己割断自己的咽喉，在可以为奴也可以自由的抉择面前，舍弃自由身而套上枷锁，甘心承受自己的灾祸，或者不如说是拼命追逐自己的灾祸。倘若重获自由需要他们付出什么代价，我绝不会勉强催促他们——尽管对于人来说，还有什么能比恢复自己的[自然权利]{#g-sv-s1-10}、可以说是由禽兽重新变回人更加珍贵的呢？但我仍然不向他们苛求如此高昂的胆略；我容许他们宁可贪图某种苟且悲惨地活下去的稳妥，也不愿冒风险去搏取安乐生活的渺茫希望。可是怎么着？倘若要拥有自由只需渴望自由，只需一个单纯的意愿便已足够，难道世上竟会有任何一个邦国，明明只消动一动念头便能赢回自由，却仍嫌代价太贵，面对这件本该用鲜血去赎回、一旦丧失便令一切有气节之士视苟活为苦痛而视一死为解脱的至宝，竟吝惜到连一点意愿都舍不得付出吗？诚然，正如烈火从一点微小的火星燃成大火，火势愈烧愈旺，寻得的柴薪愈多，便愈要吞噬更多的柴薪，而要扑灭它根本无需泼水，只消不再往里添柴，一旦无物可烧，它便会自行燃尽，变得毫无气力，不再成其为火：僭主也是如此，他们劫掠得愈多，勒索得愈多，毁坏与摧残得愈多，人们给他们的愈多，侍奉他们的愈勤，他们就愈发坐大，变得愈发强横、精力愈发旺盛，足以将一切荡平毁灭；反过来，倘若人们什么都不给他们，丝毫不服从他们，无需交战，无需动手，他们便会赤条条地一败涂地，化为乌有，正如树根一旦断绝了汁液与养分，枝干便随之枯槁死去。',
        glosses: [
          {
            id: 'g-sv-s1-10',
            anchor: '自然权利',
            content:
              '原文作 **droit naturel**，即罗马法上的 **ius naturale**。拉博埃西撰写本文时正就读于以人文主义法学著称的奥尔良大学法学院（其师包括日后因捍卫新教徒言论自由被处火刑的高等法院法官安娜·迪布尔）。查士丁尼《学说汇纂》（第 1 卷第 1 题第 4 段，引乌尔比安语）与《法学阶梯》（第 1 卷第 2 题第 2 段）明确载明：依自然法，一切人生来皆为自由人（**iure naturali omnes liberi nascebantur**），奴隶制仅系后起的万民法与战争暴力的产物，违背自然本然状态。',
          },
        ],
      },
      {
        id: 'sv-s1-b12',
        type: 'paragraph',
        num: '§ 12',
        fr: 'Les hardis, pour acquérir le bien qu’ils demandent, ne craignent point le danger ; les avisés ne refusent point la peine : les lâches et engourdis ne savent ni endurer le mal, ni recouvrer le bien ; ils s’arrêtent en cela de le souhaiter, et la vertu d’y prétendre leur est ôtée par leur lâcheté ; le désir de l’avoir leur demeure par la nature. Ce désir, cette volonté est commune aux sages et aux indiscrets, aux courageux et aux couards, pour souhaiter toutes choses qui, étant acquises, les rendraient heureux et contents : une seule chose est à dire, en laquelle je ne sais comment nature défaut aux hommes pour la désirer ; c’est la liberté, qui est toutefois un bien si grand et si plaisant, qu’elle perdue, tous les maux viennent à la file, et les biens même qui demeurent après elle perdent entièrement leur goût et saveur, corrompus par la servitude : la seule liberté, les hommes ne la désirent point, non pour autre raison, ce semble, sinon que s’ils la désiraient, ils l’auraient, comme s’ils refusaient de faire ce bel acquêt, seulement parce qu’il est trop aisé.',
        zh: '勇敢的人为了获取所求的福祉而不惧危险；明智的人不辞辛劳；唯有怯懦麻木之辈既不懂得如何忍受苦难，也不懂得如何重获福祉；他们仅仅停留在空想祝祷上，进取求索的气魄已被自身的怯懦剥夺殆尽，唯有渴望拥有它的欲念仍依天性留存于心。这种欲念、这种意愿，无论智者还是愚人、勇夫还是懦夫皆所共有，人人都希求一切一旦到手便能使自己幸福满足的事物：唯独欠缺一样东西，在它上面，我不知大自然何以竟未使世人保有渴求它的心意——**那便是自由**。然而自由又是如此伟大、如此甘美的至善，它一旦丧失，万般祸患便接踵而至，就连丧失自由之后残存下来的那些好处，也会被奴役败坏而彻底失去原有的滋味与芬芳：偏偏唯有自由，世人竟不去渴望它，究其缘由，似乎无非是因为只要他们渴望便能立刻拥有它，仿佛仅仅因为这份美好的收获太容易到手，他们便拒绝将它取回。',
      },
      {
        id: 'sv-s1-b13',
        type: 'paragraph',
        num: '§ 13',
        fr: 'Pauvres et misérables peuples insensés, nations opiniâtres en votre mal et aveugles en votre bien, vous vous laissez emporter devant vous le plus beau et le plus clair de votre revenu, piller vos champs, voler vos maisons et les dépouiller des meubles anciens et paternels ! Vous vivez de sorte que vous ne vous pouvez vanter que rien soit à vous ; et semblerait que meshui ce vous serait grand heur de tenir à ferme vos biens, vos familles et vos vies ; et tout ce dégât, ce malheur, cette ruine, vous vient, non pas des ennemis, mais certes oui bien de l’ennemi, et de celui que vous faites si grand qu’il est, pour lequel vous allez si courageusement à la guerre, pour la grandeur duquel vous ne refusez point de présenter à la mort vos personnes. Celui qui vous maîtrise tant n’a que deux yeux, n’a que deux mains, n’a qu’un corps, et n’a autre chose que ce qu’a le moindre homme du grand et infini nombre de nos villes, sinon que l’avantage que vous lui faites pour vous détruire. D’où a-t-il pris tant d’yeux, dont il vous épie, si vous ne les lui baillez ? Comment a-t-il tant de mains pour vous frapper, s’il ne les prend de vous ? Les pieds dont il foule vos cités, d’où les a-t-il, s’ils ne sont des vôtres ? Comment a-t-il aucun pouvoir sur vous, que par vous ? Comment vous oserait-il courir sus, s’il n’avait intelligence avec vous ? Que vous pourrait-il faire, si vous n’étiez recéleurs du larron qui vous pille, complices du meurtrier qui vous tue et traîtres à vous-mêmes ? Vous semez vos fruits, afin qu’il en fasse le dégât ; vous meublez et remplissez vos maisons, afin de fournir à ses pilleries ; vous nourrissez vos filles, afin qu’il ait de quoi soûler sa luxure ; vous nourrissez vos enfants, afin que, pour le mieux qu’il leur saurait faire, il les mène en ses guerres, qu’il les conduise à la boucherie, qu’il les fasse les ministres de ses convoitises, et les exécuteurs de ses vengeances ; vous rompez à la peine vos personnes, afin qu’il se puisse mignarder en ses délices et se vautrer dans les sales et vilains plaisirs ; vous vous affaiblissez, afin de le rendre plus fort et roide à vous tenir plus courte la bride ; et de tant d’indignités, que les bêtes mêmes ou ne les sentiraient point, ou ne l’endureraient point, vous pouvez vous en délivrer, si vous l’essayez, non pas de vous en délivrer, mais seulement de le vouloir faire. Soyez résolus de ne servir plus, et vous voilà libres. Je ne veux pas que vous le poussiez ou l’ébranliez, mais seulement ne le soutenez plus, et vous le verrez, comme un grand colosse à qui on a dérobé sa base, de son poids même fondre en bas et se rompre.',
        zh: '可怜而悲惨的痴愚民众啊，执迷于自身灾祸而盲目于自身福祉的邦国啊！你们眼睁睁任人当面夺走你们最丰美、最稳妥的收入，劫掠你们的田亩，洗劫你们的房舍，搬空祖辈父辈传下的旧日器物！你们活到这般田地，竟不能夸口说有哪一样东西真正属于自己；看这光景，如今倘若能让你们[以租佃之身承租你们自己的产业、家眷与性命]{#g-sv-s1-11}，便算你们莫大的侥幸了！而这一切糟蹋、这一切灾祸、这一切倾覆，并非来自外敌，却千真万确来自那个死敌——来自那个被你们自己捧到如此显赫权位上的人，为了他，你们如此奋勇地奔赴疆场；为了他的威风显赫，你们毫不推辞地把自己的血肉之躯送上死地。**那个如此威逼宰制你们的人，不过只有两只眼睛，只有两只手，只有一具躯体，除了你们拱手授给他用来毁灭你们自己的那种优势之外，我们千百座城邑里浩如烟海的众人之中最微末的一个人有什么，他也只有什么。**他用来窥伺你们的那么多只眼睛，若不是你们献给他的，他是从哪里得来的？他用来殴打你们的那么多只手，若不是取自你们身上，他怎会拥有？他用来践踏你们城邑的双脚，若不是你们自己的脚，又是从何而来？除了借重你们自己，他怎会对你们拥有分毫权柄？若不是同你们暗通款曲，他怎敢扑上来加害你们？倘若你们不是窝藏那劫掠你们之盗贼的销赃人、不是伙同那杀戮你们之凶手的共犯、不是出卖你们自己的叛徒，他又能奈你们何？你们播撒谷果，好叫他来肆意糟蹋；你们添置家具、充实屋宇，好供他恣意搜刮；你们养育女儿，好叫他有借以餍足淫欲的玩物；你们抚育儿子，好叫他对他们施以他所能给的最高恩典——把他们带去打他的仗，把他们押往屠场，把他们变成服务于他贪欲的爪牙与执行他报复的刽子手；你们劳筋苦骨、折磨自己的身体，好叫他能在温柔乡里娇纵享乐，在龌龊卑鄙的淫乐中打滚；你们削弱自己，好叫他变得更强横冷酷，把勒住你们的缰绳收得更紧！而面对这许多连禽兽要么根本不会察觉、要么绝不肯忍受的奇耻大辱，你们本可以摆脱干净——只要你们试一试，甚至不必试着去动手摆脱，只需试着立意要摆脱便够了。**下定决心不再为奴，你们当下便是自由人。**我并不要求你们去推倒他或摇撼他，只消不再托举他，你们便会亲眼看见他像[一尊被抽去底座的庞然巨像]{#g-sv-s1-12}，单凭自身的重量便轰然坍塌、粉身碎骨。',
        glosses: [
          {
            id: 'g-sv-s1-11',
            anchor: '以租佃之身承租你们自己的产业、家眷与性命',
            content:
              '原文 **tenir à ferme** 系法国财政与民法术语，既指佃农向领主缴纳定额租金承租土地，亦指王室包税人承包盐税（**gabelle**）与间接税的征敛权。1541 至 1548 年间，瓦卢瓦王室强行将严苛的食盐专卖税推广至历来享有免税特权的西南部省份（桑通日、昂古穆瓦、佩里戈尔与吉耶讷），激起 1548 年夏声势浩大的吉耶讷抗税暴动；国王亨利二世随即派王室统帅安娜·德·蒙莫朗西率大军进驻波尔多，撤销市政特权、没收钟楼大钟并对市民处以酷刑与重罚。史学界普遍认定这场震动拉博埃西故乡的血腥镇压正是催生本篇的直接现实触因。',
          },
          {
            id: 'g-sv-s1-12',
            anchor: '一尊被抽去底座的庞然巨像',
            content:
              '原文作 **un grand colosse à qui on a dérobé sa base**。古典意象融合了古代世界七大奇迹之一的罗得岛太阳神铜制巨像（**Colossus**，高逾三十米，公元前 226 年因地震自膝部折断倾覆，据普林尼《自然史》第 34 卷第 18 节记载倒地残骸仍令人骇异）与《旧约》之《但以理书》第 2 章第 31—35 节尼布甲尼撒梦中金头银胸铜腹铁腿而双足半铁半泥的帝国巨像——泥足一碎，整尊巨像便倾刻崩解如糠秕。',
          },
        ],
      },
      {
        id: 'sv-s1-b14',
        type: 'paragraph',
        num: '§ 14',
        fr: 'Mais certes les médecins conseillent bien de ne mettre pas la main aux plaies incurables, et je ne fais pas sagement de vouloir prêcher en ceci le peuple qui perdu, longtemps a, toute connaissance, et duquel, puisqu’il ne sent plus son mal, cela montre assez que sa maladie est mortelle. Cherchons donc par conjecture, si nous en pouvons trouver, comment s’est ainsi si avant enracinée cette opiniâtre volonté de servir, qu’il semble maintenant que l’amour même de la liberté ne soit pas si naturelle.',
        zh: '然而[医家确乎忠告过切勿对不治之疮妄动刀圭]{#g-sv-s1-13}；民众早已彻底丧失知觉，既然连自身的病痛都已浑然不觉，便足以表明其病已入膏肓，我还想在这桩事上向他们苦口劝诫，实在不算明智。那么，且让我们凭推究去探寻一番——倘若能够寻得答案的话——这种执拗的为奴意愿究竟是如何扎根得如此之深，以致如今连对自由的热爱看起来反倒不那么合乎天性了。',
        glosses: [
          {
            id: 'g-sv-s1-13',
            anchor: '医家确乎忠告过切勿对不治之疮妄动刀圭',
            content:
              '化用《希波克拉底文集》之《箴言》（**Aphorismi**）两则著名临床格言：第 6 卷第 38 则诫谕医者对深藏体内、无可救药的恶疮（**καρκίνοι κρυπτοί**）切勿施治，强行施治反促其速死；第 2 卷第 6 则指出，凡躯体罹患剧痛重症而患者竟不觉疼痛者，其心智神识已然败坏（**τοῖσι δὲ ἡ γνώμη νοσέει**）。',
          },
        ],
      },
    ],
  },
  {
    id: 'la-franchise-naturelle',
    roman: 'II',
    titleOriginal: 'La franchise naturelle : fraternité humaine et protestation des bêtes',
    titleZh: '天赋自由：人类的兄弟交契与百兽的抗争',
    aiModel: 'Gemini-4-Carbon',
    blocks: [
      {
        id: 'sv-s2-b01',
        type: 'paragraph',
        num: '§ 01',
        fr: 'Premièrement, cela est, comme je crois, hors de doute que, si nous vivions avec les droits que la nature nous a donnés et avec les enseignements qu’elle nous apprend, nous serions naturellement obéissants aux parents, sujets à la raison, et serfs de personne. De l’obéissance que chacun, sans autre avertissement que de son naturel, porte à ses père et mère, tous les hommes s’en sont témoins, chacun pour soi ; de la raison, si elle naît avec nous, ou non, qui est une question débattue à fond par les académiques et touchée par toute l’école des philosophes. Pour cette heure je ne penserai point faillir en disant cela, qu’il y a en notre âme quelque naturelle semence de raison, laquelle, entretenue par bon conseil et coutume, florit en vertu, et, au contraire, souvent ne pouvant durer contre les vices survenus, étouffée, s’avorte. Mais certes, s’il y a rien de clair ni d’apparent en la nature et où il ne soit pas permis de faire l’aveugle, c’est cela que la nature, le ministre de Dieu, la gouvernante des hommes, nous a tous faits de même forme, et, comme il semble, à même moule, afin de nous entreconnaître tous pour compagnons ou plutôt pour frères ; et si, faisant les partages des présents qu’elle nous faisait, elle a fait quelque avantage de son bien, soit au corps ou en l’esprit, aux uns plus qu’aux autres, si n’a-t-elle pourtant entendu nous mettre en ce monde comme dans un camp clos, et n’a pas envoyé ici-bas les plus forts ni les plus avisés, comme des brigands armés dans une forêt, pour y gourmander les plus faibles ; mais plutôt faut-il croire que, faisant ainsi les parts aux uns plus grandes, aux autres plus petites, elle voulait faire place à la fraternelle affection, afin qu’elle eût où s’employer, ayant les uns puissance de donner aide, les autres besoin d’en recevoir. Puis donc que cette bonne mère nous a donné à tous toute la terre pour demeure, nous a tous logés aucunement en même maison, nous a tous figurés à même patron, afin que chacun se pût mirer et quasi reconnaître l’un dans l’autre ; si elle nous a donné à tous ce grand présent de la voix et de la parole pour nous accointer et fraterniser davantage, et faire, par la commune et mutuelle déclaration de nos pensées, une communion de nos volontés ; et si elle a tâché par tous moyens de serrer et étreindre si fort le nœud de notre alliance et société ; si elle a montré, en toutes choses, qu’elle ne voulait pas tant nous faire tous unis que tous uns, il ne faut pas faire doute que nous ne soyons naturellement libres, puisque nous sommes tous compagnons, et ne peut tomber en l’entendement de personne que nature ait mis aucun en servitude, nous ayant tous mis en compagnie.',
        zh: '首先，依我看，有一点不容置疑：倘若我们依照大自然赋予我们的权利与她传授给我们的教诲生活，我们便会**顺乎天性地孝顺父母，服膺理性，而不做任何人的奴仆**。每个人无需任何外在告诫、单凭天性便对父母怀有的顺从，世人个个都能拿自己作证；至于理性究竟是否与生俱来——这是一个[学园派哲学家曾深入探讨]{#g-sv-s2-01}、各派哲人亦悉数触及的问题——眼下我认为这样说绝不会有错：在我们的灵魂之中本有某种天生的理性种子，它若得良言与善俗的涵养，便会开花结果而成美德；反之，往往抵挡不住后天滋生的恶习侵袭，窒息夭折。然而，倘若大自然中有什么一清二楚、显而易见、容不得任何人装瞎充愣的事理，那便是：作为上帝之辅佐、人类之导师的大自然，将我们众人塑造成同样的形貌，仿佛出自同一个模子一般，好让我们彼此相认，皆为同伴，或者不如说皆为兄弟。诚然，她在分配馈赠给我们的禀赋时，无论在体魄还是心智上，让一部分人比另一部分人多占了些许优势，但她绝无意把我们投进这个人世，如同投进一座角斗围场，也绝不是把那些最强壮或最精明的人像林中持械强盗一样派到尘世来欺凌弱小；倒更应当相信，她之所以把份额分得有的丰厚些、有的微薄些，正是要为手足情谊留出施展的余地，让有能力施援的人得以助人，需要扶持的人得以受助。既然这位慈母把整片大地赐给我们全体作为居所，在某种意义上把我们全体安顿在同一座屋宇之下，照着同一幅图样塑造我们众人，好让每一个人都能在他人身上照见并认出自己；既然她把声音与言辞这份伟大的礼物赐给我们全体，使我们得以彼此亲近、结为手足，借着思想的共同倾诉与相互表白达成意愿的交融；既然她千方百计把我们盟约与社会的纽带系得如此紧固；既然她在万事万物中都表明，她[与其说是要使我们众人联合一致，不如说是要使我们众人浑然一体]{#g-sv-s2-02}——那么，既然我们人人皆是同伴，我们生来自由便绝无可疑；大自然既已将我们全体置于休戚与共的伴侣关系之中，任谁在理智上也断难设想她竟会把任何人置于奴役之下。',
        glosses: [
          {
            id: 'g-sv-s2-01',
            anchor: '学园派哲学家曾深入探讨',
            content:
              '指柏拉图学园派（**les académiques**）与斯多葛派围绕先天认识与道德本源展开的古典论辩，拉博埃西主要取资于西塞罗《学园派哲学》（**Academica**）、《图斯库卢姆谈话录》（第 3 卷第 1 节：**semina innata virtutum**，「与生俱来的美德种子」）及《论法律》（第 1 卷第 10 节）。斯多葛派主张人人皆分有神圣逻各斯的「理性种子」（**λόγοι σπερματικοί**），若不被败坏的习俗遮蔽即可长成完满德性；这一自然法人类学亦直接驳斥了亚里士多德《政治学》第 1 卷借天赋强弱差异论证的「自然奴隶说」。',
          },
          {
            id: 'g-sv-s2-02',
            anchor: '与其说是要使我们众人联合一致，不如说是要使我们众人浑然一体',
            content:
              '原文作 **qu’elle ne voulait pas tant nous faire tous unis que tous uns**。拉博埃西打破法语语法常规，将不定代词 **un**（「一」）直接变为复数表语 **tous uns**（字面义为「全都成为一个个的同一体」），与仍预设彼此分立之个体拼合而成的 **tous unis**（「联合在一起」）形成对照：语言（对应亚里士多德与西塞罗并举的 **φωνή / vox**「声音」与 **λόγος / oratio**「理性言辞」）带来的意志交融，使自由同伴在不泯灭复数性的前提下互为一体，正与前文把一切吞没于专制独夫的 **un seul** 构成哲学对峙。',
          },
        ],
      },
      {
        id: 'sv-s2-b02',
        type: 'paragraph',
        num: '§ 02',
        fr: 'Mais, à la vérité, c’est bien pour néant de débattre si la liberté est naturelle, puisqu’on ne peut tenir aucun en servitude sans lui faire tort, et qu’il n’y a rien si contraire au monde à la nature, étant toute raisonnable, que l’injure. Reste donc la liberté être naturelle, et par même moyen, à mon avis, que nous ne sommes pas nés seulement en possession de notre franchise, mais aussi avec affectation de la défendre. Or, si d’aventure nous nous faisons quelque doute en cela, et sommes tant abâtardis que ne puissions reconnaître nos biens ni semblablement nos naïves affections, il faudra que je vous fasse l’honneur qui vous appartient, et que je monte, par manière de dire, les bêtes brutes en chaire, pour vous enseigner votre nature et condition. Les bêtes, ce maid’ Dieu ! si les hommes ne font trop les sourds, leur crient : Vive liberté ! Plusieurs en y a d’entre elles qui meurent aussitôt qu’elles sont prises : comme le poisson quitte la vie aussitôt que l’eau, pareillement celles-là quittent la lumière et ne veulent point survivre à leur naturelle franchise. Si les animaux avaient entre eux quelques prééminences, ils feraient de celles-là leur noblesse. Les autres, des plus grandes jusqu’aux plus petites, lorsqu’on les prend, font si grande résistance d’ongles, de cornes, de bec et de pieds, qu’elles déclarent assez combien elles tiennent cher ce qu’elles perdent ; puis, étant prises, elles nous donnent tant de signes apparents de la connaissance qu’elles ont de leur malheur, qu’il est bel à voir que ce leur est plus languir que vivre, et qu’elles continuent leur vie plus pour plaindre leur aise perdue que pour se plaire en servitude. Que veut dire autre chose l’éléphant qui, s’étant défendu jusqu’à n’en pouvoir plus, n’y voyant plus d’ordre, étant sur le point d’être pris, il enfonce ses mâchoires et casse ses dents contre les arbres, sinon que le grand désir qu’il a de demeurer libre, ainsi qu’il est, lui fait de l’esprit et l’avise de marchander avec les chasseurs si, pour le prix de ses dents, il en sera quitte, et s’il sera reçu de bailler son ivoire et payer cette rançon pour sa liberté ? Nous appâtons le cheval dès lors qu’il est né pour l’apprivoiser à servir ; et si ne le savons-nous si bien flatter que, quand ce vient à le dompter, il ne morde le frein, qu’il ne rue contre l’éperon, comme (ce semble) pour montrer à la nature et témoigner au moins par là que, s’il sert, ce n’est pas de son gré, ains par notre contrainte. Que faut-il donc dire ?',
        zh: '其实说到底，争辩自由是否合乎天性根本是多此一举：因为凡将任何人置于奴役之下，无不构成对他的损害，而大自然既是纯粹合乎理性的，世上便没有任何事物比不义的侵害更违背自然了。由此可见，自由确系出于天性；并且依我看，同理可知，我们生来不仅享有自由身，还怀有捍卫它的天然热忱。倘若我们对此竟还存有几分疑虑，并且退化堕落到连自己固有的福祉与本真的天性情感都辨认不出的地步，那我就只好给你们献上你们当得的礼遇，不妨把无知的禽兽请上讲坛，来教导你们认识自己的本性与处境了。苍天作证！只要世人不是装聋作哑得太过分，禽兽都在向他们高呼：**自由万岁！**其中有许多生灵一经捕获便立时死去：正如鱼儿一离水便舍弃性命，那些生灵也宁可辞别天日，绝不愿在丧失天赋自由之后苟活于世。倘若动物之间也分尊卑等级，它们定会尊奉这一类生灵为贵族。其余的动物，从最庞大的一直到最微小的，在被捕捉时无不用利爪、兽角、鸟喙与蹄足奋力抗拒，足以昭示它们对自己即将失去的东西是何等珍视；及至被擒之后，它们又流露出那样多显而易见的迹象，表明它们深知自身的不幸，让人一目了然地看出：它们那与其说是活着，不如说是枯萎煎熬，它们延续性命只是为了哀悼失去的自在，绝不是在奴役中自得其乐。[大象在奋力抵御到筋疲力尽]{#g-sv-s2-03}、眼看走投无路即将被擒之际，猛力将颌骨撞向大树，撞断自己的长牙——除了渴望保住原有自由的强烈欲念激发了它的灵智，教它懂得同猎人讨价还价，看能否拿长牙作代价换得脱身，看猎人是否肯收下象牙作为它买回自由的赎金之外，这还能是什么意思呢？马驹一落地，我们便拿草料喂诱它，好驯化它供人驱使；然而任凭我们怎样百般抚弄讨好，真到套上鞍勒驯服它的时候，它仍会紧咬嚼铁、尥蹶子抗拒马刺，仿佛是要借此向大自然表白，至少以此作证：它之服役绝非出自本愿，而是迫于我们的强力。那么，我们还能说什么呢？',
        glosses: [
          {
            id: 'g-sv-s2-03',
            anchor: '大象在奋力抵御到筋疲力尽',
            content:
              '典出老普林尼《自然史》第 8 卷第 4 节（第 7—8 段）：据记载，非洲与印度大象深知自己沦为猎杀目标全因象牙，一旦被猎人围困至力竭，便猛撞树干折断长牙，以此作为赎身之物（**velut pretio sui redempto**）换取逃生。普鲁塔克《道德论丛》之《论动物的灵智》与文艺复兴时期动物寓意画集（**Bestiaires**）均广为传述这一博物学掌故。',
          },
        ],
      },
      {
        id: 'sv-s2-b03',
        type: 'verse',
        num: '§ 03',
        fr: 'Même les bœufs sous le poids du joug geignent,\nEt les oiseaux dans la cage se plaignent,',
        zh: '纵使耕牛在沉重轭下亦声声哀吟，\n纵使飞鸟在樊笼之中亦啾啾悲鸣，',
      },
      {
        id: 'sv-s2-b04',
        type: 'paragraph',
        num: '§ 04',
        fr: 'comme j’ai dit autrefois, passant le temps à nos rimes françaises ; car je ne craindrai point, écrivant à toi, ô Longa, mêler de mes vers, desquels je ne lis jamais que, pour le semblant que tu fais de t’en contenter, tu ne m’en fasses tout glorieux. Ainsi donc, puisque toutes choses qui ont sentiment, dès lors qu’elles l’ont, sentent le mal de la sujétion et courent après la liberté, puisque les bêtes, qui encore sont faites pour le service de l’homme, ne se peuvent accoutumer à servir qu’avec protestation d’un désir contraire, quel malencontre a été cela qui a pu tant dénaturer l’homme, seul né, de vrai, pour vivre franchement, et lui faire perdre la souvenance de son premier être et le désir de le reprendre ?',
        zh: '这正如我往日借法语诗韵消遣时光时所吟咏的那样；因为致书于你，[隆加啊]{#g-sv-s2-04}，我绝不怕在文中穿插几句拙诗——每逢我诵读旧作，你总要装出颇为赞赏的模样，害得我满心自得。既然如此，凡有知觉的万物，从拥有知觉的那一刻起便懂得臣服之苦而奔向自由；就连那些本为供人驱使而造的禽兽，也唯有在表露出相反愿望的抗议声中才勉强习于服役；那么究竟是怎样一场飞来横祸，竟能将那唯一真正为自由生活而生的人类扭曲变质到这步田地，使他连自己最初面目的记忆与重返本初的愿望都丧失殆尽呢？',
        glosses: [
          {
            id: 'g-sv-s2-04',
            anchor: '隆加啊',
            content:
              '指吉约姆·德·吕尔·德·隆加（**Guillaume de Lur de Longa**，？—1557），博学好古的人文主义法学家，自 1524 年（一说 1528 年）起任波尔多高等法院世俗评事官（**conseiller-lai**），后调任巴黎高等法院。1553 年 1 月 20 日，隆加辞去波尔多高等法院评事官一职并举荐年仅二十二岁的拉博埃西破格接任（拉博埃西于 1554 年 5 月宣誓就职）。文中两度直呼隆加之名，成为考定《论自愿奴役》在 1552 至 1553 年间经作者修订定稿的关键内证；上引两行十音步法语偶句未见于蒙田 1571 年编辑刊行的拉博埃西遗诗集，系作者少年旧作佚句。',
          },
        ],
      },
    ],
  },
];
