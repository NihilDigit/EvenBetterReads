import type { BookSection } from '../../../types/book';

export const sectionVorbemerkung: BookSection = {
  id: 'vorbemerkung',
  roman: 'Vorrede',
  titleOriginal: 'Vorbemerkung zu den „Gesammelten Aufsätzen zur Religionssoziologie“',
  titleZh: '《宗教社会学论文集》导言',
  aiModel: 'Gemini-4-Carbon',
  blocks: [
    {
      id: 'pe-vb-p01',
      type: 'paragraph',
      num: '§ 01',
      original:
        'Universalgeschichtliche Probleme wird der Sohn der modernen europäischen Kulturwelt unvermeidlicher-und berechtigterweise unter der Fragestellung behandeln: welche Verkettung von Umständen hat dazu geführt, daß gerade auf dem Boden des Okzidents, und nur hier, Kulturerscheinungen auftraten, welche doch – wie wenigstens wir uns gern vorstellen – in einer Entwicklungsrichtung von universeller Bedeutung und Gültigkeit lagen?',
      zh: '身为现代欧洲文化世界之子，在探讨世界史问题时，不可避免且理所当然地会按如下问题意识来加以处理：究竟是怎样一连串情势的交织，导致偏偏在西方这片土地上，而且唯独在这里，涌现出了这样一些文化现象——这些现象（至少如我们自己所乐于设想的那样）却又恰恰处在一个具有**普遍意义与普遍效力**的发展方向之上？'
    },
    {
      id: 'pe-vb-p02',
      type: 'paragraph',
      num: '§ 02',
      original:
        'Nur im Okzident gibt es »Wissenschaft« in dem Entwicklungsstadium, welches wir heute als »gültig« anerkennen. Empirische Kenntnisse, Nachdenken über Welt- und Lebensprobleme, philosophische und auch – obwohl die Vollentwicklung einer systematischen Theologie dem hellenistisch beeinflußten Christentum eignet (Ansätze nur im Islam und bei einigen indischen Sekten) – theologische Lebensweisheit tiefster Art, Wissen und Beobachtung von außerordentlicher Sublimierung hat es auch anderwärts, vor allem: in Indien, China, Babylon, Aegypten, gegeben. Aber: der babylonischen und jeder anderen Astronomie fehlte – was ja die Entwicklung namentlich der babylonischen Sternkunde nur um so erstaunlicher macht – die mathematische Fundamentierung, die erst die Hellenen ihr gaben. Der indischen Geometrie fehlte der rationale »Beweis«: wiederum ein Produkt hellenischen Geistes, der auch die Mechanik und Physik zuerst geschaffen hat. Den nach der Seite der Beobachtung überaus entwickelten indischen Naturwissenschaften fehlte das rationale Experiment: nach antiken Ansätzen wesentlich ein Produkt der Renaissance, und das moderne Laboratorium, daher der namentlich in Indien empirisch-technisch hochentwickelten Medizin die biologische und insbesondere biochemische Grundlage. Eine rationale Chemie fehlt allen Kulturgebieten außer dem Okzident. Der hochentwickelten chinesischen Geschichtsschreibung fehlt das thukydideische Pragma. Macchiavelli hat Vorläufer in Indien. Aber aller asiatischen Staatslehre fehlt eine der aristotelischen gleichartigen Systematik und die rationalen Begriffe überhaupt. Für eine rationale Rechtslehre fehlen anderwärts trotz aller Ansätze in Indien (Mimamsa-Schule), trotz umfassender Kodifikationen besonders in Vorderasien und trotz aller indischen und sonstigen Rechtsbücher, die streng juristischen Schemata und Denkformen des römischen und des daran geschulten okzidentalen Rechtes. Ein Gebilde ferner wie das kanonische Recht kennt nur der Okzident.',
      zh: '唯有在西方，才存在着处于我们今日承认为「有效」之发展阶段上的**「科学」**。经验知识、对宇宙与人生问题的沉思、至为幽深的哲学人生智慧乃至神学人生智慧——尽管系统神学的充分发展专属受希腊化影响的基督教（伊斯兰教与若干印度教派中仅有萌芽）——以及高度精微的知识与观察，在其他地方，尤其是在印度、中国、巴比伦、埃及，也都曾存在过。但是，巴比伦以及任何其他地方的天文学都缺乏数学奠基——这固然使巴比伦星象学的高度发展愈发令人惊叹——唯有希腊人才首次赋予天文学以数学基础。印度的几何学缺乏理性的**「证明」**：这同样是希腊精神的产物，而力学与物理学也是由希腊精神率先创立的。在观察方面极为发达的印度自然科学缺乏**理性实验**（继古典古代的若干萌芽之后，它本质上是文艺复兴的产物）以及现代实验室；正因如此，在经验与技术上高度发达的医学（尤其是在印度）也就缺乏生物学基础，特别是生物化学基础。除西方之外，一切文化区域都缺乏理性的化学。高度发达的中国史学缺乏[修昔底德式的实务史学精神]{#g-pe-vb-01}。[马基雅维利在印度固然不乏先驱]{#g-pe-vb-02}；但一切亚洲国家学说都缺乏堪与亚里士多德比肩的体系性，甚至根本缺乏理性的概念。至于理性的法学，尽管印度（[弥曼差学派]{#g-pe-vb-03}）已有种种萌芽，尽管近东等地有过包罗万象的法典编纂，尽管印度及其他地方拥有各式法书，西方以外的地方却始终缺乏罗马法以及受罗马法熏陶的西方法律所特有的那种严格法学图式与思维形式。此外，像[教会法]{#g-pe-vb-04}这样的制度构造，更是唯独西方才知晓。',
      glosses: [
        {
          id: 'g-pe-vb-01',
          anchor: '修昔底德式的实务史学精神',
          content:
            '原文作 **das thukydideische Pragma**。古希腊语 **πρᾶγμα**（pragma，复数 **πράγματα**）意为「实务、政治事变、既成行动」，希腊化时代史学家波利比乌斯由此确立「实务史学」（**πραγματικὴ ἱστορία**）概念。修昔底德在《伯罗奔尼撒战争史》（卷一第 21—22 章）中摒弃神话传闻与神意裁判，以严格核验当事人证词、从世俗权力政治与人性动因出发重构事件内在因果链条为史学准则。'
        },
        {
          id: 'g-pe-vb-02',
          anchor: '马基雅维利在印度固然不乏先驱',
          content:
            '指古印度孔雀王朝开国宰相考底利耶（Kauṭilya，又称遮那迦，约公元前四世纪）名下的梵文治国方略巨著《政事论》（**Arthaśāstra**）。该书失传已久的梵文写本于 1905 年在迈索尔重见天日，1909 年由沙玛萨斯特里首次校勘刊行，韦伯在《印度教与佛教》中屡加征引。全书撇开宗教道德说教，系统阐述君主如何凭借密探监控、财政垄断、刑罚威慑与远交近攻的「曼荼罗」外交权谋维持并扩张王权。'
        },
        {
          id: 'g-pe-vb-03',
          anchor: '弥曼差学派',
          content:
            '梵文 **Mīmāṃsā**（意为「审思、考究」），古印度婆罗门教六大正统哲学流派之一，以阇弥尼（Jaimini）所传《弥曼差经》为根本经典。该派为精确阐释《吠陀》祭祀仪轨经文中的命令句与禁令，发展出一套严密的语义学与条文解释通则，后世印度传统法典注疏家将其广泛移植于家产分割、债务继承与礼法效力的法学释义。'
        },
        {
          id: 'g-pe-vb-04',
          anchor: '教会法',
          content:
            '西方天主教会自十二世纪波伦亚法学家格拉提安编纂《教令集》（**Decretum Gratiani**，约 1140 年）及历代教宗教令汇编形成的独立理性法体系（**ius canonicum**）。它在罗马法形式逻辑训练的基础上创立了社团法人（**persona ficta**）制度、职权管辖原则与书面诉讼程序法，成为西方近代世俗国家立法与理性科层行政的重要制度母体。'
        }
      ]
    },
    {
      id: 'pe-vb-p03',
      type: 'paragraph',
      num: '§ 03',
      original:
        'Aehnlich in der Kunst. Das musikalische Gehör war bei anderen Völkern anscheinend eher feiner entwickelt als heute bei uns; jedenfalls nicht minder fein. Polyphonie verschiedener Art war weithin über die Erde verbreitet, Zusammenwirken einer Mehrheit von Instrumenten und auch das Diskantieren findet sich anderwärts. Alle unsere rationalen Tonintervalle waren auch anderwärts berechnet und bekannt. Aber rationale harmonische Musik: – sowohl Kontrapunktik wie Akkordharmonik, – Bildung des Tonmaterials auf der Basis der drei Dreiklänge mit der harmonischen Terz, unsre, nicht distanzmäßig, sondern in rationaler Form seit der Renaissance harmonisch gedeutete Chromatik und Enharmonik, unser Orchester mit seinem Streichquartett als Kern und der Organisation des Ensembles der Bläser, der Generalbaß, unsre Notenschrift (die erst das Komponieren und Ueben moderner Tonwerke, also ihre ganze Dauerexistenz überhaupt, ermöglicht), unsre Sonaten, Symphonien, Opern, – obwohl es Programmusik, Tonmalerei, Tonalteration und Chromatik als Ausdrucksmittel in den verschiedensten Musiken gab, – und als Mittel zu dem alle unsre Grundinstrumente: Orgel, Klavier, Violine: dies alles gab es nur im Okzident.',
      zh: '艺术领域的情况亦复如此。其他民族的音乐听觉看来毋宁比今日的我们发育得更为敏锐，至少绝不逊色。各式各样的复音音乐曾广泛分布于世界各地，多种乐器的合奏乃至高音对位唱奏在其他地方也同样可见。我们所有的理性音程在其他地方也都曾被推算出来并为人熟知。然而，**理性的和声音乐**——无论是对位法还是和弦和声学——以带有和声三度的三个三和弦为基础对音材所作的建构，我们那种并非按音距划分、而是自文艺复兴以来以理性形式从和声上加以诠释的半音体系与等音体系，我们以弦乐四重奏为核心并配以管乐合奏编制的管弦乐队，[通奏低音]{#g-pe-vb-05}，我们的记谱法（正是它才使现代音乐作品的创作与排练、从而使作品的持久存续本身成为可能），我们的奏鸣曲、交响曲与歌剧（尽管标题音乐、音画描摹、变音与半音手法作为表现手段在形形色色的音乐传统中都曾存在），以及作为实现这一切之手段的我们所有基本乐器——管风琴、钢琴、小提琴：所有这一切，都唯有在西方才存在过。',
      glosses: [
        {
          id: 'g-pe-vb-05',
          anchor: '通奏低音',
          content:
            '德语 **Generalbaß**（意大利语 **basso continuo**，亦称数字低音），约 1600 年前后随巴洛克歌剧与器乐兴起于西欧的作曲与伴奏体系：作曲家写出连贯的独立低音声部，并在音符上方或下方标以阿拉伯数字指示和弦音程，由管风琴或羽管键琴演奏者依声部连接规则即兴填充和声。它在西方音乐史上标志着多声部思维从横向线条对位向纵向主、属、下属三大三和弦功能和声体系的转型（韦伯遗稿《音乐的理性与社会学基础》对此有专门考论）。'
        }
      ]
    },
    {
      id: 'pe-vb-p04',
      type: 'paragraph',
      num: '§ 04',
      original:
        'Spitzbogen hat es als Dekorationsmittel auch anderwärts, in der Antike und in Asien, gegeben; angeblich war auch das Spitzbogen-Kreuzgewölbe im Orient nicht unbekannt. Aber die rationale Verwendung des gotischen Gewölbes als Mittel der Schub verteilung und der Ueberwölbung beliebig geformter Räume und, vor allem, als konstruktives Prinzip großer Monumentalbauten und Grundlage eines die Skulptur und Malerei einbeziehenden Stils, wie sie das Mittelalter schuf, fehlen anderweitig. Ebenso aber fehlt, obwohl die technischen Grundlagen dem Orient entnommen waren, jene Lösung des Kuppelproblems und jene Art von »klassischer« Rationalisierung der gesamten Kunst – in der Malerei durch rationale Verwendung der Linear- und Luftperspektive – welche die Renaissance bei uns schuf. Produkte der Druckerkunst gab es in China. Aber eine gedruckte: eine nur für den Druck berechnete, nur durch ihn lebensmögliche Literatur: »Presse« und »Zeitschriften« vor allem, sind nur im Okzident entstanden. Hochschulen aller möglichen Art, auch solche, die unsern Universitäten oder doch unsern Akademien äußerlich ähnlich sahen, gab es auch anderwärts (China, Islam). Aber rationalen und systematischen Fachbetrieb der Wissenschaft: das eingeschulte Fachmenschentum, gab es in irgendeinem an seine heutige kulturbeherrschende Bedeutung heranreichenden Sinn nur im Okzident. Vor allem: den Fachbeamten, den Eckpfeiler des modernen Staats und der modernen Wirtschaft des Okzidents. Für ihn finden sich nur Ansätze, die nirgends in irgendeinem Sinn so konstitutiv für die soziale Ordnung wurden wie im Okzident. Natürlich ist der »Beamte«, auch der arbeitsteilig spezialisierte Beamte, eine uralte Erscheinung der verschiedensten Kulturen. Aber die absolut unentrinnbare Gebanntheit unserer ganzen Existenz, der politischen, technischen und wirtschaftlichen Grundbedingungen unseres Daseins, in das Gehäuse einer fachgeschulten Beamtenorganisation, den technischen, kaufmännischen, vor allem aber den juristisch geschulten staatlichen Beamten als Träger der wichtigsten Alltagsfunktionen des sozialen Lebens, hat kein Land und keine Zeit in dem Sinn gekannt, wie der moderne Okzident. Ständische Organisation der politischen und sozialen Verbände ist weit verbreitet gewesen. Aber schon den Ständestaat: »rex et regnum«, kannte im okzidentalen Sinn nur der Okzident. Und vollends Parlamente von periodisch gewählten »Volksvertretern«, den Demagogen und die Herrschaft von Parteiführern als parlamentarisch verantwortliche »Minister« hat – obwohl es natürlich »Parteien« im Sinn von Organisationen zur Eroberung und Beeinflussung der politischen Macht in aller Welt gegeben hat – nur der Okzident hervorgebracht. Der »Staat« überhaupt im Sinn einer politischen Anstalt, mit rational gesatzter »Verfassung«, rational gesatztem Recht und einer an rationalen, gesatzten Regeln: »Gesetzen«, orientierten Verwaltung durch Fachbeamte, kennt, in dieser für ihn wesentlichen Kombination der entscheidenden Merkmale, ungeachtet aller anderweitigen Ansätze dazu, nur der Okzident.',
      zh: '尖拱作为装饰手段，在古典古代与亚洲等其他地方也曾出现过；据说尖拱十字交叉拱顶在东方亦非无人知晓。但是，像西方中世纪所创造的那样，对哥特式拱顶加以理性运用，将其作为分散侧推力、在任意形状空间上方架设拱顶的手段，尤其将其作为大型纪念性建筑的结构原则以及统摄雕塑与绘画之整体风格的根基，在其他地方却付诸阙如。同样，尽管穹顶建筑的技术基础取自东方，其他地方也缺乏我们这里由文艺复兴所创造的那种解决穹顶难题的方案，以及对整个艺术所施行的那种「古典式」理性化——在绘画中则体现为对线透视与空气透视的理性运用。印刷术的产物在中国早已存在；但一种专门为印刷而筹划、唯有凭借印刷才得以存活的印刷文献——首先是「报刊」与「期刊」——却只在西方才诞生出来。形形色色的高等学府，甚至在外观上与我们的大学、至少与我们的研究院颇为相似的机构，在其他地方（中国、伊斯兰世界）也都存在过；然而，对学术实行理性而系统的分科专业化经营——即受过专门训练的**专业人**群体——若就任何足以接近其今日主宰文化之重大意义而言，却唯独存在于西方。首先便是**专业官吏**——西方现代国家与现代经济的基石。在其他地方只能看到它的零星雏形，却从未在任何地方、以任何意义像在西方这样成为整个社会秩序的构成性支柱。诚然，「官吏」——乃至按分工专门化的官吏——是各种不同文化中由来已久的古老现象；但是，我们的全部生存，我们此在的政治、技术与经济基本条件，竟如此绝对无可逃遁地被禁锢在一套受过专业训练的官僚组织外壳之中，由受过技术训练、商业训练、尤其是受过法学训练的国家官吏来充当社会生活最重要日常职能的担纲者——这在任何其他国度与任何其他时代，都未曾以现代西方这样的意义存在过。政治团体与社会团体的等级制组织曾广泛存在；但哪怕是西方意义上[「君王与王国」二元并立的等级制国家]{#g-pe-vb-06}，也唯独西方才知晓。至于由定期选举产生的「人民代表」所组成的议会，以及政治鼓动家与作为对议会负责之「内阁大臣」的政党领袖的统治——尽管旨在夺取和影响政治权力的组织意义上的「党派」自然举世皆有——更是唯独西方才孕育出来的产物。总之，作为一种政治强制机构意义上的**「国家」**——拥有理性制定的「宪法」、理性制定的法律，以及由专业官吏依照理性制定的规则（即「法律」）来推行的行政管理——就这些决定性特征对它而言至关重要的特定组合来说，无论其他地方有过多少零星端倪，都唯有西方才知晓。',
      glosses: [
        {
          id: 'g-pe-vb-06',
          anchor: '「君王与王国」二元并立的等级制国家',
          content:
            '原文作 **Ständestaat: »rex et regnum«**。拉丁法政术语 **rex et regnum**（君王与王国共同体）指十三至十七世纪西欧特有的双元宪政结构：世袭君主并不垄断全部行政与军事手段，贵族、教士与特许自治城市组成等级议会（如英格兰议会、法兰西三级会议、神圣罗马帝国及各领地等级议会），作为「王国（**regnum**）」的权利主体握有征税同意权与既有司法特权，与君主通过契约式权利划界共享统治权。'
        }
      ]
    },
    {
      id: 'pe-vb-p05',
      type: 'paragraph',
      num: '§ 05',
      original:
        'Und so steht es nun auch mit der schicksalsvollsten Macht unsres modernen Lebens: dem Kapitalismus.',
      zh: '而我们现代生活中最具命运决定性的那股力量——**资本主义**——情况也同样如此。'
    },
    {
      id: 'pe-vb-p06',
      type: 'paragraph',
      num: '§ 06',
      original:
        '»Erwerbstrieb«, »Streben nach Gewinn«, nach Geldgewinn, nach möglichst hohem Geldgewinn hat an sich mit Kapitalismus gar nichts zu schaffen. Dies Streben fand und findet sich bei Kellnern, Aerzten, Kutschern, Künstlern, Kokotten, bestechlichen Beamten, Soldaten, Räubern, Kreuzfahrern, Spielhöllenbesuchern, Bettlern: – man kann sagen: bei »all sorts and conditions of men«, zu allen Epochen aller Länder der Erde, wo die objektive Möglichkeit dafür irgendwie gegeben war und ist. Es gehört in die kulturgeschichtliche Kinderstube, daß man diese naive Begriffsbestimmung ein für allemal aufgibt. Schrankenloseste Erwerbsgier ist nicht im mindesten gleich Kapitalismus, noch weniger gleich dessen »Geist«. Kapitalismus kann geradezu identisch sein mit Bändigung, mindestens mit rationaler Temperierung, dieses irrationalen Triebes. Allerdings ist Kapitalismus identisch mit dem Streben nach Gewinn, im kontinuierlichen, rationalen kapitalistischen Betrieb: nach immer erneutem Gewinn: nach »Rentabilität«. Denn er muß es sein. Innerhalb einer kapitalistischen Ordnung der gesamten Wirtschaft würde ein kapitalistischer Einzelbetrieb, der sich nicht an der Chance der Erzielung von Rentabilität orientierte, zum Untergang verurteilt sein. – Definieren wir zunächst einmal etwas genauer als es oft geschieht. Ein »kapitalistischer« Wirtschaftsakt soll uns heißen zunächst ein solcher, der auf Erwartung von Gewinn durch Ausnützung von Tausch-Chancen ruht: auf (formell) friedlichen Erwerbschancen also. Der (formell und aktuell) gewaltsame Erwerb folgt seinen besonderen Gesetzen und es ist nicht zweckmäßig (so wenig man es jemand verbieten kann) ihn mit dem (letztlich) an Tauschgewinn-Chancen orientierten Handeln unter die gleiche Kategorie zu stellen. Wo kapitalistischer Erwerb rational erstrebt wird, da ist das entsprechende Handeln orientiert an Kapitalrechnung. Das heißt: es ist eingeordnet in eine planmäßige Verwendung von sachlichen oder persönlichen Nutzleistungen als Erwerbsmittel derart: daß der bilanzmäßig errechnete Schlußertrag der Einzelunternehmung an geldwertem Güterbesitz (oder der periodisch bilanzmäßig errechnete Schätzungswert des geldwerten Güterbesitzes eines kontinuierlichen Unternehmungsbetriebs) beim Rechnungsabschluß das »Kapital«: d.h. den bilanzmäßigen Schätzungswert der für den Erwerb durch Tausch verwendeten sachlichen Erwerbsmittel übersteigen (bei der Dauerunternehmung also: immer wieder übersteigen) soll. Einerlei ob es sich um einen Komplex von in natura einem reisenden Kaufmann in Kommenda gegebenen Waren handelt, deren Schlußertrag wiederum in erhandelten anderen Waren in natura bestehen kann, oder: um ein Fabrikanwesen, dessen Bestandteile Gebäude, Maschinen, Vorräte an Geld, Rohstoffen, Halb- und Fertigprodukten, Forderungen darstellen, denen Verbindlichkeiten gegenüberstehen: – stets ist das Entscheidende: daß eine Kapitalrechnung in Geld aufgemacht wird, sei es nun in modern buchmäßiger oder in noch so primitiver und oberflächlicher Art. Sowohl bei Beginn des Unternehmens: Anfangsbilanz, wie vor jeder einzelnen Handlung: Kalkulation, wie bei der Kontrolle und Ueberprüfung der Zweckmäßigkeit: Nachkalkulation, wie beim Abschluß behufs Feststellung: was als »Gewinn« entstanden ist: Abschlußbilanz. Die Anfangsbilanz einer Kommenda ist z.B. die Feststellung des zwischen den Parteien geltensollenden Geldwertes der hingegebenen Güter, – soweit sie nicht schon Geldform haben –, ihre Abschlußbilanz die der Verteilung von Gewinn oder Verlust am Schluß zugrunde gelegte Abschätzung; Kalkulation liegt – im Rationalitätsfall – jeder einzelnen Handlung des Kommendanehmers zugrunde. Daß eine wirklich genaue Rechnung und Schätzung ganz unterbleibt: rein schätzungsmäßig oder einfach traditionell und konventionell verfahren wird, kommt in jeder Form von kapitalistischer Unternehmung bis heute vor, wo immer die Umstände nicht zu genauer Rechnung drängen. Aber das sind Punkte, die nur den Grad der Rationalität des kapitalistischen Erwerbs betreffen.',
      zh: '「营利冲动」、「追求利润」——追求金钱利润、追求尽可能高额的金钱利润——就其本身而言，与资本主义毫无干系。这种追求过去和现在都存在于跑堂侍者、医生、车夫、艺术家、交际花、贪官污吏、士兵、强盗、十字军战士、赌徒、乞丐身上——可以说，存在于[「形形色色、各等境况之人」]{#g-pe-vb-07}身上，遍及地球上一切国度与一切时代，只要在那里多少具备实现这种追求的客观可能性。一劳永逸地抛弃这种幼稚的概念界定，属于文化史研究的启蒙常识。毫无节制的贪财欲丝毫也不等于资本主义，更不等于资本主义的「精神」。恰恰相反，资本主义倒完全可以等同于对这种非理性冲动的驯服，或者至少是对它的理性节制。诚然，资本主义确实等同于在持续运转的、理性的资本主义经营中追求利润——追求周而复始、不断更新的利润，亦即追求**「盈利能力」**。因为它不得不如此：在整个经济的资本主义秩序内部，任何一家不以获取盈利之机会为取向的个别资本主义企业，都注定难逃覆灭的命运。——不妨先比通常的做法更精确一点来下个定义。我们所谓一项「资本主义的」经济行动，首先是指这样一种行动：它建立在通过利用交换机会来博取利润的预期之上，亦即建立在（形式上）和平的获利机会之上。至于（形式上与实际上）诉诸暴力的强夺获利，则遵循其自身特殊的法则；虽然谁也无权禁止别人这么做，但把它与（归根到底）以交换获利机会为取向的行动归入同一个范畴，却绝非妥当之举[^fn-pe-vb-1]。凡以理性方式追求资本主义营利的地方，相应的行动都是以**资本核算**为取向的。也就是说，这种行动被纳入对物的效用或人的劳务作为营利手段的有计划运用之中，从而在账目结算时，使单次企业经营按资产负债表算出的可折合货币之财货占有的最终收益（或者一家持续经营的企业按定期资产负债表算出的可折合货币之财货占有的评估价值），必须超出「资本」——亦即超出用于通过交换来营利的各项物质营利手段在资产负债表上的评估价值（对于持续经营的企业而言，便是必须一次又一次地超出这一价值）。无论所涉及的是一批按[康门达契约]{#g-pe-vb-08}以实物形态托付给远行商人的货物（其最终收益同样可以由贸易换回的其他实物商品构成），还是一座工厂产业（其资产由厂房建筑、机器设备、货币储备、原材料、半成品与制成品以及各项债权构成，并与各项负债相对应）——在所有情况下，决定性的关键始终在于：**必须以货币为单位编制资本核算**，不管这种核算是采用现代簿记形式，还是采取无论多么原始粗略的方式。无论是在业务开办之初编制**期初资产负债表**，在每一项具体行动之前进行**事前估算**，在监督与核查行动是否合乎目的时进行**事后核算**，还是在业务终结、旨在查明究竟产生了多少「利润」时编制**期末决算表**，皆莫不如此。例如，一桩康门达贸易的期初资产负债表，就是确定所交付财物（倘若它们本身尚未采取货币形态）在当事双方之间约定认可的货币价值；其期末决算表，则是终结时据以分配盈亏的估值；而在理性经营的情形下，康门达受托商人的每一笔具体交易，都以核算估价为基础。至于完全不做真正精确的计算与估价，仅凭粗略估摸、或者干脆沿袭传统与惯例行事，这种现象在任何形态的资本主义企业中直到今天依然屡见不鲜——只要外部情势尚未迫使人们非做精确核算不可。但这些都只是涉及资本主义营利之理性化程度高低的问题。',
      authorNotes: [
        {
          id: 'fn-pe-vb-1',
          original:
            'Hier wie in einigen anderen Punkten scheide ich mich auch von unserem verehrten Meister Lujo Brentano (in dessen später zu zitierenden Werk). Und zwar zunächst terminologisch. Weiterhin aber auch sachlich. Es scheint mir nicht zweckmäßig, so heterogene Dinge, wie den Beuteerwerb und den Erwerb durch Leitung einer Fabrik unter dieselbe Kategorie zu bringen, noch weniger: als »Geist« des Kapitalismus – im Gegensatz zu anderen Erwerbsformen – jedes Streben nach Erwerb von Geld zu bezeichnen, weil mit dem zweiten m. E. alle Präzision der Begriffe, mit dem ersten vor allem die Möglichkeit: das Spezifische des okzidentalen Kapitalismus gegenüber anderen Formen herauszuarbeiten, verloren wird. Auch in G. Simmels »Philosophie des Geldes« ist »Geldwirtschaft ›und‹ Kapitalismus« viel zu sehr gleichgesetzt, zum Schaden auch der sachlichen Darlegungen. In W. Sombarts Schriften, vor allem auch der neuesten Auflage seines schönen Hauptwerks über den Kapitalismus, tritt – wenigstens von meinem Problem aus gesehen – das Spezifische des Okzidentes: die rationale Arbeitsorganisation, sehr stark zugunsten von Entwicklungsfaktoren zurück, welche überall in der Welt wirksam waren.',
          zh: '在这一点以及另外若干要点上，我也与我们敬重的前辈大师卢约·布伦塔诺（见其后文将引述的著作）分道扬镳。这种分歧首先体现在术语界定上，但进一步也涉及实质内容。在我看来，把劫掠战利品的获利与通过经营管理一家工厂的获利这样截然异质的事物归入同一个范畴，绝非妥当之举；更不妥当的是，把一切追求获取金钱的努力——在与其它获利形式相对立的意义上——统统称为资本主义「精神」：因为照我的看法，后一种做法会彻底丧失概念的一切精确性，而前一种做法则首先会丧失将西方资本主义有别于其他形态的独特之处提炼出来的可能性。在格奥尔格·齐美尔的《货币哲学》中，「货币经济」与「资本主义」也被过分混为一谈，以致损害了其实质论述。而在维尔纳·桑巴特的著作中——尤其是他那部论述资本主义的出色代表作的最新修订版里——至少从我所关注的问题视角来看，西方的独特之处，即**理性的劳动组织**，也在极大程度上退居幕后，让位给了那些在世界各地都曾起过作用的一般发展因素。'
        }
      ],
      glosses: [
        {
          id: 'g-pe-vb-07',
          anchor: '「形形色色、各等境况之人」',
          content:
            '韦伯在德文原句中直接嵌入英文熟语 **all sorts and conditions of men**，典出英国圣公会 1662 年定本《公祷书》（**Book of Common Prayer**，由剑桥伊曼纽尔学院神学家彼得·冈宁撰词）晨祷礼仪中的《为人类各等境况祈祷文》（“O God, the Creator and Preserver of all mankind, we humbly beseech thee for all sorts and conditions of men...”）。'
        },
        {
          id: 'g-pe-vb-08',
          anchor: '康门达契约',
          content:
            '德语 **Kommenda**，源自中世纪拉丁语 **commenda**（托付、寄存），十至十四世纪地中海海上贸易（威尼斯、热那亚、比萨）及伊斯兰商贸（**qirāḍ**）通行的单次航海资本合伙契约：留居本土的出资人提供商品或货币资本，由航海行商携往海外交易；返航结算时倘遇海难或亏损概由出资人承担（行商仅损失劳务），倘有盈利则按约定比例（通常出资人得四分之三、行商得四分之一）分成，系近代大陆法系两合公司（**Kommanditgesellschaft**）的制度前身。'
        }
      ]
    },
    {
      id: 'pe-vb-p07',
      type: 'paragraph',
      num: '§ 07',
      original:
        'Es kommt für den Begriff nur darauf an: daß die tatsächliche Orientierung an einer Vergleichung des Geldschätzungserfolges mit dem Geldschätzungseinsatz, in wie primitiver Form auch immer, das wirtschaftliche Handeln entscheidend bestimmt. In diesem Sinne nun hat es »Kapitalismus« und »kapitalistische« Unternehmungen, auch mit leidlicher Rationalisierung der Kapitalrechnung, in allen Kulturländern der Erde gegeben, soweit die ökonomischen Dokumente zurückreichen. In China, Indien, Babylon, Aegypten, der mittelländischen Antike, dem Mittelalter so gut wie in der Neuzeit. Nicht nur ganz isolierte Einzelunternehmungen, sondern auch Wirtschaften, welche gänzlich auf immer neue kapitalistische Einzelunternehmungen eingestellt waren und auch kontinuierliche »Betriebe«, – obwohl gerade der Handel lange Zeit nicht den Charakter unsrer Dauerbetriebe, sondern wesentlich den einer Serie von Einzelunternehmungen an sich trug und erst allmählich innerer (»branchenmäßig« orientierter) Zusammenhang in das Verhalten gerade der Großhändler hineinkam. Jedenfalls: die kapitalistische Unternehmung und auch der kapitalistische Unternehmer, nicht nur als Gelegenheits-, sondern auch als Dauerunternehmer, sind uralt und waren höchst universell verbreitet.',
      zh: '就这一概念而言，唯一关键的是：把以货币估值的最终收益同以货币估值的初始投入加以比较，并以这种比较（无论其形式多么原始）作为实际取向，决定性地支配着经济行动。在这个意义上，只要经济文献的记载所能追溯到的地方，地球上所有文明国度都曾存在过「资本主义」与「资本主义的」企业，甚至也不乏资本核算已达到相当理性化程度的形态——在中国、印度、巴比伦、埃及、地中海古典古代与中世纪，一如在近代。而且存在的不仅是完全孤立的单次冒险企业，还有完全着眼于不断发起新的单次资本主义企业的经济体，乃至持续运转的「经营实体」——尽管恰恰是商业在漫长岁月里并不具备我们今日常设企业的性质，而本质上呈现为一连串单次营利事业的集合，直到后来，在恰恰是大批发商的经营行为中才逐渐形成内在的（按「行业部门」定向的）连贯脉络。无论如何，资本主义企业与资本主义企业家——不仅作为临时偶发的企业家，而且作为长期持续经营的企业家——都是由来已久且极其普遍地遍布世界各地的。'
    },
    {
      id: 'pe-vb-p08',
      type: 'paragraph',
      num: '§ 08',
      original:
        'Nun hat aber der Okzident ein Maß von Bedeutung und, was dafür den Grund abgibt: Arten, Formen und Richtungen von Kapitalismus hervorgebracht, die anderwärts niemals bestanden haben. Es hat in aller Welt Händler: Groß- und Detailhändler, Platz- und Fernhändler, es hat Darlehensgeschäfte aller Art, es hat Banken mit höchst verschiedenen, aber doch denjenigen wenigstens etwa unsres 16. Jahrhunderts im Wesen ähnlichen Funktionen gegeben; Seedarlehen, Kommenden und kommanditeartige Geschäfte und Assoziationen, sind auch betriebsmäßig, weit verbreitet gewesen. Wo immer Geldfinanzen der öffentlichen Körperschaften bestanden, da erschien der Geldgeber: in Babylon, Hellas, Indien, China, Rom: für die Finanzierung vor allem der Kriege und des Seeraubes, für Lieferungen und Bauten aller Art, bei überseeischer Politik als Kolonialunternehmer, als Plantagenerwerber und -betreiber mit Sklaven oder direkt oder indirekt gepreßten Arbeitern, für Domänen-, Amts-und vor allem: für Steuerpacht, für die Finanzierung von Parteichefs zum Zwecke von Wahlen und von Kondottieren zum Zweck von Bürgerkriegen und schließlich: als »Spekulant« in geldwerten Chancen aller Art. Diese Art von Unternehmerfiguren: die kapitalistischen Abenteurer, hat es in aller Welt gegeben. Ihre Chancen waren – mit Ausnahme des Handels und der Kredit- und Bankgeschäfte – dem Schwerpunkt nach entweder rein irrational-spekulativen Charakters oder aber sie waren an dem Erwerb durch Gewaltsamkeit, vor allem dem Beuteerwerb: aktuell-kriegerischer oder chronisch-fiskalischer Beute (Untertanen-Ausplünderung), orientiert.',
      zh: '然而，西方却使资本主义获得了前所未有的重要地位，而造就这一地位的根源则在于：西方孕育出了其他任何地方都从未存在过的资本主义类型、形式与方向。世界各地都曾有过商人——批发商与零售商、本地坐贾与远途行商；都曾有过形形色色的借贷业务；都曾有过职能千差万别、但本质上至少与我们十六世纪的银行大体相似的钱庄银号；海事借贷、康门达契约以及类似两合公司的交易与合伙组织，甚至作为常设业务，也曾广泛流行。凡是公共团体实行货币财政的地方，放贷金主便应运而生——在巴比伦、希腊、印度、中国、罗马莫不如此：他们主要为战争与海盗劫掠提供融资，承包各类物资供应与土木工程；在海外扩张政策中充当殖民企业家，购置并经营驱使奴隶或直接、间接强征劳力耕作的种植园；承包王室领地、买卖官职，尤其是承包赋税征收；为竞选而资助党派头目，为内战而资助[雇佣兵队长]{#g-pe-vb-09}；最后，则是作为博取一切可折合货币之机会的「投机商」。这类企业家形象——**资本主义冒险家**——在全世界都曾存在过。除常规贸易以及信贷与银行业务之外，他们的获利机会就其重心而言，要么具有纯粹非理性的投机性质，要么便是以诉诸暴力的强夺获利为取向，尤其是以掠夺战利品为取向：无论是眼下直接靠战争劫掠战利品，还是长期靠财政搜刮战利品（即对臣民的榨取掠夺）。',
      glosses: [
        {
          id: 'g-pe-vb-09',
          anchor: '雇佣兵队长',
          content:
            '原文作 **Kondottieren**（意大利语 **condottieri**，源自意为雇佣军承包契约的 **condotta**），指十四至十六世纪意大利各城市共和国、君主领地与教宗国普遍雇用的职业雇佣军首领。他们以军事企业家的运作方式招募跨国职业武装，与市政当局或金融财团签订定期作战合同，依靠信贷融资、军饷抽成与战俘赎金获取暴利。'
        }
      ]
    },
    {
      id: 'pe-vb-p09',
      type: 'paragraph',
      num: '§ 09',
      original:
        'Der Gründer-, Großspekulanten-, Kolonial- und der moderne Finanzierungskapitalismus schon im Frieden, vor allem aber aller spezifisch kriegsorientierte Kapitalismus tragen auch in der okzidentalen Gegenwart noch oft dies Gepräge und einzelne – nur: einzelne – Teile des internationalen Großhandels stehen ihm, heute wie von jeher, nahe. Aber der Okzident kennt in der Neuzeit daneben eine ganz andere und nirgends sonst auf der Erde entwickelte Art des Kapitalismus: die rational-kapitalistische Organisation von (formell) freier Arbeit. Nur Vorstufen dafür finden sich anderwärts. Selbst die Organisation unfreier Arbeit hat ja nur in den Plantagen und, in sehr begrenztem Maß, in den Ergasterien der Antike eine gewisse Rationalitätsstufe erreicht, eine eher noch geringere in den Fronhöfen und Gutsfabriken oder grundherrlichen Hausindustrien mit Leibeigenen- oder Hörigenarbeit in der beginnenden Neuzeit. Für freie Arbeit finden sich selbst eigentliche »Hausindustrien« außerhalb des Okzidents nur vereinzelt sicher bezeugt und die natürlich überall sich findende Taglöhnerverwendung hat mit sehr wenigen und sehr besonders, jedenfalls aber: sehr abweichend von modernen Betriebsorganisationen gearteten Ausnahmen (besonders: Staatsmonopolbetrieben) nicht zu Manufakturen und nicht einmal zu einer rationalen Lehrorganisation des Handwerks vom Gepräge des okzidentalen Mittelalters geführt. Die an den Chancen des Gütermarktes, nicht an gewalt-politischen oder an irrationalen Spekulationschancen, orientierte, rationale Betriebsorganisation ist aber nicht die einzige Sondererscheinung des okzidentalen Kapitalismus. Die moderne rationale Organisation des kapitalistischen Betriebs wäre nicht möglich gewesen ohne zwei weitere wichtige Entwicklungselemente: die Trennung von Haushalt und Betrieb, welche das heutige Wirtschaftsleben schlechthin beherrscht und, damit eng zusammenhängend, die rationale Buchführung. Oertliche Trennung der Werk- oder Verkaufsstätten von der Behausung findet sich auch sonst (im orientalischen Bazar und in den Ergasterien anderer Kulturgebiete). Und auch die Schaffung von kapitalistischen Assoziationen mit gesonderter Betriebsrechnung findet sich in Ostasien wie im Orient und in der Antike. Aber: gegenüber der modernen Verselbständigung der Erwerbsbetriebe sind das doch nur Ansätze. Vor allem aus dem Grunde, weil die inneren Mittel dieser Selbständigkeit: sowohl unsre rationale Betriebsbuchführung wie unsre rechtliche Sonderung von Betriebsvermögen und persönlichem Vermögen ganz fehlen oder nur in Anfängen entwickelt sind. Die Entwicklung hat überall sonst dazu geneigt, Erwerbsbetriebe als Teile eines fürstlichen oder grundherrlichen Großhaushalts (des »Oikos«) entstehen zu lassen: eine, wie schon Rodbertus erkannt hatte, bei mancher scheinbaren Verwandtschaft doch höchst abweichende, geradezu entgegengesetzte, Entwicklung.',
      zh: '哪怕在今日的西方，和平时期的公司发起人资本主义、大投机商资本主义、殖民资本主义与现代金融集资资本主义，尤其是一切专门围绕战争运转的资本主义，往往仍带有这种烙印；国际大宗贸易中的个别部分——但也仅仅是个别部分——今天也一如既往地与它相去不远。然而除此之外，近代西方还知晓一种截然不同、在地球上其他任何地方都从未发展起来的资本主义形态：**对（形式上）自由劳动的理性资本主义组织**。在其他地方，只能找到这种形态的若干前奏。就连对不自由劳动的组织，也唯有在种植园里、以及在极其有限的程度上于古典古代的[奴隶作坊]{#g-pe-vb-10}里，才达到过某种理性化水准；而在近代初期使用农奴或依附农劳力的领主庄园、庄园工场或领主家庭手工业中，其理性化程度毋宁还要更低。至于自由劳动，在西方以外，哪怕是严格意义上的「家庭工业」，有确凿证据可考的也仅属零星个例；而世界各地自然随处可见的日工雇佣，除了极少数性质非常特殊、无论如何都与现代企业组织大相径庭的例外（尤其是国家专卖工场）之外，既未孕育出工场手工业，甚至也未催生出具有西方中世纪风貌的那种理性的手工业学徒培训组织。不过，这种以商品市场机会——而非暴力政治机会或非理性投机机会——为取向的理性企业组织，还并非西方资本主义唯一的独特现象。现代资本主义企业的理性组织，倘若没有另外两项至关重要的发展要素，同样是不可能实现的：其一是绝对主宰着今日经济生活的**家计与企业的分离**，其二是与之紧密相连的**理性簿记**。作坊或店铺与居所在空间场所上的分离，在其他地方诚然也可见到（如东方的巴扎集市与其他文化区域的作坊）；设立拥有独立业务账目的资本主义合伙组织，在东亚、近东与古典古代同样有迹可循。但是，与现代营利企业的独立化相比，那些终究只是初步的萌芽。首要原因就在于，支撑这种独立性的内在手段——无论是我们理性的企业簿记，还是我们在法律上对企业财产与个人私产所作的严格划分——在其他地方要么全然阙如，要么仅仅停留在雏形阶段[^fn-pe-vb-2]。其他一切地方的发展趋势，[正如罗德贝尔图斯早已洞察到的那样，都是倾向于让营利事业作为王侯或庄园领主大家产共同体（即「奥伊科斯」）的一部分衍生出来]{#g-pe-vb-11}：尽管表面上颇有几分相似，这却是一条大相径庭、甚或恰恰背道而驰的发展道路。',
      authorNotes: [
        {
          id: 'fn-pe-vb-2',
          original:
            "Natürlich darf der Gegensatz nicht absolut gefaßt werden. Aus dem politisch orientierten (vor allem: dem Steuerpacht-)Kapitalismus sind schon in der mittelländischen und orientalischen Antike, aber wohl auch in China und Indien, rationale Dauerbetriebe erwachsen, deren Buchführung – uns nur in kümmerlichen Bruchstücken bekannt – »rationalen« Charakter gehabt haben dürfte. Auf das engste berührt sich ferner der politisch orientierte »Abenteuer«-Kapitalismus mit dem rationalen Betriebskapitalismus in der Entstehungsgeschichte der zumeist aus politischen, kriegerisch motivierten, Geschäften entstandenen modernen Banken, auch noch der Bank von England. Der Gegensatz der Individualität Patersons z.B. – eines typischen »promoter« – zu jenen Mitgliedern des Direktoriums, welche den Ausschlag für dessen dauernde Haltung gaben und sehr bald als »The Puritan usurers of Grocers' Hall« charakterisiert wurden, ist dafür bezeichnend, ebenso die Entgleisung der Bankpolitik dieser »solidesten« Bank noch gelegentlich der South Sea-Gründung. Also: der Gegensatz ist, natürlich, ganz flüssig. Aber er ist da. Rationale Arbeitsorganisationen haben die großen promoters und financiers ebensowenig geschaffen wie – wiederum: im allgemeinen und mit Einzelausnahmen – die typischen Träger des Finanz- und politischen Kapitalismus: die Juden. Sondern das taten (als Typus!) ganz andere Leute.",
          zh: '这一对立当然不可作绝对化的理解。早在古典地中海与古代近东，乃至多半在中国和印度，从以政治为取向的资本主义（尤其是包税制资本主义）中便已生长出若干理性的常设经营机构，其簿记方式——尽管我们今天仅能见到零星残篇——想必已具备「理性的」性质。此外，在现代银行——它们大多脱胎于由政治与战争动机促成的金融交易，就连英格兰银行也不例外——的起源史中，以政治为取向的「冒险」资本主义也与理性的经营资本主义发生了最紧密的交集。举例来说，威廉·帕特森（一位典型的「投机发起人」）的个人气质，同董事会里那些决定该行长远稳健方针、并很快被人们称作「杂货商行会大厅里的清教高利贷者」的董事们之间的鲜明反差，便是极富代表性的例证；同样具有代表性的，还有这家「最稳健」的银行后来在南海公司设立风潮之际一度发生的政策脱轨。由此可见，这两种资本主义之间的界限自然是完全流动的；但这一对立确乎存在。那些大投机发起人与大金融家并没有创造出理性的劳动组织，正如金融资本主义与政治资本主义的典型担纲者——犹太人（同样就总体而言，个别例外不计）——也没有创造出理性的劳动组织一样。成就这件事的（从社会类型上说！），是截然不同的另一类人。'
        }
      ],
      glosses: [
        {
          id: 'g-pe-vb-10',
          anchor: '奴隶作坊',
          content:
            '原文作 **Ergasterien**（源自古希腊语 **ἐργαστήριον**，意为制造作坊；拉丁语借作 **ergastulum** 则兼指罗马大庄园中关押奴隶劳力的营房），指古希腊城邦（如公元前四世纪雅典演说家德摩斯梯尼之父名下雇使数十名奴隶的刀剑作坊与床榻作坊）、希腊化时代托勒密埃及与罗马帝国集中驱使购买奴隶从事手工业生产的工场。由于奴隶人身本身占用主人的购置资本，且随时面临伤病死亡与市场波动风险，无法像自由雇佣劳动那样按工时与计件进行精确的成本核算与人员调配。'
        },
        {
          id: 'g-pe-vb-11',
          anchor:
            '正如罗德贝尔图斯早已洞察到的那样，都是倾向于让营利事业作为王侯或庄园领主大家产共同体（即「奥伊科斯」）的一部分衍生出来',
          content:
            '古希腊语 **οἶκος**（oikos，德文作 **Oikos**）意为「家宅、大家产共同体」。德国经济学家卡尔·罗德贝尔图斯（Karl Rodbertus，1805—1875）在 1864—1867 年发表的《古罗马赋税史与国民经济发展的演进研究》中提出「家产经济」（**Oikenwirtschaft**）概念（后由卡尔·毕歇尔进一步系统化）：与建立在自由市场交换和独立企业核算之上的现代国民经济相反，古典古代大地产与东方王侯领主倾向于将农牧种植、手工作坊、矿冶乃至对外贸易统统吸收进同一个自给自足的领主大家计内部，依靠奴隶或依附农的贡赋劳役首先满足领主自身的消费与军事需要，仅将偶有富余的产品投放市场。'
        }
      ]
    },
    {
      id: 'pe-vb-p10',
      type: 'paragraph',
      num: '§ 10',
      original:
        'Ihre heutige Bedeutung aber haben alle diese Besonderheiten des abendländischen Kapitalismus letztlich erst durch den Zusammenhang mit der kapitalistischen Arbeitsorganisation erhalten. Auch das, was man die »Kommerzialisierung« zu nennen pflegt: die Wertpapierentwicklung und die Rationalisierung der Spekulation: die Börse, steht damit im Zusammenhang. Denn ohne kapitalistisch-rationale Arbeitsorganisation wäre dies alles, auch die Entwicklung zur »Kommerzialisierung«, soweit überhaupt möglich, nicht entfernt von der gleichen Tragweite. Vor allem für die soziale Struktur und alle mit ihr zusammenhängenden spezifisch modern-okzidentalen Probleme. Eine exakte Kalkulation: – die Grundlage alles andern, – ist eben nur auf dem Boden freier Arbeit möglich. Und wie – und weil – keine rationale Arbeitsorganisation, so – und deshalb – hat die Welt außerhalb des modernen Okzidents auch keinen rationalen Sozialismus gekannt. Gewiß: ebenso wie Stadtwirtschaft, städtische Nahrungspolitik, Merkantilismus und Wohlfahrtspolitik der Fürsten, Rationierungen, regulierte Wirtschaft, Protektionismus und Laissez-faire-Theorien (in China), so hat die Welt auch kommunistische und sozialistische Wirtschaften sehr verschiedener Gepräge gekannt: familiär, religiös oder militaristisch bedingten Kommunismus, staatssozialistische (in Aegypten), monopolkartellistische und auch Konsumentenorganisationen verschiedenster Art. Aber ebenso wie – trotzdem es doch überall einmal städtische Marktprivilegien, Zünfte, Gilden und allerhand rechtliche Scheidungen zwischen Stadt und Land in der verschiedensten Form gab, – doch der Begriff des »Bürgers« überall außer im Okzident und der Begriff der »Bourgeoisie« überall außer im modernen Okzident fehlte, so fehlte auch das »Proletariat« als Klasse und mußte fehlen, weil eben die rationale Organisation freier Arbeit als Betrieb fehlte. »Klassenkämpfe« zwischen Gläubiger- und Schuldnerschichten, Grundbesitzern und Besitzlosen oder Fronknechten oder Pächtern, Handelsinteressenten und Konsumenten oder Grundbesitzern, hat es in verschiedener Konstellation überall längst gegeben. Aber schon die okzidental-mittelalterlichen Kämpfe zwischen Verlegern und Verlegten finden sich anderwärts nur in Ansätzen. Vollends fehlt der moderne Gegensatz: großindustrieller Unternehmer und freier Lohnarbeiter. Und daher konnte es auch eine Problematik von der Art, wie sie der moderne Sozialismus kennt, nicht geben.',
      zh: '然而，西方资本主义的所有这些独特之处，归根到底只有通过与**资本主义劳动组织**结合在一起，才获得了它们今日的重大意义。就连人们通常所谓的「商业证券化」——即有价证券的发展以及投机的理性化（证券交易所）——也与此息息相关。因为倘若没有资本主义式的理性劳动组织，所有这一切——包括走向「商业证券化」的发展——即便勉强能够出现，也绝不可能具有哪怕相近的深远分量，尤其对于社会结构以及与之相连的一切现代西方特有问题而言更是如此。作为其余一切之基础的**精确核算**，恰恰唯有在自由劳动的土壤上才有可能。而正如——并且正因为——现代西方以外的世界从未有过理性的劳动组织，所以——并且正因此——它也从未有过**理性的社会主义**。诚然，正如世界其他地方也曾有过城市经济、城市的生计维持政策、君主重商主义与福利政策、配给统制、管制经济、保护主义以及（在中国出现过的）[自由放任学说]{#g-pe-vb-12}一样，世界各地也曾出现过形形色色的共产主义经济与社会主义经济：基于家族、宗教或军事体制的共产主义，（在埃及出现过的）国家社会主义经济，垄断卡特尔组织，乃至各式各样的消费者组织。但是，尽管世界各地都曾以不同形式出现过城市市场特权、行会、商帮以及城乡之间的种种法律区隔，除西方外却没有任何地方产生过**「市民」**概念，除现代西方外也没有任何地方产生过**「资产阶级」**概念；正因如此，作为阶级的**「无产阶级」**在其他地方也同样付诸阙如，而且必然付诸阙如，因为那里恰恰缺乏将自由劳动组织为企业的理性机制。债权人阶层与债务人阶层之间、土地占有者与无产贫民或劳役农奴或佃农之间、商业利益集团与消费者或土地占有者之间的「阶级斗争」，早已在不同格局下遍布各地；但哪怕是西方中世纪那种包买商与受雇家庭手工劳动者之间的斗争，在其他地方也仅有微弱的端倪，至于现代大工业企业家与自由雇佣工人之间的对立更是全然不见踪影。因此，像现代社会主义所面对的那种问题格局，在其他地方也就不可能产生。',
      glosses: [
        {
          id: 'g-pe-vb-12',
          anchor: '自由放任学说',
          content:
            '韦伯在《儒教与道教》中将中国先秦道家「无为而治」与西汉初年黄老学说、司马迁在《史记》的《货殖列传》中「善者因之，其次利道之……最下者与之争」的经济论述，以及《盐铁论》中贤良文学反对国家盐铁专卖、主张藏富于民的立场概括为中国的自由放任（**Laissez-faire**）经济理论；紧接提及的「埃及的国家社会主义」，则指希腊化时代托勒密王朝及罗马帝国治下埃及对王室土地、油料、纸草、纺织与钱庄实行的全面国家垄断与强制劳役统制体制。'
        }
      ]
    },
    {
      id: 'pe-vb-p11',
      type: 'paragraph',
      num: '§ 11',
      original:
        'In einer Universalgeschichte der Kultur ist also für uns, rein wirtschaftlich, das zentrale Problem letztlich nicht die überall nur in der Form wechselnde Entfaltung kapitalistischer Betätigung als solcher: des Abenteurertypus oder des händlerischen oder des an Krieg, Politik, Verwaltung und ihren Gewinnchancen orientierten Kapitalismus. Sondern vielmehr die Entstehung des bürgerlichen Betriebskapitalismus mit seiner rationalen Organisation der freien Arbeit. Oder, kulturgeschichtlich gewendet: die Entstehung des abendländischen Bürgertums und seiner Eigenart, die freilich mit der Entstehung kapitalistischer Arbeitsorganisation zwar im nahen Zusammenhang steht, aber natürlich doch nicht einfach identisch ist. Denn »Bürger« im ständischen Sinn gab es schon vor der Entwicklung des spezifisch abendländischen Kapitalismus. Aber freilich: nur im Abendlande. Der spezifisch moderne okzidentale Kapitalismus nun ist zunächst offenkundig in starkem Maße durch Entwicklungen von technischen Möglichkeiten mitbestimmt. Seine Rationalität ist heute wesenhaft bedingt durch Berechenbarkeit der technisch entscheidender Faktoren: der Unterlagen exakter Kalkulation. Das heißt aber in Wahrheit: durch die Eigenart der abendländischen Wissenschaft, insbesondere der mathematisch und experimentell exakt und rational fundamentierten Naturwissenschaften. Die Entwicklung dieser Wissenschaften und der auf ihnen beruhenden Technik erhielt und erhält nun andererseits ihrerseits entscheidende Impulse von den kapitalistischen Chancen, die sich an ihre wirtschaftliche Verwertbarkeit als Prämien knüpfen. Zwar nicht die Entstehung der abendländischen Wissenschaft ist durch solche Chancen bestimmt worden. Gerechnet, mit Stellenzahlen gerechnet, Algebra getrieben haben auch die Inder, die Erfinder des Positionszahlensystems, welches erst in den Dienst des sich entwickelnden Kapitalismus im Abendland trat, in Indien aber keine moderne Kalkulation und Bilanzierung schuf. Auch die Entstehung der Mathematik und Mechanik war nicht durch kapitalistische Interessen bedingt. Wohl aber wurde die technische Verwendung wissenschaftlicher Erkenntnisse: dies für die Lebensordnung unsrer Massen Entscheidende, durch ökonomische Prämien bedingt, welche im Okzident gerade darauf gesetzt waren. Diese Prämien aber flossen aus der Eigenart der Sozialordnung des Okzidents. Es wird also gefragt werden müssen: aus welchen Bestandteilen dieser Eigenart, da zweifellos nicht alle gleich wichtig gewesen sein werden. Zu den unzweifelhaft wichtigen gehört die rationale Struktur des Rechts und der Verwaltung. Denn der moderne rationale Betriebskapitalismus bedarf, wie der berechenbaren technischen Arbeitsmittel, so auch des berechenbaren Rechts und der Verwaltung nach formalen Regeln, ohne welche zwar Abenteurer-und spekulativer Händlerkapitalismus und alle möglichen Arten von politisch bedingtem Kapitalismus, aber kein rationaler privatwirtschaftlicher Betrieb mit stehendem Kapital und sicherer Kalkulation möglich ist. Ein solches Recht und eine solche Verwaltung nun stellte der Wirtschaftsführung in dieser rechtstechnischen und formalistischen Vollendung nur der Okzident zur Verfügung. Woher hat er jenes Recht? wird man also fragen müssen. Es haben, neben anderen Umständen, auch kapitalistische Interessen ihrerseits unzweifelhaft der Herrschaft des an rationalem Recht fachgeschultem Juristenstandes in Rechtspflege und Verwaltung die Wege geebnet, wie jede Untersuchung zeigt. Aber keineswegs nur oder vornehmlich sie. Und nicht sie haben jenes Recht aus sich geschaffen. Sondern noch ganz andre Mächte waren bei dieser Entwicklung tätig. Und warum taten die kapitalistischen Interessen das gleiche nicht in China oder Indien? Warum lenkten dort überhaupt weder die wissenschaftliche noch die künstlerische noch die staatliche noch die wirtschaftliche Entwicklung in diejenigen Bahnen der Rationalisierung ein, welche dem Okzident eigen sind?',
      zh: '由此可见，在一部世界文化通史中，单从纯经济角度而言，对我们来说最核心的问题，归根到底并不是资本主义活动本身那种随处可见、仅仅变换着外在形式的展开——无论是冒险家式的资本主义、商业性的资本主义，还是以战争、政治、行政及其获利机会为取向的资本主义；毋宁说，核心问题在于**拥有自由劳动之理性组织的市民经营资本主义的产生**。或者，换从文化史的角度来表述，便是**西方市民阶级的产生及其独特禀性**——它固然与资本主义劳动组织的产生关系密切，但自然并非简单地是一回事。因为早在西方特有的资本主义发展起来之前，等级意义上的「市民」便已经存在了——只不过，当然也唯独存在于西方。显而易见，现代西方特有的资本主义，首先在极大程度上是由各种技术可能性的发展共同决定的。在今天，它的理性化本质上取决于技术上起决定作用的各项因素——亦即精确核算之基础——的可计算性。而这在实际上也就意味着：它取决于西方科学的独特性质，尤其是建立在数学与实验的精确理性基础之上的自然科学的独特性质。反过来，这些科学以及建立在其基础上的技术的发展，在过去和现在又从那些作为经济回报而与科学的经济实用价值挂钩的资本主义获利机会中，获得了决定性的推动力。诚然，西方科学的起源并不是由这类获利机会所决定的。印度人也曾做过计算、用位值制数字做过运算、钻研过代数学，他们正是这套位值制记数法的发明者；然而这套记数法唯有在西方才投入正在发展的资本主义麾下效劳，在印度本土却并未创造出现代的成本核算与资产负债决算。数学与力学的起源同样并非由资本主义利益所决定。但是，对科学认识加以技术应用——这一决定着我们大众生活秩序的关键环节——却确乎是由西方恰恰悬赏于此的经济奖赏所促成的；而这些经济奖赏，又源出西方社会秩序的独特性质。因此，我们就必须进一步追问：既然这社会秩序的各项构成要素无疑并非同等重要，那么这些奖赏究竟源出其中的哪些要素？**法律与行政的理性结构**无疑属于至关重要的要素之列。因为现代理性的经营资本主义，正如需要可计算的技术劳动手段一样，也离不开可计算的法律以及依照形式规则运作的行政管理；没有这两者，冒险家资本主义、投机商贸资本主义以及形形色色受政治制约的资本主义固然照样可以存在，但拥有固定资本与可靠核算的理性私人经济企业却绝无可能存立。而唯有西方，才在法学技术与形式主义上如此臻于完善的形态下，为经济经营提供了这样一套法律和这样一套行政管理。于是人们便不得不追问：西方究竟从何处获得了这样的法律？正如每一项研究所表明的那样，除了其他情势之外，资本主义利益无疑也曾反过来为受过理性法律专门训练的法学家阶层在司法与行政中确立统治地位铺平了道路——但绝非唯独由它、甚至也绝非主要由它促成，更不是由资本主义利益凭自身创造出了那套法律。在这一演进过程中，还有截然不同的其他力量在发挥作用。而且，为什么资本主义利益在中国或印度没有成就同样的事？为什么那里的科学发展、艺术发展、国家发展乃至经济发展，总体上都没有驶入西方所特有的那些理性化轨道？'
    },
    {
      id: 'pe-vb-p12',
      type: 'paragraph',
      num: '§ 12',
      original:
        'Denn es handelt sich ja in all den angeführten Fällen von Eigenart offenbar um einen spezifisch gearteten »Rationalismus« der okzidentalen Kultur. Nun kann unter diesem Wort höchst Verschiedenes verstanden werden, – wie die späteren Darlegungen wiederholt verdeutlichen werden. Es gibt z.B. »Rationalisierungen« der mystischen Kontemplation, also: von einem Verhalten, welches, von anderen Lebensgebieten her gesehen, spezifisch »irrational« ist, ganz ebenso gut wie Rationalisierungen der Wirtschaft, der Technik, des wissenschaftlichen Arbeitens, der Erziehung, des Krieges, der Rechtspflege und Verwaltung. Man kann ferner jedes dieser Gebiete unter höchst verschiedenen letzten Gesichtspunkten und Zielrichtungen »rationalisieren«, und was von einem aus »rational« ist, kann, vom andern aus betrachtet, »irrational« sein. Rationalisierungen hat es daher auf den verschiedenen Lebensgebieten in höchst verschiedener Art in allen Kulturkreisen gegeben. Charakteristisch für deren kulturgeschichtlichen Unterschied ist erst: welche Sphären und in welcher Richtung sie rationalisiert wurden. Es kommt also zunächst wieder darauf an: die besondere Eigenart des okzidentalen und, innerhalb dieses, des modernen okzidentalen, Rationalismus zu erkennen und in ihrer Entstehung zu erklären. Jeder solche Erklärungsversuch muß, der fundamentalen Bedeutung der Wirtschaft entsprechend, vor allem die ökonomischen Bedingungen berücksichtigen. Aber es darf auch der umgekehrte Kausalzusammenhang darüber nicht unbeachtet bleiben. Denn wie von rationaler Technik und rationalem Recht, so ist der ökonomische Rationalismus in seiner Entstehung auch von der Fähigkeit und Disposition der Menschen zu bestimmten Arten praktisch-rationaler Lebensführung überhaupt abhängig. Wo diese durch Hemmungen seelischer Art obstruiert war, da stieß auch die Entwicklung einer wirtschaftlich rationalen Lebensführung auf schwere innere Widerstände. Zu den wichtigsten formenden Elementen der Lebensführung nun gehörten in der Vergangenheit überall die magischen und religiösen Mächte und die am Glauben an sie verankerten ethischen Pflichtvorstellungen. Von diesen ist in den nachstehend gesammelten und ergänzten Aufsätzen die Rede.',
      zh: '因为在上述所有展示西方独特性的事例中，显然都关乎西方文化中一种特殊形态的**「理性主义」**。不过，正如后文的论述将一再阐明的那样，在这个词的名下可以理解千差万别的东西。举例来说，对于神秘静观——亦即一种从其他生活领域看来具有典型「非理性」特征的行为——完全可以实行「理性化」，这与对经济、技术、科学研究、教育、战争、司法与行政实行理性化并无二致。不仅如此，上述每一个领域还都可以按照截然不同的终极视角与目标方向来加以「理性化」：从某一个视角看来是「理性的」东西，换从另一个视角审视，却完全可能是「非理性的」。因此，在所有文化圈的各个不同生活领域中，都曾以千姿百态的方式出现过理性化进程；真正足以标示各文化圈之间文化史差异的，在于**究竟是哪些生活领域被理性化了，以及朝着哪个方向被理性化**。因此，首要的任务依然在于：认清西方理性主义——以及在它内部，现代西方理性主义——的特殊禀性，并从发生学上解释它的起源。任何这样一种解释尝试，鉴于经济所具有的根本意义，自然首先必须考量各项经济条件。但与此同时，反向的因果关联也同样不容忽视。因为经济理性主义的产生，不仅有赖于理性的技术与理性的法律，也总体上有赖于人类采取某些特定类型的**实践理性生活作风**的能力与禀性。凡是这种能力与禀性遭到心理层面的阻力梗阻的地方，经济上理性的生活作风在发展过程中也必定会撞上沉重的内在抵抗。而在过去，无论在什么地方，塑造日常行为与生活作风最重要的构成要素，莫过于巫术力量与宗教力量，以及锚定在对它们的信仰之上的伦理义务观念。以下结集并加以增补的各篇论文，所探讨的正是这些问题。'
    },
    {
      id: 'pe-vb-p13',
      type: 'paragraph',
      num: '§ 13',
      original:
        'Es sind dabei zwei ältere Aufsätze an die Spitze gestellt, welche versuchen, in einem wichtigen Einzelpunkt der meist am schwierigsten zu fassenden Seite des Problems näher zu kommen: der Bedingtheit der Entstehung einer »Wirtschaftsgesinnung«: des »Ethos«, einer Wirtschaftsform, durch bestimmte religiöse Glaubensinhalte, und zwar an dem Beispiel der Zusammenhänge des modernen Wirtschaftsethos mit der rationalen Ethik des asketischen Protestantismus. Hier wird also nur der einen Seite der Kausalbeziehung nachgegangen. Die späteren Aufsätze über die »Wirtschaftsethik der Weltreligionen« versuchen, in einem Ueberblick über die Beziehungen der wichtigsten Kulturreligionen zur Wirtschaft und sozialen Schichtung ihrer Umwelt, beiden Kausalbeziehungen soweit nachzugehen, als notwendig ist, um die Vergleichspunkte mit der weiterhin zu analysierenden okzidentalen Entwicklung zu finden. Denn nur so läßt sich ja die einigermaßen eindeutige kausale Zurechnung derjenigen Elemente der okzidentalen religiösen Wirtschaftsethik, welche ihr im Gegensatz zu andern eigentümlich sind, überhaupt in Angriff nehmen. Diese Aufsätze wollen also nicht etwa als – sei es auch noch so gedrängte – umfassende Kulturanalysen gelten. Sondern sie betonen in jedem Kulturgebiet ganz geflissentlich das, was im Gegensatz stand und steht zur okzidentalen Kulturentwicklung. Sie sind also durchaus orientiert an dem, was unter diesem Gesichtspunkt bei Gelegenheit der Darstellung der okzidentalen Entwicklung wichtig erscheint. Ein anderes Verfahren schien bei dem gegebenen Zweck nicht wohl möglich. Aber es muß zur Vermeidung von Mißverständnissen hier auf diese Begrenztheit des Zweckes ausdrücklich hingewiesen werden. Und noch in einer anderen Hinsicht muß wenigstens der Unorientierte vor einer Ueberschätzung der Bedeutung dieser Darstellungen gewarnt werden. Der Sinologe, Indologe, Semitist, Aegyptologe wird in ihnen natürlich nichts ihm sachlich Neues finden. Wünschenswert wäre nur: daß er nichts zur Sache Wesentliches findet, was er als sachlich falsch beurteilen muß. Wie weit es gelungen ist, diesem Ideal wenigstens so nahezukommen, wie ein Nichtfachmann dazu überhaupt imstande ist, kann der Verfasser nicht wissen. Es ist ja ganz klar, daß jemand, der auf die Benützung von Uebersetzungen und im übrigen darauf angewiesen ist, über die Art der Benutzung und Bewertung der monumentalen, dokumentarischen oder literarischen Quellen sich in der häufig sehr kontroversen Fachliteratur zu orientieren, die er seinerseits in ihrem Wert nicht selbständig beurteilen kann, allen Grund hat, über den Wert seiner Leistung sehr bescheiden zu denken. Um so mehr, als das Maß der vorliegenden Uebersetzungen wirklicher »Quellen« (d.h. von Inschriften und Urkunden) teilweise (besonders für China) noch sehr klein ist im Verhältnis zu dem, was vorhanden und wichtig ist. Aus alledem folgt der vollkommen provisorische Charakter dieser Aufsätze, insbesondere der auf Asien sich beziehenden Teile. Nur den Fachmännern steht ein endgültiges Urteil zu. Und nur weil, begreiflicherweise, fachmännische Darstellungen mit diesem besonderen Ziel und unter diesen besonderen Gesichtspunkten bisher nicht vorlagen, sind sie überhaupt geschrieben worden. Sie sind in einem ungleich stärkerem Maß und Sinn dazu bestimmt, bald »überholt« zu werden, als dies letztlich von aller wissenschaftlicher Arbeit gilt. Es läßt sich nun einmal, bei derartigen Arbeiten, ein solches vergleichendes Uebergreifen auf andere Fachgebiete, so bedenklich es ist, nicht vermeiden; aber man hat dann eben die Konsequenz einer sehr starken Resignation in bezug auf das Maß des Gelingens zu ziehen. Mode oder Literatensehnsucht glaubt heute gern den Fachmann entbehren oder zum Subalternarbeiter für den »Schauenden« degradieren zu können. Fast alle Wissenschaften verdanken Dilettanten irgend etwas, oft sehr wertvolle Gesichtspunkte. Aber der Dilettantismus als Prinzip der Wissenschaft wäre das Ende. Wer »Schau« wünscht, gehe ins Lichtspiel: – es wird ihm heut massenhaft auch in literarischer Form auf eben diesem Problemfeld geboten. Nichts liegt den überaus nüchternen Darlegungen dieser der Absicht nach streng empirischen Studien ferner als diese Gesinnung. Und – möchte ich hinzusetzen – wer »Predigt« wünscht, gehe ins Konventikel. Welches Wertverhältnis zwischen den hier vergleichend behandelten Kulturen besteht, wird hier mit keinem Wort erörtert. Daß der Gang von Menschheitsschicksalen dem, der einen Ausschnitt daraus überblickt, erschütternd an die Brust brandet, ist wahr. Aber er wird gut tun, seine kleinen persönlichen Kommentare für sich zu behalten, wie man es vor dem Anblick des Meeres und des Hochgebirges auch tut, – es sei denn, daß er sich zu künstlerischer Formung oder zu prophetischer Forderung berufen und begabt weiß. In den meisten andern Fällen verhüllt das viele Reden von »Intuition« nichts anders als eine Distanzlosigkeit zum Objekt, die ebenso zu beurteilen ist wie die gleiche Haltung zum Menschen.',
      zh: '这部文集[置于卷首的是两篇旧作]{#g-pe-vb-13}，它们试图在一个至关重要的具体节点上，逼近这一问题通常最难捉摸的那一侧面——即一种「经济心态」（某种经济形态的**「伦理品格」**）在产生过程中如何受特定宗教信仰内容的制约，并以现代经济伦理与禁欲主义新教理性伦理之间的内在关联作为例证。因此，这里仅仅追踪了因果关系的一个侧面。排在后面的关于《世界诸宗教的经济伦理》的系列论文，则试图通过概览各主要文化宗教与其所处环境的经济及社会分层之间的关系，同时对正反两方面的因果关系加以追踪，其范围以找到同随后有待深入剖析的西方发展相比较的参照点为度。因为唯有如此，才谈得上着手对西方宗教经济伦理中那些有别于其他文化而为其所独有的要素，作出多少较为明确的[因果归属]{#g-pe-vb-14}。由此可见，这些论文绝不敢自诩为——哪怕是再怎么高度浓缩的——包罗万象的文化分析；相反，它们在每一个文化区域中都刻意着重凸显那些过去和现在同西方文化发展形成鲜明对照的东西。换言之，它们完全是以在阐述西方发展之际从这一比较视角看来显得重要的东西为导向的。鉴于既定的研究目的，似乎很难采取别的程序；但为了避免误解，在此必须明确指出这一研究目的的局限性。而且在另一个方面，也至少必须告诫不熟悉内情的读者，切勿高估这些论述的分量。汉学家、印度学家、闪米特语文学家、埃及学家在这些文章里自然不会发现任何对他们而言在史实上新鲜的东西；著者唯一敢于祈望的，不过是专家不要在其中发现任何关乎核心论旨、以致必须被判定为史实错误的硬伤。至于究竟在多大程度上得以至少像一个外行力所能及的那样逼近这一理想，著者本人无从知晓。显而易见，一个人倘若只能依赖译本，此外在如何利用并评估文物遗迹、档案文献或传世典籍史料时，又不得不靠查阅往往聚讼纷纭的专业研究文献来摸索方向，而对这些专业文献本身的优劣高下却无力独立加以裁断，那么他就完全有理由对自己工作的价值抱持极为谦卑的态度——更何况，目前已有的真正「一手史料」（即铭文与文书档案）的译本数量，与现存且重要的史料总量相比，在部分领域（尤其是中国研究）还少得可怜。由这一切便决定了这些论文——尤其是涉及亚洲的各篇——纯粹暂时的、试探性的性质[^fn-pe-vb-3]。唯有各领域的专业学者才有资格作出终审裁决；而且可想而知，只是因为迄今为止尚无专业学者怀着这一特定目标、从这些特定视角出发撰写出专门论著，这些文章才得以动笔写就。一切学术工作终究都注定要被后人「超越」，而这些文章则以远为强烈得多的程度和意义注定很快就会被「超越」。在进行这类研究时，如此跨界涉足其他专业领域以作比较，纵然令人忐忑不安，却终归势所难免；但既然如此，人们就必须对所能取得的成功程度抱持高度克制与知足认命的态度。当今的时髦风气或文人雅士的渴望，总爱以为可以抛开专业学者，或者[把专业学者贬为替「直观洞见者」效劳的下属杂役]{#g-pe-vb-15}。诚然，几乎所有学科都多少受惠于业余爱好者，常常从他们那里获得极具价值的视角；但若是把业余票友作风奉为学术的原则，那就意味着科学的终结。谁若是渴望「直观奇景」，大可买票进电影院——如今恰恰在这个研究领域里，市场上也正以文学读物的形式向他海量供应着这类货色[^fn-pe-vb-4]。此类心态与这些立意严格遵循经验研究之论文里极为冷静平实的阐述，可谓风马牛不相及。我还想再补上一句：谁若是渴望聆听「布道」，大可径直去参加教派秘密聚会。关于此处加以比较考察的各文化之间孰高孰低的价值关系，本文未置一词。诚然，人类命运的浩瀚洪流，对于哪怕仅仅俯瞰其中一角的人而言，也足以惊心动魄地拍击他的胸膛；但他最好还是把自己那些微不足道的个人感喟留给自己，就像人们面对沧海与高山时的沉默一样——除非他深知自己蒙受感召且禀赋异禀，足以从事艺术创造或先知式的疾呼。在绝大多数其他情形下，喋喋不休地高谈什么「直觉」，掩盖的无非是对研究对象缺乏应有的距离感；而这种做派，同在人际交往中毫无分寸感的态度一样，都只配受到同等的评判。',
      authorNotes: [
        {
          id: 'fn-pe-vb-3',
          original: 'Auch die Reste meiner hebräischen Kenntnisse sind ganz unzulänglich.',
          zh: '就连我早年残存的那点希伯来语知识，也完全不足以胜任。'
        },
        {
          id: 'fn-pe-vb-4',
          original:
            'Ich brauche nicht zu sagen, daß darunter nicht etwa Versuche wie die von K. Jaspers (in seinem Buch über »Psychologie der Weltanschauungen«, 1919) oder andererseits Klages (in der »Charakterologie«) und ähnliche Studien fallen, die sich von dem hier Versuchten durch die Art des Ausgangspunktes unterscheiden. Zu einer Auseinandersetzung wäre hier nicht der Raum.',
          zh: '自不待言，我所指的绝非诸如卡尔·雅斯贝尔斯（在其 1919 年出版的《世界观心理学》一书中）、抑或另一方面的路德维希·克拉格斯（在其「性格学」研究中）所作的那类尝试以及类似的研究；那些研究与本书的尝试只是在出发点的方式上有所不同，此处并无篇幅就此展开商榷。'
        }
      ],
      glosses: [
        {
          id: 'g-pe-vb-13',
          anchor: '置于卷首的是两篇旧作',
          content:
            '本篇《导言》（**Vorbemerkung**）系韦伯于 1919 年秋至 1920 年春编订三卷本《宗教社会学论文集》（**Gesammelte Aufsätze zur Religionssoziologie**，第一卷于 1920 年 6 月韦伯逝世后不久由蒂宾根莫尔出版社印行）时撰写的全书总序。置于第一卷卷首的「两篇旧作」，即本书所收《新教伦理与资本主义精神》（初刊于 1904—1905 年《社会科学与社会政策文库》第 20、21 卷，1920 年结集时保留核心论断未改，仅增补句段与批注以回应费利克斯·拉赫法尔、卢约·布伦塔诺及维尔纳·桑巴特的商榷）及其姊妹篇《新教教派与资本主义精神》（1906 年初刊，1920 年扩充改写）；紧随其后的《世界诸宗教的经济伦理》（1915—1920）则依次收入《儒教与道教》（第一卷后半）、《印度教与佛教》（第二卷，1921）及《古犹太教》（第三卷，1921）。'
        },
        {
          id: 'g-pe-vb-14',
          anchor: '因果归属',
          content:
            '德语 **kausale Zurechnung**，韦伯借自德国生理学家兼概率论学者约翰内斯·冯·克里斯（Johannes von Kries，1888）的「客观可能性与恰当因果（**adäquate Verursachung**）」理论并确立为历史社会学核心方法论范畴：面对无限交织的历史事件，研究者通过跨文明比较与「倘若抽去或更改某一前件要素，历史进程按经验规则是否会转向另一轨道」的反事实权衡，判定特定要素对具体历史结果所承担的因果分量。'
        },
        {
          id: 'g-pe-vb-15',
          anchor: '把专业学者贬为替「直观洞见者」效劳的下属杂役',
          content:
            '直接针对第一次世界大战前后德国知识界风靡的史蒂芬·格奥尔格诗派（**George-Kreis**，如弗里德里希·贡多尔夫等人）及奥斯瓦尔德·斯宾格勒《西方的没落》（第一卷出版于 1918 年）：该思潮贬抑现代实证分科科学，标榜唯独天纵英才凭借整体性的「本质直观」（**Schau / Wesensschau**）与「直觉（**Intuition**）」方能洞见文化形态的灵魂，将经验考据学者视为搜集素材的苦力。韦伯在《以学术为业》（1917 年演说，1919 年刊行）中亦对此作过同调的严厉批评。'
        }
      ]
    },
    {
      id: 'pe-vb-p14',
      type: 'paragraph',
      num: '§ 14',
      original:
        'Der Begründung bedarf es, daß für die hier verfolgten Ziele die ethnographische Forschung entfernt nicht so herangezogen ist, wie es bei deren heutigem Stand für eine wirklich eindringende Darstellung insbesondere der asiatischen Religiosität natürlich unumgänglich wäre. Es geschah dies nicht nur deshalb, weil menschliche Arbeitskraft ihre Grenzen hat. Sondern vornehmlich schien es deshalb erlaubt, weil es hier gerade auf die Zusammenhänge der religiös bestimmten Ethik jener Schichten ankommen mußte, welche »Kulturträger« des betreffenden Gebiets waren. Um die Einflüsse, welche deren Lebensführung geübt hat, handelt es sich ja. Es ist nun völlig richtig, daß auch diese in ihrer Eigenart nur wirklich zutreffend zu erfassen sind, wenn man den ethnographisch-volkskundlichen Tatbestand damit konfrontiert. Es sei also nachdrücklich zugestanden und betont: daß hier eine Lücke besteht, welche der Ethnograph mit gutem Recht beanstanden muß. Einiges zu ihrer Ausfüllung hoffe ich bei einer systematischen Bearbeitung der Religionssoziologie tun zu können. Den Rahmen dieser Darstellung mit ihren begrenzten Zwecken hätte ein solches Unternehmen aber überschritten. Sie mußte sich mit dem Versuch begnügen, die Vergleichspunkte zu unseren okzidentalen Kulturreligionen tunlichst aufzudecken.',
      zh: '有一点尚需交代理由：为了本文所追求的目标，民族志研究的成果还远远没有得到充分援引，而按照该学科今日的发展水准，若要对尤其是亚洲的宗教形态作出真正深入肌理的描绘，充分援引民族志自然是必不可少的。之所以未能做到这一点，并不只是因为个人的精力终归有限；更主要的是，这样做似乎情有可原，因为本研究的关键恰恰在于考察相关文化区域中那些充当**「文化担纲者」**的社会阶层受宗教规定的伦理脉络——我们所关注的，正是这些阶层的生活作风所发挥的历史影响。诚然，要想真正贴切地把握哪怕是这些担纲阶层的独特面貌，也唯有拿民族志与民俗学所揭示的基层实况与之相互对勘才行；这一点千真万确。因此，在此必须郑重承认并强调：这里确实留有一处空白，民族志学者完全有理由提出批评。我希望日后[在对宗教社会学作体系化撰述时]{#g-pe-vb-16}，能够为填补这一空白略尽绵力。但在本论文集目的有限的框架之内，那样一项工作势必超出其所能承载的范围；本研究不得不自安于尽可能揭示出与我们西方各文化宗教相比较的那些参照节点。',
      glosses: [
        {
          id: 'g-pe-vb-16',
          anchor: '在对宗教社会学作体系化撰述时',
          content:
            '指韦伯自 1913 年前后起为《社会经济学大纲》撰写的体系性专章《宗教社会学（宗教共同体关系诸类型）》（后收入遗著《经济与社会》第二部分第五章）。韦伯于 1920 年 6 月 14 日在慕尼黑突发肺炎逝世，未能对该手稿作最终增补定稿，后由遗孀玛丽安妮·韦伯于 1921—1922 年按遗稿整理付梓。'
        }
      ]
    },
    {
      id: 'pe-vb-p15',
      type: 'paragraph',
      num: '§ 15',
      original:
        'Schließlich sei auch der anthropologischen Seite der Probleme gedacht. Wenn wir immer wieder – auch auf (scheinbar) unabhängig voneinander sich entwickelnden Gebieten der Lebensführung – im Okzident, und nur dort, bestimmte Arten von Rationalisierungen sich entwickeln finden, so liegt die Annahme: daß hier Erbqualitäten die entscheidende Unterlage boten, natürlich nahe. Der Verfasser bekennt: daß er persönlich und subjektiv die Bedeutung des biologischen Erbgutes hoch einzuschätzen geneigt ist. Nur sehe ich, trotz der bedeutenden Leistungen der anthropologischen Arbeit, z.Z. noch keinerlei Weg, seinen Anteil an der hier untersuchten Entwicklung nach Maß und – vor allem – nach Art und Einsatzpunkten irgendwie exakt zu erfassen oder auch nur vermutungsweise anzudeuten. Es wird gerade eine der Aufgaben soziologischer und historischer Arbeit sein müssen, zunächst möglichst alle jene Einflüsse und Kausalketten aufzudecken, welche durch Reaktionen auf Schicksale und Umwelt befriedigend erklärbar sind. Dann erst, und wenn außerdem die vergleichende Rassen-Neurologie und -Psychologie über ihre heute vorliegenden, im einzelnen vielversprechenden, Anfänge weiter hinausgekommen sind, wird man vielleicht befriedigende Resultate auch für jenes Problem erhoffen dürfen. Vorerst scheint mir jene Voraussetzung zu fehlen und wäre die Verweisung auf »Erbgut« ein voreiliger Verzicht auf das heute vielleicht mögliche Maß der Erkenntnis und eine Verschiebung des Problems auf (derzeit noch) unbekannte Faktoren.',
      zh: '最后，还应当谈谈这些问题在体质人类学层面的维度。当我们一再发现，哪怕在（表面看来）彼此独立演进的各个生活领域中，某些特定类型的理性化也偏偏在西方、而且唯独在西方发展起来时，人们自然很容易产生这样一种假定：认为遗传禀赋在这里提供了决定性的根基。著者坦言：就个人主观倾向而言，我自己也颇为看重生物遗传素质的意义。只不过，尽管体质人类学研究已取得了可观的成就，我目前却仍看不到任何途径，能够以某种精确的方式去把握、甚或哪怕是推测性地指出，遗传素质在本文所考察的历史演进中所占的比重，尤其是它发生作用的具体方式与切入点。恰恰相反，社会学与历史学研究的本分任务之一，正是必须首先尽可能穷尽地揭示出一切能够通过对历史命运与外部环境的回应而得到圆满解释的影响因素与因果链条。唯有到那之后，并且唯有当比较种族神经学与比较种族心理学在今日那些局部而言颇有希望的起步阶段之上更进一步之后，人们或许才有理由期盼在这一问题上也获得令人满意的结果[^fn-pe-vb-5]。而在眼下，在我看来这一前提条件尚不具备；动辄诉诸「遗传素质」，无异于过早放弃今天或许已经能够企及的认识限度，而把问题推诿给（目前尚属）未知的因素。',
      authorNotes: [
        {
          id: 'fn-pe-vb-5',
          original:
            'Die gleiche Ansicht sprach mir vor Jahren ein sehr hervorragender Psychiater aus.',
          zh: '多年前，一位极为杰出的精神病学家也曾向我表达过完全相同的见解。'
        }
      ]
    }
  ]
};
