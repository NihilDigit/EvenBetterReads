import type { BookSection } from '../../../types/book';

export const grundrisseMaschinen1Sections: BookSection[] = [
  {
    id: 'gr-masch-s1',
    roman: 'II.1',
    titleOriginal:
      '1. Verwandlung des Arbeitsmittels in das automatische System der Maschinerie (MEW 42, S. 590–598)',
    titleZh: '一 劳动资料向自动机器体系的转化',
    aiModel: 'Gemini-4-Carbon',
    blocks: [
      {
        id: 'gr-m1-p01',
        num: '§ 01',
        original:
          '»Teilung der Maschinen in 1. Maschinen, angewandt, um Kraft zu produzieren; 2. Maschinen, die einfach zum Zweck haben, Kraft zu übertragen und Arbeit auszuführen.« (Babbage, Heft, S. 10)',
        zh: '「机器分为：（1）用来生产动力的机器；（2）单纯以传送动力和执行工作为目的的机器。」（[巴贝奇，摘录笔记第 10 页]{#g-gr-m1-01}）',
        glosses: [
          {
            id: 'g-gr-m1-01',
            anchor: '巴贝奇，摘录笔记第 10 页',
            content:
              "查尔斯·巴贝奇（Charles Babbage，1791—1871），英国数学家、差分机与分析机设计者。此处引自马克思 1851 年 7 月《伦敦笔记》第 XII 册第 10 页，系据巴贝奇《论机器和制造业的经济》（1832）之 1833 年巴黎法译本（Traité sur l'économie des machines et des manufactures）第 20—21 页所作的德文摘译。",
          },
        ],
      },
      {
        id: 'gr-m1-p02',
        num: '§ 02',
        original:
          '»Fabrik bedeutet das Zusammenwirken von Arbeitern mehrerer Altersklassen, von erwachsenen und nicht erwachsenen, die mit Geschick und Pünktlichkeit einem mechanischen produktiven System Folge leisten, das beständig von einer zentralen Kraft angetrieben wird, und schließt jede Fabrik aus, deren Mechanismus kein kontinuierliches System bildet oder nicht durch ein einziges Antriebsprinzip bedingt ist. Beispiele für diese letztere Gruppe in Fabriken für Gewebe, in Kupfergießereien usw. – Diese härteste Fassung des Begriffs entwickelt die Vorstellung eines riesigen Automaten, der aus zahlreichen mechanischen und mit Verstand begabten Organen zusammengesetzt ist, die in Übereinstimmung und ohne Unterbrechung tätig sind, wobei all diese Organe einer treibenden Kraft unterworfen sind, die sich von selbst bewegt.« (Ure, 13.)',
        zh: '「工厂意味着好几个年龄等级的工人——成年人与未成年人——的协同劳作，他们熟练而守时地服从于一个由中心动力持续驱动的机械生产体系，并且排除了任何其机械装置不构成连续体系、或不由单一动力原则所制约的工厂。后一类工厂的实例可见于织物厂、铸铜厂等等。——对这一概念的最严格界定，展示出一个[庞大的自动机]{#g-gr-m1-02}的观念：它由众多机械的以及赋有理智的器官组合而成，这些器官协调一致、毫不间断地运转，而且全都服从于一种自行运动的原动力。」（尤尔，第 13 页）',
        glosses: [
          {
            id: 'g-gr-m1-02',
            anchor: '庞大的自动机',
            content:
              '出自苏格兰化学家安德鲁·尤尔（Andrew Ure，1778—1857）《工厂哲学》（1835）。马克思据 1836 年巴黎法译本（Philosophie des manufactures）第 1 卷第 18—19 页译入摘录册第 13 页；尤尔在原书中以「庞大的自动机」（vast automaton）界定由中心蒸汽动力统摄人机器官的现代工厂制度。',
          },
        ],
      },
      {
        id: 'gr-m1-p03',
        num: '§ 03',
        original:
          'Das in dem Produktionsprozeß selbst sich konsumierende Kapital oder Capital fixe ist im emphatischen Sinn Produktionsmittel. Im weitern Sinn ist der ganze Produktionsprozeß und jedes Moment desselben, wie der Zirkulation – soweit es stofflich betrachtet wird, nur Produktionsmittel für das Kapital, für das nur der Wert als Selbstzweck existiert. Stofflich selbst betrachtet, ist der Rohstoff Produktionsmittel für das Produkt etc. Aber die Bestimmung des Gebrauchswerts des capital fixe als in dem Produktionsprozeß selbst sich aufzehrenden ist identisch damit, daß es nur als Mittel in diesem Prozeß gebraucht wird und selbst bloß als Agens für die Verwandlung des Rohstoffs in Produkt existiert. Als solches Produktionsmittel kann sein Gebrauchswert darin bestehn, daß es nur technologische Bedingung für das Vorsichgehn des Prozesses ist (die Stätte, worin der Produktionsprozeß vorgeht), wie bei den Baulichkeiten etc., oder daß es eine unmittelbare Bedingung für das Wirken des eigentlichen Produktionsmittels, wie alle matières instrumentales. Beide sind nur wieder stoffliche Voraussetzungen für das Vorsichgehn des Produktionsprozesses überhaupt oder für die Anwendung und Erhaltung des Arbeitsmittels. Dieses aber im eigentlichen Sinn dient nur innerhalb der Produktion und zur Produktion und hat keinen andren Gebrauchswert.',
        zh: '在生产过程本身中消耗自身的资本，即固定资本，在严格着重的意义上是**生产资料**。在广义上，整个生产过程及其每一个要素，正如流通过程及其每一个要素一样——只要从物质方面来考察——对于那唯有价值才作为自身目的而存在的资本来说，都只是生产资料。就物质本身来考察，原料对于产品等等来说也是生产资料。但是，把固定资本的使用价值规定为在生产过程本身中耗尽自身的东西，这也就等于说，它在这个过程中只是作为手段被使用，而它自身纯粹是作为使原料转化为产品的作用因素而存在。作为这样的生产资料，它的使用价值可以表现为：它只是过程得以进行的技术条件（即生产过程借以进行的场所），如厂房建筑物等等；或者它是真正生产资料发挥作用的直接条件，如一切[辅助材料]{#g-gr-m1-03}。这两者又都只是一般生产过程得以进行、或者劳动资料得以运用和保养的物质前提。而本来意义上的劳动资料，则只在生产内部服务于生产，除此之外没有任何别的使用价值。',
        glosses: [
          {
            id: 'g-gr-m1-03',
            anchor: '辅助材料',
            content:
              '原文用法语术语 matières instrumentales（直译为「工具性材料」），系让-巴蒂斯特·萨伊与佩莱格里诺·罗西等十九世纪法语政治经济学家习用的分类概念，专指煤炭、润滑油、牛脂、照明煤气等由机器或照明取暖设施在运转中消耗、但其物质实体并不进入最终产品本体的生产耗材。',
          },
        ],
      },
      {
        id: 'gr-m1-p04',
        num: '§ 04',
        original:
          'Ursprünglich, als wir das Übergehn des Werts in das Kapital betrachteten, wurde der Arbeitsprozeß einfach aufgenommen in das Kapital, und seinen stofflichen Bedingungen nach, seinem materiellen Dasein nach erschien das Kapital als die Totalität der Bedingungen dieses Prozesses und sonderte sich ihm gemäß in gewisse qualitativ verschiedne Portionen ab, als Arbeitsmaterial (dies, nicht Rohmaterial ist der richtige und begriffliche Ausdruck), Arbeitsmittel und lebendige Arbeit. Einerseits war das Kapital seinem stofflichen Bestehn nach in diese 3 Elemente auseinandergegangen; andrerseits war die bewegte Einheit derselben der Arbeitsprozeß (oder das Eingehn dieser Elemente miteinander in Prozeß), die ruhnde das Produkt. In dieser Form erscheinen die stofflichen Elemente – Arbeitsmaterial, Arbeitsmittel und lebendige Arbeit – nur als die wesentlichen Momente des Arbeitsprozesses selbst, den das Kapital sich aneignet. Aber diese stoffliche Seite – oder seine Bestimmung als Gebrauchswert und realer Prozeß – fiel ganz auseinander mit seiner Formbestimmung. In dieser selbst erschienen',
        zh: '最初，当我们考察价值向资本的过渡时，劳动过程只是单纯地被并入资本之中；按照它的物质条件、按照它的物质存在来说，资本表现为这一过程全部条件的总和，并相应地区分为若干在质上不同的部分，即劳动材料（这才是确切的概念表述，而不是原料）、劳动资料和活劳动。一方面，资本按其物质存在分裂为这三个要素；另一方面，这三个要素的运动着的统一就是劳动过程（或者说这些要素共同进入过程），而静止着的统一则是产品。在这种形式下，物质要素——劳动材料、劳动资料和活劳动——只表现为资本所占有的劳动过程本身的本质要素。但是，这物质的一方面——或者说资本作为使用价值和实在过程的规定——同它的形式规定是完全彼此脱离的。在这一形式规定本身中：',
      },
      {
        id: 'gr-m1-p05',
        num: '§ 05',
        original:
          '1. die 3 Elemente, in denen es vor dem Austausch mit dem Arbeitsvermögen, vor dem wirklichen Prozeß erscheint, nur als quantitativ verschiedne Portionen seiner selbst, als Wertquanta, deren Einheit es selbst als Summe bildet. Die stoffliche Form, der Gebrauchswert, worin diese verschiednen Portionen existierten, änderte nichts an der Gleichartigkeit dieser Bestimmung. Der Formbestimmung nach erschienen sie nur so, daß das Kapital quantitativ sich sonderte in Portionen;',
        zh: '（1）在同[劳动能力]{#g-gr-m1-04}相交换以前、在实际过程开始以前资本借以显现的那三个要素，只表现为资本自身在量上不同的部分，表现为若干价值量，而资本自身作为总和构成它们的统一。这些不同部分借以存在的物质形式即使用价值，丝毫不改变这一规定的同质性。从形式规定来看，它们仅仅表现为资本在量上区分为各个部分；',
        glosses: [
          {
            id: 'g-gr-m1-04',
            anchor: '劳动能力',
            content:
              '德文作 Arbeitsvermögen（劳动能力），系马克思在《1857—1858 年经济学手稿》中最核心的范畴之一。Vermögen 承接亚里士多德哲学传统中的「潜能」（potentia）与黑格尔法哲学的能力范畴，用以严格区分工人人身中潜存的活劳动潜能与劳动过程中的现实劳动支出；至《资本论》第一卷（1867）定稿时，此概念始与「劳动力」（Arbeitskraft）并列通用。',
          },
        ],
      },
      {
        id: 'gr-m1-p06',
        num: '§ 06',
        original:
          '2. innerhalb des Prozesses selbst unterschieden sich, der Form nach betrachtet, die Elemente der Arbeit und die beiden andren nur so, daß die einen als konstante Werte und das andre als wertsetzend bestimmt war. Soweit noch aber die Verschiedenheit als Gebrauchswerte, die stoffliche Seite in Beziehung kam, fiel sie ganz außerhalb der Formbestimmung des Kapitals. Jetzt aber im Unterschied von Capital circulant (Rohmaterial und Produkt) und Capital fixe (Arbeitsmittel) ist der Unterschied der Elemente als Gebrauchswerte zugleich als Unterschied des Kapitals als Kapitals in seiner Formbestimmung gesetzt. Das Verhältnis der Faktoren zueinander, das nur quantitativ war, erscheint jetzt als qualitativer Unterschied des Kapitals selbst und als seine Gesamtbewegung (Umschlag) bestimmend. Das Arbeitsmaterial und das Produkt der Arbeit, der neutrale Niederschlag des Arbeitsprozesses, als Rohmaterial und Produkt, sind auch schon stofflich bestimmt nicht mehr als Material und Produkt der Arbeit, sondern als der Gebrauchswert des Kapitals selbst in verschiednen Phasen.',
        zh: '（2）在过程本身内部，从形式上考察，劳动要素同另外两个要素的区别仅仅在于：后两者被规定为不变的价值，而前者被规定为设定价值的要素。但是，只要涉及它们作为使用价值的差异，即涉及物质的一方面，这种差异就完全落在资本的形式规定之外。然而现在，在[流动资本与固定资本的区分]{#g-gr-m1-05}（前者为原料和产品，后者为劳动资料）中，各要素作为使用价值的区别，同时被设定为作为资本的资本在其形式规定上的区别。各个因素彼此之间原先只是量上的关系，现在表现为资本本身在质上的区别，并表现为决定着资本总运动（周转）的东西。劳动材料和劳动产品——这一劳动过程的中性沉淀物——作为原料和产品，甚至在物质上也已经不再被规定为劳动的材料和产品，而是被规定为处于不同阶段上的**资本本身的使用价值**。',
        glosses: [
          {
            id: 'g-gr-m1-05',
            anchor: '流动资本与固定资本的区分',
            content:
              '原文沿用法语术语 Capital circulant 与 Capital fixe。这一区分溯源于重农学派弗朗索瓦·魁奈《经济表》（1758）中农业「原预付」（avances primitives）与「年预付」（avances annuelles）之别，经亚当·斯密《国富论》（1776）第二编第一章推广至一切产业部门；马克思在手稿第 VI 册将其改造为资本价值周转方式的形式规定。',
          },
        ],
      },
      {
        id: 'gr-m1-p07',
        num: '§ 07',
        original:
          'Solange das Arbeitsmittel im eigentlichen Sinn des Wortes Arbeitsmittel bleibt, so wie es unmittelbar, historisch, vom Kapital in seinen Verwertungsprozeß hereingenommen ist, erleidet es nur eine formelle Veränderung dadurch, daß es jetzt nicht nur seiner stofflichen Seite nach als Mittel der Arbeit erscheint, sondern zugleich als eine durch den Gesamtprozeß des Kapitals bestimmte besondre Daseinsweise desselben – als Capital fixe.',
        zh: '只要劳动资料还保持着本来字面意义上的劳动资料形态，亦即保持着它在历史上直接被资本纳入自身价值增殖过程时的那种形态，它就只经历一种形式上的变化：现在它不仅从物质方面来看表现为劳动的手段，而且同时表现为由资本总过程所规定的资本的一种特殊存在方式——表现为**固定资本**。',
      },
      {
        id: 'gr-m1-p08',
        num: '§ 08',
        original:
          'In den Produktionsprozeß des Kapitals aufgenommen, durchläuft das Arbeitsmittel aber verschiedne Metamorphosen, deren letzte die Maschine ist oder vielmehr ein automatisches System der Maschinerie (System der Maschinerie; das automatische ist nur die vollendetste adäquateste Form derselben und verwandelt die Maschinerie erst in ein System), in Bewegung gesetzt durch einen Automaten, bewegende Kraft, die sich selbst bewegt; dieser Automat, bestehend aus zahlreichen mechanischen und intellektuellen Organen, so daß die Arbeiter selbst nur als bewußte Glieder desselben bestimmt sind. In der Maschine und noch mehr in der Maschine[rie] als einem automatischen System ist das Arbeitsmittel verwandelt seinem Gebrauchswert nach, d.h. seinem stofflichen Dasein nach in eine dem Capital fixe und dem Kapital überhaupt adäquate Existenz und die Form, in der es als unmittelbares Arbeitsmittel in den Produktionsprozeß des Kapitals aufgenommen wurde, in eine durch das Kapital selbst gesetzte und ihm entsprechende Form aufgehoben. Die Maschine erscheint in keiner Beziehung als Arbeitsmittel des einzelnen Arbeiters. Ihre differentia specifica ist keineswegs, wie beim Arbeitsmittel, die Tätigkeit des Arbeiters auf das Objekt zu vermitteln; sondern diese Tätigkeit ist vielmehr so gesetzt, daß sie nur noch die Arbeit der Maschine, ihre Aktion auf das Rohmaterial vermittelt – überwacht und sie vor Störungen bewahrt. Nicht wie beim Instrument, das der Arbeiter als Organ mit seinem eignen Geschick und Tätigkeit beseelt und dessen Handhabung daher von seiner Virtuosität abhängt. Sondern die Maschine, die für den Arbeiter Geschick und Kraft besitzt, ist selbst der Virtuose, die ihre eigne Seele besitzt in den in ihr wirkenden mechanischen Gesetzen und zu ihrer beständigen Selbstbewegung, wie der Arbeiter Nahrungsmittel, so Kohlen, Öl etc. konsumiert (matières instrumentales). Die Tätigkeit des Arbeiters, auf eine bloße Abstraktion der Tätigkeit beschränkt, ist nach allen Seiten hin bestimmt und geregelt durch die Bewegung der Maschinerie, nicht umgekehrt. Die Wissenschaft, die die unbelebten Glieder der Maschinerie zwingt, durch ihre Konstruktion zweckgemäß als Automat zu wirken, existiert nicht im Bewußtsein des Arbeiters, sondern wirkt durch die Maschine als fremde Macht auf ihn, als Macht der Maschine selbst.',
        zh: '然而，一旦被纳入资本的生产过程，劳动资料便经历种种形态变化，它的最后形态是机器，或者更确切地说，是**自动的机器体系**（即机器体系；自动的体系不过是机器体系最完备、最适合的形式，并且正是它才把机器转化为一个体系），它由一个自动机、一种自行运动的原动力所推动；这个自动机由繁多的机械器官和智力器官所组成，因此工人自己也只被规定为这个体系中有意识的肢体。在机器中，尤其是在作为自动体系的机器体系中，劳动资料按其使用价值，也就是按其物质存在，已经转化为一种同固定资本以及同一般资本相适合的存在；而它当初作为直接的劳动资料被纳入资本生产过程时所具有的那种形式，则被扬弃在一种由资本自身所设定并同资本相适应的形式之中了。机器在任何方面都不表现为单个工人的劳动资料。[它的种差]{#g-gr-m1-06}绝不像劳动资料那样，是把工人的活动传导至客体；相反，工人的这种活动如今被设定为仅仅充当机器的劳动、充当机器对原料的作用的中介——看管机器，防止它发生故障。它不像手工器具那样，由工人当作器官，用自己的技能和活动赋予灵魂，从而其操纵取决于工人的精湛技艺。相反，替工人占有技能和力量的机器，本身就是技艺大师，它在自身中起作用的力学规律里拥有自己的灵魂，并且为了维持自身不间断的自我运动，就像工人消耗食物一样消耗煤炭、机油等等（辅助材料）。工人的活动被局限于单纯抽象的活动，在各个方面都由机器体系的运动来决定和调节，而不是相反。那种迫使机器体系的无生命肢体借其构造合乎目的地作为自动机来运转的科学，并不存在于工人的意识中，而是通过机器作为异己的力量、作为机器本身的力量作用于工人。',
        glosses: [
          {
            id: 'g-gr-m1-06',
            anchor: '它的种差',
            content:
              '原文用拉丁逻辑学术语 differentia specifica（种差），源自波爱修斯对亚里士多德《论题篇》与波菲利《导论》「属加种差」定义法的译介并经中世纪经院哲学定型，指同一「属」（genus）下将某一特定「种」（species）与同属其余诸种区分开来的本质差异；此处指自动机器区别于手工业劳动器具的特有规定。',
          },
        ],
      },
      {
        id: 'gr-m1-p09',
        num: '§ 09',
        original:
          'Die Aneignung der lebendigen Arbeit durch die vergegenständlichte Arbeit – der verwertenden Kraft oder Tätigkeit durch den für sich seienden Wert, die im Begriff des Kapitals liegt, ist in der auf Maschinerie beruhnden Produktion als Charakter des Produktionsprozesses selbst auch seinen stofflichen Elementen und seiner stofflichen Bewegung nach gesetzt. Der Produktionsprozeß hat aufgehört, Arbeitsprozeß in dem Sinn zu sein, daß die Arbeit als die ihn beherrschende Einheit über ihn übergriffe. Sie erscheint vielmehr nur als bewußtes Organ, an vielen Punkten des mechanischen Systems in einzelnen lebendigen Arbeitern; zerstreut, subsumiert unter den Gesamtprozeß der Maschinerie selbst, selbst nur ein Glied des Systems, dessen Einheit nicht in den lebendigen Arbeitern, sondern in der lebendigen (aktiven) Maschinerie existiert, die seinem einzelnen, unbedeutenden Tun gegenüber als gewaltiger Organismus ihm gegenüber erscheint. In der Maschinerie tritt die vergegenständlichte Arbeit der lebendigen Arbeit im Arbeitsprozeß selbst als die sie beherrschende Macht gegenüber, die das Kapital als Aneignung der lebendigen Arbeit seiner Form nach ist. Das Aufnehmen des Arbeitsprozesses als bloßes Moment des Verwertungsprozesses des Kapitals ist auch der stofflichen Seite nach gesetzt durch die Verwandlung des Arbeitsmittels in Maschinerie und der lebendigen Arbeit in bloßes lebendiges Zubehör dieser Maschinerie; als Mittel ihrer Aktion.',
        zh: '[对象化劳动对活劳动的占有]{#g-gr-m1-07}——自为存在的价值对增殖价值的力量或活动的占有——本来就包含在资本的概念之中；而在以机器体系为基础的生产中，这种占有更按照生产过程的物质要素和物质运动，被设定为生产过程本身的性质。生产过程已经不再是这样一种意义上的劳动过程：劳动在其中作为支配着它的统一体而统摄整个过程。相反，劳动仅仅表现为有意识的器官，以单个活的工人的形态散布在机械体系的许多点上，被从属于机器体系本身的总过程，自身不过是这个体系的一个环节，而该体系的统一并不存在于活的工人身上，却存在于活的（能动的）机器体系之中；同工人孤立的、微不足道的行动相比，这种机器体系作为庞大的有机体同他对立。在机器体系中，**对象化劳动在劳动过程本身中作为支配活劳动的力量同活劳动相对立**，而从形式上说，作为对活劳动之占有的资本本来就是这种力量。把劳动过程吸纳进来作为资本价值增殖过程的单纯要素，随着劳动资料转化为机器体系、活劳动转化为这架机器体系单纯的活附件并转化为其运转的手段，在物质方面也同样被设定下来了。',
        glosses: [
          {
            id: 'g-gr-m1-07',
            anchor: '对象化劳动对活劳动的占有',
            content:
              '「对象化劳动」（vergegenständlichte Arbeit）与「活劳动」（lebendige Arbeit）的对举，融合并改造了黑格尔哲学中主体活动外化凝结于客体的「对象化」（Vergegenständlichung）范畴与大卫·李嘉图「积累劳动」（accumulated labour）学说：前者指凝固于生产资料中的过去死劳动，后者指正在生产中流动支出、创造新价值的现实劳动过程。',
          },
        ],
      },
      {
        id: 'gr-m1-p10',
        num: '§ 10',
        original:
          'Die Vermehrung der Produktivkraft der Arbeit und die größte Negation der notwendigen Arbeit ist die notwendige Tendenz des Kapitals, wie wir gesehn. Die Verwirklichung dieser Tendenz ist die Verwandlung des Arbeitsmittels in Maschinerie. In der Maschinerie tritt die vergegenständlichte Arbeit stofflich der lebendigen als die beherrschende Macht entgegen und als aktive Subsumtion derselben unter sich, nicht nur durch Aneignung derselben, sondern im realen Produktionsprozeß selbst; das Verhältnis des Kapitals als der die verwertende Tätigkeit sich aneignende Wert ist in dem fixen Kapital, das als Maschinerie existiert, zugleich gesetzt als das Verhältnis des Gebrauchswerts des Kapitals zum Gebrauchswert des Arbeitsvermögens; der in der Maschinerie vergegenständlichte Wert erscheint ferner als eine Voraussetzung, wogegen die verwertende Kraft des einzelnen Arbeitsvermögens als ein unendlich Kleines verschwindet; durch die Produktion in enormen Massen, die mit der Maschinerie gesetzt ist, verschwindet ebenso am Produkt jede Beziehung auf das unmittelbare Bedürfnis des Produzenten und daher auf unmittelbaren Gebrauchswert; in der Form, wie das Produkt produziert wird, und in Verhältnissen, worin es produziert wird, ist schon so gesetzt, daß es nur produziert ist als Träger von Wert und sein Gebrauchswert nur als Bedingung hierfür. Die vergegenständlichte Arbeit erscheint in der Maschine unmittelbar selbst nicht nur in der Form des Produkts oder des als Arbeitsmittels angewandten Produkts, sondern der Produktivkraft selbst. Die Entwicklung des Arbeitsmittels zur Maschinerie ist nicht zufällig für das Kapital, sondern ist die historische Umgestaltung des traditionell überkommnen Arbeitsmittels als dem Kapital adäquat umgewandelt. Die Akkumulation des Wissens und des Geschicks, der allgemeinen Produktivkräfte des gesellschaftlichen Hirns, ist so der Arbeit gegenüber absorbiert in dem Kapital und erscheint daher als Eigenschaft des Kapitals, und bestimmter des Capital fixe, soweit es als eigentliches Produktionsmittel in den Produktionsprozeß eintritt. Die Maschinerie erscheint also als die adäquateste Form des Capital fixe und das Capital fixe, soweit das Kapital in seiner Beziehung auf sich selbst betrachtet wird, als die adäquateste Form des Kapitals überhaupt. Andrerseits, soweit das Capital fixe in seinem Dasein als bestimmter Gebrauchswert festgebannt, entspricht es nicht dem Begriff des Kapitals, das als Wert gleichgültig gegen jede bestimmte Form des Gebrauchswerts und jede derselben als gleichgültige Inkarnation annehmen oder abstreifen kann. Nach dieser Seite hin, nach der Beziehung des Kapitals nach außen, erscheint das Capital circulant als die adäquate Form des Kapitals gegenüber dem capital fixe.',
        zh: '正如我们已经看到的，提高劳动生产力并最大限度地否定必要劳动，是资本的必然趋势。这一趋势的实现，就是劳动资料转化为机器体系。在机器体系中，对象化劳动不仅通过占有活劳动，而且在实在的生产过程本身中，在物质上作为支配的力量、作为使活劳动能动地从属于自身的力量同活劳动相对抗；在作为机器体系而存在的固定资本中，资本作为占有价值增殖活动的价值这一关系，同时被设定为资本的使用价值同劳动能力的使用价值的关系；此外，对象化在机器体系中的价值表现为这样一个前提，同它相比，单个劳动能力增殖价值的力量作为无穷小而趋于消失；随着由机器体系所设定的巨量生产，产品同生产者直接需要的任何关联、从而同直接使用价值的任何关联也一并消失；产品借以生产出来的形式以及它赖以生产出来的关系，本身就已经如此设定：产品只是作为价值的承担者而被生产出来，它的使用价值只是为此而设的条件。对象化劳动在机器中直接显现出来，不仅采取产品的形式或者被当作劳动资料来使用的产品的形式，而且采取生产力本身的形式。劳动资料发展为机器体系，对资本来说并不是偶然的，而是把传统继承下来的劳动资料改造成适合于资本的形态的历史性重塑。知识和技能的积累，[社会头脑的一般生产力]{#g-gr-m1-08}的积累，就这样同劳动相对立而被吸收在资本之中，从而表现为资本的属性，更确切地说，表现为固定资本——只要它作为真正的生产资料进入生产过程——的属性。因此，机器体系表现为固定资本最适合的形式；而只要就资本同它自身的关系来考察，固定资本也就表现为一般资本最适合的形式。另一方面，只要固定资本被束缚在作为特定使用价值的存在上，它便不符合资本的概念，因为作为价值的资本对任何特定形式的使用价值都漠不关心，它可以把其中任何一种形式当作无关紧要的化身随意披上或蜕去。从这方面来看，即从资本对外部的关系来看，同固定资本相比，流动资本才表现为资本的适合形式。',
        glosses: [
          {
            id: 'g-gr-m1-08',
            anchor: '社会头脑的一般生产力',
            content:
              '德文作 allgemeinen Produktivkräfte des gesellschaftlichen Hirns。马克思于 1858 年 2 月末在第 VI 册手稿（MEW 第 42 卷第 594 页）首创「社会头脑」（gesellschaftliches Hirn）一语，呼应前引尤尔所谓自动机的「理智器官」，指超越个体工匠技艺、经全社会历史积累而凝聚于固定资本中的总体科学知识。',
          },
        ],
      },
      {
        id: 'gr-m1-p11',
        num: '§ 11',
        original:
          'Insofern ferner die Maschinerie sich entwickelt mit der Akkumulation der gesellschaftlichen Wissenschaft, Produktivkraft überhaupt, ist es nicht in dem Arbeiter, sondern im Kapital, daß sich die allgemein gesellschaftliche Arbeit darstellt. Die Produktivkraft der Gesellschaft ist gemessen an dem Capital fixe, existiert in ihm in gegenständlicher Form, und umgekehrt entwickelt sich die Produktivkraft des Kapitals mit diesem allgemeinen Fortschritt, den das Kapital sich gratis aneignet. Es ist hier nicht in die Entwicklung der Maschinerie en detail einzugehn; sondern nur nach der allgemeinen Seite hin; soweit im Capital fixe das Arbeitsmittel, nach seiner stofflichen Seite, seine unmittelbare Form verliert und stofflich dem Arbeiter als Kapital gegenübertritt. Das Wissen erscheint in der Maschinerie als fremdes außer ihm; und die lebendige Arbeit subsumiert unter die selbständig wirkende vergegenständlichte. Der Arbeiter erscheint als überflüssig, soweit nur seine Aktion nicht bedingt ist durch die Bedürfnisse [des Kapitals].',
        zh: '进一步说，既然机器体系随着社会科学即一般生产力的积累而发展，那么一般社会劳动就不是表现在工人身上，而是表现在资本之中。社会的生产力是用固定资本来衡量的，以对象性的形式存在于固定资本之中；反过来，资本的生产力又随着资本无偿占有的这种普遍进步而发展。这里不必详尽考察机器体系的发展，而只从一般方面来考察，即只考察：在固定资本中，劳动资料就其物质方面而言如何丧失自己的直接形式，并在物质上作为资本同工人相对立。在机器体系中，知识对于工人表现为他身外的异己之物，而活劳动则从属于独立运转的对象化劳动。只要工人的行动不是为资本的需要所制约，工人就表现为多余的人。',
      },
      {
        id: 'gr-m1-p12',
        num: '§ 12',
        original:
          'Die volle Entwicklung des Kapitals findet also erst statt – oder das Kapital hat erst die ihm entsprechende Produktionsweise gesetzt –, sobald das Arbeitsmittel nicht nur formell als Capital fixe bestimmt ist, sondern in seiner unmittelbaren Form aufgehoben und das Capital fixe innerhalb des Produktionsprozesses der Arbeit gegenüber als Maschine auftritt; der ganze Produktionsprozeß aber als nicht subsumiert unter die unmittelbare Geschicklichkeit des Arbeiters, sondern als technologische Anwendung der Wissenschaft. Der Produktion wissenschaftlichen Charakter zu geben, daher die Tendenz des Kapitals, und die unmittelbare Arbeit herabgesetzt zu einem bloßen Moment dieses Prozesses. Wie bei der Verwandlung des Werts in Kapital, so zeigt sich bei der nähern Entwicklung des Kapitals, daß es einerseits eine bestimmte gegebne historische Entwicklung der Produktivkräfte voraussetzt – unter diesen Produktivkräften auch die Wissenschaft –, andrerseits sie vorantreibt und forciert.',
        zh: '由此可见，只有当劳动资料不仅在形式上被规定为固定资本，而且在其直接形式上被扬弃，固定资本在生产过程内部作为机器同劳动相对立，而整个生产过程不再从属于工人的直接技能，却表现为**科学在工艺上的应用**的时候，资本的充分发展才得以发生——或者说，资本才设定了同它相适应的生产方式。因此，赋予生产以科学的性质，乃是资本的趋势，而直接劳动则被贬低为这一过程的单纯要素。正如在价值转化为资本时所看到的那样，在资本的进一步发展中也表明：资本一方面以生产力的一定既有的历史发展为前提——在这些生产力中也包括科学——另一方面又驱策并强力推进生产力的发展。',
      },
      {
        id: 'gr-m1-p13',
        num: '§ 13',
        original:
          'Der quantitative Umfang, worin, und die Wirksamkeit (Intensivität), worin das Kapital als Capital fixe entwickelt ist, zeigt daher überhaupt den degree an, worin das Kapital als Kapital, als die Macht über die lebendige Arbeit entwickelt ist und sich den Produktionsprozeß überhaupt unterworfen hat. Auch nach der Seite hin, daß es die Akkumulation der vergegenständlichten Produktivkräfte ausdrückt und ebenso der vergegenständlichten Arbeit. Wenn aber das Kapital in der Maschinerie und andren stofflichen Daseinsformen des Capital fixe, wie Eisenbahnen etc. (worauf wir später kommen werden) sich erst seine adäquate Gestalt als Gebrauchswert innerhalb des Produktionsprozesses gibt, so heißt das keineswegs, daß dieser Gebrauchswert – die Maschinerie an sich – Kapital ist oder daß ihr Bestehn als Maschinerie identisch ist mit ihrem Bestehn als Kapital; sowenig, wie das Gold aufhörte, seinen Gebrauchswert als Gold zu haben, sobald es nicht mehr Geld wäre. Die Maschinerie verliert ihren Gebrauchswert nicht, sobald sie aufhörte, Kapital zu sein. Daraus, daß die Maschinerie die entsprechendste Form des Gebrauchswerts des Capital fixe, folgt keineswegs, daß die Subsumtion unter das gesellschaftliche Verhältnis des Kapitals das entsprechendste und beste gesellschaftliche Produktionsverhältnis für die Anwendung der Maschinerie.',
        zh: '因此，资本作为固定资本借以发展的数量规模和效能（强度），总体上标示出资本作为资本、作为支配活劳动的力量发展到了什么程度，标示出它把整个生产过程征服到了什么程度。从它表现出对象化生产力的积累以及对象化劳动的积累这一方面来看，也是如此。不过，虽然资本只有在机器体系以及固定资本的其他物质存在形式——如铁路等等（我们稍后将谈到这一点）——之中，才赋予自己在生产过程内部作为使用价值的适合形态，但这绝不意味着，这种使用价值——机器体系本身——就是资本，或者它作为机器体系的存在就等同于它作为资本的存在；正像黄金一旦不再充当货币，绝不会因此丧失它作为黄金的使用价值一样。机器体系一旦不再是资本，也绝不会丧失它的使用价值。从机器体系是固定资本使用价值最相适应的形式这一点中，绝不能推出：从属于资本的社会关系，就是应用机器体系最相适应、最完善的社会生产关系。',
      },
      {
        id: 'gr-m1-p14',
        num: '§ 14',
        original:
          'In demselben Maße, wie die Arbeitszeit – das bloße Quantum Arbeit - durch das Kapital als einziges wertbestimmendes Element gesetzt wird, in demselben Maße verschwindet die unmittelbare Arbeit und ihre Quantität als das bestimmende Prinzip der Produktion – der Schöpfung von Gebrauchswerten und wird sowohl quantitativ zu einer geringern Proportion herabgesetzt wie qualitativ als ein zwar unentbehrliches, aber subalternes Moment gegen die allgemeine wissenschaftliche Arbeit, technologische Anwendung der Naturwissenschaften nach der einen Seite, wie [gegen die] aus der gesellschaftlichen Gliederung in der Gesamtproduktion hervorgehende allgemeine Produktivkraft – die als Naturgabe der gesellschaftlichen Arbeit (obgleich historisches Produkt) erscheint. Das Kapital arbeitet so an seiner eignen Auflösung als die Produktion beherrschende Form.',
        zh: '劳动时间——单纯的劳动量——被资本设定为唯一的价值决定要素到什么程度，直接劳动及其数量作为生产即创造使用价值的决定性原则也就消失到什么程度，并且既在量上被缩减到较小的比例，又在质上被贬低为一个诚然不可或缺、却居于从属地位的要素——一方面是相对于一般科学劳动、自然科学的工艺应用而言，另一方面则是相对于从总生产的社会编组中产生出来的一般生产力而言，这种一般生产力表现为社会劳动的自然禀赋（尽管它是历史的产物）。**资本就这样致力于瓦解它自身这一支配生产的形式**。',
      },
      {
        id: 'gr-m1-p15',
        num: '§ 15',
        original:
          'Wenn so einerseits die Verwandlung des Produktionsprozesses aus dem einfachen Arbeitsprozeß in einen wissenschaftlichen Prozeß, der die Naturgewalten seinem Dienst unterwirft und so sie im Dienst der menschlichen Bedürfnisse wirken läßt, als Eigenschaft des Capital fixe gegenüber der lebendigen Arbeit erscheint; wenn die einzelne Arbeit als solche überhaupt aufhört, als produktiv zu erscheinen, vielmehr nur produktiv ist in den gemeinsamen, die Naturgewalten sich unterordnenden Arbeiten und diese Erhebung der unmittelbaren Arbeit in gesellschaftliche als Reduktion der einzelnen Arbeit auf Hilfslosigkeit gegen die im Kapital repräsentierte, konzentrierte Gemeinsamkeit erscheint; so andrerseits erscheint nun als Eigenschaft des Capital circulant das Erhalten der Arbeit in einem Produktionszweig durch co-existing labour in einem andren. In der kleinen Zirkulation avanciert das Kapital dem Arbeiter das Salair, das dieser austauscht gegen zu seiner Konsumtion nötige Produkte. Das von ihm erhaltne Geld hat nur diese Macht, weil gleichzeitig neben ihm gearbeitet wird; und nur weil das Kapital sich seine Arbeit angeeignet, kann es ihm im Geld Anweisung auf fremde Arbeit geben. Dieser Austausch der eignen Arbeit mit der fremden erscheint hier nicht durch die gleichzeitige Koexistenz der Arbeit der andren vermittelt und bedingt, sondern durch die Avance, die das Kapital macht. Es erscheint als Eigenschaft des Teils des circulating capital, der an den Arbeiter abgetreten wird, und des circulating capital überhaupt, daß der Arbeiter während der Produktion den zu seiner Konsumtion nötigen Stoffwechsel vornehmen kann. Es erscheint nicht als Stoffwechsel der gleichzeitigen Arbeitskräfte, sondern als Stoffwechsel des Kapitals; dessen, daß circulating capital existiert. So werden alle Kräfte der Arbeit transponiert in Kräfte des Kapitals; im capital fixe die Produktivkraft der Arbeit (die außer ihr gesetzt ist und als unabhängig (sachlich) von ihr existierend); und im Capital circulant einerseits dies, daß der Arbeiter selbst die Bedingungen der Wiederholung seiner Arbeit sich vorausgesetzt hat, andrerseits der Austausch dieser seiner Arbeit durch die koexistierende Arbeit andrer vermittelt ist, erscheint so, daß das Kapital ihm die Avancen macht und andrerseits die Gleichzeitigkeit der Arbeitszweige setzt. (Die beiden letztren Bestimmungen gehören eigentlich in die Akkumulation.) Das Kapital setzt sich als Vermittler zwischen den verschiednen labourers in der Form des Capital circulant.',
        zh: '因此，如果说一方面，生产过程从简单的劳动过程转化为科学过程——一个迫使自然力服役于自身、从而使自然力服务于人类需要的过程——表现为同活劳动相对立的固定资本的属性；如果说单个劳动本身根本不再表现为生产性的，相反只有在共同的、使自然力服从自己的劳动中才是生产性的，而直接劳动向社会劳动的这种提升，表现为单个劳动在由资本所代表的集中起来的共同性面前沦为孤立无援的境地；那么另一方面，一个生产部门中的劳动借[另一生产部门中同时并存的劳动]{#g-gr-m1-09}而得到维持，现在则表现为流动资本的属性。[在小流通中]{#g-gr-m1-10}，资本向工人预付工资，工人再拿工资去换取自己消费所需的产品。工人所得的货币之所以具有这种力量，只是因为在他身旁同时有人在进行劳动；也只是因为资本占有了他的劳动，资本才能以货币的形式发给他支取他人劳动的凭证。自己劳动同他人劳动的这种交换，在这里并不表现为以他人劳动的同时并存为中介和条件，而是表现为以资本所作的预付为中介和条件。工人在生产期间能够进行自己消费所需的物质变换，这表现为让渡给工人的那部分流动资本的属性，表现为一般流动资本的属性。它不表现为同时并存的诸劳动力之间的物质变换，却表现为资本的物质变换，表现为流动资本之存在的结果。于是，劳动的一切力量都被移置为资本的力量：在固定资本中体现的是劳动的生产力（它被设定在劳动之外，并且作为不依赖于劳动的物的力量而存在）；而在流动资本中，一方面工人自己本来已经为自己准备好了重复劳动的条件，另一方面他的这种劳动的交换本来是以他人同时并存的劳动为中介的，这两件事如今却表现为：资本向他提供预付，并且在另一方面由资本设定各个劳动部门的同时性。（最后这两个规定严格说来属于积累篇。）资本以流动资本的形式，把自己设定为不同工人之间的中介人。',
        glosses: [
          {
            id: 'g-gr-m1-09',
            anchor: '另一生产部门中同时并存的劳动',
            content:
              '原文用英文术语 co-existing labour。英国李嘉图派社会主义者托马斯·霍吉斯金在《为劳动辩护，反对资本的要求》（Labour Defended against the Claims of Capital，1825）中首倡此说，指出资本家垫支给工人的生活资料并非往昔囤积的死财货，实质上是同一时刻其他生产部门工人正在同步进行的活劳动。',
          },
          {
            id: 'g-gr-m1-10',
            anchor: '在小流通中',
            content:
              '「小流通」（kleine Zirkulation）系马克思在手稿第 IV 册与第 VI 册（MEW 第 42 卷第 576—580 页）提出的专门范畴，指资本家以货币支付工资、工人再持货币换取生活必需品的局部流通回路，借以区别于产业资本家之间大宗商品与货币周转的「大流通」（große Zirkulation）。',
          },
        ],
      },
      {
        id: 'gr-m1-p16',
        num: '§ 16',
        original:
          'Das Capital fixe, in seiner Bestimmung als Produktionsmittel, deren adäquateste Form die Maschinerie, produziert nur Wert, d.h. vermehrt den Wert des Produkts nur nach 2 Seiten hin: 1. soweit es Wert hat; d.h. selbst Produkt der Arbeit, ein gewisses Quantum Arbeit in vergegenständlichter Form ist; 2. insofern es das Verhältnis der Surplusarbeit zur notwendigen Arbeit vermehrt, indem es die Arbeit befähigt, durch Vermehrung ihrer Produktivkraft eine größre Masse zum Unterhalt des lebendigen Arbeitsvermögens nötiger Produkte in kürzrer Zeit zu schaffen. Es ist also eine höchst absurde bürgerliche Phrase, daß der Arbeiter mit dem Kapitalisten teilt, weil dieser durch das Capital fixe (das übrigens selbst das Produkt der Arbeit und vom Kapital nur angeeignete fremde Arbeit) ihm seine Arbeit erleichtert (er raubt ihr durch die Maschine vielmehr alle Selbständigkeit und attrayanten Charakter) oder seine Arbeit abkürzt. Das Kapital wendet die Maschine vielmehr nur an, soweit sie den Arbeiter befähigt, einen größeren Teil seiner Zeit für das Kapital zu arbeiten, zu einem größeren Teil seiner Zeit als ihm nicht angehöriger sich zu verhalten, länger für einen andren zu arbeiten. Durch diesen Prozeß wird in der Tat das Quantum zur Produktion eines gewissen Gegenstandes nötige Arbeit auf ein Minimum reduziert, aber nur damit ein Maximum von Arbeit in dem Maximum solcher Gegenstände verwertet werde. Die erste Seite ist wichtig, weil das Kapital hier – ganz unabsichtlich – die menschliche Arbeit auf ein Minimum reduziert, die Kraftausgabe. Dies wird der emanzipierten Arbeit zugute kommen und ist die Bedingung ihrer Emanzipation.',
        zh: '固定资本在它作为生产资料的规定上——其最适合的形式是机器体系——只从两个方面生产价值，也就是说增大产品的价值：（1）只要它本身具有价值，即本身是劳动的产品，是处于对象化形式中的一定量劳动；（2）只要它通过提高劳动生产力，使劳动能够在较短时间内创造出维持活的劳动能力所需的更大量产品，从而增大剩余劳动对必要劳动的比率。因此，说什么资本家借固定资本（何况固定资本本身就是劳动的产品，不过是被资本占有的他人劳动）减轻了工人的劳动（其实他反而借机器夺走了劳动的一切独立性和[富于吸引力的性质]{#g-gr-m1-11}）或缩短了工人的劳动，所以工人同资本家分享利益，这纯属荒谬绝伦的资产阶级空谈。相反，资本只有在机器使工人能够把自身更大一部分时间用来为资本劳动、把自身更大一部分时间当作不属于自己的时间来对待、更长久地为别人劳动的限度内，才会采用机器。通过这一过程，生产某一定物品所必需的劳动量诚然被缩减到最低限度，但这只是为了在最大限度的这类物品中使最大限度的劳动实现价值增殖。第一个方面是重要的，因为资本在这里——完全出于无意——把人的劳动、把力量的支出缩减到最低限度。这将有利于**获得解放的劳动**，并且是劳动获得解放的条件。',
        glosses: [
          {
            id: 'g-gr-m1-11',
            anchor: '富于吸引力的性质',
            content:
              '原文夹用法语词写作 attrayanten Charakter，典出法国空想社会主义者夏尔·傅立叶（Charles Fourier，1772—1837）《新工业世界和协作世界》（1829）「有吸引力的劳动」（travail attrayant）之说。傅立叶设想借工种轮换使劳作化为欢娱游戏；马克思在本册手稿前文（MEW 第 42 卷第 512 页）曾反驳将解放后的创造性劳动视同单纯消遣的看法。',
          },
        ],
      },
      {
        id: 'gr-m1-p17',
        num: '§ 17',
        original:
          'Aus dem Gesagten geht die Absurdität Lauderdales hervor, wenn er das Capital fixe zu einer von der Arbeitszeit unabhängigen, selbständigen Quelle des Werts machen will. Es ist solche Quelle nur, sofern es selbst vergegenständlichte Arbeitszeit und sofern es Surplusarbeitszeit setzt. Die Maschinerie selbst zu ihrer Anwendung setzt historisch voraus – sieh oben Ravenstone – überflüssige Hände. Nur wo der Überfluß an Arbeitskräften vorhanden, kommt die Maschinerie dazwischen, um Arbeit zu ersetzen. Es passiert nur in der Einbildung der Ökonomen, daß sie dem einzelnen Arbeiter beispringt. Nur mit Massen von Arbeitern kann sie wirken, deren Konzentration gegenüber dem Kapital eine seiner historischen Voraussetzungen, wie wir gesehn. Sie kommt nicht herein, um fehlende Arbeitskraft zu ersetzen, sondern um massenhaft vorhandne auf ihr nötiges Maß zu reduzieren. Nur wo das Arbeitsvermögen in Masse vorhanden, kommt die Maschinerie hinein. (Hierauf zurückzukommen.)',
        zh: '由上所述，便显露出[劳德代尔的荒谬之处]{#g-gr-m1-12}：他企图把固定资本说成某种脱离劳动时间的、独立的价值源泉。固定资本只有在它本身是对象化的劳动时间、并且只有在它设定剩余劳动时间的限度内，才是这样的源泉。机器体系本身的采用，在历史上以多余的人手为前提——[参看上文雷文斯顿]{#g-gr-m1-13}。只有在劳动力过剩的地方，机器体系才会介入进来取代劳动。说机器体系前来援助单个工人，那只是发生在经济学家的想象之中的事。机器体系只有依靠成批的工人才能运转，而正如我们已经看到的，工人相对于资本的集中乃是资本的历史前提之一。机器体系介入进来，并不是为了填补短缺的劳动力，而是为了把大量存在着的劳动力缩减到必要的限度。只有在劳动能力大批存在的地方，机器体系才会进入生产。（这一点留待后论。）',
        glosses: [
          {
            id: 'g-gr-m1-12',
            anchor: '劳德代尔的荒谬之处',
            content:
              '詹姆斯·梅特兰，第八代劳德代尔伯爵（James Maitland, 8th Earl of Lauderdale，1759—1839），苏格兰经济学家。他在《论公共财富的性质和起源》（1804；马克思摘自 1808 年法译本）第三章提出利润源于资本「取代劳动」（supplanting labour）之说，断言固定资本可脱离人类劳动时间而独立创造价值与利润。',
          },
          {
            id: 'g-gr-m1-13',
            anchor: '参看上文雷文斯顿',
            content:
              '皮尔西·雷文斯顿（Piercy Ravenstone，系理查德·普勒 Richard Puller，1789—1831 之笔名），英国李嘉图派社会主义先驱。马克思在手稿第 IV 册（MEW 第 42 卷第 312 页）摘录过其《论公债制度及其影响》（1824）第 45 页论断：人手稀缺处极少采用机器，唯当大批劳力过剩闲置时机器方被引入以取代人手。',
          },
        ],
      },
    ],
  },
];
