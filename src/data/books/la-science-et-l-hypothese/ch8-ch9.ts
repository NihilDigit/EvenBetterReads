import type { BookSection } from '../../../types/book';

export const poincareCh8Ch9Sections: BookSection[] = [
  {
    "id": "ch08-energie-et-thermodynamique",
    "roman": "VIII",
    "titleOriginal": "Chapitre VIII. Énergie et thermodynamique",
    "titleZh": "第八章 能量与热力学",
    "aiModel": "Gemini-4-Carbon",
    "blocks": [
      {
        "id": "sh-ch08-p01",
        "type": "paragraph",
        "num": "§ 01",
        "fr": "Le système énergétique. — Les difficultés soulevées par la mécanique classique ont conduit certains esprits à lui préférer un système nouveau qu’ils appellent énergétique.",
        "zh": "**能量论体系**——古典力学所引发的种种困难，促使某些头脑宁愿舍它而就一套被他们称为[能量论]{#g-sh-c8-01}的新体系。",
        "glosses": [
          {
            "id": "g-sh-c8-01",
            "anchor": "能量论",
            "content": "法语 énergétique（德语 Energetik）。继亥姆霍兹于《论力的守恒》（1847）从数学上贯通力学、热、电、磁的能量转化关系后，德国学者格奥尔格·黑尔姆（Georg Helm，《能量学说》，1887）与化学家威廉·奥斯特瓦尔德（Wilhelm Ostwald，1895 年吕贝克演说《克服科学的唯物主义》）于十九世纪末发起「能量论」纲领，主张以宏观可测的能量及其转化定律取代牛顿力概念与不可见的原子—分子力学假说。"
          }
        ]
      },
      {
        "id": "sh-ch08-p02",
        "type": "paragraph",
        "num": "§ 02",
        "fr": "Le système énergétique a pris naissance à la suite de la découverte du principe de la conservation de l’énergie. C’est Helmholtz qui lui a donné sa forme définitive.",
        "zh": "能量论体系是在能量守恒原理被发现之后诞生的。正是亥姆霍兹赋予了它最终定型的形态。"
      },
      {
        "id": "sh-ch08-p03",
        "type": "paragraph",
        "num": "§ 03",
        "fr": "On commence par définir deux quantités qui jouent le rôle fondamental dans cette théorie. Ces deux quantités sont : d’une part, l’énergie cinétique ou force vive ; d’autre part, l’énergie potentielle.",
        "zh": "人们首先定义在这一理论中扮演根本角色的两个量。这两个量一方面是动能，亦称活力；另一方面是势能。"
      },
      {
        "id": "sh-ch08-p04",
        "type": "paragraph",
        "num": "§ 04",
        "fr": "Tous les changements que peuvent subir les corps de la nature sont régis par deux lois expérimentales :",
        "zh": "自然界中各物体所能经历的一切变化，均受两条实验定律支配："
      },
      {
        "id": "sh-ch08-p05",
        "type": "paragraph",
        "num": "§ 05",
        "fr": "1° La somme de l’énergie cinétique et de l’énergie potentielle est une constante. C’est le principe de la conservation de l’énergie.",
        "zh": "第一，动能与势能之和为一常数。这便是能量守恒原理。"
      },
      {
        "id": "sh-ch08-p06",
        "type": "paragraph",
        "num": "§ 06",
        "fr": "2° Si un système de corps est dans la situation A à l’époque t₀ et dans la situation B à l’époque t₁, il va toujours de la première situation à la seconde par un chemin tel que la valeur moyenne de la différence entre les deux sortes d’énergie, dans l’intervalle de temps qui sépare les deux époques t₀ et t₁, soit aussi petite que possible.",
        "zh": "第二，若一个物体系统在时刻 t₀ 处于状态 A，在时刻 t₁ 处于状态 B，则它从前一状态前往后一状态时，总是沿着这样一条路径行进：使得在分隔 t₀ 与 t₁ 两个时刻的时间间隔内，上述两种能量之差的平均值尽可能小。"
      },
      {
        "id": "sh-ch08-p07",
        "type": "paragraph",
        "num": "§ 07",
        "fr": "C’est là le principe de Hamilton, qui est une des formes du principe de moindre action.",
        "zh": "这便是[哈密顿原理]{#g-sh-c8-02}，它是最小作用量原理的一种表述形式。",
        "glosses": [
          {
            "id": "g-sh-c8-02",
            "anchor": "哈密顿原理",
            "content": "爱尔兰数学家与物理学家威廉·罗恩·哈密顿（William Rowan Hamilton，1805—1865）在《论动力学中的一种普遍方法》（1834—1835）中确立的变分原理：保守力学系统在固定起止时刻与位形间的真实运动轨迹，使拉格朗日函数（动能减势能 T − U）对时间的积分取驻值（极小值或鞍点；十九世纪物理文献常沿用莫佩尔蒂「最小作用量」传统通称为极小）。"
          }
        ]
      },
      {
        "id": "sh-ch08-p08",
        "type": "paragraph",
        "num": "§ 08",
        "fr": "La théorie énergétique présente sur la théorie classique les avantages suivants :",
        "zh": "能量论理论较之古典理论具有如下优势："
      },
      {
        "id": "sh-ch08-p09",
        "type": "paragraph",
        "num": "§ 09",
        "fr": "1° Elle est moins incomplète ; c’est-à-dire que les principes de la conservation de l’énergie et de Hamilton nous apprennent plus que les principes fondamentaux de la théorie classique et excluent certains mouvements que la nature ne réalise pas et qui seraient compatibles avec la théorie classique ;",
        "zh": "第一，它不那么残缺不全；也就是说，能量守恒原理与哈密顿原理比古典理论的各项基本原理告诉我们的东西更多，排除了某些自然界并不实现、却与古典理论相容的运动；"
      },
      {
        "id": "sh-ch08-p10",
        "type": "paragraph",
        "num": "§ 10",
        "fr": "2° Elle nous dispense de l’hypothèse des atomes, qu’il était presque impossible d’éviter avec la théorie classique.",
        "zh": "第二，它使我们免去了原子假设，而在古典理论中，这一假设几乎是无从回避的。"
      },
      {
        "id": "sh-ch08-p11",
        "type": "paragraph",
        "num": "§ 11",
        "fr": "Mais elle soulève à son tour de nouvelles difficultés :",
        "zh": "然而，它反过来又引发了新的困难："
      },
      {
        "id": "sh-ch08-p12",
        "type": "paragraph",
        "num": "§ 12",
        "fr": "Les définitions des deux sortes d’énergie sont à peine plus aisées que celles de la force et de la masse dans le premier système. Cependant on s’en tirerait plus facilement, au moins dans les cas les plus simples.",
        "zh": "要给这两种能量下定义，丝毫也不比在前一套体系中给力与质量下定义容易多少。不过，至少在最简单的那些情形里，人们倒能更容易地脱身。"
      },
      {
        "id": "sh-ch08-p13",
        "type": "paragraph",
        "num": "§ 13",
        "fr": "Supposons un système isolé formé d’un certain nombre de points matériels ; supposons que ces points soient soumis à des forces ne dépendant que de leur position relative et de leurs distances mutuelles et indépendantes de leurs vitesses. En vertu du principe de la conservation de l’énergie, il devra y avoir une fonction des forces.",
        "zh": "设有一个由若干质点组成的孤立系统；假定这些质点所受的力仅取决于它们的相对位置与相互距离，而独立于它们的速度。依据能量守恒原理，必定存在一个力函数。"
      },
      {
        "id": "sh-ch08-p14",
        "type": "paragraph",
        "num": "§ 14",
        "fr": "Dans ce cas simple, l’énoncé du principe de la conservation de l’énergie est d’une extrême simplicité. Une certaine quantité, accessible à l’expérience, doit demeurer constante. Cette quantité est la somme de deux termes ; le premier dépend seulement de la position des points matériels et est indépendant de leurs vitesses ; le second est proportionnel au carré de ces vitesses. Cette décomposition ne peut se faire que d’une seule manière.",
        "zh": "在这种简单情形下，能量守恒原理的表述极其简明。某一个可通过经验触及的量必定保持恒定。这个量是两项之和：第一项仅取决于各质点的位置而独立于其速度；第二项则同这些速度的平方成正比。这种分解方式是唯一的。"
      },
      {
        "id": "sh-ch08-p15",
        "type": "paragraph",
        "num": "§ 15",
        "fr": "Le premier de ces termes, que j’appellerai U, sera l’énergie potentielle ; le second, que j’appellerai T, sera l’énergie cinétique.",
        "zh": "其中第一项我将称之为 U，即势能；第二项我将称之为 T，即动能。"
      },
      {
        "id": "sh-ch08-p16",
        "type": "paragraph",
        "num": "§ 16",
        "fr": "Il est vrai que si T + U est une constante, il en est de même d’une fonction quelconque de T + U,",
        "zh": "诚然，倘若 T + U 是一个常数，那么 T + U 的任意函数"
      },
      {
        "id": "sh-ch08-p17",
        "type": "verse",
        "num": "§ 17",
        "fr": "φ(T + U).",
        "zh": "φ(T + U)。"
      },
      {
        "id": "sh-ch08-p18",
        "type": "paragraph",
        "num": "§ 18",
        "fr": "Mais cette fonction φ(T + U) ne sera pas la somme de deux termes l’un indépendant des vitesses, l’autre proportionnel au carré de ces vitesses. Parmi les fonctions qui demeurent constantes, il n’y en a qu’une qui jouisse de cette propriété, c’est T + U (ou une fonction linéaire de T + U, ce qui ne fait rien, puisque cette fonction linéaire peut toujours être ramenée à T + U par un changement d’unité et d’origine). C’est alors ce que nous appellerons l’énergie ; c’est le premier terme que nous appellerons l’énergie potentielle et le second qui sera l’énergie cinétique. La définition des deux sortes d’énergie peut donc être poussée jusqu’au bout sans aucune ambiguïté.",
        "zh": "也同样是一个常数。但这个函数 φ(T + U) 不会具有「一项独立于速度、另一项同速度平方成正比」的两项之和形态。在所有保持恒定的函数当中，唯有唯一一个函数享有这一性质，那便是 T + U（或者 T + U 的某个线性函数，但这无伤大雅，因为通过改变单位与零点，该线性函数总能化归为 T + U）。于是我们便把这一个函数称为**能量**，把其中第一项称为势能，第二项称为动能。如此一来，两种能量的定义便可以贯彻到底而毫无歧义。"
      },
      {
        "id": "sh-ch08-p19",
        "type": "paragraph",
        "num": "§ 19",
        "fr": "Il en est de même de la définition des masses. L’énergie cinétique ou force vive s’exprime très simplement à l’aide des masses et des vitesses relatives de tous les points matériels, par rapport à l’un d’entre eux. Ces vitesses relatives sont accessibles à l’observation, et, quand nous aurons l’expression de l’énergie cinétique en fonction de ces vitesses relatives, les coefficients de cette expression nous donneront les masses.",
        "zh": "质量的定义也同样如此。动能——即活力——可以极简明地用所有质点相对于其中某一个质点的相对速度以及它们的质量表示出来。这些相对速度是可以观测的；一旦我们将动能表为这些相对速度的函数，该表达式中的各个系数便向我们给出了各个质量。"
      },
      {
        "id": "sh-ch08-p20",
        "type": "paragraph",
        "num": "§ 20",
        "fr": "Ainsi, dans ce cas simple, on peut définir les notions fondamentales sans difficulté. Mais les difficultés reparaissent dans les cas plus compliqués et, par exemple, si les forces, au lieu de dépendre seulement des distances, dépendent aussi des vitesses. Par exemple, Weber suppose que l’action mutuelle de deux molécules électriques dépend non seulement de leur distance, mais de leur vitesse et de leur accélération. Si les points matériels s’attiraient d’après une loi analogue, U dépendrait de la vitesse, et il pourrait contenir un terme proportionnel au carré de la vitesse.",
        "zh": "由此可见，在这种简单情形下，我们可以毫无困难地定义各个基本概念。然而在更复杂的情形下——例如当力不仅取决于距离，还取决于速度时——困难便卷土重来了。譬如，[韦伯]{#g-sh-c8-03}假定两个电分子之间的相互作用不仅取决于它们的距离，还取决于它们的速度与加速度。假使各质点按照类似的定律相互吸引，U 便会依赖于速度，并且可能包含一个与速度平方成正比的项。",
        "glosses": [
          {
            "id": "g-sh-c8-03",
            "anchor": "韦伯",
            "content": "威廉·爱德华·韦伯（Wilhelm Eduard Weber，1804—1891），德国物理学家。他在 1846 年《电动力学测量》中提出统一库仑静电定律、安培力与法拉第电磁感应的超距电动力公式，其中两运动电荷间的作用力除与距离平方成反比外，还包含相对径向速度平方与相对径向加速度项；亥姆霍兹（1847、1870）曾围绕该依赖速度的势函数是否违背能量守恒与稳定性同韦伯学派展开长期论战。"
          }
        ]
      },
      {
        "id": "sh-ch08-p21",
        "type": "paragraph",
        "num": "§ 21",
        "fr": "Parmi les termes proportionnels aux carrés des vitesses, comment discerner ceux qui proviennent de T ou de U ? Comment, par conséquent, distinguer les deux parties de l’énergie ?",
        "zh": "在同样与速度平方成正比的各项当中，我们如何分辨哪些来自 T、哪些来自 U 呢？从而又如何区分能量的这两个部分呢？"
      },
      {
        "id": "sh-ch08-p22",
        "type": "paragraph",
        "num": "§ 22",
        "fr": "Mais il y a plus, Comment définir l’énergie elle-même ? Nous n’avons plus aucune raison de prendre comme définition T + U plutôt que toute autre fonction de T + U, quand a disparu la propriété qui caractérisait T + U, celle d’être la somme de deux termes d’une forme particulière.",
        "zh": "更有甚者，能量本身又该如何定义呢？一旦表征 T + U 的那条独特性质——即化为具有特定形式的两项之和——消失不见，我们便再也没有任何理由偏偏选取 T + U、而不是选取 T + U 的任何别的函数来充当定义了。"
      },
      {
        "id": "sh-ch08-p23",
        "type": "paragraph",
        "num": "§ 23",
        "fr": "Mais ce n’est pas tout, il faut tenir compte, non seulement de l’énergie mécanique proprement dite, mais des autres formes de l’énergie, chaleur, énergie chimique, énergie électrique, etc. Le principe de la conservation de l’énergie doit s’écrire :",
        "zh": "这还不算完：我们不仅必须计入严格意义上的机械能，还必须计入能量的其他形态——热、化学能、电能等等。能量守恒原理必须写作："
      },
      {
        "id": "sh-ch08-p24",
        "type": "verse",
        "num": "§ 24",
        "fr": "T + U + Q = const.",
        "zh": "T + U + Q = 常数。"
      },
      {
        "id": "sh-ch08-p25",
        "type": "paragraph",
        "num": "§ 25",
        "fr": "où T représenterait l’énergie cinétique sensible, U l’énergie potentielle de position, dépendant seulement de la position des corps, Q l’énergie interne moléculaire, sous la forme thermique, chimique ou électrique.",
        "zh": "其中 T 代表宏观可感的动能，U 代表仅取决于各物体位置的位置势能，Q 则代表呈热、化学或电形态的分子内能。"
      },
      {
        "id": "sh-ch08-p26",
        "type": "paragraph",
        "num": "§ 26",
        "fr": "Tout irait bien si ces trois termes étaient absolument distincts, si T était proportionnel au carré des vitesses, U indépendant de ces vitesses et de l’état des corps, Q indépendant des vitesses et des positions des corps et dépendant seulement de leur état interne.",
        "zh": "假使这三项界限分明、截然可辨——假使 T 与速度平方成正比，U 独立于这些速度及各物体的状态，Q 独立于各物体的速度与位置而仅取决于其内部状态——一切倒也顺理成章。"
      },
      {
        "id": "sh-ch08-p27",
        "type": "paragraph",
        "num": "§ 27",
        "fr": "L’expression de l’énergie ne pourrait se décomposer que d’une seule manière en trois termes de cette forme.",
        "zh": "能量的表达式也就只有唯一一种方式分解为具有这种形式的三项。"
      },
      {
        "id": "sh-ch08-p28",
        "type": "paragraph",
        "num": "§ 28",
        "fr": "Mais il n’en est pas ainsi ; considérons des corps électrisés : l’énergie électrostatique due à leur action mutuelle dépendra évidemment de leur charge, c’est-à-dire de leur état ; mais elle dépendra également de leur position. Si ces corps sont en mouvement, ils agiront l’un sur l’autre électrodynamiquement et l’énergie électrodynamique dépendra non seulement de leur état et de leur position, mais de leurs vitesses.",
        "zh": "然而事实并非如此；试考察若干带电物体：源于它们相互作用的静电能，显然取决于它们的电荷——亦即它们的状态；但它同样取决于它们的位置。倘若这些物体处于运动之中，它们彼此之间还会产生电动力学相互作用，而电动力学能量不仅取决于它们的状态与位置，还取决于它们的速度。"
      },
      {
        "id": "sh-ch08-p29",
        "type": "paragraph",
        "num": "§ 29",
        "fr": "Nous n’avons donc plus aucun moyen de faire le triage des termes qui doivent faire partie de T, de U et de Q et de séparer les trois parties de l’énergie.",
        "zh": "因此，我们再也没有任何办法去甄别分拣哪些项应当归入 T、U 与 Q，从而把能量的这三个部分拆分开来。"
      },
      {
        "id": "sh-ch08-p30",
        "type": "paragraph",
        "num": "§ 30",
        "fr": "Si (T + U + Q) est constant, il en est de même d’une fonction quelconque.",
        "zh": "既然 (T + U + Q) 是常数，它的任意函数"
      },
      {
        "id": "sh-ch08-p31",
        "type": "verse",
        "num": "§ 31",
        "fr": "φ(T + U + Q).",
        "zh": "φ(T + U + Q)。"
      },
      {
        "id": "sh-ch08-p32",
        "type": "paragraph",
        "num": "§ 32",
        "fr": "Si T + U + Q était de la forme particulière que j’ai envisagée plus haut, il n’en résulterait pas d’ambiguïté ; parmi les fonctions φ(T + U + Q) qui demeurent constantes, il n’y en aurait qu’une qui serait de cette forme particulière, et ce serait celle-là que je conviendrais d’appeler énergie.",
        "zh": "也同样是常数。假使 T + U + Q 具有我上文所考察的那种特殊形式，倒也不会由此产生歧义；在所有保持恒定的函数 φ(T + U + Q) 当中，将只有唯一一个具有那种特殊形式，而我便会约定把这一个称为能量。"
      },
      {
        "id": "sh-ch08-p33",
        "type": "paragraph",
        "num": "§ 33",
        "fr": "Mais je l’ai dit, il n’en est pas rigoureusement ainsi ; parmi les fonctions qui demeurent constantes, il n’y en a pas qui puissent rigoureusement se mettre sous cette forme particulière ; dès lors, comment choisir parmi elles celle qui doit s’appeler l’énergie ? Nous n’avons plus rien qui puisse nous guider dans notre choix.",
        "zh": "但我已经说过，严格说来事实并非如此；在保持恒定的各个函数当中，没有任何一个能够严格化为那种特殊形式；既然如此，又该怎样从它们当中挑选出应当称为能量的那一个呢？我们手头已没有任何线索可以引导这一选择了。"
      },
      {
        "id": "sh-ch08-p34",
        "type": "paragraph",
        "num": "§ 34",
        "fr": "Il ne nous reste plus qu’un énoncé pour le principe de la conservation de l’énergie ; il y a quelque chose qui demeure constant. Sous cette forme, il se trouve à son tour hors des atteintes de l’expérience et se réduit à une sorte de tautologie. Il est clair que si le monde est gouverné par des lois, il y aura des quantités qui demeureront constantes. Comme les principes de Newton, et pour une raison analogue, le principe de la conservation de l’énergie, fondé sur l’expérience, ne pourrait plus être infirmé par elle.",
        "zh": "到了这一步，能量守恒原理只剩下唯一一种表述：**有某样东西保持恒定。**在这一形态下，它也同样处于经验无法触及的境地，还原为某种同义反复。显而易见，只要世界受定律支配，就必定会有某些量保持恒定。正如牛顿的各项原理一样，并且出于类似的理由，建立在经验之上的能量守恒原理，再也不可能被经验推翻了。"
      },
      {
        "id": "sh-ch08-p35",
        "type": "paragraph",
        "num": "§ 35",
        "fr": "Cette discussion montre qu’en passant du système classique au système énergétique, on a réalisé un progrès ; mais elle montre, en même temps, que ce progrès est insuffisant.",
        "zh": "这番讨论表明，从古典体系过渡到能量论体系，人们确实取得了一项进步；但它同时也表明，这项进步依然不够充分。"
      },
      {
        "id": "sh-ch08-p36",
        "type": "paragraph",
        "num": "§ 36",
        "fr": "Une autre objection me semble encore plus grave : le principe de moindre action est applicable aux phénomènes réversibles ; mais il n’est nullement satisfaisant en ce qui concerne les phénomènes irréversibles ; la tentative de Helmholtz pour l’étendre à ce genre de phénomènes n’a pas réussi et ne pouvait réussir : sous ce rapport tout reste à faire.",
        "zh": "还有另一项诘难在我看来更为严重：最小作用量原理适用于可逆现象，对于不可逆现象却丝毫不能令人满意；[亥姆霍兹试图将它推广到这类现象的努力]{#g-sh-c8-04}没有成功，也不可能成功：在这一方面，一切都还有待开拓。",
        "glosses": [
          {
            "id": "g-sh-c8-04",
            "anchor": "亥姆霍兹试图将它推广到这类现象的努力",
            "content": "指亥姆霍兹在 1884 年《单循环系统静力学研究》与 1886 年《论最小作用量原理的物理意义》中的尝试：他以内部含高速隐循环运动（如飞轮或热分子运动）的力学系统类比热力学平衡态，试图将熵与温度纳入拉格朗日变分框架。庞加莱在《热力学》（1892 年，第十七章）中严格证明，单循环系统方程仅能模拟准静态可逆过程，对热传导等真正不可逆过程必然失效。"
          }
        ]
      },
      {
        "id": "sh-ch08-p37",
        "type": "paragraph",
        "num": "§ 37",
        "fr": "L’énoncé même du principe de moindre action a quelque chose de choquant pour l’esprit. Pour se rendre d’un point à un autre, une molécule matérielle, soustraite à l’action de toute force, mais assujettie à se mouvoir sur une surface, prendra la ligne géodésique, c’est-à-dire le chemin le plus court.",
        "zh": "就连最小作用量原理的表述本身，也带有某种令心智感到刺目的色彩。一个免受一切外力作用、但受约束只能在某张曲面上运动的物质分子，为了从一点前往另一点，将会采取测地线，亦即最短的路径。"
      },
      {
        "id": "sh-ch08-p38",
        "type": "paragraph",
        "num": "§ 38",
        "fr": "Cette molécule semble connaître le point où on veut la mener, prévoir le temps qu’elle mettra à l’atteindre en suivant tel et tel chemin, et choisir ensuite le chemin le plus convenable. L’énoncé nous la présente pour ainsi dire comme un être animé et libre. Il est clair qu’il vaudrait mieux le remplacer par un énoncé moins choquant, et où, comme diraient les philosophes, les causes finales ne sembleraient pas se substituer aux causes efficientes.",
        "zh": "这个分子仿佛预先知道人们要把它引向哪一点，预先算出沿这条或那条路径抵达该点所需耗费的时间，然后再从中挑选出最合宜的路径。这一表述简直是把它当作一个有生命且自由的生灵呈现在我们面前。显而易见，最好能换一种不那么刺目的表述来取代它——用哲学家的话来说，不要让目的因看起来取代了动力因。"
      },
      {
        "id": "sh-ch08-p39",
        "type": "paragraph",
        "num": "§ 39",
        "fr": "Thermodynamique [1]. — Le rôle des deux principes fondamentaux de la thermodynamique dans toutes les branches de la philosophie naturelle devient de jour en jour plus important. Abandonnant les théories ambitieuses d’il y a quarante ans, encombrées d’hypothèses moléculaires, nous cherchons aujourd’hui à élever sur la Thermodynamique seule l’édifice tout entier de la physique mathématique. Les deux principes de Meyer et de Clausius lui assureront-ils des fondations assez solides pour qu’il dure quelque temps ? Personne n’en doute ; mais d’où nous vient cette confiance ?",
        "zh": "**热力学**[^sh-fn-c8-1]——热力学的两条基本原理在自然哲学一切分支中所扮演的角色正变得日益重要。我们抛弃了四十年前那些充斥着分子假设的宏大理论，如今正试图单凭热力学去构筑数学物理学的整座大厦。[迈尔与克劳修斯的两条原理]{#g-sh-c8-05}，能否为这座大厦提供足够牢固的根基，使它得以屹立相当长的一段岁月呢？对此无人怀疑；然而我们的这种信心究竟从何而来？",
        "authorNotes": [
          {
            "id": "sh-fn-c8-1",
            "fr": "Les lignes qui vont suivre sont la reproduction partielle de la préface de mon ouvrage Thermodynamique.",
            "zh": "接下来的篇幅部分转录自拙著《热力学》的序言。"
          }
        ],
        "glosses": [
          {
            "id": "g-sh-c8-05",
            "anchor": "迈尔与克劳修斯的两条原理",
            "content": "即热力学第一定律与第二定律。尤利乌斯·罗伯特·迈尔（Julius Robert von Mayer，1814—1878；十九世纪法文文献及庞加莱 1892 年《热力学》讲义惯拼作 Meyer），德国医师，于 1842 年率先提出热与机械功的定量等价及能量守恒思想；鲁道夫·克劳修斯（Rudolf Clausius，1822—1888），德国物理学家，于 1850 年确立「热不可能自发从低温物体传向高温物体而不引起其他变化」的第二定律表述，并于 1865 年创制「熵」（Entropie）概念给出不可逆不等式。"
          }
        ]
      },
      {
        "id": "sh-ch08-p40",
        "type": "paragraph",
        "num": "§ 40",
        "fr": "Un physicien éminent me disait un jour à propos de la loi des erreurs : Tout le monde y croit fermement parce que les mathématiciens s’imaginent que c’est un fait d’observation, et les observateurs que c’est un théorème de mathématiques. Il en a été longtemps ainsi pour le principe de la conservation de l’énergie. Il n’en est plus de même aujourd’hui ; personne n’ignore que c’est un fait expérimental.",
        "zh": "[一位杰出的物理学家曾就误差定律对我说过]{#g-sh-c8-06}：人人都对它深信不疑，是因为数学家以为它是一项观测事实，而观测者又以为它是一条数学定理。能量守恒原理在很长一段时间里也曾处于这种境况。如今情形已不复如此；无人不知它是一项实验事实。",
        "glosses": [
          {
            "id": "g-sh-c8-06",
            "anchor": "一位杰出的物理学家曾就误差定律对我说过",
            "content": "庞加莱在《概率演算》（1896 年初版；1912 年第二版第十一章）中点明，说这番妙语的学者正是其索邦同僚、法国实验物理学家加布里埃尔·李普曼（Gabriel Lippmann，1845—1921，因干涉彩色摄影术获 1908 年诺贝尔物理学奖）。"
          }
        ]
      },
      {
        "id": "sh-ch08-p41",
        "type": "paragraph",
        "num": "§ 41",
        "fr": "Mais alors qui nous donne le droit d’attribuer au principe lui-même plus de généralité et plus de précision qu’aux expériences qui ont servi à le démontrer ? C’est là demander s’il est légitime, comme on le fait tous les jours, de généraliser les données empiriques, et je n’aurai pas l’outrecuidance de discuter cette question, après que tant de philosophes se sont vainement efforcés de la trancher. Une seule chose est certaine : si cette faculté nous était refusée, la science ne pourrait exister ou, du moins, réduite à une sorte d’inventaire, à la constatation des faits isolés, elle n’aurait pour nous aucun prix, puisqu’elle ne pourrait donner satisfaction à notre besoin d’ordre et d’harmonie et qu’elle serait en même temps incapable de prévoir. Comme les circonstances qui ont précédé un fait quelconque ne se reproduiront vraisemblablement jamais toutes à la fois, il faut déjà une première généralisation pour prévoir si ce fait se renouvellera encore dès que la moindre de ces circonstances sera changée.",
        "zh": "可是既然如此，是谁赋予我们权利，使我们可以把比用以证明该原理的那些实验更高的普遍性与精确性赋予这条原理本身呢？这样发问，无异于追问我们每天都在做的「对经验材料加以概括推广」究竟是否正当；既然已有那么多哲学家徒劳地试图裁决这一问题，我绝不敢狂妄地在此重加讨论。唯有唯一一件事确凿无疑：倘若剥夺了我们的这项能力，科学便无从存在；或者至少，沦为某种流水账、沦为孤立事实记录的科学对我们将毫无价值，因为它既无法满足我们对秩序与和谐的需求，同时也无力作出任何预见。由于任何一个事实发生之前的全部条件极可能永远不会同时悉数重现，哪怕这些条件中有最微不足道的一项发生了改变，要想预见该事实是否仍会重演，便已经需要先作一次最初的概括推广了。"
      },
      {
        "id": "sh-ch08-p42",
        "type": "paragraph",
        "num": "§ 42",
        "fr": "Mais toute proposition peut être généralisée d’une infinité de manières. Parmi toutes les généralisations possibles, il faut bien que nous choisissions et nous ne pouvons choisir que la plus simple. Nous sommes donc conduits à agir comme si une loi simple était, toutes choses égales d’ailleurs, plus probable qu’une loi compliquée.",
        "zh": "然而，任何一个命题都可以用无穷多种方式加以推广。在一切可能的推广当中，我们终归必须作出选择，而我们只能选择**最简单**的那一种。因此，我们不由得按照「在其他条件相等时，简单的定律比复杂的定律具有更高概率」这一准则来行事。"
      },
      {
        "id": "sh-ch08-p43",
        "type": "paragraph",
        "num": "§ 43",
        "fr": "Il y a un demi-siècle on le confessait franchement et on proclamait que la nature aime la simplicité ; elle nous a donné depuis trop de démentis. Aujourd’hui on n’avoue plus cette tendance et on n’en conserve que ce qui est indispensable pour que la science ne devienne pas impossible.",
        "zh": "半个世纪以前，人们坦率地承认这一点，公开宣称大自然喜爱简单性；自那以后，大自然却给了我们太多反证。如今人们不再公开承认这种倾向，只从中保留为免使科学沦为不可能所必不可少的那一点点内容。"
      },
      {
        "id": "sh-ch08-p44",
        "type": "paragraph",
        "num": "§ 44",
        "fr": "En formulant une loi générale, simple et précise après des expériences relativement peu nombreuses et qui présentent certaines divergences, nous n’avons donc fait qu’obéir à une nécessité à laquelle l’esprit humain ne peut se soustraire.",
        "zh": "因此，在做了次数相对不多、且彼此呈现若干偏差的实验之后，便制定出一条普遍、简单而又精确的定律，我们这样做不过是顺应了人类心智无从逃避的一种必然要求。"
      },
      {
        "id": "sh-ch08-p45",
        "type": "paragraph",
        "num": "§ 45",
        "fr": "Mais il y a quelque chose de plus et c’est pourquoi j’insiste.",
        "zh": "但这里面还有更深一层的缘故，正因如此我才要多加申说。"
      },
      {
        "id": "sh-ch08-p46",
        "type": "paragraph",
        "num": "§ 46",
        "fr": "Personne ne doute que le principe de Meyer ne soit appelé à survivre à toutes les lois particulières d’où on l’a tiré de même que la loi de Newton a survécu aux lois de Képler, d’où elle était sortie, et qui ne sont plus qu’approximatives, si l’on tient compte des perturbations.",
        "zh": "没有任何人怀疑迈尔原理注定会比最初孕育出它的所有那些特殊定律更加长寿——正如牛顿定律脱胎于开普勒定律，却在计入摄动之后开普勒定律已退化为近似规律时，依然比开普勒定律更加长寿一样。"
      },
      {
        "id": "sh-ch08-p47",
        "type": "paragraph",
        "num": "§ 47",
        "fr": "Pourquoi ce principe occupe-t-il ainsi une sorte de place privilégiée parmi toutes les lois physiques ? Il y a à cela beaucoup de petites raisons.",
        "zh": "为什么这条原理会在一切物理定律当中占据这样一种得天独厚的地位呢？这里有许多细小的理由。"
      },
      {
        "id": "sh-ch08-p48",
        "type": "paragraph",
        "num": "§ 48",
        "fr": "Tout d’abord on croit que nous ne pourrions le rejeter ou même douter de sa rigueur absolue sans admettre la possibilité du mouvement perpétuel ; nous nous défions bien entendu d’une telle perspective et nous nous croyons moins téméraires en affirmant qu’en niant.",
        "zh": "首先，人们认为，除非承认永动机的可能性，否则我们便无法拒斥这条原理，甚至无法怀疑它的绝对严密性；对于那样一种前景，我们自然深怀戒心，觉得作出肯定比作出否定要稳妥得多、不那么冒失。"
      },
      {
        "id": "sh-ch08-p49",
        "type": "paragraph",
        "num": "§ 49",
        "fr": "Cela n’est peut-être pas tout à fait exact ; l’impossibilité du mouvement perpétuel n’entraîne la conservation de l’énergie que pour les phénomènes réversibles.",
        "zh": "这话或许并不完全准确；永动机的不可能性，唯有对可逆现象才必然蕴涵能量守恒。"
      },
      {
        "id": "sh-ch08-p50",
        "type": "paragraph",
        "num": "§ 50",
        "fr": "L’imposante simplicité du principe de Meyer contribue également à affermir notre foi. Dans une loi déduite immédiatement de l’expérience, comme celle de Mariotte, cette simplicité nous paraîtrait plutôt une raison de méfiance : mais ici il n’en est plus de même ; nous voyons des éléments disparates au premier coup d’œil, se ranger dans un ordre inattendu et former un tout harmonieux ; et nous nous refusons à croire qu’une harmonie imprévue soit un simple effet du hasard. Il semble que notre conquête nous soit d’autant plus chère qu’elle nous a coûté plus d’efforts ou que nous soyons d’autant plus sûrs d’avoir arraché à la nature son vrai secret qu’elle a paru plus jalouse de nous le dérober.",
        "zh": "迈尔原理那令人肃然起敬的简洁性，同样有助于坚定我们的信念。在一条直接从经验归纳出来的定律——譬如[马略特定律]{#g-sh-c8-07}——那里，这种简洁性在我们看来反倒更像是引起怀疑的理由；但在这里情形却截然不同：我们看到初看之下杂乱悬殊的种种要素，竟排成始料未及的秩序，结合为一个和谐的整体；而我们拒绝相信这样一种意想不到的和谐竟只是纯粹的巧合。仿佛一项征服耗费了我们越多的心血，对我们而言便越发珍贵；又仿佛大自然越是显得嫉妒地想要向我们隐瞒它的秘密，我们就越发确信自己已经从它手中夺得了真正的奥秘。",
        "glosses": [
          {
            "id": "g-sh-c8-07",
            "anchor": "马略特定律",
            "content": "即理想气体在恒温下压强与体积成反比的定律。英国化学家罗伯特·玻意耳于 1662 年率先发表该规律；法国物理学家埃德姆·马略特（Edme Mariotte，约 1620—1684）于 1676 年《论空气的本性》中独立导出并明确强调了「温度恒定」这一前提，故法语科学文献通称「马略特定律」。"
          }
        ]
      },
      {
        "id": "sh-ch08-p51",
        "type": "paragraph",
        "num": "§ 51",
        "fr": "Mais ce ne sont là que de petites raisons ; pour ériger la loi de Meyer en principe absolu, il faudrait une discussion plus approfondie. Mais si on essaye de la faire, on voit que ce principe absolu n’est même pas facile à énoncer.",
        "zh": "但这些都还只是细小的理由；要想把迈尔定律奉为绝对原理，还必须作一番更深入的讨论。然而只要试着作这番讨论便会发现，这条绝对原理甚至连表述出来都并非易事。"
      },
      {
        "id": "sh-ch08-p52",
        "type": "paragraph",
        "num": "§ 52",
        "fr": "Dans chaque cas particulier on voit bien ce que c’est que l’énergie et on en peut donner une définition au moins provisoire ; mais il est impossible d’en trouver une définition générale.",
        "zh": "在每一种特殊情形下，人们都很清楚能量是什么，至少可以给它下一个权宜的定义；但要想找到一个普遍的定义，却根本办不到。"
      },
      {
        "id": "sh-ch08-p53",
        "type": "paragraph",
        "num": "§ 53",
        "fr": "Si l’on veut énoncer le principe dans toute sa généralité et en l’appliquant à l’univers, on le voit pour ainsi dire s’évanouir et il ne reste plus que ceci : Il y a quelque chose qui demeure constant.",
        "zh": "倘若想要以其全部普遍性来陈述这条原理，并将它应用于整个宇宙，人们就会眼看着它仿佛烟消云散一般，最终只剩下这么一句话：**有某样东西保持恒定。**"
      },
      {
        "id": "sh-ch08-p54",
        "type": "paragraph",
        "num": "§ 54",
        "fr": "Mais cela même a-t-il un sens ? Dans l’hypothèse déterministe, l’état de l’univers est déterminé par un nombre excessivement grand n de paramètres que j’appellerai x₁, x₂, …, xₙ. Dès que l’on connaît à un instant quelconque les valeurs de ces n paramètres, on connaît également leurs dérivées par rapport au temps et on peut calculer par conséquent les valeurs de ces mêmes paramètres à un instant antérieur ou ultérieur. En d’autres termes, ces n paramètres satisfont à n équations différentielles du premier ordre.",
        "zh": "可是，就连这句话本身又有意义吗？在决定论假设下，宇宙的状态由数目极其庞大的一组 n 个参数决定，我不妨将它们记作 x₁, x₂, …, xₙ。只要在任意时刻知道这 n 个参数的数值，便也同时知道了它们对时间的导数，因而可以算出这同一批参数在更早或更晚时刻的数值。换言之，这 n 个参数满足 n 个一阶微分方程。"
      },
      {
        "id": "sh-ch08-p55",
        "type": "paragraph",
        "num": "§ 55",
        "fr": "Ces équations admettent n — 1 intégrales et il y a par conséquent n — 1 fonctions de x₁, x₂, …, xₙ, qui demeurent constantes. Si nous disons alors qu’il y a quelque chose qui demeure constant, nous ne faisons qu’énoncer une tautologie. On serait même embarrassé de dire quelle est parmi toutes nos intégrales celle qui doit conserver le nom d’énergie.",
        "zh": "这组方程容许 n − 1 个初积分，因而存在着 x₁, x₂, …, xₙ 的 n − 1 个保持恒定的函数。此时倘若我们说「有某样东西保持恒定」，那不过是在陈述一句同义反复罢了。人们甚至会左右为难，不知在这所有初积分当中，究竟哪一个才应当保留「能量」这一名称。"
      },
      {
        "id": "sh-ch08-p56",
        "type": "paragraph",
        "num": "§ 56",
        "fr": "Ce n’est pas d’ailleurs en ce sens que l’on entend le principe de Meyer quand on l’applique à un système limité.",
        "zh": "况且，当人们把迈尔原理应用于一个有限系统时，也并不是在这个意义上理解它的。"
      },
      {
        "id": "sh-ch08-p57",
        "type": "paragraph",
        "num": "§ 57",
        "fr": "On admet alors que p de nos n paramètres varie d’une manière indépendante, de sorte que nous avons seulement n — p relations, généralement linéaires, entre nos n paramètres et leurs dérivées.",
        "zh": "在那种情况下，人们假定在这 n 个参数当中有 p 个参数是彼此独立地变化的，因此在这 n 个参数及其导数之间只有 n − p 个（通常为线性的）关系式。"
      },
      {
        "id": "sh-ch08-p58",
        "type": "paragraph",
        "num": "§ 58",
        "fr": "Supposons pour simplifier l’énoncé que la somme des travaux des forces extérieures soit nulle ainsi que celle des quantités de chaleur cédées au dehors. Voici alors quelle sera la signification de notre principe :",
        "zh": "为简化表述起见，假定各外力所作之功的总和为零，向外界释放的热量总和亦为零。那么，我们的原理便具有如下含义："
      },
      {
        "id": "sh-ch08-p59",
        "type": "paragraph",
        "num": "§ 59",
        "fr": "Il y a une combinaison de ces n — p relations dont le premier membre est une différentielle exacte ; et alors cette différentielle étant nulle en vertu de nos n — p relations, son intégrale est une constante et c’est cette intégrale qu’on appelle l’énergie.",
        "zh": "在这 n − p 个关系式当中，存在某一种组合，其左端恰为一个恰当微分；于是，既然该微分依据这 n − p 个关系式恒等于零，它的积分便是一个常数，而人们就把这个积分称为能量。"
      },
      {
        "id": "sh-ch08-p60",
        "type": "paragraph",
        "num": "§ 60",
        "fr": "Mais comment peut-il se faire qu’il y ait plusieurs paramètres dont les variations soient indépendantes ? Cela ne peut avoir lieu que sous l’influence des forces extérieures (bien que nous ayons supposé, pour simplifier, que la somme algébrique des travaux de ces forces soit nulle). Si en effet le système était complètement soustrait à toute action extérieure, les valeurs de nos n paramètres à un instant donné suffiraient pour déterminer l’état du système à un instant ultérieur quelconque, pourvu toutefois que nous restions dans l’hypothèse déterministe ; nous retomberions donc sur la même difficulté que plus haut.",
        "zh": "可是，怎么可能会有若干个参数彼此独立地变化呢？这唯有在外力的影响下才可能发生（尽管为简便起见，我们方才假定了这些外力做功的代数和为零）。事实上，假使该系统彻底免受一切外部作用，那么只要我们依然留在决定论假设之内，这 n 个参数在给定时刻的数值便足以完全决定该系统在往后任意时刻的状态；那样一来，我们又会重新跌回上文的同一困境之中。"
      },
      {
        "id": "sh-ch08-p61",
        "type": "paragraph",
        "num": "§ 61",
        "fr": "Si l’état futur du système n’est pas entièrement déterminé par son état actuel, c’est qu’il dépend en outre de l’état des corps extérieurs au système. Mais alors est-il vraisemblable qu’il existe entre les paramètres x qui définissent l’état du système des équations indépendantes de cet état des corps extérieurs ; et si dans certains cas nous croyons pouvoir en trouver, n’est-ce pas uniquement par suite de notre ignorance et parce que l’influence de ces corps est trop faible pour que notre expérience puisse la déceler ?",
        "zh": "如果系统的未来状态并非完全由其当前状态所决定，那是因为它此外还依赖于系统外部各物体的状态。可是这样一来，在确定系统状态的各个参数 x 之间，难道真有可能存在着独立于外部物体状态的方程吗？倘若在某些情形下我们自以为能够找到这样的方程，难道不纯粹是出于我们的无知，纯粹是因为那些外部物体的影响过于微弱，以致我们的实验无从察觉吗？"
      },
      {
        "id": "sh-ch08-p62",
        "type": "paragraph",
        "num": "§ 62",
        "fr": "Si le système n’est pas regardé comme complètement isolé, il est probable que l’expression rigoureusement exacte de son énergie interne devra dépendre de l’état des corps extérieurs. Encore ai-je supposé plus haut que la somme des travaux extérieurs était nulle, et si l’on veut s’affranchir de cette restriction un peu artificielle l’énoncé devient encore plus difficile.",
        "zh": "只要该系统不被看作完全孤立的，其内能的严格准确表达式便很可能必须依赖于外部物体的状态。更何况我上文还假定了外力做功之和为零；倘若想要摆脱这一略带人为色彩的限制，表述起来就更加困难了。"
      },
      {
        "id": "sh-ch08-p63",
        "type": "paragraph",
        "num": "§ 63",
        "fr": "Pour formuler le principe de Meyer en lui donnant un sens absolu, il faut donc l’étendre à tout l’univers et alors on se retrouve en face de cette même difficulté que l’on cherchait à éviter.",
        "zh": "因此，要想表述迈尔原理并赋予它绝对的意义，就必须将它推广到整个宇宙；而一旦这样做，人们便又迎面撞上了方才竭力想要回避的同一个困难。"
      },
      {
        "id": "sh-ch08-p64",
        "type": "paragraph",
        "num": "§ 64",
        "fr": "En résumé, et pour employer le langage ordinaire, la loi de la conservation de l’énergie ne peut avoir qu’une signification, c’est qu’il y a une propriété commune à tous les possibles ; mais dans l’hypothèse déterministe il n’y a qu’un seul possible et alors la loi n’a plus de sens.",
        "zh": "总而言之，用日常语言来说，能量守恒定律只能有唯一一种含义，即**一切可能情形皆共具某一条性质**；然而在决定论假设下，只有**唯一一种**可能情形，于是这条定律便不再有任何意义了。"
      },
      {
        "id": "sh-ch08-p65",
        "type": "paragraph",
        "num": "§ 65",
        "fr": "Dans l’hypothèse indéterministe, au contraire, elle en prendrait un, même si on voulait l’entendre dans un sens absolu ; elle apparaîtrait comme une limite imposée à la liberté.",
        "zh": "相反，在非决定论假设下，哪怕人们想要在绝对意义上理解这条定律，它倒反而会获得某种意义：它将表现为强加于自由之上的一道界限。"
      },
      {
        "id": "sh-ch08-p66",
        "type": "paragraph",
        "num": "§ 66",
        "fr": "Mais ce mot m’avertit que je m’égare et que je vais sortir du domaine des mathématiques et de la physique. Je m’arrête donc et je ne veux retenir de toute cette discussion qu’une impression, c’est que la loi de Meyer est une forme assez souple pour qu’on y puisse faire rentrer presque tout ce que l’on veut. Je ne veux pas dire par là qu’elle ne correspond à aucune réalité objective ni qu’elle se réduise à une simple tautologie, puisque, dans chaque cas particulier, et pourvu qu’on ne veuille pas pousser jusqu’à l’absolu, elle a un sens parfaitement clair.",
        "zh": "然而「自由」这个词提醒了我：我正在误入歧途，即将跨出数学与物理学的疆界了。因此我就此打住，只想从整场讨论中保留一个印象：**迈尔定律是一种足够柔韧的形式，我们几乎想把什么纳入其中都办得到。**我这样说，绝不意味着它不对应任何客观实在，也不意味着它沦为单纯的同义反复；因为在每一种特殊情形下，只要不硬把它推向绝对，它都具有完全清晰明确的意义。"
      },
      {
        "id": "sh-ch08-p67",
        "type": "paragraph",
        "num": "§ 67",
        "fr": "Cette souplesse est une raison de croire à sa longue durée, et comme, d’autre part, elle ne disparaîtra que pour se fondre dans une harmonie supérieure, nous pouvons travailler avec confiance en nous appuyant sur elle, certains d’avance que notre travail ne sera pas perdu.",
        "zh": "这种柔韧性正是我们相信它必将长久存续的理由；加之另一方面，它即便有朝一日隐退，也只会是为了融汇进某种更高层次的和谐之中，因此我们尽可以满怀信心地倚重它开展工作，预先确信我们的心血绝不会白费。"
      },
      {
        "id": "sh-ch08-p68",
        "type": "paragraph",
        "num": "§ 68",
        "fr": "Presque tout ce que je viens de dire s’applique au principe de Clausius. Ce qui le distingue, c’est qu’il s’exprime par une inégalité. On dira peut-être qu’il en est de même de toutes les lois physiques, puisque leur précision est toujours limitée par des erreurs d’observation. Mais elles affichent du moins la prétention d’être de premières approximations et on a l’espoir de les remplacer peu à peu par des lois de plus en plus précises. Si, au contraire, le principe de Clausius se réduit à une inégalité, ce n’est pas l’imperfection de nos moyens d’observation qui en est la cause, mais la nature même de la question.",
        "zh": "我刚才所说的几乎一切，都同样适用于克劳修斯原理。使它与众不同的地方在于，它是用一个**不等式**来表达的。或许有人会说，一切物理定律莫不如此，因为它们的精确度总要受到观测误差的限制。但那些定律至少标榜自己是第一级近似，人们也怀有希望，盼着将来用愈来愈精确的定律逐步取代它们。相反，克劳修斯原理之所以归结为一个不等式，原因并不在于我们观测手段的不完善，而在于**问题本身的本性**。"
      },
      {
        "id": "sh-ch08-p69",
        "type": "paragraph",
        "num": "§ 69",
        "fr": "CONCLUSIONS GÉNÉRALES DE LA TROISIÈME PARTIE",
        "zh": "**第三编总论**"
      },
      {
        "id": "sh-ch08-p70",
        "type": "paragraph",
        "num": "§ 70",
        "fr": "Les principes de la mécanique se présentent donc à nous sous deux aspects différents. D’une part, ce sont des vérités fondées sur l’expérience et vérifiées d’une façon très approchée en ce qui concerne des systèmes presque isolés. D’autre part, ce sont des postulats applicables à l’ensemble de l’univers et regardés comme rigoureusement vrais.",
        "zh": "由此可见，力学的各项原理是以两种截然不同的面貌呈现在我们面前的。一方面，就近乎孤立的系统而言，它们是建立在经验之上、且以极高近似度得到验证的真理。另一方面，它们又是适用于整个宇宙总体、且被视作严格为真的公设。"
      },
      {
        "id": "sh-ch08-p71",
        "type": "paragraph",
        "num": "§ 71",
        "fr": "Si ces postulats possèdent une généralité et une certitude qui faisaient défaut aux vérités expérimentales d’où ils sont tirés, c’est qu’ils se réduisent en dernière analyse à une simple convention que nous avons le droit de faire, parce que nous sommes certains d’avance qu’aucune expérience ne viendra la contredire.",
        "zh": "倘若这些公设拥有作为其源头的那些实验真理所欠缺的普遍性与确定性，那是因为它们归根结底还原为一项单纯的**约定**——我们之所以有权作出这项约定，是因为我们预先确信，没有任何经验会前来同它抵牾。"
      },
      {
        "id": "sh-ch08-p72",
        "type": "paragraph",
        "num": "§ 72",
        "fr": "Cette convention n’est pourtant pas absolument arbitraire ; elle ne sort pas de notre caprice ; nous l’adoptons parce que certaines expériences nous ont montré qu’elle serait commode.",
        "zh": "然而，这项约定却并非绝对任意的；它绝非出自我们的一时任性；我们之所以采纳它，是因为若干实验已经向我们表明，它是**便利的**。"
      },
      {
        "id": "sh-ch08-p73",
        "type": "paragraph",
        "num": "§ 73",
        "fr": "On s’explique ainsi comment l’expérience a pu édifier les principes de la mécanique, et pourquoi cependant elle ne pourra les renverser.",
        "zh": "我们由此便解释了，经验何以能够构筑起力学的各项原理，却又为何永远无法将它们推翻。"
      },
      {
        "id": "sh-ch08-p74",
        "type": "paragraph",
        "num": "§ 74",
        "fr": "Comparons avec la géométrie. Les propositions fondamentales de la géométrie, comme par exemple le postulatum d’Euclide, ne sont non plus que des conventions, et il est tout aussi déraisonnable de chercher si elles sont vraies ou fausses que de demander si le système métrique est vrai ou faux.",
        "zh": "不妨拿它同几何学作一番比较。几何学的各项基本命题——譬如欧几里得公设——同样不过是一些约定；追问它们究竟为真还是为伪，正如同追问米制究竟为真还是为伪一样，都是荒唐无稽的。"
      },
      {
        "id": "sh-ch08-p75",
        "type": "paragraph",
        "num": "§ 75",
        "fr": "Seulement ces conventions sont commodes, et cela, ce sont certaines expériences qui nous l’apprennent.",
        "zh": "只不过，这些约定是便利的，而教会我们这一点的，正是某些实验。"
      },
      {
        "id": "sh-ch08-p76",
        "type": "paragraph",
        "num": "§ 76",
        "fr": "Au premier abord, l’analogie est complète ; le rôle de l’expérience semble le même. On sera donc tenté de dire : Ou bien la mécanique doit être regardée comme une science expérimentale, et alors il doit en être de même de la géométrie ; ou bien au contraire la géométrie est une science déductive, et alors on peut en dire autant de la mécanique.",
        "zh": "初看起来，二者的类比简直天衣无缝，经验所扮演的角色似乎完全相同。于是人们很容易忍不住说：要么必须把力学看作一门实验科学，那样一来几何学也应当同样如此；要么反过来，几何学是一门演绎科学，那样一来对力学也可以作如是观。"
      },
      {
        "id": "sh-ch08-p77",
        "type": "paragraph",
        "num": "§ 77",
        "fr": "Une pareille conclusion serait illégitime. Les expériences qui nous ont conduits à adopter comme plus commodes les conventions fondamentales de la géométrie portent sur des objets qui n’ont rien de commun avec ceux qu’étudie la géométrie ; elles portent sur les propriétés des corps solides, sur la propagation rectiligne de la lumière. Ce sont des expériences de mécanique, des expériences d’optique ; on ne peut à aucun titre les regarder comme des expériences de géométrie. Et même la principale raison pour laquelle notre géométrie nous semble commode, c’est que les différentes parties de notre corps, notre œil, nos membres, jouissent précisément des propriétés des corps solides. À ce compte, nos expériences fondamentales sont avant tout des expériences de physiologie, qui portent, non sur l’espace qui est l’objet que doit étudier le géomètre, mais sur son corps, c’est-à-dire sur l’instrument dont il doit se servir pour cette étude.",
        "zh": "这样的结论是不正当的。引导我们把几何学的各项基本约定当作更便利的方案予以采纳的那些实验，所针对的对象与几何学所研究的对象**毫无共同之处**：它们针对的是固体的性质，针对的是光的直线传播。它们是力学实验、是光学实验；无论以何种名义，都不能把它们看作几何学实验。甚至可以说，我们的几何学之所以在我们看来显得便利，首要原因就在于我们身体的各个部分、我们的眼睛、我们的四肢，恰恰具备固体的性质。照此算来，我们的那些基本实验首先乃是生理学实验；它们所针对的并不是几何学家所要研究的对象——空间，而是几何学家的身体——亦即他开展这项研究时所必须使用的那件工具。"
      },
      {
        "id": "sh-ch08-p78",
        "type": "paragraph",
        "num": "§ 78",
        "fr": "Au contraire, les conventions fondamentales de la mécanique et les expériences qui nous démontrent qu’elles sont commodes portent bien sur les mêmes objets ou sur des objets analogues. Les principes conventionnels et généraux sont la généralisation naturelle et directe des principes expérimentaux et particuliers.",
        "zh": "相反，力学的各项基本约定，同那些向我们证明这些约定之便利性的实验，所针对的却确乎是**同一批对象**或相类似的对象。约定的普遍原理，乃是实验的特殊原理自然而直接的推广。"
      },
      {
        "id": "sh-ch08-p79",
        "type": "paragraph",
        "num": "§ 79",
        "fr": "Qu’on ne dise pas que je trace ainsi des frontières artificielles entre les sciences ; que si je sépare par une barrière la géométrie proprement dite de l’étude des corps solides, je pourrais tout aussi bien en élever une entre la mécanique expérimentale et la mécanique conventionnelle des principes généraux. Qui ne voit en effet qu’en séparant ces deux sciences je les mutile l’une et l’autre, et que ce qui restera de la mécanique conventionnelle quand elle sera isolée ne sera que bien peu de chose, et ne pourra nullement être comparé à ce superbe corps de doctrine que l’on appelle géométrie ?",
        "zh": "请不要指责我是在各门科学之间划定人为的疆界，说什么既然我用一道藩篱把严格意义上的几何学同固体的研究隔开，我便同样可以在实验力学与普遍原理的约定力学之间筑起一道藩篱。事实上，有谁看不出，一旦把后面这两门科学强行割裂开来，我便把它们双方都肢解得残缺不全了；当约定力学被孤立出来之后，它所剩下的东西将寥寥无几，根本无法同几何学那座宏伟壮丽的学说体系相提并论！"
      },
      {
        "id": "sh-ch08-p80",
        "type": "paragraph",
        "num": "§ 80",
        "fr": "On comprend maintenant pourquoi l’enseignement de la mécanique doit rester expérimental.",
        "zh": "现在人们便理解了，为什么力学的教学必须保持实验的性质。"
      },
      {
        "id": "sh-ch08-p81",
        "type": "paragraph",
        "num": "§ 81",
        "fr": "C’est ainsi seulement qu’il pourra nous faire comprendre la genèse de la science, et cela est indispensable pour l’intelligence complète de la science elle-même.",
        "zh": "唯有这样，它才能使我们理解这门科学的起源，而这对于透彻领悟这门科学本身乃是不可或缺的。"
      },
      {
        "id": "sh-ch08-p82",
        "type": "paragraph",
        "num": "§ 82",
        "fr": "D’ailleurs, si on étudie la mécanique, c’est pour l’appliquer ; et on ne peut l’appliquer que si elle reste objective. Or, ainsi que nous l’avons vu, ce que les principes gagnent en généralité et en certitude, ils le perdent en objectivité. C’est donc surtout avec le côté objectif des principes qu’il convient de se familiariser de bonne heure, et on ne peut le faire qu’en allant du particulier au général, au lieu de suivre la marche inverse.",
        "zh": "况且，人们研究力学是为了应用它；而唯有当力学保持客观性时，人们才能应用它。然而正如我们所见，各项原理在普遍性与确定性上有所斩获的同时，在客观性上便有所折损。因此，尤应趁早熟悉各项原理那具有客观性的一面；而要做到这一点，就只能从特殊走向普遍，绝不能反其道而行之。"
      },
      {
        "id": "sh-ch08-p83",
        "type": "paragraph",
        "num": "§ 83",
        "fr": "Les principes sont des conventions et des définitions déguisées. Ils sont cependant tirés de lois expérimentales, ces lois ont été pour ainsi dire érigées en principes auxquels notre esprit attribue une valeur absolue.",
        "zh": "原理是约定与乔装的定义。然而它们又是从实验定律中汲取出来的；不妨说，正是这些定律被擢升为我们的心智赋予其绝对价值的原理。"
      },
      {
        "id": "sh-ch08-p84",
        "type": "paragraph",
        "num": "§ 84",
        "fr": "Quelques philosophes ont trop généralisé ; ils ont cru que les principes étaient toute la science et par conséquent que toute la science était conventionnelle.",
        "zh": "有些哲学家把这一看法推广得过了头；他们以为原理就是科学的全部，从而断定整门科学都是约定的产物。"
      },
      {
        "id": "sh-ch08-p85",
        "type": "paragraph",
        "num": "§ 85",
        "fr": "Cette doctrine paradoxale, qu’on a appelée le nominalisme, ne soutient pas l’examen.",
        "zh": "这种被称为唯名论的悖谬学说，根本经不起审视。"
      },
      {
        "id": "sh-ch08-p86",
        "type": "paragraph",
        "num": "§ 86",
        "fr": "Comment une loi peut-elle devenir un principe ? Elle exprimait un rapport entre deux termes réels A et B. Mais elle n’était pas rigoureusement vraie, elle n’était qu’approchée. Nous introduisons arbitrairement un terme intermédiaire C plus ou moins fictif et C est par définition ce qui a avec A exactement la relation exprimée par la loi.",
        "zh": "一条定律究竟是如何变成一条原理的呢？它起初表达的是两个实在项 A 与 B 之间的关系。但那时它并非严格为真，而只是近似成立。我们人为引入一个或多或少带有虚构色彩的中间项 C，而按定义，C 就是同 A 严格保持该定律所表达之关系的那样东西。"
      },
      {
        "id": "sh-ch08-p87",
        "type": "paragraph",
        "num": "§ 87",
        "fr": "Alors notre loi s’est décomposée en un principe absolu et rigoureux qui exprime le rapport de A à C et une loi expérimentale approchée et revisable qui exprime le rapport de C à B. Il est clair que si loin que l’on pousse cette décomposition, il restera toujours des lois.",
        "zh": "于是，我们的那条定律便一分为二：一边是表达 A 与 C 之间关系的绝对而严密的原理，另一边则是表达 C 与 B 之间关系的近似而可修正的实验定律。显而易见，无论人们把这种分解推进到多远，**终归永远会有定律留存下来**。"
      },
      {
        "id": "sh-ch08-p88",
        "type": "paragraph",
        "num": "§ 88",
        "fr": "Nous allons entrer maintenant dans le domaine des lois proprement dites.",
        "zh": "现在，我们就要踏入严格意义上的定律领域了。"
      }
    ]
  },
  {
    "id": "ch09-hypotheses-en-physique",
    "roman": "IX",
    "titleOriginal": "Quatrième partie : La Nature — Chapitre IX. Les hypothèses en physique",
    "titleZh": "第四编 自然：第九章 物理学中的假设",
    "aiModel": "Gemini-4-Carbon",
    "blocks": [
      {
        "id": "sh-ch09-p01",
        "type": "paragraph",
        "num": "§ 01",
        "fr": "Rôle de l’expérience et de la généralisation. — L’expérience est la source unique de la vérité : elle seule peut nous apprendre quelque chose de nouveau ; elle seule peut nous donner la certitude. Voilà deux points que nul ne peut contester.",
        "zh": "**经验与概括推广的作用**——[经验是真理的唯一源泉]{#g-sh-c9-01}：唯有经验才能教会我们新东西；唯有经验才能给予我们确定性。这两点是谁也无法否认的。",
        "glosses": [
          {
            "id": "g-sh-c9-01",
            "anchor": "经验是真理的唯一源泉",
            "content": "本章与第十章合编自庞加莱在 1900 年 8 月巴黎国际物理学大会开幕式上的总报告《论实验物理学与数学物理学的关系》（载《国际物理学大会报告集》第一卷，第 1—29 页）。"
          }
        ]
      },
      {
        "id": "sh-ch09-p02",
        "type": "paragraph",
        "num": "§ 02",
        "fr": "Mais alors si l’expérience est tout, quelle place restera-t-il pour la physique mathématique ? Qu’est-ce que la physique expérimentale a à faire d’un tel auxiliaire qui semble inutile et peut-être même dangereux ?",
        "zh": "可是既然经验就是一切，数学物理学还留有什么容身之地呢？实验物理学要这样一个看似无用、甚或可能有害的助手做什么呢？"
      },
      {
        "id": "sh-ch09-p03",
        "type": "paragraph",
        "num": "§ 03",
        "fr": "Et pourtant la physique mathématique existe ; elle a rendu des services indéniables ; il y a là un fait qu’il est nécessaire d’expliquer.",
        "zh": "然而数学物理学毕竟存在着；它立下了无可否认的汗马功劳；这一事实有待我们作出解释。"
      },
      {
        "id": "sh-ch09-p04",
        "type": "paragraph",
        "num": "§ 04",
        "fr": "C’est qu’il ne suffit pas d’observer, il faut se servir de ses observations, et pour cela il faut généraliser. C’est ce que l’on a fait de tout temps ; seulement, comme le souvenir des erreurs passées a rendu l’homme de plus en plus circonspect, on a observé de plus en plus et généralisé de moins en moins.",
        "zh": "原因就在于：仅仅观察是不够的，还必须利用观察所得，而为此就必须进行**概括推广**。自古以来人们莫不如此；只不过，对往昔错误的记忆使人类变得愈来愈审慎，于是人们观察得愈来愈多，概括推广得愈来愈少。"
      },
      {
        "id": "sh-ch09-p05",
        "type": "paragraph",
        "num": "§ 05",
        "fr": "Chaque siècle se moquait du précédent, l’accusant d’avoir généralisé trop vite et trop naïvement. Descartes avait pitié des Ioniens ; Descartes à son tour nous fait sourire ; sans aucun doute nos fils riront de nous quelque jour.",
        "zh": "每一个世纪都在嘲笑前一个世纪，指责前人推广得过于草率、过于天真。笛卡尔曾怜悯[伊奥尼亚学派]{#g-sh-c9-02}；笛卡尔反过来又惹我们发笑；毫无疑问，我们的子孙有朝一日也会嘲笑我们。",
        "glosses": [
          {
            "id": "g-sh-c9-02",
            "anchor": "伊奥尼亚学派",
            "content": "指公元前六世纪古希腊小亚细亚伊奥尼亚地区的米利都自然哲学家（泰勒斯、阿那克西曼德、阿那克西美尼等），他们试图将万物直接还原为水、无定或气等单一质料本原；笛卡尔在《哲学原理》（1644）中摒弃古人的质料本原说，改用微粒碰撞与以太涡旋机械论演绎全宇宙，其涡旋体系随后又被牛顿万有引力理论推翻。"
          }
        ]
      },
      {
        "id": "sh-ch09-p06",
        "type": "paragraph",
        "num": "§ 06",
        "fr": "Mais alors ne pouvons-nous aller tout de suite jusqu’au bout ? N’est-ce pas le moyen d’échapper à ces railleries que nous prévoyons ? Ne pouvons-nous nous contenter de l’expérience toute nue ?",
        "zh": "既然如此，我们何不干脆一步到位、直接走到尽头呢？这难道不是免遭那些可以预见的嘲弄的妙计吗？我们难道不能满足于赤裸裸的纯粹经验吗？"
      },
      {
        "id": "sh-ch09-p07",
        "type": "paragraph",
        "num": "§ 07",
        "fr": "Non, cela est impossible ; ce serait méconnaître complètement le véritable caractère de la science. Le savant doit ordonner ; on fait la science avec des faits comme une maison avec des pierres ; mais une accumulation de faits n’est pas plus une science qu’un tas de pierres n’est une maison.",
        "zh": "不，这是不可能的；那样做就彻底误解了科学的真正性质。**科学家必须整理秩序；人们用事实构筑科学，正如用石块建造房屋；但事实的堆积并不是科学，正如乱石的堆砌并不是房屋。**"
      },
      {
        "id": "sh-ch09-p08",
        "type": "paragraph",
        "num": "§ 08",
        "fr": "Et avant tout le savant doit prévoir. Carlyle a écrit quelque part quelque chose comme ceci : « Le fait seul importe ; Jean sans Terre a passé par ici, voilà ce qui est admirable, voilà une réalité pour laquelle je donnerais toutes les théories du monde ». Carlyle était un compatriote de Bacon ; mais Bacon n’aurait pas dit cela. C’est là le langage de l’historien. Le physicien dirait plutôt : « Jean sans Terre a passé par ici ; cela m’est bien égal, puisqu’il n’y repassera plus ».",
        "zh": "而且首先，科学家必须**预见**。[卡莱尔曾在某处写过大意如此的话]{#g-sh-c9-03}：「唯有事实才紧要；无地王约翰曾从这里经过，这多么令人赞叹，为了这一件实在之事，我愿拿世上所有的理论去换。」卡莱尔是培根的同胞；但培根绝不会说出这种话来。那是历史学家的语言。物理学家倒宁可说：「无地王约翰曾从这里经过；这与我毫不相干，反正他再也不会从这里经过了。」",
        "glosses": [
          {
            "id": "g-sh-c9-03",
            "anchor": "卡莱尔曾在某处写过大意如此的话",
            "content": "苏格兰历史学家与散文家托马斯·卡莱尔（Thomas Carlyle，1795—1881）在《过去与现在》（1843 年，第二卷第一至二章）中品读十二世纪圣埃德蒙兹伯里修道院编年史时感叹：英格兰国王「无地王约翰」（John Lackland，1199—1216 年在位）曾亲临该修道院并留下一枚十三便士布施，这一确凿无疑的具体历史事实胜过一切抽象空洞的理论体系。"
          }
        ]
      },
      {
        "id": "sh-ch09-p09",
        "type": "paragraph",
        "num": "§ 09",
        "fr": "Nous savons tous qu’il y a de bonnes expériences et qu’il y en a de mauvaises. Celles-ci s’accumuleront en vain ; qu’on en ait fait cent, qu’on en ait fait mille, un seul travail d’un vrai maître, d’un Pasteur par exemple, suffira pour les faire tomber dans l’oubli. Bacon aurait bien compris cela, c’est lui qui a inventé le mot experimentum crucis. Mais Carlyle ne devait pas le comprendre. Un fait est un fait ; un écolier a lu tel nombre sur son thermomètre, il n’avait pris aucune précaution ; n’importe, il l’a lu, et s’il n’y a que le fait qui compte, c’est là une réalité au même titre que les pérégrinations du roi Jean sans Terre. Pourquoi le fait que cet écolier a fait cette lecture est-il sans intérêt, tandis que le fait qu’un physicien habile aurait fait une autre lecture serait au contraire très important ? C’est que de la première lecture nous ne pouvons rien conclure. Qu’est-ce donc qu’une bonne expérience ? C’est celle qui nous fait connaître autre chose qu’un fait isolé ; c’est celle qui nous permet de prévoir, c’est-à-dire celle qui nous permet de généraliser.",
        "zh": "我们人人都知道，实验有好坏之分。拙劣的实验纵使成百上千地堆积起来也是枉然；只要有一位真正大师——譬如巴斯德——的一篇杰作问世，便足以让它们统统湮没无闻。培根必定深谙此理，正是他铸造了 [experimentum crucis]{#g-sh-c9-04} 这个词。卡莱尔却多半无从领会这一点。事实总归是事实：一个小学生未作任何预防措施便从温度计上读出了某个数字，没关系，他终归是读出来了；倘若唯有事实才算数，那么这个读数便与无地王约翰的漫游行踪具有同等的实在地位。为什么这个小学生读出这一读数的事实毫无价值，而一位高明的物理学家读出另一个读数的事实却至关重要呢？原因就在于，从前一个读数中我们什么结论也推不出来。那么，究竟什么是好的实验呢？好的实验，就是使我们认识到的不止是一件孤立事实的实验；就是使我们能够预见——换言之，能够概括推广——的实验。",
        "glosses": [
          {
            "id": "g-sh-c9-04",
            "anchor": "experimentum crucis",
            "content": "拉丁语「判决性实验」（字面义为「十字路标实验」）。弗朗西斯·培根在《新工具》（1620 年，第二卷第 36 条）中借岔路口指路牌之喻创制术语 instantiae crucis（路标事例），指在两种竞争解释之间作出决定性取舍的观测事例；罗伯特·胡克在《显微图谱》（1665）与牛顿在 1672 年光谱论文中将其改铸为 experimentum crucis，十九世纪科学文献遂普遍将此词径归于培根名下。"
          }
        ]
      },
      {
        "id": "sh-ch09-p10",
        "type": "paragraph",
        "num": "§ 10",
        "fr": "Car sans généralisation, la prévision est impossible. Les circonstances où l’on a opéré ne se reproduiront jamais toutes à la fois. Le fait observé ne recommencera donc jamais ; la seule chose que l’on puisse affirmer, c’est que dans des circonstances analogues, un fait analogue se produira. Pour prévoir il faut donc au moins invoquer l’analogie, c’est-à-dire déjà généraliser.",
        "zh": "因为没有概括推广，预见便无从谈起。先前开展实验时的种种条件，永远不可能同时悉数重现。因此，已观察到的那个事实永远不会原封不动地重演；人们唯一能够断言的，只是在类似的条件下将会发生类似的事实。可见，要想作出预见，至少也得诉诸类比——而这本身就已经是在作概括推广了。"
      },
      {
        "id": "sh-ch09-p11",
        "type": "paragraph",
        "num": "§ 11",
        "fr": "Si timide que l’on soit, il faut bien que l’on interpole ; l’expérience ne nous donne qu’un certain nombre de points isolés, il faut les réunir par un trait continu ; c’est là une véritable généralisation. Mais on fait plus, la courbe que l’on tracera passera entre les points observés et près de ces points ; elle ne passera pas par ces points eux-mêmes. Ainsi on ne se borne pas à généraliser l’expérience, on la corrige ; et le physicien qui voudrait s’abstenir de ces corrections et se contenter vraiment de l’expérience toute nue serait forcé d’énoncer des lois bien extraordinaires.",
        "zh": "无论一个人多么谨小慎微，也终归必须进行**内插**：经验只向我们提供若干孤立的点，必须用一条连续的线条将它们连接起来；这便是一次真正的概括推广。然而人们所做的还不止于此：所画出的曲线将穿行于各观测点之间并紧贴这些点，却不会逐一穿过这些点本身。由此可见，人们并不局限于推广经验，人们还在**修正经验**；倘若哪位物理学家执意拒绝作这类修正，真的一心满足于赤裸裸的纯粹经验，那他势必只能陈述出一些离奇古怪的定律来。"
      },
      {
        "id": "sh-ch09-p12",
        "type": "paragraph",
        "num": "§ 12",
        "fr": "Les faits tout nus ne sauraient donc nous suffire ; c’est pourquoi il nous faut la science ordonnée ou plutôt organisée.",
        "zh": "因此，赤裸裸的事实断然不足以满足我们；正因如此，我们才需要井然有序的——或者更确切地说，**有组织的**——科学。"
      },
      {
        "id": "sh-ch09-p13",
        "type": "paragraph",
        "num": "§ 13",
        "fr": "On dit souvent qu’il faut expérimenter sans idée préconçue. Cela n’est pas possible ; non seulement ce serait rendre toute expérience stérile, mais on le voudrait qu’on ne le pourrait pas. Chacun porte en soi sa conception du monde dont il ne peut se défaire si aisément. Il faut bien, par exemple, que nous nous servions du langage, et notre langage n’est pétri que d’idées préconçues et ne peut l’être d’autre chose. Seulement ce sont des idées préconçues inconscientes, mille fois plus dangereuses que les autres.",
        "zh": "人们常说，做实验时不应当抱有任何成见。这是办不到的；这样做不仅会使一切实验变得贫瘠无果，而且就算想这样做也根本做不到。每个人心中都怀有自己的世界观，绝非轻易便能摆脱。举例来说，我们终归必须使用语言，而我们的语言除了成见之外简直别无他物，也不可能由别的东西揉捏而成。只不过，那些都是**不自觉的成见**，比其他成见要危险一千倍。"
      },
      {
        "id": "sh-ch09-p14",
        "type": "paragraph",
        "num": "§ 14",
        "fr": "Dirons-nous que si nous en faisons intervenir d’autres, dont nous aurons pleine conscience, nous ne ferons qu’aggraver le mal ! je ne le crois pas ; j’estime plutôt qu’elles se serviront mutuellement de contrepoids, j’allais dire d’antidote ; elles s’accorderont généralement mal entre elles ; elles entreront en conflit les unes avec les autres et par là elles nous forceront à envisager les choses sous différents aspects. C’est assez pour nous affranchir : on n’est plus esclave quand on peut choisir son maître.",
        "zh": "那么，倘若我们主动引入另一些我们对其有充分自觉的先入之见，难道只会加重祸害吗？我并不这样认为；我倒觉得，它们将彼此充当平衡锤——我差点要说是充当解毒剂了；它们彼此之间通常很难相容，会相互发生冲突，并借此迫使我们从不同侧面去审视事物。单凭这一点便足以使我们重获自由：**当一个人能够挑选自己的主人时，他就不再是奴隶了。**"
      },
      {
        "id": "sh-ch09-p15",
        "type": "paragraph",
        "num": "§ 15",
        "fr": "Ainsi, grâce à la généralisation, chaque fait observé nous en fait prévoir un grand nombre ; seulement nous ne devons pas oublier que le premier seul est certain, que tous les autres ne sont que probables. Si solidement assise que puisse nous paraître une prévision, nous ne sommes jamais sûrs absolument que l’expérience ne la démentira pas, si nous entreprenons de la vérifier. Mais la probabilité est souvent assez grande pour que pratiquement nous puissions nous en contenter. Mieux vaut prévoir sans certitude que de ne pas prévoir du tout.",
        "zh": "就这样，得益于概括推广，每一项观测到的事实都能使我们预见大批其他事实；只不过我们切莫忘记，唯有最初那一项事实是确定无疑的，其余一切预见都只是或然的。无论某项预见在我们看来根基多么稳固，只要我们动手去检验它，我们就永远无法绝对肯定经验不会推翻它。但它的概率往往已经足够高，使我们在实际工作中大可满足于此。**没有绝对把握的预见，也总胜过全无预见。**"
      },
      {
        "id": "sh-ch09-p16",
        "type": "paragraph",
        "num": "§ 16",
        "fr": "On ne doit donc jamais dédaigner de faire une vérification, quand l’occasion s’en présente. Mais toute expérience est longue et difficile, les travailleurs sont peu nombreux ; et le nombre des faits que nous avons besoin de prévoir est immense ; auprès de cette masse, le nombre des vérifications directes que nous pourrons faire ne sera jamais qu’une quantité négligeable.",
        "zh": "因此，只要遇到机会，我们便绝不应当轻视任何一次实验检验。然而每一项实验都旷日持久、艰难繁复，研究者又为数寥寥；而我们需要预见的事实却浩如烟海；在这庞大的总量面前，我们所能完成的直接检验次数永远只是微不足道的沧海一粟。"
      },
      {
        "id": "sh-ch09-p17",
        "type": "paragraph",
        "num": "§ 17",
        "fr": "De ce peu que nous pouvons directement atteindre, il faut tirer le meilleur parti ; il faut que chaque expérience nous permette le plus grand nombre possible de prévisions et avec le plus haut degré de probabilité qu’il se pourra. Le problème est pour ainsi dire d’augmenter le rendement de la machine scientifique.",
        "zh": "对于我们所能直接触及的这区区少许事实，必须善加利用、榨取最大效益；必须让每一次实验都能为我们提供尽可能多的预见，并使这些预见具备尽可能高的概率。不妨说，问题就在于提高这台科学机器的**产出效率**。"
      },
      {
        "id": "sh-ch09-p18",
        "type": "paragraph",
        "num": "§ 18",
        "fr": "Qu’on me permette de comparer la Science à une bibliothèque qui doit s’accroître sans cesse ; le bibliothécaire ne dispose pour ses achats que de crédits insuffisants ; il doit s’efforcer de ne pas les gaspiller.",
        "zh": "请允许我把科学比作一座必须不断扩充馆藏的图书馆；馆长手头可用于购书的经费捉襟见肘，必须竭力避免浪费。"
      },
      {
        "id": "sh-ch09-p19",
        "type": "paragraph",
        "num": "§ 19",
        "fr": "C’est la physique expérimentale qui est chargée des achats ; elle seule peut donc enrichir la bibliothèque.",
        "zh": "负责采购新书的是实验物理学；因此，唯有它才能使图书馆的馆藏丰富起来。"
      },
      {
        "id": "sh-ch09-p20",
        "type": "paragraph",
        "num": "§ 20",
        "fr": "Quant à la physique mathématique, elle aura pour mission de dresser le catalogue. Si ce catalogue est bien fait, la bibliothèque n’en sera pas plus riche. Mais il pourra aider le lecteur à se servir de ces richesses.",
        "zh": "至于数学物理学，它的使命则是**编纂目录**。即便目录编得再好，图书馆的藏书也不会因此多出一本；但它却能帮助读者善加利用这些宝藏。"
      },
      {
        "id": "sh-ch09-p21",
        "type": "paragraph",
        "num": "§ 21",
        "fr": "Et même en montrant au bibliothécaire les lacunes de ses collections, il lui permettra de faire de ses crédits un emploi judicieux ; ce qui est d’autant plus important que ces crédits sont tout à fait insuffisants.",
        "zh": "更有甚者，通过向馆长指明馆藏中的缺漏空白，目录还能使馆长把手头的经费花在刀刃上；鉴于经费原本就严重不足，这一点也就显得越发紧要了。"
      },
      {
        "id": "sh-ch09-p22",
        "type": "paragraph",
        "num": "§ 22",
        "fr": "Tel est donc le rôle de la physique mathématique ; elle doit guider la généralisation de façon à augmenter ce que j’appelais tout à l’heure le rendement de la science. Par quels moyens y parvient-elle, et comment peut-elle le faire sans danger, c’est ce qu’il nous reste à examiner.",
        "zh": "这便是数学物理学的作用：它必须引导概括推广，以提高我刚才所说的科学的产出效率。至于它究竟凭何种手段做到这一点，又如何做到这一点而不致引发危险，则正是我们接下来要考察的问题。"
      },
      {
        "id": "sh-ch09-p23",
        "type": "paragraph",
        "num": "§ 23",
        "fr": "L’unité de la nature. — Observons d’abord que toute généralisation suppose dans une certaine mesure la croyance à l’unité et à la simplicité de la nature. Pour l’unité il ne peut pas y avoir de difficulté. Si les diverses parties de l’univers n’étaient pas comme les organes d’un même corps, elles n’agiraient pas les unes sur les autres, elles s’ignoreraient mutuellement ; et nous, en particulier, nous n’en connaîtrions qu’une seule. Nous n’avons donc pas à nous demander si la nature est une, mais comment elle est une.",
        "zh": "**自然的统一性**——首先要注意，一切概括推广都在一定程度上预设了对自然之**统一性**与**简单性**的信念。就统一性而言，不会存在什么困难。倘若宇宙的各个部分不是像同一个躯体的各个器官那样彼此关联，它们就不会相互作用，而会彼此视若无睹；尤其是我们自己，也就只能认识其中的唯一一个部分了。因此，我们无须追问自然**是否**是统一的，只需追问自然**如何**是统一的。"
      },
      {
        "id": "sh-ch09-p24",
        "type": "paragraph",
        "num": "§ 24",
        "fr": "Pour le second point, cela ne va pas si aisément. Il n’est pas sûr que la nature soit simple. Pouvons-nous sans danger faire comme si elle l’était ?",
        "zh": "至于第二点，事情就不那么容易了。自然未必是简单的。我们能否把自然当作是简单的来行事，而不致陷入危险呢？"
      },
      {
        "id": "sh-ch09-p25",
        "type": "paragraph",
        "num": "§ 25",
        "fr": "Il fut un temps où la simplicité de la loi de Mariotte était un argument invoqué en faveur de son exactitude ; où Fresnel lui-même, après avoir dit, dans une conversation avec Laplace, que la nature ne se soucie pas des difficultés analytiques, se croyait obligé de donner des explications pour ne pas trop heurter l’opinion régnante.",
        "zh": "曾几何时，马略特定律的简洁性本身便被援引为证明其精确无误的论据；就连菲涅耳本人，在与拉普拉斯的一次交谈中说出「[大自然并不在意分析上的困难]{#g-sh-c9-05}」之后，也觉得不得不作一番辩解，以免过于触犯当时的主流意见。",
        "glosses": [
          {
            "id": "g-sh-c9-05",
            "anchor": "大自然并不在意分析上的困难",
            "content": "菲涅耳在《论双折射》（1822 年；载《菲涅耳全集》第二卷）及阿拉戈所撰《菲涅耳历史颂词》（1830）中留下的名言。当时拉普拉斯与泊松等微粒说支持者批评波动光学的衍射积分与双轴晶体弹性方程远较微粒射线公式繁难，菲涅耳答称：「大自然并不为分析上的困难所困扰，她所回避的只是手段上的繁杂。」"
          }
        ]
      },
      {
        "id": "sh-ch09-p26",
        "type": "paragraph",
        "num": "§ 26",
        "fr": "Aujourd’hui les idées ont bien changé ; et cependant ceux qui ne croient pas que les lois naturelles doivent être simples, sont encore obligés souvent de faire comme s’ils le croyaient. Ils ne pourraient se soustraire entièrement à cette nécessité sans rendre impossible toute généralisation et par conséquent toute science.",
        "zh": "如今人们的观念已大不相同；然而，就连那些不相信自然定律必定简单的人，也往往不得不照着仿佛相信它简单那样行事。他们若想彻底摆脱这一必要性，就会使一切概括推广、从而使整门科学都沦为不可能。"
      },
      {
        "id": "sh-ch09-p27",
        "type": "paragraph",
        "num": "§ 27",
        "fr": "Il est clair qu’un fait quelconque peut se généraliser d’une infinité de manières, et il s’agit de choisir ; le choix ne peut être guidé que par des considérations de simplicité. Prenons le cas le plus banal, celui de l’interpolation. Nous faisons passer un trait continu, aussi régulier que possible, entre les points donnés par l’observation. Pourquoi évitons-nous les points anguleux, les inflexions trop brusques ? Pourquoi ne faisons-nous pas décrire à notre courbe les zigzags les plus capricieux ? C’est parce que nous savons d’avance, ou que nous croyons savoir que la loi à exprimer ne peut pas être si compliquée que cela.",
        "zh": "显而易见，任何一项事实都可以用无穷多种方式加以推广，问题在于如何取舍；而这一取舍只能由简单性的考量来引导。不妨拿最寻常的内插为例。我们在观测给出的各点之间画出一条尽可能平滑规则的连续线条。为什么我们要避开折角点与过于突兀的拐点？为什么不让我们的曲线画出最随心所欲的锯齿折线呢？那是因为我们预先知道——或者自以为知道——所要表达的定律不可能复杂到那种地步。"
      },
      {
        "id": "sh-ch09-p28",
        "type": "paragraph",
        "num": "§ 28",
        "fr": "On peut déduire la masse de Jupiter soit des mouvements de ses satellites, soit des perturbations des grosses planètes, soit de celles des petites planètes. Si l’on prend la moyenne des déterminations obtenues par ces trois méthodes, on trouve trois nombres très voisins mais différents. On pourrait interpréter ce résultat en supposant que le coefficient de la gravitation n’est pas le même dans les trois cas ; les observations seraient certainement beaucoup mieux représentées. Pourquoi rejetons-nous cette interprétation ? Ce n’est pas qu’elle soit absurde, c’est qu’elle est inutilement compliquée. On ne l’acceptera que le jour où elle s’imposera, et elle ne s’impose pas encore.",
        "zh": "人们既可以从木星各卫星的运动推算木星的质量，也可以从各大行星的摄动、或从各小行星的摄动来推算它。倘若分别取这三种方法测得结果的平均值，便会得到三个极为接近却并不相等的数字。人们满可以假定引力系数在这三种情形下并不相同，以此来解释上述结果；那样一来，观测数据肯定会得到好得多的拟合。我们为什么要拒斥这种解释呢？并非因为它荒谬，而是因为它毫无必要地繁琐复杂。不到非接受不可的那一天，人们是绝不会接受它的，而目前它还远未到非接受不可的地步。"
      },
      {
        "id": "sh-ch09-p29",
        "type": "paragraph",
        "num": "§ 29",
        "fr": "En résumé, le plus souvent, toute loi est réputée simple jusqu’à preuve du contraire.",
        "zh": "简言之，在绝大多数时候，只要没有相反的证据，任何定律都被推定为简单的。"
      },
      {
        "id": "sh-ch09-p30",
        "type": "paragraph",
        "num": "§ 30",
        "fr": "Cette habitude est imposée aux physiciens par les raisons que je viens d’expliquer ; mais comment la justifier en présence des découvertes qui nous montrent chaque jour de nouveaux détails plus riches et plus complexes ? Comment même la concilier avec le sentiment de l’unité de la nature ? car si tout dépend de tout, des rapports où interviennent tant d’objets divers ne peuvent plus être simples.",
        "zh": "这一习惯是出于我方才解释的那些理由而强加给物理学家的；然而面对每天都在向我们揭示出更丰富、更复杂的新细节的种种科学发现，又该如何为这一习惯辩护呢？甚至又该如何将它同自然统一性的信念调和起来呢？因为倘若万物皆与万物相牵连，涉及如此众多不同对象的关系便不可能再是简单的了。"
      },
      {
        "id": "sh-ch09-p31",
        "type": "paragraph",
        "num": "§ 31",
        "fr": "Si nous étudions l’histoire de la science, nous voyons se produire deux phénomènes pour ainsi dire inverses : tantôt c’est la simplicité qui se cache sous des apparences complexes, tantôt c’est au contraire la simplicité qui est apparente et qui dissimule des réalités extrêmement compliquées.",
        "zh": "只要考察一下科学史，我们便会看到两种堪称方向相反的现象交替上演：有时是**简单性隐匿在复杂的表象之下**；有时却恰恰相反，**简单性只是表面的假象，掩盖着极其复杂的实在**。"
      },
      {
        "id": "sh-ch09-p32",
        "type": "paragraph",
        "num": "§ 32",
        "fr": "Quoi de plus compliqué que les mouvements troublés des planètes, quoi de plus simple que la loi de Newton ? Là, la nature, se jouant, comme disait Fresnel, des difficultés analytiques, n’emploie que des moyens simples et engendre, par leur combinaison, je ne sais quel écheveau inextricable. C’est là la simplicité cachée, celle qu’il faut découvrir.",
        "zh": "还有什么比行星受摄动后的运动更复杂，又有什么比牛顿定律更简单呢？在那里，正如菲涅耳所说，大自然视分析上的困难如儿戏，仅仅动用简单的手段，便借它们的组合编织出不知何等错综难解的线团。这便是**隐匿的简单性**，正是我们必须努力发掘的简单性。"
      },
      {
        "id": "sh-ch09-p33",
        "type": "paragraph",
        "num": "§ 33",
        "fr": "Les exemples du contraire abondent. Dans la théorie cinétique des gaz, on envisage des molécules animées de grandes vitesses, dont les trajectoires, déformées par des chocs incessants, ont les formes les plus capricieuses, et sillonnent l’espace dans tous les sens. Le résultat observable est la loi simple de Mariotte ; chaque fait individuel était compliqué ; la loi des grands nombres a rétabli la simplicité dans la moyenne. Ici la simplicité n’est qu’apparente, et la grossièreté de nos sens nous empêche seule d’apercevoir la complexité.",
        "zh": "相反的例子也比比皆是。在气体分子运动论中，人们考察以高速运动的分子，它们的轨迹在永不停息的碰撞下扭曲变形，呈现出最变幻莫测的形态，纵横交错地穿过空间的各个方向。然而可观测的结果却是简洁的马略特定律；每一个别事实都是复杂的，大数定律却在平均值中重建了简单性。在这里，简单性只是表面的假象，仅仅由于我们感官的粗疏，才使我们未能看清底层的复杂性。"
      },
      {
        "id": "sh-ch09-p34",
        "type": "paragraph",
        "num": "§ 34",
        "fr": "Bien des phénomènes obéissent à une loi de proportionnalité ; mais pourquoi ? Parce que dans ces phénomènes il y a quelque chose qui est très petit. La loi simple observée n’est alors qu’une traduction de cette règle analytique générale, d’après laquelle l’accroissement infiniment petit d’une fonction est proportionnel à l’accroissement de la variable. Comme en réalité nos accroissements ne sont pas infiniment petits, mais très petits, la loi de proportionnalité n’est qu’approchée et la simplicité n’est qu’apparente. Ce que je viens de dire s’applique à la règle de la superposition des petits mouvements, dont l’emploi est si fécond et qui est le fondement de l’optique.",
        "zh": "许多现象都服从正比定律；但这是为什么呢？因为这些现象中都有某个非常微小的量。此时，观测到的简单定律不过是一条普遍分析法则的翻版——依据该法则，函数的无穷小增量与自变量的增量成正比。由于在现实中我们的增量并非无穷小，而只是非常微小，正比定律便只是近似成立，而简单性也只是表面的假象。我方才所说的这一点，同样适用于那条卓有成效、构成整个光学基石的**微小运动叠加法则**。"
      },
      {
        "id": "sh-ch09-p35",
        "type": "paragraph",
        "num": "§ 35",
        "fr": "Et la loi de Newton elle-même ? Sa simplicité, si longtemps cachée, n’est peut-être qu’apparente. Qui sait si elle n’est pas due à quelque mécanisme compliqué, au choc de quelque matière subtile animée de mouvements irréguliers, et si elle n’est devenue simple que par le jeu des moyennes et des grands nombres ? En tout cas il est difficile de ne pas supposer que la loi véritable contient des termes complémentaires, qui deviendraient sensibles aux petites distances. Si en astronomie, ils sont négligeables devant celui de Newton et si la loi retrouve ainsi sa simplicité, ce serait uniquement à cause de l’énormité des distances célestes.",
        "zh": "那么牛顿定律本身呢？它那曾长期深藏不露的简单性，说不定也只是表面的假象。谁知道它是不是源于某种复杂的机制，源于[某种作不规则运动的精微物质的碰撞]{#g-sh-c9-06}，仅仅靠着平均值与大数的效应才变得如此简单呢？无论如何，很难不设想真正的引力定律还包含若干补充项，它们在极短距离处便会显现出来。倘若在天文学中这些补充项与牛顿项相比可以忽略不计，使得引力定律由此重获简单性，那也纯粹是因为天体间的距离极为浩瀚的缘故。",
        "glosses": [
          {
            "id": "g-sh-c9-06",
            "anchor": "某种作不规则运动的精微物质的碰撞",
            "content": "暗指日内瓦物理学家乔治-路易·勒萨热（Georges-Louis Le Sage，1724—1803）在《牛顿式的卢克莱修》（1784）中提出的「碰撞引力说」：假定太空中充满向四面八方高速穿行的超微粒子，两物体因相互遮挡各自背向对方的粒子轰击而受净推力彼此靠拢，在大数平均下恰呈距离平方反比律。开尔文勋爵（1873）与洛伦兹（1900）均曾从统计与电磁辐射角度重探过这一模型。"
          }
        ]
      },
      {
        "id": "sh-ch09-p36",
        "type": "paragraph",
        "num": "§ 36",
        "fr": "Sans doute, si nos moyens d’investigation devenaient de plus en plus pénétrants, nous découvririons le simple sous le complexe, puis le complexe sous le simple, puis de nouveau le simple sous le complexe, et ainsi de suite, sans que nous puissions prévoir quel sera le dernier terme.",
        "zh": "毫无疑问，假使我们的探测手段变得愈来愈敏锐深入，我们便会在复杂之下发现简单，随后在简单之下发现复杂，接着又在复杂之下再度发现简单，如此层层递进，谁也无法预见最后一项将会是什么。"
      },
      {
        "id": "sh-ch09-p37",
        "type": "paragraph",
        "num": "§ 37",
        "fr": "Il faut bien s’arrêter quelque part, et pour que la science soit possible, il faut s’arrêter quand on a trouvé la simplicité. C’est là le seul terrain sur lequel nous pourrons élever l’édifice de nos généralisations. Mais, cette simplicité n’étant qu’apparente, ce terrain sera-t-il assez solide ? C’est ce qu’il convient de rechercher.",
        "zh": "人们终归必须在某处停下脚步；而为了使科学成为可能，就必须在找到简单性的地方停下来。这是我们赖以筑起概括推广大厦的唯一地基。可是，既然这种简单性只是表面的假象，这片地基是否足够稳固呢？这正是值得探究的问题。"
      },
      {
        "id": "sh-ch09-p38",
        "type": "paragraph",
        "num": "§ 38",
        "fr": "Pour cela, voyons quel rôle joue dans nos généralisations la croyance à la simplicité. Nous avons vérifié une loi simple dans un assez grand nombre de cas particuliers ; nous nous refusons à admettre que cette rencontre, si souvent répétée, soit un simple effet du hasard et nous en concluons que la loi doit être vraie dans le cas général.",
        "zh": "为此，让我们看看对简单性的信念在我们的概括推广中究竟扮演着怎样的角色。我们在相当多的特殊情形下验证了一条简单定律；我们拒绝承认如此频繁重现的巧合纯粹是偶然的产物，于是断定该定律在一般情形下也必定成立。"
      },
      {
        "id": "sh-ch09-p39",
        "type": "paragraph",
        "num": "§ 39",
        "fr": "Képler remarque que les positions d’une planète observées par Tycho sont toutes sur une même ellipse. Il n’a pas un seul instant la pensée que, par un jeu singulier du hasard, Tycho n’a jamais regardé le ciel qu’au moment où la trajectoire véritable de la planète venait couper cette ellipse.",
        "zh": "开普勒注意到，第谷所观测到的某颗行星的各个位置全都落在同一个椭圆上。他连一瞬间也不会产生这样的念头：以为出于某种离奇的巧合，第谷每次仰望星空时，偏偏都赶上该行星的真实轨迹恰好与那个椭圆相交的时刻。"
      },
      {
        "id": "sh-ch09-p40",
        "type": "paragraph",
        "num": "§ 40",
        "fr": "Qu’importe alors que la simplicité soit réelle, ou qu’elle recouvre une vérité complexe ? Qu’elle soit due à l’influence des grands nombres, qui nivelle les différences individuelles, qu’elle soit due à la grandeur ou à la petitesse de certaines quantités qui permet de négliger certains termes, dans tous les cas, elle n’est pas due au hasard. Cette simplicité, réelle ou apparente, a toujours une cause. Nous pourrons donc toujours faire le même raisonnement, et si une loi simple a été observée dans plusieurs cas particuliers, nous pourrons légitimement supposer qu’elle sera encore vraie dans les cas analogues. Nous y refuser serait attribuer au hasard un rôle inadmissible.",
        "zh": "既然如此，这种简单性究竟是真实的，还是掩盖着复杂的真相，又有什么关系呢？无论它源于抹平个体差异的大数影响，还是源于某些量极大或极小从而允许略去若干项，无论在哪种情形下，它都**绝非出于偶然**。这种简单性不论是真实的还是表面的，总归有其原因。因此，我们永远可以作同样的推理：只要在若干特殊情形下观测到了一条简单定律，我们便可以正当地假定它在类似的情形下依然成立。拒绝这样做，无异于赋予偶然性以不可容忍的作用。"
      },
      {
        "id": "sh-ch09-p41",
        "type": "paragraph",
        "num": "§ 41",
        "fr": "Cependant il y a une différence. Si la simplicité était réelle et profonde, elle résisterait à la précision croissante de nos moyens de mesure ; si donc nous croyons la nature profondément simple, nous devrions conclure d’une simplicité approchée à une simplicité rigoureuse. C’est ce qu’on faisait autrefois ; c’est ce que nous n’avons plus le droit de faire.",
        "zh": "不过，二者之间仍然存在一项区别。假使简单性是真实而深刻的，它便能经受住测量手段精度的不断提升；因此，倘若我们相信大自然在深层本质上是简单的，我们就应当从近似的简单性推论出严格的简单性。往昔的人们确实是这样做的；如今我们却再也无权这样做了。"
      },
      {
        "id": "sh-ch09-p42",
        "type": "paragraph",
        "num": "§ 42",
        "fr": "La simplicité des lois de Képler, par exemple, n’est qu’apparente. Cela n’empêche pas qu’elles s’appliqueront, à fort peu près, à tous les systèmes analogues au système solaire, mais cela empêche qu’elles soient rigoureusement exactes.",
        "zh": "举例来说，开普勒定律的简单性便只是表面的。这并不妨碍它们极其近似地适用于一切类似于太阳系的系统，但却使它们无法成为严格精确的定律。"
      },
      {
        "id": "sh-ch09-p43",
        "type": "paragraph",
        "num": "§ 43",
        "fr": "Rôle de l’hypothèse. — Toute généralisation est une hypothèse ; l’hypothèse a donc un rôle nécessaire que personne n’a jamais contesté. Seulement elle doit toujours être, le plus tôt possible et le plus souvent possible, soumise à la vérification. Il va sans dire que, si elle ne supporte pas cette épreuve, on doit l’abandonner sans arrière-pensée. C’est bien ce qu’on fait en général, mais quelquefois avec une certaine mauvaise humeur.",
        "zh": "**假设的作用**——一切概括推广都是一项假设；因此，假设扮演着任何人都从未否认过的必要角色。只不过，它必须总是尽早、并尽可能频繁地交付检验。不言而喻，一旦它经不起检验，就必须毫不留恋地将它抛弃。人们通常确实是这样做的，只是有时难免带着几分懊恼不快。"
      },
      {
        "id": "sh-ch09-p44",
        "type": "paragraph",
        "num": "§ 44",
        "fr": "Eh bien, cette mauvaise humeur même n’est pas justifiée ; le physicien qui vient de renoncer à une de ses hypothèses devrait être, au contraire, plein de joie, car il vient de trouver une occasion inespérée de découverte. Son hypothèse, j’imagine, n’avait pas été adoptée à la légère ; elle tenait compte de tous les facteurs connus qui semblaient pouvoir intervenir dans le phénomène. Si la vérification ne se fait pas, c’est qu’il y a quelque chose d’inattendu, d’extraordinaire ; c’est qu’on va trouver de l’inconnu et du nouveau.",
        "zh": "其实，就连这几分懊恼不快也是毫无道理的；刚刚放弃了自己某项假设的物理学家，反倒应当满心欢喜才是，因为他刚刚撞上了一个喜出望外的发现契机。想来他的那项假设当初并非轻率采纳的，而是已经把似乎可能介入该现象的一切已知因素都考虑在内了。倘若检验未能通过，那就说明其中藏着某种出人意料、非同寻常的东西；说明人们即将发现未知的新天地了。"
      },
      {
        "id": "sh-ch09-p45",
        "type": "paragraph",
        "num": "§ 45",
        "fr": "L’hypothèse ainsi renversée a-t-elle donc été stérile ? Loin de là, ou peut dire qu’elle a rendu plus de services qu’une hypothèse vraie ; non seulement elle a été l’occasion de l’expérience décisive, mais on aurait fait cette expérience par hasard, sans avoir fait l’hypothèse, qu’on n’en aurait rien tiré ; on n’y aurait rien vu d’extraordinaire ; on n’aurait catalogué qu’un fait de plus sans en déduire la moindre conséquence.",
        "zh": "那么，就这样被推翻的假设难道是贫瘠无果的吗？恰恰相反！甚至可以说，它比一项真的假设立下了更大的功劳：它不仅促成了那次决定性的实验，而且假使人们当初没有提出这项假设，只是碰巧做了那次实验，人们也绝不会从中得出任何收获；人们不会在其中看出任何非同寻常之处，顶多只是在目录里多登记一件孤立事实，而推不出哪怕最微小的推论。"
      },
      {
        "id": "sh-ch09-p46",
        "type": "paragraph",
        "num": "§ 46",
        "fr": "Maintenant à quelle condition l’usage de l’hypothèse est-il sans danger ?",
        "zh": "现在要问：在什么条件下，假设的运用才不会带来危险呢？"
      },
      {
        "id": "sh-ch09-p47",
        "type": "paragraph",
        "num": "§ 47",
        "fr": "Le ferme propos de se soumettre à l’expérience ne suffit pas ; il y a encore des hypothèses dangereuses ; ce sont d’abord, ce sont surtout celles qui sont tacites et inconscientes. Puisque nous les faisons sans le savoir, nous sommes impuissants à les abandonner. C’est donc là encore un service que peut nous rendre la physique mathématique. Par la précision qui lui est propre, elle nous oblige à formuler toutes les hypothèses que nous ferions sans elle, mais sans nous en douter.",
        "zh": "仅仅抱定顺从经验裁决的坚定决心是不够的；世上仍然存在着危险的假设——首先且最危险的，便是那些**默许的、不自觉的假设**。既然我们在不知不觉中作出了它们，我们便无力抛弃它们。在这里，数学物理学又能为我们立下一功：凭着它所特有的精确性，它迫使我们把那些倘若没有它我们照样会作、却丝毫不会察觉的假设，一一明确表述出来。"
      },
      {
        "id": "sh-ch09-p48",
        "type": "paragraph",
        "num": "§ 48",
        "fr": "Remarquons, d’autre part, qu’il importe de ne pas multiplier les hypothèses outre mesure et de ne les faire que l’une après l’autre. Si nous construisons une théorie fondée sur des hypothèses multiples, et, si l’expérience la condamne, quelle est parmi nos prémisses celle qu’il est nécessaire de changer ? Il sera impossible de le savoir. Et inversement, si l’expérience réussit, croira-t-on avoir vérifié toutes ces hypothèses à la fois ? Croira-t-on avec une seule équation avoir déterminé plusieurs inconnues ?",
        "zh": "另一方面还要注意，切莫漫无节制地堆砌假设，必须一个接一个地依次提出。倘若我们把一套理论建立在多重假设之上，一旦实验否决了这套理论，在我们的诸多前提当中，究竟哪一个才是必须修改的呢？我们将无从知晓。反过来，倘若实验获得了成功，难道就能以为一下子同时验证了所有这些假设吗？难道能以为凭着唯一一个方程就确定了好几个未知数吗？"
      },
      {
        "id": "sh-ch09-p49",
        "type": "paragraph",
        "num": "§ 49",
        "fr": "Il faut également avoir soin de distinguer entre les différentes sortes d’hypothèses. Il y a d’abord celles qui sont toutes naturelles et auxquelles on ne peut guère se soustraire. Il est difficile de ne pas supposer que l’influence des corps très éloignés est tout à fait négligeable, que les petits mouvements obéissent à une loi linéaire, que l’effet est une fonction continue de sa cause. J’en dirai autant des conditions imposées par la symétrie. Toutes ces hypothèses forment pour ainsi dire le fonds commun de toutes les théories de la physique mathématique. Ce sont les dernières que l’on doit abandonner.",
        "zh": "我们同样必须留心区分**不同种类的假设**。首先是那些极其自然、几乎无从回避的假设。我们很难不假定极遥远物体的影响完全可以忽略不计，很难不假定微小运动服从线性定律，很难不假定结果是其原因的连续函数。由对称性所施加的各项条件也是如此。所有这类假设，不妨说构成了全部数学物理学理论的共同家底。它们是不到最后关头绝不应当放弃的假设。"
      },
      {
        "id": "sh-ch09-p50",
        "type": "paragraph",
        "num": "§ 50",
        "fr": "Il y a une seconde catégorie d’hypothèses que je qualifierai d’indifférentes. Dans la plupart des questions, l’analyste suppose, au début de son calcul, soit que la matière est continue, soit, inversement, qu’elle est formée d’atomes. Il aurait fait le contraire que ses résultats n’en auraient pas été changés ; il aurait eu plus de peine à les obtenir, voilà tout. Si alors l’expérience confirme ses conclusions, pensera-t-il avoir démontré, par exemple, l’existence réelle des atomes ?",
        "zh": "还有第二类假设，我将称之为**无关紧要的假设**。在大多数问题中，分析学家在计算伊始，要么假定物质是连续的，要么反过来假定物质是由原子构成的。就算他作了相反的假定，所得结果也不会有丝毫改变，顶多只是推导起来更费周折罢了。既然如此，一旦实验证实了他的结论，难道他会以为自己譬如说已经证明了原子的真实存在吗？"
      },
      {
        "id": "sh-ch09-p51",
        "type": "paragraph",
        "num": "§ 51",
        "fr": "Dans les théories optiques s’introduisent deux vecteurs que l’on regarde, l’un comme une vitesse, l’autre comme un tourbillon. C’est là encore une hypothèse indifférente, puisqu’on serait arrivé aux mêmes conclusions en faisant précisément le contraire ; le succès de l’expérience ne peut donc prouver que le premier vecteur est bien une vitesse ; il ne prouve qu’une chose, c’est que c’est un vecteur ; c’est là la seule hypothèse qu’on ait réellement introduite dans les prémisses. Pour lui donner cette apparence concrète qu’exige la faiblesse de notre esprit, il a bien fallu le considérer, soit comme une vitesse, soit comme un tourbillon ; de même qu’il a fallu le représenter par une lettre, soit par x, soit par y ; mais le résultat, quel qu’il soit, ne prouvera pas que l’on a eu raison ou tort de le regarder comme une vitesse ; pas plus qu’il ne prouvera que l’on a eu raison ou tort de l’appeler x et non pas y.",
        "zh": "在各家光学理论中，人们引入了两个矢量，把其中一个看作速度，把另一个看作涡旋。这同样是一项无关紧要的假设，因为哪怕作恰恰相反的规定，人们也会得出完全相同的结论；因此，实验的成功绝不能证明第一个矢量果真是速度；它只证明了一件事，即那是一个矢量——而这才是人们在前提中真正引入的唯一假设。为了赋予它我们心智之孱弱所要求的具体外貌，人们才不得不把它要么看作速度、要么看作涡旋；正如同人们不得不选一个字母——要么用 x、要么用 y——来表示它一样；然而无论最终结果如何，都绝不会证明把它看作速度究竟是对是错，正如同绝不会证明把它叫做 x 而不叫做 y 究竟是对是错一样。"
      },
      {
        "id": "sh-ch09-p52",
        "type": "paragraph",
        "num": "§ 52",
        "fr": "Ces hypothèses indifférentes ne sont jamais dangereuses, pourvu qu’on n’en méconnaisse pas le caractère. Elles peuvent être utiles, soit comme artifices de calcul, soit pour soutenir notre entendement par des images concrètes, pour fixer les idées, comme on dit. Il n’y a donc pas lieu de les proscrire.",
        "zh": "只要不误认它们的本性，这类无关紧要的假设是永远不会带来危险的。无论是作为计算上的权宜技巧，还是借具体图像来扶持我们的知性——如常言所谓「固定思路」——它们都能派上用场。因此，大可不必取缔它们。"
      },
      {
        "id": "sh-ch09-p53",
        "type": "paragraph",
        "num": "§ 53",
        "fr": "Les hypothèses de la troisième catégorie sont les véritables généralisations. Ce sont elles que l’expérience doit confirmer ou infirmer. Vérifiées ou condamnées, elles pourront être fécondes. Mais, pour les raisons que j’ai exposées, elles ne le seront que si on ne les multiplie pas.",
        "zh": "第三类假设才是**真正的概括推广**。它们才是必须由经验加以证实或证伪的假设。无论被证实还是被否决，它们都可能富有成效。但出于我方才阐明的那些理由，唯有不滥加堆砌，它们才能结出硕果。"
      },
      {
        "id": "sh-ch09-p54",
        "type": "paragraph",
        "num": "§ 54",
        "fr": "Origine de la physique mathématique. — Pénétrons plus avant et étudions de plus près les conditions qui ont permis le développement de la physique mathématique. Nous reconnaissons du premier coup que les efforts des savants ont toujours tendu à résoudre le phénomène complexe donné directement par l’expérience en un nombre très grand de phénomènes élémentaires.",
        "zh": "**数学物理学的起源**——让我们再往深处推进，更细致地考察使数学物理学得以发展起来的各项条件。我们一眼便能认出，科学家们的努力始终趋向于把经验直接给出的复杂现象，分解为数目极其庞大的**基元现象**。"
      },
      {
        "id": "sh-ch09-p55",
        "type": "paragraph",
        "num": "§ 55",
        "fr": "Et cela de trois manières différentes : d’abord dans le temps. Au lieu d’embrasser dans son ensemble le développement progressif d’un phénomène, on cherche simplement à relier chaque instant à l’instant immédiatement antérieur ; on admet que l’état actuel du monde ne dépend que du passé le plus proche, sans être directement influencé pour ainsi dire par le souvenir d’un passé lointain. Grâce à ce postulat, au lieu d’étudier directement toute la succession des phénomènes, on peut se borner à en écrire « l’équation différentielle » ; aux lois de Képler, on substitue celle de Newton.",
        "zh": "而且这种分解是循着三种不同方式进行的：首先是在**时间**中分解。人们并不试图从整体上一举把握某一现象逐步演进的全过程，而是仅仅设法把每一个瞬间同紧邻其前的那一瞬间联系起来；人们假定世界当前的状态仅仅取决于最邻近的过去，不妨说并不直接受遥远过去之「记忆」的影响。得益于这一公设，人们无须直接研究现象相继演变的整个序列，只需写下它的「微分方程」便可；牛顿定律就这样取代了开普勒定律。"
      },
      {
        "id": "sh-ch09-p56",
        "type": "paragraph",
        "num": "§ 56",
        "fr": "Ensuite, on cherche à décomposer le phénomène dans l’espace. Ce que l’expérience nous donne, c’est un ensemble confus de faits se produisant sur un théâtre d’une certaine étendue ; il faut tâcher de discerner le phénomène élémentaire qui sera, au contraire, localisé dans une région très petite de l’espace.",
        "zh": "其次，人们设法在**空间**中分解现象。经验交给我们的是在一片具有相当广延的舞台上发生的纷繁杂乱的事实总体；我们必须努力辨析出基元现象，而基元现象则相反，严格局域在空间中一个极其微小的区域之内。"
      },
      {
        "id": "sh-ch09-p57",
        "type": "paragraph",
        "num": "§ 57",
        "fr": "Quelques exemples feront peut-être mieux comprendre ma pensée. Si l’on voulait étudier dans toute sa complexité la distribution de la température dans un solide qui se refroidit, on n’y pourrait jamais parvenir. Tout devient simple si l’on réfléchit qu’un point du solide ne peut directement céder de chaleur à un point éloigné ; il n’en cédera immédiatement qu’aux points les plus voisins, et c’est de proche en proche que le flux de chaleur pourra atteindre d’autres portions du solide. Le phénomène élémentaire, c’est l’échange de chaleur entre deux points contigus ; il est strictement localisé, et il est relativement simple, si l’on admet, comme il est naturel, qu’il n’est pas influencé par la température des molécules dont la distance est sensible.",
        "zh": "举几个例子或许能使我的意思更容易理解。假使人们想要以其全部复杂性去研究一块正在冷却的固体内部的温度分布，那是永远也办不到的。但只要想到固体中的某一点不可能直接把热量传递给远处的另一点，一切便顿时迎刃而解：它只会把热量直接传给最邻近的各点，热流正是这样由近及远、逐层传递，才得以抵达固体的其他部分。这里的基元现象，就是相邻两点之间的热交换；它是严格局域化的，而且只要自然而然地假定它不受距离可观的那些分子的温度影响，它便是相对简单的。"
      },
      {
        "id": "sh-ch09-p58",
        "type": "paragraph",
        "num": "§ 58",
        "fr": "Je ploie une verge ; elle va prendre une forme très compliquée dont l’étude directe serait impossible ; mais je pourrai l’aborder cependant, si j’observe que sa flexion n’est que la résultante de la déformation des éléments très petits de la verge, et que la déformation de chacun de ces éléments ne dépend que des forces qui lui sont directement appliquées et nullement de celles qui peuvent agir sur les autres éléments.",
        "zh": "我弯折一根细杆；它将呈现出极为复杂的形状，直接加以研究是根本不可能的；然而只要我注意到，它的弯曲不过是该细杆各个极小微元形变的合成结果，且每一个微元的形变仅仅取决于直接施加在该微元上的力，而丝毫不取决于可能作用在其他微元上的力，我便能够着手处理它了。"
      },
      {
        "id": "sh-ch09-p59",
        "type": "paragraph",
        "num": "§ 59",
        "fr": "Dans tous ces exemples, que je pourrais multiplier sans peine, on admet qu’il n’y a pas d’action à distance ou du moins à grande distance. C’est là une hypothèse ; elle n’est pas toujours vraie, la loi de la gravitation nous le prouve ; il faut donc la soumettre à la vérification ; si elle est confirmée, même approximativement, elle est précieuse, car elle va nous permettre de faire de la physique mathématique au moins par approximations successives.",
        "zh": "在所有这些我信手便可举出更多的例子里，人们都假定了不存在超距作用，或者至少不存在远距离的超距作用。这是一项假设；它并非在一切场合都成立，万有引力定律便向我们证明了这一点；因此必须将它交付检验；只要它哪怕近似地得到证实，它便弥足珍贵，因为它将使我们至少能够通过逐次近似来开展数学物理学研究。"
      },
      {
        "id": "sh-ch09-p60",
        "type": "paragraph",
        "num": "§ 60",
        "fr": "Si elle ne résiste pas à l’épreuve, il faut chercher autre chose d’analogue, car il y a encore d’autres moyens d’arriver au phénomène élémentaire. Si plusieurs corps agissent simultanément, il peut arriver que leurs actions soient indépendantes et s’ajoutent simplement les unes aux autres, soit à la façon des vecteurs, soit à la façon des quantités scalaires. Le phénomène élémentaire est alors l’action d’un corps isolé. Ou bien encore on a affaire à de petits mouvements, ou plus généralement à de petites variations, qui obéissent à la loi bien connue de la superposition. Le mouvement observé sera alors décomposé en mouvements simples, par exemple le son en ses harmoniques, la lumière blanche en ses composantes monochromatiques.",
        "zh": "倘若它经不起检验，那就必须另觅某种类似的途径，因为通向基元现象也还有其他门径。当若干物体同时发生作用时，它们的作用有可能彼此独立，只是以矢量相加或标量相加的方式单纯叠加在一起；此时的基元现象便是一个孤立物体的作用。又或者，我们面对的是微小运动——更一般地说，是微小变分——它们服从众所周知的叠加定律；此时，观测到的运动便将被分解为若干简谐运动，例如把声音分解为它的各次谐音，把白光分解为它的各种单色光分量。"
      },
      {
        "id": "sh-ch09-p61",
        "type": "paragraph",
        "num": "§ 61",
        "fr": "Quand on a discerné de quel côté il convient de chercher le phénomène élémentaire, par quels moyens peut-on l’atteindre ?",
        "zh": "当我们认清了应当朝哪个方向去寻找基元现象之后，又能凭哪些手段去企及它呢？"
      },
      {
        "id": "sh-ch09-p62",
        "type": "paragraph",
        "num": "§ 62",
        "fr": "D’abord, il arrivera souvent que, pour le deviner, ou plutôt pour en deviner ce qui nous est utile, il ne sera pas nécessaire d’en pénétrer le mécanisme ; la loi des grands nombres suffira. Reprenons l’exemple de la propagation de la chaleur ; chaque molécule rayonne vers chaque molécule voisine ; suivant quelle loi, nous n’avons pas besoin de le savoir ; si nous supposions quelque chose à cet égard, ce serait une hypothèse indifférente et par conséquent inutile et invérifiable. Et, en effet, par l’action des moyennes et grâce à la symétrie du milieu, toutes les différences se nivellent et, quelle que soit l’hypothèse faite, le résultat est toujours le même.",
        "zh": "首先，往往会出现这样的情形：为了猜出基元现象——或者更确切地说，猜出其中对我们有用的那部分性质——我们并不需要洞悉它的底层机制，**大数定律**本身便已足够。不妨重拾热传导的例子：每一个分子都向每一个邻近分子辐射热量；至于遵循何种定律，我们并不需要知道；倘若我们就此作某种假定，那也只会是一项无关紧要的假设，因而既无用又不可检验。事实上，借着平均值的效应并得益于媒质的对称性，一切差异都被抹平了；无论作出怎样的具体假设，所得结果总是完全相同。"
      },
      {
        "id": "sh-ch09-p63",
        "type": "paragraph",
        "num": "§ 63",
        "fr": "La même circonstance se présente dans la théorie de l’élasticité, dans celle de la capillarité ; les molécules voisines s’attirent et se repoussent ; nous n’avons pas besoin de savoir d’après quelle loi ; il nous suffit que cette attraction ne soit sensible qu’aux petites distances, que les molécules soient très nombreuses, que le milieu soit symétrique et nous n’aurons plus qu’à laisser agir la loi des grands nombres.",
        "zh": "同样的情形也出现在弹性理论与毛细现象理论之中：邻近的分子相互吸引与排斥，我们无须知道它们遵循哪一条具体定律；只要这种引力仅在极短距离处才显著可感，只要分子数目极其庞大，只要媒质是对称的，这对我们便已足够，接下来只需听凭大数定律发挥作用即可。"
      },
      {
        "id": "sh-ch09-p64",
        "type": "paragraph",
        "num": "§ 64",
        "fr": "Ici encore la simplicité du phénomène élémentaire se cachait sous la complication du phénomène résultant observable ; mais, à son tour, cette simplicité n’était qu’apparente et dissimulait un mécanisme très complexe.",
        "zh": "在这里，基元现象的简单性同样隐匿在可观测合成现象的复杂性之下；然而反过来，这种简单性本身又只是表面的假象，掩盖着极其复杂的底层机制。"
      },
      {
        "id": "sh-ch09-p65",
        "type": "paragraph",
        "num": "§ 65",
        "fr": "Le meilleur moyen d’arriver au phénomène élémentaire serait évidemment l’expérience. Il faudrait, par des artifices expérimentaux, dissocier le faisceau complexe que la nature offre à nos recherches et en étudier avec soin les éléments aussi purifiés que possible ; par exemple, on décomposera la lumière blanche naturelle en lumières monochromatiques à l’aide du prisme et en lumières polarisées à l’aide du polariseur.",
        "zh": "抵达基元现象的最佳途径显然是实验。我们应当借助实验上的巧思，把大自然呈现在我们研究面前的复杂线束拆解开来，尽可能提纯其中的各个要素并加以悉心研究；例如，借助棱镜把天然白光分解为各种单色光，借助起偏器把它分解为偏振光。"
      },
      {
        "id": "sh-ch09-p66",
        "type": "paragraph",
        "num": "§ 66",
        "fr": "Malheureusement, cela n’est ni toujours possible, ni toujours suffisant et il faut quelquefois que l’esprit devance l’expérience. Je n’en citerai qu’un exemple qui m’a toujours vivement frappé :",
        "zh": "遗憾的是，这既非总是办得到，亦非总是足够；有时**心智必须走在经验的前面**。我只举一个向来令我深感震动的例子："
      },
      {
        "id": "sh-ch09-p67",
        "type": "paragraph",
        "num": "§ 67",
        "fr": "Si je décompose la lumière blanche, je pourrai isoler une petite portion du spectre, mais, si petite qu’elle soit, elle conservera une certaine largeur. De même, les lumières naturelles dites monochromatiques nous donnent une raie très fine, mais qui n’est pas cependant infiniment fine. On pourrait supposer qu’en étudiant expérimentalement les propriétés de ces lumières naturelles, en opérant avec des raies spectrales de plus en plus fines, et en passant enfin à la limite, pour ainsi dire, on arrivera à connaître les propriétés d’une lumière rigoureusement monochromatique.",
        "zh": "倘若我分解白光，我固然可以分离出光谱中的一小段，但无论这一小段多么狭窄，它终归保留着一定的宽度。同样，被称为单色光的那些天然光源向我们提供的谱线固然极细，却并非无限细。人们或许会以为，只要通过实验研究这些天然单色光的性质，采用愈来愈细的光谱线开展操作，最后不妨说「取其极限」，便能够获知严格单色光的性质了。"
      },
      {
        "id": "sh-ch09-p68",
        "type": "paragraph",
        "num": "§ 68",
        "fr": "Cela ne serait pas exact. Je suppose que deux rayons émanent d’une même source, qu’on les polarise d’abord dans deux plans rectangulaires, qu’on les ramène ensuite au même plan de polarisation et qu’on cherche à les faire interférer. Si la lumière était rigoureusement monochromatique, ils interféreraient ; mais, avec nos lumières à peu près monochromatiques, il n’y aura pas d’interférence, et cela si étroite que soit la raie ; il faudrait, pour qu’il en fût autrement, qu’elle fût plusieurs millions de fois plus étroite que les plus fines raies connues.",
        "zh": "事实却并非如此。假定有两束光线出自同一光源，我们[先把它们在两个互相垂直的平面内加以偏振，随后再把它们引回到同一个偏振平面内，并设法使它们发生干涉]{#g-sh-c9-07}。假使光是严格单色的，它们便会发生干涉；然而采用我们那些近似单色的光源，却根本不会出现干涉，而且无论谱线多么狭窄都是如此；要想出现相反的结果，谱线就必须比目前已知最细的谱线还要再窄上好几百万倍。",
        "glosses": [
          {
            "id": "g-sh-c9-07",
            "anchor": "先把它们在两个互相垂直的平面内加以偏振，随后再把它们引回到同一个偏振平面内，并设法使它们发生干涉",
            "content": "即菲涅耳—阿拉戈偏振光干涉定律（1819）第三、四条实验：若天然（非偏振）光源发出的光直接分成互相正交的两线偏振分量，再经检偏器投射到同一偏振方向，由于天然光是由无数次独立的原子辐射叠加而成，正交两分量的相位差在极短的相干时间（反比于谱线频宽）内剧烈随机跳变，宏观上干涉条纹完全抵消；唯有频宽严格为零的理想单色波具有恒定相位差，方能产生稳定干涉。"
          }
        ]
      },
      {
        "id": "sh-ch09-p69",
        "type": "paragraph",
        "num": "§ 69",
        "fr": "Ici donc, le passage à la limite nous aurait trompés ; il a fallu que l’esprit devançât l’expérience et, s’il l’a fait avec succès, c’est qu’il s’est laissé guider par l’instinct de la simplicité.",
        "zh": "由此可见，在这里，取极限的做法反而会把我们引入歧途；心智不得不走在经验的前面，而心智之所以能成功做到这一点，正是因为它听凭**简单性的本能**为自己引路。"
      },
      {
        "id": "sh-ch09-p70",
        "type": "paragraph",
        "num": "§ 70",
        "fr": "La connaissance du fait élémentaire nous permet de mettre le problème en équation ; il ne reste plus qu’à en déduire par combinaison le fait complexe observable et vérifiable. C’est ce qu’on appelle l’intégration ; c’est là l’affaire du mathématicien.",
        "zh": "对基元事实的认识使我们能够把问题列成方程；接下来只需通过组合推演出可观测、可检验的复杂事实即可。这就叫做**积分**；那是数学家的分内之事。"
      },
      {
        "id": "sh-ch09-p71",
        "type": "paragraph",
        "num": "§ 71",
        "fr": "On peut se demander pourquoi, dans les sciences physiques, la généralisation prend volontiers la forme mathématique. La raison est maintenant facile à voir ; ce n’est pas seulement parce que l’on a à exprimer des lois numériques ; c’est parce que le phénomène observable est dû à la superposition d’un grand nombre de phénomènes élémentaires tous semblables entre eux ; ainsi s’introduisent tout naturellement les équations différentielles.",
        "zh": "人们或许会问，为什么在物理科学中，概括推广总是乐于采取数学的形式。现在的理由已不难看清：这不仅是因为人们需要表达数值定律，更是因为可观测的现象源于大批彼此相似的基元现象的叠加；微分方程就这样自然而然地登场了。"
      },
      {
        "id": "sh-ch09-p72",
        "type": "paragraph",
        "num": "§ 72",
        "fr": "Il ne suffit pas que chaque phénomène élémentaire obéisse à des lois simples, il faut que tous ceux que l’on a à combiner obéissent à la même loi. C’est alors seulement que l’intervention des mathématiques peut être utile ; les mathématiques nous apprennent, en effet, à combiner le semblable au semblable. Leur but est de deviner le résultat d’une combinaison, sans avoir besoin de refaire cette combinaison pièce à pièce. Si l’on a à répéter plusieurs fois une même opération, elles nous permettent d’éviter cette répétition en nous en faisant connaître d’avance le résultat par une sorte d’induction. Je l’ai expliqué plus haut, dans le chapitre sur le raisonnement mathématique.",
        "zh": "仅仅让每一个基元现象各自服从简单的定律还不够，还必须让所有待组合的基元现象都服从**同一条**定律。唯有到那时，数学的介入才派得上用场；事实上，数学正是教会我们如何把相似者与相似者组合起来。数学的目标，是不必一件件亲手重做组合，便能猜出组合的结果。当我们需要多次重复同一种运算时，数学能让我们借某种归纳预先获知结果，从而免去实际重复之劳。这一点我先前在讨论数学推理的那一章里已经解释过了。"
      },
      {
        "id": "sh-ch09-p73",
        "type": "paragraph",
        "num": "§ 73",
        "fr": "Mais, pour cela, il faut que toutes ces opérations soient semblables entre elles ; dans le cas contraire, il faudrait évidemment se résigner à les faire effectivement l’une après l’autre et les mathématiques deviendraient inutiles.",
        "zh": "但要做到这一点，所有这些运算就必须彼此相似；反之，倘若它们各不相同，人们显然就只能认命地一个接一个实际算下去，数学也就派不上任何用场了。"
      },
      {
        "id": "sh-ch09-p74",
        "type": "paragraph",
        "num": "§ 74",
        "fr": "C’est donc grâce à l’homogénéité approchée de la matière étudiée par les physiciens que la physique mathématique a pu naître.",
        "zh": "由此可见，正是得益于物理学家所研究的物质具有**近似的均匀性**，数学物理学才得以诞生。"
      },
      {
        "id": "sh-ch09-p75",
        "type": "paragraph",
        "num": "§ 75",
        "fr": "Dans les sciences naturelles, on ne retrouve plus ces conditions : homogénéité, indépendance relative des parties éloignées, simplicité du fait élémentaire, et c’est pour cela que les naturalistes sont obligés de recourir à d’autres modes de généralisation.",
        "zh": "而在各门博物学中，人们再也找不到这些条件——均匀性、远隔部分的相对独立性、基元事实的简单性；正因如此，博物学家才不得不诉诸其他形式的概括推广。"
      }
    ]
  }
];
