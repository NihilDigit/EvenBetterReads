import type { BookSection } from '../../../types/book';

export const kantAllgemeineGeschichteSections: BookSection[] = [
  {
    id: 'kant-idee-s0',
    roman: 'Einl.',
    titleOriginal: 'Einleitung',
    titleZh: '引言',
    aiModel: 'Gemini-4-Carbon',
    blocks: [
      {
        id: 'kant-idee-p01',
        type: 'paragraph',
        num: '§ 01',
        original:
          'Was man sich auch in metaphysischer Absicht für einen Begriff von der Freiheit des Willens machen mag: so sind doch die Erscheinungen desselben, die menschlichen Handlungen, eben so wohl als jede andere Naturbegebenheit, nach allgemeinen Naturgesetzen bestimmt. Die Geschichte, welche sich mit der Erzählung dieser Erscheinungen beschäftigt, so tief auch deren Ursachen verborgen sein mögen, läßt dennoch von sich hoffen: daß, wenn sie das Spiel der Freiheit des menschlichen Willens im großen betrachtet, sie einen regelmäßigen Gang derselben entdecken könne; und daß auf die Art, was an einzelnen Subjekten verwickelt und regellos in die Augen fällt, an der ganzen Gattung doch als eine stetig fortgehende obgleich langsame Entwickelung der ursprünglichen Anlagen derselben werde erkannt werden können. So scheinen die Ehen, die daher kommenden Geburten, und das Sterben, da der freie Wille der Menschen auf sie so großen Einfluß hat, keiner Regel unterworfen zu sein, nach welcher man die Zahl derselben zum voraus durch Rechnung bestimmen könne; und doch beweisen die jährlichen Tafeln derselben in großen Ländern, daß sie eben so wohl nach beständigen Naturgesetzen geschehen, als die so unbeständigen Witterungen, deren Eräugnis man einzeln nicht vorher bestimmen kann, die aber im ganzen nicht ermangeln, den Wachstum der Pflanzen, den Lauf der Ströme, und andere Naturanstalten in einem gleichförmigen ununterbrochenen Gange zu erhalten. Einzelne Menschen und selbst ganze Völker denken wenig daran, daß, indem sie, ein jedes nach seinem Sinne und einer oft wider den andern, ihre eigene Absicht verfolgen, sie unbemerkt an der Naturabsicht, die ihnen selbst unbekannt ist, als an einem Leitfaden fortgehen, und an derselben Beförderung arbeiten, an welcher, selbst wenn sie ihnen bekannt würde, ihnen doch wenig gelegen sein würde.',
        zh: '无论人们从形而上学的意图出发对意志自由形成怎样的概念，意志自由的[种种现象]{#g-kant-idee-01}——即人类的行动——却同其他一切自然事件一样，是按照普遍的自然法则被决定的。从事记述这些现象的历史学，不管这些现象的原因隐藏得多么深远，仍然使人有望期待：只要它从大处着眼考察人类意志自由的博弈，便能发现其中某种有规律的进程；并且借此方式，在单个主体身上显得错综复杂而毫无规则的东西，放到整个人类物种身上，却能够被认作其本原禀赋一种持续不断、纵使缓慢的发展。例如婚姻、由此而来的出生以及死亡，由于人的自由意志对它们影响甚巨，表面上似乎并不服从任何可供人预先通过计算确定其数目的规则；然而各大国关于这些事项的[年度统计表]{#g-kant-idee-02}却证明，它们同样是按照恒常的自然法则发生的，正如变幻无常的天气，人们虽无法预先确定其每一次具体发生，总体上却总不失维持植物的生长、江河的奔流以及其他自然安排处于均匀而不间断的运行之中。单个的人乃至整个民族很少想到，当他们各自按照自己的心意、并且往往彼此作对地追逐一己意图时，他们竟在不知不觉中顺着连他们自己也不知晓的**自然意图**——仿佛顺着一条引导线——向前迈进，并为促成这一自然意图而出力；而就算这一意图为他们所知晓，他们原本也不会太放在心上。',
        glosses: [
          {
            id: 'g-kant-idee-01',
            anchor: '种种现象',
            content:
              '本文刊于《柏林月刊》1784年11月号（比《答「何为启蒙？」之问》早一个月）。1784年2月11日《哥达学术报》刊出一则短讯，称康德在与过访学者交谈时透露其「钟爱的理念」是人类的终极目的在于达成最完美的国家宪政，并期盼有哲学史家据此撰写人类史；康德遂撰本文以阐明这一构想。此处将人类行动界定为自由意志的「现象」（**Erscheinungen**），呼应《纯粹理性批判》（1781）第三二律背反的解决：同一行动就其超感性品格（物自体）而言可设想为自由的，就其在时间中显现的现象品格而言则严格服从自然因果律。',
            aiModel: 'Gemini-4-Carbon',
          },
          {
            id: 'g-kant-idee-02',
            anchor: '年度统计表',
            content:
              '德语 **jährliche Tafeln**。指十八世纪兴起的人口统计学与「政治算术」，尤指普鲁士路德宗牧师兼柏林高等宗教事务委员会顾问聚斯米尔希（Johann Peter Süßmilch，1707—1767）的代表作《从人类的出生、死亡与繁衍证明人类变动中的神圣秩序》（1741年初版，1761—1762年增订三卷本）。该书系统汇总普鲁士各省及欧洲大国的年度教区婚丧出生登记表，首次以大数实证揭示了宏观人口出生率、死亡率与男女性别比的长期恒常比例。',
            aiModel: 'Gemini-4-Carbon',
          },
        ],
      },
      {
        id: 'kant-idee-p02',
        type: 'paragraph',
        num: '§ 02',
        original:
          'Da die Menschen in ihren Bestrebungen nicht bloß instinktmäßig, wie Tiere, und doch auch nicht, wie vernünftige Weltbürger, nach einem verabredeten Plane, im ganzen verfahren: so scheint auch keine planmäßige Geschichte (wie etwa von den Bienen oder den Bibern) von ihnen möglich zu sein. Man kann sich eines gewissen Unwillens nicht erwehren, wenn man ihr Tun und Lassen auf der großen Weltbühne aufgestellt sieht; und, bei hin und wieder anscheinender Weisheit im einzelnen, doch endlich alles im großen aus Torheit, kindischer Eitelkeit, oft auch aus kindischer Bosheit und Zerstörungssucht zusammengewebt findet: wobei man am Ende nicht weiß, was man sich von unserer auf ihre Vorzüge so eingebildeten Gattung für einen Begriff machen soll. Es ist hier keine Auskunft für den Philosophen, als daß, da er bei Menschen und ihrem Spiele im großen gar keine vernünftige eigene Absicht voraussetzen kann, er versuche, ob er nicht eine Naturabsicht in diesem widersinnigen Gange menschlicher Dinge entdecken könne; aus welcher, von Geschöpfen, die ohne eigenen Plan verfahren, dennoch eine Geschichte nach einem bestimmten Plane der Natur möglich sei. – Wir wollen sehen, ob es uns gelingen werde, einen Leitfaden zu einer solchen Geschichte zu finden; und wollen es dann der Natur überlassen, den Mann hervorzubringen, der im Stande ist, sie darnach abzufassen. So brachte sie einen Kepler hervor, der die exzentrischen Bahnen der Planeten auf eine unerwartete Weise bestimmten Gesetzen unterwarf; und einen Newton, der diese Gesetze aus einer allgemeinen Naturursache erklärte.',
        zh: '既然人类在自己的努力中总体上既不像动物那样纯粹凭本能行事，却也不像理性的世界公民那样按照一份商定的计划行事，那么对于人类来说，似乎也就不可能有一部有计划的历史（犹如蜜蜂或海狸那样）。当人们看到人类的所作所为陈列在世界大舞台上，看到尽管在个别地方不时闪现出某种看似明智的表现，从大处着眼最终却发现一切都由愚蠢、幼稚的虚荣，甚至往往由幼稚的恶毒与破坏欲交织而成时，便不禁油然而生某种愤懑；到头来简直不知道该对我们这个如此自诩优越的物种抱有怎样的概念。在这里，哲学家别无出路：既然他在人类及其宏观博弈中根本无法预设任何合乎理性的自身意图，便只能尝试看看，自己能否在这荒诞不经的人间事务进程中发现某种**自然意图**——凭着这一自然意图，那些自身毫无计划地行事的受造物，仍然可能拥有一部遵循自然既定计划的历史。我们且来看看，我们能否成功找到撰写这样一部历史的引导线；然后便听凭自然去孕育出那位有能力沿着这条引导线把这部历史撰写出来的人物吧。当年自然就是这样孕育出了[开普勒与牛顿]{#g-kant-idee-03}：前者以出人意料的方式使行星的偏心轨道服从于确定的定律，后者则从一种普遍的自然原因解释了这些定律。',
        glosses: [
          {
            id: 'g-kant-idee-03',
            anchor: '开普勒与牛顿',
            content:
              '约翰内斯·开普勒（Johannes Kepler，1571—1630）在《新天文学》（1609）与《宇宙和谐论》（1619）中突破古希腊正圆匀速天体观念，确立行星沿椭圆（「偏心」）轨道绕日运行的三定律；艾萨克·牛顿（Isaac Newton，1643—1727）继而在《自然哲学的数学原理》（1687）中以万有引力定律与运动三定律这一单一普遍自然原因，从数学上演绎并解释了开普勒的经验定律。',
            aiModel: 'Gemini-4-Carbon',
          },
        ],
      },
    ],
  },
  {
    id: 'kant-idee-s1',
    roman: 'I',
    titleOriginal: 'Erster Satz',
    titleZh: '第一命题',
    aiModel: 'Gemini-4-Carbon',
    blocks: [
      {
        id: 'kant-idee-p03',
        type: 'paragraph',
        num: '§ 03',
        original: 'Alle Naturanlagen eines Geschöpfes sind bestimmt, sich einmal vollständig und zweckmäßig auszuwickeln.',
        zh: '**一个受造物的一切自然禀赋，都注定终有一天要完全地并且合目的地发展出来。**',
      },
      {
        id: 'kant-idee-p04',
        type: 'paragraph',
        num: '§ 04',
        original:
          'Bei allen Tieren bestätigt dieses die äußere sowohl, als innere oder zergliedernde, Beobachtung. Ein Organ, das nicht gebraucht werden soll, eine Anordnung, die ihren Zweck nicht erreicht, ist ein Widerspruch in der teleologischen Naturlehre. Denn, wenn wir von jenem Grundsatze abgehen, so haben wir nicht mehr eine gesetzmäßige, sondern eine zwecklos spielende Natur; und das trostlose Ungefähr tritt an die Stelle des Leitfadens der Vernunft.',
        zh: '在一切动物身上，无论是外部观察，还是内部亦即解剖观察，都证实了这一点。一个不打算派上用场的器官，一项达不到自身目的的安排，在[目的论自然学说]{#g-kant-idee-04}中乃是一个矛盾。因为一旦我们背离那条基本原则，我们所面对的就不再是一个合乎法则的自然，而是一个漫无目的嬉戏着的自然；凄凉的偶然性就会取代那条理性的引导线。',
        glosses: [
          {
            id: 'g-kant-idee-04',
            anchor: '目的论自然学说',
            content:
              '德语 **teleologische Naturlehre**。「目的论」（拉丁语 **teleologia**，源自古希腊语 **τέλος**「目的、终点」）一词由德国哲学家克里斯蒂安·沃尔夫在《理性哲学或逻辑学》（1728）第85节中首创。自亚里士多德《论天》（271a33）「自然从不徒劳行事」（**natura nihil facit frustra**）以来，十八世纪比较解剖学（「内部亦即解剖观察」**zergliedernde Beobachtung**）普遍以器官结构必有其功能目的作为生理学研究的导引原则。',
            aiModel: 'Gemini-4-Carbon',
          },
        ],
      },
    ],
  },
  {
    id: 'kant-idee-s2',
    roman: 'II',
    titleOriginal: 'Zweiter Satz',
    titleZh: '第二命题',
    aiModel: 'Gemini-4-Carbon',
    blocks: [
      {
        id: 'kant-idee-p05',
        type: 'paragraph',
        num: '§ 05',
        original:
          'Am Menschen (als dem einzigen vernünftigen Geschöpf auf Erden) sollten sich diejenigen Naturanlagen, die auf den Gebrauch seiner Vernunft abgezielt sind, nur in der Gattung, nicht aber im Individuum vollständig entwickeln.',
        zh: '**在人（作为大地上唯一有理性的受造物）身上，那些旨在运用其理性的自然禀赋，只应当在物种之中、而不应当在个体之中得到完全的发展。**',
      },
      {
        id: 'kant-idee-p06',
        type: 'paragraph',
        num: '§ 06',
        original:
          'Die Vernunft in einem Geschöpfe ist ein Vermögen, die Regeln und Absichten des Gebrauchs aller seiner Kräfte weit über den Naturinstinkt zu erweitern, und kennt keine Grenzen ihrer Entwürfe. Sie wirkt aber selbst nicht instinktmäßig, sondern bedarf Versuche, Übung und Unterricht, um von einer Stufe der Einsicht zur andern allmählich fortzuschreiten. Daher würde ein jeder Mensch unmäßig lange leben müssen, um zu lernen, wie er von allen seinen Naturanlagen einen vollständigen Gebrauch machen solle; oder, wenn die Natur seine Lebensfrist nur kurz angesetzt hat (wie es wirklich geschehen ist), so bedarf sie einer vielleicht unabsehlichen Reihe von Zeugungen, deren eine der andern ihre Aufklärung überliefert, um endlich ihre Keime in unserer Gattung zu derjenigen Stufe der Entwickelung zu treiben, welche ihrer Absicht vollständig angemessen ist. Und dieser Zeitpunkt muß wenigstens in der Idee des Menschen das Ziel seiner Bestrebungen sein, weil sonst die Naturanlagen größtenteils als vergeblich und zwecklos angesehen werden müßten; welches alle praktische Prinzipien aufheben, und dadurch die Natur, deren Weisheit in Beurteilung aller übrigen Anstalten sonst zum Grundsatze dienen muß, am Menschen allein eines kindischen Spiels verdächtig machen würde.',
        zh: '受造物身上的理性，是一种将运用其一切力量的规则与意图远远扩展到自然本能之外的能力，它的种种筹划不知有任何界限。然而，理性本身并不是凭本能起作用的，而是需要尝试、练习和传授，才能从一级见识逐渐迈向另一级见识。因此，每一个人若要学会如何对自己的全部自然禀赋作出完全的运用，就必须活得漫长无度；或者，既然自然只给他的寿限设定了短短一截（事实正是如此），自然便需要一长串或许一眼望不到尽头的世代繁衍，让每一代把自己的启蒙传授给下一代，以便最终将她在我们这一物种身上的萌芽推进到完全契合其意图的发展阶段。而这一时刻至少在人的理念中必须成为其努力的目标，否则大部分自然禀赋就不得不被视为徒劳而无目的的了；那将会取消一切实践原则，从而使自然——在评判其余一切安排时，自然的智慧原本都必须充当基本原则——唯独在人身上招致儿戏的嫌疑。',
      },
    ],
  },
  {
    id: 'kant-idee-s3',
    roman: 'III',
    titleOriginal: 'Dritter Satz',
    titleZh: '第三命题',
    aiModel: 'Gemini-4-Carbon',
    blocks: [
      {
        id: 'kant-idee-p07',
        type: 'paragraph',
        num: '§ 07',
        original:
          'Die Natur hat gewollt: daß der Mensch alles, was über die mechanische Anordnung seines tierischen Daseins geht, gänzlich aus sich selbst herausbringe, und keiner anderen Glückseligkeit, oder Vollkommenheit, teilhaftig werde, als die er sich selbst, frei von Instinkt, durch eigene Vernunft, verschafft hat.',
        zh: '**自然意欲如此：凡是超出其动物性生存机械安排的一切，人都要完全从自身之中创造出来，并且除了他摆脱本能、凭借自身理性为自己挣得的幸福或完善之外，不分享任何别的幸福或完善。**',
      },
      {
        id: 'kant-idee-p08',
        type: 'paragraph',
        num: '§ 08',
        original:
          'Die Natur tut nämlich nichts überflüssig, und ist im Gebrauche der Mittel zu ihren Zwecken nicht verschwenderisch. Da sie dem Menschen Vernunft und darauf sich gründende Freiheit des Willens gab: so war das schon eine klare Anzeige ihrer Absicht in Ansehung seiner Ausstattung. Er sollte nämlich nun nicht durch Instinkt geleitet, oder durch anerschaffene Kenntnis versorgt und unterrichtet sein; er sollte vielmehr alles aus sich selbst herausbringen. Die Erfindung seiner Nahrungsmittel, seiner Bedeckung, seiner äußeren Sicherheit und Verteidigung (wozu sie ihm weder die Hörner des Stiers, noch die Klauen des Löwen, noch das Gebiß des Hundes, sondern bloß Hände gab), alle Ergötzlichkeit, die das Leben angenehm machen kann, selbst seine Einsicht und Klugheit, und so gar die Gutartigkeit seines Willens, sollten gänzlich sein eigen Werk sein. Sie scheint sich hier in ihrer größten Sparsamkeit selbst gefallen zu haben, und ihre tierische Ausstattung so knapp, so genau auf das höchste Bedürfnis einer anfänglichen Existenz abgemessen zu haben, als wollte sie: der Mensch sollte, wenn er sich aus der größten Rohigkeit dereinst zur größten Geschicklichkeit, innerer Vollkommenheit der Denkungsart, und (so viel es auf Erden möglich ist) dadurch zur Glückseligkeit empor gearbeitet haben würde, hievon das Verdienst ganz allein haben, und es sich selbst nur verdanken dürfen; gleich als habe sie es mehr auf seine vernünftige Selbstschätzung, als auf ein Wohlbefinden angelegt. Denn in diesem Gange der menschlichen Angelegenheit ist ein ganzes Heer von Mühseligkeiten, die den Menschen erwarten. Es scheint aber der Natur darum gar nicht zu tun gewesen zu sein, daß er wohl lebe; sondern, daß er sich so weit hervorarbeite, um sich, durch sein Verhalten, des Lebens und des Wohlbefindens würdig zu machen. Befremdend bleibt es immer hiebei: daß die ältern Generationen nur scheinen um der späteren willen ihr mühseliges Geschäft zu treiben, um nämlich diesen eine Stufe zu bereiten, von der diese das Bauwerk, welches die Natur zur Absicht hat, höher bringen könnten; und daß doch nur die spätesten das Glück haben sollen, in dem Gebäude zu wohnen, woran eine lange Reihe ihrer Vorfahren (zwar freilich ohne ihre Absicht) gearbeitet hatten, ohne doch selbst an dem Glück, das sie vorbereiteten, Anteil nehmen zu können. Allein so rätselhaft dieses auch ist, so notwendig ist es doch zugleich, wenn man einmal annimmt: eine Tiergattung soll Vernunft haben, und als Klasse vernünftiger Wesen, die insgesamt sterben, deren Gattung aber unsterblich ist, dennoch zu einer Vollständigkeit der Entwickelung ihrer Anlagen gelangen.',
        zh: '因为自然不做任何多余的事，在运用达成自身目的的手段上也绝不挥霍。既然自然赋予了人以理性以及建立在理性之上的意志自由，这本身就已清楚表明了她在人的禀赋配备上所抱的意图。也就是说，人如今不应当受本能引导，也不应当靠与生俱来的知识获得供养和教诲；相反，他应当把一切都从自身之中创造出来。他的食物、衣物、外部安全与防卫手段的发明（为此自然既没有给他公牛的角，也没有给他狮子的爪，更没有给他犬类的利齿，而只给了他双手），一切能使生活变得惬意的欢娱，甚至他的见识与明智，乃至他意志的善良品性，都应当彻头彻尾是他自己的作品。在这里，自然似乎颇为自得于她极度的节俭，把人身上的动物性装备裁剪得如此紧巴巴、如此精确地仅够维持初始生存的最低急需，仿佛她意欲的是：一旦人有朝一日从最严重的粗野状态凭自己的努力攀升至最高的技艺、思维方式的内在完善，并（在尘世可能的范围内）借此攀升至幸福之境，这一功劳应当完全归于他自己，他也只须感激他自己；就好像自然的着眼点更多在于他合乎理性的自尊，而不在于某种安适感。因为在这一人间事务的进程中，正有整整一大群艰辛困苦等待着人。然而，自然所关心的似乎根本不是让人过得安逸，而是让人凭自己的努力奋斗到如此地步，借自己的行为配得上生命与安适。这当中始终令人感到奇异的是：较早的世代似乎只是为了较晚的世代才操持着自己艰辛的劳作，亦即为了给后者预备一级台阶，好让后者能从这级台阶把自然意在建成的殿堂筑得更高；而且唯有最晚近的世代才有幸住进这幢大厦，尽管一长串先辈（固然并非出于他们自己的意图）曾为之辛勤劳作，自己却无缘分享他们所预备的幸福。不过，这事纵使如此令人费解，一旦假定某一个动物物种应当拥有理性，并且作为一类个体终有一死而物种却永垂不朽的理性存在者，仍然要达到其禀赋的完全发展，那么这同时又是必然的。',
      },
    ],
  },
  {
    id: 'kant-idee-s4',
    roman: 'IV',
    titleOriginal: 'Vierter Satz',
    titleZh: '第四命题',
    aiModel: 'Gemini-4-Carbon',
    blocks: [
      {
        id: 'kant-idee-p09',
        type: 'paragraph',
        num: '§ 09',
        original:
          'Das Mittel, dessen sich die Natur bedient, die Entwickelung aller ihrer Anlagen zu Stande zu bringen, ist der Antagonism derselben in der Gesellschaft, so fern dieser doch am Ende die Ursache einer gesetzmäßigen Ordnung derselben wird.',
        zh: '**自然用来促成人类一切禀赋得到发展的手段，就是人类在社会中的对抗，只要这种对抗终归会成为社会合法秩序的原因。**',
      },
      {
        id: 'kant-idee-p10',
        type: 'paragraph',
        num: '§ 10',
        original:
          'Ich verstehe hier unter dem Antagonism die ungesellige Geselligkeit der Menschen; d. i. den Hang derselben, in Gesellschaft zu treten, der doch mit einem durchgängigen Widerstande, welcher diese Gesellschaft beständig zu trennen droht, verbunden ist. Hiezu liegt die Anlage offenbar in der menschlichen Natur. Der Mensch hat eine Neigung, sich zu vergesellschaften; weil er in einem solchen Zustande sich mehr als Mensch, d. i. die Entwickelung seiner Naturanlagen, fühlt. Er hat aber auch einen großen Hang, sich zu vereinzelnen (isolieren); weil er in sich zugleich die ungesellige Eigenschaft antrifft, alles bloß nach seinem Sinne richten zu wollen, und daher allerwärts Widerstand erwartet, so wie er von sich selbst weiß, daß er seiner Seits zum Widerstande gegen andere geneigt ist. Dieser Widerstand ist es nun, welcher alle Kräfte des Menschen erweckt, ihn dahin bringt, seinen Hang zur Faulheit zu überwinden, und, getrieben durch Ehrsucht, Herrschsucht oder Habsucht, sich einen Rang unter seinen Mitgenossen zu verschaffen, die er nicht wohl leiden, von denen er aber auch nicht lassen kann. Da geschehen nun die ersten wahren Schritte aus der Rohigkeit zur Kultur, die eigentlich in dem gesellschaftlichen Wert des Menschen besteht; da werden alle Talente nach und nach entwickelt, der Geschmack gebildet, und selbst durch fortgesetzte Aufklärung der Anfang zur Gründung einer Denkungsart gemacht, welche die grobe Naturanlage zur sittlichen Unterscheidung mit der Zeit in bestimmte praktische Prinzipien, und so eine pathologisch-abgedrungene Zusammenstimmung zu einer Gesellschaft endlich in ein moralisches Ganze verwandeln kann. Ohne jene, an sich zwar eben nicht liebenswürdige, Eigenschaften der Ungeselligkeit, woraus der Widerstand entspringt, den jeder bei seinen selbstsüchtigen Anmaßungen notwendig antreffen muß, würden in einem arkadischen Schäferleben, bei vollkommener Eintracht, Genügsamkeit und Wechselliebe, alle Talente auf ewig in ihren Keimen verborgen bleiben: die Menschen, gutartig wie die Schafe die sie weiden, würden ihrem Dasein kaum einen größeren Wert verschaffen, als dieses ihr Hausvieh hat; sie würden das Leere der Schöpfung in Ansehung ihres Zwecks, als vernünftige Natur, nicht ausfüllen. Dank sei also der Natur für die Unvertragsamkeit, für die mißgünstig wetteifernde Eitelkeit, für die nicht zu befriedigende Begierde zum Haben, oder auch zum Herrschen! Ohne sie würden alle vortreffliche Naturanlagen in der Menschheit ewig unentwickelt schlummern. Der Mensch will Eintracht; aber die Natur weiß besser, was für seine Gattung gut ist: sie will Zwietracht. Er will gemächlich und vergnügt leben; die Natur will aber, er soll aus der Lässigkeit und untätigen Genügsamkeit hinaus, sich in Arbeit und Mühseligkeiten stürzen, um dagegen auch Mittel auszufinden, sich klüglich wiederum aus den letztern heraus zu ziehen. Die natürlichen Triebfedern dazu, die Quellen der Ungeselligkeit und des durchgängigen Widerstandes, woraus so viele Übel entspringen, die aber doch auch wieder zur neuen Anspannung der Kräfte, mithin zu mehrerer Entwickelung der Naturanlagen antreiben, verraten also wohl die Anordnung eines weisen Schöpfers; und nicht etwa die Hand eines bösartigen Geistes, der in seine herrliche Anstalt gepfuscht oder sie neidischer Weise verderbt habe.',
        zh: '我在这里所谓的对抗，是指人类的[非社会的社会性]{#g-kant-idee-05}；亦即人类步入社会的倾向，可是这种倾向却伴随着一种无处不在、时刻威胁要使这一社会分崩离析的抵触。这种禀赋显然就植根于人性之中。人有一种结群合社的倾向，因为在这种状态中，他更深切地感到自己是人，亦即感到自己自然禀赋的发展。但人也有一种强烈的孤立（独处）倾向，因为他在自身之中同时遇到一种非社会的特性，想要完全按照自己的心意去摆布一切，因而处处预料会遇到抵触，正如他深知自己这一方也同样倾向于抵触他人。恰恰正是这种抵触，唤醒了人的一切力量，促使他克服自己的懒惰倾向，并在荣誉欲、支配欲或占有欲的驱使下，在自己那些既难以容忍、却又离不开的同伴中间为自己争得一席之地。于是，人类便迈出了从粗野走向文化的最初真正步伐，而文化本来就在于人的社会价值；于是，一切才能逐渐得到发展，鉴赏力得以养成，甚至通过持续不断的启蒙，开始确立起一种思维方式，它随着时间的推移能够把辨别道德的粗糙自然禀赋转化为确定的实践原则，从而把一种[感性被动上迫不得已凑成的社会一致]{#g-kant-idee-06}最终转化为一个**道德的整体**。倘若没有非社会性的那些本身固然并不讨人喜欢的特性——每个人在其自私僭越中必然遭遇的抵触正由此产生——那么在一种圆满和睦、知足常乐、彼此相爱的[阿卡迪亚式的牧歌生活]{#g-kant-idee-07}之中，一切才能都将永远隐匿在萌芽里：人们温顺得就像他们所放牧的羊群，几乎不会给自己的存在挣得比他们这群家畜更大的价值；就其作为理性自然的目的而言，他们便填补不了造物中的这一空白。因此，感谢自然赐予了这种不相容性，赐予了这种嫉妒好胜的虚荣心，赐予了这种永不满足的占有欲乃至支配欲吧！没有它们，人性之中一切卓越的自然禀赋都将永远得不到发展而沉睡下去。人想要和睦；但自然更清楚什么对人的物种有益：她想要不和。人想要安逸快活地度日；但自然却要他走出懈怠与无所作为的知足状态，投身于劳作与艰辛之中，以便反过来又想出种种办法，明智地再度从艰辛中脱身出来。促成这一切的自然动机——非社会性与普遍抵触的源泉，尽管从中滋生出如此众多的祸患，却又反过来鞭策人们重新绷紧力量，从而更充分地发展自然禀赋——因此分明透露出一位睿智造物主的安排，而绝非出自某个恶毒精灵之手，仿佛是他拙劣地搅乱了造物主宏伟的设施，或是出于嫉妒败坏了它。',
        glosses: [
          {
            id: 'g-kant-idee-05',
            anchor: '非社会的社会性',
            content:
              '德语 **ungesellige Geselligkeit**，系康德铸造的矛盾修辞术语。这一概念在近代自然法传统内部同时转化了对立的两脉学说：一脉是格劳秀斯《战争与和平法》（1625）导论提出的「社交欲求」（**appetitus societatis**）与普芬道夫《自然法与国际法》（1672）作为自然法根基的「社会性」（**socialitas**）；另一脉则是霍布斯《论公民》（1642）对自然状态相互敌对与虚荣竞争的剖析，以及曼德维尔《蜜蜂的寓言》（1714）「私恶即公利」与卢梭《论人类不平等的起源和基础》（1755）关于社会化激起「自尊心」（**amour-propre**）的论述。下文罗列的「荣誉欲、支配欲或占有欲」（**Ehrsucht, Herrschsucht oder Habsucht**）亦构成康德人类学中三大核心情欲。',
            aiModel: 'Gemini-4-Carbon',
          },
          {
            id: 'g-kant-idee-06',
            anchor: '感性被动上迫不得已凑成的社会一致',
            content:
              '原文作 **eine pathologisch-abgedrungene Zusammenstimmung zu einer Gesellschaft**。在康德实践哲学中，**pathologisch** 并非现代医学所谓「病态的」，而是严格保留古希腊语词根 **πάθος**（**pathos**，感性受动、情念、爱好）的哲学原义，与纯粹实践理性的道德自律相对，指行为或结合是受恐惧、匮乏、利害算计等感性自然冲动驱迫而成的。',
            aiModel: 'Gemini-4-Carbon',
          },
          {
            id: 'g-kant-idee-07',
            anchor: '阿卡迪亚式的牧歌生活',
            content:
              '德语 **arkadisches Schäferleben**。阿卡迪亚（Arcadia）原为古希腊伯罗奔尼撒半岛中部群山环抱的高原牧区；自古罗马诗人维吉尔《牧歌集》与文艺复兴时期意大利诗人桑纳扎罗长篇田园诗文《阿卡迪亚》（1504）直至十八世纪瑞士德语诗人盖斯纳的《田园牧歌》（1756），阿卡迪亚在欧洲文学中一直是远离城市纷争、与世无争的黄金时代牧人乐土象征。',
            aiModel: 'Gemini-4-Carbon',
          },
        ],
      },
    ],
  },
  {
    id: 'kant-idee-s5',
    roman: 'V',
    titleOriginal: 'Fünfter Satz',
    titleZh: '第五命题',
    aiModel: 'Gemini-4-Carbon',
    blocks: [
      {
        id: 'kant-idee-p11',
        type: 'paragraph',
        num: '§ 11',
        original:
          'Das größte Problem für die Menschengattung, zu dessen Auflösung die Natur ihn zwingt, ist die Erreichung einer allgemein das Recht verwaltenden bürgerlichen Gesellschaft.',
        zh: '**对于人类物种来说，自然强迫他去解决的最大课题，就是建立一个普遍施行法权的公民社会。**',
      },
      {
        id: 'kant-idee-p12',
        type: 'paragraph',
        num: '§ 12',
        original:
          'Da nur in der Gesellschaft, und zwar derjenigen, die die größte Freiheit, mithin einen durchgängigen Antagonism ihrer Glieder, und doch die genauste Bestimmung und Sicherung der Grenzen dieser Freiheit hat, damit sie mit der Freiheit anderer bestehen könne, – da nur in ihr die höchste Absicht der Natur, nämlich die Entwickelung aller ihrer Anlagen, in der Menschheit erreicht werden kann, die Natur auch will, daß sie diesen, so wie alle Zwecke ihrer Bestimmung, sich selbst verschaffen solle: so muß eine Gesellschaft, in welcher Freiheit unter äußeren Gesetzen im größtmöglichen Grade mit unwiderstehlicher Gewalt verbunden angetroffen wird, d. i. eine vollkommen gerechte bürgerliche Verfassung, die höchste Aufgabe der Natur für die Menschengattung sein; weil die Natur, nur vermittelst der Auflösung und Vollziehung derselben, ihre übrigen Absichten mit unserer Gattung erreichen kann. In diesen Zustand des Zwanges zu treten, zwingt den sonst für ungebundene Freiheit so sehr eingenommenen Menschen die Not; und zwar die größte unter allen, nämlich die, welche sich Menschen unter einander selbst zufügen, deren Neigungen es machen, daß sie in wilder Freiheit nicht lange neben einander bestehen können. Allein in einem solchen Gehege, als bürgerliche Vereinigung ist, tun eben dieselben Neigungen hernach die beste Würkung: so wie Bäume in einem Walde, eben dadurch daß ein jeder dem andern Luft und Sonne zu benehmen sucht, einander nötigen, beides über sich zu suchen, und dadurch einen schönen geraden Wuchs bekommen; statt daß die, welche in Freiheit und von einander abgesondert ihre Äste nach Wohlgefallen treiben, krüppelig, schief, und krumm wachsen. Alle Kultur und Kunst, welche die Menschheit zieret, die schönste gesellschaftliche Ordnung, sind Früchte der Ungeselligkeit, die durch sich selbst genötigt wird, sich zu disziplinieren, und so, durch abgedrungene Kunst, die Keime der Natur vollständig zu entwickeln.',
        zh: '既然唯有在社会中，而且恰恰是在这样一个社会中——它拥有最大的自由，从而其成员之间存在普遍的对抗，却又对这种自由的界限作出最精确的规定与保障，使之能与他人的自由并存——自然的最高意图，即在人类身上发展其全部禀赋，才能够达成，而自然又意欲人类像实现其使命的一切目的那样凭自己去挣得这一目的：那么，一个使外部法律之下的自由在最大可能程度上与不可抗拒的权力结合在一起的社会，亦即一部**完全正义的公民宪政**，就必定是自然为人类物种设定的最高课题；因为唯有借着这一课题的解决与付诸实施，自然才能达成她对我们这一物种所怀的其余意图。强迫原本如此迷恋无拘无束自由的人步入这种强制状态的，乃是困厄；而且是一切困厄当中最大的困厄，即人们彼此加诸对方的那种困厄——人类的种种爱好使得他们在野蛮的自由中根本无法长久比邻共存。然而，一旦进入公民联合体这样一片围林之中，恰恰是同样这些爱好，随后却发挥出极佳的效果：正像森林里的树木，恰恰由于每一棵树都力图夺走另一棵树的空气与阳光，便迫使彼此都向高处去寻觅空气与阳光，由此长出挺拔秀美的身姿；反之，那些在自由中彼此隔绝、随心所欲伸展枝丫的树木，却长得矮小、歪斜而弯曲。装点人类的全部文化与艺术，最美好的社会秩序，都是非社会性结出的果实；非社会性受自身所迫而不得不规训自己，并借着这种迫不得已的技艺，使自然的萌芽得到完全的发展。',
      },
    ],
  },
  {
    id: 'kant-idee-s6',
    roman: 'VI',
    titleOriginal: 'Sechster Satz',
    titleZh: '第六命题',
    aiModel: 'Gemini-4-Carbon',
    blocks: [
      {
        id: 'kant-idee-p13',
        type: 'paragraph',
        num: '§ 13',
        original:
          'Dieses Problem ist zugleich das schwerste, und das, welches von der Menschengattung am spätesten aufgelöset wird.',
        zh: '**这一课题同时是最困难的课题，也是最晚才由人类物种加以解决的课题。**',
      },
      {
        id: 'kant-idee-p14',
        type: 'paragraph',
        num: '§ 14',
        original:
          'Die Schwierigkeit, welche auch die bloße Idee dieser Aufgabe schon vor Augen legt, ist diese: der Mensch ist ein Tier, das, wenn es unter andern seiner Gattung lebt, einen Herrn nötig hat. Denn er mißbraucht gewiß seine Freiheit in Ansehung anderer seinesgleichen; und, ob er gleich, als vernünftiges Geschöpf, ein Gesetz wünscht, welches der Freiheit aller Schranken setze: so verleitet ihn doch seine selbstsüchtige tierische Neigung, wo er darf, sich selbst auszunehmen. Er bedarf also einen Herrn, der ihm den eigenen Willen breche, und ihn nötige, einem allgemein-gültigen Willen, dabei jeder frei sein kann, zu gehorchen. Wo nimmt er aber diesen Herrn her? Nirgend anders als aus der Menschengattung. Aber dieser ist eben so wohl ein Tier, das einen Herrn nötig hat. Er mag es also anfangen, wie er will: so ist nicht abzusehen, wie er sich ein Oberhaupt der öffentlichen Gerechtigkeit verschaffen könne, das selbst gerecht sei; er mag dieses nun in einer einzelnen Person, oder in einer Gesellschaft vieler dazu auserlesenen Personen suchen. Denn jeder derselben wird immer seine Freiheit mißbrauchen, wenn er keinen über sich hat, der nach den Gesetzen über ihn Gewalt ausübt. Das höchste Oberhaupt soll aber gerecht für sich selbst, und doch ein Mensch sein. Diese Aufgabe ist daher die schwerste unter allen; ja ihre vollkommene Auflösung ist unmöglich: aus so krummem Holze, als woraus der Mensch gemacht ist, kann nichts ganz Gerades gezimmert werden. Nur die Annäherung zu dieser Idee ist uns von der Natur auferlegt. Daß sie auch diejenige sei, welche am spätesten ins Werk gerichtet wird, folgt überdem auch daraus: daß hiezu richtige Begriffe von der Natur einer möglichen Verfassung, große durch viel Weltläufe geübte Erfahrenheit, und, über das alles, ein zur Annehmung derselben vorbereiteter guter Wille erfordert wird; drei solche Stücke aber sich sehr schwer, und, wenn es geschieht, nur sehr spät, nach viel vergeblichen Versuchen, einmal zusammen finden können.',
        zh: '单是这一课题的理念就已摆在我们眼前的困难在于：人是一种一旦生活在同类中间，就需要一位**主人**的动物。因为他必定会对其他同类滥用自己的自由；尽管作为理性受造物，他渴望有一条法律来为一切人的自由划定界限，可是他自私的动物性爱好却诱使他在有机可乘之处把自己排除在外。因此，他需要一位主人来折服他的私意，强迫他服从一个能使人人皆得自由的普遍有效意志。可是，他从哪里去觅得这位主人呢？除了从人类物种当中，别无他处可寻。然而，这位主人同样也是一种需要有一位主人的动物。所以，不管人怎样着手去做，都看不出他如何能为自己觅得一位**自身便是正义的**公共正义元首——无论他是在单独一个人身上，还是在由许多为此精选出来的人所组成的团体中去寻觅。因为其中每一个人只要头上没有别人依法对他行使权力，就总会滥用自己的自由。可是最高元首却应当**自身**便是正义的，同时又是一个**人**。因此，这一课题是一切课题当中最困难的；甚至它的彻底解决是不可能的：用造就人的[如此弯曲的木料]{#g-kant-idee-08}，是无法凿出任何笔直的东西来的。自然赋予我们的任务，只是向这一理念不断趋近而已。况且这一课题之所以最晚才能付诸实施，还源于以下事实：它要求对一种可能宪政的性质怀有正确的概念，要求历经许多世事磨炼而成的丰富阅历，并且在这一切之上，还要求具备准备接受这一宪政的善良意志；而这三样东西极难凑在一起，即便凑在一起，也只能是在经历无数徒劳尝试之后很晚才发生的事。',
        glosses: [
          {
            id: 'g-kant-idee-08',
            anchor: '如此弯曲的木料',
            content:
              '原文作 **aus so krummem Holze, als woraus der Mensch gemacht ist, kann nichts ganz Gerades gezimmert werden**。其神学原型可追溯至奥古斯丁与马丁·路德《罗马书讲义》（1515—1516）对堕落人性「向自身弯曲」（拉丁语 **homo incurvatus in se**）的界定；康德将其化用为木匠选材刨木的世俗比喻，后在《单纯理性限度内的宗教》（1793）第一篇中发展为关于人性「根本恶」的学说。',
            aiModel: 'Gemini-4-Carbon',
          },
        ],
      },
    ],
  },
  {
    id: 'kant-idee-s7',
    roman: 'VII',
    titleOriginal: 'Siebenter Satz',
    titleZh: '第七命题',
    aiModel: 'Gemini-4-Carbon',
    blocks: [
      {
        id: 'kant-idee-p15',
        type: 'paragraph',
        num: '§ 15',
        original:
          'Das Problem der Errichtung einer vollkommenen bürgerlichen Verfassung ist von dem Problem eines gesetzmäßigen äußeren Staatenverhältnisses abhängig, und kann ohne das letztere nicht aufgelöset werden.',
        zh: '**建立一部完善公民宪政的课题，有赖于国家间合法外部关系的课题，不解决后者，前者便无从解决。**',
      },
      {
        id: 'kant-idee-p16',
        type: 'paragraph',
        num: '§ 16',
        original:
          'Was hilft’s, an einer gesetzmäßigen bürgerlichen Verfassung unter einzelnen Menschen, d. i. an der Anordnung eines gemeinen Wesens, zu arbeiten? Dieselbe Ungeselligkeit, welche die Menschen hiezu nötigte, ist wieder die Ursache, daß ein jedes Gemeinewesen in äußerem Verhältnisse, d. i. als ein Staat in Beziehung auf Staaten, in ungebundener Freiheit steht, und folglich einer von dem andern eben die Übel erwarten muß, die die einzelnen Menschen drückten und sie zwangen, in einen gesetzmäßigen bürgerlichen Zustand zu treten. Die Natur hat also die Unvertragsamkeit der Menschen, selbst der großen Gesellschaften und Staatskörper dieser Art Geschöpfe, wieder zu einem Mittel gebraucht, um in dem unvermeidlichen Antagonism derselben einen Zustand der Ruhe und Sicherheit auszufinden; d. i. sie treibt, durch die Kriege, durch die überspannte und niemals nachlassende Zurüstung zu denselben, durch die Not, die dadurch endlich ein jeder Staat, selbst mitten im Frieden, innerlich fühlen muß, zu anfänglich unvollkommenen Versuchen, endlich aber, nach vielen Verwüstungen, Umkippungen, und selbst durchgängiger innerer Erschöpfung ihrer Kräfte, zu dem, was ihnen die Vernunft auch ohne so viel traurige Erfahrung hätte sagen können, nämlich: aus dem gesetzlosen Zustande der Wilden hinaus zu gehen, und in einen Völkerbund zu treten; wo jeder, auch der kleinste, Staat seine Sicherheit und Rechte, nicht von eigener Macht, oder eigener rechtlichen Beurteilung, sondern allein von diesem großen Völkerbunde (Foedus Amphictyonum), von einer vereinigten Macht, und von der Entscheidung nach Gesetzen des vereinigten Willens, erwarten könnte. So schwärmerisch diese Idee auch zu sein scheint, und als eine solche an einem Abbé von St. Pierre oder Rousseau verlacht worden (vielleicht, weil sie solche in der Ausführung zu nahe glaubten): so ist es doch der unvermeidliche Ausgang der Not, worein sich Menschen einander versetzen, die die Staaten zu eben der Entschließung (so schwer es ihnen auch eingeht) zwingen muß, wozu der wilde Mensch eben so ungern gezwungen ward, nämlich: seine brutale Freiheit aufzugeben, und in einer gesetzmäßigen Verfassung Ruhe und Sicherheit zu suchen. – Alle Kriege sind demnach so viel Versuche (zwar nicht in der Absicht der Menschen, aber doch in der Absicht der Natur), neue Verhältnisse der Staaten zu Stande zu bringen, und durch Zerstörung, wenigstens Zerstückelung aller, neue Körper zu bilden, die sich aber wieder, entweder in sich selbst oder neben einander, nicht erhalten können, und daher neue ähnliche Revolutionen erleiden müssen; bis endlich einmal, teils durch die bestmögliche Anordnung der bürgerlichen Verfassung innerlich, teils durch eine gemeinschaftliche Verabredung und Gesetzgebung äußerlich, ein Zustand errichtet wird, der, einem bürgerlichen gemeinen Wesen ähnlich, so wie ein Automat sich selbst erhalten kann.',
        zh: '致力于在单个的人之间建立一部合法的公民宪政，亦即安排好一个共同体，那又有什么用呢？迫使人们走到这一步的那同一种非社会性，转而又成了每一个共同体在外部关系中——亦即作为一个国家在与其他国家的关系中——处于无拘无束自由状态的原因；因此，一国必定要预料从另一国那里遭受当初压迫单个的人并强迫他们步入合法公民状态的同样那些祸患。于是，自然便再一次把人类的不相容性——甚至这类受造物所组成的大型社会与国家共同体的不相容性——当作一种手段，以便在它们不可避免的对抗之中探寻出一种安宁与安全的状态；也就是说，自然通过战争，通过为战争所作的过度紧张且永不松懈的军备，通过每个国家即便在和平时期也终归要在内部由此感受到的困厄，起初驱使各国作出种种不完善的尝试，最终却在经历无数荒废、倾覆乃至其内部力量全面枯竭之后，驱使它们走向理性哪怕无须如此众多惨痛经验也本可以告诉它们的那条道路，那就是：走出野蛮人的无法状态，步入一个**国际联盟**；在那里，每一个国家，哪怕是最弱小的国家，都能够指望自己的安全与权利不再仰赖自身的强力或自身的法权裁断，而是唯独仰赖这个伟大的国际联盟（[近邻同盟]{#g-kant-idee-09}），仰赖一种联合起来的权力，以及依据联合意志之法律所作出的裁决。这一理念不管看起来多么近乎狂想，并且曾作为狂想在[圣皮埃尔神父或卢梭]{#g-kant-idee-10}身上遭到嘲笑（或许是因为他们以为它的实现近在眼前），然而人们彼此把对方推入其中的那种困厄，其不可避免的出路终归必定会迫使各国下定同样的决断（无论各国多么难以咽下这口气），正如当初野蛮人同样极不情愿地被迫下定决断那样：放弃自己粗暴的自由，到一种合法的宪政中去寻求安宁与安全。因此，一切战争都是旨在建立新的国家关系的种种尝试（固然并非出于人类的意图，却是出于自然的意图），旨在通过毁灭、至少通过肢解旧有国家来组建新的国家共同体；但这些新的共同体要么在自身内部、要么在彼此并立中又无法维持下去，因而不得不遭受新的类似剧变；直到终有一天，一方面在内部通过对公民宪政尽可能完善的安排，另一方面在外部通过共同的约定与立法，建立起一种类似公民共同体、能够像自动机那样自我维持的状态。',
        glosses: [
          {
            id: 'g-kant-idee-09',
            anchor: '近邻同盟',
            content:
              '原文括号内注拉丁语 **Foedus Amphictyonum**（源自古希腊语 **Ἀμφικτυονία**，原义为「圣地周邻居民同盟」）。指古希腊围绕温泉关安忒拉的德墨忒耳圣地及德尔斐阿波罗神庙结成的十二部族宗教政治同盟，其同盟议事会负责维护神庙安全、约束成员邦战时行为（如禁止切断同盟城邦水源或彻底毁城）并裁决违约争端。十八世纪欧洲国际法文献常以德尔斐近邻同盟作为主权国家邦联（**Völkerbund**）的古典范型。',
            aiModel: 'Gemini-4-Carbon',
          },
          {
            id: 'g-kant-idee-10',
            anchor: '圣皮埃尔神父或卢梭',
            content:
              '圣皮埃尔神父夏尔-伊雷内·卡斯特尔（Charles-Irénée Castel, Abbé de Saint-Pierre，1658—1743）曾作为法国使团随员出席乌得勒支和会，于1713至1717年间发表三卷本《使欧洲实现永久和平的方案》，倡议欧洲各国君主缔结永久同盟、设立常设仲裁元老院并组建联合部队制裁违约者。卢梭受托整理其遗稿，于1761年出版《圣皮埃尔神父永久和平方案撮要》，另撰《对永久和平方案的评判》（1782年身后刊行）剖析君主专制野心使该方案在现实中沦为笑柄的原因。腓特烈二世亦曾在1742年4月致伏尔泰信中讥讽圣皮埃尔的方案「极为可行，只差欧洲各国同意以及诸如此类的几件小事」。',
            aiModel: 'Gemini-4-Carbon',
          },
        ],
      },
      {
        id: 'kant-idee-p17',
        type: 'paragraph',
        num: '§ 17',
        original:
          'Ob man es nun von einem epikurischen Zusammenlauf wirkender Ursachen erwarten solle, daß die Staaten, so wie die kleinen Stäubchen der Materie, durch ihren ungefähren Zusammenstoß allerlei Bildungen versuchen, die durch neuen Anstoß wieder zerstört werden, bis endlich einmal von ungefähr eine solche Bildung gelingt, die sich in ihrer Form erhalten kann (ein Glückszufall, der sich wohl schwerlich jemals zutragen wird!); oder ob man vielmehr annehmen solle, die Natur verfolge hier einen regelmäßigen Gang, unsere Gattung von der unteren Stufe der Tierheit an allmählich bis zur höchsten Stufe der Menschheit, und zwar durch eigene obzwar dem Menschen abgedrungene Kunst, zu führen, und entwickele in dieser scheinbarlich wilden Anordnung ganz regelmäßig jene ursprüngliche Anlagen; oder ob man lieber will, daß aus allen diesen Wirkungen und Gegenwirkungen der Menschen im großen überall nichts, wenigstens nichts Kluges herauskomme, daß es bleiben werde, wie es von jeher gewesen ist, und man daher nicht voraus sagen könne, ob nicht die Zwietracht, die unserer Gattung so natürlich ist, am Ende für uns eine Hölle von Übeln, in einem noch so gesitteten Zustande vorbereite, indem sie vielleicht diesen Zustand selbst und alle bisherigen Fortschritte in der Kultur durch barbarische Verwüstung wieder vernichten werde (ein Schicksal, wofür man unter der Regierung des blinden Ungefährs nicht stehen kann, mit welcher gesetzlose Freiheit in der Tat einerlei ist, wenn man ihr nicht einen in geheim an Weisheit geknüpften Leitfaden der Natur unterlegt!)? das läuft ungefähr auf die Frage hinaus: ob es wohl vernünftig sei, Zweckmäßigkeit der Naturanstalt in Teilen und doch Zwecklosigkeit im Ganzen anzunehmen?',
        zh: '那么，我们究竟应当指望通过某种[伊壁鸠鲁式的动力因凑合]{#g-kant-idee-11}，让各个国家就像物质的微小尘粒那样，借偶然碰撞尝试形形色色的组合形态，又因新的撞击而再度毁坏，直到终有一次碰巧侥幸形成某种能够维持自身形式的构造（这种侥幸之事恐怕永远也难得发生！）？还是毋宁应当假定，自然在这里遵循着一条有规律的进程，通过人自己的、纵使是迫不得已而为之的技艺，将我们这一物种从动物性的低级阶段一步步引向人性的最高阶段，并在这表面看似杂乱无章的安排中极有规律地发展着那些本原禀赋？抑或人们宁肯认为，从人类宏观上的这一切作用与反作用当中根本产生不出任何结果，至少产生不出任何明智的结果，一切都将一如既往，因而谁也无法预言，对我们这一物种来说如此天经地义的不和，到头来会不会即便在多么文明开化的状态中也给我们预备下一座祸患的地狱，或许通过野蛮的蹂躏把这一文明状态本身连同迄今在文化上取得的一切进步再度毁灭殆尽（在盲目偶然性的统治之下，谁也担保不了不会遭遇这样的厄运；而倘若不在无法的自由底下垫上一条暗中系于智慧的自然引导线，无法的自由事实上就同盲目的偶然性毫无二致！）？这一切归结起来，大致就在于这样一个问题：假定自然安排在局部上具有合目的性，而在总体上却毫无目的，这究竟合不合乎理性？',
        glosses: [
          {
            id: 'g-kant-idee-11',
            anchor: '伊壁鸠鲁式的动力因凑合',
            content:
              '原文作 **von einem epikurischen Zusammenlauf wirkender Ursachen**（对应拉丁哲学用语 **concursus fortuitus atomorum**「原子的偶然聚散」）。古希腊哲学家伊壁鸠鲁（前341—前270）与古罗马诗人卢克莱修在《物性论》第二、五卷中否定神意创世与自然目的论，主张宇宙万物仅由无数不可分的微小原子（「物质的微小尘粒」）在虚空中下落、偏斜、随机碰撞与纠结而成。',
            aiModel: 'Gemini-4-Carbon',
          },
        ],
      },
      {
        id: 'kant-idee-p18',
        type: 'paragraph',
        num: '§ 18',
        original:
          'Was also der zwecklose Zustand der Wilden tat, daß er nämlich alle Naturanlagen in unserer Gattung zurück hielt, aber endlich durch die Übel, worin er diese versetzte, sie nötigte, aus diesem Zustande hinaus und in eine bürgerliche Verfassung zu treten, in welcher alle jene Keime entwickelt werden können: das tut auch die barbarische Freiheit der schon gestifteten Staaten, nämlich: daß durch die Verwendung aller Kräfte der gemeinen Wesen auf Rüstungen gegen einander, durch die Verwüstungen die der Krieg anrichtet, noch mehr aber durch die Notwendigkeit, sich beständig in Bereitschaft dazu zu erhalten, zwar die völlige Entwickelung der Naturanlagen in ihrem Fortgange gehemmet wird, dagegen aber auch die Übel, die daraus entspringen, unsere Gattung nötigen, zu dem an sich heilsamen Widerstande vieler Staaten neben einander, der aus ihrer Freiheit entspringt, ein Gesetz des Gleichgewichts auszufinden, und eine vereinigte Gewalt, die demselben Nachdruck gibt, mithin einen weltbürgerlichen Zustand der öffentlichen Staatssicherheit einzuführen; der nicht ohne alle Gefahr sei, damit die Kräfte der Menschheit nicht einschlafen, aber doch auch nicht ohne ein Prinzip der Gleichheit ihrer wechselseitigen Wirkung und Gegenwirkung, damit sie einander nicht zerstören. Ehe dieser letzte Schritt (nämlich die Staatenverbindung) geschehen, also fast nur auf der Hälfte ihrer Ausbildung, erduldet die menschliche Natur die härtesten Übel, unter dem betrüglichen Anschein äußerer Wohlfahrt; und Rousseau hatte so Unrecht nicht, wenn er den Zustand der Wilden vorzog, so bald man nämlich diese letzte Stufe, die unsere Gattung noch zu ersteigen hat, wegläßt. Wir sind im hohen Grade durch Kunst und Wissenschaft kultiviert. Wir sind zivilisiert, bis zum Überlästigen, zu allerlei gesellschaftlicher Artigkeit und Anständigkeit. Aber, uns für schon moralisiert zu halten, daran fehlt noch sehr viel. Denn die Idee der Moralität gehört noch zur Kultur; der Gebrauch dieser Idee aber, welcher nur auf das Sittenähnliche in der Ehrliebe und der äußeren Anständigkeit hinausläuft, macht bloß die Zivilisierung aus. So lange aber Staaten alle ihre Kräfte auf ihre eiteln und gewaltsamen Erweiterungsabsichten verwenden, und so die langsame Bemühung der inneren Bildung der Denkungsart ihrer Bürger unaufhörlich hemmen, ihnen selbst auch alle Unterstützung in dieser Absicht entziehen, ist nichts von dieser Art zu erwarten; weil dazu eine lange innere Bearbeitung jedes gemeinen Wesens zur Bildung seiner Bürger erfodert wird. Alles Gute aber, das nicht auf moralisch-gute Gesinnung gepfropft ist, ist nichts als lauter Schein und schimmerndes Elend. In diesem Zustande wird wohl das menschliche Geschlecht verbleiben, bis es sich, auf die Art wie ich gesagt habe, aus dem chaotischen Zustande seiner Staatsverhältnisse herausgearbeitet haben wird.',
        zh: '因此，野蛮人的无目的状态当初所起的作用——即它先是遏制了我们这一物种身上的一切自然禀赋，最终却借着使人类陷于其中的种种祸患，迫使他们走出这种状态，步入一部能使所有那些萌芽得到发展的公民宪政——已然建立的各个国家所享有的野蛮自由，也同样起着这样的作用：由于各个共同体把全部力量耗费在彼此针对的军备上，由于战争造成的浩劫，更由于必须时刻保持战备状态，自然禀赋的完全发展固然在其进程中受到了阻碍；但反过来，由此滋生的种种祸患也迫使我们这一物种，针对许多比邻国家源于自身自由、本身原本有益的相互抵触，探寻出一条**均衡法则**以及赋予该法则以效力的联合权力，从而确立起一种公共国家安全的**世界公民状态**——这一状态并非全无危险，以免人类的力量陷入沉睡，却也并非没有各方的相互作用与反作用保持均势的原则，以免他们彼此毁灭。在迈出这最后一步（亦即国家联合）之前，也就是在人性几乎才走完自身教养历程一半的时候，人性在外表繁荣的虚幻假象之下忍受着最深重的苦难；倘若抽掉我们这一物种尚待攀登的这最后一级台阶，卢梭宁肯偏爱野蛮人的状态，倒也并非那样没有道理。我们已经通过艺术与科学得到了高度的[**教化培养**]{#g-kant-idee-12}。我们在形形色色的社交礼貌与体面举止上，已经**文明化**到了令人腻烦的地步。可是，若要认为我们已经**道德化**了，那还差得很远。因为道德性的理念尚属于文化；而对这一理念的运用一旦仅仅归结为爱惜名誉与外在体面中那种貌似道德的东西，就只构成文明化而已。然而，只要各国仍把全部力量耗费在虚妄而暴力的扩张企图上，从而无休止地阻碍缓慢培育其公民内在思维方式的努力，甚至抽走原本可为此提供的一切支持，那就休想指望出现任何道德化的成果；因为这要求每一个共同体为教养自己的公民而经历漫长的内部锤炼。而一切并非嫁接在道德善良意念之上的善，都不过是纯粹的假象和金玉其外的苦难。在按我所说的方式从混乱不堪的国际关系状态中挣脱出来之前，人类恐怕还将一直滞留在这种状况之中。',
        glosses: [
          {
            id: 'g-kant-idee-12',
            anchor: '教化培养',
            content:
              '康德在此连续使用三个同构动词分词确立了德意志思想史的经典三分法：**kultiviert**（借艺术与科学养成技能与文化教养，即 **Kultur**）、**zivilisiert**（社交礼仪、体面风度与荣誉感上的外在文明化，即 **Zivilisierung**）与 **moralisiert**（以内在善良意念为准则的道德化，即 **Moralisierung**）。这一区分直接回应了卢梭在《论科学与艺术》（1750）中对现代欧洲礼俗文饰掩盖道德败坏的批判。',
            aiModel: 'Gemini-4-Carbon',
          },
        ],
      },
    ],
  },
  {
    id: 'kant-idee-s8',
    roman: 'VIII',
    titleOriginal: 'Achter Satz',
    titleZh: '第八命题',
    aiModel: 'Gemini-4-Carbon',
    blocks: [
      {
        id: 'kant-idee-p19',
        type: 'paragraph',
        num: '§ 19',
        original:
          'Man kann die Geschichte der Menschengattung im großen als die Vollziehung eines verborgenen Plans der Natur ansehen, um eine innerlich- und, zu diesem Zwecke, auch äußerlich-vollkommene Staatsverfassung zu Stande zu bringen, als den einzigen Zustand, in welchem sie alle ihre Anlagen in der Menschheit völlig entwickeln kann.',
        zh: '**人们可以从大处着眼，把人类物种的历史视为自然一项隐秘计划的实施，旨在促成一部对内完善、并且为此目的对外也完善的国家宪政，作为自然能够使人类身上的一切禀赋得到完全发展的唯一状态。**',
      },
      {
        id: 'kant-idee-p20',
        type: 'paragraph',
        num: '§ 20',
        original:
          'Der Satz ist eine Folgerung aus dem vorigen. Man sieht: die Philosophie könne auch ihren Chiliasmus haben; aber einen solchen, zu dessen Herbeiführung ihre Idee, obgleich nur sehr von weitem, selbst beförderlich werden kann, der also nichts weniger als schwärmerisch ist. Es kömmt nur darauf an, ob die Erfahrung etwas von einem solchen Gange der Naturabsicht entdecke. Ich sage: etwas weniges; denn dieser Kreislauf scheint so lange Zeit zu erfodern bis er sich schließt, daß man aus dem kleinen Teil, den die Menschheit in dieser Absicht zurückgelegt hat, nur eben so unsicher die Gestalt ihrer Bahn und das Verhältnis der Teile zum Ganzen bestimmen kann, als aus allen bisherigen Himmelsbeobachtungen den Lauf, den unsere Sonne samt dem ganzen Heere ihrer Trabanten im großen Fixsternensystem nimmt; obgleich doch, aus dem allgemeinen Grunde der systematischen Verfassung des Weltbaues, und aus dem wenigen was man beobachtet hat, zuverlässig genug, um auf die Wirklichkeit eines solchen Kreislaufes zu schließen. Indessen bringt es die menschliche Natur so mit sich: selbst in Ansehung der allerentferntesten Epoche, die unsere Gattung treffen soll, nicht gleichgültig zu sein, wenn sie nur mit Sicherheit erwartet werden kann. Vornehmlich kann es in unserem Falle um desto weniger geschehen, da es scheint, wir könnten durch unsere eigene vernünftige Veranstaltung diesen für unsere Nachkommen so erfreulichen Zeitpunkt schneller herbeiführen. Um deswillen werden uns selbst die schwachen Spuren der Annäherung desselben sehr wichtig. Jetzt sind die Staaten schon in einem so künstlichen Verhältnisse gegen einander, daß keiner in der inneren Kultur nachlassen kann, ohne gegen die andern an Macht und Einfluß zu verlieren; also ist, wo nicht der Fortschritt, dennoch die Erhaltung dieses Zwecks der Natur, selbst durch die ehrsüchtigen Absichten derselben ziemlich gesichert. Ferner: bürgerliche Freiheit kann jetzt auch nicht sehr wohl angetastet werden, ohne den Nachteil davon in allen Gewerben, vornehmlich dem Handel, dadurch aber auch die Abnahme der Kräfte des Staats im äußeren Verhältnisse, zu fühlen. Diese Freiheit geht aber allmählich weiter. Wenn man den Bürger hindert, seine Wohlfahrt auf alle ihm selbst beliebige Art, die nur mit der Freiheit anderer zusammen bestehen kann, zu suchen: so hemmet man die Lebhaftigkeit des durchgängigen Betriebes, und hiemit wiederum die Kräfte des Ganzen. Daher wird die persönliche Einschränkung in seinem Tun und Lassen immer mehr aufgehoben, die allgemeine Freiheit der Religion nachgegeben; und so entspringt allmählich, mit unterlaufendem Wahne und Grillen, Aufklärung, als ein großes Gut, welches das menschliche Geschlecht sogar von der selbstsüchtigen Vergrößerungsabsicht seiner Beherrscher ziehen muß, wenn sie nur ihren eigenen Vorteil verstehen. Diese Aufklärung aber, und mit ihr auch ein gewisser Herzensanteil, den der aufgeklärte Mensch am Guten, das er vollkommen begreift, zu nehmen nicht vermeiden kann, muß nach und nach bis zu den Thronen hinauf gehen, und selbst auf ihre Regierungsgrundsätze Einfluß haben. Obgleich z. B. unsere Weltregierer zu öffentlichen Erziehungsanstalten, und überhaupt zu allem was das Weltbeste betrifft, vor jetzt kein Geld übrig haben, weil alles auf den künftigen Krieg schon zum voraus verrechnet ist: so werden sie doch ihren eigenen Vorteil darin finden, die obzwar schwachen und langsamen eigenen Bemühungen ihres Volks in diesem Stücke wenigstens nicht zu hindern. Endlich: wird selbst der Krieg allmählich nicht allein ein so künstliches, im Ausgange von beiden Seiten so unsicheres, sondern auch durch die Nachwehen, die der Staat in einer immer anwachsenden Schuldenlast (einer neuen Erfindung) fühlt, deren Tilgung unabsehlich wird, ein so bedenkliches Unternehmen, dabei der Einfluß, den jede Staatserschütterung in unserem durch seine Gewerbe so sehr verketteten Weltteil auf alle andere Staaten tut, so merklich: daß sich diese durch ihre eigene Gefahr gedrungen, obgleich ohne gesetzliches Ansehen, zu Schiedsrichtern anbieten, und so alles von weitem zu einem künftigen großen Staatskörper anschicken, wovon die Vorwelt kein Beispiel aufzuzeigen hat. Obgleich dieser Staatskörper für itzt nur noch sehr im rohen Entwurfe dasteht, so fängt sich dennoch gleichsam schon ein Gefühl in allen Gliedern, deren jedem an der Erhaltung des Ganzen gelegen ist, an zu regen; und dieses gibt Hoffnung, daß, nach manchen Revolutionen der Umbildung, endlich das, was die Natur zur höchsten Absicht hat, ein allgemeiner weltbürgerlicher Zustand, als der Schoß, worin alle ursprüngliche Anlagen der Menschengattung entwickelt werden, dereinst einmal zu Stande kommen werde.',
        zh: '这一命题是从上一命题得出的推论。由此可见：哲学也可以有它自己的[千禧年主义]{#g-kant-idee-13}；不过，这是一种哲学的理念本身——纵使只是极其遥远地——便能有助于促其实现的千禧年主义，因而绝非狂想。问题只在于，经验是否显露出自然意图这一进程的任何蛛丝马迹。我说：显露出微乎其微的一点点；因为这一公转周期在闭合之前似乎需要如此漫长的时间，以致人们单凭人类在这一方向上已经走过的那一小段路程，去确定其轨道形状以及部分与整体的比例关系，其把握之渺茫，正如凭迄今为止的全部天象观测去确定[我们的太阳连同它的整支卫星大军在浩瀚恒星系中所循的轨道]{#g-kant-idee-14}一样；尽管如此，依据宇宙结构具有系统体制这一普遍理由，并结合已观测到的那一点点迹象，也已足够可靠地推断出这样一个公转周期的实在性了。不过，人性的本色就在于：哪怕事关我们这一物种即将迎来的最遥远纪元，只要能够确信其必将到来，人也决不会无动于衷。尤其在我们眼下的情形里就更不可能无动于衷了，因为看起来我们似乎能够借自己合乎理性的安排，使这个令我们后代如此欣喜的时刻更早到来。正因如此，哪怕是它正在趋近的微弱迹象，对我们也变得至关重要。如今各国彼此之间已经处在一种如此精巧牵制的关系之中，没有哪一国能够在内部文化上松懈下来，而不致相对于他国丧失实力与影响；因此，自然的这一目的纵使还谈不上稳步前进，至少其维持即便借各国野心勃勃的企图也已相当有保障了。此外，如今公民自由也无法轻易遭到侵犯，而不致在百业之中——尤其在商业之中——感受到由此带来的弊害，并进而感受到国家在对外关系中实力的衰退。而这种自由正在逐渐向更广处延伸。倘若阻碍公民以一切合乎自己心意、只要能与他人自由并存的方式去谋求自身福祉，就会抑制各行各业普遍经营的活力，并由此反过来削弱整体的力量。因此，对个人言行举止的束缚正越来越多地被废除，普遍的宗教自由得到退让与容许；于是，尽管其间夹杂着妄念与怪癖，**启蒙**却作为一项莫大的善逐渐产生出来，只要统治者懂得自身的利益所在，人类甚至能从统治者自私的扩张企图中汲取这一莫大的善。而这种启蒙，以及随之而来已启蒙的人对自己充分领悟的善所不免怀有的某种由衷关切，必定会一步步向上抵达王座，甚至对他们的施政原则产生影响。例如，尽管我们当今的世界统治者们眼下没有余钱去办公共教育机构以及一切关乎世界福祉的事业，因为一切款项都已预先拨算给未来的战争了；但他们终归会发现，至少不去阻碍本国人民在这方面纵使微弱而缓慢的自身努力，乃是符合他们自身利益的。最后，战争本身也渐渐不仅变成一桩如此复杂精巧、结局对双方都如此难测的事，而且由于国家在不断膨胀的债务重担（一项新近的发明）中所感受到的后遗症——债务的清偿变得遥遥无期——而变成一桩如此令人顾忌的冒险；与此同时，在我们这个通过工商业如此紧密交织在一起的大洲上，任何一个国家的动荡对所有其他国家产生的影响又是如此显著，以致这些国家受自身危机的逼迫，尽管并无法定权威，却纷纷自告奋勇充当调停仲裁者，从而在遥远的前景中为未来一个前古未曾有过先例的庞大国家共同体作好准备。尽管这个国家共同体目前还仅仅停留在极其粗糙的草图阶段，在一切成员身上却仿佛已经开始萌动着某种休戚与共的感觉，每一个成员都关切整体的存续；这就给人带来希望：在经历若干次改天换地的变革之后，自然奉为最高意图的东西——一种作为母腹孕育人类物种一切本原禀赋使之得到发展的**普遍的世界公民状态**——终有一天将会实现。',
        glosses: [
          {
            id: 'g-kant-idee-13',
            anchor: '千禧年主义',
            content:
              '德语 **Chiliasmus**（源自古希腊语 **χίλιοι**「一千」）。原为基督教末世论学说，据《启示录》第20章第1至6节预言基督再临时将在地上建立为期一千年的和平正义王国。康德在《宗教》与《学科之争》中区分「神学千禧年主义」（静候超自然神迹降临的宗教狂热 **Schwärmerei**）与「哲学千禧年主义」（以法权与世界公民联盟理念引导人类渐进改良历史）。',
            aiModel: 'Gemini-4-Carbon',
          },
          {
            id: 'g-kant-idee-14',
            anchor: '我们的太阳连同它的整支卫星大军在浩瀚恒星系中所循的轨道',
            content:
              '指本文写作前一年刚刚取得突破的天文学发现。康德早年在《自然通史和天体理论》（1755）中即从宇宙系统结构推想银河系恒星围绕共同中心运转；托比亚斯·迈耶（1760）与兰伯特《宇宙学书简》（1761）继而探讨恒星自行。1783年3月，英国天文学家威廉·赫歇尔向伦敦皇家学会提交《论太阳及太阳系的自行》（柏林科学院院士皮埃尔·普雷沃同年亦独立发表计算），首次依据观测到的多颗恒星自行数据，证实在银河恒星系中太阳正携众行星（「卫星大军」）朝武仙座方向运动。',
            aiModel: 'Gemini-4-Carbon',
          },
        ],
      },
    ],
  },
  {
    id: 'kant-idee-s9',
    roman: 'IX',
    titleOriginal: 'Neunter Satz',
    titleZh: '第九命题',
    aiModel: 'Gemini-4-Carbon',
    blocks: [
      {
        id: 'kant-idee-p21',
        type: 'paragraph',
        num: '§ 21',
        original:
          'Ein philosophischer Versuch, die allgemeine Weltgeschichte nach einem Plane der Natur, der auf die vollkommene bürgerliche Vereinigung in der Menschengattung abziele, zu bearbeiten, muß als möglich, und selbst für diese Naturabsicht beförderlich angesehen werden.',
        zh: '**按照一项旨在实现人类物种中完善公民联合的自然计划来编纂普遍世界历史的哲学尝试，必须被视为可能的，甚至被视为有助于促成这一自然意图的。**',
      },
      {
        id: 'kant-idee-p22',
        type: 'paragraph',
        num: '§ 22',
        original:
          'Es ist zwar ein befremdlicher und, dem Anscheine nach, ungereimter Anschlag, nach einer Idee, wie der Weltlauf gehen müßte, wenn er gewissen vernünftigen Zwecken angemessen sein sollte, eine Geschichte abfassen zu wollen; es scheint, in einer solchen Absicht könne nur ein Roman zu Stande kommen. Wenn man indessen annehmen darf: daß die Natur, selbst im Spiele der menschlichen Freiheit, nicht ohne Plan und Endabsicht verfahre, so könnte diese Idee doch wohl brauchbar werden; und, ob wir gleich zu kurzsichtig sind, den geheimen Mechanism ihrer Veranstaltung durchzuschauen, so dürfte diese Idee uns doch zum Leitfaden dienen, ein sonst planloses Aggregat menschlicher Handlungen, wenigstens im großen, als ein System darzustellen. Denn, wenn man von der griechischen Geschichte – als derjenigen, wodurch uns jede andere ältere oder gleichzeitige aufbehalten worden, wenigstens beglaubigt werden muß – anhebt; wenn man derselben Einfluß auf die Bildung und Mißbildung des Staatskörpers des römischen Volks, das den griechischen Staat verschlang, und des letzteren Einfluß auf die Barbaren, die jenen wiederum zerstörten, bis auf unsere Zeit verfolgt; dabei aber die Staatengeschichte anderer Völker, so wie deren Kenntnis durch eben diese aufgeklärten Nationen allmählich zu uns gelanget ist, episodisch hinzutut: so wird man einen regelmäßigen Gang der Verbesserung der Staatsverfassung in unserem Weltteile (der wahrscheinlicher Weise allen anderen dereinst Gesetze geben wird) entdecken. Indem man ferner allenthalben nur auf die bürgerliche Verfassung und deren Gesetze, und auf das Staatverhältnis Acht hat, in so fern beide durch das Gute, welches sie enthielten, eine Zeitlang dazu dienten, Völker (mit ihnen auch Künste und Wissenschaften) empor zu heben und zu verherrlichen, durch das Fehlerhafte aber, das ihnen anhing, sie wiederum zu stürzen, so doch, daß immer ein Keim der Aufklärung übrig blieb, der, durch jede Revolution mehr entwickelt, eine folgende noch höhere Stufe der Verbesserung vorbereitete: so wird sich, wie ich glaube, ein Leitfaden entdecken, der nicht bloß zur Erklärung des so verworrenen Spiels menschlicher Dinge, oder zur politischen Wahrsagerkunst künftiger Staatsveränderungen dienen kann (ein Nutzen, den man schon sonst aus der Geschichte der Menschen, wenn man sie gleich als unzusammenhängende Wirkung einer regellosen Freiheit ansah, gezogen hat!); sondern es wird (was man, ohne einen Naturplan vorauszusetzen, nicht mit Grunde hoffen kann) eine tröstende Aussicht in die Zukunft eröffnet werden, in welcher die Menschengattung in weiter Ferne vorgestellt wird, wie sie sich endlich doch zu dem Zustande empor arbeitet, in welchem alle Keime, die die Natur in sie legte, völlig können entwickelt und ihre Bestimmung hier auf Erden kann erfüllet werden. Eine solche Rechtfertigung der Natur – oder besser der Vorsehung – ist kein unwichtiger Bewegungsgrund, einen besonderen Gesichtspunkt der Weltbetrachtung zu wählen. Denn was hilft’s, die Herrlichkeit und Weisheit der Schöpfung im vernunftlosen Naturreiche zu preisen und der Betrachtung zu empfehlen: wenn der Teil des großen Schauplatzes der obersten Weisheit, der von allem diesen den Zweck enthält, – die Geschichte des menschlichen Geschlechts – ein unaufhörlicher Einwurf dagegen bleiben soll, dessen Anblick uns nötigt, unsere Augen von ihm mit Unwillen wegzuwenden, und, indem wir verzweifeln, jemals darin eine vollendete vernünftige Absicht anzutreffen, uns dahin bringt, sie nur in einer andern Welt zu hoffen?',
        zh: '想要按照一个关于世事进程若要契合某些理性目的便**应当**如何运行的理念去撰写一部历史，这诚然是一个奇特、表面看来甚至荒唐的打算；出于这样的意图，似乎只能写出一部小说来。然而，倘若可以假定自然即便在人类自由的博弈中也不是毫无计划与终极意图地行事的，那么这一理念却大可派上用场；尽管我们目光过于短浅，无法看透自然安排的隐秘机制，这一理念仍然可以充当我们的引导线，把原本毫无计划的人类行动堆积，至少从大处着眼呈现为一个**系统**。因为，只要人们从希腊历史——其他一切更古老或同时代的历史都是借着它才为我们保存下来，或者至少必须借着它来考信——入手；只要人们追踪它对吞并了希腊城邦的罗马民族国家共同体之形成与畸变所产生的影响，再追踪罗马对反过来摧毁它的蛮族所产生的影响，一路直至我们当今的时代；同时把其他民族的国家史，随着关于它们的知识借这些已启蒙民族之手逐渐传到我们这里，作为插曲附入其中：人们就会发现我们这个大洲（它很有可能终有一天要为所有其他大洲立法）在国家宪政改善上的一条有规律的进程。此外，只要人们处处只着眼于公民宪政及其法律，着眼于国家间的关系，考察这两者如何曾借其所包含的善，在一段时间里提升并荣耀了各个民族（连同艺术与科学），又如何因其所附带的弊病而使这些民族再度倾覆，但每一次倾覆却总有一粒启蒙的萌芽留存下来，经过每一次剧变而得到进一步发展，从而为下一个更高的改善阶段作好准备：那么我相信，人们就将发现一条引导线，它不仅可以用来解释错综纷乱的人间事务博弈，或者用来充当预测未来国家变迁的政治占卜术（即便以往人们把人类历史视为无规则自由所产生的不连贯结果，也早已从历史中汲取过这种用处了！），而且还将（这是不预设一项自然计划便无从有根据地期盼的）敞开一幅令人宽慰的未来远景，在遥远的前方展现出人类物种终归凭自己的努力奋斗到了这样一种状态：自然播入其中的一切萌芽都能得到完全的发展，人类在尘世大地上所肩负的使命也能得到实现。[为自然——或者不如说为天意——作出这样一番辩护]{#g-kant-idee-15}，乃是促使我们选择一种特殊视角来考察世界的一个绝非无足轻重的动机。因为，倘若至高智慧宏大舞台上恰恰包含这一切之目的的那一部分——**人类的历史**——竟要始终成为反对至高智慧的无休止反证，一看到它就迫使我们愤懑地把目光移开，并且在绝望于永远无法在其中遇到任何圆满理性意图之际，迫使我们只能到另一个世界里去指望这种意图，那么，赞美无理性自然界中造物的壮丽与智慧并劝人加以观照，又有什么用呢？',
        glosses: [
          {
            id: 'g-kant-idee-15',
            anchor: '为自然——或者不如说为天意——作出这样一番辩护',
            content:
              '原文作 **Eine solche Rechtfertigung der Natur – oder besser der Vorsehung**。此处「辩护」（**Rechtfertigung**）即莱布尼茨在《神正论》（**Essais de Théodicée**，1710，源自古希腊语 **θεός**「神」与 **δίκη**「正义、辩护」）中创制的哲学概念「神正论」的德语意译，旨在面对世间恶与苦难为造物主或天意的智慧与正义辩护；康德在此将其从宇宙论形而上学转向人类世俗宪政与历史进程。',
            aiModel: 'Gemini-4-Carbon',
          },
        ],
      },
      {
        id: 'kant-idee-p23',
        type: 'paragraph',
        num: '§ 23',
        original:
          'Daß ich mit dieser Idee einer Weltgeschichte, die gewissermaßen einen Leitfaden a priori hat, die Bearbeitung der eigentlichen bloß empirisch abgefaßten Historie verdrängen wollte: wäre Mißdeutung meiner Absicht; es ist nur ein Gedanke von dem, was ein philosophischer Kopf (der übrigens sehr geschichtskundig sein müßte) noch aus einem anderen Standpunkte versuchen könnte. Überdem muß die sonst rühmliche Umständlichkeit, mit der man jetzt die Geschichte seiner Zeit abfaßt, doch einen jeden natürlicher Weise auf die Bedenklichkeit bringen: wie es unsere späten Nachkommen anfangen werden, die Last von Geschichte, die wir ihnen nach einigen Jahrhunderten hinterlassen möchten, zu fassen. Ohne Zweifel werden sie die der ältesten Zeit, von der ihnen die Urkunden längst erloschen sein dürften, nur aus dem Gesichtspunkte dessen, was sie interessiert, nämlich desjenigen, was Völker und Regierungen in weltbürgerlicher Absicht geleistet oder geschadet haben, schätzen. Hierauf aber Rücksicht zu nehmen, imgleichen auf die Ehrbegierde der Staatsoberhäupter so wohl, als ihrer Diener, um sie auf das einzige Mittel zu richten, das ihr rühmliches Andenken auf die späteste Zeit bringen kann: das kann noch überdem einen kleinen Bewegungsgrund zum Versuche einer solchen philosophischen Geschichte abgeben.',
        zh: '倘若认为我想凭这个在某种程度上拥有一条[先天引导线]{#g-kant-idee-16}的世界历史理念，去排挤真正纯粹凭经验编纂的实证史学研究，那就是误解我的意图了；这只不过是关于一位富有哲学头脑的人（此人此外还必须极为熟谙史学）从另一个立足点出发尚可作何尝试的一点想法而已。况且，当今人们在撰写当代史时所采取的那种本可称道的详尽周密，自然而然也必定会令每一个人产生这样的顾虑：几百年后，我们遥远的后代将如何着手去把握我们可能留给他们的这副沉重史料重担？毫无疑问，对于文献档案届时早已湮灭的最古老时代的历史，他们将仅仅从自己所关切的视角——亦即各个民族和政府在世界公民意图上作出过何种建树或造成过何种损害——来加以衡量。而顾及这一点，同时顾及各国元首及其臣僚的荣誉心，以便把他们引向唯一能使其令名流传至最遥远后世的途径：这此外还可以为尝试撰写这样一部哲学历史提供一点小小的动机。',
        glosses: [
          {
            id: 'g-kant-idee-16',
            anchor: '先天引导线',
            content:
              '原文作 **einen Leitfaden a priori**（拉丁语 **a priori**「先天的、先于经验的」），与后句「纯粹凭经验编纂的实证史学」（**bloß empirisch abgefaßte Historie**）构成对比：注意德语原文特意区分以理性系统理念统摄的世界历史（**Weltgeschichte**）与基于史料考订记述经验事实的实证史学（**Historie**，源自古希腊语 **ἱστορία**「探询、纪事」）。',
            aiModel: 'Gemini-4-Carbon',
          },
        ],
      },
      {
        id: 'kant-idee-p24',
        type: 'paragraph',
        num: '§ 24',
        original: 'I. Kant.',
        zh: '伊曼努尔·康德。',
      },
    ],
  },
];
