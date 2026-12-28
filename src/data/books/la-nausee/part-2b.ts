import type { BookSection } from '../../../types/book';

export const laNauseePart2BSections: BookSection[] = [
  {
    id: 'lundi-soir-rollebon',
    roman: 'X',
    titleOriginal: 'Lundi, 7 heures du soir & 11 heures du soir',
    titleZh: '星期一：傍晚七点与夜晚十一点',
    aiModel: 'Gemini-4-Carbon',
    blocks: [
      {
        id: 'ln-2b-p01',
        type: 'paragraph',
        num: '§ 01',
        fr: 'Lundi.\n\nComment ai-je pu écrire, hier, cette phrase absurde et pompeuse :',
        zh: '**星期一。**昨天我怎么竟会写出那样一句荒唐又浮夸的话来：'
      },
      {
        id: 'ln-2b-p02',
        type: 'paragraph',
        num: '§ 02',
        fr: '« J’étais seul, mais je marchais comme une troupe qui descend sur une ville. »',
        zh: '「我孤身一人，走起路来却像一支开进城去的部队。」'
      },
      {
        id: 'ln-2b-p03',
        type: 'paragraph',
        num: '§ 03',
        fr: 'Je n’ai pas besoin de faire des phrases. J’écris pour tirer au clair certaines circonstances. Se méfier de la littérature. Il faut écrire au courant de la plume, sans chercher les mots.',
        zh: '我用不着玩弄词藻。我动笔是为了把某些境况理个水落石出。要警惕文学腔。必须信笔直书，不要刻意推敲字眼。'
      },
      {
        id: 'ln-2b-p04',
        type: 'paragraph',
        num: '§ 04',
        fr: 'Ce qui me dégoûte, au fond, c’est d’avoir été sublime, hier soir. Quand j’avais vingt ans, je me soûlais et, ensuite, j’expliquais que j’étais un type dans le genre de Descartes. Je sentais très bien que je me gonflais d’héroïsme, je me laissais aller, ça me plaisait. Après quoi, le lendemain j’étais aussi écœuré que si je m’étais réveillé dans un lit rempli de vomissures. Je ne vomis pas, quand je suis soûl, mais ça vaudrait encore mieux. Hier, je n’avais même pas l’excuse de l’ivresse. Je me suis exalté comme un imbécile. J’ai besoin de me nettoyer avec des pensées abstraites, transparentes comme de l’eau.',
        zh: '说到底，让我恶心的是自己昨晚竟然摆出一副崇高气概。二十岁那会儿，我常喝得烂醉，随后便向人表白我是[笛卡尔那一路的人物]{#g-ln-2b-01}。我心里明明清楚自己是在拿英雄气概往胸脯里充气，可还是听之任之，乐在其中。结果到了第二天醒来，我便恶心反胃得如同躺在一张满是呕吐物的床上。我喝醉了并不呕吐，不过真吐出来倒还好受些。昨天，我甚至连酒醉这层借口都没有。我像个蠢货一样自我亢奋了一场。我需要用像清水一样透明的抽象思想把自己彻底冲刷干净。',
        glosses: [
          {
            id: 'g-ln-2b-01',
            anchor: '笛卡尔那一路的人物',
            content:
              '勒内·笛卡尔（René Descartes，1596—1650）。在第三共和国大学哲学教育（如阿兰与布伦瑞克学派）及传记传统（阿德里安·巴耶 1691 年《笛卡尔先生传》，以及夏尔·佩吉 1914 年笔下「迈着何等矫健步伐出发的法兰西骑士」）中，青年时代的笛卡尔不仅是以纯粹、明晰、透明的理性涤荡混乱观念的方法论奠基人，更具有佩剑从军、周游列国、孤身探险的青年骑士形象。二十世纪二十年代巴黎高等师范学校的青年学子（包括青年萨特与保罗·尼赞）常在酒后自比这位兼具冒险气概与冷峻抽象理性的哲人。'
          }
        ]
      },
      {
        id: 'ln-2b-p05',
        type: 'paragraph',
        num: '§ 05',
        fr: 'Ce sentiment d’aventure ne vient décidément pas des événements : la preuve en est faite. C’est plutôt la façon dont les instants s’enchaînent. Voilà, je pense, ce qui se passe : brusquement on sent que le temps s’écoule, que chaque instant conduit à un autre instant, celui-ci à un autre et ainsi de suite ; que chaque instant s’anéantit, que ce n’est pas la peine d’essayer de le retenir, etc. Et alors on attribue cette propriété aux événements qui vous apparaissent dans les instants ; ce qui appartient à la forme, on le reporte sur le contenu. En somme, ce fameux écoulement du temps, on en parle beaucoup, mais on ne le voit guère. On voit une femme, on pense qu’elle sera vieille, seulement on ne la voit pas vieillir. Mais, par moments, il semble qu’on la voie vieillir et qu’on se sente vieillir avec elle : c’est le sentiment d’aventure.',
        zh: '这种奇遇感断然不是来自事件本身：这一点已经得到了证实。它毋宁说是各个瞬间彼此衔接的方式。我想，事情的经过是这样的：人猛然感觉到时间在流逝，每一个瞬间都通向另一个瞬间，那一个又通向下一个，如此绵延不绝；每一个瞬间都在归于湮灭，根本犯不着白费力气去挽留它，诸如此类。于是，人就把这种属性归诸在各个瞬间里向自己显现的那些事件；把原本属于形式的东西，移花接木到了内容头上。说穿了，人们整天挂在嘴边的那个大名鼎鼎的「时间之流」，大家谈得很多，真看见的时候却微乎其微。我们看见一个女人，心想她总有一天会衰老，只是我们并看不见她正在变老。然而在某些时刻，我们仿佛眼睁睁看着她在变老，也感觉到自己正陪着她一道变老：**这就是奇遇感。**'
      },
      {
        id: 'ln-2b-p06',
        type: 'paragraph',
        num: '§ 06',
        fr: 'On appelle ça, si je me souviens bien, l’irréversibilité du temps. Le sentiment de l’aventure serait, tout simplement, celui de l’irréversibilité du temps. Mais pourquoi est-ce qu’on ne l’a pas toujours ? Est-ce que le temps ne serait pas toujours irréversible ? Il y a des moments où on a l’impression qu’on peut faire ce qu’on veut, aller de l’avant ou revenir en arrière, que ça n’a pas d’importance ; et puis d’autres où l’on dirait que les mailles se sont resserrées et, dans ces cas-là, il ne s’agit pas de manquer son coup parce qu’on ne pourrait plus le recommencer.',
        zh: '要是没记错的话，人们把这叫做时间的不可逆性。所谓奇遇感，说白了，无非就是对时间不可逆性的感觉。可是为什么人并不是时刻都有这种感觉呢？难道时间并非始终都是不可逆的吗？在有些时刻，人觉得自己大可以随心所欲，往前走或是退回来都无所谓，无关紧要；可到了另一些时刻，却仿佛网眼骤然收紧了——遇上这种时候，绝容不得半点失手，因为再也不可能重来一次了。'
      },
      {
        id: 'ln-2b-p07',
        type: 'paragraph',
        num: '§ 07',
        fr: 'Anny faisait rendre au temps tout ce qu’il pouvait. À l’époque où elle était à Djibouti et moi à Aden, quand j’allais la voir pour vingt-quatre heures, elle s’ingéniait à multiplier les malentendus entre nous, jusqu’à ce qu’il ne restât plus que soixante minutes, exactement, avant mon départ ; soixante minutes, juste le temps qu’il faut pour qu’on sente passer les secondes une à une. Je me rappelle une de ces terribles soirées. Je devais repartir à minuit. Nous étions allés au cinéma en plein air ; nous étions désespérés, elle autant que moi. Seulement elle menait le jeu. À onze heures, au début d’un grand film, elle prit ma main et la serra dans les siennes sans un mot. Je me sentis envahi d’une joie âcre et je compris, sans avoir besoin de regarder ma montre, qu’il était onze heures. À partir de cet instant, nous commençâmes à sentir couler les minutes. Cette fois-là, nous nous quittions pour trois mois. À un moment on projeta sur l’écran une image toute blanche, l’obscurité s’adoucit et je vis qu’Anny pleurait. Puis, à minuit, elle lâcha ma main, après l’avoir serrée violemment ; je me levai et je partis sans lui dire un seul mot. C’était du travail bien fait.',
        zh: '安妮总是能把时间的潜能压榨到极致。当年[她在吉布提而我在亚丁]{#g-ln-2b-02}的时候，每逢我过去看她、只逗留二十四小时，她总要挖空心思在我们之间制造重重误会，一直拖到离我动身只剩下整整六十分钟为止；六十分钟，恰好够让人一秒一秒地感觉到时间从指缝间滑过。我还记得那样一个可怕的夜晚。我必须在午夜启程返航。我们去了露天电影院；两个人都绝望透顶，她并不比我好受半分。只是这场戏由她一手导演。十一点钟，正片刚开场，她一言不发地捉住我的手，紧紧攥在她双掌之中。一股苦涩辛辣的狂喜瞬间淹没了我，我连表都不用看，便知道十一点整到了。从那一刻起，我们开始感觉到一分一秒在流逝。那一次，我们一别就是三个月。放映中途，银幕上打出一幅惨白一片的画面，黑暗随之淡去几分，我看见安妮正在流泪。随后，到了午夜，她猛力狠攥了一下我的手，便松开了；我站起身，一句话也没对她说就走了。那活儿干得真是漂亮。',
        glosses: [
          {
            id: 'g-ln-2b-02',
            anchor: '她在吉布提而我在亚丁',
            content:
              '吉布提（Djibouti）与亚丁（Aden）隔曼德海峡与亚丁湾南北相望，两港航程约二百五十公里。二十世纪二十年代，吉布提系法属索马里兰首府及法国邮轮公司（Messageries Maritimes）通往印度支那与马达加斯加航线的必经补给港，亚丁则是英属亚丁保护地首府与苏伊士—远东航线的咽喉要冲；往来两港的定期班轮常在午夜前后按潮汐与时刻表启航，旅客可做二十四小时的短暂停靠。'
          }
        ]
      },
      {
        id: 'ln-2b-p08',
        type: 'paragraph',
        num: '§ 08',
        fr: '7 heures du soir.\n\nJournée de travail. Ça n’a pas trop mal marché ; j’ai écrit six pages, avec un certain plaisir. D’autant plus que c’étaient des considérations abstraites sur le règne de Paul Ier. Après l’orgie d’hier, je suis resté tout le jour étroitement boutonné. Il n’aurait pas fallu faire appel à mon cœur ! Mais je me sentais bien à l’aise en démontant les ressorts de l’autocratie russe.',
        zh: '**傍晚七点。**工作的一天。进展还不算太糟；我写了六页，还颇觉几分惬意。何况写的全是关于保罗一世统治时期的抽象论述。经过昨天的那场情感狂欢，我一整天都把衣扣严严实实地扣到下巴底下。谁也休想来叩问我的心弦！不过在拆解俄国专制制度的运转机括时，我倒是觉得自在得很。'
      },
      {
        id: 'ln-2b-p09',
        type: 'paragraph',
        num: '§ 09',
        fr: 'Seulement ce Rollebon m’agace. Il fait le mystérieux dans les plus petites choses. Qu’a-t-il bien pu faire en Ukraine au mois d’août 1804 ? Il parle de son voyage en termes voilés :',
        zh: '只是这个罗尔邦真叫我心烦。哪怕在最微不足道的小事上，他也要故弄玄虚。一八〇四年八月，他在乌克兰究竟能干出什么名堂来？他用含糊隐晦的措辞谈论自己那趟旅行：'
      },
      {
        id: 'ln-2b-p10',
        type: 'paragraph',
        num: '§ 10',
        fr: '« La postérité jugera si mes efforts, que le succès ne pouvait récompenser, ne méritaient pas mieux qu’un reniement brutal et des humiliations qu’il a fallu supporter en silence, quand j’avais dans mon sein de quoi faire taire les railleurs et les précipiter dans la crainte. »',
        zh: '「尽管成功未能酬答我的心血，但后世自有公断：当初我怀中所握的秘密本足以令嘲弄者噤声、令他们坠入惶恐，我却不得不默然忍受粗暴的背弃与屈辱——我的努力难道不配得到比这更好的对待吗？」'
      },
      {
        id: 'ln-2b-p11',
        type: 'paragraph',
        num: '§ 11',
        fr: 'Je m’y suis laissé prendre une fois : il se montrait plein de réticences pompeuses au sujet d’un petit voyage qu’il avait fait à Bouville en 1790. J’ai perdu un mois à vérifier ses faits et gestes. En fin de compte, il avait engrossé la fille d’un de ses fermiers. Est-ce que ce n’est pas tout simplement un cabotin ?',
        zh: '我以前就上过他一次当：对于一七九〇年他来布维尔的一趟短途旅行，他也是这样欲言又止、拿腔作调。我白白耗费了一个月去核查他的一举一动。查到最后，不过是他搞大了自己一个佃户女儿的肚子。这家伙莫非压根儿就是个江湖戏子？'
      },
      {
        id: 'ln-2b-p12',
        type: 'paragraph',
        num: '§ 12',
        fr: 'Je me sens plein d’humeur contre ce petit fat si menteur ; peut-être est-ce du dépit : j’étais ravi qu’il mentît aux autres, mais j’aurais voulu qu’il fît une exception pour moi ; je croyais que nous nous entendrions comme larrons en foire par-dessus la tête de tous ces morts et qu’il finirait bien par me dire, à moi, la vérité ! Il n’a rien dit, rien du tout ; rien de plus qu’à Alexandre ou à Louis XVIII qu’il dupait. Il m’importe beaucoup que Rollebon ait été un type bien. Coquin, sans doute : qui ne l’est pas ? Mais un grand ou un petit coquin ? Je n’estime pas assez les recherches historiques pour perdre mon temps avec un mort dont, s’il était en vie, je ne daignerais pas toucher la main. Que sais-je de lui ? On ne peut rêver plus belle vie que la sienne : mais l’a-t-il faite ? Si seulement ses lettres n’étaient pas si guindées... Ah ! Il aurait fallu connaître son regard, peut-être avait-il une façon charmante de pencher la tête sur son épaule, ou de dresser, d’un air malin, son long index à côté de son nez, ou bien, quelquefois, entre deux mensonges polis, une brève violence qu’il étouffait aussitôt. Mais il est mort : il reste de lui un Traité de Stratégie et des Réflexions sur la Vertu.',
        zh: '我对这个满嘴谎话的浮夸小老头窝了一肚子火；也许只是出于恼羞成怒：看他哄骗别人，我原本满心欢喜，却巴望他能对我网开一面；我原以为我们可以越过所有那些死人的头顶，像集市上的同伙窃贼一样心照不宣，以为他终归会向我——单单向我——吐露真情！结果他什么也没说，半个字也没有；比起对被他耍得团团转的亚历山大沙皇或路易十八，他对我并没有多吐露半分实话。罗尔邦究竟是不是个像样的人物，这对我干系重大。是个恶棍，那毫无疑问：谁又不是呢？可他究竟是个大恶棍，还是个小瘪三？我对历史考据并没有高估到那个地步，犯不着把时间浪费在一个倘若活着我连手都不屑去握一下的死人身上。我对他又知道些什么呢？谁也梦想不出比他更精彩的一生了：可那一生真是他亲手活出来的吗？但愿他的书信别那么矫揉造作就好了……啊！真该亲眼见识一下他的目光才对，也许他歪头靠向肩头时有种迷人的神态，也许他会带着狡黠的神气把细长的食指竖在鼻翼旁，又或者，有时在两句彬彬有礼的谎言之间，会闪过一丝随即被他按捺下去的短促暴烈。然而他已经死了：他留给世间的，只有一部《战略论》和一部《论美德》。'
      },
      {
        id: 'ln-2b-p13',
        type: 'paragraph',
        num: '§ 13',
        fr: 'Si je me laissais aller, je l’imaginerais si bien : sous son ironie brillante et qui a fait tant de victimes, c’est un simple, presque un naïf. Il pense peu, mais, en toute occasion, par une grâce profonde, il fait exactement ce qu’il faut. Sa coquinerie est candide, spontanée, toute généreuse, aussi sincère que son amour de la vertu. Et quand il a bien trahi ses bienfaiteurs et ses amis, il se retourne vers les événements, avec gravité, pour en tirer la morale. Il n’a jamais pensé qu’il eût le moindre droit sur les autres, ni les autres sur lui : les dons que lui fait la vie, il les tient pour injustifiés et gratuits. Il s’attache fortement à toute chose mais s’en détache facilement. Et ses lettres, ses ouvrages, il ne les a jamais écrits lui-même : il les a fait composer par l’écrivain public.',
        zh: '要是我放任自己去遐想，我能把他想象得何等活灵活现：在他那令无数人吃尽苦头的机锋反讽底下，他其实是个单纯的人，近乎天真。他很少深思熟虑，却在任何场合都能凭着一种深沉的天赋恩宠，分毫不差地做出恰当之举。他的无赖行径天真烂漫、浑然天成、慷慨大度，与他对美德的热爱同样真诚。而每当他把恩主和朋友们出卖得干干净净之后，便会神色庄重地回过头来审视这一连串事件，从中提炼出道德教训。他从未觉得自己对旁人享有丝毫权利，也从未觉得旁人对他享有丝毫权利：生活赐予他的馈赠，他一概视作无凭无据、白白得来的东西。他对万事万物都倾注强烈的依恋，抽身离去时却又轻而易举。至于他的那些书信和著作，他从来没有亲手写过一行：全都是他雇[街头代书人]{#g-ln-2b-03}替他捉刀写就的。',
        glosses: [
          {
            id: 'g-ln-2b-03',
            anchor: '街头代书人',
            content:
              '法语为「écrivain public」。旧制度至十九世纪法国城乡常见的职业代笔人，常在市场拱廊、教堂外墙或邮局旁设木棚小摊，专为不识字的平民、士兵与女仆代写家信、情书及官府呈文，行文习用一套浮夸端庄的程式化修辞套语。'
          }
        ]
      },
      {
        id: 'ln-2b-p14',
        type: 'paragraph',
        num: '§ 14',
        fr: 'Seulement, si c’était pour en venir là, il fallait plutôt que j’écrive un roman sur le marquis de Rollebon.',
        zh: '只不过，要是落到这步田地，我倒不如干脆写一部关于罗尔邦侯爵的小说算了。'
      },
      {
        id: 'ln-2b-p15',
        type: 'paragraph',
        num: '§ 15',
        fr: '11 heures du soir.\n\nJ’ai dîné au Rendez-vous des Cheminots. La patronne étant là, j’ai dû la baiser, mais c’était bien par politesse. Elle me dégoûte un peu, elle est trop blanche et puis elle sent le nouveau-né. Elle me serrait la tête contre sa poitrine dans un débordement de passion : elle croit bien faire. Pour moi, je grappillais distraitement son sexe sous les couvertures ; puis mon bras s’est engourdi. Je pensais à M. de Rollebon : après tout, qu’est-ce qui m’empêche d’écrire un roman sur sa vie ? J’ai laissé aller mon bras le long du flanc de la patronne et j’ai vu soudain un petit jardin avec des arbres bas et larges d’où pendaient d’immenses feuilles couvertes de poils. Des fourmis couraient partout, des mille-pattes et des teignes. Il y avait des bêtes encore plus horribles : leur corps était fait d’une tranche de pain grillé comme on en met en canapé sous les pigeons ; elles marchaient de côté avec des pattes de crabe. Les larges feuilles étaient toutes noires de bêtes. Derrière des cactus et des figuiers de Barbarie, la Velléda du Jardin public désignait son sexe du doigt. « Ce jardin sent le vomi », criai-je.',
        zh: '**夜晚十一点。**我在「铁道员聚会咖啡馆」吃了晚饭。既然老板娘在场，我只得同她做了一回爱，不过那纯粹是出于礼貌。她让我有些反胃，皮肤白得过头，身上还带着一股初生婴儿的气味。她激情泛滥，把我的脑袋死死按在她胸口上：她还自以为做得挺周到。至于我，只是在被窝底下心不在焉地拨弄着她的下体；没过多久，胳膊就麻了。我脑子里想的是罗尔邦先生：说到底，有什么妨碍我拿他的生平写一部小说呢？我任由手臂顺着老板娘的腰侧滑落下去，猛然间看见了一座小花园，里面长着低矮宽大的树木，垂挂下来的巨大叶片上密布着绒毛。蚂蚁、蜈蚣和衣蛾到处乱爬。还有一些更加骇人的虫豸：它们的身躯是由一片烤面包做成的，就像餐桌上垫在烤乳鸽底下的那种面包托；它们长着螃蟹的脚，横着爬行。宽大的树叶上黑压压地爬满了毒虫。在仙人掌和霸王树丛背后，[市立公园里的韦莱达雕像]{#g-ln-2b-04}正伸出一根手指指着自己的下体。「这座花园有一股呕吐物的臭味！」我大叫起来。',
        glosses: [
          {
            id: 'g-ln-2b-04',
            anchor: '市立公园里的韦莱达雕像',
            content:
              '韦莱达（Velléda）原为塔西佗《历史》卷四记载的公元一世纪日耳曼布鲁克特里部族贞女先知；夏多布里昂在浪漫主义散文史诗《殉道者》（Les Martyrs，1809）第九、十卷中将其改写为高卢德鲁伊教女祭司，因爱上罗马基督徒欧多尔而自刎殉情。法国雕塑家伊波利特·曼德龙（Hippolyte Maindron，1801—1884）据此创作的白色大理石立像《韦莱达》（1844 年安放于巴黎卢森堡公园主露台，卢浮宫及法国多座外省市立公园均置有复制石雕或青铜浇铸件）广为人知：雕像中身披古典衣褶的女先知一臂支颐沉思，另一只手自然低垂于大腿与胯部外侧，在洛冈丹半睡半醒的梦魇幻觉中变形为用手指指向自身下体的姿态。'
          }
        ]
      },
      {
        id: 'ln-2b-p16',
        type: 'paragraph',
        num: '§ 16',
        fr: '« J’aurais pas voulu vous réveiller, dit la patronne, mais j’avais un pli du drap sous les fesses et puis il faut que je descende en bas pour les clients du train de Paris. »',
        zh: '「我本来不想吵醒您的，」老板娘说，「可我屁股底下压着一道床单褶子，再说我也得下楼去招呼巴黎那趟火车下来的客人了。」'
      }
    ]
  },
  {
    id: 'mardi-gras-lettre-d-anny',
    roman: 'XI',
    titleOriginal: 'Mardi gras',
    titleZh: '忏悔星期二',
    aiModel: 'Gemini-4-Carbon',
    blocks: [
      {
        id: 'ln-2b-p17',
        type: 'paragraph',
        num: '§ 01',
        fr: 'Mardi gras.\n\nJ’ai fessé Maurice Barrès. Nous étions trois soldats et l’un de nous avait un trou au milieu de la figure. Maurice Barrès s’est approché et nous a dit : « C’est bien ! » et il a donné à chacun un petit bouquet de violettes. « Je ne sais pas où le mettre », a dit le soldat à la tête trouée. Alors Maurice Barrès a dit : « Il faut le mettre au milieu du trou que vous avez dans la tête. » Le soldat a répondu : « Je vais te le mettre dans le cul. » Et nous avons retourné Maurice Barrès et nous l’avons déculotté. Sous sa culotte, il avait une robe rouge de cardinal. Nous avons relevé la robe et Maurice Barrès s’est mis à crier : « Attention, j’ai des pantalons à sous-pieds. » Mais nous l’avons fessé jusqu’au sang, et sur son derrière, nous avons dessiné, avec les pétales des violettes, la tête de Déroulède.',
        zh: '**忏悔星期二。**我把[莫里斯·巴雷斯]{#g-ln-2b-05}的屁股痛打了一顿。当时我们是三个大兵，其中一个脸正当中破了一个大洞。莫里斯·巴雷斯走上前来，对我们说：「干得好！」接着发给我们每人一小束紫罗兰。「我不知道该把它插在哪儿，」脑袋穿了洞的那个士兵说。于是莫里斯·巴雷斯说：「应当把它插在您脑袋上那个窟窿正当中。」士兵回敬道：「老子这就把它塞进你屁眼里去。」于是我们把莫里斯·巴雷斯翻过身来，扒下了他的裤子。在裤子底下，他还穿着一件红衣主教的绯红长袍。我们撩起长袍，莫里斯·巴雷斯扯着嗓子大叫起来：「当心，我穿着带踩脚绊带的长裤呢！」可我们还是把他的屁股打得鲜血淋漓，随后用紫罗兰的花瓣在他屁股蛋上拼出了一幅[德鲁莱德]{#g-ln-2b-06}的头像。',
        glosses: [
          {
            id: 'g-ln-2b-05',
            anchor: '莫里斯·巴雷斯',
            content:
              '莫里斯·巴雷斯（Maurice Barrès，1862—1923），法兰西学术院院士、国会议员，第三共和国右翼有机民族主义（推崇「土地与死者」传统）的文学领袖，1914 年起继任极右翼「爱国者同盟」主席。第一次世界大战期间，年过半百的巴雷斯坐镇巴黎后方，每日在《巴黎回声报》（L’Écho de Paris）撰写歌颂前线阵亡将士与面部重伤毁容老兵（「破脸人」，gueules cassées）的煽情爱国社论，被讥为「战壕的夜莺」，遭到战后青年知识界与超现实主义者的激烈唾弃（安德烈·布勒东等人曾于 1921 年在巴黎发起著名的「审判巴雷斯」模拟法庭）。梦境中他高喊的「带踩脚绊带的长裤（pantalons à sous-pieds）」则是十九世纪末至二十世纪初军官与政界名流为保持裤线笔挺而在裤脚下设皮带扣住鞋底的正装礼服裤。'
          },
          {
            id: 'g-ln-2b-06',
            anchor: '德鲁莱德',
            content:
              '保罗·德鲁莱德（Paul Déroulède，1846—1914），法国军旅诗人（著有畅销诗集《士兵之歌》，1872）与民族主义政治活动家，「爱国者同盟（Ligue des Patriotes，1882）」创始人及巴雷斯的政治前辈。普法战争战败后，他终身鼓吹对德「复仇主义（revanchisme）」以武力收复阿尔萨斯—洛林，其追随者常以紫罗兰花束作为悼念失地的爱国信物。一战结束后，巴黎圣奥古斯丁广场旁（1927 年落成）及外省多座城市广场纷纷为其竖立戎装大衣铜像，成为第三共和国官方爱国主义雕塑的典型符号。'
          }
        ]
      },
      {
        id: 'ln-2b-p18',
        type: 'paragraph',
        num: '§ 02',
        fr: 'Je me souviens trop fréquemment de mes rêves, depuis quelque temps. D’ailleurs, je dois beaucoup remuer pendant mon sommeil, parce que je trouve tous les matins mes couvertures par terre. Aujourd’hui c’est Mardi gras, mais, à Bouville, ça ne signifie pas grand-chose ; c’est à peine s’il y a, dans toute la ville, une centaine de personnes pour se déguiser.',
        zh: '近来这一阵子，我记住自己梦境的次数未免太频繁了。再说，我睡着时准是翻腾得厉害，因为每天早上醒来我都发现被子掉在地板上。今天是[忏悔星期二]{#g-ln-2b-07}，可在布维尔，这日子算不了什么大事；全城上下顶多也就百十来个人乔装打扮。',
        glosses: [
          {
            id: 'g-ln-2b-07',
            anchor: '忏悔星期二',
            content:
              '法语「Mardi gras」字面意为「肥腻星期二」，即天主教礼仪历法中圣灰星期三（Mercredi des Cendres）与四十天四旬期斋戒（Carême）开始前的最后一天，亦即狂欢节（Carnaval）的收尾日。法国传统习俗在此日尽情享用黄油、鸡蛋与肉食，市民与孩童则头戴硬纸板假面（masques de carton）、身着乔装戏服上街游行；至二十世纪三十年代，这一节俗在法国北方严整的资产阶级工商业港口城市已日趋冷清，仅余学校放假与电影院加映日场等零星痕迹。'
          }
        ]
      },
      {
        id: 'ln-2b-p19',
        type: 'paragraph',
        num: '§ 03',
        fr: 'Comme je descendais l’escalier, la patronne m’a appelé.',
        zh: '我正下楼梯的时候，旅馆老板娘叫住了我。'
      },
      {
        id: 'ln-2b-p20',
        type: 'paragraph',
        num: '§ 04',
        fr: '« Il y a une lettre pour vous. »',
        zh: '「有您一封信。」'
      },
      {
        id: 'ln-2b-p21',
        type: 'paragraph',
        num: '§ 05',
        fr: 'Une lettre : la dernière que j’ai reçue était du conservateur de la bibliothèque de Rouen au mois de mai dernier. La patronne m’emmène dans son bureau ; elle me tend une longue enveloppe jaune et renflée : Anny m’a écrit. Voilà cinq ans que je n’avais eu de ses nouvelles. La lettre est allée me chercher à mon ancien domicile de Paris, elle porte le timbre du premier février.',
        zh: '一封信：我上一回收到的信，还是去年五月鲁昂图书馆馆长寄来的。老板娘领我走进她的账房，递给我一只鼓鼓囊囊的黄色长信封：安妮给我来信了。我已经有整整五年没有她的音讯了。这封信先去我在巴黎的旧住址找了一圈，上面盖着二月一日的邮戳。'
      },
      {
        id: 'ln-2b-p22',
        type: 'paragraph',
        num: '§ 06',
        fr: 'Je sors ; je tiens l’enveloppe entre mes doigts, je n’ose pas l’ouvrir ; Anny n’a pas changé son papier à lettres, je me demande si elle l’achète toujours dans la petite papeterie de Piccadilly. Je pense qu’elle a conservé sa coiffure, ses lourds cheveux blonds qu’elle ne voulait pas couper. Elle doit lutter patiemment devant les miroirs pour sauver son visage : ce n’est pas coquetterie ni crainte de vieillir ; elle veut rester comme elle est, tout juste comme elle est. C’est peut-être ce que je préférais en elle, cette fidélité puissante et sévère au moindre trait de son image.',
        zh: '我走出旅馆；手指间捏着信封，却不敢拆开；安妮还是没换她的信纸，不知她是否依旧在[皮卡迪利的那家小文具店]{#g-ln-2b-08}里买这种纸。我想她也保留了原来的发型，留着那头她死活不肯剪短的沉甸甸的金发。她想必总在镜子前耐心地奋战，以挽救自己的容颜：那既不是出于卖弄风情，也不是出于害怕衰老；她只是要保持自己原本的模样，分毫不差地保持原样。当年我最钟爱她的，或许正是这一点——对自身形象最细微的线条也怀着这股强悍而严苛的忠诚。',
        glosses: [
          {
            id: 'g-ln-2b-08',
            anchor: '皮卡迪利的那家小文具店',
            content:
              '皮卡迪利街（Piccadilly）位于伦敦西区梅费尔与圣詹姆斯贵族街区核心地带，毗邻邦德街与伯灵顿拱廊街，自十九世纪以来云集了多家皇家御用高级文具老铺（如 Smythson、Hatchards 及拱廊街内的定制纸品商），专营重磅棉麻手工信纸以及内衬厚实彩色压花或金星衬纸（enveloppes doublées，用以防止外人透光窥看字迹）的定制信封。'
          }
        ]
      },
      {
        id: 'ln-2b-p23',
        type: 'paragraph',
        num: '§ 07',
        fr: 'Les lettres fermes de l’adresse, tracées à l’encre violette (elle n’a pas changé d’encre non plus) brillent encore un peu.',
        zh: '收信人地址用紫色墨水写成（她连墨水也没换），刚劲的字迹还泛着微光。'
      },
      {
        id: 'ln-2b-p24',
        type: 'paragraph',
        num: '§ 08',
        fr: '« Monsieur Antoine Roquentin. »',
        zh: '「安托万·洛冈丹先生收。」'
      },
      {
        id: 'ln-2b-p25',
        type: 'paragraph',
        num: '§ 09',
        fr: 'Comme j’aime lire mon nom sur ces enveloppes. Dans un brouillard j’ai retrouvé un de ses sourires, j’ai deviné ses yeux, sa tête inclinée : quand j’étais assis, elle venait se planter devant moi en souriant. Elle me dominait de tout le buste, elle me saisissait aux épaules et me secouait à bras tendus.',
        zh: '我多喜欢在这些信封上读到自己的名字啊。迷雾之中，我重又找回了她的一个笑容，依稀辨出了她的双眸和微侧的头颅：从前我坐着的时候，她总爱面带微笑走到我跟前站定。她整个上半身居高临下地俯视着我，伸直双臂揪住我的肩膀，用力摇晃我。'
      },
      {
        id: 'ln-2b-p26',
        type: 'paragraph',
        num: '§ 10',
        fr: 'L’enveloppe est lourde, elle doit contenir au moins six pages. Les pattes de mouches de mon ancienne concierge chevauchent cette belle écriture :',
        zh: '信封沉甸甸的，里面少说也装着六页纸。我从前那位门房老太婆蝇头小脚般的潦草字迹，横七竖八地骑在那手漂亮的字迹上面：'
      },
      {
        id: 'ln-2b-p27',
        type: 'paragraph',
        num: '§ 11',
        fr: '« Hôtel Printania — Bouville. »',
        zh: '「转布维尔，普兰塔尼亚旅馆。」'
      },
      {
        id: 'ln-2b-p28',
        type: 'paragraph',
        num: '§ 12',
        fr: 'Ces petites lettres-là ne brillent pas.',
        zh: '那些细小的字迹可没有半点光泽。'
      },
      {
        id: 'ln-2b-p29',
        type: 'paragraph',
        num: '§ 13',
        fr: 'Quand je décachette la lettre, ma désillusion me rajeunit de six ans :',
        zh: '拆开信封的一刹那，扑面而来的大失所望让我一下子年轻了六岁：'
      },
      {
        id: 'ln-2b-p30',
        type: 'paragraph',
        num: '§ 14',
        fr: '« Je ne sais comment Anny peut s’y prendre pour gonfler ainsi ses enveloppes : il n’y a jamais rien dedans. »',
        zh: '「我真搞不懂安妮究竟是怎么把信封塞得这么鼓鼓囊囊的：里面从来就没装什么东西。」'
      },
      {
        id: 'ln-2b-p31',
        type: 'paragraph',
        num: '§ 15',
        fr: 'Cette phrase, je l’ai dite cent fois au printemps de 1924, en luttant, comme aujourd’hui, pour extraire de la doublure un bout de papier quadrillé. La doublure est une splendeur vert sombre avec des étoiles d’or ; on dirait une lourde étoffe empesée. À elle seule, elle fait les trois quarts du poids de l’enveloppe.',
        zh: '这句话，一九二四年春天我说过不下百遍，那时我也像今天一样，费尽九牛二虎之力才从信封内衬里抠出一小张方格纸来。那层内衬华美绝伦，深绿底子上缀着金色星辰，简直像一幅浆得硬挺的厚重织物。单这一层内衬，就占去了整只信封四分之三的分量。'
      },
      {
        id: 'ln-2b-p32',
        type: 'paragraph',
        num: '§ 16',
        fr: 'Anny a écrit au crayon :',
        zh: '安妮用铅笔写道：'
      },
      {
        id: 'ln-2b-p33',
        type: 'paragraph',
        num: '§ 17',
        fr: '« Je passerai à Paris dans quelques jours. Viens me voir à l’hôtel d’Espagne, le 20 février. Je t’en prie (elle a rajouté « je t’en prie » au-dessus de la ligne et l’a rejoint à « me voir » par une curieuse spirale). Il faut que je te voie. Anny. »',
        zh: '「过几天我会途经巴黎。二月二十日到西班牙旅馆来看我。求你了（她在行间上方补写了『求你了』，还画了一道古怪的螺旋线把它连到『看我』后面）。我必须见你一面。安妮。」'
      },
      {
        id: 'ln-2b-p34',
        type: 'paragraph',
        num: '§ 18',
        fr: 'À Meknès, à Tanger, quand je rentrais, le soir, je trouvais parfois un mot sur mon lit : « Je veux te voir tout de suite. » Je courais, Anny m’ouvrait, les sourcils levés, l’air étonné : elle n’avait plus rien à me dire ; elle m’en voulait un peu d’être venu. J’irai ; peut-être qu’elle refusera de me recevoir. Ou bien on me dira au bureau de l’hôtel : « Personne de ce nom n’est descendu chez nous. » Je ne crois pas qu’elle ferait ça. Seulement elle peut m’écrire, dans huit jours, qu’elle a changé d’avis et que ce sera pour une autre fois.',
        zh: '从前在梅克内斯、在丹吉尔，我晚上回到住处时，有时会在床上发现一张字条：「我要马上见你。」我一路飞奔过去，安妮打开门，扬起眉毛，一脸诧异：她已经没什么话要对我说了，甚至还有点怪我不该跑来。这一回我也会去的；说不定她会拒绝见我。又或者旅馆前台会告诉我：「我们这儿没有叫这个名字的客人入住。」我倒觉得她不至于干出那种事。只不过，她完全可能在八天后再写信告诉我，说她改主意了，下次再约吧。'
      },
      {
        id: 'ln-2b-p35',
        type: 'paragraph',
        num: '§ 19',
        fr: 'Les gens sont à leur travail. C’est un Mardi gras bien plat qui s’annonce. La rue des Mutilés sent fortement le bois humide, comme toutes les fois qu’il va pleuvoir. Je n’aime pas ces drôles de journées : les cinémas donnent des matinées, les enfants des écoles sont en vacances ; il y a dans les rues un vague petit air de fête qui ne cesse de solliciter l’attention et s’évanouit dès qu’on y prend garde.',
        zh: '人们都在照常干活。眼看着这将是一个平淡无奇的忏悔星期二。伤残军人街上弥漫着一股浓烈的潮湿木头味，每次快下雨时都是这股味道。我不喜欢这种不伦不类的日子：电影院加映日场，学校的孩子们放了假；街头巷尾飘浮着一丝若有若无的节日气息，不住地撩拨你的注意，可你刚一留神去看，它立刻就烟消云散了。'
      },
      {
        id: 'ln-2b-p36',
        type: 'paragraph',
        num: '§ 20',
        fr: 'Je vais sans doute revoir Anny mais je ne peux pas dire que cette idée me rende précisément joyeux. Depuis que j’ai reçu sa lettre, je me sens désœuvré. Heureusement, il est midi ; je n’ai pas faim, mais je vais manger, pour passer le temps. J’entre chez Camille, rue des Horlogers.',
        zh: '我多半就要重见安妮了，可我实在没法说这个念头让我有多快活。自从收到她的信，我就觉得六神无主、无所事事。幸好已经正午十二点了；我并不饿，但打算去吃点东西打发时间。我走进了钟表匠街上的卡米耶餐厅。'
      },
      {
        id: 'ln-2b-p37',
        type: 'paragraph',
        num: '§ 21',
        fr: 'C’est une boîte bien close ; on y sert la choucroute ou le cassoulet toute la nuit. Les gens y viennent souper à la sortie du théâtre ; les sergents de ville y envoient les voyageurs qui arrivent dans la nuit et qui ont faim. Huit tables de marbre. Une banquette de cuir court le long des murs. Deux glaces mangées de taches rousses. Les vitres des deux fenêtres et de la porte sont en verre dépoli. Le comptoir est dans un renfoncement. Il y a aussi une pièce, sur le côté. Mais je n’y suis jamais entré ; elle est pour les couples.',
        zh: '这是一家门窗紧闭的小馆子，通宵供应酸菜肉肠或白扁豆炖肉。戏院散场后人们常来这儿吃夜宵；巡警也会把深更半夜抵达本地、饥肠辘辘的旅客指点到这儿来。八张大理石桌面。一排皮面长椅顺着墙根延伸。两面镜子被铁锈色斑点蚀得斑驳陆离。两扇窗户和店门上镶的都是磨砂玻璃。柜台缩在一个凹角里。侧面还有一间雅座包房，但我从没进去过；那是留给成双成对的男女的。'
      },
      {
        id: 'ln-2b-p38',
        type: 'paragraph',
        num: '§ 22',
        fr: '— Donnez-moi une omelette au jambon.',
        zh: '「给我来一份火腿煎蛋卷。」'
      },
      {
        id: 'ln-2b-p39',
        type: 'paragraph',
        num: '§ 23',
        fr: 'La bonne, une énorme fille aux joues rouges, ne peut pas s’empêcher de rire quand elle parle à un homme.',
        zh: '女招待是个脸蛋通红的大块头姑娘，只要一跟男人说话就忍不住发笑。'
      },
      {
        id: 'ln-2b-p40',
        type: 'paragraph',
        num: '§ 24',
        fr: '— Je n’ai pas le droit. Voulez-vous une omelette aux pommes de terre ? Le jambon est renfermé : il n’y a que le patron qui le coupe.',
        zh: '「我可没这个权力。给您做个土豆煎蛋卷行吗？火腿锁在柜子里呢：只有老板亲自才切火腿。」'
      },
      {
        id: 'ln-2b-p41',
        type: 'paragraph',
        num: '§ 25',
        fr: 'Je commande un cassoulet. Le patron s’appelle Camille et c’est un dur.',
        zh: '我点了一份白扁豆炖肉。老板名叫卡米耶，是个不好惹的狠角色。'
      },
      {
        id: 'ln-2b-p42',
        type: 'paragraph',
        num: '§ 26',
        fr: 'La bonne s’en va. Je suis seul dans cette vieille pièce sombre. Dans mon portefeuille, il y a une lettre d’Anny. Une fausse honte m’empêche de la relire. J’essaie de me rappeler les phrases une à une.',
        zh: '女招待走开了。这间昏暗的老屋子里只剩下我独自一人。我的皮夹里揣着安妮的来信。一种莫名其妙的羞怯拦着我，让我不好意思再掏出来重读一遍。我试着把信里的句子一句句回想起来。'
      },
      {
        id: 'ln-2b-p43',
        type: 'paragraph',
        num: '§ 27',
        fr: '« Mon cher Antoine. »',
        zh: '「我亲爱的安托万。」'
      },
      {
        id: 'ln-2b-p44',
        type: 'paragraph',
        num: '§ 28',
        fr: 'Je souris : certainement non, certainement Anny n’a pas écrit « mon cher Antoine ».',
        zh: '我微微一笑：绝不可能，安妮绝不可能写下「我亲爱的安托万」。'
      },
      {
        id: 'ln-2b-p45',
        type: 'paragraph',
        num: '§ 29',
        fr: 'Il y a six ans — nous venions de nous séparer d’un commun accord — je décidai de partir pour Tokio. Je lui écrivis quelques mots. Je ne pouvais plus l’appeler « mon cher amour » ; je commençai en toute innocence par « ma chère Anny ».',
        zh: '六年前——当时我们刚刚好聚好散——我决定动身前往东京。我给她写了几行字。我没法再称呼她「我亲爱的爱人」，便毫无心机地以「我亲爱的安妮」起了头。'
      },
      {
        id: 'ln-2b-p46',
        type: 'paragraph',
        num: '§ 30',
        fr: '« J’admire ton aisance, me répondit-elle ; je n’ai jamais été, je ne suis pas ta chère Anny. Et toi, je te prie de croire que tu n’es pas mon cher Antoine. Si tu ne sais pas comment m’appeler, ne m’appelle pas, cela vaudra mieux. »',
        zh: '「我真佩服你的挥洒自如，」她回信写道，「我从来就不是、眼下也不是你亲爱的安妮。至于你，也请你务必相信，你绝不是我亲爱的安托万。要是你不知道该怎么称呼我，干脆就别称呼，那样反而更好。」'
      },
      {
        id: 'ln-2b-p47',
        type: 'paragraph',
        num: '§ 31',
        fr: 'Je prends sa lettre dans mon portefeuille. Elle n’a pas écrit « mon cher Antoine ». Au bas de la lettre, il n’y a pas non plus de formule de politesse : « Il faut que je te voie. Anny. » Rien qui puisse me fixer sur ses sentiments. Je ne peux pas m’en plaindre : je reconnais là son amour du parfait. Elle voulait toujours réaliser des « moments parfaits ». Si l’instant ne s’y prêtait pas, elle ne prenait plus d’intérêt à rien, la vie disparaissait de ses yeux, elle traînait paresseusement, avec l’air d’une grande fille à l’âge ingrat. Ou bien encore elle me cherchait querelle :',
        zh: '我从皮夹里抽出她的信。她果然没有写「我亲爱的安托万」。信末也没有任何客套祝词：「我必须见你一面。安妮。」找不到半点能让我摸清她心意的蛛丝马迹。我对此无从抱怨：我一眼就认出了她对完美的执念。她总想实现一个个「完美时刻」。倘若当下的瞬间不具备那种潜质，她便对一切兴味索然，双眸里的神采消失殆尽，整个人懒洋洋地拖沓度日，活像个处在尴尬发育期的大姑娘。要不然，她就会冲我寻衅找茬：'
      },
      {
        id: 'ln-2b-p48',
        type: 'paragraph',
        num: '§ 32',
        fr: '« Tu te mouches comme un bourgeois, solennellement, et tu toussotes dans ton mouchoir avec satisfaction. »',
        zh: '「你擤鼻涕的架势活像个资产阶级分子，郑重其事的，还心满意足地对着手帕轻咳两声。」'
      },
      {
        id: 'ln-2b-p49',
        type: 'paragraph',
        num: '§ 33',
        fr: 'Il ne fallait pas répondre, il fallait attendre : soudain à quelque signal, qui m’échappait, elle tressaillait, elle durcissait ses beaux traits languissants et commençait son travail de fourmi. Elle avait une magie impérieuse et charmante ; elle chantonnait entre ses dents en regardant de tous les côtés, puis elle se redressait en souriant, venait me secouer par les épaules, et, pendant quelques instants, semblait donner des ordres aux objets qui l’entouraient. Elle m’expliquait, d’une voix basse et rapide, ce qu’elle attendait de moi.',
        zh: '这种时候千万不能回嘴，只能耐心等着：突然间，不知接到了什么我无从察觉的暗号，她浑身一震，原本慵懒秀美的五官骤然绷紧，随即开始像蚂蚁搬家一样忙碌起来。她身上有种专横而又迷人的魔力；她从牙缝里低声哼着小曲，四下打量，接着微笑着挺直身子，走过来抓住我的双肩摇晃两下，一时间仿佛在对周遭的器物发号施令。她压低嗓音，急促地向我交代她期望我做些什么。'
      },
      {
        id: 'ln-2b-p50',
        type: 'paragraph',
        num: '§ 34',
        fr: '« Écoute, tu veux bien faire un effort, n’est-ce pas ? Tu as été si sot, la dernière fois. Tu vois comme ce moment-ci pourrait être beau ? Regarde le ciel, regarde la couleur du soleil sur le tapis. J’ai justement mis ma robe verte et je ne suis pas fardée, je suis toute pâle. Recule-toi, va t’asseoir dans l’ombre ; tu comprends ce que tu as à faire ? Eh bien, voyons ! Que tu es sot ! Parle-moi. »',
        zh: '「听着，你肯加把劲配合一下的，对不对？上回你真是蠢透了。你瞧见这一刻本可以变得多美了吗？你看看天空，看看阳光照在地毯上的颜色。我正好穿了那身绿连衣裙，脸上没施脂粉，苍白极了。你往后退，坐到暗影里去；你明白自己该怎么做了吧？哎呀，真是的！你怎么笨成这样！快跟我说话呀。」'
      },
      {
        id: 'ln-2b-p51',
        type: 'paragraph',
        num: '§ 35',
        fr: 'Je sentais que le succès de l’entreprise était dans mes mains : l’instant avait un sens obscur qu’il fallait dégrossir et parfaire : certains gestes devaient être faits, certaines paroles dites : j’étais accablé sous le poids de ma responsabilité, j’écarquillais les yeux et je ne voyais rien, je me débattais au milieu de rites qu’Anny inventait sur le moment et je les déchirais de mes grands bras comme des toiles d’araignées. À ces moments-là elle me haïssait.',
        zh: '我感觉到整桩大业的成败全攥在我的手里：这瞬间蕴含着某种幽暗不明的意义，亟待雕琢成形、臻于圆满；必须做出某些特定的手势，说出某些特定的台词。沉甸甸的责任压得我透不过气来，我瞪圆了双眼却什么也看不出来，只能在安妮即兴发明的繁文缛节中央笨拙地挣扎，挥舞着两条长胳膊，像扯破蜘蛛网一样把她的仪式撕得粉碎。每逢那种时刻，她简直恨透了我。'
      },
      {
        id: 'ln-2b-p52',
        type: 'paragraph',
        num: '§ 36',
        fr: 'Certainement, j’irai la voir. Je l’estime et je l’aime encore de tout mon cœur. Je souhaite qu’un autre ait eu plus de chance et plus d’habileté au jeu des moments parfaits.',
        zh: '我当然会去看她的。我依然敬重她，全心全意地爱着她。我但愿有另一个人比我更走运，在完美时刻这场游戏里也比我更加得心应手。'
      },
      {
        id: 'ln-2b-p53',
        type: 'paragraph',
        num: '§ 37',
        fr: '« Tes satanés cheveux gâchent tout, disait-elle. Que veux-tu qu’on fasse d’un homme roux ? »',
        zh: '「你那头该死的头发把一切都搅黄了，」她常说，「面对一个红头发男人，你叫人能拿他怎么办才好？」'
      },
      {
        id: 'ln-2b-p54',
        type: 'paragraph',
        num: '§ 38',
        fr: 'Elle souriait. J’ai perdu d’abord le souvenir de ses yeux, puis celui de son long corps. J’ai retenu, le plus longtemps que j’ai pu, son sourire et puis, il y a trois ans, je l’ai perdu aussi. Tout à l’heure, brusquement, comme je prenais la lettre des mains de la patronne, il est revenu ; j’ai cru voir Anny qui souriait. J’essaie de le rappeler encore : j’ai besoin de sentir toute la tendresse qu’Anny m’inspire ; elle est là, cette tendresse, elle est tout proche, elle ne demande qu’à naître. Mais le sourire ne revient point : c’est fini. Je reste vide et sec.',
        zh: '她微笑着。我先是遗失了对她双眸的记忆，接着又遗失了她修长身躯的记忆。我竭尽所能把她的微笑挽留了最久，然而到了三年前，我连这微笑也一并弄丢了。刚才，就在我从旅馆老板娘手里接过信封的一刹那，它冷不防又回来了；我恍惚看见安妮正在微笑。我试着再次把它召唤回来：我需要体味安妮在我心中唤起的全部柔情；这股柔情就在这儿，近在咫尺，只待破土而生。可是那微笑终究没有再回来：一切都结束了。我依旧空洞而干涸。'
      },
      {
        id: 'ln-2b-p55',
        type: 'paragraph',
        num: '§ 39',
        fr: 'Un homme est entré, frileusement.',
        zh: '一个男人畏畏缩缩、怕冷似的走了进来。'
      },
      {
        id: 'ln-2b-p56',
        type: 'paragraph',
        num: '§ 40',
        fr: '— Messieurs-dames, bonjour.',
        zh: '「各位先生太太，日安。」'
      },
      {
        id: 'ln-2b-p57',
        type: 'paragraph',
        num: '§ 41',
        fr: 'Il s’assied, sans quitter son pardessus verdi. Il frotte l’une contre l’autre ses longues mains en enchevêtrant ses doigts.',
        zh: '他坐了下来，也没脱掉身上那件褪色发绿的大衣。他十指交缠，两只瘦长的手掌互相搓个不停。'
      },
      {
        id: 'ln-2b-p58',
        type: 'paragraph',
        num: '§ 42',
        fr: '— Qu’est-ce que je vais vous servir ?',
        zh: '「给您上点什么？」'
      },
      {
        id: 'ln-2b-p59',
        type: 'paragraph',
        num: '§ 43',
        fr: 'Il sursauta, les yeux inquiets :',
        zh: '他猛地哆嗦了一下，眼神惶惑不安：'
      },
      {
        id: 'ln-2b-p60',
        type: 'paragraph',
        num: '§ 44',
        fr: '— Eh ? Vous me donnerez un Byrrh à l’eau.',
        zh: '「啊？给我来一杯[毕尔开胃酒]{#g-ln-2b-09}兑水吧。」',
        glosses: [
          {
            id: 'g-ln-2b-09',
            anchor: '毕尔开胃酒',
            content:
              '毕尔酒（Byrrh）是十九世纪末至二十世纪中叶风靡法国小酒馆的药草奎宁加强葡萄酒开胃酒，由西蒙与帕拉德·维奥莱兄弟于 1866 年在法国南部鲁西永地区的蒂尔（Thuir）创制、1873 年注册商标。该酒以深红甜酒（mistelle）与干红葡萄酒为基酒，浸渍金鸡纳树皮（奎宁）、苦橙皮、可可与咖啡豆酿成，酒液呈浓稠的黑红色糖浆状，酒瓶贴有极具辨识度的白底红字商标，法国家常饮法常兑入凉水或苏打水（à l’eau）慢饮。'
          }
        ]
      },
      {
        id: 'ln-2b-p61',
        type: 'paragraph',
        num: '§ 45',
        fr: 'La bonne ne bouge pas. Son visage, dans la glace, a l’air de dormir. En fait, ses yeux sont ouverts, mais ce ne sont que des fentes. Elle est comme ça, elle ne se presse pas de servir les clients, elle prend toujours un moment pour rêver sur leurs commandes. Elle doit penser à la bouteille qu’elle va prendre au-dessus du comptoir, à l’étiquette blanche avec des lettres rouges, à l’épais sirop noir qu’elle va verser : c’est un peu comme si elle buvait elle-même.',
        zh: '女招待纹丝不动。镜子里映出的她那张脸，看上去像是睡着了一样。其实她的眼睛睁着，只是眯成了两条细缝。她就是这副脾性，从不急着伺候客人，总要先花上一小会儿工夫对着客人点的酒菜发呆出神。她此刻准是在想她即将从柜台上方取下来的那只酒瓶，想那张印着红字的白商标，想她即将倒出来的那股浓稠的黑糖浆：那神情倒有几分像是她自己亲自在喝一样。'
      },
      {
        id: 'ln-2b-p62',
        type: 'paragraph',
        num: '§ 46',
        fr: 'Je glisse la lettre d’Anny dans mon portefeuille : elle m’a donné ce qu’elle pouvait ; je ne peux pas remonter à la femme qui l’a prise dans ses mains, pliée, mise dans son enveloppe. Est-il seulement possible de penser à quelqu’un au passé ? Tant que nous nous sommes aimés nous n’avons pas permis que le plus infime de nos instants, la plus légère de nos peines se détachât de nous et restât en arrière. Les sons, les odeurs, les nuances du jour, même les pensées que nous ne nous étions pas dites, nous emportions tout et tout restait à vif : nous n’avons pas cessé d’en jouir et d’en souffrir au présent. Pas un souvenir ; un amour implacable et torride, sans ombre, sans recul, sans refuge. Trois années présentes à la fois. C’est pour cela que nous nous sommes séparés : nous n’avions plus assez de force pour supporter ce fardeau. Et puis, quand Anny m’a quitté, d’un seul coup, d’une seule pièce, les trois ans se sont écroulés dans le passé. Je n’ai même pas souffert, je me sentais vide. Ensuite le temps s’est remis à couler et le vide s’est agrandi. Ensuite à Saigon, quand j’ai décidé de revenir en France, tout ce qui demeurait encore — des visages étrangers, des places, des quais au bord de longs fleuves — tout s’est anéanti. Et voilà, mon passé n’est plus qu’un trou énorme. Mon présent : cette bonne au corsage noir qui rêve près du comptoir, ce petit bonhomme. Tout ce que je sais de ma vie, il me semble que je l’ai appris dans des livres. Les palais de Bénarès, la terrasse du roi Lépreux, les temples de Java avec leurs grands escaliers brisés, se sont un instant reflétés dans mes yeux, mais ils sont restés là-bas, sur place. Le tramway qui passe devant l’hôtel Printania n’emporte pas, le soir, à ses vitres, le reflet de l’enseigne au néon ; il s’enflamme un instant et s’éloigne avec des vitres noires.',
        zh: '我把安妮的信重新滑进皮夹：这封信已经给了我它所能给的一切；我无法顺着它回溯到那个曾亲手拿起信纸、折好、塞进信封里的女人身上去。用过去时去思念一个人，这究竟有可能吗？只要我们还相爱着，我们就决不允许哪怕最微末的一个瞬间、最轻微的一丝苦痛从我们身上剥离、掉队落在后面。声响、气味、天光的明暗色泽，乃至彼此未曾宣之于口的念头，我们全都随身席卷而走，一切都保持着血肉裸露的鲜活刺痛：我们始终在现在时里一刻不停地享用它们，也承受它们的煎熬。没有半点回忆；那是一场冷酷炽烈的爱，没有阴影，没有退路，也没有避难所。整整三年同时并存于当下。我们正是因此才分手的：我们再也没有足够的气力去扛起这副重担了。随后，当安妮离开我时，这三年便在一瞬间整块坍塌进了过去之中。我甚至没有感到痛苦，只觉得心里空落落的。再后来，时间重新开始流淌，那片空洞也越扩越大。再后来在西贡，当我决定动身回法国时，原本还残存着的一切——异乡的面孔、广场、大江长河岸边的码头——全都化为了乌有。于是到了今天，我的过去只剩下一个巨大的黑洞。我的现在则是：柜台旁发呆的这个穿黑胸衣的女招待，还有这个小老头儿。关于我自己生平所知的一切，我简直觉得全是从书本里读来的。贝拿勒斯的宫殿、[麻风王露台]{#g-ln-2b-10}、爪哇那些带着巨大残破石阶的庙宇，都曾在我眼底映照过一瞬间，但它们全都留在了远方的原地。夜晚驶过普兰塔尼亚旅馆门前的有轨电车，并不会把霓虹招牌的倒影带在车窗上一起走；它只骤然燃亮一刹那，随即带着漆黑的车窗驶向远方。',
        glosses: [
          {
            id: 'g-ln-2b-10',
            anchor: '麻风王露台',
            content:
              '麻风王露台（Terrasse du Roi lépreux）位于法属印度支那柬埔寨吴哥通王城（Angkor Thom）皇家广场北端，系十二世纪末高棉国王阇耶跋摩七世兴建的砂岩浮雕高台（学界推测为王室火葬台或审判台），因台顶一尊布满青苔、局部残损的十五世纪裸体坐像（实为印度教死神阎摩像，民间传说误认为染患麻风病的高棉国王）而得名。与同句中的印度恒河圣城贝拿勒斯（Bénarès，今瓦拉纳西）及荷属东印度爪哇岛的婆罗浮屠等石阶庙宇一道，标示出洛冈丹返法前的远东游历路线。'
          }
        ]
      },
      {
        id: 'ln-2b-p63',
        type: 'paragraph',
        num: '§ 47',
        fr: 'Cet homme ne cesse pas de me regarder : il m’ennuie. Il fait bien l’important pour sa taille. La bonne se décide enfin à le servir. Elle lève paresseusement son grand bras noir, atteint la bouteille et l’apporte avec un verre.',
        zh: '这男人目不转睛地一直盯着我看：看得我心烦。就凭他那副矮小个头，架子倒端得挺足。女招待总算拿定主意来招呼他了。她懒洋洋地抬起粗大的黑袖胳膊，够下酒瓶，连同一只酒杯端了过来。'
      },
      {
        id: 'ln-2b-p64',
        type: 'paragraph',
        num: '§ 48',
        fr: '— Voilà, monsieur.',
        zh: '「给您，先生。」'
      },
      {
        id: 'ln-2b-p65',
        type: 'paragraph',
        num: '§ 49',
        fr: '— Monsieur Achille, dit-il avec urbanité.',
        zh: '「阿希尔先生，」他彬彬有礼地纠正道。'
      },
      {
        id: 'ln-2b-p66',
        type: 'paragraph',
        num: '§ 50',
        fr: 'Elle verse sans répondre ; tout d’un coup il retire prestement le doigt de son nez et pose les deux mains à plat sur la table. Il a rejeté la tête en arrière et ses yeux brillent. Il dit d’une voix froide :',
        zh: '她没有搭腔，只顾倒酒；突然间，他敏捷地把手指从鼻孔里抽出来，双手平摊着按在桌面上。他把脑袋向后仰起，两眼放光，用冷冰冰的嗓音说道：'
      },
      {
        id: 'ln-2b-p67',
        type: 'paragraph',
        num: '§ 51',
        fr: '— La pauvre fille.',
        zh: '「可怜的姑娘。」'
      },
      {
        id: 'ln-2b-p68',
        type: 'paragraph',
        num: '§ 52',
        fr: 'La bonne sursaute et je sursaute aussi : il y a une expression indéfinissable, de l’étonnement peut-être, comme si c’était un autre qui venait de parler. Nous sommes gênés tous les trois.',
        zh: '女招待吃了一惊，我也跟着吃了一惊：他脸上浮现出一种难以名状的神情，也许是惊讶，仿佛刚才开口说话的是另一个人。我们三个人一时间全都尴尬万分。'
      },
      {
        id: 'ln-2b-p69',
        type: 'paragraph',
        num: '§ 53',
        fr: 'La grosse bonne se reprend la première : elle n’a pas d’imagination. Elle toise M. Achille avec dignité : elle sait bien qu’il lui suffirait d’une seule main pour l’arracher de sa place et le jeter dehors.',
        zh: '大块头女招待最先回过神来：她是个缺乏想象力的人。她凛然有威地上下打量着阿希尔先生：她心里清楚得很，自己只要伸出一只手，就足以把他从座位上拎起来扔到门外去。'
      },
      {
        id: 'ln-2b-p70',
        type: 'paragraph',
        num: '§ 54',
        fr: '— Et pourquoi donc que je serais une pauvre fille ?',
        zh: '「凭什么我就成了可怜的姑娘啦？」'
      },
      {
        id: 'ln-2b-p71',
        type: 'paragraph',
        num: '§ 55',
        fr: 'Il hésite. Il la regarde, décontenancé, puis il rit. Son visage se plisse de mille rides, il fait des gestes légers avec le poignet :',
        zh: '他迟疑了一下，神色局促地望着她，随后笑了起来。他满脸挤出千百道皱纹，手腕轻轻摆动着比划道：'
      },
      {
        id: 'ln-2b-p72',
        type: 'paragraph',
        num: '§ 56',
        fr: '— Ça l’a vexée. On dit ça comme ça ; on dit : pauvre fille. C’est sans intention.',
        zh: '「这话惹她生气了。人也就是随口这么一说；随口说声：可怜的姑娘。并没有什么恶意。」'
      },
      {
        id: 'ln-2b-p73',
        type: 'paragraph',
        num: '§ 57',
        fr: 'Mais elle lui tourne le dos et s’en va derrière le comptoir : elle est vraiment offensée. Il rit encore :',
        zh: '可她一扭身背对着他，径直走回柜台后面去了：她是真恼了。他又干笑了几声：'
      },
      {
        id: 'ln-2b-p74',
        type: 'paragraph',
        num: '§ 58',
        fr: '— Ha ! Ha ! Ça m’a échappé, dites donc. On est fâché ? Elle est fâchée, dit-il en s’adressant vaguement à moi.',
        zh: '「哈哈！我这真是顺嘴溜出来的，您说说看。生气啦？她生气了，」他似是而非地朝着我这边搭话道。'
      },
      {
        id: 'ln-2b-p75',
        type: 'paragraph',
        num: '§ 59',
        fr: 'Je détourne la tête. Il soulève un peu son verre, mais il ne songe pas à boire : il cligne des yeux d’un air surpris et intimidé ; on dirait qu’il cherche à se rappeler quelque chose. La bonne s’est assise à la caisse ; elle prend un ouvrage. Tout est revenu au silence : mais ce n’est plus le même silence. Voilà la pluie : elle frappe légèrement les vitres dépolies ; s’il y a encore dans les rues des enfants déguisés, elle va ramollir et barbouiller leurs masques de carton.',
        zh: '我把头扭开。他把酒杯稍稍端起一点，却根本没想喝：他眨巴着眼睛，神情既惊讶又胆怯，看样子像是在竭力回想什么事情。女招待坐回收银台前，拿起一件针线活。一切重归寂静：但这已经不是先前那种寂静了。雨下来了：雨点轻轻敲打着磨砂玻璃；要是街上还有乔装打扮的孩子，这场雨准会把他们的硬纸板面具淋软、洇得一塌糊涂。'
      },
      {
        id: 'ln-2b-p76',
        type: 'paragraph',
        num: '§ 60',
        fr: 'La bonne allume les lampes : il est à peine deux heures, mais le ciel est tout noir, elle n’y voit plus assez pour coudre. Douce lumière ; les gens sont dans les maisons, ils ont allumé aussi, sans doute. Ils lisent, ils regardent le ciel par la fenêtre. Pour eux... c’est autre chose. Ils ont vieilli autrement. Ils vivent au milieu des legs, des cadeaux et chacun de leurs meubles est un souvenir. Pendulettes, médailles, portraits, coquillages, presse-papiers, paravents, châles. Ils ont des armoires pleines de bouteilles, d’étoffes, de vieux vêtements, de journaux ; ils ont tout gardé. Le passé, c’est un luxe de propriétaire.',
        zh: '女招待点亮了灯：才刚下午两点钟，天色却已经黑透了，她光线不够，没法再缝针线。灯光柔和；人们都待在各自的屋宅里，想必也都亮起了灯。他们读着书，隔着窗子望望天色。对他们来说……那是另一回事。他们变老的方式截然不同。他们生活在遗产与馈赠中间，家里的每一件家具都是一段回忆。小座钟、纪念章、肖像画、海螺壳、镇纸、屏风、披肩。他们的大衣柜里塞满了瓶瓶罐罐、布料、旧衣裳和老报纸；他们把一切都留存了下来。**过去，是有产者的奢侈品。**'
      },
      {
        id: 'ln-2b-p77',
        type: 'paragraph',
        num: '§ 61',
        fr: 'Où donc conserverais-je le mien ? On ne met pas son passé dans sa poche ; il faut avoir une maison pour l’y ranger. Je ne possède que mon corps ; un homme tout seul, avec son seul corps, ne peut pas arrêter les souvenirs ; ils lui passent au travers. Je ne devrais pas me plaindre : je n’ai voulu qu’être libre.',
        zh: '那么我又能把自己的过去存放在哪儿呢？人总不能把过去揣在衣兜里；必须有一幢房子，才能把它妥帖安放进去。我除了这具肉体之外一无所有；一个孤身独处、只拥有自己一具肉体的人，是留不住任何回忆的；回忆径直从他身上穿流而过。我不该抱怨：我当初所求的，本就是自由。'
      },
      {
        id: 'ln-2b-p78',
        type: 'paragraph',
        num: '§ 62',
        fr: 'Le petit homme s’agite et soupire. Il s’est pelotonné dans son manteau, mais de temps en temps il se redresse et prend un air humain. Lui non plus, il n’a pas de passé. En cherchant bien, on trouverait sans doute, chez des cousins qui ne le fréquentent plus, une photographie qui le représente à une noce, avec un col cassé, une chemise à plastron et une dure moustache de jeune homme. De moi, je crois bien qu’il ne reste même pas ça.',
        zh: '那个小个子男人坐立不安，叹了口气。他蜷缩在大衣里，却不时挺直腰板，装出一副体面人的神气。他也一样，没有过去。要是仔细搜寻一番，在那些早已不再同他走动的堂表亲戚家里，或许还能翻出一张他在某场婚礼上拍的老照片：戴着折角硬领，穿着硬胸衬礼服衬衫，唇上留着年轻小伙子硬挺的八字胡。至于我，只怕世上连这么一张照片也没留下。'
      },
      {
        id: 'ln-2b-p79',
        type: 'paragraph',
        num: '§ 63',
        fr: 'Le voilà encore qui me regarde. Cette fois il va me parler, je me sens tout raide. Ce n’est pas de la sympathie qu’il y a entre nous : nous sommes pareils, voilà. Il est seul comme moi, mais plus enfoncé que moi dans la solitude. Il doit attendre sa Nausée ou quelque chose de ce genre. Il y a donc à présent des gens qui me reconnaissent, qui pensent, après m’avoir dévisagé : « Celui-là est des nôtres. » Eh bien ? Que veut-il ? Il doit bien savoir que nous ne pouvons rien l’un pour l’autre. Les familles sont dans leurs maisons, au milieu de leurs souvenirs. Et nous voici, deux épaves sans mémoire. S’il se levait tout d’un coup, s’il m’adressait la parole, je sauterais en l’air.',
        zh: '他又在盯着我看了。这一回他准要跟我搭话了，我浑身僵直发紧。我们两人之间并没有什么同病相怜的温情：我们只是同一类人，仅此而已。他和我一样孤身一人，只是比我陷进孤独里更深。他想必也在等待他的「恶心」，或者诸如此类的发作。这么说，如今已经有能一眼认出我来的人了，他们在上下打量过我的脸之后，心里会想：「这家伙是我们一伙的。」那又怎样？他想干什么？他心里该明白，我们谁也帮不了谁半分。有家有室的人们待在各自的宅院里，被回忆簇拥着。而我们两个就在这儿，两块没有记忆的漂流残骸。要是他冷不防站起身来跟我说话，我准会吓得从椅子上跳起来。'
      },
      {
        id: 'ln-2b-p80',
        type: 'paragraph',
        num: '§ 64',
        fr: 'La porte s’ouvre avec fracas : c’est le docteur Rogé.',
        zh: '店门轰隆一声被猛地推开：是罗热医生。'
      },
      {
        id: 'ln-2b-p81',
        type: 'paragraph',
        num: '§ 65',
        fr: '— Bonjour, tout le monde.',
        zh: '「日安，各位。」'
      },
      {
        id: 'ln-2b-p82',
        type: 'paragraph',
        num: '§ 66',
        fr: 'Il entre, farouche et soupçonneux en flageolant un peu sur ses longues jambes, qui peuvent à peine supporter son torse. Je le vois souvent, le dimanche, à la brasserie Vézelize, mais il ne me connaît pas. Il est bâti comme les anciens moniteurs de Joinville : des bras comme des cuisses, cent dix de tour de poitrine et ça ne tient pas debout.',
        zh: '他走了进来，神情凶悍多疑，两条长腿勉强撑着魁梧的上身，走起路来微微打晃。星期天我常在韦泽利兹啤酒馆见到他，但他并不认识我。他的体格活像当年[茹安维尔的老体操教官]{#g-ln-2b-11}：两条胳膊粗得像大腿，胸围足有一百一十公分，偏偏双腿站都站不稳。',
        glosses: [
          {
            id: 'g-ln-2b-11',
            anchor: '茹安维尔的老体操教官',
            content:
              '指茹安维尔军事体操师范学校（École normale militaire de gymnastique de Joinville），1852 年创立于巴黎东郊茹安维尔勒蓬（Joinville-le-Pont）的野雉棱堡，是法国陆军培养全军体育与击剑教官并主导第三共和国中小学体育训练的最高大本营。一战前的传统「茹安维尔体操法」偏重双杠、吊环、爬绳与举重等上肢器械力量训练，教官多练就胸廓宽阔、双臂粗壮如大腿的魁梧躯干，步入老年后常形成上身沉重而下肢纤弱不稳的体态。'
          }
        ]
      },
      {
        id: 'ln-2b-p83',
        type: 'paragraph',
        num: '§ 67',
        fr: '— Jeanne, ma petite Jeanne.',
        zh: '「让娜，我的小让娜。」'
      },
      {
        id: 'ln-2b-p84',
        type: 'paragraph',
        num: '§ 68',
        fr: 'Il trottine jusqu’au portemanteau pour accrocher à la patère son large chapeau de feutre. La bonne a plié son ouvrage et vient sans hâte, en dormant, extraire le docteur de son imperméable.',
        zh: '他迈着小碎步挪到衣帽架前，把宽檐毡帽挂到挂钩上。女招待折好手里的针线活，不慌不忙地像梦游一般走过来，把医生从雨衣里剥了出来。'
      },
      {
        id: 'ln-2b-p85',
        type: 'paragraph',
        num: '§ 69',
        fr: '— Qu’est-ce que vous prenez, docteur ?',
        zh: '「您喝点什么，医生？」'
      },
      {
        id: 'ln-2b-p86',
        type: 'paragraph',
        num: '§ 70',
        fr: 'Il la considère gravement. Voilà ce que j’appelle une belle tête d’homme. Usée, creusée, par la vie et les passions. Mais le docteur a compris la vie, dominé ses passions.',
        zh: '他神色庄重地端详着她。这才叫一颗漂亮气派的男子汉头颅。饱经生活与激情的磨砺，沟壑纵横。然而医生早已参透了人生，驾驭了自己的激情。'
      },
      {
        id: 'ln-2b-p87',
        type: 'paragraph',
        num: '§ 71',
        fr: '— Je ne sais pas du tout ce que je veux, dit-il d’une voix profonde.',
        zh: '「我压根儿不知道自己想喝什么，」他用低沉浑厚的嗓音说道。'
      },
      {
        id: 'ln-2b-p88',
        type: 'paragraph',
        num: '§ 72',
        fr: 'Il s’est laissé tomber sur la banquette en face de moi ; il s’éponge le front. Dès qu’il n’est plus sur ses jambes il se trouve à l’aise. Ses yeux intimident, de gros yeux noirs et impérieux.',
        zh: '他一屁股跌坐在我对面的皮长椅上，擦拭着额头上的汗水。只要不用靠两条腿站着，他立刻就气定神闲了。他的目光逼人，一双硕大漆黑、盛气凌人的眼睛。'
      },
      {
        id: 'ln-2b-p89',
        type: 'paragraph',
        num: '§ 73',
        fr: '— Ça sera... ça sera, ça sera, ça sera — un vieux calva, mon enfant.',
        zh: '「那就来……就来，就来，就来——一杯陈年苹果白兰地吧，孩子。」'
      },
      {
        id: 'ln-2b-p90',
        type: 'paragraph',
        num: '§ 74',
        fr: 'La bonne, sans faire un mouvement, contemple cette énorme face ravinée. Elle est songeuse. Le petit bonhomme a levé la tête avec un sourire délivré. Et c’est vrai : ce colosse nous a délivrés. Il y avait ici quelque chose d’horrible qui allait nous prendre. Je respire avec force : à présent, on est entre hommes.',
        zh: '女招待一动不动，凝视着那张沟壑纵横的巨脸，陷入了沉思。小老头儿抬起头来，脸上露出了如释重负的笑容。确实如此：这尊庞然大物解救了我们。刚才这屋里正有什么可怕的东西眼看就要攫住我们了。我深深吸了一口气：现在，我们总算回到正常人间了。'
      },
      {
        id: 'ln-2b-p91',
        type: 'paragraph',
        num: '§ 75',
        fr: '— Alors, ça vient, mon calvados ?',
        zh: '「怎么着，我的卡尔瓦多斯苹果白兰地到底来不来呀？」'
      },
      {
        id: 'ln-2b-p92',
        type: 'paragraph',
        num: '§ 76',
        fr: 'La bonne sursaute et s’en va. Il a étendu ses gros bras et pris la table à pleins bords. M. Achille est tout joyeux ; il voudrait attirer l’attention du docteur. Mais il a beau balancer ses jambes et sauter sur la banquette, il est si menu qu’il ne fait pas de bruit.',
        zh: '女招待猛地回神，转身走开了。医生伸开两条粗壮的手臂，双手一把扣住桌子两侧边缘。阿希尔先生欢喜得不得了；他很想引起医生的注意。可任凭他怎么晃荡双腿、在长椅上颠动身子，他实在太瘦小了，连半点声响都弄不出来。'
      },
      {
        id: 'ln-2b-p93',
        type: 'paragraph',
        num: '§ 77',
        fr: 'La bonne apporte le calvados. D’un mouvement de tête, elle indique au docteur son voisin. Le docteur Rogé fait pivoter son buste avec lenteur : il ne peut pas remuer le cou.',
        zh: '女招待端来了苹果白兰地。她偏了偏头，向医生示意坐在他旁边的那位邻座。罗热医生缓慢地把整个上半身转了过去：他的脖子已经转不动了。'
      },
      {
        id: 'ln-2b-p94',
        type: 'paragraph',
        num: '§ 78',
        fr: '— Tiens, c’est toi, vieille saleté, crie-t-il, tu n’es donc pas mort ?',
        zh: '「哟，原来是你呀，老混球！」他大声嚷道，「你还没死呐？」'
      },
      {
        id: 'ln-2b-p95',
        type: 'paragraph',
        num: '§ 79',
        fr: 'Il s’adresse à la bonne :',
        zh: '他转头对女招待说：'
      },
      {
        id: 'ln-2b-p96',
        type: 'paragraph',
        num: '§ 80',
        fr: '— Vous acceptez ça chez vous ?',
        zh: '「你们店里连这种货色也放进来？」'
      },
      {
        id: 'ln-2b-p97',
        type: 'paragraph',
        num: '§ 81',
        fr: 'Il regarde le petit homme, de ses yeux féroces. Un regard direct, qui remet les choses en place. Il explique :',
        zh: '他用那双凶悍的眼睛瞪着小个子男人。一道直截了当的目光，一下子让万事万物各归其位。他解释道：'
      },
      {
        id: 'ln-2b-p98',
        type: 'paragraph',
        num: '§ 82',
        fr: '— C’est un vieux toqué, voilà ce que c’est.',
        zh: '「这就是个老疯子，没别的。」'
      },
      {
        id: 'ln-2b-p99',
        type: 'paragraph',
        num: '§ 83',
        fr: 'Il ne se donne même pas la peine de montrer qu’il plaisante. Il sait que le vieux toqué ne se fâchera pas, qu’il va sourire. Et ça y est : l’autre sourit avec humilité. Un vieux toqué : il se détend, il se sent protégé contre lui-même ; il ne lui arrivera rien aujourd’hui. Le plus fort, c’est que je suis rassuré moi aussi. Un vieux toqué : c’était donc ça, ce n’était que ça.',
        zh: '他甚至都懒得装出开玩笑的样子。他笃定这个老疯子绝不会动怒，反而会赔笑脸。果然不出所料：对方谦卑地笑了。一个老疯子：他浑身松弛下来，觉得有人替他抵挡住了他自己；今天他不会出任何乱子了。最绝的是，居然连我也跟着安下心来。一个老疯子：原来如此，不过就是这么回事罢了。'
      },
      {
        id: 'ln-2b-p100',
        type: 'paragraph',
        num: '§ 84',
        fr: 'Le docteur rit, il me lance un coup d’œil engageant et complice : à cause de ma taille sans doute — et puis j’ai une chemise propre — il veut bien m’associer à sa plaisanterie.',
        zh: '医生哈哈大笑，朝我投来一记热络而心照不宣的眼色：多半是看在我的个头份上——外加我还穿了一件干净衬衫——他很乐意拉我入伙，共享他的打趣。'
      },
      {
        id: 'ln-2b-p101',
        type: 'paragraph',
        num: '§ 85',
        fr: 'Je ne ris pas, je ne réponds pas à ses avances : alors, sans cesser de rire, il essaie sur moi le feu terrible de ses prunelles. Nous nous considérons en silence pendant quelques secondes ; il me toise en faisant le myope, il me classe. Dans la catégorie des toqués ? Dans celle des voyous ?',
        zh: '我没有笑，也没有理睬他的示好：于是，他脸上笑容不减，却把瞳仁里那股骇人的烈焰调过来在我身上试探。我们默默对视了几秒钟；他眯起眼睛装出近视眼的架势上下打量我，在心里给我归类。是归入疯子那一档？还是流氓无赖那一档？'
      },
      {
        id: 'ln-2b-p102',
        type: 'paragraph',
        num: '§ 86',
        fr: 'C’est tout de même lui qui détourne la tête : un petit dégonflage devant un type seul, sans importance sociale, ça ne vaut pas la peine d’en parler, ça s’oublie tout de suite. Il roule une cigarette et l’allume, puis il reste immobile avec des yeux fixes et durs à la manière des vieillards.',
        zh: '终究还是他先把头扭开了：在一个孤身独处、毫无社会地位可言的家伙面前稍微泄一点气，根本不值一提，转眼就能忘个干净。他卷了一支烟点上，随后纹丝不动地坐着，两眼像老年人那样僵直而冷硬。'
      },
      {
        id: 'ln-2b-p103',
        type: 'paragraph',
        num: '§ 87',
        fr: 'Les belles rides ; il les a toutes : les barres transversales du front, les pattes d’oie, les plis amers de chaque côté de la bouche, sans compter les cordes jaunes qui pendent sous son menton. Voilà un homme qui a de la chance : du plus loin qu’on le voit, on se dit qu’il a dû souffrir et que c’est quelqu’un qui a vécu. Il mérite son visage d’ailleurs, car il ne s’est pas un instant mépris sur la façon de retenir et d’utiliser son passé : il l’a empaillé, tout simplement, il en fait de l’expérience à l’usage des femmes et des jeunes gens.',
        zh: '多漂亮的皱纹啊；各种名目的皱纹他脸上应有尽有：额头上一道道横纹、眼角的鱼尾纹、嘴角两侧苦涩的法令纹，更别提下巴底下垂着的那几根蜡黄的肉筋了。这真是个走运的男人：人们老远一瞧见他，就会在心里说，这人准是受过不少苦，是个有阅历的过来人。话说回来，他也配得上这张脸，因为对于该如何留住并利用自己的过去，他从没有过片刻误判：说白了，他把自己的过去剥皮塞草做成了标本，拿来熬制成专供女人和年轻人服用的「人生经验」。'
      },
      {
        id: 'ln-2b-p104',
        type: 'paragraph',
        num: '§ 88',
        fr: 'M. Achille est heureux comme il n’a pas dû l’être de longtemps. Il bée d’admiration ; il boit son Byrrh à petites gorgées en gonflant ses joues. Eh bien, le docteur a su le prendre ! Ce n’est pas le docteur qui se laisserait fasciner par un vieux toqué sur le point d’avoir sa crise ; une bonne bourrade, quelques mots brusques et qui fouettent, voilà ce qu’il leur faut. Le docteur a de l’expérience. C’est un professionnel de l’expérience : les médecins, les prêtres, les magistrats et les officiers connaissent l’homme comme s’ils l’avaient fait.',
        zh: '阿希尔先生快活极了，他想必好久都没这么快活过了。他钦佩得张大了嘴，鼓起腮帮子一小口一小口地啜饮着毕尔开胃酒。瞧瞧，医生多懂得怎么拿捏他！医生才不会被一个眼看就要犯病的老疯子迷住心窍呢；重重推搡一把，甩过去几句鞭子般抽人的粗话，对付这种人就得用这副猛药。医生是有经验的人。他是[经验的职业人士]{#g-ln-2b-12}：医生、神父、法官和军官对「人」了如指掌，简直就像人是他们亲手造出来的一样。',
        glosses: [
          {
            id: 'g-ln-2b-12',
            anchor: '经验的职业人士',
            content:
              '在法兰西第三共和国的资产阶级社会秩序与道德家（moralistes）话语传统中，医生、神父、司法官与军官共同构成了外省市镇的四大「名流权威（les notables）」。他们凭借职业身份垄断了对「人性（l’homme）」与大写「经验（l’Expérience）」的评判权，习惯将个体陌生的生存危机或精神震颤归类为既有常识框架下的普通「病例 / 个案（un cas）」与格言警句。'
          }
        ]
      },
      {
        id: 'ln-2b-p105',
        type: 'paragraph',
        num: '§ 89',
        fr: 'J’ai honte pour M. Achille. Nous sommes du même bord, nous devrions faire bloc contre eux. Mais il m’a lâché, il est passé de leur côté : il y croit honnêtement, lui, à l’Expérience. Pas à la sienne, ni à la mienne. À celle du docteur Rogé. Tout à l’heure M. Achille se sentait drôle, il avait l’impression d’être tout seul ; à présent il sait qu’il y en a eu d’autres dans son genre, beaucoup d’autres : le docteur Rogé les a rencontrés, il pourrait raconter à M. Achille l’histoire de chacun d’eux et lui dire comment elle a fini. M. Achille est un cas, tout simplement, et qui se laisse aisément ramener à quelques notions communes.',
        zh: '我真替阿希尔先生感到害臊。我们明明是一条船上的人，本该抱成一团共同对抗他们才对。可他却抛下我，投奔到他们那边去了：他自己是真心诚意地相信那套大写「经验」的。不是相信他自己的经验，也不是相信我的经验，而是相信罗热医生的经验。就在刚才，阿希尔先生还觉得浑身不对劲，觉得自己孤零零地被抛在世上；如今他却知道了，世上早就有过许多跟他同类的家伙，多得很呢：罗热医生全都见识过，大可以把他们每一个人的来龙去脉讲给阿希尔先生听，还能告诉他那些人最后都是什么下场。阿希尔先生无非就是一个病例，轻而易举便能归结为几条老生常谈的常识概念。'
      },
      {
        id: 'ln-2b-p106',
        type: 'paragraph',
        num: '§ 90',
        fr: 'Comme je voudrais lui dire qu’on le trompe, qu’il fait le jeu des importants. Des professionnels de l’expérience ? Ils ont traîné leur vie dans l’engourdissement et le demi-sommeil, ils se sont mariés précipitamment, par impatience, et ils ont fait des enfants au hasard. Ils ont rencontré les autres hommes dans les cafés, aux mariages, aux enterrements. De temps en temps, pris dans un remous, ils se sont débattus sans comprendre ce qui leur arrivait. Tout ce qui s’est passé autour d’eux a commencé et s’est achevé hors de leur vue ; de longues formes obscures, des événements qui venaient de loin les ont frôlés rapidement et, quand ils ont voulu regarder, tout était fini déjà. Et puis, vers les quarante ans, ils baptisent leurs petites obstinations et quelques proverbes du nom d’expérience, ils commencent à faire les distributeurs automatiques : deux sous dans la fente de gauche et voilà des anecdotes enveloppées de papier d’argent ; deux sous dans la fente de droite et l’on reçoit de précieux conseils qui collent aux dents comme des caramels mous. Moi aussi, à ce compte, je pourrais me faire inviter chez les gens et ils se diraient entre eux que je suis un grand voyageur devant l’Éternel. Oui : les musulmans pissent accroupis ; les sages-femmes hindoues utilisent, en guise d’ergotine, le verre pilé dans la bouse de vache ; à Bornéo, quand une fille a ses règles, elle passe trois jours et trois nuits sur le toit de sa maison. J’ai vu à Venise des enterrements en gondole, à Séville les fêtes de la Semaine sainte, j’ai vu la Passion d’Oberammergau. Naturellement, tout cela n’est qu’un maigre échantillon de mon savoir : je pourrais me renverser sur une chaise et commencer avec amusement :',
        zh: '我多想告诉他，别人是在哄骗他，他正中了那些大人物的下怀。什么经验的职业人士？他们一辈子都在麻木与半睡半醒中混日子，因为耐不住性子便仓促结婚，随随便便生下一群孩子。他们在咖啡馆里、婚礼上、葬礼上同旁人打交道。偶尔被卷进一股漩涡，他们胡乱挣扎一通，压根儿弄不明白自己遭遇了什么。他们周遭发生的一切，从开端到收场全都落在他们的视野之外；一些狭长幽暗的形体、一些从远方袭来的事件同他们擦身而过，等他们想要定睛细看时，一切早已尘埃落定。随后，一到四十岁上下，他们便把自己的那点小固执外加几句俗谚命名为「经验」，开始扮起自动售货机来：往左边的投币口塞进两个苏，便吐出几则锡纸包着的奇闻轶事；往右边的投币口塞进两个苏，便掉出几条像软太妃糖一样粘牙的宝贵忠告。照这么算的话，我也大可以去别人家里做座上宾，让他们在私底下交头接耳，夸我是[永恒主面前了不起的大旅行家]{#g-ln-2b-13}。可不是嘛：穆斯林撒尿是蹲着的；印度接生婆用牛粪拌碎玻璃渣来充当麦角碱催产止血；在婆罗洲，姑娘来月经时要在自家屋顶上待满三天三夜。我在威尼斯见过乘贡多拉出殡的葬礼，在塞维利亚见过圣周庆典，我还看过[上阿默高的受难剧]{#g-ln-2b-14}。当然啦，这一切不过是我满腹见闻的一点微末样品罢了：我尽可以往椅背上一仰，饶有兴味地开讲：',
        glosses: [
          {
            id: 'g-ln-2b-13',
            anchor: '永恒主面前了不起的大旅行家',
            content:
              '化用法语《圣经》中《创世记》第 10 章第 9 节称颂宁录（Nemrod）的著名经文：「宁录在永恒主面前是个英勇的猎户（un vaillant chasseur devant l’Éternel）」。近代法语口语与沙龙谈吐常将「永恒主面前了不起的……（un grand ... devant l’Éternel）」用作半带夸张与调侃的恭维套语。下文提及的「麦角碱（ergotine）」则是法国药剂师博让（Joseph Bonjean）于 1842 年提纯的麦角生物碱制剂，当时广泛用于西医产科以促进子宫收缩与产后止血。'
          },
          {
            id: 'g-ln-2b-14',
            anchor: '上阿默高的受难剧',
            content:
              '德国巴伐利亚阿尔卑斯山区上阿默高村（Oberammergau）著名的露天耶稣受难剧（Oberammergauer Passionsspiele）。1633 年三十年战争鼠疫肆虐期间，该村村民立誓若瘟疫止息便每隔十年上演一次基督受难史诗，1634 年五旬节首次公演并延续至今，由全村数千名居民业余参演。至两次世界大战之间（尤其是 1922 年与 1930 年两届演出），它已与威尼斯贡多拉葬礼、西班牙塞维利亚圣周（Semaine sainte）悔罪游行并列为欧美有闲阶层猎奇观光的经典文化名胜。'
          }
        ]
      },
      {
        id: 'ln-2b-p107',
        type: 'paragraph',
        num: '§ 91',
        fr: '« Connaissez-vous Jihlava, chère madame ? C’est une curieuse petite ville de Moravie où j’ai séjourné en 1924... »',
        zh: '「亲爱的夫人，您知道[伊赫拉瓦]{#g-ln-2b-15}吗？那是摩拉维亚一座古怪的小城，一九二四年我曾在那儿小住过一阵……」',
        glosses: [
          {
            id: 'g-ln-2b-15',
            anchor: '伊赫拉瓦',
            content:
              '伊赫拉瓦（Jihlava，德语旧称伊格劳，Iglau），位于波希米亚与摩拉维亚交界处的中欧历史名城，中世纪以银矿开采与呢绒织造闻名（作曲家古斯塔夫·马勒曾在此度过童年）。一战后奥匈帝国解体，该城并入 1918 年成立的捷克斯洛伐克第一共和国并正式推行捷克语地名「Jihlava」；对二十世纪二三十年代的法国听众而言，这一陌生拗口的新地名恰是旅行者在社交沙龙中夸耀中欧见闻的绝佳谈资。'
          }
        ]
      },
      {
        id: 'ln-2b-p108',
        type: 'paragraph',
        num: '§ 92',
        fr: 'Et le président du tribunal qui a vu tant de cas prendrait la parole à la fin de mon histoire :',
        zh: '等我的故事讲完，那位见多识广、审过无数案子的法院院长便会接过话头：'
      },
      {
        id: 'ln-2b-p109',
        type: 'paragraph',
        num: '§ 93',
        fr: '« Comme c’est vrai, cher monsieur, comme c’est humain. J’ai vu un cas semblable au début de ma carrière. C’était en 1902. J’étais juge suppléant à Limoges... »',
        zh: '「太真实了，亲爱的先生，太富有人性了。我刚入行那会儿也遇见过一桩类似的案子。那是一九〇二年，当时我在利摩日当候补法官……」'
      },
      {
        id: 'ln-2b-p110',
        type: 'paragraph',
        num: '§ 94',
        fr: 'Seulement voilà, on m’a trop embêté avec ça dans ma jeunesse. Je n’étais pourtant pas d’une famille de professionnels. Mais il y a aussi des amateurs. Ce sont les secrétaires, les employés, les commerçants, ceux qui écoutent les autres au café : ils se sentent gonflés, aux approches de la quarantaine, d’une expérience qu’ils ne peuvent pas écouler au-dehors. Heureusement ils ont fait des enfants et ils les obligent à la consommer sur place. Ils voudraient nous faire croire que leur passé n’est pas perdu, que leurs souvenirs se sont condensés, moelleusement convertis en Sagesse. Commode passé ! Passé de poche, petit livre doré plein de belles maximes. « Croyez-moi, je vous parle d’expérience, tout ce que je sais, je le tiens de la vie. » Est-ce que la Vie se serait chargée de penser pour eux ? Ils expliquent le neuf par l’ancien — et l’ancien, ils l’ont expliqué par des événements plus anciens encore, comme ces historiens qui font de Lénine un Robespierre russe et de Robespierre un Cromwell français : au bout du compte, ils n’ont jamais rien compris du tout... Derrière leur importance, on devine une paresse morose : ils voient défiler des apparences, ils bâillent, ils pensent qu’il n’y a rien de nouveau sous les cieux. « Un vieux toqué » — et le docteur Rogé songeait vaguement à d’autres vieux toqués dont il ne se rappelle aucun en particulier. À présent, rien de ce que fera M. Achille ne saurait nous surprendre : puisque c’est un vieux toqué !',
        zh: '只可惜，我年轻时被这套把戏烦透了。我倒并非出身于什么经验职业人士的家庭。可世上还有一批业余票友呢。那就是秘书、职员、商人，以及在咖啡馆里竖着耳朵听别人高谈阔论的家伙：年近四十的时候，他们觉得自己一肚子经验鼓胀得发慌，偏又没法往外倾销。幸好他们生了孩子，便强迫儿女就地消化掉。他们巴不得让我们相信，他们的过去并没有白白流失，他们的回忆已经浓缩凝练，温润绵软地转化成了大写的「智慧」。多趁手的过去啊！袖珍本的过去，一本印满漂亮格言的烫金小册子。「相信我，我这可是经验之谈，我所懂得的一切，全都是从生活里学来的。」莫非大写的「生活」还会代劳替他们思考不成？他们拿旧事物去解释新事物——至于旧事物，他们当年又是拿更古老的事件去解释的，活像那些历史学家，[把列宁说成俄国的罗伯斯庇尔，又把罗伯斯庇尔说成法国的克伦威尔]{#g-ln-2b-16}：归根结底，他们从头到尾就什么也没弄懂过……在他们那副煞有介事的派头背后，不难猜出一种阴郁的懒惰：他们眼看着表象走马灯似的掠过，打着哈欠，心想天下本无新事。「一个老疯子」——罗热医生说这话时，脑子里只是模模糊糊地泛起其他一些老疯子的影子，却连其中任何一个的具体模样都记不真切。事到如今，无论阿希尔先生再做出什么举动，都休想让我们感到惊奇了：既然他是个老疯子嘛！',
        glosses: [
          {
            id: 'g-ln-2b-16',
            anchor: '把列宁说成俄国的罗伯斯庇尔，又把罗伯斯庇尔说成法国的克伦威尔',
            content:
              '十九至二十世纪初法国历史学界盛行的历史类比套路：复辟王朝与七月王朝时期的自由派史学家（如基佐、泰纳）常将法国大革命雅各宾专政领袖罗伯斯庇尔比作十七世纪英国清教徒革命护国公奥利弗·克伦威尔；俄国十月革命后，索邦大学法国大革命史讲席教授阿尔贝·马蒂耶（Albert Mathiez，1874—1932）又专门出版《布尔什维克主义与雅各宾主义》（Le Bolchevisme et le Jacobinisme，1920），将列宁直接诠释为「俄国的罗伯斯庇尔」。'
          }
        ]
      },
      {
        id: 'ln-2b-p111',
        type: 'paragraph',
        num: '§ 95',
        fr: 'Ce n’est pas un vieux toqué : il a peur. De quoi a-t-il peur ? Quand on veut comprendre une chose, on se place en face d’elle, tout seul, sans secours ; tout le passé du monde ne pourrait servir de rien. Et puis elle disparaît et ce qu’on a compris disparaît avec elle.',
        zh: '他才不是什么老疯子：他是在害怕。他害怕什么呢？当一个人想要理解某样事物时，他就得孤身一人、毫无依傍地站到它面前去；全世界所有的过去加在一起也帮不上半点忙。随后，那事物消失了，而人所理解到的东西也随之烟消云散。'
      },
      {
        id: 'ln-2b-p112',
        type: 'paragraph',
        num: '§ 96',
        fr: 'Les idées générales, c’est plus flatteur. Et puis les professionnels et même les amateurs finissent toujours par avoir raison. Leur sagesse recommande de faire le moins de bruit possible, de vivre le moins possible, de se laisser oublier. Leurs meilleures histoires sont celles d’imprudents, d’originaux qui ont été châtiés. Eh bien, oui : c’est ainsi que ça se passe et personne ne dira le contraire. Peut-être M. Achille n’a-t-il pas la conscience très tranquille. Il se dit peut-être qu’il n’en serait pas là s’il avait écouté les conseils de son père, de sa sœur aînée. Le docteur a le droit de parler : il n’a pas manqué sa vie ; il a su se rendre utile. Il se dresse, calme et puissant, au-dessus de cette petite épave ; c’est un roc.',
        zh: '笼统的普遍观念总是更讨人欢心。更何况，无论职业行家还是业余票友，到头来总归是他们有理。他们的处世智慧劝诫人们尽量少弄出声响，尽量少活上几分，最好让人彻底把你忘掉。他们最拿手的好故事，讲的全是那些不知轻重的冒失鬼和怪人如何遭到了惩罚。好吧，没错：世道确实就是这么运转的，谁也驳不倒。说不定阿希尔先生自己心里也不怎么踏实。他心想，当初要是听从了父亲和大姐的忠告，今天或许就不至于落到这步田地。医生是有资格开口教训人的：他没有糟蹋自己的一生；他懂得如何让自己成为一个有用的人。他沉稳而强悍地耸立在这块渺小的漂流残骸上方；他是一座磐石。'
      },
      {
        id: 'ln-2b-p113',
        type: 'paragraph',
        num: '§ 97',
        fr: 'Le docteur Rogé a bu son calvados. Son grand corps se tasse et ses paupières tombent lourdement. Pour la première fois, je vois son visage sans les yeux : on dirait un masque de carton, comme ceux qu’on vend aujourd’hui dans les boutiques. Ses joues ont une affreuse couleur rose... La vérité m’apparaît brusquement : cet homme va bientôt mourir. Il le sait sûrement ; il suffit qu’il se soit regardé dans une glace : il ressemble chaque jour un peu plus au cadavre qu’il sera. Voilà ce que c’est que leur expérience, voilà pourquoi je me suis dit, si souvent, qu’elle sent la mort : c’est leur dernière défense. Le docteur voudrait bien y croire, il voudrait se masquer l’insoutenable réalité : qu’il est seul, sans acquis, sans passé, avec une intelligence qui s’empâte, un corps qui se défait. Alors il a bien construit, bien aménagé, bien capitonné son petit délire de compensation : il se dit qu’il progresse. Il a des trous de pensée, des moments où ça tourne à vide dans sa tête ? C’est que son jugement n’a plus la précipitation de la jeunesse. Il ne comprend plus ce qu’il lit dans les livres ? C’est qu’il est si loin des livres, à présent. Il ne peut plus faire l’amour ? Mais il l’a fait. Avoir fait l’amour, c’est beaucoup mieux que de le faire encore : avec le recul on juge, on compare et réfléchit. Et ce terrible visage de cadavre, pour en pouvoir supporter la vue dans les miroirs, il s’efforce de croire que les leçons de l’expérience s’y sont gravées.',
        zh: '罗热医生喝完了他的苹果白兰地。他庞大的身躯往下一塌，眼皮沉甸甸地耷拉下来。我头一回看见他那张隐去了双眼的脸：活像一副硬纸板面具，就像今天各家铺子里卖的那种假面。他的双颊泛着一种骇人的粉红色……真相猛然间呈现在我眼前：**这个人不久就要死了。**他自己肯定心知肚明；只要他照过一次镜子就够了：他一天比一天更像他即将变成的那具死尸。原来他们所谓的经验就是这么一回事，怪不得我老早就常常在心里说，那套经验散发着一股死尸味：那是他们最后一道防线。医生巴不得能相信这套经验，巴不得用它掩盖那不堪承受的真相：他孤身一人，毫无积淀，毫无过去，智力日渐迟钝黏滞，肉体正在一点点溃散解体。于是他把自己的小小代偿性妄想精心搭建、妥帖布置、严严实实地衬上软垫：他对自个儿说，他这是在不断精进。他的思维出现了断层空洞，脑子里时不时空转打滑？那是因为他的判断力已经褪去了年轻时的轻率急躁。他再也读不懂书本里的文字了？那是因为他如今早已远远超脱了书本。他再也做不了爱了？可他曾经做过呀。「曾经做过爱」可比「还能继续做爱」强太多了：拉开距离回看，人才能评判、比较、深思熟虑。至于这张可怕的死尸面孔，为了能忍受在镜子里看见它，他便拼命说服自己：上面镌刻着的全是人生经验的教诲。'
      },
      {
        id: 'ln-2b-p114',
        type: 'paragraph',
        num: '§ 98',
        fr: 'Le docteur tourne un peu la tête. Ses paupières s’entrouvrent, il me regarde avec des yeux roses de sommeil. Je lui souris. Je voudrais que ce sourire lui révèle tout ce qu’il essaie de se cacher. C’est ça qui le réveillerait, s’il pouvait se dire : « En voilà un qui sait que je vais crever ! » Mais ses paupières retombent : il s’endort. Je m’en vais, je laisse M. Achille veiller sur son sommeil.',
        zh: '医生把头微微转过来一点。他的眼皮半睁半合，睡意惺忪地用一双泛红的眼睛望着我。我冲他微微一笑。我真希望这抹微笑能把他竭力瞒着自己的一切统统揭穿给他看。倘若他能在心里对自己说一声：「这儿有个人知道我快要死翘翘了！」那才真能把他惊醒过来呢。然而他的眼皮又垂了下去：他睡着了。我起身离去，留下阿希尔先生守护他的睡眠。'
      },
      {
        id: 'ln-2b-p115',
        type: 'paragraph',
        num: '§ 99',
        fr: 'La pluie a cessé, l’air est doux, le ciel roule lentement de belles images noires : c’est plus qu’il n’en faut pour faire le cadre d’un moment parfait ; pour refléter ces images, Anny ferait naître dans nos cœurs de sombres petites marées. Moi, je ne sais pas profiter de l’occasion : je vais au hasard, vide et calme, sous ce ciel inutilisé.',
        zh: '雨已经停了，空气温润柔和，天空中缓缓翻涌着一幅幅美丽的黑色云图：拿来做某一个完美时刻的画框，这真是绰绰有余了；若是安妮在场，为了映照天上的这些图景，她准会在我们两人心底唤起一股股幽暗的小小潮汐。至于我，却不懂得把握良机：在这片闲置无用的天空底下，我空洞而平静，信步漫游。'
      }
    ]
  }
];
