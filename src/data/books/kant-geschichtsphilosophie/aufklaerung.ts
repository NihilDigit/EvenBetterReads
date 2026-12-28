import type { BookSection } from '../../../types/book';

export const kantAufklaerungSection: BookSection = {
  id: 'kant-aufkl-s1',
  roman: 'I',
  titleOriginal: 'Beantwortung der Frage: Was ist Aufklärung? (1784)',
  titleZh: '答「何为启蒙？」之问',
  aiModel: 'Gemini-4-Carbon',
  blocks: [
    {
      id: 'kant-aufkl-p01',
      type: 'paragraph',
      num: '§ 01',
      original: '(Siehe December 1783. S. 516.)',
      zh: '（[参见 1783 年 12 月号，第 516 页]{#g-kant-aufkl-01}。）',
      glosses: [
        {
          id: 'g-kant-aufkl-01',
          anchor: '参见 1783 年 12 月号，第 516 页',
          content:
            '指约翰·埃里希·比斯特与弗里德里希·格迪克主编的柏林启蒙核心刊物《柏林月刊》（**Berlinische Monatsschrift**，1783—1796，柏林秘密学术社团「星期三学会」机关刊）。1783年12月号刊载柏林牧师兼高等宗教事务委员会顾问约翰·弗里德里希·策尔纳（Johann Friedrich Zöllner，1753—1804）反对纯世俗民事婚姻的文章《不再由宗教为婚约祝圣是否明智？》，策尔纳在该文第516页脚注中写道：「何为启蒙？这个问题几乎同『何为真理』一样重要，在人们动手启蒙之前本该先予回答！然而迄今为止，我还未在任何地方见过对它的回答！」这一脚注随即引发了摩西·门德尔松（1784年9月号）与康德（1784年12月号）的著名答问。',
          aiModel: 'Gemini-4-Carbon',
        },
      ],
    },
    {
      id: 'kant-aufkl-p02',
      type: 'paragraph',
      num: '§ 02',
      original:
        'Aufklärung ist der Ausgang des Menschen aus seiner selbst verschuldeten Unmündigkeit. Unmündigkeit ist das Unvermögen, sich seines Verstandes ohne Leitung eines anderen zu bedienen. Selbstverschuldet ist diese Unmündigkeit, wenn die Ursache derselben nicht am Mangel des Verstandes, sondern der Entschließung und des Muthes liegt, sich seiner ohne Leitung eines andern zu bedienen. Sapere aude! Habe Muth dich deines eigenen Verstandes zu bedienen! ist also der Wahlspruch der Aufklärung.',
      zh: '**启蒙就是人脱离自己所招致的**[**不成熟状态**]{#g-kant-aufkl-02}。**不成熟状态**就是不经他人引导便无力运用自己的知性。当这种不成熟状态的原因不在于缺乏知性，而在于缺乏不经他人引导去运用自身知性的决断与勇气时，它便是**自己所招致的**。[要敢于认识！]{#g-kant-aufkl-03}**要有勇气运用你自己的知性！**——这就是启蒙的箴言。',
      glosses: [
        {
          id: 'g-kant-aufkl-02',
          anchor: '不成熟状态',
          content:
            '德语 **Unmündigkeit**（反义词 **Mündigkeit**）。词根源自古高地德语 **munt**（「手、庇护权」，与拉丁语 **manus** 同源），并非生物学上的幼小，而是日耳曼与德意志私法中的监护法术语：处于他人家长权或监护权（**Muntgewalt**）之下的未成年人或被监护人，在法庭与契约事务中无权以本人名义独立发言（后世民间词源遂将其与 **Mund**「口」相联），必须由法定「监护人」（**Vormund**，见下段）代为行事。',
          aiModel: 'Gemini-4-Carbon',
        },
        {
          id: 'g-kant-aufkl-03',
          anchor: '要敢于认识！',
          content:
            '拉丁语 **Sapere aude!** 语出古罗马诗人贺拉斯《书信集》（**Epistulae**）第一卷第二首第40行：「既已着手，便算做成了一半：要敢于明智，动手吧！」（**Dimidium facti, qui coepit, habet: sapere aude, / incipe!**）动词 **sapere** 原义为「品尝、辨味」，引申为「有识见、明智判断」。1736年，莱布尼茨—沃尔夫学派赞助人曼托菲尔伯爵（Ernst Christoph Graf von Manteuffel）创立「爱真者学会」（**Gesellschaft der Alethophilen**），铸造正面饰有密涅瓦女神头盔上的莱布尼茨与沃尔夫头像、背面镌刻 **Sapere aude!** 的学会纪念章，使该格言成为德意志启蒙运动的标志性口号。',
          aiModel: 'Gemini-4-Carbon',
        },
      ],
    },
    {
      id: 'kant-aufkl-p03',
      type: 'paragraph',
      num: '§ 03',
      original:
        'Faulheit und Feigheit sind die Ursachen, warum ein so großer Theil der Menschen, nachdem sie die Natur längst von fremder Leitung frei gesprochen (naturaliter majorennes), dennoch gerne Zeitlebens unmündig bleiben; und warum es Anderen so leicht wird, sich zu deren Vormündern aufzuwerfen. Es ist so bequem, unmündig zu sein. Habe ich ein Buch, das für mich Verstand hat, einen Seelsorger, der für mich Gewissen hat, einen Arzt der für mich die Diät beurtheilt, u. s. w. so brauche ich mich ja nicht selbst zu bemühen. Ich habe nicht nöthig zu denken, wenn ich nur bezahlen kann; andere werden das verdrießliche Geschäft schon für mich übernehmen. Daß der bei weitem größte Theil der Menschen (darunter das ganze schöne Geschlecht) den Schritt zur Mündigkeit, außer dem daß er beschwerlich ist, auch für sehr gefährlich halte: dafür sorgen schon jene Vormünder, die die Oberaufsicht über sie gütigst auf sich genommen haben. Nachdem sie ihr Hausvieh zuerst dumm gemacht haben, und sorgfältig verhüteten, daß diese ruhigen Geschöpfe ja keinen Schritt außer dem Gängelwagen, darin sie sie einsperreten, wagen durften; so zeigen sie ihnen nachher die Gefahr, die ihnen drohet, wenn sie es versuchen allein zu gehen. Nun ist diese Gefahr zwar eben so groß nicht, denn sie würden durch einigemahl Fallen wohl endlich gehen lernen; allein ein Beispiel von der Art macht doch schüchtern, und schrekt gemeiniglich von allen ferneren Versuchen ab.',
      zh: '懒惰与怯懦，便是如此众多的人在自然早已宣告他们免受他人引导（[本性上早已成年]{#g-kant-aufkl-04}）之后，却依然甘愿终身处于不成熟状态的原因，也是另一些人何以如此轻易便能自封为他们监护人的原因。处于不成熟状态真是太安逸了。只要我有一部替我思考的书，一位替我持有良知的牧灵师，一位替我裁定饮食起居的医生等等，我就不必自己费神了。只要我出得起钱，我就没有必要去思考；自会有别人替我接过这桩烦人的差事。至于绝大部分人（其中包括全部女性）除了觉得迈向成熟状态颇为吃力之外，还视之为万分危险的事情，那早有那些仁慈地将最高监督权揽到自己身上的监护人代为操心了。他们先把自己的家畜弄得愚蠢麻木，小心翼翼地防范这些温顺的生灵，绝不许它们斗胆迈出把它们关在里面的[学步车]{#g-kant-aufkl-05}一步；随后便向它们指明，倘若它们试图独自学步，将会面临何等的危险。其实这种危险并没有那么严重，因为跌倒几次之后，它们总归会学会走路；然而哪怕只有一次这样的前车之鉴，也足以令人胆怯，通常便把人吓得不敢再作任何进一步的尝试了。',
      glosses: [
        {
          id: 'g-kant-aufkl-04',
          anchor: '本性上早已成年',
          content:
            '原文括号内注有拉丁法学术语 **naturaliter majorennes**（本性成年者），与法定成年（罗马共同法以满二十五岁为脱离保佐的法定成年年龄 **legitima aetas**，普鲁士邦法则依地区定为二十一岁或二十四岁）相对。意谓从自然生理与心智发育而言早已具备独立自主能力，无须再受监护。',
          aiModel: 'Gemini-4-Carbon',
        },
        {
          id: 'g-kant-aufkl-05',
          anchor: '学步车',
          content:
            '德语 **Gängelwagen**（与动词 **gängeln**「牵着带子领走、摆布」同源），指十七至十八世纪欧洲家庭常见的木制带轮幼儿学步架，将幼儿腰身围困于木框中防其跌倒。卢梭在《爱弥儿》（1762）第一、二卷及德国泛爱派教育家巴泽多（Johann Bernhard Basedow）均曾严厉批评学步车与牵引带（下文「引路绳带」**Leitband**）束缚儿童肢体发育、养成依赖习性。',
          aiModel: 'Gemini-4-Carbon',
        },
      ],
    },
    {
      id: 'kant-aufkl-p04',
      type: 'paragraph',
      num: '§ 04',
      original:
        'Es ist also für jeden einzelnen Menschen schwer, sich aus der ihm beinahe zur Natur gewordenen Unmündigkeit herauszuarbeiten. Er hat sie sogar lieb gewonnen, und ist vor der Hand wirklich unfähig, sich seines eigenen Verstandes zu bedienen, weil man ihn niemals den Versuch davon machen ließ. Satzungen und Formeln, diese mechanischen Werkzeuge eines vernünftigen Gebrauchs oder vielmehr Mißbrauchs seiner Naturgaben, sind die Fußschellen einer immerwährenden Unmündigkeit. Wer sie auch abwürfe, würde dennoch auch über den schmalesten Graben einen nur unsicheren Sprung thun, weil er zu dergleichen freier Bewegung nicht gewöhnt ist. Daher giebt es nur Wenige, denen es gelungen ist, durch eigene Bearbeitung ihres Geistes sich aus der Unmündigkeit heraus zu wikkeln, und dennoch einen sicheren Gang zu thun.',
      zh: '因此，对每一个单个的人来说，要从几乎已成为自己天性的不成熟状态中挣脱出来，是很困难的。他甚至已经喜爱上了这种状态，眼下也确实无力运用自己的知性，因为人们从来不曾允许他作过这样的尝试。教规与公式，这些供人合理运用——或者不如说滥用——自身自然禀赋的机械工具，乃是永恒不成熟状态的脚镣。哪怕有人把它们掷开，也仍然只能战战兢兢地跃过最狭窄的沟渠，因为他并不习惯于这类自由的运动。所以，只有极少数人能够通过自己精神的锤炼，成功地摆脱不成熟状态，同时又迈出稳健的步伐。',
    },
    {
      id: 'kant-aufkl-p05',
      type: 'paragraph',
      num: '§ 05',
      original:
        'Daß aber ein Publikum sich selbst aufkläre, ist eher möglich; ja es ist, wenn man ihm nur Freiheit läßt, beinahe unausbleiblich. Denn da werden sich immer einige Selbstdenkende, sogar unter den eingesetzten Vormündern des großen Haufens, finden, welche, nachdem sie das Joch der Unmündigkeit selbst abgeworfen haben, den Geist einer vernünftigen Schätzung des eigenen Werths und des Berufs jedes Menschen selbst zu denken um sich verbreiten werden. Besonders ist hiebei: daß das Publikum, welches zuvor von ihnen unter dieses Joch gebracht worden, sie hernach selbst zwingt darunter zu bleiben, wenn es von einigen seiner Vormünder, die selbst aller Aufklärung unfähig sind, dazu aufgewiegelt worden; so schädlich ist es Vorurtheile zu pflanzen, weil sie sich zuletzt an denen selbst rächen, die, oder deren Vorgänger, ihre Urheber gewesen sind. Daher kann ein Publikum nur langsam zur Aufklärung gelangen. Durch eine Revolution wird vielleicht wohl ein Abfall von persönlichem Despotism und gewinnsüchtiger oder herrschsüchtiger Bedrükkung, aber niemals wahre Reform der Denkungsart zu Stande kommen; sondern neue Vorurtheile werden, eben sowohl als die alten, zum Leitbande des gedankenlosen großen Haufens dienen.',
      zh: '然而，公众要启蒙自己，却更有可能；甚至只要允许他们享有自由，这几乎就是不可避免的。因为届时哪怕在替芸芸众生设立的监护人中间，也总会找到若干独立思考的人；他们自己掷开不成熟状态的枷锁之后，便会向周围传播一种合理估量自身价值以及尊重每个人独立思考天职的精神。这里有一桩奇特的现象：先前被监护人套上这副枷锁的公众，一旦受其中某些自身完全无力启蒙的监护人煽动，事后反倒会强迫那些监护人自己也留在枷锁之下——培植偏见就是如此有害，因为偏见最终会反噬那些培植它的人，或是其前辈曾培植过它的人。因此，公众只能缓慢地达成启蒙。通过一场革命，或许固然能够推翻个人专制以及贪婪或专横的压迫，却绝不可能实现思维方式的真正改革；新的偏见将会同旧的偏见一样，充当驾驭那群不动脑筋的芸芸众生的引路绳带。',
    },
    {
      id: 'kant-aufkl-p06',
      type: 'paragraph',
      num: '§ 06',
      original:
        'Zu dieser Aufklärung aber wird nichts erfordert als Freiheit; und zwar die unschädlichste unter allem, was nur Freiheit heißen mag, nämlich die: von seiner Vernunft in allen Stükken öffentlichen Gebrauch zu machen. Nun höre ich aber von allen Seiten rufen: räsonnirt nicht! Der Offizier sagt: räsonnirt nicht, sondern exercirt! Der Finanzrath: räsonnirt nicht, sondern bezahlt! Der Geistliche: räsonnirt nicht, sondern glaubt! (Nur ein einziger Herr in der Welt sagt: räsonnirt, so viel ihr wollt, und worüber ihr wollt; aber gehorcht!) Hier ist überall Einschränkung der Freiheit. Welche Einschränkung aber ist der Aufklärung hinderlich? welche nicht, sondern ihr wohl gar beförderlich? – Ich antworte: der öffentliche Gebrauch seiner Vernunft muß jederzeit frei sein, und der allein kann Aufklärung unter Menschen zu Stande bringen; der Privatgebrauch derselben aber darf öfters sehr enge eingeschränkt sein, ohne doch darum den Fortschritt der Aufklärung sonderlich zu hindern. Ich verstehe aber unter dem öffentlichen Gebrauche seiner eigenen Vernunft denjenigen, den jemand als Gelehrter von ihr vor dem ganzen Publikum der Leserwelt macht. Den Privatgebrauch nenne ich denjenigen, den er in einem gewissen ihm anvertrauten bürgerlichen Posten, oder Amte, von seiner Vernunft machen darf. Nun ist zu manchen Geschäften, die in das Interesse des gemeinen Wesens laufen, ein gewisser Mechanism nothwendig, vermittelst dessen einige Glieder des gemeinen Wesens sich bloß passiv verhalten müssen, um durch eine künstliche Einhelligkeit von der Regierung zu öffentlichen Zwekken gerichtet, oder wenigstens von der Zerstörung dieser Zwekke abgehalten zu werden. Hier ist es nun freilich nicht erlaubt, zu räsonniren; sondern man muß gehorchen. So fern sich aber dieser Theil der Maschine zugleich als Glied eines ganzen gemeinen Wesens, ja sogar der Weltbürgergesellschaft ansieht, mithin in der Qualität eines Gelehrten, der sich an ein Publikum im eigentlichen Verstande durch Schriften wendet; kann er allerdings räsonniren, ohne daß dadurch die Geschäfte leiden, zu denen er zum Theile als passives Glied angesetzt ist. So würde es sehr verderblich sein, wenn ein Offizier, dem von seinen Oberen etwas anbefohlen wird, im Dienste über die Zwekmäßigkeit oder Nützlichkeit dieses Befehls laut vernünfteln wollte; er muß gehorchen. Es kann ihm aber billigermaßen nicht verwehrt werden, als Gelehrter, über die Fehler im Kriegesdienste Anmerkungen zu machen, und diese seinem Publikum zur Beurtheilung vorzulegen. Der Bürger kann sich nicht weigern, die ihm auferlegten Abgaben zu leisten; sogar kann ein vorwitziger Tadel solcher Auflagen, wenn sie von ihm geleistet werden sollen, als ein Skandal (das allgemeine Widersetzlichkeiten veranlassen könnte) bestraft werden. Eben derselbe handelt demohngeachtet der Pflicht eines Bürgers nicht entgegen, wenn er, als Gelehrter, wider die Unschiklichkeit oder auch Ungerechtigkeit solcher Ausschreibungen öffentlich seine Gedanken äußert. Eben so ist ein Geistlicher verbunden, seinen Katechismusschülern und seiner Gemeine nach dem Symbol der Kirche, der er dient, seinen Vortrag zu thun; denn er ist auf diese Bedingung angenommen worden. Aber als Gelehrter hat er volle Freiheit, ja sogar den Beruf dazu, alle seine sorgfältig geprüften und wohlmeinenden Gedanken über das Fehlerhafte in jenem Symbol, und Vorschläge wegen besserer Einrichtung des Religions- und Kirchenwesens, dem Publikum mitzutheilen. Es ist hiebei auch nichts, was dem Gewissen zur Last gelegt werden könnte. Denn, was er zu Folge seines Amts, als Geschäftträger der Kirche, lehrt, das stellt er als etwas vor, in Ansehung dessen er nicht freie Gewalt hat nach eigenem Gutdünken zu lehren, sondern das er nach Vorschrift und im Namen eines andern vorzutragen angestellt ist. Er wird sagen: unsere Kirche lehrt dieses oder jenes; das sind die Beweisgründe, deren sie sich bedient. Er zieht alsdann allen praktischen Nutzen für seine Gemeinde aus Satzungen, die er selbst nicht mit voller Ueberzeugung unterschreiben würde, zu deren Vortrag er sich gleichwohl anheischig machen kann, weil es doch nicht ganz unmöglich ist, daß darin Wahrheit verborgen läge, auf alle Fälle aber wenigstens doch nichts der innern Religion widersprechendes darin angetroffen wird. Denn glaubte er das letztere darin zu finden, so würde er sein Amt mit Gewissen nicht verwalten können; er müßte es niederlegen. Der Gebrauch also, den ein angestellter Lehrer von seiner Vernunft vor seiner Gemeinde macht, ist bloß ein Privatgebrauch; weil diese immer nur eine häusliche, obzwar noch so große, Versammlung ist; und in Ansehung dessen ist er, als Priester, nicht frei, und darf es auch nicht sein, weil er einen fremden Auftrag ausrichtet. Dagegen als Gelehrter, der durch Schriften zum eigentlichen Publikum, nämlich der Welt, spricht, mithin der Geistliche im öffentlichen Gebrauche seiner Vernunft, genießt einer uneingeschränkten Freiheit, sich seiner eigenen Vernunft zu bedienen und in seiner eigenen Person zu sprechen. Denn daß die Vormünder des Volks (in geistlichen Dingen) selbst wieder unmündig sein sollen, ist eine Ungereimtheit, die auf Verewigung der Ungereimtheiten hinausläuft.',
      zh: '但是，这一启蒙除了**自由**之外并不需要任何别的东西；而且这还是在一切可以称之为自由的东西当中最无害的一种，那就是：在一切事情上对自己的理性作**公共运用**的自由。然而，我如今却听见四面八方都在呼喊：[不要争辩]{#g-kant-aufkl-06}！军官说：不要争辩，操练去！财政顾问说：不要争辩，缴税去！神职人员说：不要争辩，信奉去！（世上唯独有一位君主说：**你们想争辩多少，想争辩什么，都悉听尊便；但是要服从！**）这里到处都是对自由的限制。然而，哪种限制是有碍启蒙的？哪种不但无碍，反倒有助于启蒙呢？——我的回答是：[理性的公共运用]{#g-kant-aufkl-07}必须在任何时候都是自由的，而且唯有它才能在人类中间促成启蒙；至于理性的**私下运用**，则往往可以被限制在很狭窄的范围之内，却不致因此明显妨碍启蒙的进步。我所谓自己理性的公共运用，是指一个人**作为学者**在全部读书界公众面前对理性所作的那种运用。我所谓私下运用，则是指他在受托担当的某项特定公民职位或公职上被获准对自己的理性所作的运用。就许多涉及共同体利益的事务而言，某种机械运行机制是必不可少的，借此共同体的一些成员必须保持纯粹被动的状态，以便政府通过一种人为的一致性，将他们引向公共目的，或者至少防止他们破坏这些目的。在这类场合，自然是不允许争辩的，而是必须服从。但是，只要这架机器的这一部件同时将自己视为整个共同体乃至世界公民社会的一员，从而以学者的身份通过著作向严格意义上的公众发言，他就完全可以探讨争辩，而他作为被动成员在其中任职的那些公务也不会因此受损。例如，假使一名军官接到上司下达的某项命令，竟在服役值勤时高声议论起这项命令是否合宜或有益，那将会酿成大祸；他必须服从。然而按理却不能禁止他作为学者，对兵役制度中的弊病发表评论，并将其提交给公众评判。公民不能拒绝缴纳派定给他的税款；甚至当他应当缴税之际，对这类课税妄加指责，也可以作为一桩（可能招致普遍抗命的）恶例而受到惩处。尽管如此，同一个人倘若作为学者，针对这类征税的不当乃至不公公开表达自己的见解，却并不违背公民的义务。同样，一位神职人员有义务按照他所服务的教会的[信条]{#g-kant-aufkl-08}，向他的教理问答学徒和堂区会众作讲授，因为他是按这一条件受聘的。但作为学者，他却享有充分的自由，甚至负有天职，把他经过审慎检验且出于善意的全部思考——包括那份信条中的阙失之处，以及改良宗教与教会事务的建议——传达给公众。这当中也绝无任何有亏良知的地方。因为他依其职务、作为教会代办人所讲授的东西，在他自己的表述中本就不是他有权按一己裁断自由讲授的东西，而是他受聘按规章并以他人名义宣讲的东西。他会说：我们教会教导如此这般的道理，这些便是它所引用的论据。随后，他从那些他本人未必能满怀确信地签署赞同、却仍可承诺代为宣讲的教规中，为他的会众汲取一切实践上的教益；因为其中毕竟并非全无暗藏真理的可能，而且无论如何，至少在其中并没有发现任何违背**内在宗教**的东西。倘若他认为在其中发现了违背内在宗教的东西，他就无法凭良知履行自己的公职，而必须辞职了。因此，一位受聘教师在自己堂区会众面前对理性所作的运用，仅仅是一种**私下运用**；因为堂区会众哪怕规模再大，也终归只是一场家庭式的集会；就此而言，他作为牧师并不是自由的，也不允许是自由的，因为他是在执行他人的委托。反之，作为通过著作向真正的公众亦即向世界发言的学者，神职人员在对自己理性作**公共运用**时，则享有不受限制的自由去运用自己的理性，并以自己本人的身份发言。因为人民（在精神事务上）的监护人本身竟然也应当处于不成熟状态，这乃是一种荒谬，其结果只能是使种种荒谬永久化。',
      glosses: [
        {
          id: 'g-kant-aufkl-06',
          anchor: '不要争辩',
          content:
            '德语 **räsonniert nicht!** 动词 **räsonnieren** 借自法语 **raisonner**（运用理性推论）。在十八世纪普鲁士军制与官僚公文语境中，该词衍生出专门的纪律贬义，指下级对上级命令「顶嘴、发牢骚、妄议抗辩」（普鲁士军法明令严禁服役期间 **Räsonnieren**）；康德在此故意双关其「服从军政教令时的顶嘴妄议」与「学者公开运用理性展开论辩」两层含义。括号中提及的「世上唯独有一位君主」指普鲁士国王腓特烈二世（详见后注）。',
          aiModel: 'Gemini-4-Carbon',
        },
        {
          id: 'g-kant-aufkl-07',
          anchor: '理性的公共运用',
          content:
            '德语 **öffentlicher Gebrauch**，与下句 **Privatgebrauch**（私下运用）相对。康德在此依循拉丁语词源 **privatus**（源自动词 **privare**「剥夺、划出局部」，指受特定契约或官职委托限定的局部身份）颠倒了日常惯用法：官员、军官或牧师在国家机关与教会职位内部向特定受众履职发言，反倒属于受职务机制约束的「私下运用」；而以学者（**Gelehrter**）身份借印刷出版物向普遍读书界（**Leserwelt**）与世界公民社会发言，才是面向全体公众的「公共运用」。',
          aiModel: 'Gemini-4-Carbon',
        },
        {
          id: 'g-kant-aufkl-08',
          anchor: '信条',
          content:
            '德语 **Symbol**，源自古希腊语 **σύμβολον** 与教会拉丁语 **symbolum fidei**（信仰信经、认信纲领，如《使徒信经》、路德宗《协同书》或改革宗认信文书）。十八世纪普鲁士邦教会体制下，神职人员受任时须宣誓恪守本教派法定认信信条（**Konfessionseid**）；1780年代柏林神学界与《柏林月刊》正围绕新教牧师是否应受历史信条无条件约束展开激烈的「信条之争」（**Symbolstreit**）。',
          aiModel: 'Gemini-4-Carbon',
        },
      ],
    },
    {
      id: 'kant-aufkl-p07',
      type: 'paragraph',
      num: '§ 07',
      original:
        'Aber sollte nicht eine Gesellschaft von Geistlichen, etwa eine Kirchenversammlung, oder eine ehrwürdige Klassis (wie sie sich unter den Holländern selbst nennt) berechtigt sein, sich eidlich unter einander auf ein gewisses unveränderliches Symbol zu verpflichten, um so eine unaufhörliche Obervormundschaft über jedes ihrer Glieder und vermittelst ihrer über das Volk zu führen, und diese so gar zu verewigen? Ich sage: das ist ganz unmöglich. Ein solcher Kontrakt, der auf immer alle weitere Aufklärung vom Menschengeschlechte abzuhalten geschlossen würde, ist schlechterdings null und nichtig; und sollte er auch durch die oberste Gewalt, durch Reichstäge und die feierlichsten Friedensschlüsse bestätigt sein. Ein Zeitalter kann sich nicht verbünden und darauf verschwören, das folgende in einen Zustand zu setzen, darin es ihm unmöglich werden muß, seine (vornehmlich so sehr angelegentliche) Erkenntnisse zu erweitern, von Irrthümern zu reinigen, und überhaupt in der Aufklärung weiter zu schreiten. Das wäre ein Verbrechen wider die menschliche Natur, deren ursprüngliche Bestimmung gerade in diesem Fortschreiten besteht; und die Nachkommen sind also vollkommen dazu berechtigt, jene Beschlüsse, als unbefugter und frevelhafter Weise genommen, zu verwerfen. Der Probierstein alles dessen, was über ein Volk als Gesetz beschlossen werden kann, liegt in der Frage: ob ein Volk sich selbst wohl ein solches Gesetz auferlegen könnte? Nun wäre dieses wohl, gleichsam in der Erwartung eines bessern, auf eine bestimmte kurze Zeit möglich, um eine gewisse Ordnung einzuführen; indem man es zugleich jedem der Bürger, vornehmlich dem Geistlichen, frei ließe, in der Qualität eines Gelehrten öffentlich, d. i. durch Schriften, über das Fehlerhafte der dermaligen Einrichtung seine Anmerkungen zu machen, indessen die eingeführte Ordnung noch immer fortdauerte, bis die Einsicht in die Beschaffenheit dieser Sachen öffentlich so weit gekommen und bewähret worden, daß sie durch Vereinigung ihrer Stimmen (wenn gleich nicht aller) einen Vorschlag vor den Thron bringen könnte, um diejenigen Gemeinden in Schutz zu nehmen, die sich etwa nach ihren Begriffen der besseren Einsicht zu einer veränderten Religionseinrichtung geeinigt hätten, ohne doch diejenigen zu hindern, die es beim Alten wollten bewenden lassen. Aber auf eine beharrliche, von Niemanden öffentlich zu bezweifelnde Religionsverfassung, auch nur binnen der Lebensdauer eines Menschen, sich zu einigen, und dadurch einen Zeitraum in dem Fortgange der Menschheit zur Verbesserung gleichsam zu vernichten, und fruchtlos, dadurch aber wohl gar der Nachkommenschaft nachtheilig, zu machen, ist schlechterdings unerlaubt. Ein Mensch kann zwar für seine Person, und auch alsdann nur auf einige Zeit, in dem was ihm zu wissen obliegt die Aufklärung aufschieben; aber auf sie Verzicht zu thun, es sei für seine Person, mehr aber noch für die Nachkommenschaft, heißt die heiligen Rechte der Menschheit verletzen und mit Füßen treten. Was aber nicht einmal ein Volk über sich selbst beschließen darf, das darf noch weniger ein Monarch über das Volk beschließen; denn sein gesetzgebendes Ansehen beruht eben darauf, daß er den gesammten Volkswillen in dem seinigen vereinigt. Wenn er nur darauf sieht, daß alle wahre oder vermeinte Verbesserung mit der bürgerlichen Ordnung zusammen bestehe; so kann er seine Unterthanen übrigens nur selbst machen lassen, was sie um ihres Seelenheils willen zu thun nöthig finden; das geht ihn nichts an, wohl aber zu verhüten, daß nicht einer den andern gewaltthätig hindere, an der Bestimmung und Beförderung desselben nach allem seinen Vermögen zu arbeiten. Es thut selbst seiner Majestät Abbruch, wenn er sich hierin mischt, indem er die Schriften, wodurch seine Unterthanen ihre Einsichten ins Reine zu bringen suchen, seiner Regierungsaufsicht würdigt, sowohl wenn er dieses aus eigener höchsten Einsicht thut, wo er sich dem Vorwurfe aussetzt: Caesar non est supra Grammaticos, als auch und noch weit mehr, wenn er seine oberste Gewalt so weit erniedrigt, den geistlichen Despotism einiger Tyrannen in seinem Staate gegen seine übrigen Unterthanen zu unterstützen.',
      zh: '然而，一个由神职人员组成的团体，譬如一场宗教会议，或者一个所谓[可敬的教区长老会]{#g-kant-aufkl-09}（正如它在荷兰人中间自称的那样），难道不应当有权彼此宣誓约束于某份不可更改的信条，以便借此对它的每一名成员、再通过他们对人民施行永不间断的最高监护，甚至使之永久化吗？我要说：这是绝不可能的。这样一份旨在永远阻止人类接受一切进一步启蒙而缔结的契约，是彻头彻尾无效的，哪怕它曾得到最高权力、得到[帝国议会与最隆重的和约]{#g-kant-aufkl-10}确认。一个时代决不能结盟并合谋把下一个时代置于这样一种境地，使其必然无法扩展自己（尤其是如此休戚相关的）认识、清除谬误并在启蒙中普遍向前迈进。那将是违背人性的罪行，因为人性的本原使命恰恰就在于这种前进；因此，后代完全有权将那些决议当作越权而狂妄的举动予以唾弃。凡是可以作为法律对一个民族作出决议的一切事项，其试金石都在于这样一个问题：一个民族是否可能把这样一条法律加诸自身？诚然，为了确立某种秩序，好比在期待更好制度的过渡期内，这在一段特定的短时期里是可能的：与此同时，允许每一位公民——尤其是神职人员——以学者的身份公开地、亦即通过著作对现行制度的弊病发表评论，而既定秩序在此期间依然照常维持，直到对这些事务性质的公开见识推进并验证到如此地步，能够通过汇集他们的呼声（纵使并非全体一致）向王座呈递一项建议，以便保护那些或许已按自己更佳见识的概念而协议改革宗教制度的堂区会众，同时又不阻碍那些宁愿维持旧制的人。但是，若要约定一套持久不变、任何人不得公开质疑的宗教体制，哪怕期限仅限于一个人的有生之年，从而仿佛把人类迈向改善进程中的某一段时期抹杀掉，使之毫无成果，甚至由此贻害后代，那是绝对不允许的。一个人固然可以就其个人而言——即便如此也只能在一段时间里——在自己理应知晓的事情上推迟启蒙；但是放弃启蒙，无论就他个人而言，还是更进一步就后代而言，都意味着侵犯并践踏人类的神圣权利。然而，连一个民族都无权对自己作出决议的事情，一位君主就更无权对人民作出决议了；因为他的立法权威恰恰建立在他将全体人民的意志联合在自己意志之中这一基础之上。只要他留心使一切真正的或自以为的改良与公民秩序并行不悖，此外他尽可听任臣民自己去料理他们为了自身灵魂得救而认为必要去做的事；那与他毫不相干，他真正应当关心的，是防止任何人以暴力阻挠他人竭尽全力去规定和促进自己的灵魂得救。倘若君主插手此事，竟屈尊用政府审查去监管臣民借以澄清自身见识的著作，那甚至有损于他自己的威严：无论他是凭着自己的最高见识这样做——在那里他会使自己招致「[恺撒并不高居于语法学家之上]{#g-kant-aufkl-11}」的讥评——还是更糟糕得多地把自己的最高权力贬低到如此地步，竟在他的国家里去扶持少数暴君针对其余臣民施行的精神专制。',
      glosses: [
        {
          id: 'g-kant-aufkl-09',
          anchor: '可敬的教区长老会',
          content:
            '德语 **ehrwürdige Klassis**（荷兰语 **Eerwaarde Classis**）。荷兰改革宗教会自1618至1619年多特会议（Synod of Dort）确立长老会教制后，在地方堂区长老会之上设区域教区议会，称为 **Classis**，冠以尊称「可敬的」。该机构掌握神职候选人资格审查、按立与纪律处分大权，要求全体牧师宣誓无条件恪守《比利时信条》《海德堡教理问答》与《多特信经》三项正统准则，严厉弹劾阿米尼乌斯派等异见神学家。',
          aiModel: 'Gemini-4-Carbon',
        },
        {
          id: 'g-kant-aufkl-10',
          anchor: '帝国议会与最隆重的和约',
          content:
            '指神圣罗马帝国确立教派体制的帝国议会（**Reichstag**）立法与国际和约，尤指1555年奥格斯堡帝国议会通过的《奥格斯堡宗教和约》与1648年结束三十年战争的《威斯特伐利亚和约》（《奥斯纳布吕克条约》第五、七条）。这两项和约作为帝国根本大法，将天主教、路德宗与改革宗三大法定教派的教义归属与教会财产基准年固定下来。',
          aiModel: 'Gemini-4-Carbon',
        },
        {
          id: 'g-kant-aufkl-11',
          anchor: '恺撒并不高居于语法学家之上',
          content:
            '拉丁谚语 **Caesar non est supra grammaticos**。典出两桩史事：其一见苏维托尼乌斯《论语法学家与修辞学家》第22节，语法学家马库斯·庞波尼乌斯·马尔凯鲁斯当众驳斥罗马皇帝提比略用词不合拉丁法度，直言「恺撒，你能赐予人公民权，却不能赐予语词公民权」；其二流传于1414年康斯坦茨大公会议，德意志国王西吉斯蒙德在拉丁演说中误将中性名词 **schisma**（教会分裂）当作阴性名词变格，遭枢机主教纠正后傲然反问自己身为罗马国王岂受语法拘束，遂留下「恺撒并不高居于语法学家之上」的名言。',
          aiModel: 'Gemini-4-Carbon',
        },
      ],
    },
    {
      id: 'kant-aufkl-p08',
      type: 'paragraph',
      num: '§ 08',
      original:
        'Wenn denn nun gefragt wird: Leben wir jetzt in einem aufgeklärten Zeitalter? so ist die Antwort: Nein, aber wohl in einem Zeitalter der Aufklärung. Daß die Menschen, wie die Sachen jetzt stehen, im Ganzen genommen, schon im Stande wären, oder darin auch nur gesetzt werden könnten, in Religionsdingen sich ihres eigenen Verstandes ohne Leitung eines Andern sicher und gut zu bedienen, daran fehlt noch sehr viel. Allein, daß jetzt ihnen doch das Feld geöffnet wird, sich dahin frei zu bearbeiten, und die Hindernisse der allgemeinen Aufklärung, oder des Ausganges aus ihrer selbst verschuldeten Unmündigkeit, allmälig weniger werden, davon haben wir doch deutliche Anzeigen. In diesem Betracht ist dieses Zeitalter das Zeitalter der Aufklärung, oder das Jahrhundert Friederichs.',
      zh: '倘若现在有人问：我们目前是不是生活在一个**已经启蒙的时代**？那么回答就是：**不是，但确实生活在一个启蒙的时代**。就目前的情形来看，要说人们总体上在宗教事务中已经能够——或者哪怕只是能够被置于这种境地——不经他人引导而稳妥妥当地运用自己的知性，那还差得很远。不过，现在毕竟已经向他们敞开了自由朝这一方向努力耕耘的园地，普遍启蒙亦即脱离他们自己所招致的不成熟状态的障碍也正逐渐减少，对此我们毕竟已经有了明确的迹象。从这一视角来看，这个时代乃是启蒙的时代，或者说，是[**腓特烈的世纪**]{#g-kant-aufkl-12}。',
      glosses: [
        {
          id: 'g-kant-aufkl-12',
          anchor: '腓特烈的世纪',
          content:
            '指普鲁士国王腓特烈二世（Friedrich II.，史称腓特烈大帝，1712—1786，1740年起在位）。腓特烈二世于1740年6月即位之初即放宽柏林报刊审查，并在1740年6月22日关于天主教士兵子女学校请愿书的御笔批示中写下名言：「一切宗教皆须予以容留，检察官只需留心不许任何一派损害他派，因为在这里每个人必须按自己的方式得救。」腓特烈二世逝世两年后（1788年），继任者腓特烈·威廉二世与宗教大臣沃尔纳（Johann Christoph von Wöllner）旋即颁布《宗教敕令》与《书报检查敕令》，康德本人亦于1794年因《单纯理性限度内的宗教》一书遭王室严旨申斥。',
          aiModel: 'Gemini-4-Carbon',
        },
      ],
    },
    {
      id: 'kant-aufkl-p09',
      type: 'paragraph',
      num: '§ 09',
      original:
        'Ein Fürst, der es seiner nicht unwürdig findet, zu sagen: daß er es für Pflicht halte, in Religionsdingen den Menschen nichts vorzuschreiben, sondern ihnen darin volle Freiheit zu lassen, der also selbst den hochmüthigen Namen der Toleranz von sich ablehnt: ist selbst aufgeklärt, und verdient von der dankbaren Welt und Nachwelt als derjenige gepriesen zu werden, der zuerst das menschliche Geschlecht der Unmündigkeit, wenigstens von Seiten der Regierung, entschlug, und Jedem frei ließ, sich in allem, was Gewissensangelegenheit ist, seiner eigenen Vernunft zu bedienen. Unter ihm dürfen verehrungswürdige Geistliche, unbeschadet ihrer Amtspflicht, ihre vom angenommenen Symbol hier oder da abweichenden Urtheile und Einsichten, in der Qualität der Gelehrten, frei und öffentlich der Welt zur Prüfung darlegen; noch mehr aber jeder andere, der durch keine Amtspflicht eingeschränkt ist. Dieser Geist der Freiheit breitet sich auch außerhalb aus, selbst da, wo er mit äußeren Hindernissen einer sich selbst mißverstehenden Regierung zu ringen hat. Denn es leuchtet dieser doch ein Beispiel vor, daß bei Freiheit, für die öffentliche Ruhe und Einigkeit des gemeinen Wesens nicht das mindeste zu besorgen sei. Die Menschen arbeiten sich von selbst nach und nach aus der Rohigkeit heraus, wenn man nur nicht absichtlich künstelt, um sie darin zu erhalten.',
      zh: '一位君主，不以这样表白为有失身份——即他认为在宗教事务上不对人们作任何硬性规定、而是留给他们充分自由乃是自己的义务——因而甚至谢绝了[高傲的宽容之名]{#g-kant-aufkl-13}：这位君主本人就是已经启蒙的，理应受到心怀感念的当世与后世赞颂，被尊为至少从政府方面率先解除人类不成熟状态、并听任每个人在一切良知事务上运用自身理性的人。在他的治下，受人尊敬的神职人员可以在无损自身职务责任的前提下，以学者的身份，将自己在此处或彼处偏离既定信条的判断与见识自由而公开地呈交世界检验；至于其他不受任何公职义务约束的人，就更是如此了。这种自由精神也向境外传播开去，甚至传到它不得不与误解自身利益的政府所设外部障碍相搏斗的地方。因为毕竟已有这样一个榜样照亮在该政府面前：在享有自由的情况下，对于共同体的公共安宁与团结，丝毫不必有所忧虑。只要人们不蓄意玩弄人为伎俩把人类维持在粗野状态之中，人类自会渐渐凭自己的力量摆脱粗野状态。',
      glosses: [
        {
          id: 'g-kant-aufkl-13',
          anchor: '高傲的宽容之名',
          content:
            '德语 **den hochmütigen Namen der Toleranz**。拉丁语 **tolerantia**（源自动词 **tolerare**「忍受、容忍、姑息」）在近代早期公法中预设了单一正统国教或君主至高裁量权：统治者本有权取缔异己信仰，仅出于恩典俯就容忍其存在。将良知自由确立为君主不得干预的法权义务，便取消了居高临下施舍「宽容」的前提。',
          aiModel: 'Gemini-4-Carbon',
        },
      ],
    },
    {
      id: 'kant-aufkl-p10',
      type: 'paragraph',
      num: '§ 10',
      original:
        'Ich habe den Hauptpunkt der Aufklärung, die des Ausganges der Menschen aus ihrer selbst verschuldeten Unmündigkeit, vorzüglich in Religionssachen gesetzt: weil in Ansehung der Künste und Wissenschaften unsere Beherrscher kein Interesse haben, den Vormund über ihre Unterthanen zu spielen; überdem auch jene Unmündigkeit, so wie die schädlichste, also auch die entehrendste unter allen ist. Aber die Denkungsart eines Staatsoberhaupts, der die erstere begünstigt, geht noch weiter, und sieht ein: daß selbst in Ansehung seiner Gesetzgebung es ohne Gefahr sei, seinen Unterthanen zu erlauben, von ihrer eigenen Vernunft öffentlichen Gebrauch zu machen, und ihre Gedanken über eine bessere Abfassung derselben, sogar mit einer freimüthigen Kritik der schon gegebenen, der Welt öffentlich vorzulegen; davon wir ein glänzendes Beispiel haben, wodurch noch kein Monarch demjenigen vorging, welchen wir verehren.',
      zh: '我把启蒙——亦即人类脱离自己所招致的不成熟状态——的要点主要放在**宗教事务**上，是因为在艺术与科学方面，我们的统治者并没有扮演臣民监护人的利益动机；况且宗教上的不成熟状态既是一切不成熟状态中最有害的，也是最屈辱的。然而，一位支持宗教启蒙的国家元首，其思维方式还会更进一步，他看得出：即便就他的**立法**而言，允许臣民对自己的理性作公共运用，允许他们将关于改进立法条文的见解、乃至[对既定立法的坦率批评]{#g-kant-aufkl-14}公开呈交于世，也是毫无危险的；在这方面我们拥有一个辉煌的范例，此前还没有任何一位君主走在我们所敬仰的这位君主前面。',
      glosses: [
        {
          id: 'g-kant-aufkl-14',
          anchor: '对既定立法的坦率批评',
          content:
            '指1780年腓特烈二世任命大法官卡尔默（Johann Heinrich von Carmer）与法学家苏亚雷斯（Carl Gottlieb Svarez）主持编纂《普鲁士邦一般法典草案》（**Entwurf eines allgemeinen Gesetzbuchs für die Preußischen Staaten**）。1784年3月草案第一卷正式刊印出版，并在扉页公开悬赏征集全欧洲法学家与公众的批评意见（康德写作本文时尚距首卷刊行仅半年；该法典最终于1794年以《普鲁士邦一般邦法》**Allgemeines Landrecht** 之名颁行）。',
          aiModel: 'Gemini-4-Carbon',
        },
      ],
    },
    {
      id: 'kant-aufkl-p11',
      type: 'paragraph',
      num: '§ 11',
      original:
        'Aber auch nur derjenige, der, selbst aufgeklärt, sich nicht vor Schatten fürchtet, zugleich aber ein wohldisciplinirtes zahlreiches Heer zum Bürgen der öffentlichen Ruhe zur Hand hat, – kann das sagen, was ein Freistaat nicht wagen darf: räsonnirt so viel ihr wollt, und worüber ihr wollt; nur gehorcht! So zeigt sich hier ein befremdlicher nicht erwarteter Gang menschlicher Dinge; so wie auch sonst, wenn man ihn im Großen betrachtet, darin fast alles paradox ist. Ein größerer Grad bürgerlicher Freiheit scheint der Freiheit des Geistes des Volks vortheilhaft, und setzt ihr doch unübersteigliche Schranken; ein Grad weniger von jener verschaft hingegen diesem Raum, sich nach allem seinen Vermögen auszubreiten. Wenn denn die Natur unter dieser harten Hülle den Keim, für den sie am zärtlichsten sorgt, nämlich den Hang und Beruf zum freien Denken, ausgewikkelt hat; so wirkt dieser allmählig zurük auf die Sinnesart des Volks (wodurch dieses der Freiheit zu handeln nach und nach fähiger wird), und endlich auch sogar auf die Grundsätze der Regierung, die es ihr selbst zuträglich findet, den Menschen, der nun mehr als Maschine ist, seiner Würde gemäß zu behandeln.',
      zh: '然而，也唯有这样一位自身已经启蒙、不惧怕影子、同时手握一支训练有素的庞大军队作为公共安宁保障的君主，才能够说出连一个[自由国家不敢斗胆说出]{#g-kant-aufkl-15}的话：**你们想争辩多少，想争辩什么，都悉听尊便；只要服从！**于是，人间事务在这里呈现出一种奇异而意想不到的进程；一如在别处，只要从大处着眼考察人间事务的进程，其中几乎一切都是悖论式的。较高程度的公民自由似乎有利于人民的精神自由，却反倒给它设下了不可逾越的界限；反之，较低程度的公民自由却为人民的精神自由提供了竭尽全能向外舒展的空间。一旦自然在这层坚硬的外壳之下，把她最悉心呵护的萌芽——亦即自由思考的倾向与天职——孕育成熟，这种自由思考便会逐渐反作用于人民的心性（借此使人民渐渐更有能力享有**行动的自由**），最终甚至还会反作用于政府的施政原则，使政府发现，按照人的尊严去对待如今已**不再仅仅是机器**的人，对政府自身也是有益的。[^fn-aufkl-01]',
      authorNotes: [
        {
          id: 'fn-aufkl-01',
          original:
            'In den Büsching’schen wöchentlichen Nachrichten vom 13. Sept. lese ich heute den 30sten eben dess. die Anzeige der Berlinischen Monatsschrift von diesem Monat, worin des Herrn Mendelssohn Beantwortung eben derselben Frage angeführt wird. Mir ist sie noch nicht zu Händen gekommen; sonst würde sie die gegenwärtige zurükgehalten haben, die jetzt nur zum Versuche da stehen mag, wiefern der Zufall Einstimmigkeit der Gedanken zuwege bringen könne.',
          zh: '今天即 9 月 30 日，我在 9 月 13 日的《毕兴每周通讯》上读到本月《柏林月刊》的预告，其中提到门德尔松先生对同一问题的回答。我手头尚未读到这篇文章；否则它本会使眼下这篇文字压下不发，如今这篇文字不妨留在这里权作一项检验，看看偶然性能在多大程度上促成思想的一致。',
        },
      ],
      glosses: [
        {
          id: 'g-kant-aufkl-15',
          anchor: '自由国家不敢斗胆说出',
          content:
            '德语 **Freistaat**，系拉丁语 **res publica**（共和国）的德语直译，指十八世纪欧洲不设君主而由市民议会或贵族寡头自治的共和国，如荷兰联省共和国、瑞士诸州与日内瓦共和国。当时这类自治共和国缺乏庞大常备军，高度依赖教派认同维系内部凝聚力，往往实行严苛的宗教书报审查——例如日内瓦共和国小议会于1762年公开焚毁卢梭的《爱弥儿》与《社会契约论》并下令拘捕作者。',
          aiModel: 'Gemini-4-Carbon',
        },
      ],
    },
    {
      id: 'kant-aufkl-p12',
      type: 'paragraph',
      num: '§ 12',
      original: 'I. Kant. Königsberg in Preußen, den 30. Septemb. 1784.',
      zh: '伊曼努尔·康德，[1784 年 9 月 30 日于普鲁士哥尼斯堡]{#g-kant-aufkl-16}。',
      glosses: [
        {
          id: 'g-kant-aufkl-16',
          anchor: '1784 年 9 月 30 日于普鲁士哥尼斯堡',
          content:
            '上段康德原注提及的《毕兴每周通讯》，系柏林地理学家与教育家安东·弗里德里希·毕兴（Anton Friedrich Büsching，1724—1793）主编的学术书讯周刊《新地图及地理、统计、历史书刊每周通讯》。犹太启蒙哲学家摩西·门德尔松（Moses Mendelssohn，1729—1786）应星期三学会讨论撰写的《论「何谓启蒙？」这一问题》（将启蒙与文化并列为人类教化的理论与实践两翼）刊于《柏林月刊》1784年9月号；东普鲁士首府哥尼斯堡距柏林邮路遥远，康德完稿当日仅在书讯上见到目录预告，其文随后刊于《柏林月刊》1784年12月号第481至494页。',
          aiModel: 'Gemini-4-Carbon',
        },
      ],
    },
  ],
};
