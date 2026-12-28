import type { BookSection } from '../../../types/book';

const dedicaceSection: BookSection = {
  id: 'dedicace-geneve',
  roman: 'Dédicace',
  titleOriginal: 'À la République de Genève',
  titleZh: '致日内瓦共和国献辞',
  aiModel: 'Gemini-4-Carbon',
  blocks: [
    {
      id: 'di-ded-p01',
      type: 'paragraph',
      num: '§ 01',
      fr: 'Magnifiques, très-honorés, et souverains seigneurs,',
      zh: '[显赫、尊贵而享有主权的诸位大人]{#g-di-ded-01}：',
      glosses: [
        {
          id: 'g-di-ded-01',
          anchor: '显赫、尊贵而享有主权的诸位大人',
          content:
            '法语尊衔 **Magnifiques, très-honorés, et souverains seigneurs** 系日内瓦共和国宪制中专属于最高主权机关「全体公民大会」（**Conseil Général**）的法定称谓。日内瓦政制由多层议会构成：由全体成年男性「公民」与「市民」组成的全体公民大会在法理上握有立法、宣战媾和、批准赋税及按年选举四名首席行政长官「执政官」（**Syndics**）的最高主权；日常行政与法案提案权则操于二十五人组成的「小议会」（**Petit Conseil**）及「二百人议会」（**Conseil des Deux-Cents**）。十八世纪上半叶，小议会贵族寡头渐次垄断实权并习惯自居主权尊衔；卢梭在本献辞开篇及第十三、二十三、二十四段面向全体公民共同体致词时郑重冠以「享有主权的」（**souverains**），而在第十七、十九段单独转向执政官与小议会致敬时则严格依循共和法理删去该词，仅称「显赫而尊贵的诸位大人」（**Magnifiques et très-honorés seigneurs**）。'
        }
      ]
    },
    {
      id: 'di-ded-p02',
      type: 'paragraph',
      num: '§ 02',
      fr: 'Convaincu qu’il n’appartient qu’au citoyen vertueux de rendre à sa patrie des honneurs qu’elle puisse avouer, il y a trente ans que je travaille à mériter de vous offrir un hommage public ; et cette heureuse occasion suppléant en partie à ce que mes efforts n’ont pu faire, j’ai cru qu’il me serait permis de consulter ici le zèle qui m’anime, plus que le droit qui devrait m’autoriser. Ayant eu le bonheur de naître parmi vous, comment pourrais-je méditer sur l’égalité que la nature a mise entre les hommes et sur l’inégalité qu’ils ont instituée, sans penser à la profonde sagesse avec laquelle l’une et l’autre, heureusement combinées dans cet état, concourent de la manière la plus approchante de la loi naturelle et la plus favorable à la société, au maintien de l’ordre public et au bonheur des particuliers ? En recherchant les meilleures maximes que le bon sens puisse dicter sur la constitution d’un gouvernement, j’ai été si frappé de les voir toutes en exécution dans le vôtre, que, même sans être né dans vos murs, j’aurais cru ne pouvoir me dispenser d’offrir ce tableau de la société humaine à celui de tous les peuples qui me paraît en posséder les plus grands avantages, et en avoir le mieux prévenu les abus.',
      zh: '深信唯有有德的公民才有资格向祖国献上她堪以认领的尊荣，[三十年来]{#g-di-ded-02}我一直努力使自己配得上向诸位呈献一份公开的敬意；如今这一难得的机缘在某种程度上弥补了我自身努力之未逮，我便以为在此不妨更多听从激励着我的热忱，而不必拘泥于[本应赋予我资格的法定权利]{#g-di-ded-03}。我有幸降生于诸位中间，当我在沉思自然置于人类之中的平等以及人们自行设立的不平等时，又怎能不想到这邦国所体现的深邃智慧——在此邦之中，这两者何其幸运地结合在一起，以最贴近自然法而又最有益于社会的方式，共同维系着公共秩序与个人幸福？在探求健全理性就政府体制所能指示的最佳准则时，我深深震动于看到它们全都已在诸位的政府中付诸实行；以至于即便我并非生于诸位的城墙之内，我也定会认为自己义不容辞，应当将这幅人类社会的图景呈献给在万国之中看来最充分享有其中最大裨益、也最善于防范其弊端的民族。',
      glosses: [
        {
          id: 'g-di-ded-02',
          anchor: '三十年来',
          content:
            '卢梭于 1712 年 6 月 28 日生于日内瓦，1724 年十二岁时进入日内瓦诉讼代理人马斯隆及雕版师迪科姆门下学徒，至 1754 年执笔本献辞时恰满三十年。'
        },
        {
          id: 'g-di-ded-03',
          anchor: '本应赋予我资格的法定权利',
          content:
            '兼指日内瓦公民身份与公开题献准许两重法权：1728 年 3 月卢梭十六岁出走日内瓦，同年 4 月在都灵改宗天主教，依日内瓦国法自动丧失公民权，直至 1754 年 8 月 1 日在日内瓦重归加尔文宗方获复籍；此外，依日内瓦成例，向共和国公开题献著作须预先呈报小议会审批获准，卢梭此次未经事先呈批即径自付印题献。'
        }
      ]
    },
    {
      id: 'di-ded-p03',
      type: 'paragraph',
      num: '§ 03',
      fr: 'Si j’avais eu à choisir le lieu de ma naissance, j’aurais choisi une société d’une grandeur bornée par l’étendue des facultés humaines, c’est-à-dire par la possibilité d’être bien gouvernée, et où, chacun suffisant à son emploi, nul n’eût été contraint de commettre à d’autres les fonctions dont il était chargé ; un état où, tous les particuliers se connaissant entre eux, les manœuvres obscures du vice, ni la modestie de la vertu n’eussent pu se dérober aux regards et au jugement du public, et où cette douce habitude de se voir et de se connaître fît de l’amour de la patrie l’amour des citoyens plutôt que celui de la terre.',
      zh: '倘若我当初可以选择自己的出生地，我定会选择一个[规模以人类能力所及为限的社会]{#g-di-ded-04}，也就是说，以能够得到良好治理的可能性为限；在那里，人人皆能胜任自己的职守，谁也不必被迫把托付给自己的职责假手他人；那是一个所有个人彼此熟识的邦国，无论恶行的阴暗伎俩还是美德的谦抑自守，都无法逃避公众的目光与评判；在那里，这种朝夕相见、彼此相知的温厚习惯，使热爱祖国成为**对公民同胞的爱，而非对土地的爱**。',
      glosses: [
        {
          id: 'g-di-ded-04',
          anchor: '规模以人类能力所及为限的社会',
          content:
            '上承亚里士多德《政治学》第七卷第四章（1326b）关于理想城邦规模的界定，即城邦公民人数须以彼此熟识品性、足以审慎推选官吏与裁断诉讼为限。十八世纪中叶日内瓦全邦人口约两万五千人，其中享有全体公民大会参政权的成年男性「公民」与「市民」仅约一千五百人。'
        }
      ]
    },
    {
      id: 'di-ded-p04',
      type: 'paragraph',
      num: '§ 04',
      fr: 'J’aurais voulu naître dans un pays où le souverain et le peuple ne pussent avoir qu’un seul et même intérêt, afin que tous les mouvements de la machine ne tendissent jamais qu’au bonheur commun ; ce qui ne pouvant se faire à moins que le peuple et le souverain ne soient une même personne, il s’ensuit que j’aurais voulu naître sous un gouvernement démocratique, sagement tempéré.',
      zh: '我本愿降生在这样一个国度：在那里，主权者与人民只能拥有同一个共同利益，从而使整部国家机器的一切运转永远只趋向于公共幸福；而这一点除非**人民与主权者本为同一人格**便无从实现，由此可见，我本愿降生在一种[经由明智节制的民主政府]{#g-di-ded-05}之下。',
      glosses: [
        {
          id: 'g-di-ded-05',
          anchor: '经由明智节制的民主政府',
          content:
            '十八世纪日内瓦宪政文献常将本邦政体界定为混合或节制型民主制（**aristo-démocratie**）：最高立法主权归于全体公民大会，而法案起草与日常行政则由选举产生的小议会、执政官及二百人议会分掌节制，区别于一切政务皆由民众大会直接决断的古雅典式纯粹民主制。'
        }
      ]
    },
    {
      id: 'di-ded-p05',
      type: 'paragraph',
      num: '§ 05',
      fr: 'J’aurais voulu vivre et mourir libre, c’est-à-dire tellement soumis aux lois, que ni moi ni personne n’en pût secouer l’honorable joug, ce joug salutaire et doux, que les têtes les plus fières portent d’autant plus docilement qu’elles sont faites pour n’en porter aucun autre.',
      zh: '我本愿生而自由，死亦自由，也就是说，如此彻底地服从法律，以至于无论是我还是任何别人，都无法挣脱法律那**光荣的羁轭**——这有益而温和的羁轭，愈是高傲的头颅便愈是温顺地担荷它，因为这样的头颅生来就不担荷任何别的羁轭。'
    },
    {
      id: 'di-ded-p06',
      type: 'paragraph',
      num: '§ 06',
      fr: 'J’aurais donc voulu que personne dans l’état n’eût pu se dire au-dessus de la loi, et que personne au-dehors n’en pût imposer que l’état fût obligé de reconnaître ; car, quelle que puisse être la constitution d’un gouvernement, s’il s’y trouve un seul homme qui ne soit pas soumis à la loi, tous les autres sont nécessairement à la discrétion de celui-là ; et s’il y a un chef national, et un autre chef étranger, quelque partage d’autorité qu’ils puissent faire, il est impossible que l’un et l’autre soient bien obéis et que l’état soit bien gouverné.',
      zh: '因此，我本愿邦国之内没有任何人能自称凌驾于法律之上，邦国之外也没有任何人能强加邦国不得不承认的法律；因为无论一个政府的体制如何，只要其中有一个人不服从法律，其余所有人就必然仰此人鼻息；而且，倘若既有[一个本国首脑，又有另一个外国首脑]{#g-di-ded-06}，无论他们怎样划分权限，这两者都不可能同时得到良好的服从，邦国也不可能得到良好的治理。',
      glosses: [
        {
          id: 'g-di-ded-06',
          anchor: '一个本国首脑，又有另一个外国首脑',
          content:
            '既指天主教君主国中本国世俗君主与外国罗马教宗分掌俗权与教权的二元管辖格局，亦呼应日内瓦在 1536 年宗教改革独立前曾同时受制于天主教亲王主教与萨伏依公爵双重权力的历史。宗教改革后，日内瓦加尔文宗教会完全置于本邦共和国法律与世俗议会统辖之下，不承认任何境外教会首脑。'
        }
      ]
    },
    {
      id: 'di-ded-p07',
      type: 'paragraph',
      num: '§ 07',
      fr: 'Je n’aurais point voulu habiter une République de nouvelle institution, quelques bonnes lois qu’elle pût avoir, de peur que le gouvernement, autrement constitué peut-être qu’il ne faudrait pour le moment, ne convenant pas aux nouveaux citoyens, ou les citoyens au nouveau gouvernement, l’état ne fût sujet à être ébranlé et détruit presque dès sa naissance; car il en est de la liberté comme de ces aliments solides et succulents, ou de ces vins généreux, propres à nourrir et fortifier les tempéraments robustes qui en ont l’habitude, mais qui accablent, ruinent et enivrent les faibles et délicats qui n’y sont point faits. Les peuples une fois accoutumés à des maîtres ne sont plus en état de s’en passer. S’ils tentent de secouer le joug, ils s’éloignent d’autant plus de la liberté, que, prenant pour elle une licence effrénée qui lui est opposée, leurs révolutions les livrent presque toujours à des séducteurs qui ne font qu’aggraver leurs chaînes. Le peuple romain lui-même, ce modèle de tous les peuples libres, ne fut point en état de se gouverner en sortant de l’oppression des Tarquins. Avili par l’esclavage et les travaux ignominieux qu’ils lui avaient imposés, ce n’était d’abord qu’une stupide populace qu’il fallut ménager et gouverner avec la plus grande sagesse, afin que, s’accoutumant peu-à-peu à respirer l’air salutaire de la liberté, ces ames énervées, ou plutôt abruties sous la tyrannie, acquissent par degrés cette sévérité de mœurs et cette fierté de courage qui en firent enfin le plus respectable de tous les peuples. J’aurais donc cherché pour ma patrie une heureuse et tranquille république, dont l’ancienneté se perdît en quelque sorte dans la nuit des temps, qui n’eût éprouvé que des atteintes propres à manifester et affermir dans ses habitants le courage et l’amour de la patrie, et où les citoyens, accoutumés de longue main à une sage indépendance, fussent, non seulement libres mais dignes de l’être.',
      zh: '我绝不愿居住在一个新近创立的共和国里，哪怕它拥有再好的法律；因为我担心政府当时的体制或许并不切合眼前所需，既不适合新公民，公民也不适应新政府，致使邦国几乎从诞生之日起便易于动摇乃至覆灭。盖因自由就好比那些扎实丰美的食物或醇烈的美酒，固然适宜滋养并强健习以为常的强壮体魄，却会压垮、摧毁并灌醉从未适应它们的孱弱娇嫩之躯。各民族一旦习惯了主人，便再也无法离开主人了。倘若他们试图挣脱羁轭，反而离自由愈发遥远，因为他们把与自由截然相反的恣意放纵错当成了自由，他们的革命几乎总是把他们交到那些只会加重其锁链的蛊惑者手中。就连罗马人民——这个一切自由民族的楷模——在刚刚摆脱[塔克文王室]{#g-di-ded-07}的压迫时，也还不具备自治的能力。由于饱受塔克文王室强加的奴役与屈辱劳役的摧残，他们起初不过是一群愚钝的乌合之众，必须以最大的智慧加以抚恤和治理，好让那些在暴政下萎靡不振、甚或沦如禽兽的灵魂，慢慢习惯于呼吸自由那有益健康的空气，渐次养成严整的风俗与刚毅的勇气，终至成为万民之中最可敬的民族。因此，我本会为自己寻觅这样一个幸福而安宁的共和国作为祖国：它的悠远历史在某种意义上隐没于幽渺的岁月深处，它所经受过的冲击恰足以激发并巩固居民的勇气与爱国热忱，而那里的公民早已久习于明智的独立，不仅享有自由，而且配得上自由。',
      glosses: [
        {
          id: 'g-di-ded-07',
          anchor: '塔克文王室',
          content:
            '指古罗马王政时代末代伊特鲁里亚王朝，尤指第七任国王「傲慢者塔克文」（卢基乌斯·塔克文·苏佩布斯，**Lucius Tarquinius Superbus**，传统纪年公元前 534—前 509 年在位）。据李维《自建城以来》第一卷第五十六章记载，傲慢者塔克文强征罗马平民开凿地下排污巨渠「马克西玛下水道」（**Cloaca Maxima**）并营建神庙与竞技场看台，罗马平民视挖掘地下沟渠为奇耻大辱（即下文所谓「屈辱劳役」），多人不堪苦役而自尽；公元前 509 年卢克丽霞受辱自尽后，布鲁图斯率众驱逐塔克文王室建立罗马共和国。李维第二卷第一章亦论及罗马民众初脱王政时还未成熟，赖共和初年执政官与元老院审慎抚驭方免于在党争中覆亡。'
        }
      ]
    },
    {
      id: 'di-ded-p08',
      type: 'paragraph',
      num: '§ 08',
      fr: 'J’aurais voulu me choisir une patrie détournée, par une heureuse impuissance, du féroce amour des conquêtes, et garantie, par une position encore plus heureuse, de la crainte de devenir elle-même la conquête d’un autre état ; une ville libre, placée entre plusieurs peuples dont aucun n’eût intérêt à l’envahir, et dont chacun eût intérêt d’empêcher les autres de l’envahir eux-mêmes ; une république, en un mot, qui ne tentât point l’ambition de ses voisins, et qui pût raisonnablement compter sur leur secours au besoin. Il s’ensuit que, dans une position si heureuse, elle n’aurait rien eu à craindre que d’elle-même, et que si ses citoyens s’étaient exercés aux armes, c’eût été plutôt pour entretenir chez eux cette ardeur guerrière et cette fierté de courage qui sied si bien à la liberté et qui en nourrit le goût, que par la nécessité de pourvoir à leur propre défense.',
      zh: '我本愿为自己选择这样一个祖国：一种幸运的弱小使它远离残暴的征服欲，而一种更为幸运的地理位置又保障它免于沦为他国征服猎物的恐惧；这是一座[坐落于若干民族之间的自由城邦]{#g-di-ded-08}，其中没有任何一国能从侵略它之中获利，每一国却都有利害关系阻止别国吞并它；简言之，这是一个既不诱发邻邦野心、在急难之时又能合理指望邻邦援助的共和国。由此可见，处在这般得天独厚的位置上，除了它自身之外，它无所畏惧；倘若它的公民习练武事，与其说是出于自卫的必要，不如说是为了在自己身上保持那股与自由相得益彰并滋养自由志趣的尚武热忱与豪迈勇气。',
      glosses: [
        {
          id: 'g-di-ded-08',
          anchor: '坐落于若干民族之间的自由城邦',
          content:
            '日内瓦地处西侧法兰西王国、南侧萨伏依公国（1720 年起为萨丁尼亚王国）与东北侧瑞士新教诸州（1584 年与伯尔尼、苏黎世缔结永久同市民同盟）三方交界要冲，三大邻邦相互制衡，任何一方均不容许他方吞并日内瓦。'
        }
      ]
    },
    {
      id: 'di-ded-p09',
      type: 'paragraph',
      num: '§ 09',
      fr: 'J’aurais cherché un pays où le droit de législation fût commun à tous les citoyens ; car qui peut mieux savoir qu’eux sous quelles conditions il leur convient de vivre ensemble dans une même société ? Mais je n’aurais pas approuvé des plébiscites semblables à ceux des Romains, où les chefs de l’état les plus intéressés à sa conservation étaient exclus des délibérations dont souvent dépendait son salut, et où, par une absurde inconséquence, les magistrats étaient privés des droits dont jouissaient les simples citoyens.',
      zh: '我本会寻觅这样一个国度：在那里，**立法权为全体公民所共有**；因为除了他们自己，谁还能更清楚他们适宜在怎样的条件下共同生活在同一个社会里呢？但我绝不会赞同类似[罗马人那样的平民会决议]{#g-di-ded-09}——在那种制度下，与国家存亡休戚相关的国家首脑们反倒被排斥在往往决定国家安危的议事之外，而且由于一种荒谬的自相矛盾，行政长官竟被剥夺了普通公民所享有的权利。',
      glosses: [
        {
          id: 'g-di-ded-09',
          anchor: '罗马人那样的平民会决议',
          content:
            '法语 **plébiscites** 源自拉丁语 **plebiscitum**（由 **plebs**「平民」与 **scitum**「决议」合成），指古罗马共和国由平民保民官召集「平民部落大会」（**concilium plebis**）表决通过的法令。依罗马共和宪制，贵族（**patricii**）及出身贵族的元老、高级政务官均被排斥在平民会之外，无权列席和表决；公元前 287 年《霍腾西乌斯法》（**Lex Hortensia**）颁布后，平民会决议无需元老院追认即对包括贵族在内的全体罗马公民具有等同于法律的普遍约束力。日内瓦全体公民大会则由执政官与小议会议员以公民身份出席主持并参与表决。'
        }
      ]
    },
    {
      id: 'di-ded-p10',
      type: 'paragraph',
      num: '§ 10',
      fr: 'Au contraire, j’aurais désiré que, pour arrêter les projets intéressés et mal conçus, et les innovations dangereuses qui perdirent enfin les Athéniens, chacun n’eût pas le pouvoir de proposer de nouvelles lois à sa fantaisie ; que ce droit appartînt aux seuls magistrats ; qu’ils en usassent même avec tant de circonspection, que le peuple, de son côté, fût si réservé à donner son consentement à ces lois, et que la promulgation ne pût s’en faire qu’avec tant de solennité, qu’avant que la constitution fût ébranlée, on eût le temps de se convaincre que c’est surtout la grande antiquité des lois qui les rend saintes et vénérables ; que le peuple méprise bientôt celles qu’il voit changer tous les jours, et qu’en s’accoutumant à négliger les anciens usages, sous prétexte de faire mieux, on introduit souvent de grands maux pour en corriger de moindres.',
      zh: '恰恰相反，为了遏制那些心怀私利、虑事草率的企图，以及那些[最终断送了雅典人的危险革新]{#g-di-ded-10}，我本会希望：并非人人都有权随心所欲地提议新法，这一权力只归行政长官所有；甚而行政长官在行使这一权力时也极其审慎，人民那一方对批准这些法律亦格外矜持，而法律的颁布更须遵循无比庄严隆重的程序，从而在宪制受到动摇之前，人们有充分时间确信，**正是法律的悠远古意才使法律变得神圣可敬**；人民一旦看见法律朝令夕改，很快就会对它心生轻蔑；而一旦习惯于借口改良而抛弃古老惯例，人们往往为了纠正较小的弊病而引入巨大的祸患。',
      glosses: [
        {
          id: 'g-di-ded-10',
          anchor: '最终断送了雅典人的危险革新',
          content:
            '在古雅典直接民主制下，任何成年男性公民皆可在公民大会（**Ekklesia**）提出法令动议；伯罗奔尼撒战争后期（如公元前 406 年阿吉纽西海战后雅典公民大会受煽动违背法定审判程序集体处死八名胜战将军），演说家频繁借民众一时激情更改法度，亚里士多德《政治学》第四卷第四章曾将这种以群众临时政令凌驾常法的政体批评为极端平民政体。与之相对，日内瓦 1738 年《调停规章》第三条规定，未经小议会与二百人议会先行审议提交，任何法案均不得交由全体公民大会表决。'
        }
      ]
    },
    {
      id: 'di-ded-p11',
      type: 'paragraph',
      num: '§ 11',
      fr: 'J’aurais fui surtout, comme nécessairement mal gouvernée, une république où le peuple, croyant pouvoir se passer de ses magistrats, ou ne leur laisser qu’une autorité précaire, aurait imprudemment gardé l’administration des affaires civiles et l’exécution de ses propres lois : telle dut être la grossière constitution des premiers gouvernements sortant immédiatement de l’état de nature ; et tel fut encore un des vices qui perdirent la république d’Athènes.',
      zh: '我尤其会逃避这样一种必然治理败坏的共和国：在那里，人民自以为可以撇开行政长官，或者只给他们留下朝不保夕的权威，竟轻率地把日常民政的管理与自身法律的执行揽在自己手里；刚刚脱离自然状态的最初政府，其粗陋体制想必便是如此；而这同样也是断送雅典共和国的弊病之一。'
    },
    {
      id: 'di-ded-p12',
      type: 'paragraph',
      num: '§ 12',
      fr: 'Mais j’aurais choisi celle où les particuliers, se contentant de donner la sanction aux lois, et de décider en corps et sur le rapport des chefs les plus importantes affaires publiques, établiraient des tribunaux respectés, en distingueraient avec soin les divers départements, éliraient d’année en année les plus capables et les plus intègres de leurs concitoyens pour administrer la justice et gouverner l’état, et où la vertu des magistrats portant ainsi témoignage de la sagesse du peuple, les uns et les autres s’honoreraient mutuellement. De sorte que si jamais de funestes malentendus venaient à troubler la concorde publique, ces temps mêmes d’aveuglement et d’erreurs fussent marqués par des témoignages de modération, d’estime réciproque, et d’un commun respect pour les lois ; présages et garants d’une réconciliation sincère et perpétuelle.',
      zh: '相反，我本会选择这样的共和国：在那里，公民个人满足于批准法律，并根据首脑们的报告集体决断最重大的公共事务；他们设立受人尊崇的法庭，审慎区分各个部门的职掌，[按年从同胞公民中选出最有才能、最为廉洁之士]{#g-di-ded-11}来执掌司法与治理邦国；在那里，行政长官的美德印证着人民的明智，双方彼此敬重。如此一来，倘若[不幸的误解一旦扰乱了公共和睦]{#g-di-ded-12}，即便在那些盲目与迷误的时日里，也依然处处可见节制、互重与共同尊奉法律的明证——而这正是真诚而永久的和解的先兆与保证。',
      glosses: [
        {
          id: 'g-di-ded-11',
          anchor: '按年从同胞公民中选出最有才能、最为廉洁之士',
          content:
            '日内瓦全体公民大会每年一月第一个星期日在圣彼得大教堂集会，从二百人议会与小议会拟定的候选人名单中投票选出四名「执政官」（**Syndics**），任期一年，卸任满三年后方可再度当选。'
        },
        {
          id: 'g-di-ded-12',
          anchor: '不幸的误解一旦扰乱了公共和睦',
          content:
            '指 1734 至 1738 年日内瓦宪制危机与武装冲突。当时小议会未经全体公民大会批准径自增税扩建城防，引发市民代表派抗争，1737 年 8 月城内爆发流血巷战（当年二十五岁返乡料理母亲遗产继承的卢梭曾亲眼目睹此役，见《忏悔录》第五卷）。后经法兰西王国及瑞士苏黎世、伯尔尼两州派特使调停，全体公民大会于 1738 年 5 月 8 日高票通过四十四条《调停规章》（**Règlement de l’illustre Médiation**），重申全体公民大会的主权立法、赋税与选举权，同时确认小议会的行政与提案权，平息了长达四年的内乱。'
        }
      ]
    },
    {
      id: 'di-ded-p13',
      type: 'paragraph',
      num: '§ 13',
      fr: 'Tels sont, magnifiques, très-honorés, et souverains seigneurs, les avantages que j’aurais recherchés dans la patrie que je me serais choisie. Que si la Providence y avait ajouté de plus une situation charmante, un climat tempéré, un pays fertile, et l’aspect le plus délicieux qui soit sous le ciel, je n’aurais désiré, pour combler mon bonheur, que de jouir de tous ces biens dans le sein de cette heureuse patrie, vivant paisiblement dans une douce société avec mes concitoyens, exerçant envers eux, et à leur exemple, l’humanité, l’amitié et toutes les vertus, et laissant après moi l’honorable mémoire d’un homme de bien et d’un honnête et vertueux patriote.',
      zh: '显赫、尊贵而享有主权的诸位大人，倘若由我自己挑选祖国，我所要寻觅的优越条件便是如此。假使天意在此之外更赐予它迷人的地理形势、温和的气候、肥沃的土地，以及普天之下最赏心悦目的风光，那么，为使我的幸福臻于圆满，我唯一的愿望便是在这幸福祖国的怀抱里安享这一切福祉，在与同胞公民亲切相处的温厚情谊中平静度日，以他们为榜样向他们践行仁爱、友谊与一切美德，并在身后留下一位君子、一位正直而有德的爱国者的光荣纪念。'
    },
    {
      id: 'di-ded-p14',
      type: 'paragraph',
      num: '§ 14',
      fr: 'Si, moins heureux ou trop tard sage, je m’étais vu réduit à finir en d’autres climats une infirme et languissante carrière, regrettant inutilement le repos et la paix dont une jeunesse imprudente m’aurait privé, j’aurais du moins nourri dans mon ame ces mêmes sentiments dont je n’aurais pu faire usage dans mon pays ; et pénétré d’une affection tendre et désintéressée pour mes concitoyens éloignés, je leur aurais adressé du fond de mon cœur à peu près le discours suivant :',
      zh: '倘若我福分较浅，抑或醒悟太迟，眼看自己沦落异乡，不得不在他方水土走完一段抱病衰颓的生涯，徒然追悔那因少年鲁莽而痛失的安宁与平静，我至少也会在灵魂深处涵养这些无缘在故国践行的情怀；怀着对远方同胞公民温柔而无私的深情，我定会从心底向他们说出大略如下的一番话：'
    },
    {
      id: 'di-ded-p15',
      type: 'paragraph',
      num: '§ 15',
      fr: 'Mes chers concitoyens, ou plutôt mes frères, puisque les liens du sang ainsi que les lois nous unissent presque tous, il m’est doux de ne pouvoir penser à vous sans penser en même temps à tous les biens dont vous jouissez, et dont nul de vous peut-être ne sent mieux le prix que moi qui les ai perdus. Plus je réfléchis sur votre situation politique et civile, et moins je puis imaginer que la nature des choses humaines puisse en comporter une meilleure. Dans tous les autres gouvernements, quand il est question d’assurer le plus grand bien de l’état, tout se borne toujours à des projets en idées, et tout au plus à de simples possibilités : pour vous, votre bonheur est tout fait, il ne faut qu’en jouir ; et vous n’avez plus besoin, pour devenir parfaitement heureux, que de savoir vous contenter de l’être. Votre souveraineté, acquise ou recouvrée à la pointe de l’épée, et conservée durant deux siècles à force de valeur et de sagesse, est enfin pleinement et universellement reconnue. Des traités honorables fixent vos limites, assurent vos droits, et affermissent votre repos. Votre constitution est excellente, dictée par la plus sublime raison, et garantie par des puissances amies et respectables ; votre état est tranquille ; vous n’avez ni guerres ni conquérants à craindre ; vous n’avez point d’autres maîtres que de sages lois que vous avez faites, administrées par des magistrats intègres qui sont de votre choix ; vous n’êtes ni assez riches pour vous énerver par la mollesse et perdre dans de vaines délices le goût du vrai bonheur et des solides vertus, ni assez pauvres pour avoir besoin de plus de secours étrangers que ne vous en procure votre industrie ; et cette liberté précieuse qu’on ne maintient chez les grandes nations qu’avec des impôts exorbitants, ne vous coûte presque rien à conserver.',
      zh: '我亲爱的同胞公民们，或者更确切地说，我的兄弟们——因为血缘的纽带正如法律一样将我们几乎所有人联结在一起——每当我想到你们，便不能不同时想到你们所享有的一切福祉，这令我备感甘美；而这些福祉的珍贵，你们当中或许谁也不如我这个已经失去它们的人体会得更深。我愈是思索你们的政治与民事处境，就愈是难以想象人事的本性还能容许一种比这更好的境况。在所有其他政府里，每当谈及保障国家的最大福祉，一切总不过停留在构想中的方案，至多也只是纯粹的可能性；而对你们来说，你们的幸福早已铸就，只需安享其成；要获得十全十美的幸福，你们所需的只是懂得安于自己已有的幸福。你们的主权凭剑锋赢得或光复，依靠英勇与智慧守护了两百年，如今终于获得了完全而普遍的承认。[体面的条约划定了你们的疆界]{#g-di-ded-13}，保障了你们的权利，巩固了你们的安宁。你们的宪制优越无比，由最崇高的理性所口授，并受到友邦与可敬强权的担保；你们的邦国平静安稳，既无战争亦无征服者足惧；除了你们亲自制定的明智法律，并由你们自己选出的廉洁行政长官加以施行之外，你们没有任何别的主人；你们既不至于富到因奢靡而萎靡不振、在虚浮的享乐中丧失对真正幸福与坚实美德的志趣，也不至于穷到在本邦百工技艺所得之外还需仰赖更多外来救济；而在大国必须靠苛捐重税才能维系的这份宝贵自由，你们几乎不费分文便可长保无虞。',
      glosses: [
        {
          id: 'g-di-ded-13',
          anchor: '体面的条约划定了你们的疆界',
          content:
            '日内瓦于 1535 至 1536 年摆脱天主教主教与萨伏依公国建立独立共和国，并于 1602 年 12 月击退萨伏依公爵查理-埃马纽埃尔一世的夜间奇袭（「登城节」之役，**L’Escalade**），至此恰逾两百年。然萨伏依王室长期拒绝在法理上承认日内瓦主权，直至 1749 年日内瓦与法兰西签订划界条约，以及 1754 年 6 月 3 日与萨丁尼亚国王（萨伏依王室）正式签署《都灵条约》（**Traité de Turin**），萨伏依方彻底放弃对日内瓦的历史领主权主张并划定边界。下文所谓「受到友邦与可敬强权的担保」，则指 1738 年《调停规章》由法国、苏黎世与伯尔尼三方共同担保。'
        }
      ]
    },
    {
      id: 'di-ded-p16',
      type: 'paragraph',
      num: '§ 16',
      fr: 'Puisse durer toujours, pour le bonheur de ses citoyens et l’exemple des peuples, une république si sagement et si heureusement constituée ! Voilà le seul vœu qui vous reste à faire, et le seul soin qui vous reste à prendre. C’est à vous seuls désormais, non à faire votre bonheur, vos ancêtres vous en ont évité la peine, mais à le rendre durable par la sagesse d’en bien user. C’est de votre union perpétuelle, de votre obéissance aux lois, de votre respect pour leurs ministres, que dépend votre conservation. S’il reste parmi vous le moindre germe d’aigreur ou de défiance, hâtez-vous de le détruire, comme un levain funeste d’où résulteraient tôt ou tard vos malheurs et la ruine de l’état. Je vous conjure de rentrer tous au fond de votre cœur, et de consulter la voix secrète de votre conscience. Quelqu’un parmi vous connaît-il dans l’univers un corps plus intègre, plus éclairé, plus respectable que celui de votre magistrature ? Tous ses membres ne vous donnent-ils pas l’exemple de la modération, de la simplicité de mœurs, du respect pour les lois, et de la plus sincère réconciliation ? Rendez donc sans réserve à de si sages chefs cette salutaire confiance que la raison doit à la vertu ; songez qu’ils sont de votre choix, qu’ils le justifient, et que les honneurs dus à ceux que vous avez constitués en dignité retombent nécessairement sur vous-mêmes. Nul de vous n’est assez peu éclairé pour ignorer qu’où cessent la vigueur des lois et l’autorité de leurs défenseurs, il ne peut y avoir ni sûreté ni liberté pour personne. De quoi s’agit-il donc entre vous, que de faire de bon cœur et avec une juste confiance ce que vous seriez toujours obligés de faire par un véritable intérêt, par devoir et par raison ? Qu’une coupable et funeste indifférence pour le maintient de la constitution ne vous fasse jamais négliger au besoin les sages avis des plus éclairés et des plus zélés d’entre vous ; mais que l’équité, la modération, la plus respectueuse fermeté, continuent de régler toutes vos démarches, et de montrer en vous, à tout l’univers, l’exemple d’un peuple fier et modeste, aussi jaloux de sa gloire que de sa liberté. Gardez-vous surtout, et ce sera mon dernier conseil, d’écouter jamais des interprétations sinistres et des discours envenimés, dont les motifs secrets sont souvent plus dangereux que les actions qui en sont l’objet. Toute une maison s’éveille et se tient en alarmes aux premiers cris d’un bon et fidèle gardien qui n’aboie jamais qu’à l’approche des voleurs ; mais on hait l’importunité de ces animaux bruyants qui troublent sans cesse le repos public, et dont les avertissements continuels et déplacés ne se font pas même écouter au moment qu’ils sont nécessaires.',
      zh: '愿这样一个如此明智、如此幸运地建立起来的共和国，为了它公民的幸福，也为了给万民树立楷模，能够永世长存！这便是留待你们许下的唯一心愿，也是留待你们操持的唯一要务。从今往后，全靠你们自己——不是去缔造幸福，你们的先辈已为你们省去了这份辛劳，而是凭善用幸福的智慧使它历久弥坚。你们的存续，全系于你们永久的团结、对法律的服从以及对执法官员的尊重。倘若你们中间还残存着丝毫怨怼或猜忌的苗头，请赶紧将它铲除，犹如铲除一团迟早会酿成你们的灾祸与国家覆亡的毒酵。我恳求你们人人都返归自己内心深处，倾听良知那隐秘的声音。你们当中有谁知道世上还有比你们的行政长官团体更廉洁、更开明、更可敬的机构吗？它的全体成员岂不都在节制、风俗淳朴、尊奉法律与最真诚的和解上为你们树立了榜样吗？那就请毫不保留地把理性理应献给美德的那份有益信任，归还给如此明智的首脑们吧；请想一想，他们本是由你们选出的，他们也无愧于这一选择，而归于那些由你们推上尊位之人的荣耀，必然也会回落到你们自己身上。你们当中没有谁会蒙昧到不知晓：**凡是法律的效力与护法者的权威终止之处，任何人都绝无安全与自由可言**。那么，在你们之间还有什么别的事可做，岂不就是怀着赤诚与正当的信任，甘心情愿地去履行你们出于真正利益、出于义务与理性本就时刻应当履行的事吗？切莫让对维护宪制的罪恶而致命的冷漠，使你们在必要之时忽视了你们当中最开明、最热忱之士的明智忠告；愿公道、节制与最恭谨的坚定继续规范你们的一切举措，向天下万邦展现你们作为一个既刚毅又谦逊、珍视自身荣光一如珍视自由的民族的典范。最后也是我唯一的临别忠告：千万警惕，切勿听信那些阴险的曲解与恶毒的言论，其隐秘动机往往比它们所针对的行为更加危险。忠实可靠的看家好狗只在盗贼逼近时才吠叫，它的第一声警吠便足以唤醒满宅之人严阵以待；而那些没完没了扰乱公共安宁的聒噪畜生，只会令人厌恶它们的烦扰，它们那连篇累牍、不合时宜的警报，即便到了真正危急的关头也不会有人理会。'
    },
    {
      id: 'di-ded-p17',
      type: 'paragraph',
      num: '§ 17',
      fr: 'Et vous magnifiques et très-honorés seigneurs, vous, dignes et respectables magistrats d’un peuple libre; permettez-moi de vous offrir en particulier mes hommages et mes devoirs. S’il y a dans le monde un rang propre à illustrer ceux qui l’occupent, c’est sans doute celui que donnent les talents et la vertu, celui dont vous vous êtes rendus dignes, et auquel vos concitoyens vous ont élevés. Leur propre mérite ajoute encore au vôtre un nouvel éclat ; et, choisis par des hommes capables d’en gouverner d’autres pour les gouverner eux-mêmes, je vous trouve autant au-dessus des autres magistrats, qu’un peuple libre, et surtout celui que vous avez l’honneur de conduire, est, par ses lumières et par sa raison, au-dessus de la populace des autres états.',
      zh: '至于诸位，显赫而尊贵的诸位大人，你们这些自由人民的堪当重任、受人敬重的行政长官，请允许我专门向诸位呈献我的敬意与恭顺之忱。倘若世上有一种地位足以使居其位者增光添彩，那无疑就是由才干与美德所赋予的地位，就是诸位凭自身品格堪以胜任、并由同胞公民将诸位推举上去的地位。他们自身的优秀品质更为诸位的功德平添了新的光辉；诸位被那些本有能力治理他人的人们推选出来治理他们自己，在我看来，诸位高出其他邦国官员的程度，正如同自由的人民——尤其是诸位有幸领导的这一人民——凭其见识与理性高出其他国家乌合之众的程度一样。'
    },
    {
      id: 'di-ded-p18',
      type: 'paragraph',
      num: '§ 18',
      fr: 'Qu’il me soit permis de citer un exemple dont il devrait rester de meilleures traces, et qui sera toujours présent à mon cœur. Je ne me rappelle point sans la plus douce émotion la mémoire du vertueux citoyen de qui j’ai reçu le jour, et qui souvent entretint mon enfance du respect qui vous était dû. Je le vois encore, vivant du travail de ses mains, et nourrissant son ame des vérités les plus sublimes. Je vois Tacite, Plutarque et Grotius, mêlés devant lui avec les instruments de son métier. Je vois à ses côtés un fils, chéri recevant avec trop peu de fruit les tendres instructions du meilleur des pères. Mais si les égarements d’une folle jeunesse me firent oublier durant un temps de si sages leçons, j’ai le bonheur d’éprouver enfin que, quelque penchant qu’on ait vers le vice, il est difficile qu’une éducation dont le cœur se mêle reste perdue pour toujours.',
      zh: '请允许我举出一个本应在我身上留下更佳印记、却将永远铭刻在我心头的榜样。每当追怀[赋予我生命的那位有德公民]{#g-di-ded-14}，我无不心潮温热——在我童年时代，他曾常常教诲我对诸位理应怀有的敬意。我仿佛至今仍看见他靠双手劳作维生，同时以最崇高的真理滋养自己的灵魂。我看见[塔西佗、普鲁塔克]{#g-di-ded-15}与[格劳秀斯]{#g-di-ded-16}的著作同他的手艺工具混放在他面前。我看见在他身旁有一个备受疼爱的儿子，却未能好好领受这位天下慈父的谆谆教诲。然而，倘若荒唐青春的迷途曾令我一度忘却如此明智的训导，我终究有幸亲身体会到：无论一个人对恶习怀有怎样的倾向，凡是倾注了真心的教育，终归难以彻底泯灭。',
      glosses: [
        {
          id: 'g-di-ded-14',
          anchor: '赋予我生命的那位有德公民',
          content:
            '指卢梭之父伊萨克·卢梭（**Isaac Rousseau**，1672—1747）。卢梭家族系十六世纪中叶自法国迁居日内瓦的胡格诺新教徒后裔，1555 年获日内瓦市民籍，至伊萨克一代世袭最高等级的「公民」（**Citoyen**）身份。伊萨克出身日内瓦精密钟表匠阶层（曾远赴君士坦丁堡任奥斯曼宫廷制表师）。卢梭之母苏珊·贝尔纳在产后九日病逝，据《忏悔录》第一卷追述，伊萨克常在制表工作台前边劳作边与幼年卢梭通宵诵读古史与经典；1722 年伊萨克因与退伍军官发生佩剑纠纷拒不屈服，迁居伯尔尼领地尼永，1747 年卒于该地。'
        },
        {
          id: 'g-di-ded-15',
          anchor: '塔西佗、普鲁塔克',
          content:
            '古罗马史学家塔西佗（**Publius Cornelius Tacitus**，约 56—约 120）以《编年史》与《历史》剖析罗马帝制暴政与自由衰亡；古希腊传记作家普鲁塔克（**Plutarchus**，约 46—约 120）所著《希腊罗马名人传》（雅克·阿米奥十六世纪法译本为卢梭外祖父遗藏）则是卢梭毕生最推崇的共和公民德性读本。'
        },
        {
          id: 'g-di-ded-16',
          anchor: '格劳秀斯',
          content:
            '胡果·格劳秀斯（**Hugo Grotius**，荷兰语原名 **Huig de Groot**，1583—1645），荷兰法学家、人文主义学者，近代自然法学派与国际法奠基人。因卷入荷兰阿米尼乌斯教派政争被判终身监禁，1621 年藏身书箱越狱流亡法国，1625 年在巴黎出版拉丁语代表作《战争与和平法》（**De jure belli ac pacis**；十八世纪法语学界通行让·巴贝拉克 1724 年法译评注本），主张脱离神学教派纷争，以人类理性与「社会性本能」重建自然法与万民法体系。'
        }
      ]
    },
    {
      id: 'di-ded-p19',
      type: 'paragraph',
      num: '§ 19',
      fr: 'Tels sont, magnifiques et très-honorés seigneurs, les citoyens et même les simples habitants nés dans l’état que vous gouvernez ; tels sont ces hommes instruits et sensés dont, sous le nom d’ouvriers et de peuple, on a chez les autres nations des idées si basses et si fausses. Mon père, je l’avoue avec joie, n’était point distingué parmi ses concitoyens, il n’était que ce qu’ils sont tous, et, tel qu’il était, il n’y a point de pays où sa société n’eût été recherchée, cultivée, et même avec fruit, par les plus honnêtes gens. Il ne m’appartient pas, et graces au ciel, il n’est pas nécessaire de vous parler des égards que peuvent attendre de vous des hommes de cette trempe, vos égaux par l’éducation ainsi que par les droits de la nature et de la naissance ; vos inférieurs par leur volonté, par la préférence qu’ils devaient à votre mérite, qu’ils lui ont accordée, et pour laquelle vous leur devez à votre tour une sorte de reconnaissance. J’apprends avec une vive satisfaction de combien de douceur et de condescendance vous tempérez avec eux la gravité convenable aux ministres des lois ; combien vous leur rendez en estime et en attentions ce qu’ils vous doivent d’obéissance et de respect ; conduite pleine de justice et de sagesse, propre à éloigner de plus en plus la mémoire des événements malheureux qu’il faut oublier pour ne les revoir jamais ; conduite d’autant plus judicieuse que ce peuple équitable et généreux se fait un plaisir de son devoir, qu’il aime naturellement à vous honorer, et que les plus ardents à soutenir leurs droits sont les plus portés à respecter les vôtres.',
      zh: '显赫而尊贵的诸位大人，[生于诸位所治邦国之内的公民乃至普通居民]{#g-di-ded-17}便是如此；这些有教养、明事理的人便是如此，而在其他国度里，人们在「工匠」和「平民」的名目下对这类人却抱有那般鄙薄而谬妄的成见。我欣喜地坦承，家父在他的同胞公民当中绝非出类拔萃的人物，他不过是他们人人皆有的本色；然而就凭他那样的本色，无论在哪个国家，最体面的君子也都会乐于结交他、亲近他，甚而从与他的交往中获益。像这样有骨气的人，在教养上，正如在自然与出身所赋予的权利上一样，本与诸位平等；他们只是出于自己的意志，出于他们理应给予并确实给予了诸位功德的推重，才居于诸位之下，而诸位反过来也为此欠他们一份感念之情——他们有权指望从诸位那里得到怎样的礼遇，这本轮不到我来置喙，而且谢天谢地，也根本无须我来多言。我怀着深切的欣慰获悉，诸位在对待他们时，以何等的温厚与谦和调剂了执法大臣应有的庄重，又以何等的敬重与体恤回报他们对诸位应尽的服从与尊敬；这种充满公正与智慧的举止，正足以使那些为了永不再见就必须忘却的不幸往事的记忆渐行渐远；况且这一公道而慷慨的人民素来以尽责为乐，生性喜爱尊崇诸位，其中最热切捍卫自身权利的人，往往也最乐意尊重诸位的权利，这就使诸位的行事愈发显得深谋远虑。',
      glosses: [
        {
          id: 'g-di-ded-17',
          anchor: '生于诸位所治邦国之内的公民乃至普通居民',
          content:
            '十八世纪日内瓦城内居民按法权严格划分为四个等级：**公民**（**Citoyens**），由公民或市民在日内瓦城内所生的成年男性子嗣，享有全体公民大会表决权及当选执政官与小议会议员的完整参政权；**市民**（**Bourgeois**），经缴费或特许入籍者及其非本城出生的子嗣，可出席全体公民大会但不得担任执政官或进入小议会；**侨民**（**Habitants**），获准缴费定居的外来移民，无参政权；**土生居民**（**Natifs**，即此处所谓「生于邦国之内的普通居民」**simples habitants nés dans l’état**），系侨民在日内瓦本地繁衍的后代，虽世代生于斯土且占城市人口多数，却无全体公民大会参政权，亦受行会与公职限制。'
        }
      ]
    },
    {
      id: 'di-ded-p20',
      type: 'paragraph',
      num: '§ 20',
      fr: 'Il ne doit pas être étonnant que les chefs d’une société civile en aiment la gloire et le bonheur ; mais il l’est trop pour le repos des hommes que ceux qui se regardent comme les magistrats, ou plutôt comme les maîtres d’une patrie plus sainte et plus sublime, témoignent quelque amour pour la patrie terrestre qui les nourrit. Qu’il m’est doux de pouvoir faire en notre faveur une exception si rare, et placer au rang de nos meilleurs citoyens ces zélés dépositaires des dogmes sacrés autorisés par les lois, ces vénérables pasteurs des ames, dont la vive et douce éloquence porte d’autant mieux dans les cœurs les maximes de l’Évangile, qu’ils commencent toujours par les pratiquer eux-mêmes ! Tout le monde sait avec quel succès le grand art de la chaire est cultivé à Genève. Mais, trop accoutumés à voir dire d’une manière et faire d’une autre, peu de gens savent jusqu’à quel point l’esprit du christianisme, la sainteté des mœurs, la sévérité pour soi-même et la douceur pour autrui, règnent dans le corps de nos ministres. Peut-être appartient-il à la seule ville de Genève de montrer l’exemple édifiant d’une aussi parfaite union entre une société de théologiens et de gens de lettres ; c’est en grande partie sur leur sagesse et leur modération reconnues, c’est sur leur zèle pour la prospérité de l’état que je fonde l’espoir de son éternelle tranquillité ; et je remarque, avec un plaisir mêlé d’étonnement et de respect, combien ils ont d’horreur pour les affreuses maximes de ces hommes sacrés et barbares dont l’histoire fournit plus d’un exemple, et qui, pour soutenir les prétendus droits de Dieu, c’est-à-dire leurs intérêts, étaient d’autant moins avares du sang humain, qu’ils se flattaient que le leur serait toujours respecté.',
      zh: '公民社会的领袖们热爱本邦的荣光与幸福，这本不足为奇；但就人类的安宁而言，那些自视为一个更神圣、更崇高祖国的官长——甚或主人——的人，竟也能对养育他们的尘世祖国表现出几分热爱，这却实在太过罕见了。能够为我们自己举出这样一个难能可贵的例外，把这些热忱守护着由法律认准的神圣教义的人、这些可敬的灵魂牧者置于我们最优秀公民的行列，这令我何等欣悦！他们生动而温雅的雄辩之所以愈发能将《福音书》的箴言送入人心，是因为他们总是率先身体力行。世人皆知讲坛布道的伟大艺术在日内瓦修习得何等成功；然而人们见惯了言行不一，很少有人知晓基督教的精神、风俗的圣洁、律己之严与待人之宽在[我国牧师团]{#g-di-ded-18}中盛行到了何种地步。能够展现出神学家与文人学士组成的团体之间如此融洽无间的感人典范，这或许唯独属于日内瓦一城；我对本邦永久安宁的期盼，在很大程度上正寄托于他们公认的睿智与温和，寄托于他们对国家昌盛的热忱；同时我怀着夹杂着惊叹与敬意的欣喜注意到，他们对史册中屡见不鲜的那类神圣而野蛮之徒的可怖信条深恶痛绝——那些人为了维护所谓上帝的权利，亦即他们自己的私利，挥霍人血毫不吝惜，因为他们自诩自己的血永远会受到敬畏与豁免。',
      glosses: [
        {
          id: 'g-di-ded-18',
          anchor: '我国牧师团',
          content:
            '指 1541 年约翰·加尔文《教会法规》创立的日内瓦「牧师团」（**Vénérable Compagnie des Pasteurs**）。进入十八世纪后，经让-阿尔方斯·图雷蒂尼等人改革，日内瓦加尔文宗神学渐由早期严苛教条转向重道德实践、自然理性与宗教宽容的「开明正统派」，雅克·韦尔内等牧师同时兼任日内瓦学院人文学者并与启蒙文人往来。日内瓦教会隶属共和国世俗法律监管，故上文称其所守教义为「由法律认准的神圣教义」。'
        }
      ]
    },
    {
      id: 'di-ded-p21',
      type: 'paragraph',
      num: '§ 21',
      fr: 'Pourrais-je oublier cette précieuse moitié de la république qui fait le bonheur de l’autre, et dont la douceur et la sagesse y maintiennent la paix et les bonnes mœurs ? Aimables et vertueuses citoyennes, le sort de votre sexe sera toujours de gouverner le nôtre. Heureux quand votre chaste pouvoir, exercé seulement dans l’union conjugale, ne se fait sentir que pour la gloire de l\'état et le bonheur public ! C’est ainsi que les femmes commandaient à Sparte, et c’est ainsi que vous méritez de commander à Genève. Quel homme barbare pourrait résister à la voix de l’honneur et de la raison dans la bouche d’une tendre épouse ? et qui ne mépriserait un vain luxe, en voyant votre simple et modeste parure, qui, par l’éclat qu’elle tient de vous, semble être la plus favorable à la beauté ? C’est à vous de maintenir toujours, par votre aimable et innocent empire, et par votre esprit insinuant, l’amour des lois dans l’état et la concorde parmi les citoyens ; de réunir, par d’heureux mariages, les familles divisées, et surtout de corriger, par la persuasive douceur de vos leçons, et par les graces modestes de votre entretien, les travers que nos jeunes gens vont prendre en d’autres pays, d’où, au lieu de tant de choses utiles dont ils pourraient profiter, ils ne rapportent, avec un ton puéril et des airs ridicules pris parmi des femmes perdues, que de l’admiration de je ne sais quelles prétendues grandeurs, frivoles dédommagements de la servitude, qui ne vaudront jamais l’auguste liberté. Soyez donc toujours ce que vous êtes, les chastes gardiennes des mœurs et les doux liens de la paix ; et continuez de faire valoir, en toute occasion, les droits du cœur et de la nature au profit du devoir et de la vertu.',
      zh: '我又岂能忘却共和国那宝贵的另一半？正是她们成就了那一半的幸福，以她们的温柔与智慧维系着邦国的和平与淳良风俗。可亲而有德的女公民们，你们这一性别的宿命，永远是统御我们这一性别。当你们那贞洁的权柄只在婚姻结合中施展、只为国家的荣光与公共幸福而彰显时，那是何等有幸！[当年妇女在斯巴达便是这样发号施令的]{#g-di-ded-19}，而你们在日内瓦也配得上这样发号施令。试问哪一个粗野的男子，能抗拒温柔爱妻口中道出的荣誉与理性之声？又有谁看见你们简朴端庄的服饰——它因你们赋予它的光彩，反倒显得最能衬托美丽——而不鄙弃虚浮的奢华呢？全靠你们凭那可亲而纯洁的感召力，凭你们善解人意的心智，在邦国中常保对法律的热爱，在公民间常保和睦；借美满的联姻弥合分裂的家族；尤其要靠你们规劝中令人信服的温婉与谈吐间端庄的雅致，矫正我国青年奔赴异国染上的恶习——他们本可从外邦汲取许多有益之物，结果却只从堕落妇人堆里学来一副幼稚腔调与可笑派头，带回对不知什么所谓繁华排场的倾慕，而那些不过是奴役状态的轻浮补偿，永远抵不上庄严神圣的自由。因此，愿你们永远保持本色，做风俗的贞洁守护者与和平的温柔纽带；并继续在一切场合伸张心灵与自然的权利，以裨益义务与美德。',
      glosses: [
        {
          id: 'g-di-ded-19',
          anchor: '当年妇女在斯巴达便是这样发号施令的',
          content:
            '典出普鲁塔克《莱库古传》第十四章及《拉科尼亚妇女格言集》：曾有外邦女子对斯巴达王列奥尼达之妻戈尔戈（**Gorgo**）说：「你们拉科尼亚女人是天下唯一能支配男人的女人。」戈尔戈答道：「因为只有我们才生育真正的男人。」此外，日内瓦自宗教改革以来长期施行《禁奢法令》（**Lois somptuaires**），严格限制市民服饰的金银刺绣、蕾丝、珠宝与丝绒用度，即下文所谓「简朴端庄的服饰」。'
        }
      ]
    },
    {
      id: 'di-ded-p22',
      type: 'paragraph',
      num: '§ 22',
      fr: 'Je me flatte de n’être point démenti par l’événement en fondant sur de tels garants l’espoir du bonheur commun des citoyens et de la gloire de la république. J’avoue qu’avec tous ces avantages elle ne brillera pas de cet éclat dont la plupart des yeux sont éblouis, et dont le puéril et funeste goût est le plus mortel ennemi du bonheur et de la liberté. Qu’une jeunesse dissolue aille chercher ailleurs des plaisirs faciles et de longs repentirs ; que les prétendus gens de goût admirent en d’autres lieux la grandeur des palais, la beauté des équipages, les superbes ameublements, la pompe des spectacles, et tous les raffinements de la mollesse et du luxe : à Genève on ne trouvera que des hommes ; mais pourtant un tel spectacle a bien son prix, et ceux qui le rechercheront vaudront bien les admirateurs du reste.',
      zh: '我将公民共同幸福与共和国荣光的希望寄托在这样的保证之上，自信事实绝不会证明我所料有误。我承认，尽管拥有这一切优越之处，日内瓦并不会闪耀那种令世人大多目眩神迷的浮华光彩——对那种浮华的幼稚而致命的嗜好，恰恰是幸福与自由最不共戴天的死敌。且让放荡的青年到别处去寻觅轻巧的欢娱与漫长的悔恨吧；且让那些自命风雅之士到他乡去赞叹宫殿的宏伟、车马的华丽、陈设的考究、戏剧排场的盛大，以及骄奢淫逸的一切精巧花样吧：**在日内瓦，人们只会找到真正的人**；然而这番景象自有其价值，而寻访这番景象的人，也绝不逊于其余一切浮华的仰慕者。'
    },
    {
      id: 'di-ded-p23',
      type: 'paragraph',
      num: '§ 23',
      fr: 'Daignez, magnifiques, très-honorés et souverains seigneurs, recevoir tous avec la même bonté les respectueux témoignages de l’intérêt que je prends à votre prospérité commune. Si j’étais assez malheureux pour être coupable de quelque transport indiscret dans cette vive effusion de mon cœur, je vous supplie de le pardonner à la tendre affection d’un vrai patriote, et au zèle ardent et légitime d’un homme qui n’envisage point de plus grand bonheur pour lui-même que celui de vous voir tous heureux.',
      zh: '显赫、尊贵而享有主权的诸位大人，恳祈诸位一视同仁，惠然俯纳我为诸位共同昌盛所献上的恭谨热忱之证。倘若我在这番发自肺腑的热烈倾诉中，竟不幸流露出任何冒昧失言的激越之情，伏乞诸位看在一位真正爱国者的拳拳深情份上，看在一个除了目睹诸位人人幸福之外便不为自己奢望更大幸福之人的炽热而正当的热忱份上，予以宽宥。'
    },
    {
      id: 'di-ded-p24',
      type: 'paragraph',
      num: '§ 24',
      fr: 'Je suis avec le plus profond respect,\nmagnifiques, très-honorés et souverains seigneurs,\nVotre très-humble et très-obéissant serviteur et concitoyen,\nJ. J. ROUSSEAU.\nÀ Chambéry, le 12 juin 1754.',
      zh: '谨怀最深沉的敬意，\n显赫、尊贵而享有主权的诸位大人，\n诸位最谦卑、最顺从的仆人与同胞公民，\n让-雅克·卢梭\n[尚贝里，1754 年 6 月 12 日]{#g-di-ded-20}',
      glosses: [
        {
          id: 'g-di-ded-20',
          anchor: '尚贝里，1754 年 6 月 12 日',
          content:
            '尚贝里（**Chambéry**）为萨伏依公国旧都（今属法国萨瓦省），距日内瓦西南约八十公里，卢梭青年时期曾在此与华伦夫人共同生活。据书信档案与《忏悔录》第八卷考证，这一落款日期与地点系卢梭蓄意提前倒署：1754 年 6 月 1 日卢梭离开巴黎南下，6 月中旬途经尚贝里，于 6 月底返抵日内瓦居留四个月，并于同年 8 月 1 日经日内瓦宗教法庭审查重归加尔文宗，正式恢复「日内瓦公民」身份；本篇献辞实为他在日内瓦小住期间乃至 10 月返巴黎后定稿。由于日内瓦法律禁止公民未经小议会事先审查擅自以共和国名义刊印题献，且本献辞将最高主权尊衔直接献予全体公民大会而非小议会，卢梭遂将署期提前至踏入日内瓦国境之前、尚在萨伏依境内的 6 月 12 日，以规避日内瓦的事先书报审查。1755 年 6 月本书印本寄达日内瓦后，首任执政官让-路易·舒埃仅复信予以冷淡的礼节性致谢。'
        }
      ]
    }
  ]
};

const prefaceSection: BookSection = {
  id: 'preface',
  roman: 'Préface',
  titleOriginal: 'Préface',
  titleZh: '序言',
  aiModel: 'Gemini-4-Carbon',
  blocks: [
    {
      id: 'di-pref-p01',
      type: 'paragraph',
      num: '§ 01',
      fr: 'La plus utile et la moins avancée de toutes les connaissances humaines me paraît être celle de l’homme ; et j’ose dire que la seule inscription du temple de Delphes contenait un précepte plus important et plus difficile que tous les gros livres des moralistes. Aussi je regarde le sujet de ce discours comme une des questions les plus intéressantes que la philosophie puisse proposer, et, malheureusement pour nous, comme une des plus épineuses que les philosophes puissent résoudre : car comment connaître la source de l’inégalité parmi les hommes, si l’on ne commence par les connaître eux-mêmes ? et comment l’homme viendra-t-il à bout de se voir tel que l’a formé la nature, à travers tous les changements que la succession des temps et des choses a dû produire dans sa constitution originelle, et de démêler ce qu’il tient de son propre fonds d’avec ce que les circonstances et ses progrès ont ajouté ou changé à son état primitif ? Semblable à la statue de Glaucus, que le temps, la mer et les orages avaient tellement défigurée qu’elle ressemblait moins à un dieu qu’à une bête féroce, l’ame humaine, altérée au sein de la société par mille causes sans cesse renaissantes, par l’acquisition d’une multitude de connaissances et d’erreurs, par les changements arrivés à la constitution des corps, et par le choc continuel des passions, a pour ainsi dire changé d’apparence au point d’être presque méconnaissable ; et l’on n’y trouve plus, au lieu d’un être agissant toujours par des principes certains et invariables, au lieu de cette céleste et majestueuse simplicité dont son auteur l’avait empreinte, que le difforme contraste de la passion qui croit raisonner, et de l’entendement en délire.',
      zh: '在人类的一切知识当中，在我看来最有用而又最不发达的，莫过于关于人的知识；我甚至敢说，单单[德尔斐神庙上的那句铭文]{#g-di-pref-01}，便包含着一条比道德学家们所有皇皇巨著都更紧要、也更艰难的诫命。因此，我将[本篇论文的题目]{#g-di-pref-02}视为哲学所能提出的最引人入胜的问题之一，而对我们不幸的是，它也是哲学家们所能解答的最棘手的问题之一：因为倘若不先从认识人本身入手，又怎能认识人类中间不平等的根源呢？而历经岁月与世事的递嬗必然在人的本初构造中造成的一切变化之后，人又如何才能看清自然当初塑造他时的本来面目，如何才能将他秉自自身本底的东西，同境遇与自身进步在他原始状态之上所添附或改易的东西厘清剥离呢？恰如[格劳科斯的雕像]{#g-di-pref-03}，被岁月、海水与风暴侵蚀得面目全非，看上去与其说像一尊神明，不如说更像一头猛兽；人类的灵魂在社会之中，经由千百种不断滋生的诱因，经由大量知识与谬误的习得，经由身体构造所发生的变化，以及激情的持续冲撞，其外貌可以说已经改变到了几乎无从辨认的地步；人们在其中再也找不到一个始终依循确定不移的原则行事的存在，找不到造物主当初铭刻于其上的那种天界般庄严的淳朴，所能见到的唯有**自以为在推理的激情与陷入谵妄的理智之间那副畸形的反差**。',
      glosses: [
        {
          id: 'g-di-pref-01',
          anchor: '德尔斐神庙上的那句铭文',
          content:
            '指古希腊德尔斐阿波罗神庙前廊镌刻的箴言「认识你自己」（古希腊语 **Γνῶθι σεαυτόν**，拉丁语转写 **Gnothi seauton**；相传出自古希腊七贤之一斯巴达的喀隆或泰勒斯）。自柏拉图《普罗泰戈拉篇》（343b）、《斐德罗篇》（229e）及色诺芬《回忆苏格拉底》（IV.2.24）起，苏格拉底将其奉为哲学省察的首要起点。'
        },
        {
          id: 'g-di-pref-02',
          anchor: '本篇论文的题目',
          content:
            '1753 年 11 月，法国勃艮第第戎学院（**Académie de Dijon**，1750 年曾将道德奖颁予卢梭成名作《论科学与艺术》）在《法兰西信使报》公布 1754 年度道德学有奖征文题：「人类中间不平等的根源是什么，它是否为自然法所认可？」（**Quelle est la source de l’inégalité parmi les hommes, et si elle est autorisée par la loi naturelle ?**）卢梭赴圣日耳曼森林构思执笔，于 1754 年春匿名寄交应征稿。由于篇幅远超学院规程且立论激烈，评审团未将其读完便予以落选，最终将奖项授予贝桑松神父弗朗索瓦-泽维尔·塔尔贝尔（**François-Xavier Talbert**）。卢梭遂增补献辞与十九条长篇原注，交由阿姆斯特丹书商马克-米歇尔·雷伊（**Marc-Michel Rey**）于 1755 年春印行、同年夏正式发售。'
        },
        {
          id: 'g-di-pref-03',
          anchor: '格劳科斯的雕像',
          content:
            '典出柏拉图《理想国》第十卷（611c–d）。格劳科斯（**Glaucus**）原为古希腊彼奥提亚渔夫，吞食神草后跃入海中化为预言海神。苏格拉底在《理想国》中以此设喻：正如沉入海底的海神格劳科斯周身原有的肢体或被波涛折损磨蚀，或粘满贝壳、海藻与乱石，致使旁人看去不似本来的神明而更像一头怪物，世人在尘世生活中所见的灵魂亦被肉体情欲与世俗祸患层层包裹毁损，唯有剥落这些后天附着物，方能窥见灵魂原本的真貌。'
        }
      ]
    },
    {
      id: 'di-pref-p02',
      type: 'paragraph',
      num: '§ 02',
      fr: 'Ce qu’il y a de plus cruel encore, c’est que tous les progrès de l’espèce humaine l’éloignant sans cesse de son état primitif, plus nous accumulons de nouvelles connaissances, et plus nous nous ôtons les moyens d’acquérir la plus importante de toutes ; et que c’est en un sens à force d’étudier l’homme que nous nous sommes mis hors d’état de le connaître.',
      zh: '更为残酷的是，由于人类这一物种的一切进步都在使它不断远离其原始状态，我们积累的新知识愈多，就愈是剥夺了自己获取那门最紧要知识的手段；从某种意义上说，**恰恰是由于竭力研究人，我们才使自己落到了无从认识人的地步**。'
    },
    {
      id: 'di-pref-p03',
      type: 'paragraph',
      num: '§ 03',
      fr: 'Il est aisé de voir que c’est dans ces changements successifs de la constitution humaine qu’il faut chercher la première origine des différences qui distinguent les hommes, lesquels, d’un commun aveu, sont naturellement aussi égaux entre eux que l’étaient les animaux de chaque espèce avant que diverses causes physiques eussent introduit dans quelques-unes les variétés que nous y remarquons. En effet, il n’est pas concevable que ces premiers changements, par quelque moyen qu’ils soient arrivés, aient altéré, tout à la fois et de la même manière, tous les individus de l’espèce ; mais les uns s’étant perfectionnés ou détériorés, et ayant acquis diverses qualités, bonnes ou mauvaises, qui n’étaient point inhérentes à leur nature, les autres restèrent plus longtemps dans leur état originel : et telle fut parmi les hommes la première source de l’inégalité, qu’il est plus aisé de démontrer ainsi en général que d’en assigner avec précision les véritables causes.',
      zh: '不难看出，正是应当在人类构造的这些接续变化之中，去探寻区分人与人的种种差异的最初起源；因为按照公认的说法，人与人之间在自然上本是彼此平等的，恰如每一种动物在各种自然外因尚未在若干物种中引入我们今日所见的那些变种之前，其同类个体之间原本彼此平等一样。事实上，无论这些最初的变化是通过何种途径发生的，我们都无法设想它们会同时并以同样的方式改变该物种的所有个体；而是其中一部分人或趋于完善、或趋于退化，获得了种种并非其本性所固有的或好或坏的品质，另一部分人则在更长时期内停留在其本初状态之中：这便是人类中间不平等的最初根源——像这样从总体上加以论证固然较为容易，要精确指明其真正成因却绝非易事。'
    },
    {
      id: 'di-pref-p04',
      type: 'paragraph',
      num: '§ 04',
      fr: 'Que mes lecteurs ne s’imaginent donc pas que j’ose me flatter d’avoir vu ce qui me paraît si difficile à voir. J’ai commencé quelques raisonnements, j’ai hasardé quelques conjectures, moins dans l’espoir de résoudre la question, que dans l’intention de l’éclaircir et de la réduire à son véritable état. D’autres pourront aisément aller plus loin dans la même route, sans qu’il soit facile à personne d’arriver au terme ; car ce n’est pas une légère entreprise de démêler ce qu’il y a d’originaire et d’artificiel dans la nature actuelle de l’homme, et de bien connaître un état qui n’existe plus, qui n’a peut-être point existé, qui probablement n’existera jamais, et dont il est pourtant nécessaire d’avoir des notions justes, pour bien juger de notre état présent. Il faudrait même plus de philosophie qu’on ne pense à celui qui entreprendrait de déterminer les précautions à prendre pour faire sur ce sujet de solides observations ; et une bonne solution du problème suivant ne me paraîtrait pas indigne des Aristote et des Pline de notre siècle : « Quelles expériences seraient nécessaires pour parvenir à connaître l’homme naturel ; et quels sont les moyens de faire ces expériences au sein de la société ? » Loin d’entreprendre de résoudre ce problème, je crois en avoir assez médité le sujet pour oser répondre d’avance que les plus grands philosophes ne seront pas trop bons pour diriger ces expériences, ni les plus puissants souverains pour les faire ; concours auquel il n’est guère raisonnable de s’attendre, surtout avec la persévérance ou plutôt la succession de lumières et de bonne volonté nécessaire de part et d’autre pour arriver au succès.',
      zh: '因此，愿我的读者切莫以为我竟敢自诩已经看清了在我看来如此难以看清的事物。我只是开启了若干推论，冒昧提出了几项猜想，与其说是奢望解答这一问题，不如说是意在将它阐明，使它还原到真实的本相。旁人尽可沿着同一条道路轻易走得更远，但任何人都绝难抵达终点；因为要在人今日的本性之中厘清哪些是本初固有的、哪些是人为造作的，并且透彻认识这样一种状态——**一种已不复存在、或许从未存在过、将来多半也永不会存在，然而为了正确评判我们今日的处境却又必须对之抱有准确观念的状态**——这绝非一桩轻而易举的事业。哪怕只是想要确定在这一课题上进行扎实观察所须采取的审慎防范，所需要的哲学素养也远超常人想象；而下面这道难题倘能获得圆满解答，在我看来也绝不辱没[当代的亚里士多德与普林尼们]{#g-di-pref-04}：「[为了认识自然人，需要做哪些实验]{#g-di-pref-05}？而在社会之中，又有哪些手段可以实施这些实验？」我非但不敢奢望解答这道难题，反而自认对这一课题已思索得足够深透，敢于预先断定：指导这些实验，即便请出最伟大的哲学家也不算大材小用；实施这些实验，即便动用最强大的君王也不嫌兴师动众；然而指望这两者协力同心，几乎是不近情理的奢望，更不必说要取得成功，双方还须具备持之以恒的毅力，或者更确切地说，具备代代相继的卓识与诚意。',
      glosses: [
        {
          id: 'g-di-pref-04',
          anchor: '当代的亚里士多德与普林尼们',
          content:
            '亚里士多德（**Aristoteles**，前 384—前 322）撰有《动物志》《动物之构造》《动物之生殖》等生物学与比较动物学奠基著作（相传曾获马其顿王亚历山大资助搜集各地生物标本，亦呼应下文「最伟大的哲学家指导」与「最强大的君王实施」之说）；普林尼此处指古罗马博物学家老普林尼（**Gaius Plinius Secundus**，23—79），所撰三十七卷《自然史》（**Naturalis Historia**）汇集古代自然与博物知识大成。十八世纪法国学界常将法国博物学家、巴黎皇家植物园总监布封伯爵（乔治-路易·勒克莱尔，**Georges-Louis Leclerc, comte de Buffon**，1707—1788，自 1749 年起陆续刊行三十六卷巨著《自然史：总论与分论》**Histoire naturelle, générale et particulière**）等人誉为当代的亚里士多德与普林尼。'
        },
        {
          id: 'g-di-pref-05',
          anchor: '为了认识自然人，需要做哪些实验',
          content:
            '关于隔绝社会教化以观测人类本初禀赋的实验设想，最早见于希罗多德《历史》第二卷第二章记载埃及法老普萨美提克命牧人将两名初生婴儿与世隔绝抚养以探明人类最古老语言的掌故；十八世纪中叶，法国数学家、物理学家兼普鲁士柏林皇家科学院院长皮埃尔-路易·莫罗·德·莫佩尔蒂（**Pierre-Louis Moreau de Maupertuis**，1698—1759）在 1752 年《论科学进步书简》（**Lettre sur le progrès des sciences**）中亦曾公开建议由君主出资主持隔绝孩童的群体实验，以考察语言与观念的自然起源。'
        }
      ]
    },
    {
      id: 'di-pref-p05',
      type: 'paragraph',
      num: '§ 05',
      fr: 'Ces recherches si difficiles à faire, et auxquelles on a si peu songé jusqu’ici, sont pourtant les seuls moyens qui nous restent de lever une multitude de difficultés qui nous dérobent la connaissance des fondements réels de la société humaine. C’est cette ignorance de la nature de l’homme qui jette tant d’incertitude et d’obscurité sur la véritable définition du droit naturel : car l’idée du droit, dit M. Burlamaqui, et plus encore celle du droit naturel, sont manifestement des idées relatives à la nature de l’homme. C’est donc de cette nature même de l’homme, continue-t-il, de sa constitution et de son état, qu’il faut déduire les principes de cette science.',
      zh: '这些研究做起来如此艰难，迄今又如此少有人问津，然而要想解除那重重遮蔽人类社会真实基础的疑难，它们却是我们仅存的途径。正是这种对人之本性的无知，给自然法权的真正定义投下了如此多的游移与晦暗：因为正如[布尔拉马基先生]{#g-di-pref-06}所说，法权的观念，尤其是自然法权的观念，显然都是关乎人之本性的观念。他接着说道，因此正是应当从人本身的这一本性、从人的构造与状态出发，去推演这门科学的各项原则。',
      glosses: [
        {
          id: 'g-di-pref-06',
          anchor: '布尔拉马基先生',
          content:
            '让-雅克·布尔拉马基（**Jean-Jacques Burlamaqui**，1694—1748），日内瓦法学家、日内瓦学院自然法与民法讲席教授及小议会议员，致力于将格劳秀斯、普芬道夫与巴贝拉克的理性主义自然法体系化。此处引文出自其 1747 年在日内瓦出版的代表作《自然法原理》（**Principes du droit naturel**）第一部第一章第一节及第二节。法语 **droit naturel**（对应拉丁语 **ius naturale**）兼含客观自然法秩序与主观自然法权二义，下文 **loi naturelle**（对应拉丁语 **lex naturalis**）则特指作为行为规范的自然法则。'
        }
      ]
    },
    {
      id: 'di-pref-p06',
      type: 'paragraph',
      num: '§ 06',
      fr: 'Ce n’est point sans surprise et sans scandale qu’on remarque le peu d’accord qui règne sur cette importante matière entre les divers auteurs qui en ont traité. Parmi les plus graves écrivains, à peine en trouve-t-on deux qui soient du même avis sur ce point. Sans parler des anciens philosophes, qui semblent avoir pris à tâche de se contredire entre eux sur les principes les plus fondamentaux, les jurisconsultes romains assujettissent indifféremment l’homme et tous les autres animaux à la même loi naturelle, parce qu’ils considèrent plutôt sous ce nom la loi que la nature s’impose à elle-même que celle qu’elle prescrit, ou plutôt à cause de l’acception particulière selon laquelle ces jurisconsultes entendent le mot de loi, qu’ils semblent n’avoir pris en cette occasion que pour l’expression des rapports généraux établis par la nature entre tous les êtres animés pour leur commune conservation. Les modernes ne reconnaissant, sous le nom de loi, qu’une règle prescrite à un être moral, c’est-à-dire intelligent, libre, et considéré dans ses rapports avec d’autres êtres, bornent conséquemment au seul animal doué de raison, c’est-à-dire à l’homme, la compétence de la loi naturelle ; mais définissant cette loi chacun à sa mode, ils l’établissent tous sur des principes si métaphysiques, qu’il y a, même parmi nous, bien peu de gens en état de comprendre ces principes, loin de pouvoir les trouver d’eux-mêmes. De sorte que toutes les définitions de ces savants hommes, d’ailleurs en perpétuelle contradiction entre elles, s’accordent seulement en ceci, qu’il est impossible d’entendre la loi de nature, et par conséquent d’y obéir, sans être un très grand raisonneur et un profond métaphysicien : ce qui signifie précisément que les hommes ont dû employer pour l’établissement de la société des lumières qui ne se développent qu’avec beaucoup de peine, et pour fort peu de gens, dans le sein de la société même.',
      zh: '看到论述这一重大课题的各家著者之间竟如此缺乏共识，人们不能不感到惊讶乃至愤慨。在最庄重严肃的作家当中，在这个问题上几乎找不出意见相同的两个人。且不说古代哲学家们似乎存心要在最根本的原则上彼此唱反调，[罗马法学家们不加区分地使人与一切其他动物服从同一套自然法]{#g-di-pref-07}，因为他们在这个名称下所考虑的，与其说是自然所颁定的法则，不如说是自然施加于其自身的法则；或者更确切地说，这是由于这些法学家是在一种特殊词义上理解「法」这个词的——在这一场合，他们似乎只是把它当作自然为了所有有生命存在者的共同保存而在它们之间建立的普遍关系的表达。[近代学者]{#g-di-pref-08}在「法」的名目下，只承认一种颁定给道德存在者——亦即有理智、有自由，并在与其他存在者的关系中加以考察的存在者——的规则，因而也就把自然法的管辖范围仅限于唯一禀有理性的动物，亦即仅限于人；然而他们各自按照自己的方式来定义这一法则，人人又都把它建立在如此玄奥的形而上学原则之上，以至于即便在我们中间，能够理解这些原则的人也寥寥无几，更遑论全凭自己去发现它们了。结果，这些博学之士所下的全部定义，尽管在其他方面无休无止地彼此抵牾，却唯独在这一点上不谋而合：倘若不是一位极高明的推理家和深奥的形而上学家，便不可能领会自然法，因而也不可能服从自然法。这不啻是说，人们当初为了建立社会，竟必须动用那些唯有在社会内部、历经千辛万苦且仅在极少数人身上才能发展出来的智识。',
      glosses: [
        {
          id: 'g-di-pref-07',
          anchor: '罗马法学家们不加区分地使人与一切其他动物服从同一套自然法',
          content:
            '典出古罗马法学家乌尔比安（**Domitius Ulpianus**，约 170—223）《法学阶梯》第一卷，后被收入查士丁尼《民法大全》之《学说汇纂》卷首（**Digesta** 1.1.1.3）与《法学阶梯》卷首（**Institutiones** 1.2 pr.）：「自然法是自然教导一切动物的法则：盖此法非为人类所独有，而系一切生于陆地与海洋之动物乃至飞鸟所共有；由此产生我们称为婚姻的男女结合，由此产生子女的生育与抚养。」（**Ius naturale est, quod natura omnia animalia docuit**）'
        },
        {
          id: 'g-di-pref-08',
          anchor: '近代学者',
          content:
            '指十七至十八世纪以格劳秀斯、普芬道夫、坎伯兰、巴贝拉克与布尔拉马基为代表的近代自然法学派。普芬道夫在《自然法与万民法》（1672）第二卷第三章中专门批驳乌尔比安将动物本能纳入自然法的罗马法定义，主张严格意义上的法律（**lex**）必以理智理解规则与自由意志服从命令为前提，故自然法仅适用于有理性的道德主体（**ens morale**）。'
        }
      ]
    },
    {
      id: 'di-pref-p07',
      type: 'paragraph',
      num: '§ 07',
      fr: 'Connaissant si peu la nature, et s’accordant si mal sur le sens du mot loi, il serait bien difficile de convenir d’une bonne définition de la loi naturelle. Aussi toutes celles qu’on trouve dans les livres, outre le défaut de n’être point uniformes, ont-elles encore celui d’être tirées de plusieurs connaissances que les hommes n’ont point naturellement, et des avantages dont ils ne peuvent concevoir l’idée qu’après être sortis de l’état de nature. On commence par rechercher les règles dont, pour l’utilité commune, il serait à propos que les hommes convinssent entre eux ; et puis on donne le nom de loi naturelle à la collection de ces règles, sans autre preuve que le bien qu’on trouve qui résulterait de leur pratique universelle. Voilà assurément une manière très commode de composer des définitions, et d’expliquer la nature des choses par des convenances presque arbitraires.',
      zh: '既然对自然知之甚少，对「法」这个词的涵义又如此众说纷纭，要想就自然法达成一个恰当的定义自然难乎其难。因此，书本里所能找到的一切定义，除了彼此不一的缺陷外，还另有一重弊病：它们都是从人们并非天生就具备的若干知识中引申出来的，也是从人们唯有在脱离自然状态之后才能构想其观念的种种利益中引申出来的。人们先去搜求那些为了共同利益宜乎由人与人彼此约定的规则，随后便把这些规则的汇集冠以「自然法」之名，除此之外再无别的凭据，只因人们觉得倘若普遍践行这些规则便会带来好处。这种拼凑定义、用近乎武断的权宜之计去解释事物本性的做法，诚然是再省事不过了。'
    },
    {
      id: 'di-pref-p08',
      type: 'paragraph',
      num: '§ 08',
      fr: 'Mais, tant que nous ne connaîtrons point l’homme naturel, c’est en vain que nous voudrons déterminer la loi qu’il a reçue, ou celle qui convient le mieux à sa constitution. Tout ce que nous pouvons voir très clairement au sujet de cette loi, c’est que non seulement, pour qu’elle soit loi, il faut que la volonté de celui qu’elle oblige puisse s’y soumettre avec connaissance, mais il faut encore, pour qu’elle soit naturelle, qu’elle parle immédiatement par la voix de la nature.',
      zh: '然而，只要我们还不认识自然人，想要确定他所禀受的法则，或是确定最契合其构造的法则，就只能是徒劳无功。关于这一法则，我们唯一能够看得一清二楚的是：**要使它成为法则，不仅受其约束者的意志必须能够在知情之下服从它；而且要使它成为自然的法则，它还必须直接借自然之声说话**。'
    },
    {
      id: 'di-pref-p09',
      type: 'paragraph',
      num: '§ 09',
      fr: 'Laissant donc tous les livres scientifiques qui ne nous apprennent qu’à voir les hommes tels qu’ils se sont faits, et méditant sur les premières et plus simples opérations de l’ame humaine, j’y crois apercevoir deux principes antérieurs à la raison, dont l’un nous intéresse ardemment à notre bien-être et à la conservation de nous-mêmes, et l’autre nous inspire une répugnance naturelle à voir périr ou souffrir tout être sensible, et principalement nos semblables. C’est du concours et de la combinaison que notre esprit est en état de faire de ces deux principes, sans qu’il soit nécessaire d’y faire entrer celui de la sociabilité, que me paraissent découler toutes les règles du droit naturel ; règles que la raison est ensuite forcée de rétablir sur d’autres fondements, quand, par ses développements successifs, elle est venue à bout d’étouffer la nature.',
      zh: '因此，我撇开一切只教会我们看待人们自我塑造成的那副模样的科学书籍，转而沉思人类灵魂最初也最简单的活动；我以为在其中察见了**两条先于理性的原则**：一条使我们热切地关切自身的福祉与自我保存，另一条则在我们心中激起一种天然的反感，不忍目睹任何有感觉的存在者——尤其是我们的同类——灭亡或受苦。无需引入[社会性原则]{#g-di-pref-09}，单凭我们的心智能够对这两条原则所作的配合与折中，在我看来便足以推演出自然法权的全部准则——而当理性在其接续发展的进程中终于窒息了自然之后，理性便不得不转而在另一些基础之上重建这些准则。',
      glosses: [
        {
          id: 'g-di-pref-09',
          anchor: '社会性原则',
          content:
            '法语 **sociabilité**（社会性），系近代自然法学派推演人类自然义务的第一公理：格劳秀斯在《战争与和平法》导论第六节将其界定为人异于禽兽、渴望与同类过和平有序共同生活的「社会性本能」（**appetitus societatis**）；普芬道夫在《自然法与万民法》第二卷第三章进一步将人类因个体脆弱无助而必须合群互助的「社会性」（**socialitas**）确立为自然法的根本律令。'
        }
      ]
    },
    {
      id: 'di-pref-p10',
      type: 'paragraph',
      num: '§ 10',
      fr: 'De cette manière on n’est point obligé de faire de l’homme un philosophe avant que d’en faire un homme ; ses devoirs envers autrui ne lui sont pas uniquement dictés par les tardives leçons de la sagesse ; et tant qu’il ne résistera point à l’impulsion intérieure de la commisération, il ne fera jamais du mal à un autre homme, ni même à aucun être sensible, excepté dans le cas légitime où, sa conservation se trouvant intéressée, il est obligé de se donner la préférence à lui-même. Par ce moyen on termine aussi les anciennes disputes sur la participation des animaux à la loi naturelle ; car il est clair que, dépourvus de lumières et de liberté, ils ne peuvent reconnaître cette loi ; mais tenant en quelque chose à notre nature par la sensibilité dont ils sont doués, on jugera qu’ils doivent aussi participer au droit naturel, et que l’homme est assujetti envers eux à quelque espèce de devoirs. Il semble en effet que si je suis obligé de ne faire aucun mal à mon semblable, c’est moins parce qu’il est un être raisonnable que parce qu’il est un être sensible, qualité qui, étant commune à la bête et à l’homme, doit au moins donner à l’une le droit de n’être point maltraitée inutilement par l’autre.',
      zh: '循此途径，人们便无须先把人变成哲学家，然后才使他成为人；他对他人所负的义务，并非仅仅由姗姗来迟的智慧教训所口授；只要他不抗拒恻隐之心的内在冲动，他就绝不会加害于另一个人，甚或任何一个有感觉的存在者，唯一的正当例外是当他自身的保存受到威胁时，他不得不优先保全自己。借此途径，关于动物是否分有自然法的古老争论也就迎刃而解了：因为显而易见，动物既无智识又无自由，它们不可能认识这一法则；但由于它们凭自身所禀有的感受力而在某一方面与我们的本性相通，人们便会判定它们也应当分有自然法权，而且人对它们也负有某种义务。事实上，倘若我有义务不加害于我的同类，看来与其说是因为他是一个有理性的存在者，不如说是因为他是一个**有感觉的存在者**；既然这一品质为禽兽与人所共有，它至少应当赋予前者一项权利，使之免遭后者的无端虐待。'
    },
    {
      id: 'di-pref-p11',
      type: 'paragraph',
      num: '§ 11',
      fr: 'Cette même étude de l’homme originel, de ses vrais besoins, et des principes fondamentaux de ses devoirs, est encore le seul bon moyen qu’on puisse employer pour lever ces foules de difficultés qui se présentent sur l’origine de l’inégalité morale, sur les vrais fondements du corps politique, sur les droits réciproques de ses membres, et sur mille autres questions semblables, aussi importantes que mal éclaircies.',
      zh: '对本初之人、对他的真实需要以及他义务的根本原则所作的这一同样研究，也是我们能够用来解除如下重重疑难的唯一良策——这些疑难关乎道德不平等的起源、政治共同体的真正基础、其成员彼此间的相互权利，以及成百上千个同样重大却又同样晦暗不明的类似问题。'
    },
    {
      id: 'di-pref-p12',
      type: 'paragraph',
      num: '§ 12',
      fr: 'En considérant la société humaine d’un regard tranquille et désintéressé, elle ne semble montrer d’abord que la violence des hommes puissants et l’oppression des faibles : l’esprit se révolte contre la dureté des uns, ou est porté à déplorer l’aveuglement des autres ; et comme rien n’est moins stable parmi les hommes que ces relations extérieures que le hasard produit plus souvent que la sagesse, et que l’on appelle faiblesse ou puissance, richesse ou pauvreté, les établissements humains paraissent, au premier coup d’œil, fondés sur des monceaux de sable mouvant : ce n’est qu’en les examinant de près, ce n’est qu’après avoir écarté la poussière et le sable qui environnent l’édifice, qu’on aperçoit la base inébranlable sur laquelle il est élevé, et qu’on apprend à en respecter les fondements. Or, sans l’étude sérieuse de l’homme, de ses facultés naturelles, et de leurs développements successifs, on ne viendra jamais à bout de faire ces distinctions, et de séparer, dans l’actuelle constitution des choses, ce qu’a fait la volonté divine d’avec ce que l’art humain a prétendu faire. Les recherches politiques et morales auxquelles donne lieu l’importante question que j’examine sont donc utiles de toutes manières, et l’histoire hypothétique des gouvernements est pour l’homme une leçon instructive à tous égards. En considérant ce que nous serions devenus abandonnés à nous-mêmes, nous devons apprendre à bénir celui dont la main bienfaisante, corrigeant nos institutions et leur donnant une assiette inébranlable, a prévenu les désordres qui devraient en résulter, et fait naître notre bonheur des moyens qui semblaient devoir combler notre misère.',
      zh: '若以平静而超然的目光审视人类社会，它乍看之下似乎只展现出强者的暴虐与弱者的受压：心智要么奋起反抗前者的冷酷，要么不禁哀叹后者的盲目；而且，由于在人间再没有什么比那些更多由偶然机遇而非智慧所产生的外在关系——亦即人们所谓强弱、贫富——更加变幻无常的了，人类的种种建制初看之下仿佛全都筑于流沙堆上；唯有凑近细察，唯有拨开环绕大厦的尘土与浮沙之后，人们才能窥见大厦耸立其上的那块不可动摇的基石，也才学会尊重它的根基。然而，倘若不对人、不对人的自然能力及其接续发展作一番严肃认真的研究，人们就永远无法作出这些区分，也永远无法在事物今日的格局中，将神圣意志的造化同人类技艺自诩的作为剥离开来。因此，我所探讨的这一重大问题所引发的政治与道德研究在各方面都是大有裨益的，而[政府的假说性历史]{#g-di-pref-10}对人而言在每一方面都是一堂发人深省的课程。当我们思量倘若听凭我们自己摆布、我们本会落到何种境地时，我们就应当学会赞美那位仁慈的主宰——正是他那施恩的手匡正了我们的制度，赋予它们不可动摇的根基，防范了本应由此酿成的祸乱，并使我们的幸福恰恰从那些看似必将令我们苦难深重的手段中诞生出来。',
      glosses: [
        {
          id: 'g-di-pref-10',
          anchor: '政府的假说性历史',
          content:
            '法语 **histoire hypothétique**（假说性历史，十八世纪苏格兰启蒙哲学家杜格尔德·斯图尔特后称之为「推想史」**conjectural history**），借用了笛卡尔、孔狄亚克与布封自然哲学中的「假说」（**hypothèse**）方法论概念：在缺乏上古成文史料的领域，不依赖传说编年，而是从已知的人性自然禀赋与外部环境条件出发，依事理逻辑重构人类制度得以演进的或然序列。'
        }
      ]
    }
  ]
};

export const dedicacePrefaceSections: BookSection[] = [
  dedicaceSection,
  prefaceSection
];
