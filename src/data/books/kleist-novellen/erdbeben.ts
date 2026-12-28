import type { BookSection } from '../../../types/book';

export const erdbebenSections: BookSection[] = [
  {
    id: 'ec-sec-01',
    roman: 'II. I',
    titleOriginal: 'Das Erdbeben in Chili I',
    titleZh: '智利地震（一）',
    blocks: [
      {
        id: 'ec-s1-p01',
        type: 'paragraph',
        num: '§ 01',
        original: "In St. Jago, der Hauptstadt des Königreichs Chili, stand gerade in dem Augenblicke der großen Erderschütterung vom Jahre 1647, bei welcher viele tausend Menschen ihren Untergang fanden, ein junger, auf ein Verbrechen angeklagter Spanier, namens Jeronimo Rugera, an einem Pfeiler des Gefängnisses, in welches man ihn eingesperrt hatte, und wollte sich erhenken.  Don Henrico Asteron, einer der reichsten Edelleute der Stadt, hatte ihn ungefähr ein Jahr zuvor aus seinem Hause, wo er als Lehrer angestellt war, entfernt, weil er sich mit Donna Josephe, seiner einzigen Tochter, in einem zärtlichen Einverständnis befunden hatte.  Eine geheime Bestellung, die dem alten Don, nachdem er die Tochter nachdrücklich gewarnt hatte, durch die hämische Aufmerksamkeit seines stolzen Sohnes verraten worden war, entrüstete ihn dergestalt, daß er sie in dem Karmeliterkloster unsrer lieben Frauen vom Berge daselbst unterbrachte.",
        zh: '在[智利王国首府圣地亚哥]{#g-ec-s1-01}，恰当[一六四七年那场令成千上万生灵涂炭的大地震]{#g-ec-s1-02}袭来的瞬间，一名身负罪控的年轻西班牙人，名叫赫罗尼莫·鲁赫拉，正站在囚禁他的大牢石柱旁，准备悬梁自尽。大约一年前，城中首屈一指的豪门贵族唐·恩里科·阿斯特龙曾聘他在府中担任家庭教师，因发觉他与自己的独生爱女唐娜·约瑟法暗通款曲，便将他逐出了家门。那位老贵族严词训诫女儿之后，骄横的儿子又怀着恶意暗中盯梢，将两人一次私下幽会的约定告发出来；老贵族勃然大怒，当即将女儿送进了当地的[圣山圣母加尔默罗会修女院]{#g-ec-s1-03}。',
        glosses: [
          {
            id: 'g-ec-s1-01',
            anchor: '智利王国首府圣地亚哥',
            content:
              '德文底本作 **St. Jago, der Hauptstadt des Königreichs Chili**。西班牙美洲殖民体制中，智利在法理上称「智利王国」（西语 **Reino de Chile**），行政上隶属驻节利马的秘鲁总督辖区（**Virreinato del Perú**），由驻圣地亚哥的智利都督兼最高法院（**Real Audiencia**）主席统辖。克莱斯特在篇中将圣地亚哥的地方最高军政与教会首脑径称「总督」（**Vizekönig**）与「大主教」（**Erzbischof**，史实中圣地亚哥至 1840 年方升格为总教区），以强化世俗最高主权与教会权威并峙的戏剧空间。'
          },
          {
            id: 'g-ec-s1-02',
            anchor: '一六四七年那场令成千上万生灵涂炭的大地震',
            content:
              '指 1647 年 5 月 13 日深夜约十时半袭击智利中部的圣地亚哥特大地震（智利史册称 **Terremoto Magno**，现代地震学估算矩震级约 8.5 级）。强震在数分钟内夷平了圣地亚哥城内几乎全部砖石教堂、修道院与殖民官署，全城约五千至六千居民中逾千人当场罹难。本篇初稿构思于 1807 年春克莱斯特遭法军误作普鲁士间谍羁留于汝拉山茹堡（Fort de Joux）与马恩河畔沙隆战俘营期间，同年九月以《赫罗尼莫与约瑟法：一六四七年智利地震之一幕》为题连载于斯图加特《有教养阶层晨报》。'
          },
          {
            id: 'g-ec-s1-03',
            anchor: '圣山圣母加尔默罗会修女院',
            content:
              '指奉卡梅尔山圣母（拉丁语 **Beata Maria Virgo de Monte Carmelo**，后奉为智利主保圣母）为主保的赤足加尔默罗会隐修女院。十六世纪特兰托公会议与圣女大德兰改革后，西班牙本土及拉美殖民地的加尔默罗女修院实行极严厉的禁足隔绝制度（**Klausur**）；西属美洲门阀贵族常将未婚女儿送入此类修院充任初学修女或寄宿受训，以此隔绝门第不相当的婚恋、保全家族血统荣宠（**honra**）。'
          }
        ]
      },
      {
        id: 'ec-s1-p02',
        type: 'paragraph',
        num: '§ 02',
        original: "Durch einen glücklichen Zufall hatte Jeronimo hier die Verbindung von neuem anzuknüpfen gewußt, und in einer verschwiegenen Nacht den Klostergarten zum Schauplatze seines vollen Glückes gemacht.  Es war am Fronleichnamsfeste, und die feierliche Prozession der Nonnen, welchen die Novizen folgten, nahm eben ihren Anfang, als die unglückliche Josephe, bei dem Anklange der Glocken, in Mutterwehen auf den Stufen der Kathedrale niedersank.",
        zh: '凭着一次侥幸的机缘，赫罗尼莫设法在那里同她重续前缘，并在一个静谧隐秘的夜晚，叫那座修道院的花园成了他享尽圆满欢娱的所在。时值[基督圣体瞻礼]{#g-ec-s1-04}，修女们在前、初学修女们随后跟进的庄严巡游队伍刚刚启行，不幸的约瑟法便在钟声鸣响之际阵痛发作，瘫倒在大教堂的台阶上。',
        glosses: [
          {
            id: 'g-ec-s1-04',
            anchor: '基督圣体瞻礼',
            content:
              '德文 **Fronleichnamsfest**（源自中古高地德语 **vrōn**「主的」与 **līcham**「身体」，对应拉丁语 **Corpus Christi**），定于圣三主日后的星期四（公历五月下旬至六月中旬）。反宗教改革时期的西班牙帝国将圣体瞻礼奉为全年最隆重的公共宗教庆典：主教高擎盛放祝圣圣体的金质圣体光座巡行全城街道，总督、法官、男女修会及贵族市民列队随行。克莱斯特将地震发生时序由史实中的五月夜晚移置到圣体瞻礼日过后的白昼行刑时刻。'
          }
        ]
      },
      {
        id: 'ec-s1-p03',
        type: 'paragraph',
        num: '§ 03',
        original: "Dieser Vorfall machte außerordentliches Aufsehn; man brachte die junge Sünderin, ohne Rücksicht auf ihren Zustand, sogleich in ein Gefängnis, und kaum war sie aus den Wochen erstanden, als ihr schon, auf Befehl des Erzbischofs, der geschärfteste Prozeß gemacht ward. Man sprach in der Stadt mit einer so großen Erbitterung von diesem Skandal, und die Zungen fielen so scharf über das ganze Kloster her, in welchem er sich zugetragen hatte, daß weder die Fürbitte der Familie Asteron, noch auch der Wunsch der Äbtissin selbst, welche das junge Mädchen wegen ihres sonst untadelhaften Betragens liebgewonnen hatte, die Strenge, mit welcher das mit welcher das klösterliche Gesetz sie bedrohte, mildern konnte.  Alles, was geschehen konnte, war, daß der Feuertod, zu dem sie verurteilt wurde, zur großen Entrüstung der Matronen und Jungfrauen von St. Jago, durch einen Machtspruch des Vizekönigs, in eine Enthauptung verwandelt ward.",
        zh: '这桩变故轰动了全城；人们全然不顾她的产褥之身，当即将这年轻的罪妇押入大牢；她刚一满月起身，大主教便下令对她展开最为严酷的审判。城里人怀着极大的愤慨谈论这桩丑闻，唇枪舌剑更猛烈地攻讦发生此事的整座修道院，以致无论是阿斯特龙家族的求情，还是那位因这年轻姑娘平日品行无可指摘而颇为疼爱她的修女院院长亲自讨情，都无法减轻[修院律法]{#g-ec-s1-05}悬在她头上的严刑。唯一能做到的，不过是由总督下一道特旨，在圣地亚哥一众贵妇与贞女的满腔义愤声中，将判处她的火刑改作斩首罢了。',
        glosses: [
          {
            id: 'g-ec-s1-05',
            anchor: '修院律法',
            content:
              '特兰托公会议（1563 年第二十五期会议《论男女修会会士》）规定，凡发过庄严贞洁圣愿的修女破戒通奸，属亵渎圣愿重罪（**sacrilegium**），但教会法实际惩处通常为终身禁闭于修院暗室（**in pace**）并以面包清水苦修；唯异端裁判所对拒不悔改的异端分子方移交世俗官厅执行火刑（西语 **auto de fe**），古罗马则对破戒的维斯塔贞女处以活埋极刑。克莱斯特在此融合了古罗马贞女极刑与西班牙宗教裁判所火刑的严酷意象。'
          }
        ]
      },
      {
        id: 'ec-s1-p04',
        type: 'paragraph',
        num: '§ 04',
        original: "Man vermietete in den Straßen, durch welche der Hinrichtungszug gehen sollte, die Fenster, man trug die Dächer der Häuser ab, und die frommen Töchter der Stadt luden ihre Freundinnen ein, um dem Schauspiele, das der göttlichen Rache gegeben wurde, an ihrer schwesterlichen Seite beizuwohnen.",
        zh: '在行刑队伍即将经过的街道两旁，人们纷纷出租临街窗口，拆开房屋顶棚；城里虔诚的良家闺秀也邀集各自的女友，好叫她们像亲姐妹一般并肩而坐，一同观瞻这场[献给天谴神威的盛况]{#g-ec-s1-09}。',
        glosses: [
          {
            id: 'g-ec-s1-09',
            anchor: '献给天谴神威的盛况',
            content:
              '反宗教改革时期的西班牙及其美洲殖民地将重大公开处决与信仰审判（西语 **auto público**）视作彰显神圣正义的宗教戏剧：沿途高价招租临街阳台窗口、贵妇盛装邀伴观礼，均系马德里、塞维利亚及利马广场公开行刑的真实社会风习。'
          }
        ]
      },
      {
        id: 'ec-s1-p05',
        type: 'paragraph',
        num: '§ 05',
        original: "Jeronimo, der inzwischen auch in ein Gefängnis gesetzt worden war, wollte die Besinnung verlieren, als er diese ungeheure Wendung der Dinge erfuhr.  Vergebens sann er auf Rettung: überall, wohin ihn auch der Fittig der vermessensten Gedanken trug, stieß er auf Riegel und Mauern, und ein Versuch, die Gitterfenster zu durchfeilen, zog ihm, da er entdeckt ward, eine nur noch engere Einsperrung zu.  Er warf sich vor dem Bildnisse der heiligen Mutter Gottes nieder, und betete mit unendlicher Inbrunst zu ihr, als der einzigen, von der ihm jetzt noch Rettung kommen könnte.",
        zh: '其间同样被投入大牢的赫罗尼莫一获悉事态竟急转直下到这般骇人的地步，险些神智俱丧。他苦苦思索搭救之计，却尽成徒劳：哪怕最狂妄大胆的念头展翅飞向四面八方，也处处撞上铁闩与高墙；他曾试着锉断铁窗栅栏，一朝败露，反倒招来更加严密的禁锢。他扑倒在圣母像前，怀着无尽的热切向她祈祷，视她为眼下唯一还能降下拯救的依靠。'
      },
      {
        id: 'ec-s1-p06',
        type: 'paragraph',
        num: '§ 06',
        original: "Doch der gefürchtete Tag erschien, und mit ihm in seiner Brust die Überzeugung von der völligen Hoffnungslosigkeit seiner Lage.  Die Glocken, welche Josephen zum Richtplatz begleiteten, ertönten, und Verzweiflung bemächtigte sich seiner Seele.  Das Leben schien ihm verhaßt, und er beschloß, sich durch einen Strick, den ihm der Zufall gelassen hatte, den Tod zu geben.  Eben stand er, wie schon gesagt, an einem Wandpfeiler und befestigen den Strick, der ihn dieser jammervollen Welt entreißen sollte, an eine Eisenklammer, die an dem Gesimse derselben eingefugt war; als plötzlich der größte Teil der Stadt, mit einem Gekrache, als ob das Firmament einstürzte, versank, und alles, was Leben atmete, unter seinen Trümmern begrub.  Jeronimo Rugera war starr vor Entsetzen; und gleich als ob sein ganzes Bewußtsein zerschmettert worden wäre, hielt er sich jetzt an dem Pfeiler, an welchem er hatte sterben wollen, um nicht umzufallen. Der Boden wankte unter seinen Füßen, alle Wände des Gefängnisses rissen, der ganze Bau neigte sich, nach der Straße zu einzustürzen, und nur der, seinem langsamen Fall begegnende, Fall des gegenüberstehenden Gebäudes verhinderte, durch eine zufällige Wölbung, die gänzliche Zubodenstreckung desselben.  Zitternd, mit sträubenden Haaren, und Knieen, die unter ihm brechen wollten, glitt Jeronimo über den schiefgesenkten Fußboden hinweg, der Öffnung zu, die der Zusammenschlag beider Häuser in die vordere Wand des Gefängnisses eingerissen hatte.",
        zh: '然而那令人战栗的日子终究降临了，他胸中也随之升起处境彻底绝望的确信。押送约瑟法前往刑场的丧钟敲响了，绝望攫住了他的灵魂。人世于他已是可憎，他决意用一条偶然留在身边的绳索结果自己的性命。正如前文所说，他当时正站在一根壁柱旁，把那条即将带他脱离这悲惨世界的绳索系在嵌于柱檐的一只铁钩上；就在这一刹那，大半座城市忽然发出一阵仿佛苍穹崩塌般的巨响，轰然沉陷，将一切有气息的生灵尽数埋入废墟之下。赫罗尼莫·鲁赫拉惊骇得浑身僵直；仿佛整个神识都被震得粉碎一般，他此刻反倒死死抱住那根方才还打算在上面寻死的石柱，以免摔倒在地。脚下大地摇晃，牢房四壁寸寸迸裂，整栋建筑向着街面倾斜欲塌；亏得街对面的楼房也正徐徐倾倒，两楼相撞，偶然架成一道拱顶，才止住了牢房彻底坍平。赫罗尼莫浑身发抖，毛发直竖，双膝几欲折断，沿着倾斜下沉的地板滑向两栋房屋对撞在牢房前墙上撕开的那道缺口。'
      },
      {
        id: 'ec-s1-p07',
        type: 'paragraph',
        num: '§ 07',
        original: "Kaum befand er sich im Freien, als die ganze, schon erschütterte Straße auf eine zweite Bewegung der Erde völlig zusammenfiel. Besinnungslos, wie er sich aus diesem allgemeinen Verderben retten würde, eilte er, über Schutt und Gebälk hinweg, indessen der Tod von allen Seiten Angriffe auf ihn machte, nach einem der nächsten Tore der Stadt.  Hier stürzte noch ein Haus zusammen, und jagte ihn, die Trümmer weit umherschleudernd, in eine Nebenstraße; hier leckte die Flamme schon, in Dampfwolken blitzend, aus allen Giebeln, und trieb ihn schreckenvoll in eine andere; hier wälzte sich, aus seinem Gestade gehoben, der Mapochofluß auf ihn heran, und riß ihn brüllend in eine dritte.  Hier lag ein Haufen Erschlagener, hier ächzte noch eine Stimme unter dem Schutte, hier schrieen Leute von brennenden Dächern herab, hier kämpften Menschen und Tiere mit den Wellen, hier war ein mutiger Retter bemüht, zu helfen; hier stand ein anderer, bleich wie der Tod, und streckte sprachlos zitternde Hände zum Himmel. Als Jeronimo das Tor erreicht, und einen Hügel jenseits desselben bestiegen hatte, sank er ohnmächtig auf demselben nieder.",
        zh: '他刚一逃到露天，早已摇摇欲坠的整条街道便在大地第二次剧烈震动中彻底坍塌了。他全无暇思索如何从这场灭顶浩劫中逃生，只管在死神四面八方的扑击之下，越过瓦砾与断梁，朝最近的一座城门狂奔而去。这一边又有一栋房屋轰然倒塌，飞溅四射的碎石将他赶进一条横巷；那一边烈焰已在浓烟翻滚中电闪般从各处山墙蹿出，吓得他逃入另一条街巷；再一边，被掀出河床的[马波乔河]{#g-ec-s1-06}咆哮着向他席卷而来，将他卷入了第三条街道。到处是成堆被砸死的人，到处是废墟底下尚在呻吟的呼声：这里有人从燃烧的屋顶上嘶喊，那里有人畜在洪波中挣扎；这里有一名勇敢的救人者竭力施援，那里又站着另一个面如死灰的人，一言不发地向天空伸出颤抖的双手。待赫罗尼莫奔抵城门、攀上城外一座山丘时，便昏厥过去，倒在了地上。',
        glosses: [
          {
            id: 'g-ec-s1-06',
            anchor: '马波乔河',
            content:
              '发源于安第斯山脉普洛莫峰冰川，自东向西横贯圣地亚哥城北，汇入迈波河（Río Maipo）后注入太平洋。该河河道陡急，在强烈地震引发山体滑坡或融雪季节极易改道决堤、泛滥入城。'
          }
        ]
      },
      {
        id: 'ec-s1-p08',
        type: 'paragraph',
        num: '§ 08',
        original: "Er mochte wohl eine Viertelstunde in der tiefsten Bewußtlosigkeit gelegen haben, als er endlich wieder erwachte, und sich, mit nach der Stadt gekehrtem Rücken, halb auf dem Erdboden erhob.  Er befühlte sich Stirn und Brust, unwissend, was er aus seinem Zustande machen sollte, und ein unsägliches Wonnegefühl ergriff ihn, als ein Westwind, vom Meere her, sein wiederkehrendes Leben anwehte, und sein Auge sich nach allen Richtungen über die blühende Gegend von St. Jago hinwandte.  Nur die verstörten Menschenhaufen, die sich überall blicken ließen, beklemmten sein Herz; er begriff nicht, was ihn und sie hiehergeführt haben konnte, und erst, da er sich umkehrte, und die Stadt hinter sich versunken sah, erinnerte er sich des schrecklichen Augenblicks, den er erlebt hatte.  Er senkte sich so tief, daß seine Stirn den Boden berührte, Gott für seine wunderbare Errettung zu danken; und gleich, als ob der eine entsetzliche Eindruck, der sich seinem Gemüt eingeprägt hatte, alle früheren daraus verdrängt hätte, weinte er vor Lust, daß er sich des lieblichen Lebens, voll bunter Erscheinungen, noch erfreue.",
        zh: '他在极度的昏迷中大约躺了一刻钟，才终于苏醒过来，背朝着城市，在地上半撑起身子。他摸了摸自己的额头与胸口，一时弄不清自己身处何种境地；一阵西风从海上吹来，拂动他重返人世的生机，他的目光也向四面八方掠过圣地亚哥郊外繁花似锦的原野，一股难以言喻的狂喜顿时涌上心头。唯独四处可见的一群群神色惶乱的人群令他心头一阵紧缩；他不明白是什么缘故把自己和这些人带到了此地，直到转过身去，看见身后的城市已然沉入废墟，才猛然忆起自己方才经历的那恐怖的一瞬。他深深俯下身去，额头贴着泥土，感谢上帝赐予这奇迹般的生还；仿佛铭刻在他心头的那一个骇人印象已将此前的一切记忆尽数抹去一般，他竟喜极而泣，庆幸自己仍能享有这充满缤纷万象的可爱生命。'
      },
      {
        id: 'ec-s1-p09',
        type: 'paragraph',
        num: '§ 09',
        original: "Drauf, als er eines Ringes an seiner Hand gewahrte, erinnerte er sich plötzlich auch Josephens, und mit ihr seines Gefängnisses, der Glocken, die er dort gehört hatte, und des Augenblicks, der dem Einsturze desselben vorangegangen war.  Tiefe Schwermut erfüllte wieder seine Brust; sein Gebet fing ihn zu reuen an, und fürchterlich schien ihm das Wesen, das über den Wolken waltet.  Er mischte sich unter das Volk, das überall, mit Rettung des Eigentums beschäftigt, aus den Toren stürzte, und wagte schüchtern nach der Tochter Asterons, und ob die Hinrichtung an ihr vollzogen worden sei, zu fragen; doch niemand war, der ihm umständliche Auskunft gab.  Eine Frau, die auf einem fast zur Erde gedrückten Nacken eine ungeheure Last von Gerätschaften und zwei Kinder, an der Brust hängend, trug, sagte im Vorbeigehen, als ob sie es selbst angesehen hätte: daß sie enthauptet worden sei.  Jeronimo kehrte sich um; und da er, wenn er die Zeit berechnete, selbst an ihrer Vollendung nicht zweifeln konnte, so setzte er sich in einem einsamen Walde nieder, und überließ sich seinem vollen Schmerz.  Er wünschte, daß die zerstörende Gewalt der Natur von neuem über ihn einbrechen möchte.  Er begriff nicht, warum er dem Tode, den seine jammervolle Seele so suchte, in jenen Augenblicken, da er ihm freiwillig von allen Seiten rettend erschien, entflohen sei.  Er nahm sich fest vor, nicht zu wanken, wenn auch jetzt die Eichen entwurzelt werden, und ihre Wipfel über ihn zusammenstürzen sollten.  Darauf nun, da er sich ausgeweint hatte, und ihm, mitten unter den heißesten Tränen, die Hoffnung wieder erschienen war, stand er auf, und durchstreifte nach allen Richtungen das Feld.  Jeden Berggipfel, auf dem sich die Menschen versammelt hatten, besuchte er; auf allen Wegen, wo sich der Strom der Flucht noch bewegte, begegnete er ihnen; wo nur irgend ein weibliches Gewand im Winde flatterte, da trug ihn sein zitternder Fuß hin: doch keines deckte die geliebte Tochter Asterons.  Die Sonne neigte sich, und mit ihr seine Hoffnung schon wieder zum Untergange, als er den Rand eines Felsens betrat, und sich ihm die Aussicht in ein weites, nur von wenig Menschen besuchtes Tal eröffnete.  Er durchlief, unschlüssig, was er tun sollte, die einzelnen Gruppen derselben, und wollte sich schon wieder wenden, als er plötzlich an einer Quelle, die die Schlucht bewässerte, ein junges Weib erblickte, beschäftigt, ein Kind in seinen Fluten zu reinigen.  Und das Herz hüpfte ihm bei diesem Anblick: er sprang voll Ahndung über die Gesteine herab, und rief: O Mutter Gottes, du Heilige! und erkannte Josephen, als sie sich bei dem Geräusche schüchtern umsah.  Mit welcher Seligkeit umarmten sie sich, die Unglücklichen, die ein Wunder des Himmels gerettet hatte!",
        zh: '旋即，他瞥见自己手指上的一枚戒指，刹那间又想起了约瑟法，也连带想起自己的牢房、在牢里听见的丧钟，以及牢房坍塌之前的那一刻。深沉的忧郁重新填满他的胸膛；他开始懊悔方才的祈祷，觉得那在云端之上主宰万物的存在可怖至极。他混入四面八方忙着抢救家产、纷纷夺门而出的人群中，战战兢兢地斗胆打听阿斯特龙家的女儿，问她的死刑是否已经执行；然而没有一个人能给他详尽的答复。一名妇人脖颈几乎被压弯到地面，背着一大捆沉重的器物，胸前还挂着两个孩子，从他身边走过时随口说道——活像她亲眼看见了似的——人已经斩首了。赫罗尼莫转过身去；按时间推算，他自己也无法怀疑她早已命绝，便走进一片荒僻的树林坐下，任凭满腔悲痛将自己吞没。他巴不得大自然那毁灭一切的伟力再度向自己猛扑下来。他想不通，在方才死神主动从四面八方现身搭救他的那些时刻，自己那苦难深重的灵魂明明如此渴求一死，为何偏偏要逃出生天。他暗下决心，哪怕眼下橡树连根拔起、树冠朝着他头顶轰然压下，他也绝不动弹一步。随后，待他痛哭了一场，滚烫的泪水正流淌间，希望却又重新向他显现；他便站起身来，纵横穿行于四野。凡有逃难人群聚集的山顶，他无不登临寻访；凡有逃亡人流仍在涌动的道路，他无不迎面查看；只要风中有一角女子的衣裙飘动，他那颤抖的双脚便将他带往何处：然而没有一袭衣裙遮覆着他深爱的阿斯特龙之女。夕阳西沉，他的希望也随之再度坠向沉没的边缘；就在这时，他踏上一处悬崖边缘，视野豁然开朗，望见一道辽阔而人迹寥寥的山谷。他茫然无措地逐一扫视谷中零星散落的人群，正打算转身离去，忽见润泽峡谷的一眼泉水旁，有一名年轻女子正俯身在泉流中洗净一个婴儿。一见这情景，他的心猛地一跳：他满怀预感地跳过乱石奔下谷去，失声呼喊：「啊，天主圣母，至圣之母！」那女子听见响动怯生生回过头来，他一眼便认出正是约瑟法。这对蒙上天奇迹搭救的苦命人紧紧相拥，该是何等极乐的幸福啊！'
      },
      {
        id: 'ec-s1-p10',
        type: 'paragraph',
        num: '§ 10',
        original: "Josephe war, auf ihrem Gang zum Tode, dem Richtplatze schon ganz nahe gewesen, als durch den krachenden Einsturz der Gebäude plötzlich der ganze Hinrichtungszug auseinander gesprengt ward.  Ihre ersten entsetzensvollen Schritte trugen sie hierauf dem nächsten Tore zu; doch die Besinnung kehrte ihr bald wieder, und sie wandte sich, um nach dem Kloster zu eilen, wo ihr kleiner, hülfloser Knabe zurückgeblieben war.  Sie fand das ganze Kloster schon in Flammen, und die Äbtissin, die ihr in jenen Augenblicken, die ihre letzten sein sollten, Sorge für den Säugling angelobt hatte, schrie eben, vor den Pforten stehend, nach Hülfe, um ihn zu retten.  Josephe stürzte sich, unerschrocken durch den Dampf, der ihr entgegenqualmte, in das von allen Seiten schon zusammenfallende Gebäude, und gleich, als ob alle Engel des Himmels sie umschirmten, trat sie mit ihm unbeschädigt wieder aus dem Portal hervor.  Sie wollte der Äbtissin, welche die Hände über ihr Haupt zusammenschlug, eben in die Arme sinken, als diese, mit fast allen ihren Klosterfrauen, von einem herabfallenden Giebel des Hauses, auf eine schmähliche Art erschlagen ward.  Josephe bebte bei diesem entsetzlichen Anblicke zurück; sie drückte der Äbtissin flüchtig die Augen zu, und floh, ganz von Schrecken erfüllt, den teuern Knaben, den ihr der Himmel wieder geschenkt hatte, dem Verderben zu entreißen.",
        zh: '原来约瑟法在押赴死刑途中，离刑场已经近在咫尺，两侧楼宇忽然轰鸣坍塌，刹那间将整支行刑队伍冲得七零八落。她在极度惊骇中迈出的头几步本是将她带向最近的一座城门；但她很快恢复了神智，当即折转身子，赶回留着她那孤苦无助的小男婴的修道院去。赶到时，她见整座修道院已陷入一片火海；那位曾在她以为是生命最后时刻许诺替她照料乳儿的修女院院长，正站在院门前呼喊求援，想要救出那孩子。约瑟法毫不畏惧迎面翻涌的浓烟，径直冲进四面已经在坍塌的院舍；宛如天上众天使齐来护佑一般，她抱着孩子毫发无损地重新跨出了大门。修女院院长双手高举过顶合十惊叹，约瑟法刚要扑进她怀里，一堵坠落的房屋山墙便以惨不忍睹的方式将院长连同院中几乎所有修女一齐砸死在地。约瑟法面对这骇人的景象惊退了几步；她匆匆替院长合上双眼，随即满怀恐惧地夺路奔逃，只求把上天重新赐还给她的宝贝孩儿从毁灭中抢救出来。'
      },
      {
        id: 'ec-s1-p11',
        type: 'paragraph',
        num: '§ 11',
        original: "Sie hatte noch wenig Schritte getan, als ihr auch schon die Leiche des Erzbischofs begegnete, die man soeben zerschmettert aus dem Schutt der Kathedrale hervorgezogen hatte.  Der Palast des Vizekönigs war versunken, der Gerichtshof, in welchem ihr das Urteil gesprochen worden war, stand in Flammen, und an die Stelle, wo sich ihr väterliches Haus befunden hatte, war ein See getreten, und kochte rötliche Dämpfe aus.  Josephe raffte alle ihre Kräfte zusammen, sich zu halten.  Sie schritt, den Jammer von ihrer Brust entfernend, mutig mit ihrer Beute von Straße zu Straße, und war schon dem Tore nah, als sie auch das Gefängnis, in welchem Jeronimo geseufzt hatte, in Trümmern sah.  Bei diesem Anblicke wankte sie, und wollte besinnungslos an einer Ecke niedersinken; doch in demselben Augenblick jagte sie der Sturz eines Gebäudes hinter ihr, das die Erschütterungen schon ganz aufgelöst hatten, durch das Entsetzen gestärkt, wieder auf; sie küßte das Kind, drückte sich die Tränen aus den Augen, und erreichte, nicht mehr auf die Greuel, die sie umringten, achtend, das Tor.  Als sie sich im Freien sah, schloß sie bald, daß nicht jeder, der ein zertrümmertes Gebäude bewohnt hatte, unter ihm notwendig müsse zerschmettert worden sein.",
        zh: '她才走了没几步，便迎面撞见大主教的尸首——人们刚把那具血肉模糊的遗骸从大教堂的瓦砾堆里拖出来。总督府已经塌陷下沉，宣判她死刑的法院正烈焰熊熊，而她父亲宅邸原先所在之处则涌出一片湖泊，正翻滚蒸腾着暗红色的雾气。约瑟法拼尽全身力气稳住自己。她把悲戚摒出胸怀，紧紧抱着怀中夺回的珍宝，毅然穿街过巷；眼看已快到城门，她又看见了赫罗尼莫曾在其中叹息的那座大牢已化为一片断壁残垣。一见这景象，她脚下一软，险些昏厥在街角；恰在同一瞬间，身后一栋早被震得支离破碎的楼房轰然坍塌，恐惧反倒给她注入了力量，将她重新驱赶起来；她吻了吻孩子，拭去眼里的泪水，不再理会周遭的一切惨状，一口气奔到了城门。一来到城外旷野，她很快便推想：未必每一个住在倒塌房屋里的人，都一定会被压死在废墟底下。'
      },
      {
        id: 'ec-s1-p12',
        type: 'paragraph',
        num: '§ 12',
        original: "An dem nächsten Scheidewege stand sie still, und harrte, ob nicht einer, der ihr, nach dem kleinen Philipp, der liebste auf der Welt war, noch erscheinen würde.  Sie ging, weil niemand kam, und das Gewühl der Menschen anwuchs, weiter, und kehrte sich wieder um, und harrte wieder; und schlich, viel Tränen vergießend, in ein dunkles, von Pinien beschattetes Tal, um seiner Seele, die sie entflohen glaubte, nachzubeten; und fand ihn hier, diesen Geliebten, im Tale, und Seligkeit, als ob es das Tal von Eden gewesen wäre.",
        zh: '她在最近的一处岔路口停下脚步，苦苦守候，盼着这世上除小菲利普之外她最心爱的那个人是否还会出现。只因迟迟不见人影，而拥挤的人潮又越聚越多，她便继续往前走去，走了几步又回过身来，再度守候；最后她泪如雨下，悄悄走进一道苍松掩映的幽暗山谷，打算为她以为已然离世的情人灵魂祈祷追荐；不料竟在这山谷里寻见了他——寻见了这位心上人，寻见了宛如置身伊甸山谷一般的极乐。'
      },
      {
        id: 'ec-s1-p13',
        type: 'paragraph',
        num: '§ 13',
        original: "Dies alles erzählte sie jetzt voll Rührung dem Jeronimo, und reichte ihm, da sie vollendet hatte, den Knaben zum Küssen dar.--Jeronimo nahm ihn, und hätschelte ihn in unsäglicher Vaterfreude, und verschloß ihm, da er das fremde Antlitz anweinte, mit Liebkosungen ohne Ende den Mund.  Indessen war die schönste Nacht herabgestiegen, voll wundermilden Duftes, so silberglänzend und still, wie nur ein Dichter davon träumen mag.  Überall, längs der Talquelle, hatten sich, im Schimmer des Mondscheins, Menschen niedergelassen, und bereiteten sich sanfte Lager von Moos und Laub, um von einem so qualvollen Tage auszuruhen.  Und weil die Armen immer noch jammerten; dieser, daß er sein Haus, jener, daß er Weib und Kind, und der dritte, daß er alles verloren habe: so schlichen Jeronimo und Josephe in ein dichteres Gebüsch, um durch das heimliche Gejauchz ihrer Seelen niemand zu betrüben.  Sie fanden einen prachtvollen Granatapfelbaum, der seine Zweige, voll duftender Früchte, weit ausbreitete; und die Nachtigall flötete im Wipfel ihr wollüstiges Lied.  Hier ließ sich Jeronimo am Stamme nieder, und Josephe in seinem, Philipp in Josephens Schoß, saßen sie, von seinem Mantel bedeckt, und ruhten. Der Baumschatten zog, mit seinen verstreuten Lichtern, über sie hinweg, und der Mond erblaßte schon wieder vor der Morgenröte, ehe sie einschliefen.  Denn Unendliches hatten sie zu schwatzen vom Klostergarten und den Gefängnissen, und was sie um einander gelitten hätten; und waren sehr gerührt, wenn sie dachten, wie viel Elend über die Welt kommen mußte, damit sie glücklich würden!",
        zh: '此刻她满怀感动地将这一切讲给赫罗尼莫听，讲完便把小男婴递过去让他亲吻。——赫罗尼莫接过孩子，怀着难以言表的慈父喜悦百般爱抚；孩子见了陌生的面孔啼哭起来，他便用没完没了的亲吻封住了孩子的小嘴。其间，最美丽的夜色已然降临，空气里弥漫着温润奇妙的芬芳，月色银辉皎洁，万籁俱寂，唯有诗人的梦境才堪比拟。沿着谷中溪流，到处都有人在月光下安顿下来，用苔藓与落叶铺起柔软的卧榻，好在如此煎熬的一日之后歇息片刻。只因那些苦命人仍在哀叹不已——这一个哭自己毁了家宅，那一个哭自己丧了妻儿，第三个哭自己倾家荡产一无所有——赫罗尼莫与约瑟法便悄悄躲进一处更稠密的灌木丛里，免得自己灵魂深处暗自迸发的欢欣刺痛旁人。他们寻到一株华美繁茂的石榴树，满缀芳香果实的枝条远远伸展开来；树梢顶上，[夜莺]{#g-ec-s1-07}正吹奏着婉转销魂的曲调。赫罗尼莫在树干旁坐下，约瑟法依在他怀里，菲利普又依在约瑟法怀里，一家三口裹着他的斗篷静静安歇。树影筛落斑驳的月光，从他们身上缓缓移过；待他们合眼入睡时，残月已在朝霞映照下渐渐泛白了。因为他们有说不尽的体己话要倾诉——说起修道院的花园，说起两座大牢，说起彼此为对方受尽的苦楚；一想到世间竟须降下如此深重的劫难才能换来两人的幸福，他们便感动得热泪盈眶！',
        glosses: [
          {
            id: 'g-ec-s1-07',
            anchor: '夜莺',
            content:
              '欧洲旧大陆古典牧歌与爱情传统的核心意象（夜莺自然分布限于欧亚非旧大陆，南美洲安第斯山麓并无原生夜莺）；克莱斯特在此借石榴树与夜莺叠合《罗密欧与朱丽叶》第三幕第五场石榴树夜莺辞别与伊甸园重逢的古典文学布景。'
          }
        ]
      },
      {
        id: 'ec-s1-p14',
        type: 'paragraph',
        num: '§ 14',
        original: "Sie beschlossen, sobald die Erderschütterungen aufgehört haben würden, nach La Conception zu gehen, wo Josephe eine vertraute Freundin hatte, sich mit einem kleinen Vorschuß, den sie von ihr zu erhalten hoffte, von dort nach Spanien einzuschiffen, wo Jeronimos mütterliche Verwandten wohnten, und daselbst ihr glückliches Leben zu beschließen. Hierauf, unter vielen Küssen, schliefen sie ein.",
        zh: '两人商定，只等大地的余震一停息，便启程前往[康塞普西翁]{#g-ec-s1-08}；约瑟法在那里有一位知心女友，她指望从女友处借得一笔小额盘缠，从那里登船远赴赫罗尼莫母系亲属居住的西班牙，就此在彼邦安度幸福余生。商议既定，两人在万千亲吻中沉沉睡去。',
        glosses: [
          {
            id: 'g-ec-s1-08',
            anchor: '康塞普西翁',
            content:
              '智利中南部太平洋沿岸重要海港城市（**La Concepción**，位于圣地亚哥西南约五百公里比奥比奥河口海湾），系西属智利南部边防重镇与教区驻地，船只可由此北上秘鲁卡亚俄港转赴巴拿马及西班牙本土。'
          }
        ]
      }
    ]
  },
  {
    id: 'ec-sec-02',
    roman: 'II. II',
    titleOriginal: 'Das Erdbeben in Chili II',
    titleZh: '智利地震（二）',
    blocks: [
      {
        id: 'ec-s2-p01',
        type: 'paragraph',
        num: '§ 15',
        original: "Als sie erwachten, stand die Sonne schon hoch am Himmel, und sie bemerkten in ihrer Nähe mehrere Familien, beschäftigt, sich am Feuer ein kleines Morgenbrot zu bereiten.  Jeronimo dachte eben auch, wie er Nahrung für die Seinigen herbeischaffen sollte, als ein junger wohlgekleideter Mann, mit einem Kinde auf dem Arm, zu Josephen trat, und sie mit Bescheidenheit fragte: ob sie diesem armen Wurme, dessen Mutter dort unter den Bäumen beschädigt liege, nicht auf kurze Zeit ihre Brust reichen wolle?  Josephe war ein wenig verwirrt, als sie in ihm einen Bekannten erblickte; doch da er, indem er ihre Verwirrung falsch deutete, fortfuhr: es ist nur auf wenige Augenblicke, Donna Josephe, und dieses Kind hat, seit jener Stunde, die uns alle unglücklich gemacht hat, nichts genossen; so sagte sie: \"ich schwieg--aus einem andern Grunde, Don Fernando; in diesen schrecklichen Zeiten weigert sich niemand, von dem, was er besitzen mag, mitzuteilen\": und nahm den kleinen Fremdling, indem sie ihr eigenes Kind dem Vater gab, und legte ihn an ihre Brust.  Don Fernando war sehr dankbar für diese Güte, und fragte: ob sie sich nicht mit ihm zu jener Gesellschaft verfügen wollten, wo eben jetzt beim Feuer ein kleines Frühstück bereitet werde?  Josephe antwortete, daß sie dies Anerbieten mit Vergnügen annehmen würde, und folgte ihm, da auch Jeronimo nichts einzuwenden hatte, zu seiner Familie, wo sie auf das innigste und zärtlichste von Don Fernandos beiden Schwägerinnen, die sie als sehr würdige junge Damen kannte, empfangen ward.",
        zh: '待他们醒来时，太阳早已高悬天际，只见附近有好几户人家正围着篝火忙着准备一点早饭。赫罗尼莫正盘算着如何替妻儿寻些吃食，一名衣着体面的年轻男子怀抱一个婴儿走到约瑟法跟前，谦恭有礼地询问：那孩子的母亲受了伤，正躺在不远处的树荫下，不知她肯不肯行个方便，给这可怜的小生灵暂且喂几口奶？约瑟法认出对方是旧相识，一时颇有些局促；那年轻男子误会了她局促的缘由，接着说道：「只消片刻工夫，唐娜·约瑟法；打从叫我们大家遭难的那个时辰起，这孩子还滴水未进呢。」约瑟法便答道：「我方才没做声——是另有缘故，唐·费尔南多；在这可怕的患难时节，谁也不会吝惜把自己手头仅有的东西分给旁人。」说罢便将自己的孩子交给孩子父亲，接过那陌生的小婴儿，贴在自己胸前哺喂起来。唐·费尔南多对这份善意感激不尽，问他们愿不愿随他一同到那边人群里去，那里正围着火堆准备一点早点。约瑟法答道，她很乐意接受这份盛情；见赫罗尼莫也无异议，她便随对方走向他的家人；唐·费尔南多的两位妻妹向来是约瑟法深知品行端庄的年轻贵妇，此刻都极其亲切温存地迎上前来接待了她。'
      },
      {
        id: 'ec-s2-p02',
        type: 'paragraph',
        num: '§ 16',
        original: "Donna Elvire, Don Fernandos Gemahlin, welche schwer an den Füßen verwundet auf der Erde lag, zog Josephen, da sie ihren abgehärmten Knaben an der Brust derselben sah, mit vieler Freundlichkeit zu sich nieder.  Auch Don Pedro, sein Schwiegervater, der an der Schulter verwundet war, nickte ihr liebreich mit dem Haupte zu.-In Jeronimos und Josephens Brust regten sich Gedanken von seltsamer Art.  Wenn sie sich mit so vieler Vertraulichkeit und Güte behandelt sahen, so wußten sie nicht, was sie von der Vergangenheit denken sollten, vom Richtplatze, von dem Gefängnisse, und der Glocke; und ob sie bloß davon geträumt hätten?  Es war, als ob die Gemüter, seit dem fürchterlichen Schlage, der sie durchdröhnt hatte, alle versöhnt wären.  Sie konnten in der Erinnerung gar nicht weiter, als bis auf ihn, zurückgehen.  Nur Donna Elisabeth, welche bei einer Freundin, auf das Schauspiel des gestrigen Morgens, eingeladen worden war, die Einladung aber nicht angenommen hatte, ruhte zuweilen mit träumerischem Blicke auf Josephen; doch der Bericht, der über irgend ein neues gräßliches Unglück erstattet ward, riß ihre, der Gegenwart kaum entflohene Seele schon wieder in dieselbe zurück.",
        zh: '唐·费尔南多的夫人唐娜·埃尔薇拉双脚受了重伤，正躺在地上；她一见自己憔悴瘦弱的小男婴正依在约瑟法胸前吃奶，便万分亲热地将约瑟法拉到自己身旁坐下。唐·费尔南多的岳父唐·佩德罗肩头负了伤，也慈祥地向她点头致意。——赫罗尼莫与约瑟法胸中不禁涌起种种奇异的思绪。眼见旁人待自己如此亲厚仁慈，他们简直不知该如何看待刚刚过去的往事——看待刑场、大牢与丧钟，不知那一切究竟只是自己做过的一场噩梦？自从那惊天动地的一击震彻人心以来，仿佛所有人的心胸都已冰释前嫌。他们的记忆竟再也无法越过那场巨震回溯到更早的从前。唯独曾受一位女友邀请去观看昨日清晨那场处决盛况、却婉拒未去的唐娜·伊丽莎白，偶尔会把若有所思的恍惚目光停留在约瑟法身上；然而每逢有人传来某一桩新的惨烈灾情，她那刚刚飘离眼前的思绪便又立刻被拉回到当下。'
      },
      {
        id: 'ec-s2-p03',
        type: 'paragraph',
        num: '§ 17',
        original: "Man erzählte, wie die Stadt gleich nach der ersten Haupterschütterung von Weibern ganz voll gewesen, die vor den Augen aller Männer niedergekommen seien; wie die Mönche darin, mit dem Kruzifix in der Hand, umhergelaufen wären, und geschrieen hätten: das Ende der Welt sei da! wie man einer Wache, die auf Befehl des Vizekönigs verlangte, eine Kirche zu räumen, geantwortet hätte: es gäbe keinen Vizekönig von Chili mehr! wie der Vizekönig in den schrecklichsten Augenblicken hätte müssen Galgen aufrichten lassen, um der Dieberei Einhalt zu tun; und wie ein Unschuldiger, der sich von hinten durch ein brennendes Haus gerettet, von dem Besitzer aus Übereilung ergriffen, und sogleich auch aufgeknöpft worden wäre.",
        zh: '人们纷纷讲述：第一次主震刚过，满城便到处是当着所有男人的面临盆分娩的妇人；修士们手擎十字架在街上奔走呼号，高喊世界末日已经降临！一队卫兵奉总督之命要求腾空一座教堂时，人们竟回敬道：再也没有什么智利总督了！在最可怖的危急关头，总督不得不下令竖起绞刑架来遏止趁火打劫；还有一名无辜者从一栋起火房屋的后门逃生，竟被房主情急之下莽撞揪住，当场便吊死在梁上。'
      },
      {
        id: 'ec-s2-p04',
        type: 'paragraph',
        num: '§ 18',
        original: "Donna Elvire, bei deren Verletzungen Josephe viel beschäftigt war, hatte in einem Augenblick, da gerade die Erzählungen sich am lebhaftesten kreuzten, Gelegenheit genommen, sie zu fragen: wie es denn ihr an diesem fürchterlichen Tag ergangen sei?  Und da Josephe ihr, mit beklemmtem Herzen, einige Hauptzüge davon angab, so ward ihr die Wollust, Tränen in die Augen dieser Dame treten zu sehen; Donna Elvire ergriff ihre Hand, und drückte sie, und winkte ihr, zu schweigen.  Josephe dünkte sich unter den Seligen.  Ein Gefühl, das sie nicht unterdrücken konnte, nannte den verfloßnen Tag, so viel Elend er auch über die Welt gebracht hatte, eine Wohltat, wie der Himmel noch keine über sie verhängt hatte.  Und in der Tat schien, mitten in diesen gräßlichen Augenblicken, in welchen alle irdischen Güter der Menschen zu Grunde gingen, und die ganze Natur verschüttet zu werden drohte, der menschliche Geist selbst, wie eine schöne Blume, aufzugehn.  Auf den Feldern, so weit das Auge reichte, sah man Menschen von allen Ständen durcheinander liegen, Fürsten und Bettler, Matronen und Bäuerinnen, Staatsbeamte und Tagelöhner, Klosterherren und Klosterfrauen: einander bemitleiden, sich wechselseitig Hülfe reichen, von dem, was sie zur Erhaltung ihres Lebens gerettet haben mochten, freudig mitteilen, als ob das allgemeine Unglück alles, was ihm entronnen war, zu einer Familie gemacht hätte.",
        zh: '约瑟法一直忙着替唐娜·埃尔薇拉照料伤处；趁众人你一言我一语讲得最热闹的当口，唐娜·埃尔薇拉找机会低声问她：在这可怕的一天里，她自己究竟经历了怎样的遭际？约瑟法心头酸楚，将自己的经历挑紧要处略述了几句，竟有幸看见泪水涌上了这位贵妇的眼眶；唐娜·埃尔薇拉握住她的手，紧紧一攥，示意她不必再往下说了。约瑟法恍若置身于天国圣徒之间。一股难以按捺的感受在她心头油然而生，将刚刚过去的那一天——尽管它给尘世带来了如此深重的苦难——称作上天此前从未向她降下过的莫大恩惠。而事实上，恰在这些叫世人一切尘世财货灰飞烟灭、连整个大自然都险些被一并掩埋的骇人时刻里，[人的精神本身却宛如一朵美丽的鲜花绽放开来]{#g-ec-s2-01}。放眼原野，极目所至，但见各色等级的人杂处并卧——王公与乞丐、贵妇与村姑、官吏与短工、修士与修女：彼此怜恤，守望相助，把各自为保全性命抢救出来的些微物资欣然分予旁人，俨然这场普遍的灾祸已将一切劫后余生的人融成了同一家人。',
        glosses: [
          {
            id: 'g-ec-s2-01',
            anchor: '人的精神本身却宛如一朵美丽的鲜花绽放开来',
            content:
              '这一灾难瓦解等级壁垒、重返自然平等互助状态的图景，直接回响着十八世纪中叶里斯本大地震（1755 年 11 月 1 日）引发的欧洲启蒙哲学论争：卢梭在 1756 年 8 月 18 日致伏尔泰论天意的公开信（**Lettre sur la Providence**）中指出，城市密集的楼宇与社会不平等放大了自然灾变，而脱离人为等级束缚的自然状态则能唤醒人的天然同情（**pitié**）。'
          }
        ]
      },
      {
        id: 'ec-s2-p05',
        type: 'paragraph',
        num: '§ 19',
        original: "Statt der nichtssagenden Unterhaltungen, zu welchen sonst die Welt an den Teetischen den Stoff hergegeben hatte, erzählte man jetzt Beispiele von ungeheuern Taten: Menschen, die man sonst in der Gesellschaft wenig geachtet hatte, hatten Römergröße gezeigt; Beispiele zu Haufen von Unerschrockenheit, von freudiger Verachtung der Gefahr, von Selbstverleugnung und der göttlichen Aufopferung, von ungesäumter Wegwerfung des Lebens, als ob es, dem nichtswürdigsten Gute gleich, auf dem nächsten Schritte schon wiedergefunden würde. Ja, da nicht einer war, für den nicht an diesem Tage etwas Rührendes geschehen wäre, oder der nicht selbst etwas Großmütiges getan hätte, so war der Schmerz in jeder Menschenbrust mit so viel süßer Lust vermischt, daß sich, wie sie meinte, gar nicht angeben ließ, ob die Summe des allgemeinen Wohlseins nicht von der einen Seite um ebenso viel gewachsen war, als sie von der anderen abgenommen hatte.",
        zh: '平日上流社会在茶桌旁充作谈资的那些空洞闲聊不见了，如今人们传述的全是惊心动魄的壮举：往日在社交场上不受看重的人，竟展现出[古罗马人般的伟岸气魄]{#g-ec-s2-03}；无畏无惧、欣然蔑视凶险、克己忘我与神圣献身的事迹比比皆是，人们毫不迟疑地将性命抛却度外，仿佛性命如同最微不足道的身外之物，迈出下一步便能失而复得。诚然，既然这一天里没有一个人不曾受过旁人感人肺腑的恩惠，或者自己不曾行过慷慨侠义的善举，每个人胸中的悲痛便都掺入了如此甘美的欢愉，以致依她想来，简直说不清[普遍福祉的总量]{#g-ec-s2-02}在一端损耗了多少，是不是恰好在另一端增长了同样多。',
        glosses: [
          {
            id: 'g-ec-s2-03',
            anchor: '古罗马人般的伟岸气魄',
            content:
              '德文 **Römergröße**，十八世纪末至十九世纪初德意志古典主义与法国大革命共和修辞习用语，指普鲁塔克《希腊罗马名人传》与李维《罗马史》所载古罗马共和英雄置生死私利于度外、为公共共同体慨然赴死的刚毅德行（**virtus Romana**）。'
          },
          {
            id: 'g-ec-s2-02',
            anchor: '普遍福祉的总量',
            content:
              '德文 **die Summe des allgemeinen Wohlseins**，戏仿莱布尼茨《神义论》（1710）与亚历山大·蒲柏《人论》（1733—1734，「凡局部之恶皆为整体之善」）的十八世纪乐观主义神义论账目计算：该学说主张在受造界的总体核算中，局部灾祸与道德善行相互抵偿，使宇宙整体福祉维持最优化平衡。'
          }
        ]
      },
      {
        id: 'ec-s2-p06',
        type: 'paragraph',
        num: '§ 20',
        original: "Jeronimo nahm Josephen, nachdem sich beide in diesen Betrachtungen stillschweigend erschöpft hatten, beim Arm, und führte sie mit unaussprechlicher Heiterkeit unter den schattigen Lauben des Granatwaldes auf und nieder.  Er sagte ihr, daß er, bei dieser Stimmung der Gemüter und dem Umsturz aller Verhältnisse, seinen Entschluß, sich nach Europa einzuschiffen, aufgebe; daß er vor dem Vizekönig, der sich seiner Sache immer günstig gezeigt, falls er noch am Leben sei, einen Fußfall wagen würde; und daß er Hoffnung habe (wobei er ihr einen Kuß aufdrückte), mit ihr in Chili zurückzubleiben. Josephe antwortete, daß ähnliche Gedanken in ihr aufgestiegen wären; daß auch sie nicht mehr, falls ihr Vater nur noch am Leben sei, ihn zu versöhnen zweifle; daß sie aber statt des Fußfalles lieber nach La Conception zu gehen, und von dort aus schriftlich das Versöhnungsgeschäft mit dem Vizekönig zu betreiben rate, wo man auf jeden Fall in der Nähe des Hafens wäre, und für den besten, wenn das Geschäft die erwünschte Wendung nähme, ja leicht wieder nach St. Jago zurückkehren könnte.  Nach einer kurzen Überlegung gab Jeronimo der Klugheit dieser Maßregel seinen Beifall, führte sie noch ein wenig, die heitern Momente der Zukunft überfliegend, in den Gängen umher, und kehrte mit ihr zur Gesellschaft zurück.",
        zh: '两人在这番默想中静静品味良久，随后赫罗尼莫挽起约瑟法的手臂，怀着难以言喻的明朗心境，领她在石榴林浓荫覆盖的绿廊间往来漫步。他告诉她，既然眼下人心如此宽厚、一切旧有关系皆已颠覆，他打算放弃乘船远赴欧洲的主意；倘若那位向来同情他这桩案子的总督尚在人世，他愿斗胆去跪拜陈情；他满怀希望——说到这里，他吻了她一下——能同她一道留在智利。约瑟法答道，她心里也升起了相似的念头；只要父亲尚在人世，她也毫不怀疑定能求得老人家回心转意；不过她劝他与其亲自登门跪求，不如还是先去康塞普西翁，从那里具函向总督陈情求和——那样一来，无论如何两人都近在海港之畔，即便事态顺遂如愿，也尽可轻而易举地重返圣地亚哥。赫罗尼莫略一思忖，深赞这一计策稳妥周全，便又挽着她在林间小径漫步片刻，畅想未来明媚的岁月，随后同她一道回到了众人中间。'
      }
    ]
  },
  {
    id: 'ec-sec-03',
    roman: 'II. III',
    titleOriginal: 'Das Erdbeben in Chili III',
    titleZh: '智利地震（三）',
    blocks: [
      {
        id: 'ec-s3-p01',
        type: 'paragraph',
        num: '§ 21',
        original: "Inzwischen war der Nachmittag herangekommen, und die Gemüter der herumschwärmenden Flüchtlinge hatten sich, da die Erdstöße nachließen, nur kaum wieder ein wenig beruhigt, als sich schon die Nachricht verbreitete, daß in der Dominikanerkirche, der einzigen, welche das Erdbeben verschont hatte, eine feierliche Messe von dem Prälaten des Klosters selbst gelesen werden würde, den Himmel um Verhütung ferneren Unglücks anzuflehen.",
        zh: '其间午后时分已到，随着地面的震动渐渐平息，四处流散的难民心神才刚刚稍定，便有一则消息传开来：城中唯一幸免于地震的[多米尼加会教堂]{#g-ec-s3-01}即将举行一场庄严的弥撒，由该修道院院长亲自登坛主祭，祈求上苍免降新的灾祸。',
        glosses: [
          {
            id: 'g-ec-s3-01',
            anchor: '多米尼加会教堂',
            content:
              '即宣道兄弟会（拉丁语 **Ordo Praedicatorum**，通称道明会或多米尼加会，1216 年由西班牙修士圣多明我创立）驻圣地亚哥的修会礼拜堂。在西班牙本土及美洲殖民地，多米尼加会以护卫正统教义的布道著称，并长期执掌宗教裁判所的异端审讯职务。'
          }
        ]
      },
      {
        id: 'ec-s3-p02',
        type: 'paragraph',
        num: '§ 22',
        original: "Das Volk brach schon aus allen Gegenden auf, und eilte in Strömen zur Stadt.  In Don Fernandos Gesellschaft ward die Frage aufgeworfen, ob man nicht auch an dieser Feierlichkeit Teil nehmen, und sich dem allgemeinen Zuge anschließen solle?  Donna Elisabeth erinnerte, mit einiger Beklemmung, was für ein Unheil gestern in der Kirche vorgefallen sei; daß solche Dankfeste ja wiederholt werden würden, und daß man sich der Empfindung alsdann, weil die Gefahr schon mehr vorüber wäre, mit desto größerer Heiterkeit und Ruhe überlassen könnte.  Josephe äußerte, indem sie mit einiger Begeisterung sogleich aufstand, daß sie den Drang, ihr Antlitz vor dem Schöpfer in den Staub zu legen, niemals lebhafter empfunden habe, als eben jetzt, wo er seine unbegreifliche und erhabene Macht so entwickle.  Donna Elvire erklärte sich mit Lebhaftigkeit für Josephens Meinung.  Sie bestand darauf, daß man die Messe hören sollte, und rief Don Fernando auf, die Gesellschaft zu führen, worauf sich alles, Donna Elisabeth auch, von den Sitzen erhob.  Da man jedoch letztere, mit heftig arbeitender Brust, die kleinen Anstalten zum Aufbruche zaudernd betreiben sah, und sie, auf die Frage: was ihr fehle? antwortete: sie wisse nicht, welch eine unglückliche Ahndung in ihr sei? so beruhigte sie Donna Elvire, und forderte sie auf, bei ihr und ihrem kranken Vater zurückzubleiben.  Josephe sagte: so werden Sie mir wohl, Donna Elisabeth, diesen kleinen Liebling abnehmen, der sich schon wieder, wie Sie sehen, bei mir eingefunden hat.  Sehr gern, antwortete Donna Elisabeth, und machte Anstalten ihn zu ergreifen; doch da dieser über das Unrecht, das ihm geschah, kläglich schrie, und auf keine Art darein willigte, so sagte Josephe lächelnd, daß sie ihn nur behalten wolle, und küßte ihn wieder still.  Hierauf bot Don Fernando, dem die ganze Würdigkeit und Anmut ihres Betragens sehr gefiel, ihr den Arm; Jeronimo, welcher den kleinen Philipp trug, führte Donna Constanzen; die übrigen Mitglieder, die sich bei der Gesellschaft eingefunden hatten, folgten; und in dieser Ordnung ging der Zug nach der Stadt.",
        zh: '民众早已从四面八方动身，如潮水般涌向城里。唐·费尔南多一行人中也提出了这个问题：要不要一同去参加这场盛典，汇入进城的大队人流？唐娜·伊丽莎白心头有些惴惴不安，提醒众人昨日城里教堂曾发生过何等惨祸，又说这类感恩祭礼日后总还会再次举行，届时险情既已消退大半，大家尽可以怀着更安宁欢畅的心境去抒发虔敬之情。约瑟法却带着几分热忱当即站起身来表示，此刻造物主正如此彰显他那深不可测的崇高伟力，她渴望将脸庞俯伏在尘土中礼拜造物主的心愿，从未像现在这般强烈过。唐娜·埃尔薇拉满腔热切地赞同约瑟法的主张。她坚持大家应当去望这台弥撒，并唤唐·费尔南多领队前往；于是众人纷纷起身，唐娜·伊丽莎白也站了起来。然而大家见伊丽莎白胸口剧烈起伏，迟疑不决地做着动身的小小准备，问她怎么了，她答道：不知怎的，自己心里总有一股不祥的预感；唐娜·埃尔薇拉便温言宽慰她，劝她留下来陪伴自己和受伤的老父亲。约瑟法说道：「既然这样，唐娜·伊丽莎白，您大概愿意替我接过这个小宝贝吧；您瞧，他又回到我怀里来了。」唐娜·伊丽莎白答道：「十分乐意。」说罢便伸手去抱那孩子；不料小家伙像是受了莫大委屈似的凄声啼哭，怎么也不肯依从；约瑟法便笑着说自己还是抱着他吧，一面亲吻着哄他安静下来。随后，深深赏识约瑟法一举一动端庄娴雅的唐·费尔南多向她伸出臂膀；怀抱小菲利普的赫罗尼莫则引着唐娜·康斯坦策；聚在这一行人中的其余同伴紧随其后；队伍便按这般次序朝城里走去。'
      },
      {
        id: 'ec-s3-p03',
        type: 'paragraph',
        num: '§ 23',
        original: "Sie waren kaum funfzig Schritte gegangen, als man Donna Elisabeth welche inzwischen heftig und heimlich mit Donna Elvire gesprochen hatte.  Don Fernando! rufen hörte, und dem Zuge mit unruhigen Tritten nacheilen sah.  Don Fernando hielt, und kehrte sich um; harrte ihrer, ohne Josephen loszulassen, und fragte, da sie, gleich als ob sie auf sein Entgegenkommen wartete, in einiger Ferne stehen blieb: was sie wolle?  Donna Elisabeth näherte sich ihm hierauf, obschon, wie es schien, mit Widerwillen, und raunte ihm, doch so, daß Josephe es nicht hören konnte, einige Worte ins Ohr.  Nun? fragte Don Fernando: und das Unglück, das daraus entstehen kann?  Donna Elisabeth fuhr fort, ihm mit verstörtem Gesicht ins Ohr zu zischeln.  Don Fernando stieg eine Röte des Unwillens ins Gesicht; er antwortete: es wäre gut! Donna Elvire möchte sich beruhigen; und führte seine Dame weiter. -Als sie in der Kirche der Dominikaner ankamen, ließ sich die Orgel schon mit musikalischer Pracht hören, und eine unermeßliche Menschenmenge wogte darin.  Das Gedränge erstreckte sich bis weit vor den Portalen auf den Vorplatz der Kirche hinaus, und an den Wänden hoch, in den Rahmen der Gemälde, hingen Knaben, und hielten mit erwartungsvollen Blicken ihre Mützen in der Hand.  Von allen Kronleuchtern strahlte es herab, die Pfeiler warfen, bei der einbrechenden Dämmerung, geheimnisvolle Schatten, die große von gefärbtem Glas gearbeitete Rose in der Kirche äußerstem Hintergrunde glühte, wie die Abendsonne selbst, die sie erleuchtete, und Stille herrschte, da die Orgel jetzt schwieg, in der ganzen Versammlung, als hätte keiner einen Laut in der Brust.  Niemals schlug aus einem christlichen Dom eine solche Flamme der Inbrunst gen Himmel, wie heute aus dem Dominikanerdom zu St. Jago; und keine menschliche Brust gab wärmere Glut dazu her, als Jeronimos und Josephens!",
        zh: '他们才走出不到五十步，便听见留下的唐娜·伊丽莎白——这工夫她已同唐娜·埃尔薇拉急切而秘密地交谈了几句——高声呼喊：「唐·费尔南多！」只见她脚步慌乱地朝队伍追赶上来。唐·费尔南多停下脚步转过身，手却并未松开约瑟法，站在原地等她；见她在几步开外停住，仿佛等着他迎上前去似的，便问她有什么事。唐娜·伊丽莎白这才走近前来，神情间似有几分勉强，凑到他耳边低语了几句，声音压得极轻，没让约瑟法听见。「那又怎样？」唐·费尔南多问道，「难道还会由此生出什么祸事不成？」唐娜·伊丽莎白脸色惶乱，继续在他耳畔急促低语。唐·费尔南多脸上泛起一阵愠怒的红潮；他答道：「好了！请唐娜·埃尔薇拉放心便是。」说罢便挽着身旁的女伴继续前行。——待他们抵达多米尼加会教堂时，管风琴早已奏响辉煌壮丽的乐音，教堂内人山人海，如浪翻涌。拥挤的人潮一直漫出大门，挤满了教堂前的广场；高高的墙壁上，男孩子们攀在画框边沿，手捧帽子，满怀期待地向下张望。一盏盏枝形吊灯洒下璀璨光芒，暮色渐合之际，根根巨柱投下幽秘的阴影；教堂最深处那扇彩色玻璃镶嵌的硕大[玫瑰花窗]{#g-ec-s3-02}，被夕阳映照得如同落日本身一般炽烈生辉；此刻管风琴声止息，全场会众鸦雀无声，仿佛没有一个人胸中还存着半点声息。从来没有一座基督教大教堂向苍穹喷薄出如此炽热的虔诚火焰，堪比今日圣地亚哥的多米尼加会大教堂；而人间也没有哪一副胸膛，比赫罗尼莫与约瑟法献上更滚烫的热忱！',
        glosses: [
          {
            id: 'g-ec-s3-02',
            anchor: '玫瑰花窗',
            content:
              '哥特式与西班牙殖民早期大教堂立面或祭坛高处的大型圆形彩绘玻璃花窗（德文 **Rose**），以放射状石棂镶嵌彩色玻璃，象征天国秩序与圣母荣光。'
          }
        ]
      },
      {
        id: 'ec-s3-p04',
        type: 'paragraph',
        num: '§ 24',
        original: "Die Feierlichkeit fing mit einer Predigt an, die der ältesten Chorherren einer, mit dem Festschmuck angetan, von der Kanzel hielt. Er begann gleich mit Lob, Preis und Dank, seine zitternden, vom Chorhemde weit umflossenen Hände hoch gen Himmel erhebend, daß noch Menschen seien, auf diesem, in Trümmer zerfallenden Teile der Welt, fähig, zu Gott empor zu stammeln.  Er schilderte, was auf den Wink des Allmächtigen geschehen war; das Weltgericht kann nicht entsetzlicher sein; und als er das gestrige Erdbeben gleichwohl, auf einen Riß, den der Dom erhalten hatte, hinzeigend, einen bloßen Vorboten davon nannte, lief ein Schauder über die ganze Versammlung. Hierauf kam er, im Flusse priesterlicher Beredsamkeit, auf das Sittenverderbnis der Stadt; Greuel, wie Sodom und Gomorrha sie nicht sahen, straft' er an ihr; und nur der unendlichen Langmut Gottes schrieb er es zu, daß sie noch nicht gänzlich vom Erdboden vertilgt worden sei.",
        zh: '盛典以一场讲道拉开序幕，由院中最年长的一位[咏礼司铎]{#g-ec-s3-03}身披庆典祭披登台宣讲。他宽大的白法衣随手臂垂落飘拂，颤巍巍的双手高举向天，开篇便献上赞美、颂扬与感恩，庆幸在这座崩解为废墟的世间一隅，尚有世人能向天主结结巴巴地吐露祈祷。他描绘了全能者一念之间降下的巨变：末日审判也莫过于此；而当他抬手指着大教堂穹顶震出的一道裂缝，把昨日的大地震称作不过是末日审判的一声先兆时，一阵寒战顿时掠过全场会众。紧接着，滚滚倾泻的教士雄辩话锋一转，直指这座城市的道德败坏；他痛斥城中犯下了[索多玛与蛾摩拉]{#g-ec-s3-04}都未曾见过的滔天罪孽，并将这座城市尚未从地面上被彻底抹去，全然归功于上帝无尽的宽忍。',
        glosses: [
          {
            id: 'g-ec-s3-03',
            anchor: '咏礼司铎',
            content:
              '德文 **Chorherr**（对应拉丁语 **canonicus**，亦译法政牧师或参事司铎），指隶属主教座堂或大型修道院圣职团、负责每日定时在唱诗班席位公诵日课并襄助大礼弥撒的资深神父。'
          },
          {
            id: 'g-ec-s3-04',
            anchor: '索多玛与蛾摩拉',
            content:
              '《创世记》第十八至十九章所载死海沿岸的两座罪恶之城，因城中居民罪孽深重、十名义人亦不可得，遭耶和华从天降下硫磺与烈火连同平原城邑一并倾覆毁灭。欧洲近代早期天主教与新教灾异布道（**Bußpredigt**）常援引二城覆灭解释地震与火灾。'
          }
        ]
      },
      {
        id: 'ec-s3-p05',
        type: 'paragraph',
        num: '§ 25',
        original: "Aber wie dem Dolche gleich fuhr es durch die von dieser Predigt schon ganz zerrissenen Herzen unserer beiden Unglücklichen, als der Chorherr bei dieser Gelegenheit umständlich des Frevels erwähnte, der in dem Klostergarten der Karmeliterinnen verübt worden war; die Schonung, die er bei der Welt gefunden hatte, gottlos nannte, und in einer von Verwünschungen erfüllten Seitenwendung, die Seelen der Täter, wörtlich genannt, allen Fürsten der Hölle übergab!  Donna Constanze rief, indem sie an Jeronimos Armen zuckte: Don Fernando! Doch dieser antwortete so nachdrücklich und doch so heimlich, wie sich beides verbinden ließ: \"Sie schweigen, Donna, Sie rühren auch den Augapfel nicht, und tun, als ob Sie in eine Ohnmacht versunken; worauf wir die Kirche verlassen.\" Doch, ehe Donna Constanze diese sinnreiche zur Rettung erfundene Maßregel noch ausgeführt hatte, rief schon eine Stimme, des Chorherrn Predigt laut unterbrechend, aus: Weichet fern hinweg, ihr Bürger von St. Jago, hier stehen diese gottlosen Menschen!  Und als eine andere Stimme schreckenvoll, indessen sich ein weiter Kreis des Entsetzens um sie bildete, fragte: wo? hier! versetzte ein Dritter, und zog, heiliger Ruchlosigkeit voll, Josephen bei den Haaren nieder, daß sie mit Don Fernandos Sohne zu Boden getaumelt wäre, wenn dieser sie nicht gehalten hätte.  \"Seid ihr wahnsinnig?\" rief der Jüngling, und schlug den Arm um Josephen: \"ich bin Don Fernando Ormez, Sohn des Kommandanten der Stadt, den ihr alle kennt.\" Don Fernando Ormez? rief, dicht vor ihn hingestellt, ein Schuhflicker, der für Josephen gearbeitet hatte, und diese wenigstens so genau kannte, als ihre kleinen Füße.  Wer ist der Vater zu diesem Kinde? wandte er sich mit frechem Trotz zur Tochter Asterons.  Don Fernando erblaßte bei dieser Frage.  Er sah bald den Jeronimo schüchtern an, bald überflog er die Versammlung, ob nicht einer sei, der ihn kenne?  Josephe rief, von entsetzlichen Verhältnissen gedrängt: dies ist nicht mein Kind, Meister Pedrillo, wie Er glaubt; indem sie, in unendlicher Angst der Seele, auf Don Fernando blickte: dieser junge Herr ist Don Fernando Ormez, Sohn des Kommandanten der Stadt, den ihr alle kennt!  Der Schuster fragte: wer von euch, ihr Bürger, kennt diesen jungen Mann?  Und mehrere der Umstehenden wiederholten: wer kennt den Jeronimo Rugera?  Der trete vor!  Nun traf es sich, daß in demselben Augenblicke der kleine Juan, durch den Tumult erschreckt, von Josephens Brust weg Don Fernando in die Arme strebte.  Hierauf: Er ist der Vater! schrie eine Stimme; und: er ist Jeronimo Rugera! eine andere; und: sie sind die gotteslästerlichen Menschen! eine dritte; und: steinigt sie! steinigt sie! die ganze im Tempel Jesu versammelte Christenheit!  Drauf jetzt Jeronimo: Halt! Ihr Unmenschlichen!  Wenn ihr den Jeronimo Rugera sucht: hier ist er! Befreit jenen Mann, welcher unschuldig ist!-Der wütende Haufen, durch die Äußerung Jeronimos verwirrt, stutzte; mehrere Hände ließen Don Fernando los; und da in demselben Augenblick ein Marine-Offizier von bedeutendem Rang herbeieilte, und, indem er sich durch den Tumult drängte, fragte: Don Fernando Ormez!  Was ist Euch widerfahren? so antwortete dieser, nun völlig befreit, mit wahrer heldenmütiger Besonnenheit: \"Ja, sehen Sie, Don Alonzo, die Mordknechte!  Ich wäre verloren gewesen, wenn dieser würdige Mann sich nicht, die rasende Menge zu beruhigen, für Jeronimo Rugera ausgegeben hätte.  Verhaften Sie ihn, wenn Sie die Güte haben wollen, nebst dieser jungen Dame, zu ihrer beiderseitigen Sicherheit; und diesen Nichtswürdigen\", indem er Meister Pedrillo ergriff, \"der den ganzen Aufruhr angezettelt hat!\" Der Schuster rief: Don Alonzo Onoreja, ich frage Euch auf Euer Gewissen, ist dieses Mädchen nicht Josephe Asteron?  Da nun Don Alonzo, welcher Josephen sehr genau kannte, mit der Antwort zauderte, und mehrere Stimmen, dadurch von neuem zur Wut entflammt, riefen: sie ists, sie ists! und: bringt sie zu Tode! so setzte Josephe den kleinen Philipp, den Jeronimo bisher getragen hatte, samt dem kleinen Juan, auf Don Fernandos Arm, und sprach: gehn Sie, Don Fernando, retten Sie Ihre beiden Kinder, und überlassen Sie uns unserm Schicksale!",
        zh: '然而，当那位咏礼司铎借题发挥，绘声绘色地详述起加尔默罗修女院花园里发生的那桩渎神恶行，斥责世人对这桩罪孽的宽纵大逆不道，并在一段咒诅连篇的旁白中指名道姓，把两名罪人的灵魂交付地狱一切魔王时——这番话直如一把尖刀，刺穿了我们这对早已被这篇讲道撕扯得支离破碎的苦命人的心！唐娜·康斯坦策猛扯赫罗尼莫的手臂，失声唤道：「唐·费尔南多！」唐·费尔南多却竭力把坚定与隐秘糅在一处，低声喝道：「别做声，夫人，连眼珠也别动一下，只管装作昏厥过去；我们这就离开教堂。」然而还不等唐娜·康斯坦策照这巧妙的脱身计策行事，已有一道嗓音高声打断咏礼司铎的讲道，大喊起来：「快闪开，圣地亚哥的市民们，那两个渎神背主的罪人就站在这里！」周遭的人群惊恐万状地退开一大圈，另一道惊骇的嗓音追问道：「在哪里？」「就在这里！」第三个人应声答道，怀着满腔神圣的凶残一把揪住约瑟法的头发往下猛拽，若不是唐·费尔南多及时扶住，她险些连同唐·费尔南多的幼子一道栽倒在地。「你们疯了吗？」年轻贵族大喝一声，伸臂护住约瑟法，「我是唐·费尔南多·奥尔梅斯，本城卫戍司令的儿子，你们人人认得！」一名曾替约瑟法做过鞋、认得她本人至少像认得她那双纤小脚掌一样清楚的补鞋匠紧逼到他跟前，嚷道：「唐·费尔南多·奥尔梅斯？」随即满脸放肆的凶悍转向阿斯特龙的女儿质问道：「这孩子的生父是谁？」唐·费尔南多一听这话，顿时脸色煞白。他一会儿不安地望望赫罗尼莫，一会儿扫视全场会众，看有没有一个认得自己的人。约瑟法被这骇人的绝境逼得急声高喊：「这不是我的孩子，佩德里略师傅，不像你想的那样！」她灵魂深处怀着无尽的恐惧望向唐·费尔南多，「这位年轻老爷是唐·费尔南多·奥尔梅斯，本城卫戍司令的儿子，你们人人认得！」鞋匠厉声问道：「各位市民，你们当中谁认得这个年轻人？」周围好几个人也跟着高喊：「谁认得赫罗尼莫·鲁赫拉？认得的站出来！」偏巧就在这同一瞬间，小胡安被喧哗声吓坏了，从约瑟法胸前挣扎着扑向唐·费尔南多怀里。刹那间，一道声音高叫：「他就是孩子父亲！」另一道声音高叫：「他就是赫罗尼莫·鲁赫拉！」第三道声音高叫：「他们就是那对亵渎天主的罪人！」聚集在耶稣圣殿里的整群基督徒齐声狂吼：[「用石头砸死他们！用石头砸死他们！」]{#g-ec-s3-06}就在这时，赫罗尼莫挺身大喝：「住手！你们这群毫无人性的东西！你们若是要找赫罗尼莫·鲁赫拉：我就是！放开那位无辜的先生！」——狂怒的人群被赫罗尼莫这话搅得一时懵住，怔了片刻；好几只手松开了唐·费尔南多；恰在这时，一名品级显赫的海军军官闻声赶来，挤开骚动的人群问道：「唐·费尔南多·奥尔梅斯！您出了什么事？」这下彻底脱身的唐·费尔南多当即以真正英雄般的沉着镇定答道：「是啊，唐·阿隆索，您瞧瞧这帮行凶的暴徒！要不是这位可敬的先生为安抚发狂的人群挺身冒认赫罗尼莫·鲁赫拉，我险些性命不保。劳驾把这位先生连同这位年轻小姐一并拘押起来，以保他们二人周全；再把这个煽动整场骚乱的无赖——」他一把揪住佩德里略师傅，「——也抓起来！」那鞋匠大叫道：「唐·阿隆索·奥诺雷哈，我凭您的良心问您，这个女子是不是约瑟法·阿斯特龙？」唐·阿隆索本就十分熟悉约瑟法，一时迟疑未答；好几道声音由此再度怒火中烧，狂叫起来：「就是她，就是她！」「弄死他们！」约瑟法见状，便将此前一直由赫罗尼莫抱着的小菲利普连同小胡安一并放到唐·费尔南多臂弯里，说道：「快走吧，唐·费尔南多，救救您的两个孩子，由我们自己去承当我们的命运吧！」',
        glosses: [
          {
            id: 'g-ec-s3-06',
            anchor: '「用石头砸死他们！用石头砸死他们！」',
            content:
              '《旧约》摩西律法规定对犯通奸罪与亵渎圣名者由会众用乱石击毙（《利未记》第 20 章第 10 节、《申命记》第 22 章第 21—24 节）；《约翰福音》第 8 章第 3 至 7 节中，文士和法利赛人捉拿行淫妇人至圣殿请以石头打死，耶稣则答以「你们中间谁是没有罪的，谁就可以先拿石头打她」。'
          }
        ]
      },
      {
        id: 'ec-s3-p06',
        type: 'paragraph',
        num: '§ 26',
        original: "Don Fernando nahm die beiden Kinder und sagte: er wolle eher umkommen, als zugeben, daß seiner Gesellschaft etwas zu Leide geschehe.  Er bot Josephen, nachdem er sich den Degen des Marine-Offiziers ausgebeten hatte, den Arm, und forderte das hintere Paar auf, ihm zu folgen.  Sie kamen auch wirklich, indem man ihnen, bei solchen Anstalten, mit hinlänglicher Ehrerbietigkeit Platz machte, aus der Kirche heraus, und glaubten sich gerettet.  Doch kaum waren sie auf den von Menschen gleichfalls erfüllten Vorplatz derselben getreten, als eine Stimme aus dem rasenden Haufen, der sie verfolgt hatte, rief: dies ist Jeronimo Rugera, ihr Bürger, denn ich bin sein eigner Vater! und ihn an Donna Constanzens Seite mit einem ungeheuren Keulenschlage zu Boden streckte.  Jesus Maria! rief Donna Constanze, und floh zu ihrem Schwager; doch: Klostermetze! erscholl es schon, mit einem zweiten Keulenschlage, von einer andern Seite, der sie leblos neben Jeronimo niederwarf.  Ungeheuer! rief ein Unbekannter: dies war Donna Constanze Xares!  Warum belogen sie uns! antwortete der Schuster; sucht die rechte auf, und bringt sie um!  Don Fernando, als er Constanzens Leichnam erblickte, glühte vor Zorn; er zog und schwang das Schwert, und hieb, daß er ihn gespalten hätte, den fanatischen Mordknecht, der diese Greuel veranlaßte, wenn derselbe nicht, durch eine Wendung, dem wütenden Schlag entwichen wäre.  Doch da er die Menge, die auf ihn eindrang, nicht überwältigen konnte: leben Sie wohl, Don Fernando mit den Kindern! rief Josephe--und: hier mordet mich, ihr blutdürstenden Tiger! und stürzte sich freiwillig unter sie, um dem Kampf ein Ende zu machen.  Meister Pedrillo schlug sie mit der Keule nieder.  Darauf ganz mit ihrem Blute besprützt: schickt ihr den Bastard zur Hölle nach! rief er, und drang, mit noch ungesättigter Mordlust, von neuem vor.",
        zh: '唐·费尔南多接过两个孩子，毅然说道：他宁可自己送命，也绝不容同行的人受半点伤害。他向那位海军军官借过佩剑，随即伸出一只手臂让约瑟法挽住，唤后面两人紧随自己向外走。见这般阵势，人群倒也颇有几分敬畏地闪开一条路，他们果真走出了教堂大门，自以为已然脱险。不料刚一踏上同样挤满人群的教堂前广场，紧追不舍的狂怒人丛中便有一道声音大喊：「市民们，这人就是赫罗尼莫·鲁赫拉，我就是他的亲生父亲！」话音未落，一记重逾千钧的木棒便在唐娜·康斯坦策身旁将赫罗尼莫击倒在地。「耶稣玛利亚！」唐娜·康斯坦策失声惊呼，朝着姐夫奔逃过去；然而另一侧早已响起一声「修道院的淫妇！」，第二记木棒劈头落下，将她也打得气绝身亡，倒在赫罗尼莫身旁。「畜生！」一名不相识的人惊呼道，「这是唐娜·康斯坦策·哈雷斯啊！」「谁叫他们骗我们！」那鞋匠回嘴道，「把正主儿揪出来，结果了她！」唐·费尔南多一见康斯坦策的尸首，怒火炽盛；他拔剑挥斩，雷霆万钧地劈向那个挑起这桩惨剧的狂热凶徒，若不是对方侧身一闪避开这狂怒的一击，定已被劈作两半。眼看唐·费尔南多终究抵挡不住蜂拥逼上的人潮，约瑟法高呼一声：「永别了，唐·费尔南多，还有孩子们！」又大喊：「来这里杀我吧，你们这群嗜血的恶虎！」说罢甘愿纵身扑入暴徒群中，只求早些结束这场搏杀。佩德里略师傅一棒将她击倒在地。他满身溅满了她的鲜血，犹自杀心未餍，再度扑上前来狂叫道：「把那野种也送进地狱去陪她！」'
      },
      {
        id: 'ec-s3-p07',
        type: 'paragraph',
        num: '§ 27',
        original: "Don Fernando, dieser göttliche Held, stand jetzt, den Rücken an die Kirche gelehnt; in der Linken hielt er die Kinder, in der Rechten das Schwert.  Mit jedem Hiebe wetterstrahlte er einen zu Boden; ein Löwe wehrt sich nicht besser.  Sieben Bluthunde lagen tot vor ihm, der Fürst der satanischen Rotte selbst war verwundet.  Doch Meister Pedrillo ruhte nicht eher, als bis er der Kinder eines bei den Beinen von seiner Brust gerissen, und, hochher im Kreise geschwungen, an eines Kirchpfeilers Ecke zerschmettert hatte.  Hierauf ward es still, und alles entfernte sich.  Don Fernando, als er seinen kleinen Juan vor sich liegen sah, mit aus dem Hirne vorquellenden Mark, hob, voll namenlosen Schmerzes, seine Augen gen Himmel.",
        zh: '唐·费尔南多这位神明般的英雄此刻背抵教堂墙壁而立，左手揽着两个孩子，右手仗剑迎敌。每一剑挥落，都如雷电般劈倒一人；便是一头雄狮自卫也莫过于此。七名恶犬般的暴徒已横尸在他脚前，连那群撒旦党徒的头目本人也挂了彩。然而佩德里略师傅仍不罢休，硬是从他胸前一把拽住其中一个孩子的双腿扯夺过去，高高举过头顶抡了一圈，[朝着教堂石柱的棱角猛砸得脑浆迸裂]{#g-ec-s3-07}。霎时间全场死一般寂静，所有人尽数散去。唐·费尔南多低头看着自己的小胡安横陈在眼前，脑髓从碎裂的颅骨间汩汩涌出，胸中怀着无可名状的剧痛，举目望向苍穹。',
        glosses: [
          {
            id: 'g-ec-s3-07',
            anchor: '朝着教堂石柱的棱角猛砸得脑浆迸裂',
            content:
              '德文 **an eines Kirchpfeilers Ecke zerschmettert hatte**，直接化用路德德译本《诗篇》第 137 篇第 9 节咒诅巴比伦的著名惨烈经句：「拿你的婴孩摔碎在磐石上的，那人便为有福！」（**Wohl dem, der deine jungen Kinder nimmt und zerschmettert sie an dem Stein!**）'
          }
        ]
      },
      {
        id: 'ec-s3-p08',
        type: 'paragraph',
        num: '§ 28',
        original: "Der Marine-Offizier fand sich wieder bei ihm ein, suchte ihn zu trösten, und versicherte ihn, daß seine Untätigkeit bei diesem Unglück, obschon durch mehrere Umstände gerechtfertigt, ihn reue; doch Don Fernando sagte, daß ihm nichts vorzuwerfen sei, und bat ihn nur, die Leichname jetzt fortschaffen zu helfen.  Man trug sie alle, bei der Finsternis der einbrechenden Nacht, in Don Alonzos Wohnung, wohin Don Fernando ihnen, viel über das Antlitz des kleinen Philipp weinend, folgte.  Er übernachtete auch bei Don Alonzo, und säumte lange, unter falschen Vorspiegelungen, seine Gemahlin von dem ganzen Umfang des Unglücks zu unterrichten; einmal, weil sie krank war, und dann, weil er auch nicht wußte, wie sie sein Verhalten bei dieser Begebenheit beurteilen würde; doch kurze Zeit nachher, durch einen Besuch zufällig von allem, was geschehen war, benachrichtigt, weinte diese treffliche Dame im Stillen ihren mütterlichen Schmerz aus, und fiel ihm mit dem Rest einer erglänzenden Träne eines Morgens um den Hals und küßte ihn.  Don Fernando und Donna Elvire nahmen hierauf den kleinen Fremdling zum Pflegesohn an; und wenn Don Fernando Philippen mit Juan verglich, und wie er beide erworben hatte, so war es ihm fast, als müßt er sich freuen.",
        zh: '那位海军军官重新回到他身边，设法宽慰他，坦言自己方才在这场惨祸中束手旁观，虽有多重情由可资开脱，心里却实在懊悔不已；唐·费尔南多却说他并无任何可受责备之处，只请他眼下帮忙把几具遗体搬走。夜幕降临，四野昏暗，众人将遗体一一抬往唐·阿隆索的寓所；唐·费尔南多紧随其后，一路热泪滂沱，滴滴洒在小菲利普的脸庞上。他当夜便宿在唐·阿隆索家中，迟迟不敢将灾祸的全盘实情告知妻子，只用托词暂且遮掩：一来因为妻子重伤卧病在床，二来他也拿不准妻子会如何评判自己在这场变故中的所作所为；然而没过多久，一位访客偶然将前前后后的实情尽数道出，这位贤淑高贵的夫人便默默哭尽了满腔丧子之痛，一天清晨眼角还挂着一滴晶莹的余泪，搂住丈夫的脖颈亲吻了他。随后，唐·费尔南多与唐娜·埃尔薇拉收养了这个陌生的小孤儿作义子；[每当唐·费尔南多将菲利普同胡安相比，思忖自己是如何得来这两个孩子时，他心头竟隐隐觉得，自己仿佛理当感到欣慰似的]{#g-ec-s3-05}。',
        glosses: [
          {
            id: 'g-ec-s3-05',
            anchor: '每当唐·费尔南多将菲利普同胡安相比，思忖自己是如何得来这两个孩子时，他心头竟隐隐觉得，自己仿佛理当感到欣慰似的',
            content:
              '篇末以虚拟式从句（**als müßt er sich freuen**，「仿佛理当感到欣慰似的」）收束全篇。自赫罗尼莫感谢神恩（§ 08）、约瑟法感叹世间大难成全两人幸福（§ 13、§ 19），至多米尼加会教堂天谴布道触发私刑屠戮（§ 24—§ 27），全篇接连悬置并击碎了天意报应论、卢梭式自然状态牧歌与启蒙乐观主义神义论三种解释框架——史实中 1647 年圣地亚哥主教加斯帕尔·德·比利亚罗埃尔（Gaspar de Villarroel）震后曾力排神罚邪说以安抚民众，克莱斯特却反历史地安排了幸存大教堂前的狂热暴动，仅在劫灰之上留下一句审慎克制的道德承担。'
          }
        ]
      }
    ]
  }
];
