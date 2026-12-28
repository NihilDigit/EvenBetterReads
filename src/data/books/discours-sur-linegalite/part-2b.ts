import type { BookSection } from '../../../types/book';

export const part2bSection: BookSection = {
  id: 'seconde-partie-2',
  roman: 'Seconde partie II',
  titleOriginal:
    'Seconde partie : Le pacte spécieux des riches, les degrés de l’inégalité et le despotisme',
  titleZh: '第二部分（下）：富人的缔约骗局、政体演进与专制终点',
  aiModel: 'Gemini-4-Carbon',
  blocks: [
    {
      id: 'di-p2b-p01',
      type: 'paragraph',
      num: '§ 01',
      fr: 'Il n’est pas possible que les hommes n’aient fait enfin des réflexions sur une situation aussi misérable, et sur les calamités dont ils étaient accablés. Les riches surtout durent bientôt sentir combien leur était désavantageuse une guerre perpétuelle dont ils faisaient seuls tous les frais et dans laquelle le risque de la vie était commun et celui des biens, particulier. D’ailleurs, quelque couleur qu’ils pussent donner à leurs usurpations, ils sentaient assez qu’elles n’étaient établies que sur un droit précaire et abusif et que n’ayant été acquises que par la force, la force pouvait les leur ôter sans qu’ils eussent raison de s’en plaindre. Ceux mêmes que la seule industrie avait enrichis ne pouvaient guère fonder leur propriété sur de meilleurs titres. Ils avaient beau dire : C’est moi qui ai bâti ce mur ; j’ai gagné ce terrain par mon travail. Qui vous a donné les alignements, leur pouvait-on répondre, et en vertu de quoi prétendez-vous être payé à nos dépens d’un travail que nous ne vous avons point imposé ? Ignorez-vous qu’une multitude de vos frères périt, ou souffre du besoin de ce que vous avez de trop, et qu’il vous fallait un consentement exprès et unanime du genre humain pour vous approprier sur la subsistance commune tout ce qui allait au-delà de la vôtre ? Destitué de raisons valables pour se justifier, et de forces suffisantes pour se défendre ; écrasant facilement un particulier, mais écrasé lui-même par des troupes de bandits, seul contre tous, et ne pouvant à cause des jalousies mutuelles s’unir avec ses égaux contre des ennemis unis par l’espoir commun du pillage, le riche, pressé par la nécessité, conçut enfin le projet le plus réfléchi qui soit jamais entré dans l’esprit humain ; ce fut d’employer en sa faveur les forces mêmes de ceux qui l’attaquaient, de faire ses défenseurs de ses adversaires, de leur inspirer d’autres maximes, et de leur donner d’autres institutions qui lui fussent aussi favorables que le droit naturel lui était contraire.',
      zh: '面对如此悲惨的境况与压得他们喘不过气来的深重灾祸，人们不可能最终还不加以反省。尤其是富人，必定很快就感觉到一场由他们独自承担全部代价、生命风险人人均担而财产风险却唯独落到他们头上的永久战争，对他们是何等不利。再说，无论他们给自己的篡夺涂抹上怎样的保护色，他们心里也十分清楚，那些侵占不过建立在一种朝不保夕、悖理僭妄的权利之上；既然它们原本只是靠武力夺来的，武力便同样可以把它们夺走，而他们也毫无理由为此抱怨。就连那些单靠勤勉致富的人，也几乎无法把自己的财产权建立在更站得住脚的凭据之上。他们尽可以说：「是我筑起了这堵墙；是我[靠自己的劳动挣得了这块土地]{#g-di-p2b-01}。」人们却完全可以反问他们：「是谁给你们划定了地界？我们并未把这项劳动强加给你们，你们又凭什么要求牺牲我们的利益来为你们的劳动付酬？难道你们不知道，你们的无数同胞正因为缺乏你们多余的那些东西而丧命或忍饥受冻，而要想在公共的生活资料中把超出你们自身所需的一切据为己有，你们原本必须取得全人类明确而一致的同意吗？」富人既缺乏正当的理由为自己辩护，又没有足够的力量自卫；他固然能轻易碾碎单个的人，自己却又被成群的强盗所压垮；他以一己之力对抗众人，又因彼此猜忌而无法与同侪联合起来抵御那些因共同的劫掠指望而结成一气的敌人。在情势的紧逼之下，富人终于构想出了人类头脑中曾出现过的最深思熟虑的谋划：那便是把攻击他的人本身的力量转而为自己所用，把自己的对手变成自己的卫士，向他们灌输另一些准则，并为他们确立另一些制度，使这些制度对他有利的程度，恰如自然法权原本对他不利的程度一样。',
      glosses: [
        {
          id: 'g-di-p2b-01',
          anchor: '靠自己的劳动挣得了这块土地',
          content:
            '此处反诘直指洛克《政府论（下篇）》（1689/1690）第五章第 28 节的论断：洛克在论证劳动确立土地私产时明确宣称，个人圈垦共有土地无需取得「全体共有者明确的同意」（**the express consent of all the commoners**），否则人类纵守着上帝赐予的丰饶大地也早已饿死；与之相对，格劳秀斯《战争与和平法》第二卷第二章与普芬道夫《自然法与万民法》第四卷第四章则均主张，原始共有状态向永久私有财产权的过渡，法理上必须以人类明示或默示的共同协议为前提。',
        },
      ],
    },
    {
      id: 'di-p2b-p02',
      type: 'paragraph',
      num: '§ 02',
      fr: 'Dans cette vue, après avoir exposé à ses voisins l’horreur d’une situation qui les armait tous les uns contre les autres, qui leur rendait leurs possessions aussi onéreuses que leurs besoins, et où nul ne trouvait sa sûreté ni dans la pauvreté ni dans la richesse, il inventa aisément des raisons spécieuses pour les amener à son but. « Unissons-nous, leur dit-il, pour garantir de l’oppression les faibles, contenir les ambitieux, et assurer à chacun la possession de ce qui lui appartient. Instituons des règlements de justice et de paix auxquels tous soient obligés de se conformer, qui ne fassent acception de personne, et qui réparent en quelque sorte les caprices de la fortune en soumettant également le puissant et le faible à des devoirs mutuels. En un mot, au lieu de tourner nos forces contre nous-mêmes, rassemblons-les en un pouvoir suprême qui nous gouverne selon de sages lois, qui protège et défende tous les membres de l’association, repousse les ennemis communs et nous maintienne dans une concorde éternelle. »',
      zh: '出于这一盘算，他先向邻人们陈明当前局势的可怖：这种局势驱使所有人拿起武器自相残杀，使他们的产业变得同他们的匮乏一样沉重累人，使任何人都既无法在贫穷中、也无法在富裕中觅得安全；随后，他便轻而易举地编造出一套冠冕堂皇而似是而非的理由，引诱他们就范。「让我们联合起来吧，」他对他们说道，「好保护弱者免遭压迫，约束野心家，并[保障每个人安享属于他自己的东西]{#g-di-p2b-02}。让我们制定所有人都必须遵守的公正与和平的规章，这些规章对任何人不偏不倚，使强者与弱者同样服从相互的义务，从而在某种程度上弥补命运的反复无常。总而言之，与其把我们的力量掉过来对付我们自己，不如把它们汇聚成一种至高无上的权力，按照明智的法律来治理我们，保护和捍卫联合体的全体成员，击退共同的敌人，使我们永保和睦。」',
      glosses: [
        {
          id: 'g-di-p2b-02',
          anchor: '保障每个人安享属于他自己的东西',
          content:
            '近代古典契约论与共和传统的核心命题。西塞罗《论义务》（**De officiis**）第二卷第二十一章第 73 节提出，城邦与共和国之所以建立，首要目的即在于「使各人保有其所有之物」（**ut sua tenerent**）；洛克《政府论（下篇）》第九章《论政治社会和政府的目的》第 123 至 126 节（法国流亡胡格诺派牧师大卫·马泽尔 1691 年阿姆斯特丹法译本《论公民政府》**Du gouvernement civil** 为十八世纪法语世界通行底本）亦将自然状态中财产享用的不安全视作缔约建国的根本动因，断言「人们联合成为国家并置身于政府之下的重大的和主要的目的，是保护他们的财产」，其补救之道正是确立人人共守的常设法律、公正无偏的裁判者以及足以执行判决并抵御外侮的公共权力。',
        },
      ],
    },
    {
      id: 'di-p2b-p03',
      type: 'paragraph',
      num: '§ 03',
      fr: 'Il en fallut beaucoup moins que l’équivalent de ce discours pour entraîner des hommes grossiers, faciles à séduire, qui d’ailleurs avaient trop d’affaires à démêler entre eux pour pouvoir se passer d’arbitres, et trop d’avarice et d’ambition, pour pouvoir longtemps se passer de maîtres. Tous coururent au-devant de leurs fers croyant assurer leur liberté ; car avec assez de raison pour sentir les avantages d’un établissement politique, ils n’avaient pas assez d’expérience pour en prévoir les dangers ; les plus capables de pressentir les abus étaient précisément ceux qui comptaient d’en profiter, et les sages mêmes virent qu’il fallait se résoudre à sacrifier une partie de leur liberté à la conservation de l’autre, comme un blessé se fait couper le bras pour sauver le reste du corps.',
      zh: '要裹挟那些粗野质朴、易于受骗的人们，甚至远用不着这样一番说辞；况且他们彼此之间有太多纠纷需要厘清，已离不开仲裁者，心中又有太多贪婪与野心，已无法长久没有主人。**所有人都迎着自己的枷锁奔去，还以为是在保障自己的自由**；因为他们的理性固然足以感受到政治建制的好处，他们的经验却还不足以预见其中的危险；最能预感到种种流弊的人，恰恰是那些盘算着从中渔利的人；就连明智之士也看到，必须下定决心牺牲一部分自由来保全其余部分的自由，犹如伤员为了挽救躯体的其余部分而让人截去一条手臂。',
    },
    {
      id: 'di-p2b-p04',
      type: 'paragraph',
      num: '§ 04',
      fr: 'Telle fut, ou dut être, l’origine de la société et des lois, qui donnèrent de nouvelles entraves au faible et de nouvelles forces au riche (Note 18), détruisirent sans retour la liberté naturelle, fixèrent pour jamais la loi de la propriété et de l’inégalité, d’une adroite usurpation firent un droit irrévocable, et pour le profit de quelques ambitieux assujettirent désormais tout le genre humain au travail, à la servitude et à la misère. On voit aisément comment l’établissement d’une seule société rendit indispensable celui de toutes les autres, et comment, pour faire tête à des forces unies, il fallut s’unir à son tour. Les sociétés se multipliant ou s’étendant rapidement couvrirent bientôt toute la surface de la terre, et il ne fut plus possible de trouver un seul coin dans l’univers où l’on pût s’affranchir du joug et soustraire sa tête au glaive souvent mal conduit que chaque homme vit perpétuellement suspendu sur la sienne. Le droit civil étant ainsi devenu la règle commune des citoyens, la loi de nature n’eut plus lieu qu’entre les diverses sociétés, où, sous le nom de droit des gens, elle fut tempérée par quelques conventions tacites pour rendre le commerce possible et suppléer à la commisération naturelle, qui, perdant de société à société presque toute la force qu’elle avait d’homme à homme, ne réside plus que dans quelques grandes âmes cosmopolites, qui franchissent les barrières imaginaires qui séparent les peuples, et qui, à l’exemple de l’être souverain qui les a créés, embrassent tout le genre humain dans leur bienveillance.',
      zh: '社会与法律的起源便是如此，或者说必定是如此：它们给弱者套上了新的桎梏，给富人增添了新的力量，一去不返地摧毁了自然自由，永远确立了财产权与不平等的法律，把一场巧妙的篡夺变成了一项不可撤销的权利，并且为了少数野心家的私利，使整个人类从此屈从于劳役、奴役与苦难。人们很容易看出，单是一个社会的建立，如何使得其他一切社会的建立也变得势在必行；而为了抗衡已经联合起来的力量，其他人又如何不得不相继联合起来。各个社会迅速繁衍或扩张，很快就遍布整个地面，世间再也找不到任何一处角落，可以让人摆脱枷锁，把自己的头颅从那把往往挥舞失当、而每个人都眼见着永远悬在自己头顶的利剑之下抽身移开。公民法就这样成了公民的共同准则，自然法便只能在各个不同社会之间发生作用；在那里，它以[万民法]{#g-di-p2b-03}的名义受若干默契约定的调和，以便使彼此交往成为可能，并弥补自然的恻隐之心——这种恻隐之心在社会与社会之间几乎丧失了它在人与人之间原有的全部力量，如今只存留在少数[胸怀世界主义的伟大灵魂]{#g-di-p2b-04}之中：他们跨越分隔各民族的虚构藩篱，效法创造他们的至高存在，把整个人类都拥入自己的仁爱之中。',
      glosses: [
        {
          id: 'g-di-p2b-03',
          anchor: '万民法',
          content:
            '法语 **droit des gens** 译自拉丁语 **ius gentium**。在古典罗马法（盖尤斯《法学阶梯》第一卷第一节、《学说汇纂》D.1.1.9）中，**ius gentium** 原指自然理性在一切民族间确立并普遍遵行的共通法制，与仅适用于罗马公民的「公民法」（**ius civile**，即前句之 **droit civil**）相对；至十七、十八世纪近代自然法学派（自格劳秀斯《战争与和平法》、普芬道夫《自然法与万民法》至瑞士法学家艾默·德·瓦泰尔 1758 年专著《万民法》**Le Droit des gens**），该词专门演变为规范各主权国家与独立政治体之间外交、通商、条约及战争行为的国际法体系。',
        },
        {
          id: 'g-di-p2b-04',
          anchor: '胸怀世界主义的伟大灵魂',
          content:
            '法语 **cosmopolites** 源自古希腊语 **κοσμοπολίτης**（**kosmopolitēs**，「世界公民」，由 **κόσμος**「世界、宇宙秩序」与 **πολίτης**「城邦公民」复合而成）。据第欧根尼·拉尔修《名哲言行录》第六卷第 63 节记载，犬儒学派哲人锡诺帕的第欧根尼被问及籍贯时首创此词自称，后经斯多葛学派发展为超越城邦疆界的普世人类共同体理念。1754 年刊行的《百科全书》第四卷 **Cosmopolitain, ou Cosmopolite** 词条将该词界定为「无固定居所之人，或无论身处何处皆非异乡人之人」，兼录古哲「吾重本国甚于家室，重人类甚于本国」之格言。',
        },
      ],
    },
    {
      id: 'di-p2b-p05',
      type: 'paragraph',
      num: '§ 05',
      fr: 'Les corps politiques restant ainsi entre eux dans l’état de nature se ressentirent bientôt des inconvénients qui avaient forcé les particuliers d’en sortir, et cet état devint encore plus funeste entre ces grands corps qu’il ne l’avait été auparavant entre les individus dont ils étaient composés. De là sortirent les guerres nationales, les batailles, les meurtres, les représailles qui font frémir la nature et choquent la raison, et tous ces préjugés horribles qui placent au rang des vertus l’honneur de répandre le sang humain. Les plus honnêtes gens apprirent à compter parmi leurs devoirs celui d’égorger leurs semblables ; on vit enfin les hommes se massacrer par milliers sans savoir pourquoi ; et il se commettait plus de meurtres en un seul jour de combat et plus d’horreurs à la prise d’une seule ville qu’il ne s’en était commis dans l’état de nature durant des siècles entiers sur toute la face de la terre. Tels sont les premiers effets qu’on entrevoit de la division du genre humain en différentes sociétés. Revenons à leur institution.',
      zh: '各个政治体彼此之间既然依旧处于自然状态，很快便尝到了当初迫使个人走出自然状态的那些弊害；而且这种状态在这些庞大共同体之间所造成的祸患，比先前在组成它们的个人之间还要惨烈得多。由此产生了民族间的战争、会战、杀戮与令天性战栗、令理性震惊的报复行径，以及一切把流洒人血的荣誉奉为美德的可怕偏见。最正派的人也学会了把屠戮同类算作自己的本分；人们终于看到成千上万的人在不知所为何来的情况下互相残杀；单是一日交锋所犯下的杀戮，单是一座城池陷落所酿成的惨剧，便超过了自然状态中整整几个世纪在全世界所发生的一切。这便是人们所能瞥见的人类分裂为不同社会所招致的最初恶果。且让我们回到这些社会的建制本身。',
    },
    {
      id: 'di-p2b-p06',
      type: 'paragraph',
      num: '§ 06',
      fr: 'Je sais que plusieurs ont donné d’autres origines aux sociétés politiques, comme les conquêtes du plus puissant ou l’union des faibles, et le choix entre ces causes est indifférent à ce que je veux établir : cependant celle que je viens d’exposer me paraît la plus naturelle par les raisons suivantes : 1. Que dans le premier cas, le droit de conquête n’étant point un droit n’en a pu fonder aucun autre, le conquérant et les peuples conquis restant toujours entre eux dans l’état de guerre, à moins que la nation remise en pleine liberté ne choisisse volontairement son vainqueur pour son chef. Jusque-là, quelques capitulations qu’on ait faites, comme elles n’ont été fondées que sur la violence, et que par conséquent elles sont nulles par le fait même, il ne peut y avoir dans cette hypothèse ni véritable société, ni corps politique, ni d’autre loi que celle du plus fort. 2. Que ces mots de fort et de faible sont équivoques dans le second cas ; que dans l’intervalle qui se trouve entre l’établissement du droit de propriété ou de premier occupant, et celui des gouvernements politiques, le sens de ces termes est mieux rendu par ceux de pauvre et de riche, parce qu’en effet un homme n’avait point avant les lois d’autre moyen d’assujettir ses égaux qu’en attaquant leur bien, ou leur faisant quelque part du sien. 3. Que les pauvres n’ayant rien à perdre que leur liberté, c’eût été une grande folie à eux de s’ôter volontairement le seul bien qui leur restait pour ne rien gagner en échange ; qu’au contraire les riches étant, pour ainsi dire, sensibles dans toutes les parties de leurs biens, il était beaucoup plus aisé de leur faire du mal, qu’ils avaient par conséquent plus de précautions à prendre pour s’en garantir et qu’enfin il est raisonnable de croire qu’une chose a été inventée par ceux à qui elle est utile plutôt que par ceux à qui elle fait du tort.',
      zh: '我知道，许多人曾为政治社会提出过别的起源，例如最强者的征服，或是弱者的联合；在这些成因之间作何抉择，与我所要确立的论旨并无妨碍。不过，基于以下几点理由，我方才阐述的那种起源在我看来最为顺理成章：其一，在第一种情形下，征服权根本就不是一种权利，因而也无法由此奠立任何别的权利；除非被征服的民族在重获完全自由之后自愿推举战胜者为首领，否则征服者与被征服民族彼此之间始终处于战争状态。在此之前，无论订立过怎样的投降条约，由于它们仅仅建立在暴力之上，从而基于这一事实本身便是无效的，所以在这一假说中，既不可能有真正的社会，也不可能有政治体，除最强者之法外更不可能有其他任何法律。其二，在第二种情形下，「强者」与「弱者」这两个词是含混不清的；在财产权或先占权的确立与政治政府的建立这两者之间的过渡阶段，这两个词的涵义用「穷人」与「富人」来表达更为确切，因为在法律产生之前，一个人若不侵夺同类的财产，或从自己的财产中分出一部分给他们，实际上别无他法使同类屈服于自己。其三，穷人除了自由之外一无可失，倘若他们自愿剥夺自己仅存的这唯一财富，却换不回任何东西，那简直是莫大的愚蠢；相反，富人可以说在自己财产的每一处都痛痒相关，要伤害他们容易得多，因此他们也就不得不采取更多防备措施来保全自己；归根结底，我们有理由相信，一样事物是由从中获益的人发明的，而不是由受其损害的人发明的。',
    },
    {
      id: 'di-p2b-p07',
      type: 'paragraph',
      num: '§ 07',
      fr: 'Le gouvernement naissant n’eut point une forme constante et régulière. Le défaut de philosophie et d’expérience ne laissait apercevoir que les inconvénients présents, et l’on ne songeait à remédier aux autres qu’à mesure qu’ils se présentaient. Malgré tous les travaux des plus sages législateurs, l’état politique demeura toujours imparfait, parce qu’il était presque l’ouvrage du hasard, et que, mal commencé, le temps en découvrant les défauts et suggérant des remèdes, ne put jamais réparer les vices de la constitution. On raccommodait sans cesse, au lieu qu’il eût fallu commencer par nettoyer l’aire et écarter tous les vieux matériaux, comme fit Lycurgue à Sparte, pour élever ensuite un bon édifice. La société ne consista d’abord qu’en quelques conventions générales que tous les particuliers s’engageaient à observer et dont la communauté se rendait garante envers chacun d’eux. Il fallut que l’expérience montrât combien une pareille constitution était faible, et combien il était facile aux infracteurs d’éviter la conviction ou le châtiment des fautes dont le public seul devait être le témoin et le juge ; il fallut que la loi fût éludée de mille manières ; il fallut que les inconvénients et les désordres se multipliassent continuellement, pour qu’on songeât enfin à confier à des particuliers le dangereux dépôt de l’autorité publique et qu’on commît à des magistrats le soin de faire observer les délibérations du peuple : car de dire que les chefs furent choisis avant que la confédération fût faite et que les ministres des lois existèrent avant les lois mêmes, c’est une supposition qu’il n’est pas permis de combattre sérieusement.',
      zh: '初生的政府并没有一种稳固而规整的形态。由于缺乏哲理与经验，人们只能察觉眼前的弊病，至于其他的弊病，总要等到露头时才想到去补救。尽管最明智的立法者付出了种种辛劳，政治状态却始终残缺不全，因为它几乎只是偶然的产物；既然开端便已走偏，时间纵能揭示其中的缺陷并提示补救之方，也永远无法根治体制本身的痼疾。人们只是没完没了地修修补补，殊不知原本应当[像莱库古在斯巴达所做的那样，先清扫场地并摒弃一切旧材料]{#g-di-p2b-05}，随后才能筑起一座坚固的大厦。起初，社会仅仅由若干普遍约定构成，所有个人都承诺遵守这些约定，而共同体则向每一个人担保其履行。非得等到经验表明这样一种体制是何等软弱无力，表明在唯有公众充当证人与裁判的过犯中，违法者要逃避定罪或惩罚是何等轻而易举；非得等到法律被人用千百种花样规避；非得等到弊端与混乱层出不穷、愈演愈烈，人们最终才会想到把公共权威这桩危险的托付交给某些个人，委派行政官负责督促执行人民的决议：因为若是说在结成联盟之前便已选出了首领，在法律本身尚未存在之前便已有了执行法律的官员，这种臆测荒谬到根本不值得认真加以驳斥。',
      glosses: [
        {
          id: 'g-di-p2b-05',
          anchor: '像莱库古在斯巴达所做的那样，先清扫场地并摒弃一切旧材料',
          content:
            '莱库古（**Lycurgue**，希腊语 **Λυκοῦργος**，约前九至前八世纪传说中的斯巴达立法者）改革城邦的典故出自普鲁塔克《平行传记》之《莱库古传》第五章及第八至十章。据普鲁塔克记载，莱库古返国时见斯巴达贫富悬殊、政局溃败，认为零星法令无异于对病入膏肓之躯敷贴小药，遂如良医先行涤荡全身旧疾以重建生机：他设元老院平抑王权与民众之争，废除原有土地占有格局而将拉科尼亚与斯巴达城郊重新均分为等额份地（**klēroi**），禁用金银货币而代之以沉重易脆的铁币以铲除蓄财与奢靡，并推行公共会餐制（**syssitia**）与城邦公育制（**agōgē**）。',
        },
      ],
    },
    {
      id: 'di-p2b-p08',
      type: 'paragraph',
      num: '§ 08',
      fr: 'Il ne serait pas plus raisonnable de croire que les peuples se sont d’abord jetés entre les bras d’un maître absolu, sans conditions et sans retour, et que le premier moyen de pourvoir à la sûreté commune qu’aient imaginé des hommes fiers et indomptés a été de se précipiter dans l’esclavage. En effet, pourquoi se sont-ils donné des supérieurs, si ce n’est pour les défendre contre l’oppression, et protéger leurs biens, leurs libertés, et leurs vies, qui sont, pour ainsi dire, les éléments constitutifs de leur être ? Or, dans les relations d’homme à homme, le pis qui puisse arriver à l’un étant de se voir à la discrétion de l’autre, n’eût-il pas été contre le bon sens de commencer par se dépouiller entre les mains d’un chef des seules choses pour la conservation desquelles ils avaient besoin de son secours ? Quel équivalent eût-il pu leur offrir pour la concession d’un si beau droit ; et, s’il eût osé l’exiger sous le prétexte de les défendre, n’eût-il pas aussitôt reçu la réponse de l’apologue : Que nous fera de plus l’ennemi ? Il est donc incontestable, et c’est la maxime fondamentale de tout le droit politique, que les peuples se sont donné des chefs pour défendre leur liberté et non pour les asservir. Si nous avons un prince, disait Pline à Trajan, c’est afin qu’il nous préserve d’avoir un maître.',
      zh: '倘若认为各民族从一开始便无条件地、义无反顾地投进一位专制主人的怀抱，认为那些高傲不驯的人们为了谋求共同安全而想出的第一个办法竟是一头跳进奴役之中，那也同样是毫无道理的。事实上，他们为什么要给自己推立长官？难道不是为了保护自己免受压迫，捍卫他们的财产、自由与生命——这些可以说正是构成他们存在的根本要素吗？然而，在人与人的关系中，一个人可能遭遇的最坏境地莫过于听任另一个人随意摆布；如果他们为了保全仅有的这几样东西才需要首领的援助，却偏偏在一开始就把它们悉数交到首领手里而使自己一无所有，这难道不违背常理吗？对于让渡如此美好的一项权利，首领又能拿出什么等价的补偿给他们呢？倘若他竟敢打着保护他们的幌子提出这种要求，难道不会立刻听到那则寓言里的回答：「[敌人还能对我们多做什么呢]{#g-di-p2b-06}？」因此，有一点是无可争辩的，而且也是全部政治法权的根本准则：**各民族给自己推立首领，是为了捍卫自己的自由，而不是为了让自己沦为奴隶**。正如普林尼对图拉真所说：「[我们之所以拥戴一位元首，是为了让他保护我们免于落入主人之手]{#g-di-p2b-07}。」',
      glosses: [
        {
          id: 'g-di-p2b-06',
          anchor: '敌人还能对我们多做什么呢',
          content:
            '典出古罗马寓言诗人斐德罗（**Phaedrus**，一世纪）《伊索寓言集》（**Fabulae**）第一卷第十五则《驴子致老牧人》（**Asinus ad senem pastorem**）。寓言写老牧人在草场放驴时忽闻敌军呐喊逼近，惊恐催促驴子快逃以免被俘；驴子从容反问：「你以为战胜者会在我背上驮两副鞍篓吗？」老人答不会，驴子遂道：**Quid refert mea cui serviam, clitellas dum portem meas?**（「只要我还得驮着我的鞍篓，服侍谁又与我何干？」）1668 年让·德·拉封丹在《寓言诗》第六卷第八首《老人与驴》（**Le Vieillard et l’Âne**）中重述此篇，并于篇末凝练出法语名句：**Notre ennemi, c’est notre maître**（「我们的敌人，就是我们的主人」）。',
        },
        {
          id: 'g-di-p2b-07',
          anchor: '我们之所以拥戴一位元首，是为了让他保护我们免于落入主人之手',
          content:
            '出自小普林尼（**Gaius Plinius Caecilius Secundus**，约 61—约 113）于公元 100 年 9 月 1 日出任补任执政官时在罗马元老院向皇帝图拉真致谢的《图拉真颂词》（**Panegyricus**）。小普林尼在演说中反复将恪守宪制与法律的「第一公民 / 元首」（**princeps**，且在第六十五章第一节明言 **non est princeps super leges, sed leges super principem**，「元首不在法律之上，法律乃在元首之上」）同奴役臣民的专制「家主」（**dominus**）相对立，第二章第三节称「我们谈论的不是僭主而是公民，不是主人而是慈父」（**non enim de tyranno sed de cive, non de domino sed de parente loquimur**），第五十五章第七节更直书：**sedemque obtinet principis, ne sit domino locus**（「他居于元首之位，正是为了不给主人留下一席之地」）。法兰西学术院院士路易·德·萨西 1709 年著名法译本将其凝练为近代法语政论名言，为十八世纪启蒙学者广泛征引。',
        },
      ],
    },
    {
      id: 'di-p2b-p09',
      type: 'paragraph',
      num: '§ 09',
      fr: 'Les politiques font sur l’amour de la liberté les mêmes sophismes que les philosophes ont faits sur l’état de nature ; par les choses qu’ils voient ils jugent des choses très différentes qu’ils n’ont pas vues et ils attribuent aux hommes un penchant naturel à la servitude par la patience avec laquelle ceux qu’ils ont sous les yeux supportent la leur, sans songer qu’il en est de la liberté comme de l’innocence et de la vertu, dont on ne sent le prix qu’autant qu’on en jouit soi-même et dont le goût se perd sitôt qu’on les a perdues. Je connais les délices de ton pays, disait Brasidas à un satrape qui comparait la vie de Sparte à celle de Persépolis, mais tu ne peux connaître les plaisirs du mien.',
      zh: '政论家们在热爱自由这一问题上所玩的诡辩，同哲学家们在自然状态问题上所玩的诡辩如出一辙；他们凭自己眼前所见的事物，去妄断自己从未见过的大相径庭的事物，仅仅因为眼前的人们默默忍受着奴役，便断言人类生来就有屈从奴役的倾向，却不曾想到，自由就像纯真与美德一样，唯有亲身享有它的人才能感受到它的珍贵，一旦失去，对它的品味也就随之泯灭了。「我深知贵邦的享乐，」[伯拉西达斯对一位把斯巴达生活与波斯波利斯生活相比较的总督说道]{#g-di-p2b-08}，「但你却无从领略敝邦的乐趣。」',
      glosses: [
        {
          id: 'g-di-p2b-08',
          anchor: '伯拉西达斯对一位把斯巴达生活与波斯波利斯生活相比较的总督说道',
          content:
            '伯拉西达斯（**Brasidas**，前 422 年阵亡于安菲波利斯）为伯罗奔尼撒战争前期斯巴达最负盛名的统帅，其简劲机锋多载于普鲁塔克《道德论丛》之《拉科尼亚格言集》；波斯波利斯（**Persépolis**）则为阿契美尼德王朝波斯帝国礼仪之都，在古典修辞中常作东方宫廷豪奢的代称。此处语录实系作者凭记忆将另一则著名的斯巴达掌故移至伯拉西达斯名下：据希罗多德《历史》第七卷第 135 章及普鲁塔克《拉科尼亚格言集》（235F—236A）记载，斯巴达使者斯佩尔提阿斯与布利斯赴波斯途中受亚洲沿海总督许达尔涅斯款待，总督劝二人归顺波斯大王以享尊荣富贵，二人答道：「许达尔涅斯，你给我们的劝告并不公允，因为你对其中一种境况固然亲身体验过，对另一种却毫无所知：你只尝过做奴隶的滋味，却从未尝过自由究竟是否甘美。」',
        },
      ],
    },
    {
      id: 'di-p2b-p10',
      type: 'paragraph',
      num: '§ 10',
      fr: 'Comme un coursier indompté hérisse ses crins, frappe la terre du pied et se débat impétueusement à la seule approche du mors, tandis qu’un cheval dressé souffre patiemment la verge et l’éperon, l’homme barbare ne plie point sa tête au joug que l’homme civilisé porte sans murmure, et il préfère la plus orageuse liberté à un assujettissement tranquille. Ce n’est donc pas par l’avilissement des peuples asservis qu’il faut juger des dispositions naturelles de l’homme pour ou contre la servitude, mais par les prodiges qu’ont faits tous les peuples libres pour se garantir de l’oppression. Je sais que les premiers ne font que vanter sans cesse la paix et le repos dont ils jouissent dans leurs fers, et que miserrimam servitutem pacem appellant ; mais quand je vois les autres sacrifier les plaisirs, le repos, la richesse, la puissance et la vie même à la conservation de ce seul bien si dédaigné de ceux qui l’ont perdu ; quand je vois des animaux nés libres et abhorrant la captivité se briser la tête contre les barreaux de leur prison, quand je vois des multitudes de sauvages tout nus mépriser les voluptés européennes et braver la faim, le feu, le fer et la mort pour ne conserver que leur indépendance, je sens que ce n’est pas à des esclaves qu’il appartient de raisonner de liberté.',
      zh: '正如一匹未经驯服的骏马，只要嚼子刚一凑近，便会鬃毛倒竖、奋蹄击地、猛烈挣扎，而一匹驯熟的马却会温顺地忍受鞭策与马刺；未开化的蛮人绝不肯向文明人毫无怨言地背负的枷锁低头，他宁取最惊涛骇浪的自由，也不要安稳平静的臣服。因此，要判断人的自然秉性究竟是倾向奴役还是抗拒奴役，决不能看被奴役民族的卑贱堕落，而要看一切自由民族为了抵御压迫所创造的壮举。我知道，前者总是不停地吹嘘他们在枷锁中所享有的和平与安宁，并且[把最悲惨的奴役称作和平]{#g-di-p2b-09}；然而，每当我看到另一些人为了保全这唯一为丧失它的人所鄙薄的财富，不惜牺牲享乐、安逸、财富、权势乃至生命本身；每当我看到那些生而自由、痛恨囚禁的动物把头撞碎在牢笼的铁栏上；每当我看到成群赤身裸体的野蛮人蔑视欧洲人的声色享乐，仅仅为了保住自己的独立便敢于迎战饥饿、烈火、刀剑与死亡，我便深感**根本轮不到奴隶来谈论自由**。',
      glosses: [
        {
          id: 'g-di-p2b-09',
          anchor: '把最悲惨的奴役称作和平',
          content:
            '原文作拉丁语 **miserrimam servitutem pacem appellant**，化用自罗马史家塔西佗《历史》（**Historiae**）第四卷第十七章。公元 69 至 70 年巴达维亚人起义期间，首领盖乌斯·尤利乌斯·奇维利斯（**Civilis**）激励高卢各部摆脱罗马统治，痛斥高卢人甘受盘剥的屈从心态：**miserrimam servitutem falso pacem vocarent**（「他们竟把最悲惨的奴役谬称为和平」）；塔西佗《阿格里科拉传》第三十章亦借不列颠首领卡尔加库斯之口留下近似名句：**ubi solitudinem faciunt, pacem appellant**（「他们制造出一片荒漠，却称之为和平」）。',
        },
      ],
    },
    {
      id: 'di-p2b-p11',
      type: 'paragraph',
      num: '§ 11',
      fr: 'Quant à l’autorité paternelle dont plusieurs on fait dériver le gouvernement absolu et toute la société, sans recourir aux preuves contraires de Locke et de Sidney, il suffit de remarquer que rien au monde n’est plus éloigné de l’esprit féroce du despotisme que la douceur de cette autorité qui regarde plus à l’avantage de celui qui obéit qu’à l’utilité de celui qui commande ; que par la loi de nature le père n’est le maître de l’enfant qu’aussi longtemps que son secours lui est nécessaire, qu’au-delà de ce terme ils deviennent égaux et qu’alors le fils, parfaitement indépendant du père, ne lui doit que du respect, et non de l’obéissance ; car la reconnaissance est bien un devoir qu’il faut rendre, mais non pas un droit qu’on puisse exiger. Au lieu de dire que la société civile dérive du pouvoir paternel, il fallait dire au contraire que c’est d’elle que ce pouvoir tire sa principale force : un individu ne fut reconnu pour le père de plusieurs que quand ils restèrent assemblés autour de lui. Les biens du père, dont il est véritablement le maître, sont les liens qui retiennent ses enfants dans sa dépendance, et il peut ne leur donner part à sa succession qu’à proportion qu’ils auront bien mérité de lui par une continuelle déférence à ses volontés. Or, loin que les sujets aient quelque faveur semblable à attendre de leur despote, comme ils lui appartiennent en propre, eux et tout ce qu’ils possèdent, ou du moins qu’il le prétend ainsi, ils sont réduits à recevoir comme une faveur ce qu’il leur laisse de leur propre bien ; il fait justice quand il les dépouille ; il fait grâce quand il les laisse vivre.',
      zh: '至于许多人曾用来推导出专制政府乃至整个社会的父权，且不必援引[洛克与西德尼的反驳证据]{#g-di-p2b-10}，只需指出以下几点便已足够：世上再没有什么东西比父权的温情更远离专制主义那种凶残精神的了，因为父权所顾念的更多是服从者的益处，而不是发令者的私利；按照自然法，唯有在子女尚需父亲扶助的时期内，父亲才是子女的主人，一旦越过这一期限，双方即归于平等，届时儿子完全独立于父亲，对父亲只有尊敬的义务，而无服从的义务；因为感恩固然是一项应当履行的本分，却并非一种可以强行索取的权利。与其说公民社会衍生于父权，倒不如反过来说，父权恰恰是从公民社会中汲取了它的主要力量：唯有当若干子女一直聚居在一个人身边时，他才会被确认为他们的父亲。父亲真正拥有支配权的财产，才是把子女维系在依附地位上的纽带；他大可以根据子女一贯顺从自己意愿、讨得自己欢心的程度，按比例决定让他们分得多少遗产。然而，臣民非但休想从专制君主那里指望任何类似的恩惠，反倒由于他们自身连同他们所拥有的一切都成了君主的私产——或者至少君主是这样自诩的——他们竟落到这般田地：君主从他们自己的财产中留给他们一点残余，他们也得当成恩赐来领受；君主剥夺他们，是在施行公道；君主留他们活命，则是在法外施恩。',
      glosses: [
        {
          id: 'g-di-p2b-10',
          anchor: '洛克与西德尼的反驳证据',
          content:
            '十七世纪英国保王派理论家罗伯特·菲尔默爵士（**Sir Robert Filmer**，约 1588—1653）撰《父权论，又名国王的自然权力》（**Patriarcha**，1680 年遗作刊行，在法国亦与雅克-贝尼涅·博须埃主教的王权神授父权说遥相呼应），声称人类生而不自由，上帝赋予亚当对家庭与后裔的绝对父权乃一切世袭绝对君主权的直接源泉。英国排斥法案危机期间，洛克在《政府论（上篇）》（1689/1690）中逐章驳斥菲尔默的《圣经》释义与亚当继承权谱系；英国共和主义政治家阿尔杰农·西德尼（**Algernon Sidney**，1623—1683）亦于 1681 至 1683 年间撰成《政府论》（**Discourses Concerning Government**）痛击菲尔默学说。1683 年「黑麦屋密谋」案发后，英王查理二世法庭将西德尼书斋中搜出的该书未刊手稿充作叛国罪「第二证人」将其斩首，西德尼遂被十八世纪欧洲启蒙思想界奉为共和自由烈士，其遗著于 1698 年在伦敦刊行（1702 年海牙出版法译本 **Discours sur le gouvernement**）。',
        },
      ],
    },
    {
      id: 'di-p2b-p12',
      type: 'paragraph',
      num: '§ 12',
      fr: 'En continuant d’examiner ainsi les faits par le droit, on ne trouverait pas plus de solidité que de vérité dans l’établissement volontaire de la tyrannie, et il serait difficile de montrer la validité d’un contrat qui n’obligerait qu’une des parties, où l’on mettrait tout d’un côté et rien de l’autre et qui ne tournerait qu’au préjudice de celui qui s’engage. Ce système odieux est bien éloigné d’être même aujourd’hui celui des sages et bons monarques, et surtout des rois de France, comme on peut le voir en divers endroits de leurs édits et en particulier dans le passage suivant d’un écrit célèbre, publié en 1667, au nom et par les ordres de Louis XIV : Qu’on ne dise donc point que le souverain ne soit pas sujet aux lois de son État, puisque la proposition contraire est une vérité du droit des gens que la flatterie a quelquefois attaquée, mais que les bons princes ont toujours défendue comme une divinité tutélaire de leurs États. Combien est-il plus légitime de dire avec le sage Platon que la parfaite félicité d’un royaume est qu’un prince soit obéi de ses sujets, que le prince obéisse à la loi, et que la loi soit droite et toujours dirigée au bien public. Je ne m’arrêterai point à rechercher si, la liberté étant la plus noble des facultés de l’homme, ce n’est pas dégrader sa nature, se mettre au niveau des bêtes esclaves de l’instinct, offenser même l’auteur de son être, que de renoncer sans réserve au plus précieux de tous ses dons, que de se soumettre à commettre tous les crimes qu’il nous défend, pour complaire à un maître féroce ou insensé, et si cet ouvrier sublime doit être plus irrité de voir détruire que déshonorer son plus bel ouvrage. Je demanderai seulement de quel droit ceux qui n’ont pas craint de s’avilir eux-mêmes jusqu’à ce point ont pu soumettre leur postérité à la même ignominie, et renoncer pour elle à des biens qu’elle ne tient point de leur libéralité, et sans lesquels la vie même est onéreuse à tous ceux qui en sont dignes ?',
      zh: '照这样继续以法权为准绳来审视事实，人们就会发现，所谓僭主统治是出于自愿建立的说法，既站不住脚，也毫无真实性可言；一种只约束其中一方、把一切利益全归于一侧而另一侧一无所有、最终只会损害缔约承诺者自身利益的契约，人们很难证明它具有任何效力。这一可憎的体系，即便在今日也绝非明智仁厚的君主——尤其是法兰西历代国王——所秉持的原则，这在他们诏令的诸多段落中均可窥见，尤其见于[1667 年以路易十四的名义并奉其敕令刊行的一部著名文书]{#g-di-p2b-11}中的如下一段话：「因此，切莫说什么君主不受本国法律约束，因为与之相反的命题才是一条万民法的真理；阿谀奉承之徒虽曾不时攻击这一真理，贤明的君主却始终将它当作国家的守护神一般加以捍卫。[同贤哲柏拉图一道这样说]{#g-di-p2b-12}岂非正当得多：一个王国的至高幸福，在于臣民服从君主，君主服从法律，而法律本身公正不阿，并且始终以公共福祉为依归。」既然自由是人最高贵的禀赋，毫无保留地放弃造物主一切恩赐中最宝贵的这一件，为了讨好一个凶残或狂悖的主人而甘心犯下造物主严禁我们触犯的一切罪行，这究竟是不是糟蹋自己的本性、把自己贬低到受本能奴役的禽兽之列，甚至冒犯了自己生命的缔造者？这位崇高的造物主眼见自己最美的作品被毁灭，是否真该比眼见它蒙受羞辱更为震怒？这些问题我且不驻足深究。我只想发问：那些不惮把自己作践到如此地步的人，究竟凭什么权利使他们的后代也屈从于同样的奇耻大辱，替后代放弃那些并非出自他们慷慨施予的财富——而一旦没有了这些财富，生命本身对于一切配得上生命的人来说都只是一种沉重的负担？',
      glosses: [
        {
          id: 'g-di-p2b-11',
          anchor: '1667 年以路易十四的名义并奉其敕令刊行的一部著名文书',
          content:
            '指巴黎高等法院律师安托万·比莱（**Antoine Bilain**，卒于 1672 年）奉路易十四与法国王室政府之命撰就、1667 年 5 月由巴黎王家印刷局刊行的官方外交法理文书《论最笃信基督的王后对西班牙君主国若干邦国各项权利的论文》（**Traité des droits de la Reyne très-chrestienne sur divers estats de la Monarchie d’Espagne**）。遗产归属战争爆发前夕，法王路易十四为替王后玛丽-泰蕾兹主张西属尼德兰继承权、否定其婚前签署的放弃继承权条款，借该官方文书援引法兰西王国「根本法」（**lois fondamentales**）传统，论证君主亦受本国根本法约束，不能以私人契约废弛国家公法。在旧制度书报审查环境下，征引路易十四钦定王室文献亦构成了抨击专制契约论的合法护盾。',
        },
        {
          id: 'g-di-p2b-12',
          anchor: '同贤哲柏拉图一道这样说',
          content:
            '安托万·比莱原文此句综合化用了柏拉图《法律篇》第四卷（715c—d，指出唯有当法律成为统治者自身的主宰、统治者成为法律的仆人时，城邦方能得救并享诸神赐予的一切福祉）与托名柏拉图的《书信集》第八封（354c—355a，向叙拉古人进言「法律应当成为主宰人们的君王，而非人们成为凌驾法律的僭主」，王权须对法律负责，使臣民服从国王、国王服从法律）。',
        },
      ],
    },
    {
      id: 'di-p2b-p13',
      type: 'paragraph',
      num: '§ 13',
      fr: 'Pufendorf dit que, tout de même qu’on transfère son bien à autrui par des conventions et des contrats, on peut aussi se dépouiller de sa liberté en faveur de quelqu’un. C’est là, ce me semble, un fort mauvais raisonnement ; car premièrement le bien que j’aliène me devient une chose tout à fait étrangère, et dont l’abus m’est indifférent, mais il m’importe qu’on n’abuse point de ma liberté, et je ne puis sans me rendre coupable du mal qu’on me forcera de faire, m’exposer à devenir l’instrument du crime. De plus, le droit de propriété n’étant que de convention et d’institution humaine, tout homme peut à son gré disposer de ce qu’il possède : mais il n’en est pas de même des dons essentiels de la nature, tels que la vie et la liberté, dont il est permis à chacun de jouir et dont il est moins douteux qu’on ait droit de se dépouiller. En s’ôtant l’une on dégrade son être ; en s’ôtant l’autre on l’anéantit autant qu’il est en soi ; et comme nul bien temporel ne peut dédommager de l’une et de l’autre, ce serait offenser à la fois la nature et la raison que d’y renoncer à quelque prix que ce fût. Mais quand on pourrait aliéner sa liberté comme ses biens, la différence serait très grande pour les enfants qui ne jouissent des biens du père que par transmission de son droit, au lieu que, la liberté étant un don qu’ils tiennent de la nature en qualité d’hommes, leurs parents n’ont eu aucun droit de les en dépouiller ; de sorte que comme pour établir l’esclavage, il a fallu faire violence à la nature, il a fallu la changer pour perpétuer ce droit, et les jurisconsultes qui ont gravement prononcé que l’enfant d’une esclave naîtrait esclave ont décidé en d’autres termes qu’un homme ne naîtrait pas homme.',
      zh: '[普芬道夫说，正如人们可以通过约定和契约把自己的财产转让给他人一样，人们也可以为了某个人而剥夺自己的自由]{#g-di-p2b-13}。在我看来，这是一种极其拙劣的推论；因为首先，我让渡出去的财产对我来说便成了一件全然外在的东西，别人如何滥用它都与我毫不相干，但我却决不能听任别人滥用我的自由，倘若我听凭自己沦为犯罪的工具，对于别人强迫我犯下的恶行，我自己就不可能不负有罪责。其次，财产权不过来自人为的约定与制度，任何人都可以随心所欲地处置自己所拥有的财产；但对于生命与自由这类自然赋予的根本禀赋，情形却绝非如此——每个人固然都获准享用它们，但是否有权剥夺自己身上的这些禀赋，则至少是大可怀疑的。夺去自由，便是贬损自己的存在；夺去生命，便是在力所能及的范围内消灭自己的存在；既然世间没有任何俗世财物足以抵偿这两者中的任何一样，无论以什么代价放弃它们，都是同时冒犯自然与理性。退一步说，就算人们真能像转让财产那样转让自己的自由，这对于子女而言也有天壤之别：子女唯有通过父亲权利的传袭才能享用父亲的财产，而自由却是他们作为人直接从自然那里禀受的恩赐，他们的父母根本没有任何权利剥夺他们的自由。因此，正如当初为了建立奴隶制不得不对自然施暴一样，如今为了使这项权利世代延续，又不得不篡改自然；而那些正襟危坐地宣判[女奴所生的孩子生来就是奴隶]{#g-di-p2b-14}的法学家们，换句话说，无异于判定一个人竟生来不是人。',
      glosses: [
        {
          id: 'g-di-p2b-13',
          anchor:
            '普芬道夫说，正如人们可以通过约定和契约把自己的财产转让给他人一样，人们也可以为了某个人而剥夺自己的自由',
          content:
            '见普芬道夫《自然法与万民法》（**De jure naturae et gentium**，1672；让·巴贝拉克 1706 年法译注本 **Le Droit de la nature et des gens** 为十八世纪通行权威译本）第七卷第三章第一节及第六卷第三章第四节。普芬道夫沿袭格劳秀斯《战争与和平法》第一卷第三章第八节的自愿奴役契约论（格劳秀斯在彼处援引希伯来律法与罗马法，称既然个人可卖身为奴以换取生计，一国人民亦可将全部主权彻底让渡给君主），将自由视作一种与物权同构的可处分道德权能（**facultas moralis**），主张个人与民众均可通过有效契约将其让渡给统治者。',
        },
        {
          id: 'g-di-p2b-14',
          anchor: '女奴所生的孩子生来就是奴隶',
          content:
            '指古罗马奴隶法核心原则 **partus sequitur ventrem**（「所生子女从母胎定身份」）。据盖尤斯《法学阶梯》第一卷第 82 节、查士丁尼《法学阶梯》第一卷第三题第四节及《学说汇纂》（**Digesta** D.1.5.5.1，引法学家马尔西安语：依万民法，凡我方女奴所生子女 **quod ex ancillis nostris nascitur** 皆归我方所有为奴），合法罗马婚姻之外所生子女的自由人或奴隶身份一律随母亲分娩时的身份而定。十七、十八世纪欧洲殖民帝国亦沿用此罗马法条文使种植园奴隶制世代世袭化，如法王路易十四 1685 年颁布的《黑人法典》（**Code Noir**）第十三条与英属弗吉尼亚 1662 年奴隶身份法均明文规定奴婢所生子女从母为奴。',
        },
      ],
    },
    {
      id: 'di-p2b-p14',
      type: 'paragraph',
      num: '§ 14',
      fr: 'Il me paraît donc certain que non seulement les gouvernements n’ont point commencé par le pouvoir arbitraire, qui n’en est que la corruption, le terme extrême, et qui les ramène enfin à la seule loi du plus fort dont ils furent d’abord le remède, mais encore que, quand même ils auraient ainsi commencé, ce pouvoir, étant par sa nature illégitime, n’a pu servir de fondement aux droits de la société, ni par conséquent à l’inégalité d’institution.',
      zh: '因此，在我看来确凿无疑的是：不仅政府绝非起始于专断权力——专断权力只不过是政府的腐化与极端终点，它最终把政府重新带回政府最初本想补救的那唯一的最强者之法——而且退一步说，即便政府真是这样开始的，这种权力既然按其本性而言就是非法的，也绝不可能充当社会各项权利的根基，从而也不可能充当制度造成的不平等的根基。',
    },
    {
      id: 'di-p2b-p15',
      type: 'paragraph',
      num: '§ 15',
      fr: 'Sans entrer aujourd’hui dans les recherches qui sont encore à faire sur la nature du pacte fondamental de tout gouvernement, je me borne en suivant l’opinion commune à considérer ici l’établissement du corps politique comme un vrai contrat entre le peuple et les chefs qu’il se choisit, contrat par lequel les deux parties s’obligent à l’observation des lois qui y sont stipulées et qui forment les liens de leur union. Le peuple ayant, au sujet des relations sociales, réuni toutes ses volontés en une seule, tous les articles sur lesquels cette volonté s’explique deviennent autant de lois fondamentales qui obligent tous les membres de l’État sans exception, et l’une desquelles règle le choix et le pouvoir des magistrats chargés de veiller à l’exécution des autres. Ce pouvoir s’étend à tout ce qui peut maintenir la constitution, sans aller jusqu’à la changer. On y joint des honneurs qui rendent respectables les lois et leurs ministres, et pour ceux-ci personnellement des prérogatives qui les dédommagent des pénibles travaux que coûte une bonne administration. Le magistrat, de son côté, s’oblige à n’user du pouvoir qui lui est confié que selon l’intention des commettants, à maintenir chacun dans la paisible jouissance de ce qui lui appartient et à préférer en toute occasion l’utilité publique à son propre intérêt.',
      zh: '关于一切政府根本盟约的性质，尚有诸多研究有待开展，我今天且不深入探究，在此仅[顺从通常的看法，把政治体的建立视作人民与其所推选的首领之间的一项真正契约]{#g-di-p2b-15}；通过这项契约，缔约双方都承担起遵守契约所载明、并构成双方联合纽带的各项法律的义务。人民在社会关系问题上既已把所有人的意志汇成一个单一意志，这一意志所阐明的全部条款便成为一条条毫无例外地约束国家全体成员的根本法，其中一条根本法专门规定负责监督其他法律执行的行政官的推选办法及其权限。这一权力涵盖一切足以维持宪制的事宜，却不得越界去变更宪制。人们还为这一职位附上种种尊荣，使法律及其执行者受人敬重，并给予任职者个人若干特权，以补偿优良治理所耗费的辛勤劳作。行政官这一方则承诺：严格按照委托人的本意来行使托付给自己的权力，维护每个人安稳地享有属于自己的东西，并在一切场合把公共利益置于个人私利之上。',
      glosses: [
        {
          id: 'g-di-p2b-15',
          anchor:
            '顺从通常的看法，把政治体的建立视作人民与其所推选的首领之间的一项真正契约',
          content:
            '十七至十八世纪中叶欧陆自然法学派的「通常看法」（代表人物为普芬道夫《自然法与万民法》第七卷第二章第七至八节及布尔拉马基《政治法原理》第一部分第四章），普遍采用「双重契约论」解释国家生成：分散个人先缔结结合盟约（**pactum unionis**）凝聚为一共同体，继而与所推选的统治者订立臣服或统治契约（**pactum subjectionis**），规定根本法与双方权利义务。句首所谓「尚有待开展的研究」，则指作者自 1743 至 1744 年任法国驻威尼斯大使秘书期间即已着手构思的大型专著《政治制度论》（**Institutions politiques**；1762 年问世的《社会契约论》即从中析出，并在第三卷第十六章正式否定了「政府系人民与首领间契约」的传统双重契约说）。',
        },
      ],
    },
    {
      id: 'di-p2b-p16',
      type: 'paragraph',
      num: '§ 16',
      fr: 'Avant que l’expérience eût montré, ou que la connaissance du cœur humain eût fait prévoir les abus inévitables d’une telle constitution, elle dut paraître d’autant meilleure que ceux qui étaient chargés de veiller à sa conservation y étaient eux-mêmes le plus intéressés ; car la magistrature et ses droits n’étant établis que sur les lois fondamentales, aussitôt qu’elles seraient détruites, les magistrats cesseraient d’être légitimes, le peuple ne serait plus tenu de leur obéir, et comme ce n’aurait pas été le magistrat, mais la loi qui aurait constitué l’essence de l’État, chacun rentrerait de droit dans sa liberté naturelle.',
      zh: '在经验尚未揭示、或者对人心的洞察尚未使人预见到这样一种体制不可避免的流弊之前，这种体制必定显得格外优良，因为那些受命监督维护宪制的人，自己恰恰与宪制的存续利害攸关：既然行政官职位及其各项权利仅仅建立在根本法之上，那么根本法一旦被摧毁，行政官便立刻丧失合法性，人民也就不再有义务服从他们；而且既然构成国家本质的原本就不是行政官而是法律，每个人便在法理上重新回到自己的自然自由之中。',
    },
    {
      id: 'di-p2b-p17',
      type: 'paragraph',
      num: '§ 17',
      fr: 'Pour peu qu’on y réfléchît attentivement, ceci se confirmerait par de nouvelles raisons et par la nature du contrat on verrait qu’il ne saurait être irrévocable : car s’il n’y avait point de pouvoir supérieur qui pût être garant de la fidélité des contractants, ni les forcer à remplir leurs engagements réciproques, les parties demeureraient seules juges dans leur propre cause et chacune d’elles aurait toujours le droit de renoncer au contrat, sitôt qu’elle trouverait que l’autre en enfreint les conditions ou qu’elles cesseraient de lui convenir. C’est sur ce principe qu’il semble que le droit d’abdiquer peut être fondé. Or, à ne considérer, comme nous faisons, que l’institution humaine, si le magistrat qui a tout le pouvoir en main et qui s’approprie tous les avantages du contrat, avait pourtant le droit de renoncer à l’autorité ; à plus forte raison le peuple, qui paye toutes les fautes des chefs, devrait avoir le droit de renoncer à la dépendance. Mais les dissensions affreuses, les désordres infinis qu’entraînerait nécessairement ce dangereux pouvoir, montrent plus que toute autre chose combien les gouvernements humains avaient besoin d’une base plus solide que la seule raison et combien il était nécessaire au repos public que la volonté divine intervînt pour donner à l’autorité souveraine un caractère sacré et inviolable qui ôtât aux sujets le funeste droit d’en disposer. Quand la religion n’aurait fait que ce bien aux hommes, c’en serait assez pour qu’ils dussent tous la chérir et l’adopter, même avec ses abus, puisqu’elle épargne encore plus de sang que le fanatisme n’en fait couler : mais suivons le fil de notre hypothèse.',
      zh: '只要稍微留心思考一下，这一点还会得到新的理由印证，而且从契约本身的性质便可看出，这项契约不可能是不可撤销的：因为倘若没有任何更高的权力能够担保缔约双方的诚信，也没有力量强迫双方履行彼此的承诺，那么缔约双方在涉及自身利益的争端中就依然只能各自充当自己的裁判；只要任何一方认为对方违背了契约条款，或者认为这些条款不再合乎自己的利益，便始终有权解除契约。[退位权]{#g-di-p2b-16}似乎正是建立在这一原则之上的。然而，如果像我们现在这样仅仅考察人为的建制，既然手握全部大权、独占契约一切好处的行政官尚且有权放弃权威，那么为首领的一切过失承担代价的人民，就更有理由有权解除依附关系了。不过，这项危险的权力势必招致可怕的纷争与无尽的动乱，这比其他任何事情都更清楚地表明，人类的政府是多么需要一个比单纯理性更为稳固的根基；为了公共安宁，又是多么需要神圣意志介入进来，赋予主权权威一种神圣不可侵犯的性质，从而剥夺臣民随意处置主权权威的那种致命权利。就算宗教不曾给人类带来别的益处，单凭这一桩功劳，也足以使所有人都应当珍视并信奉宗教——哪怕连同它的种种流弊在内——因为它所挽救的鲜血，毕竟比宗教狂热所流洒的鲜血还要多。但我们还是继续顺着我们的假说往下推演吧。',
      glosses: [
        {
          id: 'g-di-p2b-16',
          anchor: '退位权',
          content:
            '十六至十八世纪欧洲连续发生多起震动政坛的君主自愿退位事件——自 1555 至 1556 年神圣罗马帝国皇帝查理五世退位、1654 年瑞典女王克里斯蒂娜逊位、1724 年西班牙国王腓力五世退位，至 1730 年萨丁尼亚国王兼萨伏依公爵维托里奥·阿梅代奥二世在都灵宣布退位——促使自然法学家（如格劳秀斯、普芬道夫及巴贝拉克评注）深入探讨君主单方辞位解约的法理依据；而在 1689 年英国「光荣革命」中，惯例议会更将契约违约与退位概念直接挂钩，正式决议宣布詹姆士二世「企图颠覆王国宪制、破坏国王与人民之间的原始契约……业已退位（**hath abdicated the Government**）」。',
        },
      ],
    },
    {
      id: 'di-p2b-p18',
      type: 'paragraph',
      num: '§ 18',
      fr: 'Les diverses formes des gouvernements tirent leur origine des différences plus ou moins grandes qui se trouvèrent entre les particuliers au moment de l’institution. Un homme était-il éminent en pouvoir, en vertu, en richesses ou en crédit ? il fut seul élu magistrat, et l’État devint monarchique ; si plusieurs à peu près égaux entre eux l’emportaient sur tous les autres, ils furent élus conjointement, et l’on eut une aristocratie. Ceux dont la fortune ou les talents étaient moins disproportionnés et qui s’étaient le moins éloignés de l’état de nature gardèrent en commun l’administration suprême et formèrent une démocratie. Le temps vérifia laquelle de ces formes était la plus avantageuse aux hommes. Les uns restèrent uniquement soumis aux lois, les autres obéirent bientôt à des maîtres. Les citoyens voulurent garder leur liberté, les sujets ne songèrent qu’à l’ôter à leurs voisins, ne pouvant souffrir que d’autres jouissent d’un bien dont ils ne jouissaient plus eux-mêmes. En un mot, d’un côté furent les richesses et les conquêtes, et de l’autre le bonheur et la vertu.',
      zh: '政府的各种不同形态，导源于建制之初个人之间业已存在的或大或小的差异。倘若某一个人在权势、德行、财富或威望上超群出众，他便被单独推选为行政官，国家遂成为君主制；倘若彼此大致势均力敌的若干人高出其余众人之上，他们便被联合推选出来，于是便有了贵族制；至于那些财产或才干悬殊较小、离自然状态最不遥远的人们，则共同保留了最高治理权，组成了民主制。时间检验出了这几种政体中哪一种对人类最为有利。有些人始终只服从法律，另一些人很快便听命于主人。公民一心守护自己的自由；臣民因无法容忍别人享有自己业已丧失的福祉，一门心思只想夺走邻邦的自由。总而言之，一边是财富与征服，另一边则是幸福与美德。',
    },
    {
      id: 'di-p2b-p19',
      type: 'paragraph',
      num: '§ 19',
      fr: 'Dans ces divers gouvernements, toutes les magistratures furent d’abord électives, et quand la richesse ne l’emportait pas, la préférence était accordée au mérite qui donne un ascendant naturel et à l’âge qui donne l’expérience dans les affaires et le sang-froid dans les délibérations. Les anciens des Hébreux, les Gérontes de Sparte, le Sénat de Rome, et l’étymologie même de notre mot Seigneur montrent combien autrefois la vieillesse était respectée. Plus les élections tombaient sur des hommes avancés en âge, plus elles devenaient fréquentes, et plus leurs embarras se faisaient sentir ; les brigues s’introduisirent, les factions se formèrent, les partis s’aigrirent, les guerres civiles s’allumèrent, enfin le sang des citoyens fut sacrifié au prétendu bonheur de l’État, et l’on fut à la veille de retomber dans l’anarchie des temps antérieurs. L’ambition des principaux profita de ces circonstances pour perpétuer leurs charges dans leurs familles : le peuple déjà accoutumé à la dépendance, au repos et aux commodités de la vie, et déjà hors d’état de briser ses fers, consentit à laisser augmenter sa servitude pour affermir sa tranquillité et c’est ainsi que les chefs devenus héréditaires s’accoutumèrent à regarder leur magistrature comme un bien de famille, à se regarder eux-mêmes comme les propriétaires de l’État dont ils n’étaient d’abord que les officiers, à appeler leurs concitoyens leurs esclaves, à les compter comme du bétail au nombre des choses qui leur appartenaient et à s’appeler eux-mêmes égaux aux dieux et rois des rois.',
      zh: '在这些不同的政府中，一切行政官职位起初都是选举产生的；只要财富尚未压倒一切，人们便优先推举赋予人自然威望的贤能，以及赋予人处事经验与议事沉着的高龄。[希伯来人的长老、斯巴达的长老院、罗马的元老院，乃至我们「领主」一词本身的词源]{#g-di-p2b-17}，无不表明昔日老年受到何等尊崇。然而，当选者越是年迈，改选便越是频繁，选举的弊累也就越发显露出来：钻营舞弊趁虚而入，派系山头纷纷结成，党争日趋激烈，内战随之燃起，最终公民的鲜血被拿去献祭给所谓国家的幸福，人们眼看又要跌回先前时代的无政府状态。头面人物的野心趁机利用这种局势，把官职变成各自家族的世袭私产；人民既已习于依附、安逸与生活便利，且已无力砸碎身上的枷锁，为了稳固眼前的平静，便默许自己的奴役进一步加深。就这样，变为世袭的首领们习惯了把自己的行政官职视作家族产业，把自己视作国家的所有者——尽管起初他们不过是国家的公仆——习惯了把同胞公民称作自己的奴隶，像清点牲口一样把他们算进属于自己的财产名册，而自命为与众神平起平坐的人以及万王之王。',
      glosses: [
        {
          id: 'g-di-p2b-17',
          anchor:
            '希伯来人的长老、斯巴达的长老院、罗马的元老院，乃至我们「领主」一词本身的词源',
          content:
            '四重古典制度与语文学词源均以「年长」指代统治权威：（一）古希伯来语「长老」（**zəqēnîm**，源自 **zāqān**「胡须、高龄」，《出埃及记》24:1 与《民数记》11:16 载摩西选立以色列七十长老共理民事，希腊语七十士译本作 **presbyteroi**，拉丁语通行本译作 **seniores**）；（二）斯巴达长老院成员法语作 **Gérontes**，直接音译自古希腊语 **γέροντες**（单数 **γέρων**，「老人」），由二十八名年满六十岁的终身长老与两位国王组成城邦最高议事机构 **Gerousia**；（三）罗马元老院法语作 **Sénat**，源自拉丁语 **senatus**，其词根即 **senex**（属格 **senis**，「老人、族长」）；（四）法语「领主、大人」（**Seigneur**）由拉丁语形容词 **senex** 的比较级宾格 **seniorem**（「更年长者」）语音演变而来，自罗马帝国晚期至法兰克墨洛温与加洛林时代由对地方长者的尊称固化为封建领主头衔。',
        },
      ],
    },
    {
      id: 'di-p2b-p20',
      type: 'paragraph',
      num: '§ 20',
      fr: 'Si nous suivons le progrès de l’inégalité dans ces différentes révolutions, nous trouverons que l’établissement de la loi et du droit de propriété fut son premier terme ; l’institution de la magistrature le second, que le troisième et dernier fut le changement du pouvoir légitime en pouvoir arbitraire ; en sorte que l’état de riche et de pauvre fut autorisé par la première époque, celui de puissant et de faible par la seconde, et par la troisième celui de maître et d’esclave, qui est le dernier degré de l’inégalité, et le terme auquel aboutissent enfin tous les autres, jusqu’à ce que de nouvelles révolutions dissolvent tout à fait le gouvernement, ou le rapprochent de l’institution légitime.',
      zh: '如果我们顺着这些不同的变革去追溯不平等的演进历程，就会发现：法律与财产权的确立是它的第一阶段；行政官制的建立是第二阶段；而第三阶段，亦即最后一个阶段，则是合法权力蜕变为专断权力。因此，富人与穷人的状态是由第一个时期所认可的，强者与弱者的状态是由第二个时期所认可的，而第三个时期所认可的则是主人与奴隶的状态——这便是不平等的最后一级，也是其余一切阶段最终归结的终点，直至新的变革把政府彻底瓦解，或者使它重新贴近合法的建制。',
    },
    {
      id: 'di-p2b-p21',
      type: 'paragraph',
      num: '§ 21',
      fr: 'Pour comprendre la nécessité de ce progrès il faut moins considérer les motifs de l’établissement du corps politique que la forme qu’il prend dans son exécution et les inconvénients qu’il entraîne après lui : car les vices qui rendent nécessaires les institutions sociales sont les mêmes qui en rendent l’abus inévitable ; et comme, excepté la seule Sparte, où la loi veillait principalement à l’éducation des enfants et où Lycurgue établit des mœurs qui le dispensaient presque d’y ajouter des lois, les lois en général moins fortes que les passions contiennent les hommes sans les changer ; il serait aisé de prouver que tout gouvernement qui, sans se corrompre ni s’altérer, marcherait toujours exactement selon la fin de son institution, aurait été institué sans nécessité, et qu’un pays où personne n’éluderait les lois et n’abuserait de la magistrature, n’aurait besoin ni de magistrats ni de lois.',
      zh: '要理解这一演进过程的必然性，与其考察建立政治体的初衷，不如考察政治体在实际运作中所采取的形态以及它随后招致的种种弊害：因为使社会制度变得必不可少的那些恶习，恰恰也就是使社会制度的滥用变得不可避免的那些恶习。除了唯一的斯巴达——在那里，法律主要致力于儿童的教育，而且[莱库古确立了良好的风尚，以至于几乎无需再另立法律]{#g-di-p2b-18}——之外，法律通常总不如激情更有力量，它只能约束人而不能改变人；因此我们不难证明，任何一个政府倘若真能毫不腐化、毫不走样，始终严丝合缝地按照建制的宗旨运行，那么它的建立原本就是多余的；而在一个既没有人规避法律、也没有人滥用行政官职的国家里，根本就既不需要行政官，也不需要法律。',
      glosses: [
        {
          id: 'g-di-p2b-18',
          anchor: '莱库古确立了良好的风尚，以至于几乎无需再另立法律',
          content:
            '据普鲁塔克《莱库古传》第十三章记载，莱库古颁布的著名的「神谕宪章」（**rhētrai**）之一便是严禁将城邦法律写成成文法典：他认为凡关乎城邦幸福与德行的最高准则，唯有用公共教育（**paideia**）从小铭刻在公民的灵魂与日常风尚（**mœurs**）之中，才能稳固不移，使每个年轻人在习俗熏陶中成为自身的立法者，这比外在的成文条文强制更为有力。',
        },
      ],
    },
    {
      id: 'di-p2b-p22',
      type: 'paragraph',
      num: '§ 22',
      fr: 'Les distinctions politiques amènent nécessairement les distinctions civiles. L’inégalité, croissant entre le peuple et ses chefs, se fait bientôt sentir parmi les particuliers et s’y modifie en mille manières selon les passions, les talents et les occurrences. Le magistrat ne saurait usurper un pouvoir illégitime sans se faire des créatures auxquelles il est forcé d’en céder quelque partie. D’ailleurs, les citoyens ne se laissent opprimer qu’autant qu’entraînés par une aveugle ambition et regardant plus au-dessous qu’au-dessus d’eux, la domination leur devient plus chère que l’indépendance, et qu’ils consentent à porter des fers pour en pouvoir donner à leur tour. Il est très difficile de réduire à l’obéissance celui qui ne cherche point à commander et le politique le plus adroit ne viendrait pas à bout d’assujettir des hommes qui ne voudraient qu’être libres ; mais l’inégalité s’étend sans peine parmi des âmes ambitieuses et lâches, toujours prêtes à courir les risques de la fortune et à dominer ou servir presque indifféremment selon qu’elle leur devient favorable ou contraire. C’est ainsi qu’il dut venir un temps où les yeux du peuple furent fascinés à tel point que ses conducteurs n’avaient qu’à dire au plus petit des hommes : Sois grand, toi et toute ta race, aussitôt il paraissait grand à tout le monde ainsi qu’à ses propres yeux, et ses descendants s’élevaient encore à mesure qu’ils s’éloignaient de lui ; plus la cause était reculée et incertaine, plus l’effet augmentait ; plus on pouvait compter de fainéants dans une famille, et plus elle devenait illustre.',
      zh: '政治上的等级差别必然带来民事上的等级差别。人民与首领之间的不平等不断拉大，很快便在普通个人之间也显现出来，并随着激情、才干与际遇的不同而幻化出千百种形态。行政官若不培植一批党羽爪牙，并被迫把一部分非法权力分让给他们，便无法篡夺非法的权力。再说，公民之所以甘受压迫，无非是因为他们被盲目的野心所裹挟，往脚下看的时候多，往头顶看的时候少，觉得支配别人比保持独立更可贵，于是**甘愿自己戴上枷锁，好反过来也能给别人套上枷锁**。对于一个根本不想发号施令的人，要迫使他俯首听命是极其困难的；纵使最老练狡黠的政客，也休想制服那些只求做自由人的人们。然而在那些既野心勃勃又怯懦卑劣的灵魂中间，不平等却能毫不费力地蔓延开来：这种人随时准备拿命运去押注冒险，视运势的顺逆，无论去主宰别人还是去伺候别人，对他们来说几乎都无所谓。就这样，必定有朝一日，人民的双眼被迷惑到了这般地步：他们的统治者只需对最渺小猥琐的人说一声「**显贵起来吧，你和你全部的族裔**」，此人在所有人眼里、也在他自己眼里便立刻显得尊贵起来，而他的子孙后代离他越是久远，地位就越是崇高；起因越是渺远难稽，结果反倒越是显赫；一个家族里数得出的游手好闲之徒越多，这个门第便越是声名显赫。',
    },
    {
      id: 'di-p2b-p23',
      type: 'paragraph',
      num: '§ 23',
      fr: 'Si c’était ici le lieu d’entrer en des détails, j’expliquerais facilement comment l’inégalité de crédit et d’autorité devient inévitable entre les particuliers (Note 19) sitôt que réunis en une même société ils sont forcés de se comparer entre eux et de tenir compte des différences qu’ils trouvent dans l’usage continuel qu’ils ont à faire les uns des autres. Ces différences sont de plusieurs espèces, mais en général la richesse, la noblesse ou le rang, la puissance et le mérite personnel, étant les distinctions principales par lesquelles on se mesure dans la société, je prouverais que l’accord ou le conflit de ces forces diverses est l’indication la plus sûre d’un État bien ou mal constitué. Je ferais voir qu’entre ces quatre sortes d’inégalité, les qualités personnelles étant l’origine de toutes les autres, la richesse est la dernière à laquelle elles se réduisent à la fin, parce qu’étant la plus immédiatement utile au bien-être et la plus facile à communiquer, on s’en sert aisément pour acheter tout le reste. Observation qui peut faire juger assez exactement de la mesure dont chaque peuple s’est éloigné de son institution primitive, et du chemin qu’il a fait vers le terme extrême de la corruption. Je remarquerais combien ce désir universel de réputation, d’honneurs et de préférences, qui nous dévore tous, exerce et compare les talents et les forces, combien il excite et multiplie les passions, et combien, rendant tous les hommes concurrents, rivaux ou plutôt ennemis, il cause tous les jours de revers, de succès et de catastrophes de toute espèce en faisant courir la même lice à tant de prétendants. Je montrerais que c’est à cette ardeur de faire parler de soi, à cette fureur de se distinguer qui nous tient presque toujours hors de nous-mêmes, que nous devons ce qu’il y a de meilleur et de pire parmi les hommes, nos vertus et nos vices, nos sciences et nos erreurs, nos conquérants et nos philosophes, c’est-à-dire une multitude de mauvaises choses sur un petit nombre de bonnes. Je prouverais enfin que si l’on voit une poignée de puissants et de riches au faîte des grandeurs et de la fortune, tandis que la foule rampe dans l’obscurité et dans la misère, c’est que les premiers n’estiment les choses dont ils jouissent qu’autant que les autres en sont privés, et que, sans changer d’état, ils cesseraient d’être heureux, si le peuple cessait d’être misérable.',
      zh: '倘若此处适于展开细论，我不难说明，个人一旦聚集在同一个社会里，被迫互相比较，并在彼此川流不息的相互利用中不得不计较他们所发现的种种差异，声望与权势的不平等便如何在个人之间变得不可避免。这些差异有好几种，但大体说来，财富、贵族身份或等级、权势以及个人才德，乃是人们在社会中互相衡量的主要区分标准；我可以证明，这几种不同力量的协调或冲突，正是判断一个国家体制良窳最可靠的标志。我还可以阐明，在这四种不平等之中，个人品质是一切其他不平等的源头，而财富则是它们最终统统归结于其中的最后一项，因为财富对安乐生活最直接有用，也最容易转让流通，人们便很容易用它来买到其余的一切——凭这一观察，便可以相当准确地判断每个民族偏离其原始建制有多远，在通往极端腐化的道路上又走了多远。我还会指出，那种吞噬着我们所有人的对名声、荣衔与优待的普遍渴望，如何磨砺并较量着才干与力量，如何激起并倍增着种种激情，又如何使所有人变成竞争者、对手乃至仇敌，驱使如此众多的角逐者挤在同一座竞技场上奔竞，从而每天酿成各式各样的挫败、得意与灾祸。我将会表明，人间最美好的事物与最恶劣的事物——我们的美德与恶行、我们的科学与谬误、我们的征服者与哲学家，也就是说，寥寥无几的好事物与数不胜数的坏事物——统统都拜这种渴望让人谈论自己的热病、这种几乎无时无刻不使我们神魂外驰的出人头地的狂热所赐。最后我将证明，之所以会看到一小撮权贵与富豪高踞显赫与财富的顶峰，而芸芸众生却在晦暗与贫困中匍匐挣扎，是因为前者所看重的，仅仅是别人被剥夺了而唯有他们独享的那些东西；哪怕他们自己的处境丝毫不变，只要人民不再悲惨，他们也就不再幸福了。',
    },
    {
      id: 'di-p2b-p24',
      type: 'paragraph',
      num: '§ 24',
      fr: 'Mais ces détails seraient seuls la matière d’un ouvrage considérable dans lequel on pèserait les avantages et les inconvénients de tout gouvernement, relativement aux droits de l’état de nature, et où l’on dévoilerait toutes les faces différentes sous lesquelles l’inégalité s’est montrée jusqu’à ce jour et pourra se montrer dans les siècles selon la nature de ces gouvernements et les révolutions que le temps y amènera nécessairement. On verrait la multitude opprimée au-dedans par une suite des précautions mêmes qu’elle avait prises contre ce qui la menaçait au-dehors. On verrait l’oppression s’accroître continuellement sans que les opprimés pussent jamais savoir quel terme elle aurait, ni quels moyens légitimes il leur resterait pour l’arrêter. On verrait les droits des citoyens et les libertés nationales s’éteindre peu à peu, et les réclamations des faibles traitées de murmures séditieux. On verrait la politique restreindre à une portion mercenaire du peuple l’honneur de défendre la cause commune : on verrait de là sortir la nécessité des impôts, le cultivateur découragé quitter son champ même durant la paix et laisser la charrue pour ceindre l’épée. On verrait naître les règles funestes et bizarres du point d’honneur. On verrait les défenseurs de la patrie en devenir tôt ou tard les ennemis, tenir sans cesse le poignard levé sur leurs concitoyens, et il viendrait un temps où l’on les entendrait dire à l’oppresseur de leur pays :',
      zh: '然而，单是这些细目便足以构成一部鸿篇巨制的题材：在这部著作中，人们将对照自然状态的各项权利来权衡一切政府的利弊得失，并将揭示不平等迄今为止所呈现过的、以及在未来世代中随着这些政府的本性与时间必然带来的变革还将呈现出来的一切不同面貌。人们将会看到，大众为了防范外部威胁而采取的那些戒备措施，反过来招致了使他们在国内遭受压迫的一连串后果。人们将会看到，压迫变本加厉、永无休止，而被压迫者却永远无从知晓它以何处为尽头，也无从知晓自己还剩下什么合法手段可以制止它。人们将会看到，公民的各项权利与民族的各项自由一点点熄灭，弱者的申诉被当作煽动叛乱的怨言来处置。人们将会看到，政治手腕[把捍卫公共事业的荣誉局限于人民中受雇领饷的那一部分人，并看到赋税的必要性由此产生]{#g-di-p2b-19}，心灰意冷的农夫甚至在和平时期也抛荒田亩，丢下犁铧去佩起刀剑。人们将会看到[荣誉法则那些致命而荒诞的规矩]{#g-di-p2b-20}由此滋生。人们将会看到，祖国的保卫者迟早变成祖国的敌人，手里的匕首无时无刻不高悬在同胞公民头顶；终有一日，人们甚至会听见他们对自己国家的压迫者说出这样的话：',
      glosses: [
        {
          id: 'g-di-p2b-19',
          anchor:
            '把捍卫公共事业的荣誉局限于人民中受雇领饷的那一部分人，并看到赋税的必要性由此产生',
          content:
            '在古典共和国（马略军事改革前的早期罗马共和国、古希腊城邦）以及日内瓦与瑞士各邦的公民民兵制传统中，执干戈卫社稷乃有产公民不支薪饷的专属荣誉与义务。自十五世纪中叶法王查理七世于 1439 年创设常设王室军税（**taille**）、1445 年组建常备敕令骑兵连，直至路易十四时代建立数十万职业常备军与外国雇佣军团，近代欧洲君主国普遍以领饷职业军取代公民兵，既引发沉重的常年农业税负，又诱使破产农夫弃耕入伍；自马基雅维利《兵法》、英国共和派思想家安德鲁·弗莱彻《论民兵与常备军》（1698）至孟德斯鸠《论法的精神》第十三卷第十七章，常备雇佣军与重税始终被共和主义传统视作吞噬国内自由的双生机制。',
        },
        {
          id: 'g-di-p2b-20',
          anchor: '荣誉法则那些致命而荒诞的规矩',
          content:
            '法语 **point d’honneur** 指十六至十八世纪盛行于欧洲佩剑贵族与职业军官阶层的私斗荣誉准则：贵族与军人将言语龃龉、目光冒犯或礼仪细故皆视作对个人及门第名誉的奇耻大辱，必须以私人佩剑决斗洗刷，否则即被同侪唾弃。尽管法国自黎塞留首相 1626 年禁令至路易十四 1651、1679 年敕令屡次以死刑严禁决斗，并特设由法兰西元帅主持的「荣誉法庭」（**Tribunal du point d’honneur**）仲裁纠纷，私斗之风仍久禁不绝；孟德斯鸠《论法的精神》第二十八卷第二十至二十五章曾专门考辨此种源于日耳曼封建决斗审讯、却为古希腊罗马公民美德所未知的近代荣誉观念。',
        },
      ],
    },
    {
      id: 'di-p2b-p25',
      type: 'verse',
      num: '§ 25',
      fr: 'Pectore si fratris gladium juguloque parentis\nCondere me jubeas, gravidae que in viscera a partu\nConjugis, invitâ peragam tamen omnia dextrâ.',
      zh: '倘若你命我将利剑刺入兄弟的胸膛与生父的咽喉，\n刺入怀胎足月的妻子腹中，\n[纵使右手万般不愿，我也必将这一切尽数奉行]{#g-di-p2b-21}。',
      glosses: [
        {
          id: 'g-di-p2b-21',
          anchor: '纵使右手万般不愿，我也必将这一切尽数奉行',
          content:
            '原文所引三行拉丁语六音步诗句作 **Pectore si fratris gladium juguloque parentis / Condere me jubeas, gravidae que in viscera a partu / Conjugis, invitâ peragam tamen omnia dextrâ**（现代校勘本第二行通常作 **plenaeque in viscera partu**），出自古罗马诗人马库斯·安奈乌斯·卢坎（**Lucan**，39—65）咏罗马内战史诗《法萨卢斯战记》（**Pharsalia**，又名《内战记》**De bello civili**）第一卷第 376 至 378 行。公元前 49 年 1 月尤利乌斯·恺撒率军越过卢比孔河后，军中士卒一度对挥师进攻祖国罗马心怀畏惧与迟疑；曾因在战场上拯救罗马公民性命而获颁橡叶公民冠的首席百夫长莱利乌斯（**Laelius**）遂代表全军挺身而出，向恺撒立下这番灭绝人伦、唯主帅之命是从的效忠誓言。',
        },
      ],
    },
    {
      id: 'di-p2b-p26',
      type: 'paragraph',
      num: '§ 26',
      fr: 'De l’extrême inégalité des conditions et des fortunes, de la diversité des passions et des talents, des arts inutiles, des arts pernicieux, des sciences frivoles sortiraient des foules de préjugés, également contraires à la raison, au bonheur et à la vertu. On verrait fomenter par les chefs tout ce qui peut affaiblir des hommes rassemblés en les désunissant ; tout ce qui peut donner à la société un air de concorde apparente et y semer un germe de division réelle ; tout ce qui peut inspirer aux différents ordres une défiance et une haine mutuelle par l’opposition de leurs droits et de leurs intérêts, et fortifier par conséquent le pouvoir qui les contient tous.',
      zh: '从地位与财产的极端不平等中，从激情与才干的千差万别中，从无用的技艺、有害的技艺与浮华浅薄的科学中，将会涌现出成群的偏见，它们同样违背理性、幸福与美德。人们将会看到，首领们蓄意煽动一切足以通过分化离间来削弱聚集在一起的人们的事物；煽动一切足以给社会涂抹上一层表面和睦的假象、实则在其中播下真正分裂种子的事物；煽动一切足以通过各个等级之间权利与利益的对立来激起彼此猜忌与仇恨、从而反过来强化那压制所有等级的权力的事物。',
    },
    {
      id: 'di-p2b-p27',
      type: 'paragraph',
      num: '§ 27',
      fr: 'C’est du sein de ce désordre et de ces révolutions que le despotisme, élevant par degrés sa tête hideuse et dévorant tout ce qu’il aurait aperçu de bon et de sain dans toutes les parties de l’État, parviendrait enfin à fouler aux pieds les lois et le peuple, et à s’établir sur les ruines de la république. Les temps qui précéderaient ce dernier changement seraient des temps de troubles et de calamités, mais à la fin tout serait englouti par le monstre et les peuples n’auraient plus de chefs ni de lois, mais seulement des tyrans. Dès cet instant aussi il cesserait d’être question de mœurs et de vertu ; car partout où règne le despotisme, cui ex honesto nulla est spes, il ne souffre aucun autre maître ; sitôt qu’il parle, il n’y a ni probité ni devoir à consulter, et la plus aveugle obéissance est la seule vertu qui reste aux esclaves.',
      zh: '正是在这片混乱与这些变革的腹心之中，专制主义一步步昂起它那狰狞丑恶的头颅，吞噬掉它在国家各个部分所瞥见的一切良善与健全的事物，最终得以把法律与人民统统践踏在脚下，在共和国的废墟上确立起自己的统治。在这一最后剧变到来之前的岁月，必将是动荡与灾祸交加的时代；然而到了最后，一切都将被这头巨怪吞没，各民族不再有首领，也不再有法律，而只有僭主。从这一刻起，风尚与美德也就再无从谈起；因为凡是专制主义统治之处，[从正直高尚之中绝无任何指望可得]{#g-di-p2b-22}，它决不容忍任何别的主宰；它一发话，便既无正直也无本分可供权衡，最盲目的服从便是留给奴隶的唯一美德。',
      glosses: [
        {
          id: 'g-di-p2b-22',
          anchor: '从正直高尚之中绝无任何指望可得',
          content:
            '原文作拉丁语 **cui ex honesto nulla est spes**，改写自塔西佗《编年史》（**Annales**）第五卷第三章（塔西佗原文为复数关系代词 **quis nulla ex honesto spes**，此处改为单数与格 **cui** 径指前词「专制主义」）。公元 29 年罗马太后莉薇娅去世后，皇帝提比略致信元老院构陷大阿格里皮娜及其子尼禄，元老院慑于恐怖缄默失色，唯独「少数从正直高尚之中绝无任何指望可得之徒——公共灾祸向来被个人拿来充当博取恩宠的良机——要求将议案交付表决」，竞相以告密与逢迎暴君求荣。',
        },
      ],
    },
    {
      id: 'di-p2b-p28',
      type: 'paragraph',
      num: '§ 28',
      fr: 'C’est ici le dernier terme de l’inégalité, et le point extrême qui ferme le cercle et touche au point d’où nous sommes partis. C’est ici que tous les particuliers redeviennent égaux parce qu’ils ne sont rien, et que les sujets n’ayant plus d’autre loi que la volonté du maître, ni le maître d’autre règle que ses passions, les notions du bien et les principes de la justice s’évanouissent derechef. C’est ici que tout se ramène à la seule loi du plus fort et par conséquent à un nouvel état de nature différent de celui par lequel nous avons commencé, en ce que l’un était l’état de nature dans sa pureté, et que ce dernier est le fruit d’un excès de corruption. Il y a si peu de différence d’ailleurs entre ces deux états et le contrat de gouvernement est tellement dissous par le despotisme que le despote n’est le maître qu’aussi longtemps qu’il est le plus fort et que, sitôt qu’on peut l’expulser, il n’a point à réclamer contre la violence. L’émeute qui finit par étrangler ou détrôner un sultan est un acte aussi juridique que ceux par lesquels il disposait la veille des vies et des biens de ses sujets. La seule force le maintenait, la seule force le renverse ; toutes choses se passent ainsi selon l’ordre naturel, et quel que puisse être l’événement de ces courtes et fréquentes révolutions, nul ne peut se plaindre de l’injustice d’autrui, mais seulement de sa propre imprudence, ou de son malheur.',
      zh: '这便是不平等的最后终点，是闭合整个圆环并与我们出发的起点相接的极端之点。在这里，所有个人重新变得平等，因为他们都已一无所是；既然臣民除了主人的意志外不再有别的法律，主人除了自己的激情外也不再有别的准绳，善的观念与正义的原则便再一次烟消云散。在这里，一切都重新归结为唯一的最强者之法，从而归结为一种新的自然状态——它与我们开篇所论述的那种自然状态不同，因为前者是纯粹本真状态下的自然状态，而后者则是极度腐化的恶果。不过，这两种状态在其他方面差别甚微，而且政府契约已被专制主义彻底瓦解，以至于专制君主唯有在他还是最强者的时候才是主人；一旦人们能够把他驱逐出去，他就毫无理由抗议别人对他施加暴力。[最终把一位苏丹勒死或废黜的暴动]{#g-di-p2b-23}，同他前一天任意处置臣民生命与财产的那些行径一样，都是同等合乎法理的行为。维系他的是赤裸裸的武力，推翻他的也是赤裸裸的武力；一切事物就这样按照自然秩序轮转，无论这些短暂而频繁的政变结局如何，谁也不能抱怨别人不公，而只能怨自己失策，或是怨自己倒霉。',
      glosses: [
        {
          id: 'g-di-p2b-23',
          anchor: '最终把一位苏丹勒死或废黜的暴动',
          content:
            '奥斯曼帝国宫廷承袭突厥与蒙古「王室血脉不得流洒于地」的传统禁忌，处决被废苏丹、皇室宗亲或失势大维齐尔时惯用丝质弓弦勒毙。十七至十八世纪初，君士坦丁堡禁卫军（**Yeniçeri**）与市民哗变屡次废黜乃至勒毙在位苏丹，尤以 1622 年 5 月奥斯曼二世被禁卫军囚于七塔堡勒死、1648 年 8 月易卜拉欣一世被废并勒毙，以及 1703 年穆斯塔法二世、1730 年艾哈迈德三世相继遭兵变废黜震动欧洲。经英国外交官保罗·里考特《奥斯曼帝国现状》（1668，法译本 1670）与孟德斯鸠《波斯人信札》及《论法的精神》（第三卷第九章、第五卷第十四章）传播，「以恐怖为原则、无根本法保障而随时可被禁卫军弓弦终结的苏丹统治」遂成为十八世纪法国政论中东方专制主义（**despotisme oriental**）的标准原型。',
        },
      ],
    },
    {
      id: 'di-p2b-p29',
      type: 'paragraph',
      num: '§ 29',
      fr: 'En découvrant et suivant ainsi les routes oubliées et perdues qui de l’état naturel ont dû mener l’homme à l’état civil, en rétablissant, avec les positions intermédiaires que je viens de marquer, celles que le temps qui me presse m’a fait supprimer, ou que l’imagination ne m’a point suggérées, tout lecteur attentif ne pourra qu’être frappé de l’espace immense qui sépare ces deux états. C’est dans cette lente succession des choses qu’il verra la solution d’une infinité de problèmes de morale et de politique que les philosophes ne peuvent résoudre. Il sentira que le genre humain d’un âge n’étant pas le genre humain d’un autre âge, la raison pour quoi Diogène ne trouvait point d’homme, c’est qu’il cherchait parmi ses contemporains l’homme d’un temps qui n’était plus : Caton, dira-t-il, périt avec Rome et la liberté, parce qu’il fut déplacé dans son siècle, et le plus grand des hommes ne fit qu’étonner le monde qu’il eût gouverné cinq cents ans plus tôt. En un mot, il expliquera comment l’âme et les passions humaines, s’altérant insensiblement, changent pour ainsi dire de nature ; pourquoi nos besoins et nos plaisirs changent d’objets à la longue ; pourquoi, l’homme originel s’évanouissant par degrés, la société n’offre plus aux yeux du sage qu’un assemblage d’hommes artificiels et de passions factices qui sont l’ouvrage de toutes ces nouvelles relations et n’ont aucun vrai fondement dans la nature. Ce que la réflexion nous apprend là-dessus, l’observation le confirme parfaitement : l’homme sauvage et l’homme policé diffèrent tellement par le fond du cœur et des inclinations que ce qui fait le bonheur suprême de l’un réduirait l’autre au désespoir. Le premier ne respire que le repos et la liberté, il ne veut que vivre et rester oisif, et l’ataraxie même du stoïcien n’approche pas de sa profonde indifférence pour tout autre objet. Au contraire, le citoyen toujours actif sue, s’agite, se tourmente sans cesse pour chercher des occupations encore plus laborieuses : il travaille jusqu’à la mort, il y court même pour se mettre en état de vivre, ou renonce à la vie pour acquérir l’immortalité. Il fait sa cour aux grands qu’il hait et aux riches qu’il méprise ; il n’épargne rien pour obtenir l’honneur de les servir ; il se vante orgueilleusement de sa bassesse et de leur protection et, fier de son esclavage, il parle avec dédain de ceux qui n’ont pas l’honneur de le partager. Quel spectacle pour un Caraïbe que les travaux pénibles et enviés d’un ministre européen ! Combien de morts cruelles ne préférerait pas cet indolent sauvage à l’horreur d’une pareille vie qui souvent n’est pas même adoucie par le plaisir de bien faire ? Mais pour voir le but de tant de soins, il faudrait que ces mots, puissance et réputation, eussent un sens dans son esprit, qu’il apprît qu’il y a une sorte d’hommes qui comptent pour quelque chose les regards du reste de l’univers, qui savent être heureux et contents d’eux-mêmes sur le témoignage d’autrui plutôt que sur le leur propre. Telle est, en effet, la véritable cause de toutes ces différences : le sauvage vit en lui-même ; l’homme sociable toujours hors de lui ne fait vivre que dans l’opinion des autres, et c’est, pour ainsi dire, de leur seul jugement qu’il tire le sentiment de sa propre existence. Il n’est pas de mon sujet de montrer comment d’une telle disposition naît tant d’indifférence pour le bien et le mal, avec de si beaux discours de morale ; comment, tout se réduisant aux apparences, tout devient factice et joué ; honneur, amitié, vertu, et souvent jusqu’aux vices mêmes, dont on trouve enfin le secret de se glorifier ; comment, en un mot, demandant toujours aux autres ce que nous sommes et n’osant jamais nous interroger là-dessus nous-mêmes, au milieu de tant de philosophie, d’humanité, de politesse et de maximes sublimes, nous n’avons qu’un extérieur trompeur et frivole, de l’honneur sans vertu, de la raison sans sagesse, et du plaisir sans bonheur. Il me suffit d’avoir prouvé que ce n’est point là l’état originel de l’homme et que c’est le seul esprit de la société et l’inégalité qu’elle engendre qui changent et altèrent ainsi toutes nos inclinations naturelles.',
      zh: '照这样发掘并追寻那些必定曾把人从自然状态引向公民状态、却早已被遗忘和湮没的道路，把紧迫的时间迫使我略去的、或是想象力尚未提示给我的那些中间环节，连同我方才标出的各个过渡阶段一并恢复起来，任何一位细心的读者都不免会为分隔这两种状态的浩瀚距离而深感震撼。正是在事物这缓慢的演进序列之中，他将看到哲学家们束手无策的无数道德与政治难题的解答。他将会体会到，既然一个时代的人类已不再是另一个时代的人类，那么[第欧根尼之所以找不到一个真正的人]{#g-di-p2b-24}，正是因为他在同时代人中间寻觅一个业已消逝的时代的人；他还会说，[加图之所以与罗马和自由一同毁灭，是因为他在自己的时代里生不逢时，这位最伟大的人物在五百年前本可治理世界，在当时却只能令举世惊叹]{#g-di-p2b-25}。总而言之，他将由此解释：人的灵魂与人类的各种激情如何在不知不觉的蜕变中仿佛改变了本性；我们的需要与快乐为何久而久之更换了对象；随着本原的人一步步消隐，社会呈现在智者眼前的，为何只剩下一群人为造作的人与一团虚妄矫揉的激情——它们全是所有这些新关系的产物，在自然之中毫无真正的根基。思考就此告诉我们的道理，观察也印证得丝毫不爽：野蛮人与开化人在内心深处与性情倾向上竟相差到如此地步，以至于构成前者至高幸福的东西，反而会把后者逼入绝望。前者所渴求的唯有安宁与自由，他只求活着并保持闲散，就连[斯多葛派的不动心]{#g-di-p2b-26}，也远远比不上他对其他一切事物的淡漠无心。相反，终日奔忙的公民却汗流浃背、躁动不安，没完没了地折磨自己，只为寻觅更加辛劳的差事：他一直劳碌到死，甚至为了让自己具备活下去的条件而不惜奔向死亡，或者为了博取不朽的声名而舍弃生命。他向自己痛恨的权贵献媚，向自己鄙视的富豪逢迎；为了谋得侍奉他们的殊荣，他不惜倾尽一切；他趾高气扬地夸耀自己的卑贱与他们的庇护，并以自己所受的奴役为傲，轻蔑地谈论那些无幸分沾这份奴役的人。在一位加勒比人眼里，一位欧洲大臣那令人艳羡的繁重辛劳该是何等奇观！这位慵懒闲适的野蛮人宁可受尽多少种残酷的死亡，也绝不肯忍受这般可怕的生活——更何况这种生活往往连行善的乐趣也无从慰藉？然而，要想看懂如此众多烦劳的目的，就得先让「权势」与「名望」这两个词在他的头脑里具有意义，就得先让他明白世上竟有这样一种人：他们把世间其余人的目光看得至关重要，懂得凭别人的证言、而不是凭自己的内心感受来获得幸福与自我满足。事实上，这一切差异的真正根源正在于此：**野蛮人活在他自己里面；而永远神魂外驰的社会人，却只懂得活在别人的看法之中，可以说，他仅仅是从别人的评判里才汲取到自己存在的感觉**。至于从这样一种心性中，如何一面伴随着如此动听的道德高论，一面却滋生出对善与恶那般无动于衷的冷漠；一切归结为表面文章之后，一切——荣誉、友谊、美德，乃至人们最终摸清了拿来炫耀门道的恶行本身——又如何统统变得虚假做作、如同演戏；总而言之，在如此繁盛的哲学、人道、礼貌与崇高格言中间，终日向别人打听我们自己是什么人、却从不敢就此追问自己内心的我们，为何只剩下一副欺人而轻浮的外表，只剩下没有美德的荣誉、没有智慧的理性与没有幸福的享乐——阐明这些并不属于我的论题。我只要证明了这绝非人的本原状态，证明了唯有社会的精神及其所催生的不平等才把我们的一切自然倾向改变和扭曲到了这般地步，便已足够。',
      glosses: [
        {
          id: 'g-di-p2b-24',
          anchor: '第欧根尼之所以找不到一个真正的人',
          content:
            '典出第欧根尼·拉尔修《名哲言行录》第六卷第四十一节：古希腊犬儒学派哲人锡诺帕的第欧根尼（约前 412—前 323）曾在大白天点亮一盏灯笼走过雅典闹市，高呼 **Ἄνθρωπον ζητῶ**（「我在找一个真正的人」），以此讥刺周遭为流俗与虚荣败坏的雅典市民徒具人形而失却人的本真天性。',
        },
        {
          id: 'g-di-p2b-25',
          anchor:
            '加图之所以与罗马和自由一同毁灭，是因为他在自己的时代里生不逢时，这位最伟大的人物在五百年前本可治理世界，在当时却只能令举世惊叹',
          content:
            '指罗马共和国末期政治家、斯多葛派公民美德典范乌蒂卡的小加图（**Marcus Porcius Cato Uticensis**，前 95—前 46）。公元前 46 年 4 月恺撒在北非塔普苏斯会战击溃共和派军队后，镇守乌蒂卡的小加图拒绝接受恺撒法外施恩式的赦免（**clementia**），夜读柏拉图《斐多篇》后伏剑自尽，与罗马共和制度同殉（事详普鲁塔克《小加图传》第六十六至七十二章）。「五百年前」上溯至公元前 509 年驱逐塔克文王室、创立罗马共和国的初期（布鲁图斯、普布利科拉与辛辛纳图斯时代），彼时古罗马尚保持质朴刚健的先祖风尚（**mos maiorum**）。',
        },
        {
          id: 'g-di-p2b-26',
          anchor: '斯多葛派的不动心',
          content:
            '法语 **ataraxie** 源自古希腊语哲学术语 **ἀταραξία**（**ataraxia**，由否定前缀 **ἀ-** 与 **ταραχή**「纷扰、惊乱」合成，义为「灵魂不受惊扰的安宁澄明」）。该词原为德谟克利特、皮浪怀疑派与伊壁鸠鲁学派追求的心灵宁静境界，在希腊化与罗马斯多葛学派中常与「无激情」（**ἀπάθεια**，**apatheia**）并举，指智者历经严苛的理性克制与哲学修持后，方能达成的对外界顺逆祸福泰然不动的精神定力。',
        },
      ],
    },
    {
      id: 'di-p2b-p30',
      type: 'paragraph',
      num: '§ 30',
      fr: 'J’ai tâché d’exposer l’origine et le progrès de l’inégalité, l’établissement et l’abus des sociétés politiques, autant que ces choses peuvent se déduire de la nature de l’homme par les seules lumières de la raison, et indépendamment des dogmes sacrés qui donnent à l’autorité souveraine la sanction du droit divin. Il suit de cet exposé que l’inégalité, étant presque nulle dans l’état de nature, tire sa force et son accroissement du développement de nos facultés et des progrès de l’esprit humain et devient enfin stable et légitime par l’établissement de la propriété et des lois. Il suit encore que l’inégalité morale, autorisée par le seul droit positif, est contraire au droit naturel, toutes les fois qu’elle ne concourt pas en même proportion avec l’inégalité physique ; distinction qui détermine suffisamment ce qu’on doit penser à cet égard de la sorte d’inégalité qui règne parmi tous les peuples policés ; puisqu’il est manifestement contre la Loi de Nature, de quelque manière qu’on la définisse, qu’un enfant commande à un vieillard, qu’un imbécile conduise un homme sage, et qu’une poignée de gens regorge de superfluités, tandis que la multitude affamée manque du nécessaire.',
      zh: '我已经尽力阐述了不平等的起源与演进、政治社会的建立及其流弊——只要这些事物能够撇开那些赋予主权权威以神权认可的神圣教义，单凭理性的光芒从人的本性中推演出来。从这一阐述中可以得出结论：不平等在自然状态中几乎不存在，它从我们各种能力的展开与人类心智的进步中汲取力量并不断增长，最终随着财产权与法律的确立而变得稳固和合法。由此还可以进一步得出结论：[仅凭实在法认可的道德的不平等，每当与生理的不平等在比例上不相一致时，便是违背自然法权的]{#g-di-p2b-27}；单凭这一区分，便足以判定我们在这方面应当如何看待通行于一切开化民族中间的那种不平等了——因为无论人们怎样界定自然法，**让一个孩童对老人发号施令，让一个蠢材引领智者，让一小撮人挥霍无度地坐拥多余之物，而饥肠辘辘的大众却连生活必需品也无着落，这显然都是违背自然法的**。',
      glosses: [
        {
          id: 'g-di-p2b-27',
          anchor:
            '仅凭实在法认可的道德的不平等，每当与生理的不平等在比例上不相一致时，便是违背自然法权的',
          content:
            '全篇结语以两组「由此可以得出结论」（**Il suit... / Il suit encore...**）严格对称地正面回答了第戎学院 1753 年 11 月公布的两段式征文题目——「人类不平等的根源是什么，它是否为自然法所认可」（**Quelle est la source de l’inégalité parmi les hommes, et si elle est autorisée par la Loi naturelle**）：前一句总结不平等的历史根源与合法化机制，本句则对后半问给出否定裁断；末句「孩童对老人发号施令」在旧制度语境下亦直指欧洲世袭君主制下的幼主继位现象（如路易十四四岁登基、路易十五五岁登基）。在二十世纪思想史与社会科学中，本篇论文亦跨出近代政治哲学范畴而产生深远回响：法国人类学家克劳德·列维-斯特劳斯在 1962 年日内瓦纪念卢梭诞辰二百五十周年演讲《卢梭：人类科学的奠基人》中，将本书（尤以原注十呼吁哲人亲赴异域从事田野考察之论）尊为现代民族学与人类科学的认识论奠基宣言；当代博弈论与社会演化形式化研究则由本书第二部分（上）第 9 段围鹿与逐兔的合作困境提炼出「猎鹿博弈」（**Stag Hunt**，又称信任博弈 **Assurance Game**；布赖恩·斯卡姆斯《猎鹿与社会结构的演进》**The Stag Hunt and the Evolution of Social Structure**，2004），将其确立为与霍布斯式「囚徒困境」并列的社会契约两大博弈原型之一。',
        },
      ],
    },
  ],
};
