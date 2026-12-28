import type { BookSection } from '../../../types/book';

export const part1bSection: BookSection = {
  id: 'premiere-partie-2',
  roman: 'Première partie II',
  titleOriginal: 'Première partie : L’homme métaphysique et moral, les langues et la pitié naturelle',
  titleZh: '第一部分（下）：自由施为者、语言起源与自然怜悯',
  aiModel: 'Gemini-4-Carbon',
  blocks: [
    {
      id: 'di-p1b-p01',
      type: 'paragraph',
      num: '§ 01',
      fr: 'Je ne vois dans tout animal qu’une machine ingénieuse, à qui la nature a donné des sens pour se remonter elle-même, et pour se garantir, jusqu’à un certain point, de tout ce qui tend à la détruire ou à la déranger. J’aperçois précisément les mêmes choses dans la machine humaine, avec cette différence que la nature seule fait tout dans les opérations de la bête, au lieu que l’homme concourt aux siennes en qualité d’agent libre. L’une choisit ou rejette par instinct, et l’autre par un acte de liberté ; ce qui fait que la bête ne peut s’écarter de la règle qui lui est prescrite, même quand il lui serait avantageux de le faire, et que l’homme s’en écarte souvent à son préjudice. C’est ainsi qu’un pigeon mourrait de faim près d’un bassin rempli des meilleures viandes, et un chat sur des tas de fruits ou de grains, quoique l’un et l’autre pût très-bien se nourrir de l’aliment qu’il dédaigne, s’il s’était avisé d’en essayer ; c’est ainsi que les hommes dissolus se livrent à des excès qui leur causent la fièvre et la mort, parce que l’esprit déprave les sens, et que la volonté parle encore quand la nature se tait.',
      zh: '在一切动物身上，我所看到的不过是[一架精巧的机器]{#g-di-p1b-01}：自然赋予它感官，使它得以自行上紧发条，并在一定程度上防范一切足以毁灭它或扰乱它的事物。在人这架机器身上，我看到的也正是同样的情形，唯一的区别在于：在野兽的一切活动中，单凭自然便包办了一切；而在人自己的活动中，人却以[自由施为者]{#g-di-p1b-02}的身份参与其间。前者凭本能去取舍，后者则凭自由的行动去取舍；因此，野兽即便在偏离既定规则对自己有利时，也绝不能偏离为它规定的规则，而人却常常不惜损害自身也要偏离这一规则。正因如此，鸽子守着装满上好肉食的食盆也会饿死，猫儿卧在成堆的果实或谷粒上也会饿死，尽管它们只要想到去尝一尝自己不屑一顾的食物，原本都大可借以充饥果腹；也正因如此，放荡不羁的人会沉溺于种种招致热病与死亡的纵欲无度之中，因为心智败坏了感官，当自然已经缄默之时，意志却仍在发话。',
      glosses: [
        {
          id: 'g-di-p1b-01',
          anchor: '一架精巧的机器',
          content:
            '勒内·笛卡尔在《谈谈方法》（**Discours de la méthode**，1637）第五部分提出「动物机器论」（**bête-machine**），将动物的感官反应与躯体运动解释为钟表齿轮发条般的自动机械装置（原文 **se remonter elle-même** 本义即钟表「自行上紧发条」）。1747 年（署 1748 年在莱顿匿名印行），法国唯物主义医师朱利安·奥弗雷·德·拉美特利发表《人是机器》（**L’Homme machine**），将笛卡尔的机械论直接推及人类心灵，引发启蒙思想界关于灵魂非物质性与机械唯物论的激烈论争。',
        },
        {
          id: 'g-di-p1b-02',
          anchor: '自由施为者',
          content:
            '法文作 **agent libre**，源出经院哲学与近代早期形而上学中的拉丁术语 **agens liberum**（与受物理必然性或本能驱使的自然施动者 **agens naturale** 相对）。在十八世纪初安东尼·柯林斯、塞缪尔·克拉克与莱布尼茨围绕意志自由与决定论的论战中，该词成为界定道德主体能否独立发起行动的核心范畴。',
        },
      ],
    },
    {
      id: 'di-p1b-p02',
      type: 'paragraph',
      num: '§ 02',
      fr: 'Tout animal a des idées, puisqu’il a des sens ; il combine même ses idées jusqu’à un certain point : et l’homme ne diffère à cet égard de la bête que du plus au moins ; Quelques philosophes ont même avancé qu’il y a plus de différence de tel homme à tel homme, que de tel homme à telle bête. Ce n’est donc pas tant l’entendement qui fait parmi les animaux la distinction spécifique de l’homme, que sa qualité d’agent libre. La nature commande à tout animal, et la bête obéit. L’homme éprouve la même impression, mais il se reconnaît libre d’acquiescer, ou de résister ; et c’est surtout dans la conscience de cette liberté que se montre la spiritualité de son âme : car la physique explique en quelque manière le mécanisme des sens et la formation des idées ; mais dans la puissance de vouloir ou plutôt de choisir, et dans le sentiment de cette puissance on ne trouve que des actes purement spirituels, dont on n’explique rien par les lois de la mécanique.',
      zh: '一切动物既有感官，便都有观念；它甚至能在一定程度上把自己的观念组合起来，人在这方面同野兽的区别不过是程度多寡而已。[有些哲学家甚至断言，某个人与另一个人之间的差别，比某个人与某种野兽之间的差别还要大]{#g-di-p1b-03}。由此可见，在动物之中构成人之种差的，与其说是理智，不如说是他作为自由施为者的特质。自然向一切动物发号施令，野兽便唯命是从。人也受到同样的感触，却意识到自己有顺从或抗拒的自由；而他的灵魂的精神性，尤其就显现在对这种自由的意识之中：因为物理学固然能在某种程度上解释感官的机制与观念的形成，但在意欲的能力——或者更确切地说，选择的能力——之中，以及在对这种能力的感受之中，人们所发现的却纯粹是精神性的活动，单凭力学定律对它是丝毫也解释不了的。',
      glosses: [
        {
          id: 'g-di-p1b-03',
          anchor: '有些哲学家甚至断言，某个人与另一个人之间的差别，比某个人与某种野兽之间的差别还要大',
          content:
            '语出米歇尔·德·蒙田《随笔集》第一卷第四十二章《论我们之间的不平等》（**De l’inégalité qui est entre nous**）：蒙田引申普鲁塔克《兽类亦具理性论》（**Bruta animalia ratione uti**）之说，断言「某人与某人之间的距离，比某人与某兽之间的距离还要大」（法文作 **il y a plus de distance de tel à tel homme qu’il n’y a de tel homme à telle bête**；亦见《随笔集》第二卷第十二章《为雷蒙·塞邦辩护》）。皮埃尔·培尔在《历史批判辞典》「罗拉留斯」（Rorarius）条中亦曾征引此语讨论动物灵魂问题。',
        },
      ],
    },
    {
      id: 'di-p1b-p03',
      type: 'paragraph',
      num: '§ 03',
      fr: 'Mais, quand les difficultés qui environnent toutes ces questions laisseraient quelque lieu de disputer sur cette différence de l’homme et de l’animal, il y a une autre qualité très spécifique qui les distingue, et sur laquelle il ne peut y avoir de contestation ; c’est la faculté de se perfectionner ; faculté qui, à l’aide des circonstances, développe successivement toutes les autres, et réside parmi nous tant dans l’espèce que dans l’individu, au lieu qu’un animal est, au bout de quelques mois, ce qu’il sera toute sa vie, et son espèce, au bout de mille ans, ce qu’elle était la première année de ces mille ans. Pourquoi l’homme seul est-il sujet à devenir imbécile ? N’est-ce point qu’il retourne ainsi dans son état primitif, et que, tandis que la bête, qui n’a rien acquis et qui n’a rien non plus à perdre, reste toujours avec son instinct, l’homme, reperdant par la vieillesse ou d’autres accidents tout ce que sa perfectibilité lui avait fait acquérir, retombe ainsi plus bas que la bête même ? Il serait triste pour nous d’être forcés de convenir que cette faculté distinctive et presque illimitée, est la source de tous les malheurs de l’homme ; que c’est elle qui le tire, à force de temps, de cette condition originaire, dans laquelle il coulerait des jours tranquilles et innocents ; que c’est elle qui, faisant éclore avec les siècles ses lumières et ses erreurs, ses vices et ses vertus, le rend à la longue le tyran de lui-même et de la nature (Note 9) ? Il serait affreux d’être obligés de louer comme un être bienfaisant celui qui le premier suggéra à l’habitant des rives de l’Orénoque l’usage de ces ais qu’il applique sur les tempes de ses enfants, et qui leur assurent du moins une partie de leur imbécillité, et de leur bonheur originel.',
      zh: '不过，纵使围绕着所有这些问题的重重疑难，仍会让人与动物的这一差别留有争辩的余地，却还有另一种把他们区分开来的极为独特的特质，是绝无任何争议可言的：那便是自我完善的能力；这种能力借助外部境遇，相继发展出其余一切能力，并且在我们人类当中，既寓于物种，也寓于个体；反观动物，几个月之后是什么样，终其一生便是什么样，而它的物种在一千年之后，也仍是这一千年头一年时的模样。为什么唯独人会陷入痴愚昏聩？这难道不正是因为他由此退回了自己的原始状态——当野兽既未曾获得什么、也无从失去什么，始终保有其本能之时，人却因年老或其他意外重新丧失了[自我完善能力]{#g-di-p1b-04}曾使他获得的一切，从而跌落得比野兽本身还要低贱吗？倘若我们被迫承认，恰恰是这种独一无二、几乎漫无止境的能力，成了人类一切不幸的根源；正是它假以时日，把人从原本可以安度宁静无辜岁月的原初境况中拽了出来；也正是它随着世代推移，催生出人的智识与谬误、恶习与美德，终究使人沦为他自己与大自然的暴君，那对我们来说该是何等可悲！倘若那个最初教导[奥里诺科河两岸的居民用木板夹在孩儿太阳穴上]{#g-di-p1b-05}的人——那些木板至少为孩子们保住了几分原初的蒙昧与幸福——竟使我们不得不把他当作一位造福众生的恩人来赞颂，那又该是何等可怕！',
      glosses: [
        {
          id: 'g-di-p1b-04',
          anchor: '自我完善能力',
          content:
            '法文作 **perfectibilité**（前句作 **la faculté de se perfectionner**）。1755 年 2 月格林姆曾在私下传抄的《文学通讯》中偶用此词，图尔哥亦在 1750 年未刊手稿中构拟过该词形，但卢梭在本篇论文中首次将 **perfectibilité** 引入公开印行的法语哲学文献，用以指称人类个体与物种在外部境遇激发下脱离原初状态、无限可塑并改变自身诸项潜能的双向禀赋（《法兰西学术院词典》直至 1798 年第五版才正式收录此词）。同段「痴愚昏聩」（**imbécile** / **imbécillité**）在十八世纪法语医学与哲学语境中沿用拉丁语 **imbecillus**（衰弱无力）本义，特指老年失智或脑疾导致的心智机能退化。',
        },
        {
          id: 'g-di-p1b-05',
          anchor: '奥里诺科河两岸的居民用木板夹在孩儿太阳穴上',
          content:
            '史料源出西班牙耶稣会传教士约瑟夫·古米利亚《奥里诺科河志》（**El Orinoco ilustrado**，1741 年马德里初版；布封在 1749 年《自然史》第三卷《论人》中摘译引述其记载），亦见拉孔达明 1745 年《南美洲内地游记》对奥马瓜部族（「扁头人」）的记录：南美洲奥里诺科河与亚马孙河流域若干印第安部族习惯用两块轻木夹板（法文 **ais**）缚住新生儿还未骨化闭合的额骨与太阳穴使颅骨扁平，十八世纪欧洲博物学家曾争论此类人工颅骨变形是否会阻滞脑髓与心智的发育。',
        },
      ],
    },
    {
      id: 'di-p1b-p04',
      type: 'paragraph',
      num: '§ 04',
      fr: 'L’homme sauvage, livré par la nature au seul instinct, ou plutôt dédommagé de celui qui lui manque peut-être, par des facultés capables d’y suppléer d’abord, et de l’élever ensuite fort au-dessus de celle-là, commencera donc par les fonctions purement animales (Note 10). Apercevoir et sentir sera son premier état, qui lui sera commun avec tous les animaux ; vouloir et ne pas vouloir ; désirer et craindre, seront les premières, et presque les seules opérations de son âme, jusqu’à ce que de nouvelles circonstances y causent de nouveaux développements.',
      zh: '野蛮人既被自然交由纯粹的本能去支配——或者更确切地说，即便他或许缺少某种本能，也由那些起初足以弥补这一欠缺、继而又能将他提升到远高于自然之上的能力给予了补偿——他起初便只会从纯粹动物性的机能开始。觉察与感受将是他最初的状态，这是他同一切动物所共有的；要与不要、欲求与畏惧，将是他灵魂最初的、也几乎是仅有的活动，直到新的境遇在其中引起新的发展为止。',
    },
    {
      id: 'di-p1b-p05',
      type: 'paragraph',
      num: '§ 05',
      fr: 'Quoi qu’en disent les moralistes, l’entendement humain doit beaucoup aux passions, qui, d’un commun aveu, lui doivent beaucoup aussi : c’est par leur activité que notre raison se perfectionne ; nous ne cherchons à connaître que parce que nous désirons de jouir ; et il n’est pas possible de concevoir pourquoi celui qui n’aurait ni désirs ni craintes se donnerait la peine de raisonner. Les passions, à leur tour, tirent leur origine de nos besoins, et leur progrès de nos connaissances ; car on ne peut désirer ou craindre les choses que sur les idées qu’on en peut avoir, ou par la simple impulsion de la nature ; et l’homme sauvage, privé de toute sorte de lumières, n’éprouve que les passions de cette dernière espèce ; ses désirs ne passent pas ses besoins physiques (Note 11) ; les seuls biens, qu’il connaisse dans l’univers sont la nourriture, une femelle et le repos ; les seuls maux qu’il craigne sont la douleur et la faim ; je dis la douleur et non la mort ; car jamais l’animal ne saura ce que c’est que mourir, et la connaissance de la mort, et de ses terreurs, est une des premières acquisitions que l’homme ait faites, en s’éloignant de la condition animale.',
      zh: '不管道德学家们怎么说，人类的理智实则深深受惠于激情，而大家也都公认，激情同样深深受惠于理智：正是凭借激情的活跃，我们的理性才得以完善；我们之所以力求认识，无非是因为我们渴望享乐；一个人倘若既无欲求也无畏惧，真令人无从设想他为何还要费神去推理。反过来，激情又从我们的需要中获得起源，从我们的知识中获得发展；因为人们对事物怀有欲求或畏惧，只能要么依据自己对那些事物所能抱有的观念，要么出于自然单纯的冲动；而毫无任何智识可言的野蛮人，所感受到的便只有后一种激情；他的欲望绝不超出他的生理需要。他在天地间所知道的唯一福利，便是食物、雌性与安歇；他所畏惧的唯一祸患，便是疼痛与饥饿。我说的是疼痛，而不是死亡；因为动物永远不会知道死是怎么一回事，而对死亡及其恐怖的认识，正是人脱离动物境况之后最早获得的收获之一。',
    },
    {
      id: 'di-p1b-p06',
      type: 'paragraph',
      num: '§ 06',
      fr: 'Il me serait aisé, si cela m’était nécessaire, d’appuyer ce sentiment par les faits, et de faire voir que chez toutes les nations du monde, les progrès de l’esprit se sont précisément proportionnés aux besoins que les peuples avaient reçus de la nature, ou auxquels les circonstances les avaient assujettis, et par conséquent aux passions, qui les portaient à pourvoir à ces besoins. Je montrerais en Égypte les arts naissants, et s’étendant avec les débordements du Nil ; je suivrais leur progrès chez les Grecs, où l’on les vit germer, croître, et s’élever jusqu’aux cieux parmi les sables et les rochers de l’Attique, sans pouvoir prendre racine sur les bords fertiles de l’Eurotas ; je remarquerais qu’en général les peuples du Nord sont plus industrieux que ceux du Midi, parce qu’ils peuvent moins se passer de l’être, comme si la nature voulait ainsi égaliser les choses, en donnant aux esprits la fertilité qu’elle refuse à la terre.',
      zh: '倘若有此必要，我大可轻而易举地用事实来印证这一看法，指出在世间一切民族那里，心智的进步总是恰恰同各民族禀受自自然的需要、或是外部境遇强加给他们的需要成正比，因而也就同驱使他们去满足这些需要的激情成正比。我可以展示[在埃及，技艺如何随着尼罗河的泛滥而萌生并扩展]{#g-di-p1b-06}；我也可以追溯技艺在希腊人那里的进展，看它们如何[在阿提卡的沙砾与岩石间萌芽、生长并高耸入云，却无法在欧罗塔斯河肥沃的沿岸扎根]{#g-di-p1b-07}；我还会指出，北方民族总的来说比南方民族更为勤勉机巧，因为他们更少不了这份勤勉机巧，仿佛自然有意借此拉平万物，把她吝于赐给土地的丰饶转而赋予了人的心智。',
      glosses: [
        {
          id: 'g-di-p1b-06',
          anchor: '在埃及，技艺如何随着尼罗河的泛滥而萌生并扩展',
          content:
            '典出希罗多德《历史》第二卷第 109 章（亦见斯特拉波《地理志》第十七卷）：尼罗河每年夏秋定期泛滥，淤泥掩没或冲毁原有田界，埃及人为重新丈量各户耕地面积以核减赋税并修筑沟渠堤堰，遂创立了土地测量术（古希腊语 **γεωμετρία**，即几何学，字面义为「量地术」）与水利历算诸艺。',
        },
        {
          id: 'g-di-p1b-07',
          anchor: '在阿提卡的沙砾与岩石间萌芽、生长并高耸入云，却无法在欧罗塔斯河肥沃的沿岸扎根',
          content:
            '**阿提卡**（Attique）为雅典所在的半岛，修昔底德《伯罗奔尼撒战争史》第一卷第 2 章记其土层浅薄贫瘠、多沙砾石灰岩，不便农耕，却因此免遭外族争夺，迫使雅典人转向航海商贸、百工技艺与哲学文艺；**欧罗塔斯河**（Eurotas）则是伯罗奔尼撒半岛南部拉科尼亚平原的主河，斯巴达城即坐落于其肥沃河谷西岸，斯巴达公民依靠黑劳士耕作河谷沃土维持军事共同体自给自足，以莱库古法度严禁商业奢靡、修辞与思辨学术。段末论土壤肥瘠与南北民族机巧程度的对照，亦与孟德斯鸠《论法的精神》（1748）第十四卷及第十八卷的气候水土论遥相呼应。',
        },
      ],
    },
    {
      id: 'di-p1b-p07',
      type: 'paragraph',
      num: '§ 07',
      fr: 'Mais sans recourir aux témoignages incertains de l’histoire, qui ne voit que tout semble éloigner de l’homme sauvage la tentation et les moyens de cesser de l’être ? Son imagination ne lui peint rien ; son cœur ne lui demande rien. Ses modiques besoins se trouvent si aisément sous la main, et il est si loin du degré de connaissances nécessaires pour désirer d’en acquérir de plus grandes qu’il ne peut avoir ni prévoyance, ni curiosité. Le spectacle de la nature lui devient indifférent, à force de lui devenir familier : c’est toujours le même ordre, ce sont toujours les mêmes révolutions ; il n’a pas l’esprit de s’étonner des plus grandes merveilles ; et ce n’est pas chez lui qu’il faut chercher la philosophie dont l’homme a besoin, pour savoir observer une fois ce qu’il a vu tous les jours. Son âme, que rien n’agite, se livre au seul sentiment de son existence actuelle, sans aucune idée de l’avenir, quelque prochain qu’il puisse être, et ses projets, bornés comme ses vues, s’étendent à peine jusqu’à la fin de la journée. Tel est encore aujourd’hui le degré de prévoyance du Caraïbe : il vend le matin son lit de coton, et vient pleurer le soir pour le racheter, faute d’avoir prévu qu’il en aurait besoin pour la nuit prochaine.',
      zh: '然而无须诉诸历史那些渺茫难凭的佐证，谁看不出，一切似乎都在使野蛮人远离脱离野蛮状态的诱惑与手段呢？他的想象力不为他描绘任何图景，他的心灵也不向他索求任何东西。他那微乎其微的需要伸手便可轻易满足，而他距离渴望获取更多知识所必需的知识水平又是如此遥远，以致他既不可能有远见，也不可能有好奇心。大自然的壮观景象因为过于司空见惯，反倒令他无动于衷：永远是同样的秩序，永远是同样的周而复始；面对最伟大的奇观，他也并没有为之惊叹的心智；人要想懂得把自己天天习见的事物真正观察上一回，所需要的哲学是绝不能到他身上去寻找的。他的灵魂无物搅扰，只全然沉浸在对当下生存的单纯感受之中，对未来毫无概念，哪怕那未来近在咫尺；他的盘算也同他的眼界一样狭隘，几乎连当天日暮都延伸不到。直到今天，加勒比人的远见仍停留在这样的程度：[他清晨卖掉自己的棉吊床，傍晚又哭着跑来赎回]{#g-di-p1b-08}，只因未曾预见到自己当晚过夜还用得着它。',
      glosses: [
        {
          id: 'g-di-p1b-08',
          anchor: '他清晨卖掉自己的棉吊床，傍晚又哭着跑来赎回',
          content:
            '事见杜特尔特神父《安的列斯群岛通史》第二卷第七篇第一章：加勒比岛民就寝于棉线编织的悬空吊床（法文 **lit de coton**，即借自加勒比泰诺语 **hamaca** 的 **hamac**），清晨起身时常随手将吊床卖给欧洲水手换取零星小物件，毫不挂虑夜间寒凉，待日暮无处安睡时方才痛哭流涕前来恳求原物赎回。孟德斯鸠《论法的精神》第十八卷第十二章与布封《自然史》第三卷亦均转引过这一记载。',
        },
      ],
    },
    {
      id: 'di-p1b-p08',
      type: 'paragraph',
      num: '§ 08',
      fr: 'Plus on médite sur ce sujet, plus la distance des pures sensations aux plus simples connaissances s’agrandit à nos regards ; et il est impossible de concevoir comment un homme aurait pu par ses seules forces, sans le secours de la communication, et sans l’aiguillon de la nécessité, franchir un si grand intervalle. Combien de siècles se sont peut-être écoulés, avant que les hommes aient été à portée de voir d’autre feu que celui du ciel ! combien ne leur a-t-il pas fallu de différents hasards pour apprendre les usages les plus communs de cet élément ! combien de fois ne l’ont-ils pas laissé éteindre, avant que d’avoir acquis l’art de le reproduire ! et combien de fois peut-être chacun de ces secrets n’est-il pas mort avec celui qui l’avait découvert ! Que dirons-nous de l’agriculture, art qui demande tant de travail et de prévoyance, qui tient à d’autres arts, qui très évidemment n’est praticable que dans une société au moins commencée, et qui ne nous sert pas tant à tirer de la terre des aliments qu’elle fournirait bien sans cela qu’à la forcer aux préférences qui sont le plus de notre goût ! Mais supposons que les hommes eussent tellement multiplié que les productions naturelles n’eussent plus suffi pour les nourrir, supposition qui, pour le dire en passant, montrerait un grand avantage pour l’espèce humaine dans cette manière de vivre ; supposons que, sans forges, et sans ateliers, les instruments du labourage fussent tombés du ciel entre les mains des sauvages ; que ces hommes eussent vaincu la haine mortelle qu’ils ont tous pour un travail continu ; qu’ils eussent appris à prévoir de si loin leurs besoins, qu’ils eussent deviné comment il faut cultiver la terre, semer les grains, et planter les arbres ; qu’ils eussent trouvé l’art de moudre le blé, et de mettre le raisin en fermentation ; toutes choses qu’il leur a fallu faire enseigner par les dieux, faute de concevoir comment ils les auraient apprises d’eux-mêmes : quel serait après cela, l’homme assez insensé pour se tourmenter à la culture d’un champ qui sera dépouillé par le premier venu, homme ou bête indifféremment, à qui cette moisson conviendra ? et comment chacun pourra-t-il se résoudre à passer sa vie à un travail pénible, dont il est d’autant plus sûr de ne pas recueillir le prix qu’il lui sera plus nécessaire ? En un mot, comment cette situation pourra-t-elle porter les hommes à cultiver la terre, tant qu’elle ne sera point partagée entre eux, c’est-à-dire tant que l’état de nature ne sera point anéanti ?',
      zh: '人们越是深思这一课题，从单纯的感觉到最简单的知识之间的距离，在我们眼前便拉得越远；倘若没有交往的助力，没有必然性的鞭策，真令人无从设想一个人怎能单凭一己之力跨越如此巨大的鸿沟。在人类得以见到天火以外的火种之前，或许已流逝了多少个世纪！他们得经历多少种不同的偶然机缘，才能学会这一元素最寻常的用途！在掌握重新生火的技艺之前，他们又曾多少次任凭火种熄灭！而这些奥秘中的每一种，或许又有多少次随着发现它的那个人一道湮灭了！至于农业，我们又该怎么说呢？这门技艺需要如此繁重的劳作与如此长远的预见，又有赖于其他多种技艺，显然只有在至少已具雏形的社会中才有可能实行；而且它对我们的用处，与其说是从土地中榨取土地即便不经耕作也尽可提供的食物，倒不如说是强迫土地长出最合乎我们口味的偏爱之物！但姑且假定人口已经繁衍得如此众多，以致大自然的天然出产已不足以养活他们——顺带一提，这一假定本身便足以表明，这种生活方式对人类繁衍具有莫大的好处；姑且假定在既无铁匠炉也无作坊的情况下，农耕器具竟从天而降，落到了野蛮人手中；假定这些人克服了他们人人对持续劳作所怀有的切齿痛恨；假定他们学会了从如此久远之前预见自己的需要，猜透了该如何耕耘土地、播撒谷种、栽植树木，还发现了磨麦成粉与使葡萄发酵成酒的技艺——[这一切人们都不得不归诸神明的传授]{#g-di-p1b-09}，因为实在无从设想他们怎样才能凭自己学会这些本领：即便在这之后，又有谁会愚蠢到去苦苦耕种一块无论人畜、只要看中这片庄稼便谁先撞见谁就能洗劫一空的田地呢？每个人又怎么可能下定决心把一生消磨在艰辛的劳作之中，而这种劳作的果实对他越是必不可少，他便越是注定收获不到手？总而言之，只要土地尚未在人们中间加以瓜分，也就是说，只要自然状态尚未被消灭，这种处境又怎能促使人们去耕种土地呢？',
      glosses: [
        {
          id: 'g-di-p1b-09',
          anchor: '这一切人们都不得不归诸神明的传授',
          content:
            '古地中海各民族神话普遍将农耕与酿造技艺归于神授：埃及传统以伊西斯与奥西里斯为播麦酿酒之祖，古希腊与罗马传统（如维吉尔《农事诗》第一卷）则将犁耕、播谷与磨面归功于谷神得墨忒耳（刻瑞斯）及其使者特里普托勒摩斯，将植葡酿酒归功于酒神狄俄尼索斯（巴克科斯），将盗取火种与百工冶锻归功于普罗米修斯与赫淮斯托斯。',
        },
      ],
    },
    {
      id: 'di-p1b-p09',
      type: 'paragraph',
      num: '§ 09',
      fr: 'Quand nous voudrions supposer un homme sauvage aussi habile dans l’art de penser que nous le font nos philosophes ; quand nous en ferions, à leur exemple, un philosophe lui-même, découvrant seul les plus sublimes vérités, se faisant par des suites de raisonnements très-abstraits des maximes de justice et de raison tirées de l’amour de l’ordre en général, ou de la volonté connue de son créateur ; en un mot, quand nous lui supposerions dans l’esprit autant d’intelligence et de lumières qu’il doit avoir, et qu’on lui trouve en effet de pesanteur et de stupidité, quelle utilité retirerait l’espèce de toute cette métaphysique, qui ne pourrait se communiquer et qui périrait avec l’individu qui l’aurait inventée ? quel progrès pourrait faire le genre humain épars dans les bois parmi les animaux ? et jusqu’à quel point pourraient se perfectionner, et s’éclairer mutuellement des hommes qui, n’ayant ni domicile fixe ni aucun besoin l’un de l’autre, se rencontreraient, peut-être à peine deux fois en leur vie, sans se connaître, et sans se parler ?',
      zh: '纵使我们愿意假定某个野蛮人在思考这门技艺上，真像我们那些哲学家所描绘的那样娴熟；纵使我们也照他们的榜样把他塑造成一位哲学家，独自发现最崇高的真理，通过一连串极为抽象的推理，从对普遍秩序的热爱、或是从他所知悉的造物主意志中推演出正义与理性的准则；总而言之，纵使我们假定他头脑中拥有的聪慧与智识，竟同他理应具有、事实上人们也在他身上发现的迟钝与蒙昧一样多，整个物种又能从这一整套既无法传授给他人、又会随着发明它的个人一道消亡的形而上学中得到什么益处呢？散居在森林里、混迹于群兽之间的人类，又能取得什么进步呢？那些既无固定居所、彼此间也毫无需要，一生之中或许难得碰上两回面，彼此既不相识也不交谈的人们，又能相互完善、相互启迪到什么地步呢？',
    },
    {
      id: 'di-p1b-p10',
      type: 'paragraph',
      num: '§ 10',
      fr: 'Qu’on songe de combien d’idées nous sommes redevables à l’usage de la parole ; combien la grammaire exerce et facilite les opérations de l’esprit ; et qu’on pense aux peines inconcevables, et au temps infini qu’a dû coûter la première invention des langues : qu’on joigne ces réflexions aux précédentes, et l’on jugera combien il eût fallu de milliers de siècles, pour développer successivement dans l’esprit humain les opérations dont il était capable.',
      zh: '不妨想一想，我们有多少观念都得归功于言语的运用，语法又在多大程度上锤炼并便利了心智的运作；再想一想，最初发明语言必定耗费了何等难以想象的艰辛与何等漫无止境的岁月：把这些思考同前面的考察结合起来，人们便可断定，要使人类心智所能胜任的各项运作在其中相继发展出来，原本需要经历多少个千百世纪。',
    },
    {
      id: 'di-p1b-p11',
      type: 'paragraph',
      num: '§ 11',
      fr: 'Qu’il me soit permis de considérer un instant les embarras de l’origine des langues. Je pourrais me contenter de citer ou de répéter ici les recherches que M. l’Abbé de Condillac a faites sur cette matière, qui toutes confirment pleinement mon sentiment, et qui, peut-être, m’en ont donné la première idée. Mais la manière dont ce philosophe résout les difficultés qu’il se fait à lui-même sur l’origine des signes institués, montrant qu’il a supposé ce que je mets en question, savoir une sorte de société déjà établie entre les inventeurs du langage, je crois en renvoyant à ses réflexions devoir y joindre les miennes pour exposer les mêmes difficultés dans le jour qui convient à mon sujet. La première qui se présente est d’imaginer comment elles purent devenir nécessaires ; car les hommes n’ayant nulle correspondance entre eux, ni aucun besoin d’en avoir, on ne conçoit ni la nécessité de cette invention, ni sa possibilité, si elle ne fut pas indispensable. Je dirais bien, comme beaucoup d’autres, que les langues sont nées dans le commerce domestique des pères, des mères et des enfants : mais outre que cela ne résoudrait point les objections, ce serait commettre la faute de ceux qui raisonnant sur l’état de nature, y transportent les idées prises dans la société, voient toujours la famille rassemblée dans une même habitation, et ses membres gardant entre eux une union aussi intime et aussi permanente que parmi nous, où tant d’intérêts communs les réunissent ; au lieu que dans cet état primitif, n’ayant ni maison, ni cabanes, ni propriété d’aucune espèce, chacun se logeait au hasard, et souvent pour une seule nuit ; les mâles, et les femelles s’unissaient fortuitement selon la rencontre, l’occasion, et le désir, sans que la parole fût un interprète fort nécessaire des choses qu’ils avaient à se dire : ils se quittaient avec la même facilité (Note 12) ; la mère allaitait d’abord ses enfants pour son propre besoin ; puis l’habitude les lui ayant rendus chers, elle les nourrissait ensuite pour le leur ; sitôt qu’ils avaient la force de chercher leur pâture, ils ne tardaient pas à quitter la mère elle-même ; et comme il n’y avait presque point d’autre moyen de se retrouver que de ne pas se perdre de vue, ils en étaient bientôt au point de ne pas même se reconnaître les uns les autres. Remarquez encore que l’enfant ayant tous ses besoins à expliquer, et par conséquent plus de choses à dire à la mère que la mère à l’enfant, c’est lui qui doit faire les plus grands frais de l’invention, et que la langue qu’il emploie doit être en grande partie son propre ouvrage ; ce qui multiplie autant les langues qu’il y a d’individus pour les parler, à quoi contribue encore la vie errante et vagabonde qui ne laisse à aucun idiome le temps de prendre de la consistance ; car de dire que la mère dicte à l’enfant les mots dont il devra se servir pour lui demander telle ou telle chose, cela montre bien comment on enseigne des langues déjà formées, mais cela n’apprend point comment elles se forment.',
      zh: '请容我在此略微省察一下语言起源的重重难题。我原本尽可满足于在此引述或复述[孔狄亚克神父在这一课题上所作的研究]{#g-di-p1b-10}——那些研究全都充分印证了我的看法，甚至或许正是它们给了我最初的启发。然而，这位哲学家解决他自己就制定符号之起源所提出的种种难题的方式，却表明他预先假定了我正在质疑的前提，亦即在语言的发明者之间已经建立起某种社会；因此我认为，在指引读者参阅他的思考之余，还应当附上我自己的考察，以便按切合我这一论题的角度把同样的难题揭示出来。首先摆在面前的第一个难题，便是设想语言何以竟能变得必不可少：既然人们彼此毫无往来，也毫无往来的需要，倘若这项发明并非不可或缺，人们便既无法理解它的必要性，也无法理解它的可能性。我固然也可以像许多人那样说，语言诞生于父母与子女的家庭日常交往之中；可是这样说非但丝毫解决不了种种诘难，反倒会重蹈那些谈论自然状态之人的覆辙——他们把取自社会的观念搬进自然状态，总以为家庭聚居在同一处住所里，家庭成员之间也像在我们当中因诸多共同利益而结合在一起那样，保持着同样亲密而持久的联结；殊不知在那种原始状态下，人们既无房屋，也无茅棚，更无任何种类的财产，人人随遇而宿，往往只歇一夜；男女两性随偶遇、机缘与欲望而偶然结合，他们彼此要表达的事情也并不多么需要言语充当传译，随后他们又同样轻而易举地分道扬镳。母亲起初是为了自身的生理需要给孩子哺乳，继而由于习惯使孩子变得令她怜爱，便为了孩子的需要继续喂养他们；孩子一有气力自己觅食，很快便连母亲也离开了；既然除了不让对方离开视线之外，几乎再无别的重逢之法，用不了多久，他们甚至便到了彼此对面不相识的地步。还请注意，由于孩童有自己的一切需要亟待表白，因而他要对母亲说的话比母亲要对他说的话更多，为此付出最大发明心力的就必定是孩童自己，而他所使用的语言在很大程度上也必定是他自己的造物；这样一来，有多少说话的个人，语言就会繁衍出多少种，何况漂泊流荡的生活更使任何方言都来不及定型稳固。因为倘若说母亲把孩童向她索要某物时所当使用的语词口授给孩童，那固然很好地说明了人们如何传授已经形成的语言，却丝毫没有说明语言究竟是如何形成的。',
      glosses: [
        {
          id: 'g-di-p1b-10',
          anchor: '孔狄亚克神父在这一课题上所作的研究',
          content:
            '**孔狄亚克神父**即艾蒂安·博诺·德·孔狄亚克（Étienne Bonnot de Condillac，1714—1780），法国启蒙感觉主义哲学家。1740 年卢梭在里昂担任孔狄亚克长兄马布利先生家的家庭教师时与之结交，迁居巴黎后二人常与狄德罗每周在皇家宫殿酒店（Hôtel du Panier-Fleuri）共进晚餐切磋学问，卢梭更亲自引荐并促成孔狄亚克首部著作《人类知识起源论》（**Essai sur l’origine des connaissances humaines**，1746）问世。在该书第二部分第一篇第一章中，孔狄亚克区分了自然符号、偶然符号与人为约定的「制定符号」（**signes institués**），并设想大洪水后流落荒野的一男一女两名孩童在共同生活中，由手势与呼喊构成的「行动语言」（**langage d’action**）渐次创制出有声分节语言。',
        },
      ],
    },
    {
      id: 'di-p1b-p12',
      type: 'paragraph',
      num: '§ 12',
      fr: 'Supposons cette première difficulté vaincue : franchissons pour un moment l’espace immense qui dut se trouver entre le pur état de nature et le besoin des langues ; et cherchons, en les supposant nécessaires (Note 13), comment elles purent commencer à s’établir. Nouvelle difficulté pire encore que la précédente ; car si les hommes ont eu besoin de la parole pour apprendre à penser, ils ont eu bien plus besoin encore de savoir penser pour trouver l’art de la parole ; et quand on comprendrait comment les sons de la voix ont été pris pour les interprètes conventionnels de nos idées, il resterait toujours à savoir quels ont pu être les interprètes mêmes de cette convention pour les idées qui, n’ayant point un objet sensible, ne pouvaient s’indiquer ni par le geste, ni par la voix, de sorte qu’à peine peut-on former des conjectures supportables sur la naissance de cet art de communiquer ses pensées, et d’établir un commerce entre les esprits : art sublime qui est déjà si loin de son origine, mais que le philosophe voit encore à une si prodigieuse distance de sa perfection qu’il n’y a point d’homme assez hardi pour assurer qu’il y arriverait jamais, quand les révolutions que le temps amène nécessairement seraient suspendues en sa faveur, que les préjugés sortiraient des académies ou se tairaient devant elles, et qu’elles pourraient s’occuper de cet objet épineux, durant des siècles entiers sans interruption.',
      zh: '姑且假定这第一个难题已经攻克：让我们暂且跨越横亘在纯粹自然状态与语言需要之间的浩瀚距离，在假定语言已属必要的前提下，探究语言究竟是如何开始确立起来的。这时又出现了比前一个更棘手的新难题：**因为人们倘若需要言语才能学会思考，他们就更加需要懂得思考才能找到言语这门技艺；**而且，就算我们能够理解嗓音发出的声响如何被拿来充当表达我们观念的约定传译，我们仍然无从知晓，对于那些并无感性对象、既无法用手势也无法用嗓音指明的观念，这一约定本身的传译又能是什么；因此，关于这门传达思想、在心灵之间建立交往的技艺究竟如何诞生，人们简直连勉强说得过去的猜想都难以形成。这门崇高的技艺如今距其起源固然已经十分遥远，但在哲学家看来，它距离自身的完善同样还有着无比惊人的距离：纵使时间必然带来的种种变迁都为成全它而暂告中止，纵使成见能从各家学术院中退出、或是在学术院面前噤声敛迹，好让各家学术院得以一连几个世纪心无旁骛地钻研这桩棘手的课题，也绝没有人敢大言不惭地断定语言终有一日能够臻于至善。',
    },
    {
      id: 'di-p1b-p13',
      type: 'paragraph',
      num: '§ 13',
      fr: 'Le premier langage de l’homme, le langage le plus universel, le plus énergique, et le seul dont il eut besoin, avant qu’il fallût persuader des hommes assemblés, est le cri de la nature. Comme ce cri n’était arraché que par une sorte d’instinct dans les occasions pressantes, pour implorer du secours dans les grands dangers, ou du soulagement dans les maux violents, il n’était pas d’un grand usage dans le cours ordinaire de la vie, où règnent des sentiments plus modérés. Quand les idées des hommes commencèrent à s’étendre et à se multiplier, et qu’il s’établit entre eux une communication plus étroite, ils cherchèrent des signes plus nombreux et un langage plus étendu : ils multiplièrent les inflexions de la voix, et y joignirent les gestes, qui, par leur nature, sont plus expressifs, et dont le sens dépend moins d’une détermination antérieure. Ils exprimaient donc les objets visibles et mobiles par des gestes, et ceux qui frappent l’ouïe, par des sons imitatifs : mais comme le geste n’indique guère que les objets présents, ou faciles à décrire, et les actions visibles ; qu’il n’est pas d’un usage universel, puisque l’obscurité, ou l’interposition d’un corps le rendent inutile, et qu’il exige l’attention plutôt qu’il ne l’excite, on s’avisa enfin de lui substituer les articulations de la voix, qui, sans avoir le même rapport avec certaines idées, sont plus propres à les représenter toutes, comme signes institués ; substitution qui ne put se faire que d’un commun consentement, et d’une manière assez difficile à pratiquer pour des hommes dont les organes grossiers n’avaient encore aucun exercice, et plus difficile encore à concevoir en elle-même, puisque cet accord unanime dut être motivé, et que la parole paraît avoir été fort nécessaire, pour établir l’usage de la parole.',
      zh: '人类最初的语言，最普遍、最有力，也是在需要说服聚集一堂的人群之前他唯一需要的语言，便是自然的呼号。由于这种呼号只是在紧迫关头由某种本能逼迫而出，以便在大难临头时呼求援手，或是在剧痛难忍时祈求宽解，因此在情感较为平缓的日常生活中并没有多大用处。当人们的观念开始扩展和增多、彼此之间建立起更为密切的交往时，他们便寻求更多的符号与更宽广的语言：他们增加了嗓音的抑扬变化，并配以手势——手势按其本性更富于表现力，其意义也较少依赖事先的约定。于是，他们用手势来表达可见而活动的物体，用摹声词来表达冲击听觉的事物；然而，由于手势几乎只能指明近在眼前或易于描摹的物体与肉眼可见的动作，并不能普遍适用——黑暗或中间隔着一个物体都会使它失效，而且它与其说是唤起对方的注意，不如说是预先要求对方集中注意——人们终于想到用嗓音的分节发音来取代手势。分节发音虽然同某些特定观念没有手势那样的天然联系，但作为制定符号，却更适宜于表征一切观念；不过，这一替代唯有经由共同同意才能实现，对于发音器官粗笨、尚未受过任何训练的人们来说，实行起来已属颇为不易，而它本身在理论上更是令人难以设想，因为这种一致同意必定要有充足的理由加以促成，而且为了确立言语的使用，言语本身似乎就已经是必不可少的了。',
    },
    {
      id: 'di-p1b-p14',
      type: 'paragraph',
      num: '§ 14',
      fr: 'On doit juger que les premiers mots, dont les hommes firent usage, eurent dans leur esprit une signification beaucoup plus étendue que n’ont ceux qu’on emploie dans les langues déjà formées, et qu’ignorant la division du discours en ses parties constitutives, ils donnèrent d’abord à chaque mot le sens d’une proposition entière. Quand ils commencèrent à distinguer le sujet d’avec l’attribut, et le verbe d’avec le nom, ce qui ne fut pas un médiocre effort de génie, les substantifs ne furent d’abord qu’autant de noms propres, l’infinitif fut le seul temps des verbes, et à l’égard des adjectifs la notion ne s’en dut développer que fort difficilement, parce que tout adjectif est un mot abstrait, et que les abstractions sont des opérations pénibles, et peu naturelles.',
      zh: '可以断定，人们最初使用的语词，在他们心目中所具有的含义远比已经成型的语言中所用语词的含义宽泛得多；由于还不懂得把话语划分为各个构成词类，他们起初赋予每一个词的都是整句命题的意思。当他们开始把主词同谓词区分开来、把动词同名词区分开来时——这绝不是一桩寻常的才智之功——名词起初无非是一个个专名，不定式是动词唯一的时态；至于形容词，其概念必定是极其艰难地发展出来的，因为凡形容词都是抽象词，而抽象乃是吃力而又不大自然的思维活动。',
    },
    {
      id: 'di-p1b-p15',
      type: 'paragraph',
      num: '§ 15',
      fr: 'Chaque objet reçut d’abord un nom particulier, sans égard aux genres, et aux espèces, que ces premiers instituteurs n’étaient pas en état de distinguer ; et tous les individus se présentèrent isolés à leur esprit, comme ils le sont dans le tableau de la nature. Si un chêne s’appelait A, un autre chêne s’appelait B : de sorte que plus les connaissances étaient bornées, et plus le dictionnaire devint étendu. L’embarras de toute cette nomenclature ne put être levé facilement : car pour ranger les êtres sous des dénominations communes, et génériques, il en fallait connaître les propriétés et les différences ; il fallait des observations, et des définitions, c’est-à-dire, de l’histoire naturelle et de la métaphysique, beaucoup plus que les hommes de ce temps-là n’en pouvaient avoir.',
      zh: '每一件物体起初都获得了一个特殊的名称，根本不顾及属与种的划分，因为最初创制语言的人们还无力辨别属与种；一切个体在他们心智中都是孤立地呈现出来的，正如它们在大自然的图景中那样。倘若一棵橡树名叫甲，另一棵橡树便名叫乙；结果知识越是狭隘，词典反倒越是庞大。这一整套命名法的繁难绝非轻易所能消除：因为要把万物归入共同的属类名称之下，就必须认识它们的共同属性与彼此差异；这就需要观察与定义，也就是说，需要博物学与形而上学，而且所需要的程度远远超出了那个时代的人们所能拥有的水平。',
    },
    {
      id: 'di-p1b-p16',
      type: 'paragraph',
      num: '§ 16',
      fr: 'D’ailleurs, les idées générales ne peuvent s’introduire dans l’esprit qu’à l’aide des mots, et l’entendement ne les saisit que par des propositions. C’est une des raisons pour quoi les animaux ne sauraient se former de telles idées, ni jamais acquérir la perfectibilité qui en dépend. Quand un singe va sans hésiter d’une noix à l’autre, pense-t-on qu’il ait l’idée générale de cette sorte de fruit, et qu’il compare son archétype à ces deux individus ? Non sans doute ; mais la vue de l’une de ces noix rappelle à sa mémoire les sensations qu’il a reçues de l’autre, et ses yeux, modifiés d’une certaine manière, annoncent à son goût la modification qu’il va recevoir. Toute idée générale est purement intellectuelle ; pour peu que l’imagination s’en mêle, l’idée devient aussitôt particulière. Essayez de vous tracer l’image d’un arbre en général, jamais vous n’en viendrez à bout, malgré vous il faudra le voir petit ou grand, rare ou touffu, clair ou foncé, et s’il dépendait de vous de n’y voir que ce qui se trouve en tout arbre, cette image ne ressemblerait plus à un arbre. Les êtres purement abstraits se voient de même, ou ne se conçoivent que par le discours. La définition seule du triangle vous en donne la véritable idée : sitôt que vous en figurez un dans votre esprit, c’est un tel triangle et non pas un autre, et vous ne pouvez éviter d’en rendre les lignes sensibles ou le plan coloré. Il faut donc énoncer des propositions, il faut donc parler pour avoir des idées générales ; car sitôt que l’imagination s’arrête, l’esprit ne marche plus qu’à l’aide du discours. Si donc les premiers inventeurs n’ont pu donner des noms qu’aux idées qu’ils avaient déjà, il s’ensuit que les premiers substantifs n’ont pu jamais être que des noms propres.',
      zh: '此外，普遍观念唯有借助语词才能进入心智，而理智也唯有通过命题才能把握普遍观念。动物之所以无法形成这类观念、也永远无法获得有赖于这类观念的自我完善能力，这便是原因之一。当一只猴子毫不犹豫地从一颗核桃奔向另一颗核桃时，难道人们以为它怀有这类果实的一般观念，并且正在[把它的原型同这两个个体加以比较]{#g-di-p1b-11}吗？当然不是；只不过看见其中一颗核桃，唤醒了它记忆中从另一颗核桃那里获得过的感觉，而它的眼睛受到某种方式的触动，便向它的味觉预告了味觉即将受到的触动。凡普遍观念都是纯粹理智性的；只要想象力稍一掺入，观念立刻就变成了特殊的观念。你不妨试着在脑海里描绘一棵「一般的树」的形象，你永远也办不到：不由自主地，你非得把它看成小的或大的、稀疏的或繁茂的、浅色的或深色的不可；倘若你当真能够只在其中看见一切树所共有的东西，那幅形象就再也不像一棵树了。纯粹抽象的存在物也是如此：要么照此情形去观看，要么就只能通过话语去构想。[唯有三角形的定义才能给你关于三角形的真正观念]{#g-di-p1b-12}：你一旦在脑海中描绘出一个三角形，它便是某一个特定的三角形而非别的三角形，而且你不可避免地要使它的线条变得有形可感，或使它的平面带上颜色。因此，必须陈述命题、必须说话，才能拥有普遍观念；因为想象力一旦止步，心智便唯有仰仗话语才能前行。由此可见，既然最初的发明者只能给自己已经拥有的观念命名，最初的名词就绝不可能不是专名。',
      glosses: [
        {
          id: 'g-di-p1b-11',
          anchor: '把它的原型同这两个个体加以比较',
          content:
            '**原型**（法文 **archétype**，源出古希腊语 **ἀρχέτυπον**，「原初印模、范型」）本为柏拉图主义与十七世纪马勒伯朗士学派指称理念范型的形而上学术语，洛克在《人类理解论》（1689/1690）第三卷亦借以指称心智据以归类外物的观念模板。此处采取彻底的语言唯名论立场，否认在语词符号之外存在可供感官直接比照的普遍原型。',
        },
        {
          id: 'g-di-p1b-12',
          anchor: '唯有三角形的定义才能给你关于三角形的真正观念',
          content:
            '典出近代经验论关于抽象普遍观念的著名论争：洛克在《人类理解论》第四卷第七章第 9 节声称，心智可以凭抽象能力构造一个「既非斜角亦非直角，既非等边、等腰亦非不等边，而是兼有这一切又全无这一切」的「一般三角形」观念；乔治·贝克莱则在《人类知识原理》（1710）《导论》第 13 节反驳指出，人一旦在想象中作图，浮现的必然是某一具体角度与边长的特殊三角形，所谓普遍性仅在于语词定义能指代一切满足该定义的个体。',
        },
      ],
    },
    {
      id: 'di-p1b-p17',
      type: 'paragraph',
      num: '§ 17',
      fr: 'Mais lorsque, par des moyens que je ne conçois pas, nos nouveaux grammairiens commencèrent à étendre leurs idées et à généraliser leurs mots, l’ignorance des inventeurs dut assujettir cette méthode à des bornes fort étroites ; et comme ils avaient d’abord trop multiplié les noms des individus faute de connaître les genres et les espèces, ils firent ensuite trop peu d’espèces et de genres faute d’avoir considéré les êtres par toutes leurs différences. Pour pousser les divisions assez loin, il eût fallu plus d’expérience et de lumière qu’ils n’en pouvaient avoir, et plus de recherches et de travail qu’ils n’y en voulaient employer. Or si, même aujourd’hui, l’on découvre chaque jour de nouvelles espèces qui avaient échappé jusqu’ici à toutes nos observations, qu’on pense combien il dut s’en dérober à des hommes qui ne jugeaient des choses que sur le premier aspect ! Quant aux classes primitives et aux notions les plus générales, il est superflu d’ajouter qu’elles durent leur échapper encore : comment, par exemple, auraient-ils imaginé ou entendu les mots de matière, d’esprit, de substance, de mode, de figure, de mouvement, puisque nos philosophes qui s’en servent depuis si longtemps ont bien de la peine à les entendre eux-mêmes, et que les idées qu’on attache à ces mots étant purement métaphysiques, ils n’en trouvaient aucun modèle dans la nature ?',
      zh: '然而，当这批新生的语法学家借着我所无从设想的途径，开始扩展他们的观念并使他们的语词普遍化时，发明者的无知必定把这种方法限制在极为狭隘的界限之内；正像他们起初因不懂得属与种而把个体的名称繁衍得过多一样，他们随后又因未曾从一切差异去省察万物而划分出过少的种与属。要把分类推演得足够深入，原本需要比他们所能拥有的多得多的经验与智识，也需要比他们所愿付出的多得多的探究与辛劳。要知道，即便在今天，人们每天都还在发现迄今逃过了我们一切观察的新物种，试想对于那些仅凭第一眼外观判断事物的人们，又该有多少物种从他们眼前漏过了！至于最基本的范畴与最普遍的概念，更不必说必定同样非他们所能企及：比方说，他们怎么可能想出或理解[物质、精神、实体、样态、形状、运动]{#g-di-p1b-13}这些语词呢？须知我们那些哲学家使用了这么久，连自己都还很难弄懂这些词，更何况附加在这些语词上的观念纯粹是形而上学的，他们在大自然中根本找不到任何蓝本！',
      glosses: [
        {
          id: 'g-di-p1b-13',
          anchor: '物质、精神、实体、样态、形状、运动',
          content:
            '法文作 **matière, esprit, substance, mode, figure, mouvement**，这六个词正是笛卡尔《哲学原理》（1644）第一部分第 48—56 节至马勒伯朗士、洛克《人类理解论》第二卷所确立的十七世纪形而上学与自然哲学六大基础范畴：以「实体」（**substance**）统摄广延之「物质」（**matière**）与思维之「精神」（**esprit**），而以「形状」（**figure**）与「运动」（**mouvement**）作为物质实体的基本「样态」（**mode**）。',
        },
      ],
    },
    {
      id: 'di-p1b-p18',
      type: 'paragraph',
      num: '§ 18',
      fr: 'Je m’arrête à ces premiers pas, et je supplie mes juges de suspendre ici leur lecture ; pour considérer, sur l’invention des seuls substantifs physiques, c’est-à-dire, sur la partie de la langue la plus facile à trouver, le chemin qui lui reste à faire, pour exprimer toutes les pensées des hommes, pour prendre une forme constante, pouvoir être parlée en public, et influer sur la société. Je les supplie de réfléchir à ce qu’il a fallu de temps et de connaissances pour trouver les nombres (Note 14), les mots abstraits, les aoristes, et tous les temps des verbes, les particules, la syntaxe, lier les propositions, les raisonnements, et former toute la logique du discours. Quant à moi, effrayé des difficultés qui se multiplient, et convaincu de l’impossibilité presque démontrée que les langues aient pu naître et s’établir par des moyens purement humains, je laisse à qui voudra l’entreprendre la discussion de ce difficile problème, lequel a été le plus nécessaire, de la société déjà liée, à l’institution des langues, ou des langues déjà inventées, à l’établissement de la société.',
      zh: '我就在这最初的几步上打住，并恳请评判我的诸位先生在此暂停阅读，单从有形事物名词的发明——也就是说，从语言中最容易找到的那一部分——出发，思量一下语言若要表达人类的一切思想、获得固定的形态、能够在公共场合讲说并对社会施加影响，它还有多么漫长的路要走。我恳请诸位先生想一想，为了找到数、抽象词、[不定过去时]{#g-di-p1b-14}以及动词的一切时态、虚词、句法，为了把命题与推理联结起来并构成话语的全部逻辑，究竟耗费了多少岁月与多少知识。至于我自己，面对层出不穷的难题深感畏惧，也深信语言绝无可能单凭纯粹人力的途径诞生并确立——这一点几乎已成定论——我便把下面这道棘手难题留给愿意探讨的人去讨论吧：**究竟是已经结合成形的社会对于语言的创制更为必要，还是已经发明出来的语言对于社会的建立更为必要？**',
      glosses: [
        {
          id: 'g-di-p1b-14',
          anchor: '不定过去时',
          content:
            '法文作 **aoristes**，源出古希腊语语法术语 **ἀόριστος χρόνος**（由否定前缀 **ἀ-** 与 **ὁρίζω**「划定界限」合成，意为「不限定界限的时态」）。在古希腊语动词体系中，它单纯标示某一动作的发生而不限定其持续过程或结果存续；十七、十八世纪法国波尔-罗亚尔《普遍唯理语法》传统亦将法语简单过去时称作 **aoriste**，视之为人类心智对时间关系最精微的抽象区分之一。',
        },
      ],
    },
    {
      id: 'di-p1b-p19',
      type: 'paragraph',
      num: '§ 19',
      fr: 'Quoi qu’il en soit de ces origines, on voit du moins, au peu de soin qu’a pris la nature de rapprocher les hommes par des besoins mutuels, et de leur faciliter l’usage de la parole, combien elle a peu préparé leur sociabilité, et combien elle a peu mis du sien dans tout ce qu’ils ont fait, pour en établir les liens. En effet, il est impossible d’imaginer pourquoi, dans cet état primitif, un homme aurait plutôt besoin d’un autre homme qu’un singe ou un loup de son semblable, ni, ce besoin supposé, quel motif pourrait engager l’autre à y pourvoir, ni même, en ce dernier cas, comment ils pourraient convenir entre eux des conditions. Je sais qu’on nous répète sans cesse que rien n’eût été si misérable que l’homme dans cet état ; et s’il est vrai, comme je crois l’avoir prouvé, qu’il n’eût pu qu’après bien des siècles avoir le désir et l’occasion d’en sortir, ce serait un procès à faire à la nature, et non à celui qu’elle aurait ainsi constitué. Mais, si j’entends bien ce terme de misérable, c’est un mot qui n’a aucun sens, ou qui ne signifie qu’une privation douloureuse et la souffrance du corps ou de l’âme. Or je voudrais bien qu’on m’expliquât quel peut être le genre de misère d’un être libre dont le coeur est en paix et le corps en santé. Je demande laquelle, de la vie civile ou naturelle, est la plus sujette à devenir insupportable à ceux qui en jouissent ? Nous ne voyons presque autour de nous que des gens qui se plaignent de leur existence, plusieurs même qui s’en privent autant qu’il est en eux, et la réunion des lois divine et humaine suffit à peine pour arrêter ce désordre. Je demande si jamais on a ouï dire qu’un sauvage en liberté ait seulement songé à se plaindre de la vie et à se donner la mort ? Qu’on juge donc avec moins d’orgueil de quel côté est la véritable misère. Rien au contraire n’eût été si misérable que l’homme sauvage, ébloui par des lumières, tourmenté par des passions, et raisonnant sur un état différent du sien. Ce fut par une providence très sage, que les facultés qu’il avait en puissance ne devaient se développer qu’avec les occasions de les exercer, afin qu’elles ne lui fussent ni superflues et à charge avant le temps, ni tardives, et inutiles au besoin. Il avait dans le seul instinct tout ce qu’il fallait pour vivre dans l’état de nature, il n’a dans une raison cultivée que ce qu’il lui faut pour vivre en société.',
      zh: '不管这些起源究竟如何，单看自然对于借相互需要来拉近人与人的距离、以及对于便利人们使用言语是何等漫不经心，至少便足以看出：自然为人的社会性所做的准备是何等微乎其微，而在人们为建立社会纽带所做的一切努力中，自然所出的力又是何等有限。事实上，在那种原始状态下，根本无从想象一个人为什么竟会比一只猴子或一匹狼需要同类那样更需要另一个人；即便假定有此需要，也无从想象有什么动机能够促使另一个人去满足他的需要；退一步说，即便对方愿意，他们彼此之间又如何能够商定条件。我知道，有人老是向我们喋喋不休地说，处于这种状态中的人真可谓悲惨到了极点；可是，倘若正如我自认已经证明的那样，人非得经过许多个世纪才可能产生脱离这种状态的欲望与机缘，那么该受控告的便是大自然，而不是被大自然塑造成这副模样的人了。不过，如果我没有误解「悲惨」这个词的话，它要么毫无意义，要么就只意味着某种痛苦的匮乏，以及肉体或心灵的煎熬。那么我倒很想请人向我解释一下：一个心灵安宁、躯体康健的自由存在者，究竟会有什么样的悲惨可言？试问公民生活与自然生活，哪一种更容易变得令置身其中的人难以忍受？在我们周围，我们看到的几乎全是在怨叹自己人生的人，甚至还有好些人竭尽所能自行了断性命，神圣律法与人间法律双管齐下，也勉强只能遏制这种乱象。试问，有谁听说过一个享有自由的野蛮人哪怕动过一丝怨叹人生、自寻短见的念头？所以，在评判真正的悲惨究竟在哪一边时，还是收起几分傲慢吧。恰恰相反，倘若野蛮人被智识晃花了眼，被激情折磨得死去活来，还去对一种不同于自身处境的状态妄加推求，那才会悲惨到无以复加的地步。正赖有一份极为明智的天意安排，他潜在拥有的各项能力才只随着运用它们的机缘一同发展出来，以免这些能力在时机未到之前沦为多余的累赘，或是在需要之时又姗姗来迟、无济于事。单凭本能，他便拥有了在自然状态中生活所需的一切；而在经过陶冶的理性之中，他所拥有的也不过是在社会中生活所需的东西罢了。',
    },
    {
      id: 'di-p1b-p20',
      type: 'paragraph',
      num: '§ 20',
      fr: 'Il paraît d’abord que les hommes dans cet état n’ayant entre eux aucune sorte de relation morale, ni de devoirs connus, ne pouvaient être ni bons ni méchants, et n’avaient ni vices ni vertus, à moins que, prenant ces mots dans un sens physique, on n’appelle vices dans l’individu les qualités qui peuvent nuire à sa propre conservation, et vertus celles qui peuvent y contribuer ; auquel cas, il faudrait appeler le plus vertueux celui qui résisterait le moins aux simples impulsions de la nature. Mais sans nous écarter du sens ordinaire, il est à propos de suspendre le jugement que nous pourrions porter sur une telle situation, et de nous défier de nos préjugés, jusqu’à ce que, la balance à la main, on ait examiné s’il y a plus de vertus que de vices parmi les hommes civilisés, ou si leurs vertus sont plus avantageuses que leurs vices ne sont funestes, ou si le progrès de leurs connaissances est un dédommagement suffisant des maux qu’ils se font mutuellement, à mesure qu’ils s’instruisent du bien qu’ils devraient se faire, ou s’ils ne seraient pas, à tout prendre, dans une situation plus heureuse de n’avoir ni mal à craindre ni bien à espérer de personne que de s’être soumis à une dépendance universelle, et de s’obliger à tout recevoir de ceux qui ne s’obligent à leur rien donner.',
      zh: '乍看起来，处于这种状态中的人们既然彼此没有任何道德关系，也没有任何已知的义务，便既不可能是善的，也不可能是恶的，既无恶习，也无美德——除非我们从生理意义上使用这些词，把个体身上有损于自我保存的品质称作恶习，把有助于自我保存的品质称作美德；果真如此，那就得把最不抗拒自然单纯冲动的人称作最有美德的人了。不过，无须偏离这些语词的寻常含义，我们也宜暂缓对这样一种处境妄下断语，并对我们自己的成见保持警惕，直到手执天平仔细权衡清楚：在文明人当中，究竟是美德多于恶习，还是恶习多于美德？他们的美德所带来的益处，是否大过他们的恶习所造成的祸害？随着他们越来越懂得彼此理应互施的善行，他们彼此加诸对方的祸害也与日俱增，他们知识的进步是否足以补偿这些祸害？或者通盘算来，既无须畏惧任何人加害、也无须指望任何人施恩，比起屈从于普遍的依附关系、迫使自己一切都仰赖那些并不承担任何义务要给他们任何东西的人，岂不是一种更为幸福的处境吗？',
    },
    {
      id: 'di-p1b-p21',
      type: 'paragraph',
      num: '§ 21',
      fr: 'N’allons pas surtout conclure avec Hobbes que pour n’avoir aucune idée de la bonté, l’homme soit naturellement méchant, qu’il soit vicieux parce qu’il ne connaît pas la vertu, qu’il refuse toujours à ses semblables des services qu’il ne croit pas leur devoir, ni qu’en vertu du droit qu’il s’attribue avec raison aux choses dont il a besoin, il s’imagine follement être le seul propriétaire de tout l’univers. Hobbes a très bien vu le défaut de toutes les définitions modernes du droit naturel : mais les conséquences qu’il tire de la sienne montrent qu’il la prend dans un sens qui n’est pas moins faux. En raisonnant sur les principes qu’il établit, cet auteur devait dire que l’état de nature étant celui où le soin de notre conservation est le moins préjudiciable à celle d’autrui, cet état était par conséquent le plus propre à la paix, et le plus convenable au genre humain. Il dit précisément le contraire, pour avoir fait entrer mal à propos dans le soin de la conservation de l’homme sauvage le besoin de satisfaire une multitude de passions qui sont l’ouvrage de la société, et qui ont rendu les lois nécessaires. Le méchant, dit-il, est un enfant robuste ; il reste à savoir si l’homme sauvage est un enfant robuste. Quand on le lui accorderait, qu’en conclurait-il ? Que si, quand il est robuste, cet homme était aussi dépendant des autres que quand il est faible, il n’y a sorte d’excès auxquels il ne se portât, qu’il ne battît sa mère lorsqu’elle tarderait trop à lui donner la mamelle, qu’il n’étranglât un de ses jeunes frères lorsqu’il en serait incommodé, qu’il ne mordît la jambe à l’autre lorsqu’il en serait heurté ou troublé ; mais ce sont deux suppositions contradictoires dans l’état de nature qu’être robuste et dépendant ; l’homme est faible quand il est dépendant, et il est émancipé avant que d’être robuste. Hobbes n’a pas vu que la même cause qui empêche les sauvages d’user de leur raison, comme le prétendent nos jurisconsultes, les empêche en même temps d’abuser de leurs facultés, comme il le prétend lui-même ; de sorte qu’on pourrait dire que les sauvages ne sont pas méchants précisément, parce qu’ils ne savent pas ce que c’est qu’être bons ; car ce n’est ni le développement des lumières, ni le frein de la loi, mais le calme des passions, et l’ignorance du vice qui les empêche de mal faire ; tanto plus in illis proficit vitiorum ignoratio, quàm in his cognitio virtutis. Il y a d’ailleurs un autre principe que Hobbes n’a point aperçu et qui, ayant été donné à l’homme pour adoucir, en certaines circonstances, la férocité de son amour-propre, ou le désir de se conserver avant la naissance de cet amour (Note 15), tempère l’ardeur qu’il a pour son bien-être par une répugnance innée à voir souffrir son semblable. Je ne crois pas avoir aucune contradiction à craindre, en accordant à l’homme la seule vertu naturelle, qu’ait été forcé de reconnaître le détracteur le plus outré des vertus humaines. Je parle de la pitié, disposition convenable à des êtres aussi faibles, et sujets à autant de maux que nous le sommes ; vertu d’autant plus universelle et d’autant plus utile à l’homme qu’elle précède en lui l’usage de toute réflexion, et si naturelle que les bêtes mêmes en donnent quelquefois des signes sensibles. Sans parler de la tendresse des mères pour leurs petits, et des périls qu’elles bravent pour les en garantir, on observe tous les jours la répugnance qu’ont les chevaux à fouler aux pieds un corps vivant ; un animal ne passe point sans inquiétude auprès d’un animal mort de son espèce ; il y en a même qui leur donnent une sorte de sépulture ; et les tristes mugissements du bétail entrant dans une boucherie annoncent l’impression qu’il reçoit de l’horrible spectacle qui le frappe. On voit avec plaisir l’auteur de la fable des Abeilles, forcé de reconnaître l’homme pour un être compatissant et sensible, sortir, dans l’exemple qu’il en donne, de son style froid et subtil, pour nous offrir la pathétique image d’un homme enfermé qui aperçoit au-dehors une bête féroce arrachant un enfant du sein de sa mère, brisant sous sa dent meurtrière les faibles membres, et déchirant de ses ongles les entrailles palpitantes de cet enfant. Quelle affreuse agitation n’éprouve point ce témoin d’un événement auquel il ne prend aucun intérêt personnel ? Quelles angoisses ne souffre-t-il pas à cette vue, de ne pouvoir porter aucun secours à la mère évanouie, ni à l’enfant expirant ?',
      zh: '我们尤其不要跟着霍布斯得出结论说：人只因毫无善的观念，便天生是恶的；人只因不知美德，便是邪恶败坏的；人只要认为自己对同类并无效劳的义务，就总是拒绝向同类施以援手；或是人凭着自己理直气壮地对所需之物享有的权利，便狂妄地自以为是整个宇宙唯一的所有者。霍布斯极其敏锐地看出了自然法的种种现代定义的缺陷，但他从自己的定义中推演出的结论却表明，他对自然法的理解同样不免谬误。倘若顺着他所确立的各项原则进行推理，这位作者原本应当说：既然自然状态是我们对自我保存的关切最不至于妨害他人自我保存的状态，这一状态因而便最适宜于和平，也最切合于人类。他之所以说出恰恰相反的话，是因为他不合时宜地把满足一大堆激情的需要塞进了野蛮人对自我保存的关切之中，而那些激情其实是社会的产物，正是它们才使法律变得必不可少。他说，[恶人就是一个强壮的孩童]{#g-di-p1b-15}；问题还有待查明，野蛮人究竟是不是一个强壮的孩童。就算退一步把这一点让给他，他又能从中得出什么结论呢？无非是说，这个人强壮有力之时，倘若也像他孱弱无力之时那样依附于他人，那他便没有干不出来的恣睢暴行：母亲喂奶稍迟，他便会殴打母亲；某个年幼的弟弟妨碍了他，他便会掐死弟弟；另一个弟弟撞着或惊扰了他，他便会咬对方的腿。然而在自然状态中，强壮有力与依附他人乃是两个自相矛盾的假定：人依附他人之时是孱弱的，而在变得强壮有力之前，他早就已经独立自主了。霍布斯没有看到，正如我们的法学家所声称的那样阻碍野蛮人运用理性的同一个原因，同时也阻碍了他们像霍布斯自己所声称的那样滥用自身的能力；因此我们大可以说，野蛮人之所以不恶，恰恰是因为他们不知道什么是善；因为阻止他们作恶的，既不是智识的发展，也不是法律的羁勒，而是激情的平静与对恶习的无知：[在他们身上，不知恶习所收之效，竟远胜于在后者身上，认识美德所得之益]{#g-di-p1b-16}。此外还有另一条霍布斯完全不曾察觉的原则：它之所以被赋予人类，是为了在某些境况下缓和[他那自尊的凶悍——或者说，在这种自尊产生之前的自我保存欲望]{#g-di-p1b-17}——借着一种不忍目睹同类受苦的先天厌恶感，来调和他谋求自身福祉的热切冲动。我把连那位对人类美德最极端的贬损者也不得不承认的唯一自然美德归给人类，想来不至于有任何遭到反驳之虞。我说的便是怜悯——对于像我们这样脆弱、又受制于如此众多祸患的存在者而言，这是一种再相宜不过的禀性；这种美德在人身上先于一切反思的运用，因而对人类也就越发普遍、越发有益；它又是如此自然，就连野兽有时也会流露出显著的迹象。且不说母兽对幼崽的温存，以及为护卫幼崽而甘冒的重重险阻，人们每天都能看到马儿不肯用蹄子践踏活生生的躯体；动物走过同类的尸骸旁，无不焦躁不安，有些动物甚至还会给死去的同类做某种掩埋；而牲畜步入屠宰场时发出的悲鸣，也表明眼前的惨烈景象给了它何等强烈的触动。人们欣喜地看到，[《蜜蜂的寓言》的作者]{#g-di-p1b-18}在被迫承认人是一种富于同情与感触的存在者时，在他所举的例子里摆脱了他一贯冷峻刁钻的笔调，为我们呈上一幅动人心魄的画面：一个被囚禁在屋内的人，望见屋外一头猛兽从母亲怀里夺走一个幼儿，用致命的利齿咬碎那稚弱的四肢，又用利爪撕裂这孩子仍在跳动的脏腑。这桩惨剧同这名目击者毫无个人利害关系，他心中却掀起了何等剧烈的惊涛骇浪！眼见晕厥的母亲与垂死的孩子而爱莫能助，他又承受着何等揪心的煎熬！',
      glosses: [
        {
          id: 'g-di-p1b-15',
          anchor: '恶人就是一个强壮的孩童',
          content:
            '语出霍布斯《论公民》（**De Cive**）1647 年阿姆斯特丹第二版新增《致读者序》（**Praefatio ad Lectores**；塞缪尔·索比埃 1649 年法译本），拉丁原文作 **Malus ergo vir idem fere est quod puer robustus, vel vir animo puerili**（常凝缩为 **Malus est puer robustus**）。霍布斯在序言中论证道：幼童还未接受理性与法律规训，欲求不遂便啼哭动怒甚至殴打父母，只因四肢无力伤人才免被称为恶人；成年恶人不过是躯体长成强壮、心智却依然停留在孩童不受理性约束状态的自然人。',
        },
        {
          id: 'g-di-p1b-16',
          anchor: '在他们身上，不知恶习所收之效，竟远胜于在后者身上，认识美德所得之益',
          content:
            '原文直接征引拉丁名句 **tanto plus in illis proficit vitiorum ignoratio, quam in his cognitio virtutis**，出自古罗马史家马库斯·尤尼亚努斯·查士丁（约公元二至三世纪）节编自庞培·特罗古斯通史的《腓力史概要》（**Epitoma Historiarum Philippicarum**）第二卷第二章第 15 节。原段将黑海北岸不立田界、不知金银私有与成文法典的游牧部族斯基泰人（**illis**，「他们」）同讲求哲学与伦理学说的希腊人（**his**，「后者」）相对比，称赞斯基泰人凭天然淳朴便实现了希腊人靠哲人漫长教诲仍未能企及的节制与公道。',
        },
        {
          id: 'g-di-p1b-17',
          anchor: '他那自尊的凶悍——或者说，在这种自尊产生之前的自我保存欲望',
          content:
            '法文 **amour-propre**（自尊）在十七世纪法国道德家传统中泛指一切自我关切；此处特意补入「在这种自尊产生之前的自我保存欲望」加以严格限定，将其与后文 § 25 的 **amour de soi-même**（自爱，仅关乎自我保存与个体福祉的自然情感）区分开来，而把 **amour-propre** 界定为唯有在社会比较中才会滋生的人为激情（原书在此处挂载卷末「注十五」专条辨析这两个核心术语）。',
        },
        {
          id: 'g-di-p1b-18',
          anchor: '《蜜蜂的寓言》的作者',
          content:
            '即出生于荷兰鹿特丹、移居伦敦行医的哲学家伯纳德·曼德维尔（Bernard Mandeville，1670—1733）。其代表作《蜜蜂的寓言：或私恶即公利》（**The Fable of the Bees: or, Private Vices, Publick Benefits**，1714 年初版，1723 年增补《论慈善与慈善学校》，让·贝尔特朗 1740 年阿姆斯特丹四卷本法译本）把人类一切美德皆拆解为虚荣、骄傲与政客教化的产物，故前句称之为「对人类美德最极端的贬损者」。但在《论慈善与慈善学校》中，曼德维尔承认怜悯（**Pity or Compassion**）是先于道德理性的先天情感，并设想一名被锁在底层室内的旁观者隔着铁栅窗目睹院外一头散放的大母猪（**overgrown Sow**，此处化作「一头猛兽」）拱倒并撕咬吞噬两岁幼童的惨烈一幕，以此说明纵使毫无个人利害，感官目击本身亦足以激起无法抑制的恻隐剧痛。',
        },
      ],
    },
    {
      id: 'di-p1b-p22',
      type: 'paragraph',
      num: '§ 22',
      fr: 'Tel est le pur mouvement de la nature, antérieur à toute réflexion : telle est la force de la pitié naturelle, que les moeurs les plus dépravées ont encore peine à détruire, puisqu’on voit tous les jours dans nos spectacles s’attendrir et pleurer aux malheurs d’un infortuné tel, qui, s’il était à la place du tyran, aggraverait encore les tourments de son ennemi ; semblable au sanguinaire Sylla, si sensible aux maux qu’il n’avait pas causés, ou à cet Alexandre de Phère qui n’osait assister à la représentation d’aucune tragédie, de peur qu’on ne le vît gémir avec Andromaque et Priam, tandis qu’il écoutait sans émotion les cris de tant de citoyens qu’on égorgeait tous les jours par ses ordres :',
      zh: '这便是先于一切反思的自然纯粹冲动；这便是自然怜悯的力量，纵使最败坏的风俗也难以将它彻底摧毁，因为我们每天在剧场里都能看到：某个人倘若身居暴君之位，原本还会变本加厉地折磨自己的仇敌，可面对舞台上某个苦命人的厄运，他照样会动容落泪；这正像[嗜血的苏拉]{#g-di-p1b-19}对自己并未造成的苦难那样敏感，又像那个[费莱的亚历山大]{#g-di-p1b-20}不敢出席任何悲剧演出，生怕别人看见他同安德洛玛刻与普里阿摩斯一道哀叹，而对于每天奉他之命惨遭屠戮的众多公民的惨叫，他却听之无动于衷：',
      glosses: [
        {
          id: 'g-di-p1b-19',
          anchor: '嗜血的苏拉',
          content:
            '卢基乌斯·科尔内利乌斯·苏拉（Lucius Cornelius Sulla，前 138—前 78），罗马共和国末期独裁官。前 82 年率军进占罗马后首创「公敌宣告」（**proscriptio**）株连名单，悬赏屠杀政敌数千人；据普鲁塔克《苏拉传》载，他在政治清算中冷酷嗜血，在私人交谊与剧场观剧等非关自身权位宿怨的场合却极易动情流泪。',
        },
        {
          id: 'g-di-p1b-20',
          anchor: '费莱的亚历山大',
          content:
            '古希腊色萨利地区费莱城邦僭主（前 369—前 358 年在位），以把活人缝入兽皮纵猎犬撕咬或活埋屠戮民众的暴虐闻名。典出普鲁塔克《佩洛皮达斯传》第 29 章第 4—6 节（蒙田《随笔集》第二卷第二十七章亦曾转引）：一次他观看名角演出欧里庇得斯悲剧《特洛伊妇女》（剧中展现特洛伊陷落后赫克托耳遗孀**安德洛玛刻**爱子被摔死、老王**普里阿摩斯**阖族覆灭的惨祸），竟悲恸流泪，仓皇起身退席，事后托人向演员解释自己离场并非轻视其演技，而是羞于让国民看见：一个从未怜悯过自己所杀害的任何公民的统治者，竟会为赫卡柏与安德洛玛刻的苦难哭泣。',
        },
      ],
    },
    {
      id: 'di-p1b-p23',
      type: 'verse',
      num: '§ 23',
      fr: 'Mollissima corda\nHumano generi dare se natura fatetur,\nQuæ lacrymas dedit.',
      zh: '至为柔软的心肠，\n自然已明示赐予人类，\n[只因她把眼泪赐下]{#g-di-p1b-21}。',
      glosses: [
        {
          id: 'g-di-p1b-21',
          anchor: '只因她把眼泪赐下',
          content:
            '拉丁原诗作：**Mollissima corda / Humano generi dare se natura fatetur, / Quæ lacrymas dedit.** 出自古罗马讽刺诗人德西姆斯·尤尼乌斯·尤维纳利斯（约 55—138）《讽刺诗集》（**Saturae**）第十五首第 131—133 行。该诗借公元 127 年罗马治下上埃及两镇居民因宗教狂热冲突而发生生啖敌尸的暴行，将残忍狂迷同自然赋予人类的同情泪水相对照；紧接引句之后的第 133 行下半句作 **haec nostri pars optima sensus**（「这便是我们感性中最美好的一部分」）。',
        },
      ],
    },
    {
      id: 'di-p1b-p24',
      type: 'paragraph',
      num: '§ 24',
      fr: 'Mandeville a bien senti qu’avec toute leur morale les hommes n’eussent jamais été que des monstres, si la nature ne leur eût donné la pitié à l’appui de la raison : mais il n’a pas vu que de cette seule qualité découlent toutes les vertus sociales qu’il veut disputer aux hommes. En effet, qu’est-ce que la générosité, la clémence, l’humanité, sinon la pitié appliquée aux faibles, aux coupables, ou à l’espèce humaine en général ? La bienveillance et l’amitié même sont, à le bien prendre, des productions d’une pitié constante, fixée sur un objet particulier : car désirer que quelqu’un ne souffre point, qu’est-ce autre chose que désirer qu’il soit heureux ? Quand il serait vrai que la commisération ne serait qu’un sentiment qui nous met à la place de celui qui souffre, sentiment obscur et vif dans l’homme sauvage, développé, mais faible dans l’homme civil, qu’importerait cette idée à la vérité de ce que je dis, sinon de lui donner plus de force ? En effet, la commisération sera d’autant plus énergique que l’animal spectateur s’identifiera intimement avec l’animal souffrant. Or il est évident que cette identification a dû être infiniment plus étroite dans l’état de nature que dans l’état de raisonnement. C’est la raison qui engendre l’amour-propre, et c’est la réflexion qui le fortifie ; c’est elle qui replie l’homme sur lui-même ; c’est elle qui le sépare de tout ce qui le gêne et l’afflige : c’est la philosophie qui l’isole ; c’est par elle qu’il dit en secret, à l’aspect d’un homme souffrant : péris si tu veux, je suis en sûreté. Il n’y a plus que les dangers de la société entière qui troublent le sommeil tranquille du philosophe, et qui l’arrachent de son lit. On peut impunément égorger son semblable sous sa fenêtre ; il n’a qu’à mettre ses mains sur ses oreilles et s’argumenter un peu pour empêcher la nature qui se révolte en lui de l’identifier avec celui qu’on assassine. L’homme sauvage n’a point cet admirable talent ; et faute de sagesse et de raison, on le voit toujours se livrer étourdiment au premier sentiment de l’humanité. Dans les émeutes, dans les querelles des rues, la populace s’assemble, l’homme prudent s’éloigne : c’est la canaille, ce sont les femmes des halles, qui séparent les combattants, et qui empêchent les honnêtes gens de s’entr’égorger.',
      zh: '曼德维尔看得很清楚，倘若自然不曾赋予人类怜悯以佐助理性，人类纵有全套道德，也终归不过是一群怪物；但他却没有看到，他极力想否认人类拥有的那一切社会美德，实则全都源出这一种品质。事实上，慷慨、宽仁、人道，除了把怜悯施之于弱者、罪人或整个人类之外，还能是什么呢？细究起来，就连善意与友谊，也是持久固定在某一特定对象身上的怜悯所结出的果实：因为希望某人不受苦，除了希望他幸福之外，又能是什么别的意思呢？退一步说，就算恻隐之心当真不过是一种使我们设身处地处于受苦者位置的情感——这种情感在野蛮人身上朦胧而强烈，在文明人身上虽经发展却软弱无力——这一看法除了使我所说的真理更加有力之外，于它又能有什么妨碍呢？事实上，旁观的动物同受苦的动物认同得越是亲切，恻隐之心便越是强烈。而显而易见的是，这种认同在自然状态中必定比在推理状态中紧密无数倍。正是理性催生了自尊，也正是反思强化了自尊；正是反思使人蜷缩回自身之中，使人同那一切令他烦扰和痛苦的事物隔绝开来；正是哲学将人孤立起来，正是借着哲学，他在见到一个受苦之人时才会暗自说道：**你要死便死吧，我可是安全的。**如今只剩下危及整个社会的险情，才会惊扰哲学家安稳的酣眠，把他从床榻上拽起来。人们大可在他的窗下肆无忌惮地割断他同类的喉咙；他只需双手捂住耳朵，同自己稍微辩证几句，便能压住内心奋起反抗的天性，不让自己同那个正遭谋杀的人产生认同。野蛮人可没有这般绝妙的本领；由于缺乏智慧与理性，人们总看见他冒冒失失地听凭最初那股人道情感的驱使。在骚乱中、在街头斗殴中，平民百姓聚拢过来，审慎明哲的人却远远避开：正是贩夫走卒，正是[菜市妇人]{#g-di-p1b-22}，上前拉开了斗殴双方，拦住那些体面人，不让他们自相残杀。',
      glosses: [
        {
          id: 'g-di-p1b-22',
          anchor: '菜市妇人',
          content:
            '法文作 **les femmes des halles**（亦称 **poissardes**），特指巴黎市中心中央大菜市（Les Halles）卖鱼卖菜的底层劳动妇女，在十八世纪巴黎社会与通俗文学中以言辞泼辣直率、见事敢闯敢拦著称；后半句与之对举的「体面人」（**les honnêtes gens**）在古典时代法语中则专指讲究门第礼仪、动辄拔剑决斗的上流绅士阶层。',
        },
      ],
    },
    {
      id: 'di-p1b-p25',
      type: 'paragraph',
      num: '§ 25',
      fr: 'Il est donc certain que la pitié est un sentiment naturel, qui, modérant dans chaque individu l’activité de l’amour de soi-même, concourt à la conservation mutuelle de toute l’espèce. C’est elle qui nous porte sans réflexion au secours de ceux que nous voyons souffrir : c’est elle qui, dans l’état de nature, tient lieu de lois, de moeurs et de vertu, avec cet avantage que nul n’est tenté de désobéir à sa douce voix : c’est elle qui détournera tout sauvage robuste d’enlever à un faible enfant, ou à un vieillard infirme, sa subsistance acquise avec peine, si lui-même espère pouvoir trouver la sienne ailleurs ; c’est elle qui, au lieu de cette maxime sublime de justice raisonnée : Fais à autrui comme tu veux qu’on te fasse, inspire à tous les hommes cette autre maxime de bonté naturelle bien moins parfaite, mais plus utile peut-être que la précédente : Fais ton bien avec le moindre mal d’autrui qu’il est possible. C’est, en un mot, dans ce sentiment naturel, plutôt que dans des arguments subtils, qu’il faut chercher la cause de la répugnance que tout homme éprouverait à mal faire, même indépendamment des maximes de l’éducation. Quoiqu’il puisse appartenir à Socrate, et aux esprits de sa trempe, d’acquérir de la vertu par raison, il y a longtemps que le genre humain ne serait plus, si sa conservation n’eût dépendu que des raisonnements de ceux qui le composent.',
      zh: '由此可以断定，怜悯是一种自然情感，它在每一个体身上节制着自爱的活跃冲动，从而有助于整个物种的相互保存。正是它使我们不假思索地去救助我们所见到的受苦之人；正是它在自然状态中取代了法律、风俗与美德的地位，而且还具有无人想要违逆它那温柔声音的优越之处；正是它会使任何一个强壮的野蛮人，只要指望自己在别处还能找到食物，便不忍从孱弱的孩童或衰迈的老人手中夺走他们好不容易得来的口粮；也正是它，不用推理所得的正义那条崇高格言「[你要别人怎样待你，你就怎样待别人]{#g-di-p1b-23}」，而是把另一条远没有那么完善、却或许比前一条更有用的自然善意格言注入所有人的心中：**在尽可能少损害他人的前提下谋求你自己的利益。**总而言之，任何人在不受教育准则影响的情况下，对于作恶仍会感到反感，其根源必须到这种自然情感之中、而不是到精微玄妙的论证之中去寻找。纵使苏格拉底以及具有他那种气魄的心灵或许能够凭理性获得美德，倘若人类的保存仅仅仰仗组成人类的那些人的推理，人类早就已经不复存在了。',
      glosses: [
        {
          id: 'g-di-p1b-23',
          anchor: '你要别人怎样待你，你就怎样待别人',
          content:
            '即基督教《新约》著名的「黄金律」，见《马太福音》第 7 章第 12 节（「无论何事，你们愿意人怎样待你们，你们也要怎样待人」）及《路加福音》第 6 章第 31 节。十七世纪自然法学派（如霍布斯《论公民》第三章第 26 节、《利维坦》第十四至十五章，以及普芬道夫和洛克）普遍将这条黄金律奉为理性自然法最简明的总纲，但其运作须以主体在反思中进行人我角色互换与对等核算为前提。',
        },
      ],
    },
    {
      id: 'di-p1b-p26',
      type: 'paragraph',
      num: '§ 26',
      fr: 'Avec des passions si peu actives, et un frein si salutaire, les hommes plutôt farouches que méchants, et plus attentifs à se garantir du mal qu’ils pouvaient recevoir que tentés d’en faire à autrui, n’étaient pas sujets à des démêlés fort dangereux : comme ils n’avaient entre eux aucune espèce de commerce, qu’ils ne connaissaient par conséquent ni la vanité, ni la considération, ni l’estime, ni le mépris, qu’ils n’avaient pas la moindre notion du tien et du mien, ni aucune véritable idée de la justice, qu’ils regardaient les violences qu’ils pouvaient essuyer comme un mal facile à réparer, et non comme une injure qu’il faut punir, et qu’ils ne songeaient pas même à la vengeance si ce n’est peut-être machinalement et sur-le-champ, comme le chien qui mord la pierre qu’on lui jette, leurs disputes eussent eu rarement des suites sanglantes, si elles n’eussent point eu de sujet plus sensible que la pâture : mais j’en vois un plus dangereux, dont il me reste à parler.',
      zh: '既然激情如此平淡寡欲，又有如此有益的羁勒，人们便只是野性难驯而非心地险恶，更多是留心防范自己可能遭受的伤害，而不是存心去伤害别人，因而并不容易陷入十分危险的争端：由于他们彼此之间没有任何交往，随之也就既不知道虚荣、体面，也不知道敬重、轻蔑；他们对「你的」和「我的」没有丝毫概念，也没有任何真正的正义观念；对于自己可能遭受的暴力，他们只当作一件容易弥补的损害，而不当作一桩必须惩办的侮辱；他们甚至连复仇都想不到，除非或许只是机械地、当场本能地发作一下，[就像狗去咬人家扔向它的石头一样]{#g-di-p1b-24}。因此，倘若他们的争执没有比觅食更敏感的起因，便极少会酿成流血的后果。不过，我确实看到了一个更危险的起因，这正是我接下来还要谈论的。',
      glosses: [
        {
          id: 'g-di-p1b-24',
          anchor: '就像狗去咬人家扔向它的石头一样',
          content:
            '古典哲学常用的无反思泄愤譬喻，源出柏拉图《理想国》第五卷 469e（苏格拉底讥讽战场上不去追击凶手、反倒剥劫阵亡者尸体的士兵，有如恶犬不去咬投石之人，只顾扑咬掷向自己的石块；亦见亚里士多德《修辞学》第二卷第三章 1380b 与老普林尼《自然史》第二十九卷第三十二章）。',
        },
      ],
    },
    {
      id: 'di-p1b-p27',
      type: 'paragraph',
      num: '§ 27',
      fr: 'Parmi les passions qui agitent le cœur de l’homme, il en est une ardente, impétueuse, qui rend un sexe nécessaire à l’autre, passion terrible qui brave tous les dangers, renverse tous les obstacles, et qui dans ses fureurs semble propre à détruire le genre humain qu’elle est destinée à conserver. Que deviendront les hommes en proie à cette rage effrénée et brutale, sans pudeur, sans retenue, et se disputant chaque jour leurs amours au prix de leur sang ?',
      zh: '在搅动人心的诸般激情当中，有一种炽烈而狂暴的激情，使一个性别对另一个性别成为必不可少的存在；这种可怕的激情敢冒一切艰险，冲决一切阻碍，在它狂怒发作之时，简直像要毁灭它本应加以保存的人类。一旦人们沦为这股肆无忌惮的粗野狂热的猎物，毫无羞耻，毫无节制，每天不惜流血拼命去争夺欢爱，他们将会变成什么样子呢？',
    },
    {
      id: 'di-p1b-p28',
      type: 'paragraph',
      num: '§ 28',
      fr: 'Il faut convenir d’abord que plus les passions sont violentes, plus les lois sont nécessaires pour les contenir : mais outre que les désordres et les crimes que celles-ci causent tous les jours parmi nous montrent assez l’insuffisance des lois à cet égard, il serait encore bon d’examiner si ces désordres ne sont point nés avec les lois mêmes ; car alors, quand elles seraient capables de les réprimer, ce serait bien le moins qu’on en dût exiger que d’arrêter un mal qui n’existerait point sans elles.',
      zh: '首先必须承认，激情越是剧烈，就越需要法律来加以约束；然而，且不说这些激情每天在我们当中酿成的种种祸乱与罪行，已足以表明法律在这方面是何等力不从心，我们还大有必要查考一下，这些祸乱莫非恰恰是随着法律本身一同诞生的？因为果真如此，就算法律有能力镇压这些祸乱，要求法律去制止一种没有法律就根本不会存在的祸害，也不过是对法律最起码的要求罢了。',
    },
    {
      id: 'di-p1b-p29',
      type: 'paragraph',
      num: '§ 29',
      fr: 'Commençons par distinguer le moral du physique dans le sentiment de l’amour. Le physique est ce désir général qui porte un sexe à s’unir à l’autre ; le moral est ce qui détermine ce désir et le fixe sur un seul objet exclusivement, ou qui du moins lui donne pour cet objet préféré un plus grand degré d’énergie. Or il est facile de voir que le moral de l’amour est un sentiment factice ; né de l’usage de la société, et célébré par les femmes avec beaucoup d’habileté et de soin pour établir leur empire, et rendre dominant le sexe qui devrait obéir. Ce sentiment étant fondé sur certaines notions du mérite ou de la beauté qu’un sauvage n’est point en état d’avoir, et sur des comparaisons qu’il n’est point en état de faire, doit être presque nul pour lui. Car comme son esprit n’a pu se former des idées abstraites de régularité et de proportion, son coeur n’est point non plus susceptible des sentiments d’admiration et d’amour qui, même sans qu’on s’en aperçoive, naissent de l’application de ces idées ; il écoute uniquement le tempérament qu’il a reçu de la nature, et non le goût qu’il n’a pu acquérir, et toute femme est bonne pour lui.',
      zh: '让我们先在爱情这种情感中把精神方面同生理方面区分开来。生理方面是促使一个性别同另一个性别结合的普遍欲望；精神方面则是限定这一欲望，使它专一地固定在唯一对象身上，或者至少使它对这一偏爱的对象迸发出更强烈冲动的东西。不难看出，爱情的精神方面是一种人为的情感：它诞生于社会习俗，又被妇女们极其巧妙而精心地加以颂扬，借以确立她们的统治，使本该顺从的那个性别反倒占居支配地位。由于这种情感建立在某种关于才德或美貌的观念之上——野蛮人根本无力抱有这类观念，也建立在种种比较之上——野蛮人根本无力作出这类比较，因此它对野蛮人来说必定近乎乌有。既然他的心智无法形成匀称与比例之类的抽象观念，他的心灵自然也就无从产生那些即便在人不知不觉间也是由运用这些观念而滋生出来的倾慕与爱恋之情；他唯独听从自己禀受自自然的体魄欲求，而不听从自己根本无由习得的审美品味，任何一个女人对他都一样合适。',
    },
    {
      id: 'di-p1b-p30',
      type: 'paragraph',
      num: '§ 30',
      fr: 'Bornés au seul physique de l’amour, et assez heureux pour ignorer ces préférences qui en irritent le sentiment et en augmentent les difficultés, les hommes doivent sentir moins fréquemment et moins vivement les ardeurs du tempérament et par conséquent avoir entre eux des disputes plus rares, et moins cruelles. L’imagination, qui fait tant de ravages parmi nous, ne parle point à des coeurs sauvages ; chacun attend paisiblement l’impulsion de la nature, s’y livre sans choix, avec plus de plaisir que de fureur, et le besoin satisfait, tout le désir est éteint.',
      zh: '人们既然仅限于爱情的生理方面，又有幸不知晓那些刺激情欲、徒增阻碍的偏爱取舍，他们感受到体魄燥热的次数必定更少，程度也更缓和，彼此间的争执随之也就更罕见、更少残酷。在我们当中造成如此深重祸害的想象力，对野蛮人的心灵根本无话可说；每个人只是平静地等待自然的冲动，不加挑拣地顺应它，愉悦多于狂暴，需要一旦满足，一切欲望便随之熄灭。',
    },
    {
      id: 'di-p1b-p31',
      type: 'paragraph',
      num: '§ 31',
      fr: 'C’est donc une chose incontestable que l’amour même, ainsi que toutes les autres passions, n’a acquis que dans la société cette ardeur impétueuse qui le rend si souvent funeste aux hommes, et il est d’autant plus ridicule de représenter les sauvages comme s’entr’égorgeant sans cesse pour assouvir leur brutalité, que cette opinion est directement contraire à l’expérience, et que les Caraïbes, celui de tous les peuples existants qui jusqu’ici s’est écarté le moins de l’état de nature, sont précisément les plus paisibles dans leurs amours, et les moins sujets à la jalousie, quoique vivant sous un climat brûlant qui semble toujours donner à ces passions une plus grande activité.',
      zh: '因此，有一点是无可争辩的：就连爱情本身，也同其余一切激情一样，只有在社会之中才获得了那股往往给人类带来灭顶之灾的狂暴热度。把野蛮人描绘成整天为发泄兽欲而自相残杀，那就更加荒谬可笑了，因为这种看法同经验直接相悖：加勒比人是现存一切民族中迄今偏离自然状态最少的一个民族，尽管他们生活在似乎总会赋予这类激情更强活力的酷热气候之下，他们在情爱上却恰恰最为平和，也最不容易产生嫉妒。',
    },
    {
      id: 'di-p1b-p32',
      type: 'paragraph',
      num: '§ 32',
      fr: 'À l’égard des inductions qu’on pourrait tirer dans plusieurs espèces d’animaux, des combats des mâles qui ensanglantent en tout temps nos basses-cours ou qui font retenir au printemps nos forêts de leurs cris en se disputant la femelle, il faut commencer par exclure toutes les espèces où la nature a manifestement établi dans la puissance relative des sexes d’autres rapports que parmi nous : ainsi les combats des coqs ne forment point une induction pour l’espèce humaine. Dans les espèces où la proportion est mieux observée, ces combats ne peuvent avoir pour causes que la rareté des femelles eu égard au nombre des mâles, ou les intervalles exclusifs durant lesquels la femelle refuse constamment l’approche du mâle, ce qui revient à la première cause ; car si chaque femelle ne souffre le mâle que durant deux mois de l’année, c’est à cet égard comme si le nombre des femelles était moindre des cinq sixièmes. Or aucun de ces deux cas n’est applicable à l’espèce humaine où le nombre des femelles surpasse généralement celui des mâles, et où l’on n’a jamais observé que même parmi les sauvages les femelles aient, comme celles des autres espèces, des temps de chaleur et d’exclusion. De plus parmi plusieurs de ces animaux, toute l’espèce entrant à la fois en effervescence, il vient un moment terrible d’ardeur commune, de tumulte, de désordre, et de combat : moment qui n’a point lieu parmi l’espèce humaine où l’amour n’est jamais périodique. On ne peut donc pas conclure des combats de certains animaux pour la possession des femelles que la même chose arriverait à l’homme dans l’état de nature ; et quand même on pourrait tirer cette conclusion, comme ces dissensions ne détruisent point les autres espèces, on doit penser au moins qu’elles ne seraient pas plus funestes à la nôtre, et il est très apparent qu’elles y causeraient encore moins de ravage qu’elles ne font dans la société, surtout dans les pays où les moeurs étant encore comptées pour quelque chose, la jalousie des amants et la vengeance des époux causent chaque jour des duels, des meurtres, et pis encore ; où le devoir d’une éternelle fidélité ne sert qu’à faire des adultères, et où les lois mêmes de la continence et de l’honneur étendent nécessairement la débauche, et multiplient les avortements.',
      zh: '至于有人或许会从好几种动物那里引申推论——雄兽为争夺雌兽而厮杀，一年到头使我们的禽畜院落血迹斑斑，或是在春天令我们的森林回荡着它们的嘶吼——那就必须首先排除一切自然在两性相对力量上明显确立了不同于人类比例的物种：因此，公鸡相斗绝不能用来推论人类。在两性比例更为接近的物种当中，这类争斗的原因只能要么是雌性数量相对于雄性而言过于稀少，要么是雌性在排斥期内一概拒绝雄性接近，而后者归根结底也等于前一个原因；因为倘若每只雌兽一年之中只有两个月容许雄兽交配，在这方面也就无异于雌兽的数量减少了六分之五。然而这两种情形没有一种适用于人类：在人类当中，女性的人数通常多于男性，而且人们也从未观察到——哪怕在野蛮人当中也一样——女性会像其他物种的雌性那样有发情期与排斥期之分。此外，在那好些种动物当中，整个物种在同一时间一齐陷入躁动，于是便会出现一个共同狂热、喧嚣、混乱与搏斗的可怕时刻；而在情欲从无周期性可言的人类当中，这样的时刻根本不存在。因此，绝不能从某些动物为占有雌性而发生的争斗，推论出处于自然状态中的人也会发生同样的情形；退一步说，就算可以得出这一结论，既然这类纷争并未毁灭其他物种，我们至少也应当想到，它对我们这一物种同样不至于酿成更大的灾祸，而且显而易见，它在自然状态中所造成的祸害，必定还远不如它在社会中所造成的那么深重——尤其是在那些尚把风尚礼教当一回事的国度里，情人的嫉妒与丈夫的报复每天都在引发决斗、凶杀乃至更不堪的惨剧；在那里，终身忠贞的义务只起到了制造通奸的作用，而贞洁与名誉的律条本身反倒必然助长了淫乱，并使堕胎层出不穷。',
    },
    {
      id: 'di-p1b-p33',
      type: 'paragraph',
      num: '§ 33',
      fr: 'Concluons qu’errant dans les forêts sans industrie, sans parole, sans domicile, sans guerre, et sans liaisons, sans nul besoin de ses semblables, comme sans nul désir de leur nuire, peut-être même sans jamais en reconnaître aucun individuellement, l’homme sauvage sujet à peu de passions, et se suffisant à lui-même, n’avait que les sentiments et les lumières propres à cet état, qu’il ne sentait que ses vrais besoins, ne regardait que ce qu’il croyait avoir intérêt de voir, et que son intelligence ne faisait pas plus de progrès que sa vanité. Si par hasard il faisait quelque découverte, il pouvait d’autant moins la communiquer qu’il ne reconnaissait pas même ses enfants. L’art périssait avec l’inventeur ; il n’y avait ni éducation ni progrès, les générations se multipliaient inutilement ; et chacune partant toujours du même point, les siècles s’écoulaient dans toute la grossièreté des premiers âges, l’espèce était déjà vieille, et l’homme restait toujours enfant.',
      zh: '让我们由此作出结论吧：野蛮人在森林中漂泊游荡，没有技艺，没有言语，没有居所，没有战争，也没有彼此间的联结，既毫无求助于同类的需要，也毫无加害于同类的欲望，甚至或许从来不曾把任何一个同类当作特定个体认出来过；他很少受激情的摆布，完全自给自足，只拥有切合于这一状态的情感与智识，只感受自己真正的需要，只注视自己认为有切身关系去看的景物，他的智力同他的虚荣心一样毫无长进。倘若他偶然有所发现，他既连自己的子女都不认识，就更不可能把这项发现传授出去了。技艺随着发明者一道消亡；那里既没有教育，也没有进步，世世代代徒然繁衍更替；由于每一代都永远从同一个起点重新出发，千百年便在初民时代的全部粗朴状态中流逝，**物种已然苍老，而人却始终还是孩童。**',
    },
    {
      id: 'di-p1b-p34',
      type: 'paragraph',
      num: '§ 34',
      fr: 'Si je me suis étendu si longtemps sur la supposition de cette condition primitive, c’est qu’ayant d’anciennes erreurs et des préjugés invétérés à détruire, j’ai cru devoir creuser jusqu’à la racine, et montrer dans le tableau du véritable état de nature combien l’inégalité, même naturelle, est loin d’avoir dans cet état autant de réalité et d’influence que le prétendent nos écrivains.',
      zh: '我之所以就这种原始境况的假定展开如此冗长的论述，是因为既然要破除陈年谬误与根深蒂固的成见，我便认为必须一直深挖到根底，在真正的自然状态的图景中揭示出：哪怕是自然的不平等，在这一状态中所具有的实在性与影响力，也远不像我们那些著作家所声称的那样大。',
    },
    {
      id: 'di-p1b-p35',
      type: 'paragraph',
      num: '§ 35',
      fr: 'En effet, il est aisé de voir qu’entre les différences qui distinguent les hommes, plusieurs passent pour naturelles qui sont uniquement l’ouvrage de l’habitude et des divers genres de vie que les hommes adoptent dans la société. Ainsi un tempérament robuste ou délicat, la force ou la faiblesse qui en dépendent, viennent souvent plus de la manière dure ou efféminée dont on a été élevé que de la constitution primitive des corps. Il en est de même des forces de l’esprit, et non seulement l’éducation met la différence entre les esprits cultivés et ceux qui ne le sont pas, mais elle augmente celle qui se trouve entre les premiers à proportion de la culture ; car qu’un géant et un nain marchent sur la même route, chaque pas qu’ils feront l’un et l’autre donnera un nouvel avantage au géant. Or si l’on compare la diversité prodigieuse d’éducations et de genres de vie qui règne dans les différents ordres de l’état civil, avec la simplicité et l’uniformité de la vie animale et sauvage, où tous se nourrissent des mêmes aliments, vivent de la même manière, et font exactement les mêmes choses, on comprendra combien la différence d’homme à homme doit être moindre dans l’état de nature que dans celui de société, et combien l’inégalité naturelle doit augmenter dans l’espèce humaine par l’inégalité d’institution.',
      zh: '事实上，不难看出，在区分人与人的种种差异当中，有好些被人们当作是自然的差异，其实纯粹是习惯以及人们在社会中所采取的不同生活方式的产物。比方说，体魄的强健或娇弱，以及取决于体魄的力大或力小，往往更多地来自一个人从小是在艰苦磨砺还是在娇生惯养中长大，而不是来自身体原初的禀赋结构。心智的力量也是如此：教育不仅在受过陶冶的心智与未受陶冶的心智之间划出了差别，而且还会随着陶冶程度的高低，成比例地扩大那些受过陶冶的心智彼此之间的差距；因为只要一个巨人与一个侏儒走在同一条路上，他们各自每迈出一步，都会给巨人增添一分新的优势。倘若把公民状态各个等级中盛行的教育与生活方式那惊人的千差万别，同动物式的野蛮生活那单纯划一的状态加以比较——在后一种生活里，人人吃着同样的食物，过着同样的方式，做着一模一样的事情——人们便会明白，在自然状态中人与人的差别必定比在社会状态中小得多，而在人类当中，自然的不平等又必定会因制度造成的不平等而扩大到何种地步。',
    },
    {
      id: 'di-p1b-p36',
      type: 'paragraph',
      num: '§ 36',
      fr: 'Mais quand la nature affecterait dans la distribution de ses dons autant de préférences qu’on le prétend, quel avantage les plus favorisés en tireraient-ils, au préjudice des autres, dans un état de choses qui n’admettrait presque aucune sorte de relation entre eux ? Là où il n’y a point d’amour, de quoi servira la beauté ? Que sert l’esprit à des gens qui ne parlent point, et la ruse à ceux qui n’ont point d’affaires ? J’entends toujours répéter que les plus forts opprimeront les faibles ; mais qu’on m’explique ce qu’on veut dire par ce mot d’oppression. Les uns domineront avec violence, les autres gémiront asservis à tous leurs caprices : voilà précisément ce que j’observe parmi nous, mais je ne vois pas comment cela pourrait se dire des hommes sauvages, à qui l’on aurait même bien de la peine à faire entendre ce que c’est que servitude et domination. Un homme pourra bien s’emparer des fruits qu’un autre a cueillis, du gibier qu’il a tué, de l’antre qui lui servait l’asile ; mais comment viendra-t-il jamais à bout de s’en faire obéir, et quelles pourront être les chaînes de la dépendance parmi des hommes qui ne possèdent rien ? Si l’on me chasse d’un arbre, j’en suis quitte pour aller à un autre ; si l’on me tourmente dans un lieu, qui m’empêchera de passer ailleurs ? Se trouve-t-il un homme d’une force assez supérieure à la mienne, et, de plus, assez dépravé, assez paresseux, et assez féroce pour me contraindre à pourvoir à sa subsistance pendant qu’il demeure oisif ? Il faut qu’il se résolve à ne pas me perdre de vue un seul instant, à me tenir lié avec un très grand soin durant son sommeil, de peur que je ne m’échappe ou que je ne le tue : c’est-à-dire qu’il est obligé de s’exposer volontairement à une peine beaucoup plus grande que celle qu’il veut éviter, et que celle qu’il me donne à moi-même. Après tout cela, sa vigilance se relâche-t-elle un moment ? Un bruit imprévu lui fait-il détourner la tête ? Je fais vingt pas dans la forêt, mes fers sont brisés, et il ne me revoit de sa vie.',
      zh: '退一步说，纵使自然在分配她的禀赋时，当真像人们所声称的那样厚此薄彼，在一种几乎容不下人们彼此发生任何关系的事物状态中，最受偏宠的人又能从中捞到什么损害他人的优势呢？在没有爱情的地方，美貌有什么用？对于不说话的人，机智有什么用？对于毫无事务往来的人，狡黠又有什么用？我老是听人翻来覆去地说，强者会压迫弱者；但请先向我解释一下，「压迫」这个词究竟是什么意思。一些人凭暴力发号施令，另一些人屈从于他们的一切任性妄为而痛苦呻吟：这恰恰是我在我们当中所观察到的景象，但我实在看不出这种话怎么能拿来说野蛮人——你甚至很难让野蛮人听明白什么叫奴役与统治。一个人固然尽可抢走另一个人采摘的果实、猎获的野味，或是霸占对方用作栖身之所的山洞；可是他怎么可能做得到让对方服从自己呢？在一无所有的人们中间，依附的锁链又能是什么呢？有人把我从一棵树上赶走，我大不了换到另一棵树上去；有人在某个地方折腾我，谁又能拦得住我迁往别处？难道真会碰上一个人，力气大过我那么多，而且还堕落、懒惰、凶残到非要逼我在他游手好闲之时替他寻觅生计不可吗？那他就得下定决心一刻也不让我离开他的视线，在他睡觉时还得极其小心地把我捆绑停当，生怕我逃走或是把他杀掉：也就是说，他不得不自愿去承受一种比他想要逃避的辛劳繁重得多、也比他加诸我身上的辛劳繁重得多的苦役。费尽这一切周折之后，只要他的戒备有一刻松懈，只要一声突如其来的响动使他转过头去，我往森林里迈出二十步，我的枷锁便已粉碎，他这一辈子也休想再见到我。',
    },
    {
      id: 'di-p1b-p37',
      type: 'paragraph',
      num: '§ 37',
      fr: 'Sans prolonger inutilement ces détails, chacun doit voir que, les liens de la servitude n’étant formés que de la dépendance mutuelle des hommes et des besoins réciproques qui les unissent, il est impossible d’asservir un homme sans l’avoir mis auparavant dans le cas de ne pouvoir se passer d’un autre ; situation qui n’existant pas dans l’état de nature, y laisse chacun libre du joug et rend vaine la loi du plus fort.',
      zh: '无须再徒劳地铺陈这些细节，谁都应当看得出：既然奴役的纽带仅仅是由人与人的相互依附以及把他们联结在一起的彼此需要所构成的，那么，**如果不先把一个人置于离不开另一个人的境地，便绝无可能奴役这个人**；而这种境地在自然状态中根本不存在，因而自然状态便使人人免受枷锁的羁縻，并使强者之法归于徒劳。',
    },
    {
      id: 'di-p1b-p38',
      type: 'paragraph',
      num: '§ 38',
      fr: 'Après avoir prouvé que l’inégalité est à peine sensible dans l’état de nature, et que son influence y est presque nulle, il me reste à montrer son origine, et ses progrès dans les développements successifs de l’esprit humain. Après avoir montré que la perfectibilité, les vertus sociales et les autres facultés que l’homme naturel avait reçues en puissance ne pouvaient jamais se développer d’elles-mêmes, qu’elles avaient besoin pour cela du concours fortuit de plusieurs causes étrangères qui pouvaient ne jamais naître, et sans lesquelles il fût demeuré éternellement dans sa condition primitive ; il me reste à considérer et à rapprocher les différents hasards qui ont pu perfectionner la raison humaine, en détériorant l’espèce, rendre un être méchant en le rendant sociable, et d’un terme si éloigné amener enfin l’homme et le monde au point où nous les voyons.',
      zh: '在证明了不平等在自然状态中微乎其微、其影响也近乎乌有之后，接下来我还要指明它在人类心智相继发展过程中的起源与演进。在指明了自然人潜在禀受的自我完善能力、社会美德以及其余各项能力绝无可能自行发展起来，而必须仰赖若干本可能永不出现的外部原因偶然汇合——倘若没有那些外因，人便会永远停留在他的原始境况之中——之后，接下来我还要省察并排比那些不同的偶然机缘：正是它们在败坏人类物种的同时完善了人类的理性，在使一个存在者变得合群的同时使他变得险恶，并从如此遥远的起点出发，终究把人与世界带到了我们今日所见的这步田地。',
    },
    {
      id: 'di-p1b-p39',
      type: 'paragraph',
      num: '§ 39',
      fr: 'J’avoue que les événements que j’ai à décrire ayant pu arriver de plusieurs manières, je ne puis me déterminer sur le choix que par des conjectures ; mais outre que ces conjectures deviennent des raisons, quand elles sont les plus probables qu’on puisse tirer de la nature des choses et les seuls moyens qu’on puisse avoir de découvrir la vérité, les conséquences que je veux déduire des miennes ne seront point pour cela conjecturales, puisque, sur les principes que je viens d’établir, on ne saurait former aucun autre système qui ne me fournisse les mêmes résultats, et dont je ne puisse tirer les mêmes conclusions.',
      zh: '我承认，既然我所要描述的那些事件原本可能通过好几种方式发生，我便只能凭猜想来决定取舍；然而，当这些猜想是人们能够从本性事理中推演出来的最合乎情理的猜想，又是人们借以探明真理的唯一途径时，这些猜想本身就成了理由；不仅如此，我要从我的猜想中推演出来的结论，也绝不会因此就变成纯属猜想的东西，因为依据我方才确立的各项原则，无论人们另行构筑任何别的体系，都无一不会为我提供同样的结果，我也无一不能从中得出同样的结论。',
    },
    {
      id: 'di-p1b-p40',
      type: 'paragraph',
      num: '§ 40',
      fr: 'Ceci me dispensera d’étendre mes réflexions sur la la manière dont le laps de temps compense le peu de vraisemblance des événements ; sur la puissance surprenante des causes très légères lorsqu’elles agissent sans relâche ; sur l’impossibilité où l’on est d’un côté de détruire certaines hypothèses, si de l’autre on se trouve hors d’état de leur donner le degré de certitude des faits ; sur ce que deux faits étant donnés comme réels à lier par une suite de faits intermédiaires, inconnus ou regardés comme tels, c’est à l’histoire, quand on l’a, de donner les faits qui les lient ; c’est à la philosophie, à son défaut, de déterminer les faits semblables qui peuvent les lier ; enfin sur ce qu’en matière d’événements, la similitude réduit les faits à un beaucoup plus petit nombre de classes différentes qu’on ne se l’imagine. Il me suffit d’offrir ces objets à la considération de mes juges ; il me suffit d’avoir fait en sorte que les lecteurs vulgaires n’eussent pas besoin de les considérer.',
      zh: '这就使我无须再铺陈我的思考，去详论[时间的流逝如何弥补事件发生可能性之微乎其微，极其轻微的原因一旦持续不断地起作用又具有何等惊人的力量]{#g-di-p1b-25}；去详论某些假说一方面固然无法赋予事实那样的确凿程度，另一方面人们却也根本无从将它们推翻；去详论当两个事实已作为真实给定的两端、需要用一连串未知或被视作未知的中间事实加以衔接时，倘若有历史可稽，便当由历史提供衔接两端的事实，倘若缺乏历史，便当由哲学推定足以衔接两端的同类事实；最后，也无须详论在事件领域中，相似性会把纷繁的事实归约为远比人们想象中少得多的几种不同类别。我只需把这些问题呈交评判我的诸位先生审思便够了；我只需做到让寻常读者无须劳神去思索这些问题，也就够了。',
      glosses: [
        {
          id: 'g-di-p1b-25',
          anchor: '时间的流逝如何弥补事件发生可能性之微乎其微，极其轻微的原因一旦持续不断地起作用又具有何等惊人的力量',
          content:
            '这一方法论直接呼应十八世纪中叶兴起的博物学与早期地质学「均变」思想及概率论：布封在《自然史》第一卷开篇《地球理论与历史》（**Histoire et théorie de la Terre**，1749）中提出，解释山川海陆巨变无须诉诸突发神迹或非常灾变，日常可见的潮汐、水流、风化等细微自然原因经漫长岁月的持续累积即可造成沧海桑田的改观；雅各布·伯努利《猜度术》（1713）以来的概率论亦探讨极低概率事件在近乎无限的时间跨度中转化为必然实现的过程。',
        },
      ],
    },
  ],
};
