import type { BookSection } from '../../../types/book';

export const vppPart1Sections: BookSection[] = [
  {
    id: 'vpp-preliminary',
    roman: 'Preliminary',
    titleOriginal: 'Preliminary',
    titleZh: '引言',
    aiModel: 'Gemini-4-Carbon',
    blocks: [
      {
        id: 'vpp-s00-p01',
        type: 'paragraph',
        num: '§ 01',
        original: 'CITIZENS,',
        zh: '公民们：',
      },
      {
        id: 'vpp-s00-p02',
        type: 'paragraph',
        num: '§ 02',
        original:
          'Before entering into the subject-matter, allow me to make a few preliminary remarks. There reigns now on the Continent a real epidemic of strikes, and a general clamour for a rise of wages. The question will turn up at our Congress. You, as the head of the International Association, ought to have settled convictions upon this paramount question. For my own part, I considered it therefore my duty to enter fully into the matter, even at the peril of putting your patience to a severe test.',
        zh: '在进入正题之前，请允许我先作几点开场说明。眼下欧洲大陆上正流行着[一场真正的罢工瘟疫]{#g-vpp-1-01}，要求提高工资的呼声遍及各处。这个问题必将在我们的大会上提出来。你们作为国际协会的领导机关，对于这一至关重要的问题应当抱有确定的见解。因此，就我个人而言，我认为自己有责任对这个问题作一番透彻的探讨，哪怕冒着使诸位的耐心经受严峻考验的风险。',
        glosses: [
          {
            id: 'g-vpp-1-01',
            anchor: '一场真正的罢工瘟疫',
            content:
              '1864年5月法兰西第二帝国废除严禁工人罢工联合的刑法条款后，1865年春法国、德国、比利时与瑞士相继爆发大规模工潮，巴黎马车夫、里昂丝织工、莱比锡排字工与索林根铁工纷纷罢工要求加薪。1864年9月成立于伦敦的国际工人协会（第一国际）当时正由总委员会筹备首届全欧代表大会（原定1865年9月在布鲁塞尔召开，后先在伦敦举行代表会议，正式大会于1866年9月在日内瓦召开）。',
          },
        ],
      },
      {
        id: 'vpp-s00-p03',
        type: 'paragraph',
        num: '§ 03',
        original:
          'Another preliminary remark I have to make in regard to Citizen Weston. He has not only proposed to you, but has publicly defended, in the interest of the working class, as he thinks, opinions he knows to be most unpopular with the working class. Such an exhibition of moral courage all of us must highly honour. I hope that, despite the unvarnished style of my paper, at its conclusion he will find me agreeing with what appears to me the just idea lying at the bottom of his theses, which, however, in their present form, I cannot but consider theoretically false and practically dangerous.',
        zh: '我要作的另一点开场说明涉及[韦斯顿公民]{#g-vpp-1-02}。他不仅向你们提出了，而且自以为是从工人阶级的利益出发公开捍卫了那些他明知在工人阶级当中极不受欢迎的观点。这种道义勇气的表现，是我们大家都必须深表敬重的。我希望，尽管我这篇报告措辞直率、不加修饰，但到报告结束时，他会发现我赞同在我看来潜藏在他那些论点底下的合理思想；不过，就他那些论点目前的形式而言，我不能不认为它们在理论上是错误的，在实践上是危险的。',
        glosses: [
          {
            id: 'g-vpp-1-02',
            anchor: '韦斯顿公民',
            content:
              '约翰·韦斯顿（John Weston，约1793—1873），英国木匠出身的手工业者、罗伯特·欧文合作社运动的长期追随者，1864年当选国际工人协会总委员会委员。1865年5月2日与23日，他在总委员会会议上宣读论文，断言普遍提高工资率对工人毫无益处且必致物价飞涨、损害各工业部门；马克思遂于同年6月20日和27日分两次宣读本报告予以系统答复。',
          },
        ],
      },
      {
        id: 'vpp-s00-p04',
        type: 'paragraph',
        num: '§ 04',
        original: 'I shall now at once proceed to the business before us.',
        zh: '我现在就立即切入我们面临的正题。',
      },
    ],
  },
  {
    id: 'vpp-ch01',
    roman: 'I',
    titleOriginal: 'I. Production and Wages',
    titleZh: '一 生产和工资',
    aiModel: 'Gemini-4-Carbon',
    blocks: [
      {
        id: 'vpp-s01-p01',
        type: 'paragraph',
        num: '§ 01',
        original:
          "Citizen Weston's argument rested, in fact, upon two premises: firstly, the amount of national production is a fixed thing, a constant quantity or magnitude, as the mathematicians would say; secondly, that the amount of real wages, that is to say, of wages as measured by the quantity of the commodities they can buy, is a fixed amount, a constant magnitude.",
        zh: '韦斯顿公民的论证实际上建立在两个前提之上：第一，国民生产总额是一件固定的东西，用数学家的话来说，是一个固定的量或常量；第二，实际工资总额，也就是说，按工资所能购买的商品数量来衡量的工资总额，是一个[固定的数额，即常量]{#g-vpp-1-03}。',
        glosses: [
          {
            id: 'g-vpp-1-03',
            anchor: '固定的数额，即常量',
            content:
              '韦斯顿此说脱胎于十九世纪上半叶英国古典经济学派晚期盛行的「工资基金论」（Wages-Fund Doctrine）。该学说经詹姆斯·穆勒、麦克库洛赫定型，并由约·斯·穆勒写入1848年《政治经济学原理》，主张一国在既定年度内预先拨充支付工资的流动资本总额固定不变，平均工资仅取决于该基金与雇佣工人人数之比，工会争取加薪无法突破这一自然限额。',
          },
        ],
      },
      {
        id: 'vpp-s01-p02',
        type: 'paragraph',
        num: '§ 02',
        original:
          'Now, his first assertion is evidently erroneous. Year after year you will find that the value and mass of production increase, that the productive powers of the national labour increase, and that the amount of money necessary to circulate this increasing production continuously changes. What is true at the end of the year, and for different years compared with each other, is true for every average day of the year. The amount or magnitude of national production changes continuously. It is not a constant but a variable magnitude, and apart from changes in population it must be so, because of the continuous change in the accumulation of capital and the productive powers of labour. It is perfectly true that if a rise in the general rate of wages should take place today, that rise, whatever its ulterior effects might be, would, by itself, not immediately change the amount of production. It would, in the first instance, proceed from the existing state of things. But if before the rise of wages the national production was variable, and not fixed, it will continue to be variable and not fixed after the rise of wages.',
        zh: '首先，他的第一个断言显然是错误的。年复一年，你们都会看到生产的价值和总量在增加，国民劳动生产力在提高，而流通这一不断增长的生产物所必需的货币数额也在持续变动。对于年终来说、对于互相比较的不同年份来说成立的事实，对于一年当中的每一个平均日来说同样成立。国民生产总额或总量是在持续不断地变动着的。它不是一个常量，而是一个变量；即使撇开人口的变化不谈，由于资本积累和劳动生产力的持续变动，它也必然如此。诚然，假使一般工资率今天有所提高，那么不管这一提高日后会产生怎样的影响，它本身并不会立即改变生产总额。它首先必然从现有的事态出发。但是，既然在工资提高以前国民生产就是可变的而不是固定的，那么在工资提高以后，它也将继续是可变的而不是固定的。',
      },
      {
        id: 'vpp-s01-p03',
        type: 'paragraph',
        num: '§ 03',
        original:
          'But suppose the amount of national production to be constant instead of variable. Even then, what our friend Weston considers a logical conclusion would still remain a gratuitous assertion. If I have a given number, say eight, the absolute limits of this number do not prevent its parts from changing their relative limits. If profits were six and wages two, wages might increase to six and profits decrease to two, and still the total amount remain eight. The fixed amount of production would by no means prove the fixed amount of wages. How then does our friend Weston prove this fixity? By asserting it.',
        zh: '但就算假定国民生产总额不是变量而是常量吧。即便如此，我们的朋友韦斯顿自以为合乎逻辑的结论，也依然只是一个毫无根据的武断之辞。如果我有一个既定的数目，比方说八，这个数目的绝对界限并不妨碍它的各个组成部分改变彼此的相对界限。如果利润是六，工资是二，那么工资可以增加到六，利润减少到二，而总数依然是八。因此，生产总额固定不变，决不足以证明工资数额固定不变。那么，我们的朋友韦斯顿又是怎样证明这种固定不变性的呢？靠的不过是硬说它固定不变罢了。',
      },
      {
        id: 'vpp-s01-p04',
        type: 'paragraph',
        num: '§ 04',
        original:
          "But even conceding him his assertion, it would cut both ways, while he presses it only in one direction. If the amount of wages is a constant magnitude, then it can be neither increased nor diminished. If then, in enforcing a temporary rise of wages, the working men act foolishly, the capitalists, in enforcing a temporary fall of wages, would act not less foolishly. Our friend Weston does not deny that, under certain circumstances, the working men can enforce a rise of wages, but their amount being naturally fixed, there must follow a reaction. On the other hand, he knows also that the capitalists can enforce a fall of wages, and, indeed, continuously try to enforce it. According to the principle of the constancy of wages, a reaction ought to follow in this case not less than in the former. The working men, therefore, reacting against the attempt at, or the act of, lowering wages, would act rightly. They would, therefore, act rightly in enforcing a rise of wages, because every reaction against the lowering of wages is an action for raising wages. According to Citizen Weston's own principle of the constancy of wages, the working men ought, therefore, under certain circumstances, to combine and struggle for a rise of wages. If he denies this conclusion, he must give up the premise from which it flows. He must not say that the amount of wages is a constant quantity, but that, although it cannot and must not rise, it can and must fall, whenever capital pleases to lower it. If the capitalist pleases to feed you upon potatoes instead of upon meat, and upon oats instead of upon wheat, you must accept his will as a law of political economy, and submit to it. If in one country the rate of wages is higher than in another, in the United States, for example, than in England, you must explain this difference in the rate of wages by a difference between the will of the American capitalist and the will of the English capitalist, a method which would certainly very much simplify, not only the study of economic phenomena, but of all other phenomena.",
        zh: '退一步说，即便姑且承认他的这一断言，这个论据也是双向奏效的，而他却只朝一个方向硬推。如果工资数额是一个常量，那它就既不能增加，也不能减少。既然如此，如果工人在强行争取暂时提高工资时是愚蠢的，那么资本家在强行压低工资使其暂时下降时，就同样不免于愚蠢。我们的朋友韦斯顿并不否认，在一定条件下工人**能够**强行提高工资，但既然工资数额天然固定不变，随后就必然发生反作用。另一方面，他也知道资本家**能够**强行压低工资，而且实际上总在持续不断地力图强行压低它。按照工资恒定不变的原则，在后一种情形下应当同前一种情形一样发生反作用。因此，工人对压低工资的企图或行为起而反抗，便是完全正当的。从而，他们强行争取**提高工资**也是完全正当的，因为每一个反抗降低工资的**反作用**，本身就是一个争取提高工资的**作用**。由此可见，按照韦斯顿公民自己的**工资恒定不变**原则，工人在一定条件下应当联合起来，为提高工资而斗争。如果他否认这个结论，他就必须放弃导出这个结论的前提。他就不能说工资数额是一个**常量**，而只能说，工资数额虽然不能也不许**提高**，但是只要资本乐意把它压低，它就能够而且必须**下降**。如果资本家乐意拿马铃薯而不拿肉来喂你们，拿燕麦而不拿小麦来喂你们，你们就必须把他的意志当作政治经济学的一条规律接受下来，并且俯首听命。如果一个国家的工资率高于另一个国家，例如美国的工资率高于英国，你们就必须用美国资本家的意志与英国资本家的意志之间的差别来解释这种工资率上的差别；这种方法固然不仅会使经济现象的研究，而且会使一切其他现象的研究都大大简化。',
      },
      {
        id: 'vpp-s01-p05',
        type: 'paragraph',
        num: '§ 05',
        original:
          'But even then, we might ask, why the will of the American capitalist differs from the will of the English capitalist? And to answer the question you must go beyond the domain of will. A person may tell me that God wills one thing in France, and another thing in England. If I summon him to explain this duality of will, he might have the brass to answer me that God wills to have one will in France and another will in England. But our friend Weston is certainly the last man to make an argument of such a complete negation of all reasoning.',
        zh: '但即便到了这一步，我们还是可以追问：**为什么**美国资本家的意志不同于英国资本家的意志呢？为了回答这个问题，你们就必须越出**意志**的领域。某人可以告诉我说，上帝在法国想要的是一回事，在英国想要的又是另一回事。如果我责成他解释这种意志的二重性，他或许会厚着脸皮回答我说，上帝的意志就是在法国抱一种意志，在英国抱另一种意志。但我们的朋友韦斯顿，肯定绝不会拿这种彻底否定一切说理的东西来充当论据。',
      },
      {
        id: 'vpp-s01-p06',
        type: 'paragraph',
        num: '§ 06',
        original:
          'The will of the capitalist is certainly to take as much as possible. What we have to do is not to talk about his will, but to enquire into his power, the limits of that power, and the character of those limits.',
        zh: '资本家的**意志**当然是攫取尽可能多的东西。我们所要做的，不是去谈论他的**意志**，而是去探究他的**力量**、**这种力量的界限**，以及**这些界限的性质**。',
      },
    ],
  },
  {
    id: 'vpp-ch02',
    roman: 'II',
    titleOriginal: 'II. Production, Wages, Profits',
    titleZh: '二 生产、工资、利润',
    aiModel: 'Gemini-4-Carbon',
    blocks: [
      {
        id: 'vpp-s02-p01',
        type: 'paragraph',
        num: '§ 01',
        original:
          'The address Citizen Weston read to us might have been compressed into a nutshell.',
        zh: '韦斯顿公民向我们宣读的那篇讲稿，本来完全可以浓缩成寥寥数语。',
      },
      {
        id: 'vpp-s02-p02',
        type: 'paragraph',
        num: '§ 02',
        original:
          "All his reasoning amounted to this: If the working class forces the capitalist class to pay five shillings instead of four shillings in the shape of money wages, the capitalist will return in the shape of commodities four shillings' worth instead of five shillings' worth. The working class would have to pay five shillings for what, before the rise of wages, they bought with four shillings. But why is this the case? Why does the capitalist only return four shillings' worth for five shillings? Because the amount of wages is fixed. By why is it fixed at four shillings' worth of commodities? Why not at three, or two, or any other sum? If the limit of the amount of wages is settled by an economical law, independent alike of the will of the capitalist and the will of the working man, the first thing Citizen Weston had to do was to state that law and prove it. He ought then, moreover, to have proved that the amount of wages actually paid at every given moment always corresponds exactly to the necessary amount of wages, and never deviates from it. If, on the other hand, the given limit of the amount of wages is founded on the mere will of the capitalist, or the limits of his avarice, it is an arbitrary limit. There is nothing necessary in it. It may be changed by the will of the capitalist, and may, therefore, be changed against his will.",
        zh: '他的全部推论归结起来不外乎这样一点：如果工人阶级迫使资本家阶级以货币工资的形式支付五先令而不是四先令，资本家就会以商品的形式返还值四先令的东西，而不是值五先令的东西。工人阶级在工资提高以前用四先令就能买到的东西，现在就得花五先令去买了。可是为什么会这样呢？为什么资本家收了五先令却只返还值四先令的东西呢？因为工资数额是固定的。可是它为什么偏偏固定在值四先令的商品上呢？为什么不是三先令、二先令或者任何别的数额呢？如果工资数额的界限是由一条既不以资本家的意志为转移、也不以工人的意志为转移的经济规律所决定的，那么韦斯顿公民首先必须做的，就是阐明这条规律并加以证明。而且除此之外，他还应当进一步证明，在每一个既定时刻实际支付的工资数额，总是分毫不差地符合必要的工资数额，而绝不会偏离它。反过来说，如果工资数额的既定界限仅仅建立在资本家的**单纯意志**之上，或者建立在他贪欲的界限之上，那么它就是一个武断的界限。其中毫无必然性可言。它可以**顺着**资本家的意志而改变，因而也可以**违背**他的意志而改变。',
      },
      {
        id: 'vpp-s02-p03',
        type: 'paragraph',
        num: '§ 03',
        original:
          'Citizen Weston illustrated his theory by telling you that a bowl contains a certain quantity of soup, to be eaten by a certain number of persons, an increase in the broadness of the spoons would produce no increase in the amount of soup. He must allow me to find this illustration rather spoony. It reminded me somewhat of the simile employed by Menenius Agrippa. When the Roman plebeians struck against the Roman patricians, the patrician Agrippa told them that the patrician belly fed the plebeian members of the body politic. Agrippa failed to show that you feed the members of one man by filling the belly of another. Citizen Weston, on his part, has forgotten that the bowl from which the workmen eat is filled with the whole produce of national labour, and that what prevents them fetching more out of it is neither the narrowness of the bowl nor the scantiness of its contents, but only the smallness of their spoons.',
        zh: '韦斯顿公民用一个比喻来图解他的理论，对你们说：一只大碗里盛着一定数量的汤，供一定人数食用，把汤勺加宽并不会使汤量增加。他得容许我说，这个拿汤勺打的比方未免太傻气了。这倒使我想起[梅涅尼乌斯·阿格里帕]{#g-vpp-1-04}用过的那个比喻。当年罗马平民举行罢工反抗罗马贵族时，贵族阿格里帕告诉他们说，政治躯体中的贵族肚腹供养着平民四肢。阿格里帕却未能证明，填满一个人的肚腹怎么就能养活另一个人的四肢。至于韦斯顿公民，他则忘记了工人们取食的那只大碗里盛着的是国民劳动的全部产品，而妨碍他们从碗里舀出更多东西来的，既不是碗口太窄，也不是碗里的汤太少，恰恰只是他们的汤勺太小。',
        glosses: [
          {
            id: 'g-vpp-1-04',
            anchor: '梅涅尼乌斯·阿格里帕',
            content:
              '梅涅尼乌斯·阿格里帕（Menenius Agrippa，卒于公元前493年），古罗马共和国早期执政官。据李维《建城以来史》第二卷记载，公元前494年罗马平民因不堪债务奴役撤往圣山（一说阿文提诺山）发动首次撤离抗争（Secessio plebis），阿格里帕奉元老院之命前往劝说，讲述「四肢抗议肚腹坐享其成而拒绝进食，终致全身枯竭」的寓言，促使平民接受设立护民官的条件返回罗马。',
          },
        ],
      },
      {
        id: 'vpp-s02-p04',
        type: 'paragraph',
        num: '§ 04',
        original:
          "By what contrivance is the capitalist enabled to return four shillings' worth for five shillings? By raising the price of the commodity he sells. Now, does a rise and more generally a change in the prices of commodities, do the prices of commodities themselves, depend on the mere will of the capitalist? Or are, on the contrary, certain circumstances wanted to give effect to that will? If not, the ups and downs, the incessant fluctuations of market prices, become an insoluble riddle.",
        zh: '资本家究竟靠什么伎俩，才能收下五先令而只返还值四先令的东西呢？靠提高他所出售的商品的价格。那么，商品价格的提高，或者更一般地说，商品价格的变动，乃至商品价格本身，难道仅仅取决于资本家的单纯意志吗？还是相反，必须具备一定的客观条件，那种意志才能奏效呢？如果不是这样，市场价格的起落涨跌、永无休止的波动，就会变成一个无法解开的谜了。',
      },
      {
        id: 'vpp-s02-p05',
        type: 'paragraph',
        num: '§ 05',
        original:
          'As we suppose that no change whatever has taken place either in the productive powers of labour, or in the amount of capital and labour employed, or in the value of the money wherein the values of products are estimated, but only a change in the rate of wages, how could that rise of wages affect the prices of commodities? Only by affecting the actual proportion between the demand for, and the supply of these commodities.',
        zh: '既然我们假定，无论在劳动生产力上，在所使用的资本和劳动的数量上，还是在用来衡量产品价值的货币价值上，都没有发生任何变化，而**只有工资率发生了变化**，那么，这种**工资的提高**怎么能够影响**商品的价格**呢？只有通过影响这些商品的需求和供给之间的实际比例。',
      },
      {
        id: 'vpp-s02-p06',
        type: 'paragraph',
        num: '§ 06',
        original:
          'It is perfectly true that, considered as a whole, the working class spends, and must spend, its income upon necessaries. A general rise in the rate of wages would, therefore, produce a rise in the demand for, and consequently in the market prices of necessaries. The capitalists who produce these necessaries would be compensated for the risen wages by the rising market prices of their commodities. But how with the other capitalists who do not produce necessaries? And you must not fancy them a small body. If you consider that two-thirds of the national produce are consumed by one-fifth of the population — a member of the House of Commons stated it recently to be but one-seventh of the population — you will understand what an immense proportion of the national produce must be produced in the shape of luxuries, or be exchanged for luxuries, and what an immense amount of the necessaries themselves must be wasted upon flunkeys, horses, cats, and so forth, a waste we know from experience to become always much limited with the rising prices of necessaries.',
        zh: '完全不错，作为一个整体来看，工人阶级是把自己的收入花费在而且必须花费在**生活必需品**上的。因此，一般工资率的提高就会引起对生活必需品需求的增加，从而引起**生活必需品市场价格**的提高。生产这些生活必需品的资本家，会从他们商品市场价格的上涨中，为已经提高的工资得到补偿。但是那些**不**生产生活必需品的其他资本家又将怎样呢？你们切莫以为他们只是一小批人。如果你们想一想，国民产品的三分之二是由五分之一的人口——下议院的一位议员最近说甚至只是由七分之一的人口——所消费的，你们就会明白，国民产品中有多么庞大的比例必然是以奢侈品的形式生产出来，或者用来**交换**奢侈品；同时生活必需品本身又有多么庞大的数量必然耗费在男仆、马匹、猫狗之类上面——而根据经验我们知道，这种挥霍浪费总是随着生活必需品价格的上涨而大受节制的。',
      },
      {
        id: 'vpp-s02-p07',
        type: 'paragraph',
        num: '§ 07',
        original:
          'Well, what would be the position of those capitalists who do not produce necessaries? For the fall in the rate of profit, consequent upon the general rise of wages, they could not compensate themselves by a rise in the price of their commodities, because the demand for those commodities would not have increased. Their income would have decreased, and from this decreased income they would have to pay more for the same amount of higher-priced necessaries. But this would not be all. As their income had diminished they would have less to spend upon luxuries, and therefore their mutual demand for their respective commodities would diminish. Consequent upon this diminished demand the prices of their commodities would fall. In these branches of industry, therefore, the rate of profit would fall, not only in simple proportion to the general rise in the rate of wages, but in the compound ratio of the general rise of wages, the rise in the prices of necessaries, and the fall in the prices of luxuries.',
        zh: '那么，那些**不**生产生活必需品的资本家将会处于怎样的境地呢？对于因工资普遍提高而导致的**利润率下降**，他们无法靠**提高自己商品的价格**来取得补偿，因为对那些商品的需求并没有增加。他们的收入减少了，而且还得从这笔减少的收入中拿出更多的钱，去购买同等数量但价格已经上涨的生活必需品。事情还不止于此。由于他们的收入已经缩减，他们能够花在奢侈品上的钱也就更少了，因而他们对彼此各自商品的相互需求也会随之缩减。由于这种需求缩减，他们商品的价格就会下跌。因此，在这些工业部门中，**利润率就会下降**，而且不仅是同一般工资率的提高成单比例地下降，而是同工资的普遍提高、生活必需品价格的上涨以及奢侈品价格的下跌成复比例地下降。',
      },
      {
        id: 'vpp-s02-p08',
        type: 'paragraph',
        num: '§ 08',
        original:
          'What would be the consequence of this difference in the rates of profit for capitals employed in the different branches of industry? Why, the consequence that generally obtains whenever, from whatever reason, the average rate of profit comes to differ in different spheres of production. Capital and labour would be transferred from the less remunerative to the more remunerative branches; and this process of transfer would go on until the supply in the one department of industry would have risen proportionately to the increased demand, and would have sunk in the other departments according to the decreased demand. This change effected, the general rate of profit would again be equalized in the different branches. As the whole derangement originally arose from a mere change in the proportion of the demand for, and supply of, different commodities, the cause ceasing, the effect would cease, and PRICES would return to their former level and equilibrium. Instead of being limited to some branches of industry, the fall in the rate of profit consequent upon the rise of wages would have become general. According to our supposition, there would have taken place no change in the productive powers of labour, nor in the aggregate amount of production, but that given amount of production would have changed its form. A greater part of the produce would exist in the shape of necessaries, a lesser part in the shape of luxuries, or what comes to the same, a lesser part would be exchanged for foreign luxuries, and be consumed in its original form, or, what again comes to the same, a greater part of the native produce would be exchanged for foreign necessaries instead of for luxuries. The general rise in the rate of wages would, therefore, after a temporary disturbance of market prices, only result in a general fall of the rate of profit without any permanent change in the prices of commodities. If I am told that in the previous argument I assume the whole surplus wages to be spent upon necessaries, I answer that I have made the supposition most advantageous to the opinion of Citizen Weston. If the surplus wages were spent upon articles formerly not entering into the consumption of the working men, the real increase of their purchasing power would need no proof. Being, however, only derived from an advance of wages, that increase of their purchasing power must exactly correspond to the decrease of the purchasing power of the capitalists. The aggregate demand for commodities would, therefore, not increase, but the constituent parts of that demand would change. The increasing demand on the one side would be counterbalanced by the decreasing demand on the other side. Thus the aggregate demand remaining stationary, no change whatever could take place in the market prices of commodities. You arrive, therefore, at this dilemma: Either the surplus wages are equally spent upon all articles of consumption — then the expansion of demand on the part of the working class must be compensated by the contraction of demand on the part of the capitalist class — or the surplus wages are only spent upon some articles whose market prices will temporarily rise. The consequent rise in the rate of profit in some, and the consequent fall in the rate of profit in other branches of industry will produce a change in the distribution of capital and labour, going on until the supply is brought up to the increased demand in the one department of industry, and brought down to the diminished demand in the other departments of industry. On the one supposition there will occur no change in the prices of commodities. On the other supposition, after some fluctuations of market prices, the exchangeable values of commodities will subside to the former level. On both suppositions the general rise in the rate of wages will ultimately result in nothing else but a general fall in the rate of profit.',
        zh: '投在不同工业部门的资本之间出现**这种利润率上的差别**，会产生什么后果呢？当然是每当由于任何原因导致不同生产领域的**平均利润率**出现差异时都会普遍发生的那种后果。资本和劳动将从获利较少的部门转移到获利较多的部门；这一转移过程将一直持续下去，直到一个工业部类的供给按需求增加的比例相应提高，而其他工业部类的供给则按需求减少的程度相应下降为止。一旦完成这一变动，一般利润率就会在不同部门之间重新**平均化**。既然这整场紊乱最初纯粹源于不同商品的需求和供给比例的变动，那么原因一旦消失，结果也就随之消失，**价格**便会回到原有的水平和均衡状态。因工资提高而引起的**利润率下降**，将不再局限于某些工业部门，而会成为普遍现象。按照我们的假定，劳动生产力没有发生任何变化，生产总额也没有发生任何变化，但是**这一既定的生产总额却改变了它的形式**。产品中将有更大一部分以生活必需品的形式存在，更小一部分以奢侈品的形式存在，或者说——这归根到底是一回事——更小一部分被用来交换外国奢侈品而改按其原有形式被消费掉；又或者说——这也是一回事——本国产品中将有更大一部分被用来交换外国生活必需品，而不是交换外国奢侈品。因此，一般工资率的提高，在引起市场价格的暂时扰动之后，只会造成利润率的普遍下降，而不会给商品价格带来任何永久性的变动。如果有人对我说，在刚才的论证中我假定了全部新增工资都花费在生活必需品上，那我要回答：我已经作出了对韦斯顿公民的观点最为有利的假定。假如新增工资花费在从前不曾进入工人消费领域的物品上，那么他们购买力的实际提高就根本无需证明了。不过，由于这种购买力的提高仅仅源于工资的增加，它就必然分毫不差地对应于资本家购买力的下降。因此，对商品的**总需求**并不会**增加**，改变的只是这一需求的各个组成部分——它们将会**变动**。一方不断增加的需求，会被另一方不断减少的需求所抵消。既然总需求保持不变，商品的市场价格也就不可能发生任何变动。于是，你们便陷入这样一个两难境地：要么新增工资均等地花费在一切消费品上——那样一来，工人阶级方面需求的扩大就必然为资本家阶级方面需求的紧缩所抵消；要么新增工资只花费在某几种物品上，使这些物品的市场价格暂时上涨。由此引起的某些工业部门利润率的上升和其他工业部门利润率的下降，就会引起资本和劳动在分配上的变动，一直持续到前一部类工业的供给提高到足以适应增加了的需求、其他部类工业的供给缩减到足以适应减少了的需求为止。在前一种假定下，商品价格不会发生任何变动。在后一种假定下，经过市场价格的若干波动之后，商品的交换价值终将回落到原先的水平。无论在哪一种假定下，一般工资率的提高最终所导致的结果，都无非是利润率的普遍下降。',
      },
      {
        id: 'vpp-s02-p09',
        type: 'paragraph',
        num: '§ 09',
        original:
          'To stir up your powers of imagination Citizen Weston requested you to think of the difficulties which a general rise of English agricultural wages from nine shillings to eighteen shillings would produce. Think, he exclaimed, of the immense rise in the demand for necessaries, and the consequent fearful rise in their prices! Now, all of you know that the average wages of the American agricultural labourer amount to more than double that of the English agricultural labourer, although the prices of agricultural produce are lower in the United States than in the United Kingdom, although the general relations of capital and labour obtain in the United States the same as in England, and although the annual amount of production is much smaller in the United States than in England. Why, then, does our friend ring this alarm bell? Simply to shift the real question before us. A sudden rise of wages from nine shillings to eighteen shillings would be a sudden rise to the amount of 100 percent. Now, we are not at all discussing the question whether the general rate of wages in England could be suddenly increased by 100 percent. We have nothing at all to do with the magnitude of the rise, which in every practical instance must depend on, and be suited to, given circumstances. We have only to inquire how a general rise in the rate of wages, even if restricted to one percent, will act.',
        zh: '为了激起你们的想象力，韦斯顿公民请你们设想一下，假如英国农业工资普遍从九先令提高到十八先令，将会造成怎样的困难。想一想吧，他惊呼道，对生活必需品的需求将会多么急剧地激增，而它们的价格随后又会涨得多么可怕！可是你们大家都知道，美国农业工人的平均工资比英国农业工人高出一倍以上，尽管美国的农产品价格低于联合王国，尽管美国存在着同英国一样的资本与劳动的一般关系，也尽管美国的年生产总额比英国小得多。那么，我们的朋友为什么要敲响这口警钟呢？无非是为了转移我们面前真正的问题罢了。工资突然从九先令提高到十八先令，乃是突然提高百分之百。可是我们眼下根本不是在讨论英国的一般工资率能不能突然提高百分之百的问题。我们根本用不着管提高的**幅度**有多大，因为在每一个实际事例中，这种幅度都必然取决于并且适应于既定的具体条件。我们所要探究的仅仅是：一般工资率的提高，哪怕只限于百分之一，将会如何发生作用。',
      },
      {
        id: 'vpp-s02-p10',
        type: 'paragraph',
        num: '§ 10',
        original:
          "Dismissing friend Weston's fancy rise of 100 percent, I propose calling your attention to the real rise of wages that took place in Great Britain from 1849 to 1859.",
        zh: '撇开韦斯顿朋友凭空设想的那种百分之百的增长不谈，我提议请你们注意一八四九年至一八五九年间在大不列颠实际发生过的工资增长。',
      },
      {
        id: 'vpp-s02-p11',
        type: 'paragraph',
        num: '§ 11',
        original:
          "You are all aware of the Ten Hours Bill, or rather Ten-and-a-half Hours Bill, introduced since 1848. This was one of the greatest economical changes we have witnessed. It was a sudden and compulsory rise of wages, not in some local trades, but in the leading industrial branches by which England sways the markets of the world. It was a rise of wages under circumstances singularly unpropitious. Dr. Ure, Professor Senior, and all the other official economical mouthpieces of the middle class, proved, and I must say upon much stronger grounds than those of our friend Weston, that it would sound the death-knell of English industry. They proved that it not only amounted to a simple rise of wages, but to a rise of wages initiated by, and based upon, a diminution of the quantity of labour employed. They asserted that the twelfth hour you wanted to take from the capitalist was exactly the only hour from which he derived his profit. They threatened a decrease of accumulation, rise of prices, loss of markets, stinting of production, consequent reaction upon wages, ultimate ruin. In fact, they declared Maximillian Robespierre's Maximum Laws to be a small affair compared to it; and they were right in a certain sense. Well, what was the result? A rise in the money wages of the factory operatives, despite the curtailing of the working day, a great increase in the number of factory hands employed, a continuous fall in the prices of their products, a marvellous development in the productive powers of their labour, an unheard-of progressive expansion of the markets for their commodities. In Manchester, at the meeting, in 1860, of the Society for the Advancement of Science, I myself heard Mr. Newman confess that he, Dr. Ure, Senior, and all other official propounders of economical science had been wrong, while the instinct of the people had been right. I mention Mr. W. Newman, not Professor Francis Newman, because he occupies an eminent position in economical science, as the contributor to, and editor of, Mr. Thomas Tooke's History Of Prices, that magnificent work which traces the history of prices from 1793 to 1856. If our friend Weston's fixed idea of a fixed amount of wages, a fixed amount of production, a fixed degree of the productive power of labour, a fixed and permanent will of the capitalist, and all his other fixedness and finality were correct, Professor Senior's woeful forebodings would been right, and Robert Owen, who already in 1816 proclaimed a general limitation of the working day the first preparatory step to the emancipation of the working class, and actually in the teeth of the general prejudice inaugurated it on his own hook in his cotton factory at New Lanark, would have been wrong.",
        zh: '你们大家都知道自一八四八年起施行的[十小时工作日法案]{#g-vpp-1-05}，或者更确切地说，十个半小时工作日法案。这是我们亲眼目睹的最重大的经济变革之一。它是一次突然的、强制性的工资提高，不仅发生在某些地方性行业，而且发生在英国借以称霸世界市场的各个主导工业部门。那是在极为不利的局势下实现的一次工资提高。[尤尔博士、西尼耳教授]{#g-vpp-1-06}以及中产阶级其他一切官方经济学代言人都**证明了**——而且我得承认，他们所凭据的理由比我们的朋友韦斯顿有力得多——这项法案必将敲响英国工业的丧钟。他们证明，这不仅等于单纯提高工资，而且是以减少所雇佣的劳动量为起点并以之为基础的工资提高。他们断言，你们想要从资本家手里夺走的第十二个小时，恰恰是资本家从中获取利润的唯一一个小时。他们危言耸听地预告：积累将会缩减、物价将会飞涨、市场将会丧失、生产将会萎缩、随之对工资产生反作用，最终酿成全面毁灭。事实上，他们宣称马克西米连·罗伯斯庇尔的最高限价法令同这项法案相比也不过是小巫见大巫；从某种意义上说，他们倒是说对了。那么，结果究竟如何呢？尽管工作日缩短了，[工厂工人的货币工资提高了]{#g-vpp-1-07}，在业工厂工人的人数大大增加了，他们产品的价格持续下降了，他们的劳动生产力得到了惊人的发展，他们商品的市场出现了前所未闻的持续扩张。一八六〇年在曼彻斯特举行的英国科学促进协会会议上，我亲耳听见纽曼先生承认，他本人、尤尔博士、西尼耳以及经济科学的其他一切官方阐释者都错了，而人民的本能却是对的。我在这里提到的是威·纽曼先生，而不是[弗朗西斯·纽曼教授]{#g-vpp-1-08}，因为他在经济科学界占有显赫的地位，曾作为撰稿人和编者参与编纂[托马斯·图克先生]{#g-vpp-1-09}那部追溯一七九三年至一八五六年价格变迁的宏伟巨著**《价格史》**。假使我们的朋友韦斯顿关于固定不变的工资数额、固定不变的生产总额、固定不变的劳动生产力水平、固定而恒久的资本家意志等种种固定观念以及他那套定局不变论果真正确，那么西尼耳教授的悲惨预言就应当应验，而早在一八一六年便宣布普遍限制工作日是解放工人阶级的第一步准备措施、并且顶着世俗普遍偏见在自己的[新拉纳克棉纺厂]{#g-vpp-1-10}独力率先付诸实施的罗伯特·欧文，反倒应当是错的了。',
        glosses: [
          {
            id: 'g-vpp-1-05',
            anchor: '十小时工作日法案',
            content:
              '指英国议会于1847年6月通过、1848年5月1日生效的《工厂法》（Factories Act 1847）。该法规定纺织工厂女工与十三至十八岁少年工每日劳动不得超过十小时。因厂主随即滥用分段换班制规避监管，议会复于1850年颁布修正法案，将周一至周五法定工作时间统一核定为每日十个半小时、周六七个半小时（每周合计六十小时），故马克思称之为「十个半小时工作日法案」。',
          },
          {
            id: 'g-vpp-1-06',
            anchor: '尤尔博士、西尼耳教授',
            content:
              '安德鲁·尤尔（Andrew Ure，1778—1857），苏格兰化学家兼工业辩护士，著有颂扬工厂自动体系的《工厂哲学》（1835）；纳骚·威廉·西尼耳（Nassau William Senior，1790—1864），牛津大学首任政治经济学教授。1837年西尼耳受曼彻斯特棉纺厂主之邀发表《关于工厂法的书信》，宣称在十一个半小时工作日中，前十个半小时仅够补偿资本耗费与工资，纯利润全靠「最后一小时」产出。',
          },
          {
            id: 'g-vpp-1-07',
            anchor: '工厂工人的货币工资提高了',
            content:
              '此处一八四八年后英国棉纺织业工资、就业人数与生产力同步增长的实证结论，系马克思综合英国官方《工厂视察员报告》（Reports of the Inspectors of Factories，尤以兰开夏区首席视察员伦纳德·霍纳每半年向议会呈交的统计报告为核心史料）所得；1864年《国际工人协会成立宣言》与《资本论》第一卷第八章亦引证了同批蓝皮书档案。',
          },
          {
            id: 'g-vpp-1-08',
            anchor: '弗朗西斯·纽曼教授',
            content:
              '弗朗西斯·威廉·纽曼（Francis William Newman，1805—1897），伦敦大学学院教授，著有《政治经济学讲演录》（1851）。正文中与之区分的「威·纽曼先生」，实指英国统计学家威廉·纽马奇（William Newmarch，1820—1882，1898年初刊本误植姓氏），他曾于曼彻斯特英国科学促进协会年会上公开承认自由派经济学家此前反对工厂法的预测落空。',
          },
          {
            id: 'g-vpp-1-09',
            anchor: '托马斯·图克先生',
            content:
              '托马斯·图克（Thomas Tooke，1774—1858），英国经济学家、皇家学会会员，「银行学派」代表人物。其六卷本巨著《一七九三年起的物价和流通状况史》（A History of Prices，1838—1857，第五、六卷与威廉·纽马奇合著）汇集了逾六十年的谷物价格、对外贸易与金融信贷统计，以实证材料批驳将物价涨跌简单归因于通货增减的货币数量论。',
          },
          {
            id: 'g-vpp-1-10',
            anchor: '新拉纳克棉纺厂',
            content:
              '罗伯特·欧文（Robert Owen，1771—1858），英国空想社会主义代表人物。自1800年起主持苏格兰新拉纳克棉纺厂经营，于1816年1月1日率先将厂内每日实际工时缩减至十个半小时，同期发表《致新拉纳克居民的演说》与《论制造业制度的影响》，以该厂产量和利润不降反升的实绩，向英国议会首倡制定全国性限制工时与童工劳动的工厂立法。',
          },
        ],
      },
      {
        id: 'vpp-s02-p12',
        type: 'paragraph',
        num: '§ 12',
        original:
          'In the very same period during which the introduction of the Ten Hours Bill, and the rise of wages consequent upon it, occurred, there took place in Great Britain, for reasons which it would be out of place to enumerate here, a general rise in agricultural wages. Although it is not required for my immediate purpose, in order not to mislead you, I shall make some preliminary remarks.',
        zh: '恰恰在施行十小时工作日法案并随之带来工资提高的同一时期，由于种种不便在此一一列举的原因，大不列颠还出现了**农业工资的普遍提高**。虽然我眼下的直接目的并不要求这样做，但为了不致引起你们的误解，我还是要先作几点说明。',
      },
      {
        id: 'vpp-s02-p13',
        type: 'paragraph',
        num: '§ 13',
        original:
          'If a man got two shillings weekly wages, and if his wages rose to four shillings, the rate of wages would have risen by 100 per cent. This would seem a very magnificent thing if expressed as a rise in the rate of wages, although the actual amount of wages, four shillings weekly, would still remain a wretchedly small, a starvation pittance. You must not, therefore, allow yourselves to be carried away by the high sounding per cents in rate of wages. You must always ask: What was the original amount?',
        zh: '假如一个人每周挣二先令工资，后来他的工资涨到了四先令，那么**工资率**就提高了百分之百。要是表述成**工资率**的提高，这听起来似乎十分了不起，尽管**实际的工资数额**——每周四先令——依然少得可怜，不过是一点半饥半饱的活命钱。因此，你们切不可被**工资率**上那些耸人听闻的百分比冲昏头脑。你们必须始终追问：**原来的**数额是多少？',
      },
      {
        id: 'vpp-s02-p14',
        type: 'paragraph',
        num: '§ 14',
        original:
          'Moreover, you will understand, that if there were ten men receiving each 2s. per week, five men receiving each 5s., and five men receiving 11s. weekly, the twenty men together would receive 100s., or £5, weekly. If then a rise, say by 20 per cent, upon the aggregate sum of their weekly wages took place, there would be an advance from £5 to £6. Taking the average, we might say that the general rate of wages had risen by 20 per cent, although, in fact, the wages of the ten men had remained stationary, the wages of the one lot of five men had risen from 5s. to 6s. only, and the wages of the other lot of five from 55s. to 70s. One half of the men would not have improved at all their position, one quarter would have improved it in an imperceptible degree, and only one quarter would have bettered it really. Still, reckoning by the average, the total amount of the wages of those twenty men would have increased by 25 per cent, and as far as the aggregate capital that employs them, and the prices of the commodities they produce, are concerned, it would be exactly the same as if all of them had equally shared in the average rise of wages. In the case of agricultural labour, the standard wages being very different in the different counties of England and Scotland, the rise affected them very unequally.',
        zh: '此外，你们还会明白，假如有十个人每人每周领二先令，五个人每人每周领五先令，另外五个人每人每周领十一先令，那么这二十个人每周总共领一百先令，即五英镑。如果随后他们每周工资的**总额**提高了比方说百分之二十，就会从五英镑增加到六英镑。按平均数计算，我们可以说**一般工资率**提高了百分之二十，尽管事实上那十个人的工资原地未动，前一批五个人的工资每人仅从五先令提高到六先令，而后一批五个人的工资合起来从五十五先令提高到了七十先令。有一半人的处境丝毫没有改善，有四分之一的人只得到微乎其微的改善，只有四分之一的人真正改善了处境。然而，按**平均数**核算，这二十个人的工资总额提高了百分之二十五；而且就雇佣他们的总资本以及他们所生产的商品的价格而言，这同他们所有人均等地分享了工资的平均增长是完全一样的。就农业劳动而论，由于英格兰和苏格兰各郡的标准工资相差悬殊，工资上涨对它们的影响也就极不均衡。',
      },
      {
        id: 'vpp-s02-p15',
        type: 'paragraph',
        num: '§ 15',
        original:
          'Lastly, during the period when that rise of wages took place counteracting influences were at work such as the new taxes consequent upon the Russian war, the extensive demolition of the dwelling-houses of the agricultural labourers, and so forth. Having premised so much, I proceed to state that from 1849 to 1859 there took place a rise of about 40 percent in the average rate of the agricultural wages of Great Britain. I could give you ample details in proof of my assertion, but for the present purpose think it sufficient to refer you to the conscientious and critical paper read in 1860 by the late Mr. John C. Morton at the London Society of Arts on "The Forces used in Agriculture." Mr. Morton gives the returns, from bills and other authentic documents, which he had collected from about one hundred farmers, residing in twelve Scotch and thirty-five English counties.',
        zh: '最后，在那次工资上涨发生的时期，还有种种起抵消作用的因素在发挥影响，例如因对俄战争而开征的新税、农业工人住宅的大规模拆毁，等等。事先说明了这么多之后，我现在要指出：从一八四九年到一八五九年，大不列颠农业工资的平均率出现了**约百分之四十的提高**。我本来可以向你们列举详尽的细节来证实我的论断，但就目前的目的而言，我认为只需请你们参看已故的约翰·查·莫顿先生一八六〇年在伦敦艺术协会宣读的那篇严谨而富于批判精神的论文[《农业中使用的动力》]{#g-vpp-1-11}就足够了。莫顿先生在文中引证了他根据账单及其他可靠文件整理出来的统计材料，这些材料是他从居住在苏格兰十二个郡和英格兰三十五个郡的大约一百名租地农场主那里收集来的。',
        glosses: [
          {
            id: 'g-vpp-1-11',
            anchor: '《农业中使用的动力》',
            content:
              '约翰·查尔默斯·莫顿（John Chalmers Morton，1821—1888，马克思误记为已故，时任《农业公报》主编），于1859年12月在伦敦艺术协会宣读《论农业中使用的动力》（On the Forces used in Agriculture）。马克思在《资本论》第一卷分析英国农业工人工资时，将莫顿的百户农场账册调查与1860—1861年议会农业工资统计蓝皮书及枢密院公共卫生伙食调查报告相互参证。',
          },
        ],
      },
      {
        id: 'vpp-s02-p16',
        type: 'paragraph',
        num: '§ 16',
        original:
          "According to our friend Weston's opinion, and taken together with the simultaneous rise in the wages of the factory operatives, there ought to have occurred a tremendous rise in the prices of agricultural produce during the period 1849 to 1859. But what is the fact? Despite the Russian war, and the consecutive unfavourable harvests from 1854 to 1856, the average price of wheat, which is the leading agricultural produce of England, fell from about 3 Pounds per quarter for the years 1838 to 1848 to about 2 Pounds 10 Shillings per quarter for the years 1849 to 1859. This constitutes a fall in the price of wheat of more than 16 percent simultaneously with an average rise of agricultural wages of 40 percent. During the same period, if we compare its end with its beginning, 1859 with 1849, there was a decrease of official pauperism from 934,419 to 860,470, the difference being 73,949; a very small decrease, I grant, and which in the following years was again lost, but still a decrease.",
        zh: '按照我们的朋友韦斯顿的看法，再加上同一时期工厂工人工资的上涨，在一八四九年至一八五九年这一时期，农产品价格本应出现惊人的暴涨。然而事实究竟怎样呢？尽管发生了对俄战争，尽管一八五四年至一八五六年连续歉收，英国最主要的农产品小麦的平均价格，却从一八三八年至一八四八年间的每夸特约三英镑，跌到了一八四九年至一八五九年间的每夸特约二英镑十先令。这意味着在农业工资平均提高百分之四十的同时，小麦价格下跌了百分之十六以上。在同一时期内，如果我们把期末同期初加以比较，即把一八五九年同一八四九年加以比较，[官方登记的赤贫人数]{#g-vpp-1-12}从九十三万四千四百一十九人减少到了八十六万零四百七十人，差额为七万三千九百四十九人；我承认，这个减幅非常微小，而且在随后的几年里又再度丧失了，但它毕竟是一次减少。',
        glosses: [
          {
            id: 'g-vpp-1-12',
            anchor: '官方登记的赤贫人数',
            content:
              '数据引自英国《济贫法委员会年度报告》蓝皮书（英格兰与威尔士口径）。1834年《新济贫法》废除院外货币津贴，强令有劳动能力的贫困者进入形同监狱的习艺所（Workhouse）服苦役；议会蓝皮书中的习艺所标准膳食表显示，许多郡自由农业工人的日常碳氮营养摄入量甚至低于习艺所贫民与在押苦役犯，官方受救济人数因而成为衡量英国底层赤贫规模的基准指标。',
          },
        ],
      },
      {
        id: 'vpp-s02-p17',
        type: 'paragraph',
        num: '§ 17',
        original:
          "It might be said that, consequent upon the abolition of the Corn Laws, the import of foreign corn was more than doubled during the period from 1849 to 1859, as compared with the period from 1838 to 1848. And what of that? From Citizen Weston's standpoint one would have expected that this sudden, immense, and continuously increasing demand upon foreign markets must have sent up the prices of agricultural produce there to a frightful height, the effect of increased demand remaining the same, whether it comes from without or from within. What was the fact? Apart from some years of failing harvests, during all that period the ruinous fall in the price of corn formed a standing theme of declamation in France; the Americans were again and again compelled to burn their surplus produce; and Russia, if we are to believe Mr. Urquhart, prompted the Civil War in the United States because her agricultural exports were crippled by the Yankee competition in the markets of Europe.",
        zh: '也许有人会说，由于[谷物法的废除]{#g-vpp-1-13}，一八四九年至一八五九年间外国谷物的进口量同一八三八年至一八四八年间相比增加了一倍以上。那又怎样呢？站在韦斯顿公民的立场上，人们本来会预料，这种对外国市场突如其来、规模巨大且持续增长的需求，必定会把那里的农产品价格推高到骇人的地步，因为需求增加所产生的作用，无论这需求来自国外还是来自国内都是一样的。可事实又是怎样呢？除了几个歉收年份之外，在整个这一时期，谷物价格毁灭性的暴跌在法国成了人们常年高声抱怨的老话题；美国人一次又一次被迫烧掉他们的过剩农产品；而俄国呢，如果我们要相信[乌尔卡尔特先生]{#g-vpp-1-14}的话，正是因为她在欧洲市场上的农产品出口被北方佬的竞争搞得一蹶不振，才暗中挑起了美国内战。',
        glosses: [
          {
            id: 'g-vpp-1-13',
            anchor: '谷物法的废除',
            content:
              '英国《谷物法》（Corn Laws）系1815年拿破仑战争结束后由土地贵族主导的议会颁行的保护关税法，通过限制外国廉价粮食进口维持国内高粮价与高额地租。经科布登、布莱特领导的曼彻斯特「反谷物法同盟」多年鼓动，加之1845年爱尔兰马铃薯大饥荒的冲击，罗伯特·皮尔内阁于1846年6月正式废除谷物法，开启了英国自由贸易时代。',
          },
          {
            id: 'g-vpp-1-14',
            anchor: '乌尔卡尔特先生',
            content:
              '大卫·乌尔卡尔特（David Urquhart，1805—1877），英国前驻君士坦丁堡外交官、下院议员及《外交评论》创办人。他以狂热的反俄亲土立场闻名政坛，惯用沙皇俄国外交阴谋论解释十九世纪欧美重大政治事变，不仅长期指控英国首相帕麦斯顿充当俄国代理人，更在南北战争爆发后撰文断言沙俄为清除北美廉价谷物对欧出口竞争而幕后策动了美国分裂。',
          },
        ],
      },
      {
        id: 'vpp-s02-p18',
        type: 'paragraph',
        num: '§ 18',
        original:
          "Reduced to its abstract form, Citizen Weston's argument would come to this: Every rise in demand occurs always on the basis of a given amount of production. It can, therefore, never increase the supply of the articles demanded, but can only enhance their money prices. Now the most common observation shows than an increased demand will, in some instances, leave the market prices of commodities altogether unchanged, and will, in other instances, cause a temporary rise of market prices followed by an increased supply, followed by a reduction of the prices to their original level, and in many cases below their original level. Whether the rise of demand springs from surplus wages, or from any other cause, does not at all change the conditions of the problem. From Citizen Weston's standpoint the general phenomenon was as difficult to explain as the phenomenon occurring under the exceptional circumstances of a rise of wages. His argument had, therefore, no peculiar bearing whatever upon the subject we treat. It only expressed his perplexity at accounting for the laws by which an increase of demand produces an increase of supply, instead of an ultimate rise of market prices.",
        zh: '**归结为抽象形式**，韦斯顿公民的论点不外乎是这样：需求的每一次增加，总是在既定生产总额的基础上发生的；因此，它**绝不能增加所需求物品的供给**，而**只能抬高它们的货币价格**。然而最寻常的观察也表明，需求的增加在某些情况下会使商品的市场价格完全保持不变，而在另一些情况下则会引起市场价格的暂时上涨，紧接着是供给的增加，再接着便是价格回落到原有水平，在许多情况下甚至降到原有水平**以下**。需求的增加究竟是源于新增工资，还是源于任何别的原因，丝毫不会改变这一问题的条件。站在韦斯顿公民的立场上，这一普遍现象同工资提高这一特殊情况下发生的现象是一样难以解释的。因此，他的论点同我们所探讨的主题根本没有任何特殊关系。它所流露出来的，不过是他面对需求增加何以会引起供给增加而不是导致市场价格最终上涨这一规律时的茫然无措罢了。',
      },
    ],
  },
  {
    id: 'vpp-ch03',
    roman: 'III',
    titleOriginal: 'III. Wages and Currency',
    titleZh: '三 工资和通货',
    aiModel: 'Gemini-4-Carbon',
    blocks: [
      {
        id: 'vpp-s03-p01',
        type: 'paragraph',
        num: '§ 01',
        original:
          'On the second day of the debate our friend Weston clothed his old assertions in new forms. He said: Consequent upon a general rise in money wages, more currency will be wanted to pay the same wages. The currency being fixed, how can you pay with this fixed currency increased money wages? First the difficulty arose from the fixed amount of commodities accruing to the working man despite his increase of money wages; now it arises from the increased money wages, despite the fixed amount of commodities. Of course, if you reject his original dogma, his secondary grievance will disappear. However, I shall show that this currency question has nothing at all to do with the subject before us.',
        zh: '在辩论的第二天，我们的朋友韦斯顿给他的旧断言披上了新形式。他说：随着货币工资的普遍提高，支付同样这些工资就需要更多的通货。既然通货是**固定的**，你们怎么能用这固定不变的通货去支付增加了的货币工资呢？起初，困难出在尽管工人的货币工资增加了，归他所得的商品数额却固定不变；现在，困难又出在尽管商品数额固定不变，货币工资却增加了。当然，如果你们驳倒了他最初的那个教条，他这派生的第二重难处自然也就烟消云散了。不过，我还是要证明，这个通货问题同我们面前的主题根本风马牛不相及。',
      },
      {
        id: 'vpp-s03-p02',
        type: 'paragraph',
        num: '§ 02',
        original:
          'In your country the mechanism of payments is much more perfected than in any other country of Europe. Thanks to the extent and concentration of the banking system, much less currency is wanted to circulate the same amount of values, and to transact the same or a greater amount of business. For example, as far as wages are concerned, the English factory operative pays his wages weekly to the shopkeeper, who sends them weekly to the banker, who returns them weekly to the manufacturer, who again pays them away to his working men, and so forth. By this contrivance the yearly wages of an operative, say of 52 Pounds, may be paid by one single Sovereign turning round every week in the same circle. Even in England the mechanism is less perfect than in Scotland, and is not everywhere equally perfect; and therefore we find, for example, that in some agricultural districts, much more currency is wanted to circulate a much smaller amount of values.',
        zh: '在你们这个国家，支付机制比欧洲任何其他国家都完善得多。得益于银行制度的广度与集中程度，流通同等数额的价值、办理同等规模或更大规模的业务，只需要少得多的通货。例如，就工资而言，英格兰的工厂工人每周把工资付给零售店主，店主每周把这笔钱送交银行家，银行家每周把它返还给工厂主，工厂主又再次把它作为工资发给自己的工人，如此循环往复。借着这套机制，一个工人假定为五十二英镑的年工资，只靠一枚金镑每周在同一圈子里周转一次就可以支付完毕。甚至在英格兰，这套机制也还不如苏格兰那样完善，而且并非在所有地方都同样完善；因此我们看到，例如在某些农业地区，流通小得多的价值数额，反而需要多得多的通货。',
      },
      {
        id: 'vpp-s03-p03',
        type: 'paragraph',
        num: '§ 03',
        original:
          'If you cross the Channel you will find that the money wages are much lower than in England, but that they are circulated in Germany, Italy, Switzerland, and France by a much larger amount of currency. The same Sovereign will not be so quickly intercepted by the banker or returned to the industrial capitalist; and, therefore, instead of one Sovereign circulating 52 Pounds yearly, you want, perhaps, three Sovereigns to circulate yearly wages to the amount of 25 Pounds. Thus, by comparing continental countries with England, you will see at once that low money wages may require a much larger currency for their circulation than high money wages, and that this is, in fact, a merely technical point, quite foreign to our subject.',
        zh: '如果你们渡过海峡去看看，就会发现那里的**货币工资**比英格兰低得多，然而在德国、意大利、瑞士和法国，却要靠**大得多的通货数额**来使这些工资流通。同一枚金镑不会那么快就被银行家截留或返还给产业资本家；因此，不是一枚金镑每年流通五十二英镑，而是也许需要三枚金镑才能流通数额仅为二十五英镑的年工资。由此可见，只要把欧洲大陆各国同英格兰加以比较，你们一眼就能看出，低额货币工资的流通可能比高额货币工资需要大得多的通货，而这实际上纯粹是一个同我们的主题毫不相干的技术性问题。',
      },
      {
        id: 'vpp-s03-p04',
        type: 'paragraph',
        num: '§ 04',
        original:
          "According to the best calculations I know, the yearly income of the working class of this country may be estimated at 250,000,000 Pounds. This immense sum is circulated by about three million Pounds. Suppose a rise of wages of fifty per cent to take place. Then, instead of three millions of currency, four and a half millions would be wanted. As a very considerable part of the working-man's daily expenses is laid out in silver and copper, that is to say, in mere tokens, whose relative value to gold is arbitrarily fixed by law, like that of inconvertible money paper, a rise of money wages by fifty per cent would, in the extreme case, require and additional circulation of Sovereigns, say to the amount of one million. One million, now dormant, in the shape of bullion or coin, in the cellars of the Bank of England, or of private bankers would circulate. But even the trifling expense resulting from the additional minting or the additional wear and tear of that million might be spared, and would actually be spared, if any friction should arise from the want of the additional currency. All of you know that the currency of this country is divided into two great departments. One sort, supplied by bank-notes of different descriptions, is used in the transactions between dealers and dealers, and the larger payments from consumers to dealers, while another sort of currency, metallic coin, circulates in the retail trade. Although distinct, these two sorts of currency intermix with each other. Thus gold coin, to a very great extent, circulates even in larger payments for all the odd sums under 5 Pounds. If tomorrow 4 Pound notes, or 3 Pound notes, or 2 Pound notes were issued, the gold filling these channels of circulation would at once be driven out of them, and flow into those channels where they would be needed from the increase of money wages. Thus the additional million required by an advance of wages by fifty per cent would be supplied without the addition of one single Sovereign. The same effect might be produced, without one additional bank-note, by an additional bill circulation, as was the case in Lancashire for a very considerable time.",
        zh: '据我所知最可靠的估算，本国工人阶级的年收入可估定为二亿五千万英镑。这笔巨款只靠大约三百万英镑的通货来流通。假定工资提高百分之五十，那么所需要的就不是三百万英镑通货，而是四百五十万英镑了。由于工人日常开支中有相当大的一部分是用银币和铜币支付的——也就是说，是用纯粹的辅币记号支付的，它们相对于黄金的价值像不兑现纸币一样是由法律人为规定的——因此，货币工资提高百分之五十，在极端情况下也只需要追加流通比方说一百万枚金镑。现在以金块或铸币形态沉睡在英格兰银行或私人银行家地窖里的一百万英镑，就会投入流通。而且，一旦因缺乏追加通货而产生任何摩擦，就连追加铸造这一百万金镑或使其承受额外磨损所带来的微不足道的费用，也是可以省掉、并且实际上一定会省掉的。你们大家都知道，本国的通货分为两大部类。一类由各种不同面额的银行券提供，用于商人与商人之间的交易以及消费者对商人的较大额支付；另一类通货即金属铸币，则在零售贸易中流通。这两类通货虽然彼此有别，却又互相交织。因此，即使在较大额的支付中，五英镑以下的全部零星尾数也在很大程度上是由金币流通来承担的。假如明天发行[四镑券、三镑券或二镑券]{#g-vpp-1-15}，充斥在这些流通渠道里的黄金就会立刻被排挤出来，流入因货币工资增加而需要它们的那些渠道中去。这样一来，无需增加一枚金镑，工资提高百分之五十所要求追加的那一百万英镑就能得到供应。即便不增发一张银行券，单靠扩大汇票流通也能产生同样的效果，正如兰开夏郡在相当长一段时期内实际发生过的那样。',
        glosses: [
          {
            id: 'g-vpp-1-15',
            anchor: '四镑券、三镑券或二镑券',
            content:
              '英格兰自1826年起立法禁止发行五英镑以下小额银行券，且罗伯特·皮尔1844年《银行特许状法案》（Bank Charter Act）依据「通货学派」教条，将英格兰银行信用发行额锁死在一千四百万英镑上限，超额发行须有足额黄金准备。反观前文提及的苏格兰自由发钞银行体系，长期保留一英镑小额银行券，并凭遍布城乡的分行存款与支票清算网大幅节省金属铸币。',
          },
        ],
      },
      {
        id: 'vpp-s03-p05',
        type: 'paragraph',
        num: '§ 05',
        original:
          'If a general rise in the rate of wages, for example, of 100 per cent, as Citizen Weston supposed it to take place in agricultural wages, would produce a great rise in the prices of necessaries, and, according to his views, require an additional amount of currency not to be procured, a general fall in wages must produce the same effect, on the same scale, in the opposite direction. Well! All of you know that the years 1858 to 1860 were the most prosperous years for the cotton industry, and that peculiarly the year 1860 stands in that respect unrivalled in the annals of commerce, while at the same time all other branches of industry were most flourishing. The wages of the cotton operatives and of all the other working men connected with their trade stood, in 1860, higher than ever before. The American crisis came, and those aggregate wages were suddenly reduced to about one-fourth of their former amount. This would have been in the opposite direction a rise of 400 per cent. If wages rise from five to twenty, we say that they rise by 400 per cent; if they fall from twenty to five, we say that they fall by seventy-five per cent; but the amount of rise in the one and the amount of fall in the other case would be the same, namely, fifteen shillings. This, then, was a sudden change in the rate of wages unprecedented, and at the same time extending over a number of operatives which, if we count all the operatives not only directly engaged in but indirectly dependent upon the cotton trade, was larger by one-half than the number of agricultural labourers. Did the price of wheat fall? It rose from the annual average of 47 shillings 8d per quarter during the three years of 1858-1860 to the annual average of 55 shillings 10d per quarter during the three years 1861-1863. As to the currency, there were coined in the mint in 1861 8,673,323 Pounds, against 3,378,792 Pounds in 1860. That is to say, there were coined 5,294,440 Pounds more in 1861 than in 1860. It is true the bank-note circulation was in 1861 less by 1,319,000 Pounds than in 1860. Take this off. There remains still a surplus of currency for the year 1861, as compared with the prosperity year, 1860, to the amount of 3,975,440 Pounds, or about 4,000,000 Pounds; but the bullion reserve in the Bank of England had simultaneously decreased, not quite to the same, but in an approximating proportion.',
        zh: '假使一般工资率提高——比方说像韦斯顿公民就农业工资所设想的那样提高百分之百——会导致生活必需品价格大涨，并且照他的看法需要一笔无从筹措的追加通货，那么**工资的普遍下降**就必然在相反的方向上按同等规模产生同样的结果。好吧！你们大家都知道，一八五八年至一八六〇年是棉纺织工业最繁荣的年份，尤其是一八六〇年，在这方面更是商业史上空前绝后的一年，同时所有其他工业部门也都处于最兴盛的状态。一八六〇年，棉纺织工人以及同这一行业相联系的其他一切工人的工资，都达到了前所未有的最高水平。随后美国危机降临，那些工资总额骤然缩减到原先数额的四分之一左右。从相反方向来说，这就相当于提高了百分之四百。如果工资从五涨到二十，我们说它提高了百分之四百；如果工资从二十跌到五，我们说它下降了百分之七十五；然而前一种情况下的增加数额同后一种情况下的减少数额是完全相等的，即都是十五先令。因此，这是一次史无前例的工资率剧变，而且波及的工人人数——如果我们不仅算上直接从事棉纺织业的工人，而且算上间接依赖棉纺织业的工人——比农业工人的人数还要多出一半。那么小麦价格下跌了吗？它反而从一八五八年至一八六〇年三年间的每夸特年均四十七先令八便士，**上涨**到了一八六一年至一八六三年三年间的每夸特年均五十五先令十便士。至于通货，造币厂在一八六一年铸造了八百六十七万三千三百二十三英镑，而一八六〇年为三百三十七万八千七百九十二英镑。也就是说，一八六一年比一八六〇年多铸造了五百二十九万四千四百四十英镑。诚然，一八六一年的银行券流通量比一八六〇年减少了一百三十一万九千英镑。把这一项扣除，一八六一年同繁荣的一八六〇年相比，通货仍然净增三百九十七万五千四百四十英镑，即约四百万英镑；与此同时，英格兰银行的金块准备则相应减少了——虽不完全相等，但比例大体接近。',
      },
      {
        id: 'vpp-s03-p06',
        type: 'paragraph',
        num: '§ 06',
        original:
          "Compare the year 1862 with 1842. Apart from the immense increase in the value and amount of commodities circulated, in 1862 the capital paid in regular transactions for shares, loans, etc. for the railways in England and Wales amounted alone to 320,000,000 Pounds, a sum that would have appeared fabulous in 1842. Still, the aggregate amounts in currency in 1862 and 1842 were pretty nearly equal, and generally you will find a tendency to a progressive diminution of currency in the face of enormously increasing value, not only of commodities, but of monetary transactions generally. From our friend Weston's standpoint this is an unsolvable riddle. Looking somewhat deeper into this matter, he would have found that, quite apart from wages, and supposing them to be fixed, the value and mass of the commodities to be circulated, and generally the amount of monetary transactions to be settled, vary daily; that the amount of bank-notes issued varies daily; that the amount of payments realized without the intervention of any money, by the instrumentality of bills, cheques, book-credits, clearing houses, varies daily; that, as far as actual metallic currency is required, the proportion between the coin in circulation and the coin and bullion in reserve or sleeping in the cellars of banks varies daily; that the amount of bullion absorbed by the national circulation and the amount being sent abroad for international circulation vary daily. He would have found that this dogma of a fixed currency is a monstrous error, incompatible with our everyday movement. He would have inquired into the laws which enable a currency to adapt itself to circumstances so continually changing, instead of turning his misconception of the laws of currency into an argument against a rise of wages.",
        zh: '再把一八六二年同一八四二年比较一下吧。姑且撇开流通商品在价值和数量上的巨大增长不谈，仅一八六二年一年间，英格兰和威尔士为铁路股票、借款等正常交易实际缴付的资本一项就高达三亿二千万英镑，这一数额在一八四二年看来简直如同天方夜谭。然而，一八六二年和一八四二年的通货总额却几乎相等；而且总的说来，你们会发现，面对不仅商品价值、而且一般货币交易价值都在急剧增长的局面，通货反而呈现出逐步减少的趋势。站在我们的朋友韦斯顿的立场上，这是一个无法解开的谜。倘若他对这个问题稍微深入考察一番，他原本就会发现：即使完全撇开工资不谈并假定工资固定不变，待流通商品的价值和总量以及一般待结算货币交易的数额也是逐日变动的；银行券的发行数额是逐日变动的；无需任何货币介入而借助汇票、支票、[账面信用、票据交换所]{#g-vpp-1-16}实现的支付数额是逐日变动的；在确实需要实际金属通货的限度内，流通中的铸币同作为准备金或沉睡在银行地窖里的铸币及金块之间的比例是逐日变动的；国内流通所吸收的金块数额同输往国外用于国际流通的金块数额也是逐日变动的。他原本就会发现，所谓通货固定不变的教条是一个同我们日常经济运动格格不入的荒谬错误。那样他就会去探究使通货能够适应如此持续变动的环境的规律，而不是把他对通货规律的误解拿来充当反对提高工资的论据了。',
        glosses: [
          {
            id: 'g-vpp-1-16',
            anchor: '账面信用、票据交换所',
            content:
              "十九世纪英国批发商业普遍以商业汇票背书流转与往来账面信用代替现款交割；伦敦银行家票据交换所（London Bankers' Clearing House，创设于十八世纪后期，1854年起吸纳股份银行并改由英格兰银行账户划拨差额）每日集中冲抵巨额支票与到期汇票债权，仅结清极少净差额；英格兰银行地窖中的金块准备（Bullion reserve）则充当国内兑现与国际贵金属收支调节的蓄水池。",
          },
        ],
      },
    ],
  },
  {
    id: 'vpp-ch04',
    roman: 'IV',
    titleOriginal: 'IV. Supply and Demand',
    titleZh: '四 供给和需求',
    aiModel: 'Gemini-4-Carbon',
    blocks: [
      {
        id: 'vpp-s04-p01',
        type: 'paragraph',
        num: '§ 01',
        original:
          'Our friend Weston accepts the Latin proverb that "repetitio est mater studiorum," that is to say, that repetition is the mother of study, and consequently he repeated his original dogma again under the new form, that the contraction of currency, resulting from an enhancement of wages, would produce a diminution of capital, and so forth. Having already dealt with his currency crotchet, I consider it quite useless to enter upon the imaginary consequences he fancies to flow from his imaginary currency mishap. I shall proceed to at once reduce his one and the same dogma, repeated in so many different shapes, to its simplest theoretical form.',
        zh: '我们的朋友韦斯顿信奉[那句拉丁谚语]{#g-vpp-1-17}：**「repetitio est mater studiorum」**，也就是说，「重复是学习之母」；因此他又以新的形式把原来的教条重复了一遍，说什么工资提高所引起的通货紧缩会导致资本减少，诸如此类。既然我已经剖析过他在通货问题上的怪论，我认为完全没有必要再去深究他凭空想象会从那场假想的通货灾祸中衍生出来的种种假想后果了。我现在就立即着手把他以如此繁多的花样反复重述的**同一个教条**，还原为最简单的理论形式。',
        glosses: [
          {
            id: 'g-vpp-1-17',
            anchor: '那句拉丁谚语',
            content:
              '拉丁格言「Repetitio est mater studiorum」（重复是学习之母，直译为「温习乃研习之母」），系中世纪经院教育与文艺复兴人文主义拉丁文法学校世代沿用的修辞及记诵训言，早期常归于六世纪罗马学者卡西奥多罗斯（Cassiodorus）的修道院治学传统，后成为近代欧洲学校课堂最普及的拉丁语俗谚之一。',
          },
        ],
      },
      {
        id: 'vpp-s04-p02',
        type: 'paragraph',
        num: '§ 02',
        original:
          'The uncritical way in which he has treated his subject will become evident from one single remark. He pleads against a rise of wages or against high wages as the result of such a rise. Now, I ask him: What are high wages and what are low wages? Why constitute, for example, five shillings weekly low, and twenty shillings weekly high wages? If five is low as compared with twenty, twenty is still lower as compared with two hundred. If a man was to lecture on the thermometer, and commenced by declaiming on high and low degrees, he would impart no knowledge whatever. He must first tell me how the freezing-point is found out, and how the boiling-point, and how these standard points are settled by natural laws, not by the fancy of the sellers or makers of thermometers. Now, in regard to wages and profits, Citizen Weston has not only failed to deduce such standard points from economical laws, but he has not even felt the necessity to look after them. He satisfied himself with the acceptance of the popular slang terms of low and high as something having a fixed meaning, although it is self-evident that wages can only be said to be high or low as compared with a standard by which to measure their magnitudes.',
        zh: '只需指出一点，便足以看清他对待自己论题的方式是何等缺乏批判精神。他竭力反对提高工资，或者反对作为这种提高之结果的高工资。那么我要问他：什么是高工资，什么又是低工资呢？比方说，为什么每周五先令就算低工资，每周二十先令就算高工资呢？如果五同二十相比算低，那么二十同二百相比就更低了。假如一个人要讲授温度计，一上来就高谈阔论什么高度数和低度数，那他根本传授不了任何知识。他首先必须告诉我冰点是怎样测定的，沸点又是怎样测定的，以及这些标准点是怎样由自然规律决定的，而不是由温度计的出售者或制造者随心所欲地规定的。然而在涉及工资和利润时，韦斯顿公民不仅未能从经济规律中推导出这样的标准点，甚至根本没有感到有去寻找它们的必要。他满足于把流行俗语中「低」和「高」这类字眼当作具有固定含义的东西照单全收，尽管不言而喻，只有同一个借以衡量工资大小的尺度相比，工资才谈得上是高还是低。',
      },
      {
        id: 'vpp-s04-p03',
        type: 'paragraph',
        num: '§ 03',
        original:
          'He will be unable to tell me why a certain amount of money is given for a certain amount of labour. If he should answer me, "This was settled by the law of supply and demand," I should ask him, in the first instance, by what law supply and demand are themselves regulated. And such an answer would at once put him out of court. The relations between the supply and demand of labour undergo perpetual change, and with them the market prices of labour. If the demand overshoots the supply wages rise; if the supply overshoots the demand wages sink, although it might in such circumstances be necessary to test the real state of demand and supply by a strike, for example, or any other method. But if you accept supply and demand as the law regulating wages, it would be as childish as useless to declaim against a rise of wages, because, according to the supreme law you appeal to, a periodical rise of wages is quite as necessary and legitimate as a periodical fall of wages. If you do not accept supply and demand as the law regulating wages, I again repeat the question, why a certain amount of money is given for a certain amount of labour?',
        zh: '他将无法告诉我，为什么一定量的劳动会换得一定量的货币。倘若他回答我说：「这是由供给和需求的规律决定的」，那我首先就要反问他：供给和需求本身又是受什么规律支配的呢？只要这样一问，就足以立刻驳倒他的立论。劳动的供给和需求之间的关系处于永不停息的变动之中，劳动的市场价格也随之变动不居。如果需求超过供给，工资就上涨；如果供给超过需求，工资就下跌，尽管在这样的情况下，或许有必要用例如罢工或任何别的方法去**检验**需求和供给的真实状况。但是，如果你们承认供给和需求是调节工资的规律，那么慷慨激昂地反对提高工资就既幼稚又徒劳了，因为按照你们所诉诸的这条最高规律，工资的周期性上涨同工资的周期性下跌是完全一样必然、一样正当的。而如果你们**不**承认供给和需求是调节工资的规律，那我就要把刚才的问题再重复一遍：为什么一定量的劳动会换得一定量的货币？',
      },
      {
        id: 'vpp-s04-p04',
        type: 'paragraph',
        num: '§ 04',
        original:
          'But to consider matters more broadly: You would be altogether mistaken in fancying that the value of labour or any other commodity whatever is ultimately fixed by supply and demand. Supply and demand regulate nothing but the temporary fluctuations of market prices. They will explain to you why the market price of a commodity rises above or sinks below its value, but they can never account for the value itself. Suppose supply and demand to equilibrate, or, as the economists call it, to cover each other. Why, the very moment these opposite forces become equal they paralyze each other, and cease to work in the one or other direction. At the moment when supply and demand equilibrate each other, and therefore cease to act, the market price of a commodity coincides with its real value, with the standard price round which its market prices oscillate. In inquiring into the nature of that VALUE, we have therefore nothing at all to do with the temporary effects on market prices of supply and demand. The same holds true of wages and of the prices of all other commodities.',
        zh: '不过，让我们更宽广地考察一下问题吧：如果你们以为劳动或任何其他商品的价值归根结底是由供给和需求决定的，那就大错特错了。供给和需求所调节的，无非是市场价格的暂时**波动**。它们能够向你们解释，为什么一种商品的市场价格会涨到它的**价值**以上或者跌到它的**价值**以下，但它们永远无法解释这个**价值**本身。假定供给和需求彼此平衡，或者用经济学家的话来说，彼此相抵。那么，恰恰在这两股相反的力量变为相等的那一瞬间，它们就互相抵消，不再朝这一个或那一个方向起作用了。当供给和需求彼此平衡、因而停止发生作用的时候，商品的**市场价格**也就同它的**真实价值**相一致，同它的市场价格围绕着上下摆动的那个标准价格相一致。因此，在探究那个**价值**的本性时，我们完全不必去管供给和需求对市场价格所产生的暂时影响。这一点对于工资以及一切其他商品的价格同样适用。',
      },
    ],
  },
];
