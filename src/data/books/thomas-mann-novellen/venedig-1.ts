import type { BookSection } from '../../../types/book';

export const venedigPart1Sections: BookSection[] = [
  {
    id: 'tv-s01',
    roman: 'II. I',
    titleOriginal: 'Der Tod in Venedig — Erstes Kapitel (1912)',
    titleZh: '威尼斯之死（第一章）',
    blocks: [
      {
        id: 'tv-01-p01',
        type: 'paragraph',
        num: '§ 01',
        original:
          'Gustav Aschenbach oder von Aschenbach, wie seit seinem fünfzigsten Geburtstag amtlich sein Name lautete, hatte an einem Frühlingsnachmittag des Jahres 19.., das unserem Kontinent monatelang eine so gefahrdrohende Miene zeigte, von seiner Wohnung in der Prinz-Regentenstraße zu München aus, allein einen weiteren Spaziergang unternommen. Überreizt von der schwierigen und gefährlichen, eben jetzt eine höchste Behutsamkeit, Umsicht, Eindringlichkeit und Genauigkeit des Willens erfordernden Arbeit der Vormittagsstunden, hatte der Schriftsteller dem Fortschwingen des produzierenden Triebwerks in seinem Innern, jenem »motus animi continuus«, worin nach Cicero das Wesen der Beredsamkeit besteht, auch nach der Mittagsmahlzeit nicht Einhalt zu tun vermocht und den entlastenden Schlummer nicht gefunden, der ihm, bei zunehmender Abnutzbarkeit seiner Kräfte, einmal untertags so nötig war. So hatte er bald nach dem Tee das Freie gesucht, in der Hoffnung, daß Luft und Bewegung ihn wieder herstellen und ihm zu einem ersprießlichen Abend verhelfen würden.',
        zh: '古斯塔夫·阿申巴赫，或者如他五十岁寿辰以来官方正式登记的那样，古斯塔夫·冯·阿申巴赫，在[一九××年——那个一连数月向我们整座欧洲大陆摆出如此凶险面孔的年头]{#g-tv-01-01}——一个春日的午后，从他位于慕尼黑[摄政王街]{#g-tv-01-02}的寓所出发，独自一人作了一趟比平日更远的散步。整个上午，艰难而又凶险的写作——眼下正到了需要以极度的审慎、周密、穿透力与精准意志去驾驭的关头——使这位作家的神经绷得过紧；即便在午饭过后，他也未能叫自己内心深处那套创作机轮停止余波震荡，未能刹住西塞罗所谓构成雄辩本质的那种[「心灵的持续律动」]{#g-tv-01-03}，因而也未能睡上那场能替他卸下重负的午觉——随着精力日渐容易损耗，白日里小睡片刻本是他必不可少的调养。于是用过午后茶不久，他便走到户外去，指望新鲜空气与步行活动能使他恢复元气，助他度过一个富有成效的夜晚。',
        glosses: [
          {
            id: 'g-tv-01-01',
            anchor: '一九××年——那个一连数月向我们整座欧洲大陆摆出如此凶险面孔的年头',
            content:
              '暗指 **1911 年**。当年夏秋之际爆发第二次摩洛哥危机（阿加迪尔危机）：德意志帝国派遣「豹号」炮舰驶入摩洛哥阿加迪尔港，与法、英两国剑拔弩张，大战阴云笼罩欧洲数月之久。托马斯·曼于 1911 年夏动笔创作本篇，将这一危机感笼统投射为全年的时代背景。',
          },
          {
            id: 'g-tv-01-02',
            anchor: '摄政王街',
            content:
              '德语 **Prinzregentenstraße**，以巴伐利亚摄政王卢伊特波德命名，1891 年起辟建的慕尼黑宏伟林荫大道，自王宫花园南侧向东横跨伊萨尔河，两侧多豪宅、博物馆与剧院，系当时慕尼黑达官显贵与功成名就的文豪雅士聚居的高尚街区。',
          },
          {
            id: 'g-tv-01-03',
            anchor: '「心灵的持续律动」',
            content:
              '原文拉丁语 **motus animi continuus**。西塞罗现存著作中并无此四字原句，该短语实源自十九世纪德意志古典修辞学与哲学札记传统（可追溯至古罗马昆体良《演说术原理》及西塞罗《论演说家》对才思连绵运转的论述），托马斯·曼沿用当时习见的格言归属将其系于西塞罗名下。',
          },
        ],
      },
      {
        id: 'tv-01-p02',
        type: 'paragraph',
        num: '§ 02',
        original:
          'Es war Anfang Mai und, nach naßkalten Wochen, ein falscher Hochsommer eingefallen. Der Englische Garten, obgleich nur erst zart belaubt, war dumpfig wie im August und in der Nähe der Stadt voller Wagen und Spaziergänger gewesen. Beim Aumeister, wohin stillere und stillere Wege ihn geführt, hatte Aschenbach eine kleine Weile den volkstümlich belebten Wirtsgarten überblickt, an dessen Rande einige Droschken und Equipagen hielten, hatte von dort bei sinkender Sonne seinen Heimweg außerhalb des Parks über die offene Flur genommen und erwartete, da er sich müde fühlte und über Föhring Gewitter drohte, am Nördlichen Friedhof die Tram, die ihn in gerader Linie zur Stadt zurückbringen sollte. Zufällig fand er den Halteplatz und seine Umgebung von Menschen leer. Weder auf der gepflasterten Ungererstraße, deren Schienengeleise sich einsam gleißend gegen Schwabing erstreckten, noch auf der Föhringer Chaussee war ein Fuhrwerk zu sehen; hinter den Zäunen der Steinmetzereien, wo zu Kauf stehende Kreuze, Gedächtnistafeln und Monumente ein zweites, unbehaustes Gräberfeld bilden, regte sich nichts, und das byzantinische Bauwerk der Aussegnungshalle gegenüber lag schweigend im Abglanz des scheidenden Tages. Ihre Stirnseite, mit griechischen Kreuzen und hieratischen Schildereien in lichten Farben geschmückt, weist überdies symmetrisch angeordnete Inschriften in Goldlettern auf, ausgewählte, das jenseitige Leben betreffende Schriftworte wie etwa: »Sie gehen ein in die Wohnung Gottes« oder: »Das ewige Licht leuchte ihnen«; und der Wartende hatte während einiger Minuten eine ernste Zerstreuung darin gefunden, die Formeln abzulesen und sein geistiges Auge in ihrer durchscheinenden Mystik sich verlieren zu lassen, als er, aus seinen Träumereien zurückkehrend, im Portikus, oberhalb der beiden apokalyptischen Tiere, welche die Freitreppe bewachen, einen Mann bemerkte, dessen nicht ganz gewöhnliche Erscheinung seinen Gedanken eine völlig andere Richtung gab.',
        zh: '时值五月初，接连几个星期的阴冷潮湿过后，忽然闯入了一阵虚假的盛夏暑热。英国花园虽才刚刚抽出嫩叶，却已像八月里一般闷热难当，靠近市区的一带挤满了马车与游人。越往北走小径越是清幽，一路将阿申巴赫引到了奥迈斯特林苑酒肆；他在那里驻足片刻，扫视了一遍热闹非凡的大众露天啤酒花园——园边停着几辆出租马车与私人轿车——随后趁着夕阳西沉，走出公园，穿过开阔的原野踏上归途；由于感到疲乏，加之弗林上空雷雨欲来，他便来到[北部公墓]{#g-tv-01-04}站牌前，等候那班能沿直线将他送回城里的有轨电车。凑巧得很，车站及四周空无一人。无论是铁轨寂寞地闪着寒光直向施瓦宾延伸而去的铺石翁格尔街上，还是弗林公路上，都见不到一辆车马；几家石雕作坊的围栏后面，待售的十字架、纪念碑牌与墓石林立，俨然构成另一片无人安葬的空坟场，里面同样毫无动静；而马路对面那座拜占庭风格的殡仪告别厅，正静默地沐浴在残日的余晖里。告别厅正立面饰有希腊十字架与色彩明澈的庄严宗教壁画，此外还对称嵌着一行行烫金铭文，全是从经文中精选出来关乎彼岸永生的字句，诸如：「他们步入上帝的居所」，或是「愿永恒之光照耀他们」；候车的作家在几分钟里借逐字默读这些箴言获得了庄重的消遣，任凭心灵之眼沉浸在那澄明通透的神秘意境之中。就在他从遐想中回过神来之际，他忽然瞥见在对面柱廊下、在守卫露天石阶的两尊天启神兽上方，站着一个男人，此人颇不寻常的外貌顿时将他的思绪引向了截然不同的方向。',
        glosses: [
          {
            id: 'g-tv-01-04',
            anchor: '北部公墓',
            content:
              '慕尼黑**北部公墓**（Nordfriedhof），位于施瓦宾北端翁格尔街（Ungererstraße）东侧，1884 年启用，街西侧旧时聚集多家墓碑石雕铺。公墓正门中央矗立建筑师汉斯·格雷塞尔于 1896—1899 年建成的新拜占庭式**殡仪告别厅**（Aussegnungshalle），门廊饰有圣像壁画与安魂礼拜金字铭文（如拉丁安魂曲经句 **Lux perpetua luceat eis** 的德译「愿永恒之光照耀他们」），石阶两侧蹲踞着取材自《启示录》四活物的翼兽石雕。前文**英国花园**（Englischer Garten）为慕尼黑大型城市公园，北端设有传统林间啤酒园**奥迈斯特**（Aumeister），东邻伊萨尔河畔的**弗林**（Föhring）。',
          },
        ],
      },
      {
        id: 'tv-01-p03',
        type: 'paragraph',
        num: '§ 03',
        original:
          'Ob er nun aus dem Innern der Halle durch das bronzene Tor hervorgetreten oder von außen unversehens heran und hinauf gelangt war, blieb ungewiß. Aschenbach, ohne sich sonderlich in die Frage zu vertiefen, neigte zur ersteren Annahme. Mäßig hochgewachsen, mager, bartlos und auffallend stumpfnäsig, gehörte der Mann zum rothaarigen Typ und besaß dessen milchige und sommersprossige Haut. Offenbar war er durchaus nicht bajuwarischen Schlages: wie denn wenigstens der breit und gerade gerandete Basthut, der ihm den Kopf bedeckte, seinem Aussehen ein Gepräge des Fremdländischen und Weitherkommenden verlieh. Freilich trug er dazu den landesüblichen Rucksack um die Schultern geschnallt, einen gelblichen Gurtanzug aus Lodenstoff, wie es schien, einen grauen Wetterkragen über dem linken Unterarm, den er in die Weiche gestützt hielt, und in der Rechten einen mit eiserner Spitze versehenen Stock, welchen er schräg gegen den Boden stemmte und auf dessen Krücke er, bei gekreuzten Füßen, die Hüfte lehnte. Erhobenen Hauptes, so daß an seinem hager dem losen Sporthemd entwachsenden Halse der Adamsapfel stark und nackt hervortrat, blickte er mit farblosen, rot bewimperten Augen, zwischen denen, sonderbar genug zu seiner kurz aufgeworfenen Nase passend, zwei senkrechte, energische Furchen standen, scharf spähend ins Weite. So -- und vielleicht trug sein erhöhter und erhöhender Standort zu diesem Eindruck bei -- hatte seine Haltung etwas herrisch Überschauendes, Kühnes oder selbst Wildes; denn sei es, daß er, geblendet, gegen die untergehende Sonne grimassierte oder daß es sich um eine dauernde physiognomische Entstellung handelte: seine Lippen schienen zu kurz, sie waren völlig von den Zähnen zurückgezogen, dergestalt, daß diese, bis zum Zahnfleisch bloßgelegt, weiß und lang dazwischen hervorbleckten.',
        zh: '此人究竟是从告别厅内部推开青铜大门走出来的，还是从外面不知不觉走近并登上台阶去的，已无从断定。阿申巴赫并未在这个问题上多费心思，但直觉上更倾向于前一种猜测。那人中等身材，瘦削，没有胡须，塌鼻头格外显眼，属于红发人种类型，生着这一类型特有的乳白色雀斑皮肤。他显然绝非巴伐利亚本地人种：至少他头上戴的那顶宽平檐草编帽，便给他的外貌平添了一层异国远方来客的印记。不过他双肩倒背着本地习见的登山背包，身穿一套看着像是粗呢料的淡黄色束带猎装，叉在腰间的左前臂上搭着一件灰色防雨披肩，右手握一根包铁尖头的手杖，斜撑在地面上，双脚交叉而立，胯部斜倚在手杖弯柄上。他昂着头，从宽松运动衬衫领口伸出的瘦削脖颈上，喉结硕大而赤裸地凸现出来；一双长着红睫毛的无色浅眼珠锐利地凝视远方，两眉之间竖着两道刚劲的深纹，同他那只短短上翘的塌鼻子配在一起显得分外古怪。如此一来——或许他所站的那个居高临下、拔高身量的位置也加深了这一印象——他的姿态便透出一股傲慢俯视、剽悍不羁乃至野性的气派；因为也不知他是被落日晃了眼才迎光龇起脸来，还是天生便有这副五官畸相：他的嘴唇显得太短，整圈往后缩去，直露出牙龈，一排又白又长的牙齿便从唇间森然龇露出来。',
      },
      {
        id: 'tv-01-p04',
        type: 'paragraph',
        num: '§ 04',
        original:
          'Wohl möglich, daß Aschenbach es bei seiner halb zerstreuten, halb inquisitiven Musterung des Fremden an Rücksicht hatte fehlen lassen; denn plötzlich ward er gewahr, daß jener seinen Blick erwiderte und zwar so kriegerisch, so gerade ins Auge hinein, so offenkundig gesonnen, die Sache aufs Äußerste zu treiben und den Blick des andern zum Abzug zu zwingen, daß Aschenbach, peinlich berührt, sich abwandte und einen Gang die Zäune entlang begann, mit dem beiläufigen Entschluß, des Menschen nicht weiter achtzuhaben. Er hatte ihn in der nächsten Minute vergessen. Mochte nun aber das Wandererhafte in der Erscheinung des Fremden auf seine Einbildungskraft gewirkt haben oder sonst irgendein physischer oder seelischer Einfluß im Spiele sein: eine seltsame Ausweitung seines Innern ward ihm ganz überraschend bewußt, eine Art schweifender Unruhe, ein jugendlich durstiges Verlangen in die Ferne, ein Gefühl, so lebhaft, so neu oder doch so längst entwöhnt und verlernt, daß er, die Hände auf dem Rücken und den Blick am Boden, gefesselt stehen blieb, um die Empfindung auf Wesen und Ziel zu prüfen. Es war Reiselust, nichts weiter; aber wahrhaft als Anfall auftretend und ins Leidenschaftliche, ja bis zur Sinnestäuschung gesteigert. Er sah nämlich, als Beispiel gleichsam für alle Wunder und Schrecken der mannigfaltigen Erde, die seine Begierde sich auf einmal vorzustellen trachtete, -- sah wie mit leiblichem Auge eine ungeheuere Landschaft, ein tropisches Sumpfgebiet unter dickdunstigem Himmel, feucht, üppig und ungesund, eine von Menschen gemiedene Urweltwildnis aus Inseln, Morästen und Schlamm führenden Wasserarmen. Die flachen Eilande, deren Boden mit Blättern, so dick wie Hände, mit riesigen Farnen, mit fettem, gequollenem und abenteuerlich blühendem Pflanzenwerk überwuchert war, sandten haarige Palmenschäfte empor, und wunderlich ungestalte Bäume, deren Wurzeln dem Stamm entwuchsen und sich durch die Luft in den Boden, ins Wasser senkten, bildeten verworrene Waldungen. Auf der stockenden, grünschattig spiegelnden Flut schwammen, wie Schüsseln groß, milchweiße Blumen; Vögel von fremder Art, hochschultrig, mit unförmigen Schnäbeln, standen auf hohen Beinen im Seichten und blickten unbeweglich zur Seite, während durch ausgedehnte Schilffelder ein klapperndes Wetzen und Rauschen ging, wie durch Heere von Geharnischten; dem Schauenden war es, als hauchte der laue, mephitische Odem dieser geilen und untauglichen Öde ihn an, die in einem ungeheuerlichen Zustande von Werden oder Vergehen zu schweben schien, zwischen den knotigen Rohrstämmen eines Bambusdickichts glaubte er einen Augenblick die phosphoreszierenden Lichter des Tigers funkeln zu sehen -- und fühlte sein Herz pochen vor Entsetzen und rätselhaftem Verlangen. Dann wich das Gesicht; und mit einem Kopfschütteln nahm Aschenbach seine Promenade an den Zäunen der Grabsteinmetzereien wieder auf.',
        zh: '阿申巴赫这番半是漫不经心、半是刨根究底的打量，极可能有失礼貌；因为霎时间他发觉那陌生人正回盯着自己，而且目光如此好斗，如此直刺眼底，如此明目张胆地摆出决意要把对峙推向极点、非逼得对方收回目光不可的架势，弄得阿申巴赫好生尴尬，赶忙转开脸去，沿着石雕铺围栏踱起步来，随口打定主意不再理会此人。下一分钟他便把那人忘了。然而，也不知是陌生人身上那股行脚浪游者的气派触动了他的想象力，还是另有某种生理或心理上的诱因在暗中作祟：他猝不及防地感觉到自己内心深处豁然扩张开来，涌起一阵飘忽游荡的躁动，一股少年般焦渴地向往远方的冲动；这股感触如此鲜活，如此新奇，或者说早已生疏荒废了如此之久，以至于他双手背在身后，目光垂向地面，像被定身法定住一般停下脚步，细细审视这股冲动的本质与去向。那不过是远游的兴致罢了，别无其他；然而它竟真如急病发作一般猛然袭来，一步步激化为狂热的渴望，甚而至于生出了幻觉。他的欲望试图一举将大千世界的一切奇观与怖栗尽收眼底，而作为这一切的缩影，他竟仿佛亲眼看见了一片浩瀚可怖的风景：厚重瘴雾低垂的天空下，展开一片潮湿、丰茂而有毒疠之气的热带沼泽，一片人迹罕至、由沙洲、泥淖与挟泥浊流交织而成的洪荒蛮野。平浅的洲渚地面上，疯长着厚如手掌的阔叶、硕大无朋的蕨类，以及肥厚饱胀、花朵奇诡的丛莽，一株株毛茸茸的棕榈树干从中拔地而起；奇形怪状的树木从树干半腰生出气根，悬空垂入泥土与浊水之中，盘结成错综迷乱的丛林。凝滞不动、映着幽绿暗影的水面上，漂浮着大如汤盘的乳白花朵；高肩巨喙的异种水鸟支着细长高腿立在浅滩里，纹丝不动地侧目凝视，广袤的芦苇荡间则掠过一阵磕碰摩擦与沙沙喧响，宛如披甲大军擦身行进；观望幻象的人甚至觉得，这片悬浮在某种骇人的创生或腐朽状态之中、淫茂而又荒废无用的泽国，正将一股温吞恶臭的毒瘴气息喷到他脸上；在一丛竹林节节突起的主干缝隙间，有一瞬间他恍惚看见猛虎磷火般幽亮的双眼在闪烁——霎时间，恐惧与莫名的渴慕交织，震得他心头剧烈狂跳。随后幻象隐退；阿申巴赫摇了摇头，重新沿着墓碑石雕铺的围栏踱起步来。',
      },
      {
        id: 'tv-01-p05',
        type: 'paragraph',
        num: '§ 05',
        original:
          'Er hatte, zum mindesten seit ihm die Mittel zu Gebote gewesen wären, die Vorteile des Weltverkehrs beliebig zu genießen, das Reisen nicht anders denn als eine hygienische Maßregel betrachtet, die gegen Sinn und Neigung dann und wann hatte getroffen werden müssen. Zu beschäftigt mit den Aufgaben, welche sein Ich und die europäische Seele ihm stellten, zu belastet von der Verpflichtung zur Produktion, der Zerstreuung zu abgeneigt, um zum Liebhaber der bunten Außenwelt zu taugen, hatte er sich durchaus mit der Anschauung begnügt, die heute jedermann, ohne sich weit aus seinem Kreise zu rühren, von der Oberfläche der Erde gewinnen kann, und war niemals auch nur versucht gewesen, Europa zu verlassen. Zumal seit sein Leben sich langsam neigte, seit seine Künstlerfurcht, nicht fertig zu werden, -- diese Besorgnis, die Uhr möchte abgelaufen sein, bevor er das Seine getan und völlig sich selbst gegeben, nicht mehr als bloße Grille von der Hand zu weisen war, hatte sein äußeres Dasein sich fast ausschließlich auf die schöne Stadt, die ihm zur Heimat geworden, und auf den rauhen Landsitz beschränkt, den er sich im Gebirge errichtet und wo er die regnerischen Sommer verbrachte.',
        zh: '至少自从手头宽裕、足以随心所欲享受四通八达的世界交通之便以来，他向来只把旅行当作一种卫生保健措施，只是违背心意与性情、每隔一阵不得不采取的调养手段罢了。他的自我与欧洲精神交托给他的课题已令他应接不暇，创作的义务已令他负荷沉重，他对分心消遣更是深恶痛绝，断断做不来五彩斑斓外部世界的鉴赏玩家；对于地球表面的万千风貌，如今任何人无须迈出自己的生活圈子几步便能获知大概，他对此便已完全知足，从来连离开欧洲一步的念头都未曾动过。尤其是自从他的人生渐渐步入下坡，自从艺术家那种唯恐大功未竟的忧惧——唯恐在完成天职、将自我彻底倾注殆尽之前钟摆便已停摆的焦虑——再也无法当作无稽妄念一挥而去之后，他的外部生活便几乎完全局限于这座已成为他第二故乡的美丽城市，以及他在深山里自建、用来度过阴雨夏季的那座冷峻山庄之间了。',
      },
      {
        id: 'tv-01-p06',
        type: 'paragraph',
        num: '§ 06',
        original:
          'Auch wurde denn, was ihn da eben so spät und plötzlich angewandelt, sehr bald durch Vernunft und von jung auf geübte Selbstzucht gemäßigt und richtig gestellt. Er hatte beabsichtigt, das Werk, für welches er lebte, bis zu einem gewissen Punkte zu fördern, bevor er aufs Land übersiedelte, und der Gedanke einer Weltbummelei, die ihn auf Monate seiner Arbeit entführen würde, schien allzu locker und planwidrig, er durfte nicht ernstlich in Frage kommen. Und doch wußte er nur zu wohl, aus welchem Grunde die Anfechtung so unversehens hervorgegangen war. Fluchtdrang war sie, daß er es sich eingestand, diese Sehnsucht ins Ferne und Neue, diese Begierde nach Befreiung, Entbürdung und Vergessen, -- der Drang hinweg vom Werke, von der Alltagsstätte eines starren, kalten und leidenschaftlichen Dienstes. Zwar liebte er ihn und liebte auch fast schon den entnervenden, sich täglich erneuernden Kampf zwischen seinem zähen und stolzen, so oft erprobten Willen und dieser wachsenden Müdigkeit, von der niemand wissen und die das Produkt auf keine Weise, durch kein Anzeichen des Versagens und der Laßheit verraten durfte. Aber verständig schien es, den Bogen nicht zu überspannen und ein so lebhaft ausbrechendes Bedürfnis nicht eigensinnig zu ersticken. Er dachte an seine Arbeit, dachte an die Stelle, an der er sie auch heute wieder, wie gestern schon, hatte verlassen müssen und die weder geduldiger Pflege noch einem raschen Handstreich sich fügen zu wollen schien. Er prüfte sie aufs neue, versuchte die Hemmung zu durchbrechen oder aufzulösen und ließ mit einem Schauder des Widerwillens vom Angriff ab. Hier bot sich keine außerordentliche Schwierigkeit, sondern was ihn lähmte, waren die Skrupeln der Unlust, die sich als eine durch nichts mehr zu befriedigende Ungenügsamkeit darstellte. Ungenügsamkeit freilich hatte schon dem Jüngling als Wesen und innerste Natur des Talentes gegolten, und um ihretwillen hatte er das Gefühl gezügelt und erkältet, weil er wußte, daß es geneigt ist, sich mit einem fröhlichen Ungefähr und mit einer halben Vollkommenheit zu begnügen. Rächte sich nun also die geknechtete Empfindung, indem sie ihn verließ, indem sie seine Kunst fürder zu tragen und zu beflügeln sich weigerte und alle Lust, alles Entzücken an der Form und am Ausdruck mit sich hinwegnahm? Nicht, daß er Schlechtes herstellte: Dies wenigstens war der Vorteil seiner Jahre, daß er sich seiner Meisterschaft jeden Augenblick in Gelassenheit sicher fühlte. Aber er selbst, während die Nation sie ehrte, er ward ihrer nicht froh, und es schien ihm, als ermangle sein Werk jener Merkmale feurig spielender Laune, die, ein Erzeugnis der Freude, mehr als irgend ein innerer Gehalt, ein gewichtigerer Vorzug, die Freude der genießenden Welt bildeten. Er fürchtete sich vor dem Sommer auf dem Lande, allein in dem kleinen Hause mit der Magd, die ihm das Essen bereitete, und dem Diener, der es ihm auftrug; fürchtete sich vor den vertrauten Angesichten der Berggipfel und -wände, die wiederum seine unzufriedene Langsamkeit umstehen würden. Und so tat denn eine Einschaltung not, etwas Stegreifdasein, Tagdieberei, Fernluft und Zufuhr neuen Blutes, damit der Sommer erträglich und ergiebig werde. Reisen also, -- er war es zufrieden. Nicht gar weit, nicht gerade bis zu den Tigern. Eine Nacht im Schlafwagen und eine Siesta von drei, vier Wochen an irgend einem Allerweltsferienplatze im liebenswürdigen Süden...',
        zh: '方才在这迟暮之年猝然袭来的那股冲动，也很快便被理性与自幼磨炼出来的自律节制并校准过来。他原计划在迁往山间别墅之前，先把眼下这部为之倾注生命的著作推进到某一特定节点；若是漫游世界，一连几个月抛下工作不管，这念头未免太过散漫、太违背既定日程，断不可当真考虑。然而他心里再清楚不过，这股诱惑究竟是从哪条暗根里冷不防冒出来的。他不得不向自己坦白：这股对远方与新奇事物的渴慕，这股对解脱、卸担与忘却的贪求，实则是逃离的冲动——渴望逃离手头的作品，逃离这日复一日僵硬、冰冷而又狂热的苦役祭坛。诚然，他热爱这份苦役，甚至几乎已经爱上了那场耗神蚀骨、每天都要重新打响的拉锯战：一边是他那坚韧高傲、久经考验的意志，另一边则是日渐深重的疲惫——这份疲惫绝不能让任何外人知晓，更绝不能让写成问世的作品露出一丝一毫力不从心与松懈倦怠的破绽。不过，弓弦不宜绷得太满，对于如此强烈迸发出来的需求也不宜固执地强行扼杀，这似乎才合乎明智。他想起了手头的写作，想起了今天也和昨天一样不得不中途搁笔的那一段：面对那处关隘，无论是耐心细致的打磨，还是单刀直入的突袭，似乎都奈何它不得。他在脑海里重新审视那一段，试着冲破或化解那道阻滞，旋即打了个厌恶的寒颤，放弃了进攻。这里并没有什么非同寻常的技术难关，真正令他瘫痪的，是意兴索然所滋生出的百般挑剔，表现为一种无论如何再也无法满足的苛求。诚然，早在他青年时代，永不满足便已被他奉为才华的本质与最核心的天性；正是为了成全这份苛求，他才勒紧并冷却了自己的感情，因为他深知感情总爱得过且过，总爱满足于快活的粗枝大叶与半吊子的完美。那么，莫非如今这受尽奴役的感情开始报复了，索性弃他而去，拒绝继续托举他的艺术、拒绝为他的艺术插上翅膀，并把形式与表达的一切乐趣、一切销魂欢欣统统卷走了吗？倒不是说他写出了次品：无论何时都能从容笃定地把握住自己的大师水准，这至少是他这个年纪占有的优势。然而，当举国上下尊崇他的大师手笔时，他自己却从中得不到半点快乐；在他看来，自己的作品似乎唯独缺少了那种灵动炽热的逸兴神采——这种神采乃是欢愉的产物，比起任何深刻的内在思想、比起任何更沉甸甸的优点来，更能给欣赏作品的世人带来欢愉。一想到即将在乡间度过的夏天，他就心生畏惧：孤零零地待在那栋小山屋里，只有做饭的女仆和端菜的男仆作伴；他也畏惧那些熟稔已极的山峰与峭壁面孔，它们又将四面环伺着他那心怀不满的迟缓笔耕。既如此，眼下确乎需要插入一段间奏，来一点即兴生活、一点偷闲度日、一点远方的空气与新鲜血液的注入，好让即将到来的夏天变得可以忍受，也变得多产丰收。那就去旅行吧——他就此拿定了主意。不必走得太远，大可不必真跑到有老虎出没的地方去。坐一夜卧铺火车，到可爱的南国随便哪处大众度假胜地去歇上三四个星期的午觉……',
      },
      {
        id: 'tv-01-p07',
        type: 'paragraph',
        num: '§ 07',
        original:
          'So dachte er, während der Lärm der elektrischen Tram die Ungererstraße daher sich näherte, und einsteigend beschloß er, diesen Abend dem Studium von Karte und Kursbuch zu widmen. Auf der Plattform fiel ihm ein, nach dem Manne im Basthut, dem Genossen dieses immerhin folgereichen Aufenthaltes, Umschau zu halten. Doch wurde ihm dessen Verbleib nicht deutlich, da er weder an seinem vorherigen Standort, noch auf dem weiteren Halteplatz, noch auch im Wagen ausfindig zu machen war.',
        zh: '有轨电车的轰鸣声顺着翁格尔街由远及近，他心里便这样盘算着；踏上电车时，他已决定把今晚的时间用来研究地图和列车时刻表。站在车厢平台上，他忽然想起回头找一找那个戴草编帽的男人——毕竟正是这位同站候车的不速之客，促成了刚才这番影响深远的驻足。然而那人的去向却无从查考：无论是他原先站立的柱廊台阶上，还是站台远近四周，抑或电车车厢里，都已不见他的踪影。',
      },
    ],
  },
  {
    id: 'tv-s02',
    roman: 'II. II',
    titleOriginal: 'Der Tod in Venedig — Zweites Kapitel',
    titleZh: '威尼斯之死（第二章）',
    blocks: [
      {
        id: 'tv-02-p01',
        type: 'paragraph',
        num: '§ 01',
        original:
          'Der Autor der klaren und mächtigen Prosa-Epopöe vom Leben Friedrichs von Preußen; der geduldige Künstler, der in langem Fleiß den figurenreichen, so vielerlei Menschenschicksal im Schatten einer Idee versammelnden Romanteppich, »Maja« mit Namen, wob; der Schöpfer jener starken Erzählung, die »Ein Elender« überschrieben ist und einer ganzen dankbaren Jugend die Möglichkeit sittlicher Entschlossenheit jenseits der tiefsten Erkenntnis zeigte; der Verfasser endlich (und damit sind die Werke seiner Reifezeit kurz bezeichnet) der leidenschaftlichen Abhandlung über »Geist und Kunst«, deren ordnende Kraft und antithetische Beredsamkeit ernste Beurteiler vermochte, sie unmittelbar neben Schillers Raisonnement über naive und sentimentalische Dichtung zu stellen: Gustav Aschenbach also war zu L., einer Kreisstadt der Provinz Schlesien, als Sohn eines höheren Justizbeamten geboren. Seine Vorfahren waren Offiziere, Richter, Verwaltungsfunktionäre gewesen, Männer, die im Dienste des Königs, des Staates, ihr straffes, anständig karges Leben geführt hatten. Innigere Geistigkeit hatte sich einmal, in der Person eines Predigers, unter ihnen verkörpert; rascheres, sinnlicheres Blut war der Familie in der vorigen Generation durch die Mutter des Dichters, Tochter eines böhmischen Kapellmeisters, zugekommen. Von ihr stammten die Merkmale fremder Rasse in seinem Äußern. Die Vermählung dienstlich nüchterner Gewissenhaftigkeit mit dunkleren, feurigeren Impulsen ließ einen Künstler und diesen besonderen Künstler erstehen. Da sein ganzes Wesen auf Ruhm gestellt war, zeigte er sich, wenn nicht eigentlich früh reif, so doch, dank der Entschiedenheit und persönlichen Prägnanz seines Tonfalls früh für die Öffentlichkeit reif und geschickt. Beinahe noch Gymnasiast, besaß er einen Namen. Zehn Jahre später hatte er gelernt, von seinem Schreibtische aus zu repräsentieren, seinen Ruhm zu verwalten in einem Briefsatz, der kurz sein mußte (denn viele Ansprüche drängen auf den Erfolgreichen, den Vertrauenswürdigen ein), gütig und bedeutend zu sein. Der Vierziger hatte, ermattet von den Strapazen und Wechselfällen der eigentlichen Arbeit, alltäglich eine Post zu bewältigen, die Wertzeichen aus aller Herren Ländern trug.',
        zh: '撰写[普鲁士腓特烈大帝生平那部明晰雄浑的散文史诗]{#g-tv-02-01}的作者；经年累月勤勉不辍、将众多人物与万千人世命运收拢于同一理念投影之下而织就巨幅长篇小说挂毯《摩耶》的耐心艺术家；创作出那部刚健有力的中篇《一个卑劣者》、向整整一代满怀感激的青年昭示在最深沉的认识彼岸依然存在道德决断可能性的缔造者；最后（他成熟期的代表作大体便尽在于此了），还是那篇激情澎湃的论著《精神与艺术》的撰述人——该文统摄全局的条理与对仗铿锵的雄辩，曾令严肃的评论家将其直接与[席勒论朴素的诗与感伤的诗的思辨名篇]{#g-tv-02-02}并列齐观：这位古斯塔夫·阿申巴赫，出生于西里西亚省的一座县城 L 城，父亲是高级司法官员。他的历代先祖当过军官、法官、行政官吏，全是在效忠国王、效忠国家的公职生涯中度过紧绷自律、体面清廉一生的男子。更深挚的内省灵性曾有一度在家族某位牧师身上具象显现；而更急促、更富感官热力的血液，则是在上一代经由诗人的母亲——一位波希米亚乐队指挥的女儿——注入这个家族的。他外貌上那些异族血统的特征便源自母亲。公职人员清醒谨严的敬业良知，同更幽暗、更炽烈的冲动结合联姻，造就出了一位艺术家，而且恰恰造就出这样一位独特的艺术家。由于他的全部天性皆以盛名为指归，他虽算不得真正意义上的早熟，却凭着果断明快、极具个人烙印的文风语调，早早便具备了面向公众登场亮相的成熟与干练。几乎还在读文科中学的年纪，他便已小有名气。十年之后，他已经学会坐在书桌前履行名流仪范、打理自己的声望，学会在不得不简短的尺牍句式里（因为成功而可信赖的人总要应付四面八方涌来的诉求）写得既宽厚仁慈又语重心长。到了四十岁上，在每日被正式创作的艰辛与跌宕折磨得精疲力竭之余，他天天还得处理一大堆贴着世界各国邮票的来信。',
        glosses: [
          {
            id: 'g-tv-02-01',
            anchor: '普鲁士腓特烈大帝生平那部明晰雄浑的散文史诗',
            content:
              '托马斯·曼在此将自己 1905—1911 年间构思或搁置的四项写作计划移赠给笔下的阿申巴赫，令其在虚构中尽数完成：关于普鲁士国王腓特烈二世（腓特烈大帝，1712—1786）的历史长篇（曼搜集史料多年未竟，后仅写成 1915 年政论《腓特烈与大联盟》）；题为《**摩耶**》（**Maja**，梵语「幻象」，取自叔本华哲学「摩耶之幕」）的慕尼黑社交群像长篇；清算心理相对主义的中篇《**一个卑劣者**》（**Ein Elender**）；以及文化批评论著《**精神与艺术**》（**Geist und Kunst**，曼记下百余则札记后辍笔，部分论点化入《托尼奥·克勒格尔》与后期论文）。下文出生地西里西亚省「L 城」一般认为暗指利格尼茨（Liegnitz）。',
          },
          {
            id: 'g-tv-02-02',
            anchor: '席勒论朴素的诗与感伤的诗的思辨名篇',
            content:
              '指弗里德里希·席勒发表于 1795—1796 年的经典美学长文《论朴素的诗与感伤的诗》（**Über naive und sentimentalische Dichtung**）。席勒以高度对称的思辨文体区分两类创作形态：与自然浑然一体、凭直觉直接摹写感性世界的「朴素的诗」（如荷马、歌德），以及因现代反思意识与自然分裂、凭理念与精神意志去追寻失落自然的「感伤的诗」（如席勒本人）。',
          },
        ],
      },
      {
        id: 'tv-02-p02',
        type: 'paragraph',
        num: '§ 02',
        original:
          'Ebensoweit entfernt vom Banalen wie vom Exzentrischen, war sein Talent geschaffen, den Glauben des breiten Publikums und die bewundernde, fordernde Teilnahme der Wählerischen zugleich zu gewinnen. So, schon als Jüngling von allen Seiten auf die Leistung -- und zwar die außerordentliche -- verpflichtet, hatte er niemals den Müßiggang, niemals die Fahrlässigkeit der Jugend gekannt. Als er um sein fünfunddreißigstes Jahr in Wien erkrankte, äußerte ein feiner Beobachter über ihn in Gesellschaft: »Sehen Sie, Aschenbach hat von jeher nur so gelebt« -- und der Sprecher schloß die Finger seiner Linken fest zur Faust --; »niemals so« -- und er ließ die geöffnete Hand bequem von der Lehne des Sessels hängen. Das traf zu; und das Tapfer-Sittliche daran war, daß seine Natur von nichts weniger als robuster Verfassung und zur ständigen Anspannung nur berufen, nicht eigentlich geboren war.',
        zh: '他的才华既远离庸俗陈套，又远离怪僻偏激，天生便能同时赢得广大公众的信赖与挑剔行家们既赞叹又苛求的关注。因此，早从青年时代起，四面八方的期许便督促着他非拿出实绩——而且是非凡的实绩——不可，使他从未尝过青春的闲散，也从未尝过年轻人的漫不经心。大约三十五岁那年，他在维也纳生了一场病；社交场中一位眼光敏锐的观察家在谈起他时曾这样说：「诸位请看，阿申巴赫向来都只是这样活着」——说话人把左手五指紧紧攥成拳头——「从来没有这样过」——他又摊开手掌，懒洋洋地垂在扶手椅背上。这话一语中的；而其中尤为英勇、尤具道德气节的一点在于：他的体质绝非强健粗壮之躯，对于这种长年累月紧绷不懈的劳作，他也只是受使命感召去硬撑，并非天生便有这副铁打的筋骨。',
      },
      {
        id: 'tv-02-p03',
        type: 'paragraph',
        num: '§ 03',
        original:
          'Ärztliche Fürsorge hatte den Knaben vom Schulbesuch ausgeschlossen und auf häuslichen Unterricht gedrungen. Einzeln, ohne Kameradschaft war er aufgewachsen und hatte doch zeitig erkennen müssen, daß er einem Geschlecht angehörte, in dem nicht das Talent, wohl aber die physische Basis eine Seltenheit war, deren das Talent zu seiner Erfüllung bedarf, -- einem Geschlechte, das früh sein Bestes zu geben pflegt und in dem das Können es selten zu Jahren bringt. Aber sein Lieblingswort war »Durchhalten«, -- er sah in seinem Friedrich-Roman nichts anderes als die Apotheose dieses Befehlswortes, das ihm als der Inbegriff leitend-tätiger Tugend erschien. Auch wünschte er sehnlichst, alt zu werden, denn er hatte von jeher dafür gehalten, daß wahrhaft groß, umfassend, ja wahrhaft ehrenwert nur das Künstlertum zu nennen sei, dem es beschieden war, auf allen Stufen des Menschlichen charakteristisch fruchtbar zu sein.',
        zh: '少年时代，医生出于健康顾虑不许他进学校就读，坚持让他在家延师受教。他孤单一人、毫无同窗伙伴地长大成人，却又早早便不得不认清：自己所属的这一代人，罕见的并非才华，而是才华借以开花结果所必需的体魄根基——这一代人往往早年便倾尽精华，其创作能力极少能支撑到高龄晚岁。然而他最钟爱的座右铭偏偏是「挺住」——在他自己眼里，他那部腓特烈大帝长篇小说无非就是对这句军令式箴言的神化礼赞，而这句箴言正是积极刚健美德的最高凝缩。他也迫切渴望能够活到高寿，因为他向来主张：唯有蒙命运眷顾、能够在人生的每一个年龄阶段都结出各具本色硕果的艺术生涯，才配称得上真正伟大、渊博恢弘，也才配称得上真正可敬。',
      },
      {
        id: 'tv-02-p04',
        type: 'paragraph',
        num: '§ 04',
        original:
          'Da er also die Aufgaben, mit denen sein Talent ihn belud, auf zarten Schultern tragen und weit gehen wollte, so bedurfte er höchlich der Zucht, -- und Zucht war ja zum Glücke sein eingeborenes Erbteil von väterlicher Seite. Mit vierzig, mit fünfzig Jahren wie schon in einem Alter, wo andere verschwenden, schwärmen, die Ausführung großer Pläne getrost verschieben, begann er seinen Tag beizeiten mit Stürzen kalten Wassers über Brust und Rücken und brachte dann, ein Paar hoher Wachskerzen in silbernen Leuchtern zu Häupten des Manuskripts, die Kräfte, die er im Schlaf gesammelt, in zwei oder drei inbrünstig gewissenhaften Morgenstunden der Kunst zum Opfer dar. Es war verzeihlich, ja, es bedeutete recht eigentlich den Sieg seiner Moralität, wenn Unkundige die Maja-Welt oder die epischen Massen, in denen sich Friedrichs Heldenleben entrollte, für das Erzeugnis gedrungener Kraft und eines langen Atems hielten, während sie vielmehr in kleinen Tagewerken aus hundert Einzelinspirationen zur Größe emporgeschichtet und nur darum so durchaus und an jedem Punkte vortrefflich waren, weil ihr Schöpfer mit einer Willensdauer und Zähigkeit, derjenigen ähnlich, die seine Heimatprovinz eroberte, jahrelang unter der Spannung eines und desselben Werkes ausgehalten und an die eigentliche Herstellung ausschließlich seine stärksten und würdigsten Stunden gewandt hatte.',
        zh: '既然他要用柔弱的双肩挑起才华加诸自身的重担，并且立志要走得很远，他就极度需要自律——所幸自律正是他从父系血脉中与生俱来继承到的家传遗泽。无论到了四十岁、五十岁，还是早在旁人肆意挥霍、狂热空想、安心把宏大计划推迟到日后的青年时代，他每天都是黎明即起，先用一瓢瓢冷水冲淋胸膛与脊背，随后在稿纸上方点起插在银烛台里的一对高大蜡烛，将睡眠中积攒起来的精力，在两三个虔诚而一丝不苟的清晨钟头里作为祭品奉献给艺术。不知内情的外人若是把《摩耶》的恢弘大千世界，或者把铺展腓特烈英雄生平的史诗巨构，当成浑厚气力与绵长一口气的产物，那完全情有可原——甚至可以说，这恰恰标志着他道德意志的凯旋；殊不知这些巨著其实全靠日复一日的零星寸功、由成百上千次局部灵感一层层垒筑至巍峨高度的；它们之所以能处处精湛、无懈可击，纯粹是因为它们的缔造者怀着一股与当年征服他故乡省份相仿的持久意志与顽强韧性，一连数年顶着同一部作品的高压硬挺到底，并且只把自己精力最充沛、最庄严宝贵的时刻用于正式动笔写作。',
      },
      {
        id: 'tv-02-p05',
        type: 'paragraph',
        num: '§ 05',
        original:
          'Damit ein bedeutendes Geistesprodukt auf der Stelle eine breite und tiefe Wirkung zu üben vermöge, muß eine tiefe Verwandtschaft, ja Übereinstimmung zwischen dem persönlichen Schicksal seines Urhebers und dem allgemeinen des mitlebenden Geschlechtes bestehen. Die Menschen wissen nicht, warum sie einem Kunstwerk Ruhm bereiten. Weit entfernt von Kennerschaft, glauben sie hundert Vorzüge daran zu entdecken, um so viel Teilnahme zu rechtfertigen; aber der eigentliche Grund ihres Beifalls ist ein Unwägbares, ist Sympathie. Aschenbach hatte es einmal an wenig sichtbarer Stelle unmittelbar ausgesprochen, daß beinahe alles Große, was dastehe, als ein Trotzdem dastehe, trotz Kummer und Qual, Armut, Verlassenheit, Körperschwäche, Laster, Leidenschaft und tausend Hemmnissen zustande gekommen sei. Aber das war mehr als eine Bemerkung, es war eine Erfahrung, war geradezu die Formel seines Lebens und Ruhmes, der Schlüssel zu seinem Werk; und was Wunder also, wenn es auch der sittliche Charakter, die äußere Gebärde seiner eigentümlichsten Figuren war?',
        zh: '一部重大的精神作品若要当即产生广泛而深远的感召力，其创作者的个人命运与同时代人的普遍命运之间，就必须存在着深层的亲缘乃至契合。世人并不知道自己为什么会把盛名献给某一部艺术作品。他们远非内行鉴赏家，自以为在作品里发现了百般优点，好替自己如此热烈的倾倒找足理由；其实他们喝彩的真正根源乃是一种无从估量的东西，那就是同病相怜的共鸣。阿申巴赫曾在一处不甚显眼的文字里直截了当地道破：世间巍然屹立的一切伟大之物，几乎无一不是作为「尽管如此」而屹立起来的，无一不是顶着忧患与煎熬、贫困、孤寂、体弱、恶习、激情以及千百重阻碍硬生生造就出来的。这绝非一句随口点评，而是一条切身经验，简直就是他一生与盛名的公式、打开他全部作品的钥匙；既然如此，它同时也成为他笔下最独特人物群像的道德品格与外在姿态，又有什么可奇怪的呢？',
      },
      {
        id: 'tv-02-p06',
        type: 'paragraph',
        num: '§ 06',
        original:
          'Über den neuen, in mannigfach individuellen Erscheinungen wiederkehrenden Heldentyp, den dieser Schriftsteller bevorzugte, hatte schon frühzeitig ein kluger Zergliederer geschrieben: daß er die Konzeption »einer intellektuellen und jünglinghaften Männlichkeit« sei, »die in stolzer Scham die Zähne aufeinanderbeißt und ruhig dasteht, während ihr die Schwerter und Speere durch den Leib gehen«. Das war schön, geistreich und exakt, trotz seiner scheinbar allzu passivischen Prägung. Denn Haltung im Schicksal, Anmut in der Qual bedeutet nicht nur ein Dulden; sie ist eine aktive Leistung, ein positiver Triumph, und die Sebastian-Gestalt ist das schönste Sinnbild, wenn nicht der Kunst überhaupt, so doch gewiß der in Rede stehenden Kunst. Blickte man hinein in diese erzählte Welt, sah man die elegante Selbstbeherrschung, die bis zum letzten Augenblick eine innere Unterhöhlung, den biologischen Verfall vor den Augen der Welt verbirgt; die gelbe, sinnlich benachteiligte Häßlichkeit, die es vermag, ihre schwelende Brunst zur reinen Flamme zu entfachen, ja, sich zur Herrschaft im Reiche der Schönheit aufzuschwingen; die bleiche Ohnmacht, welche aus den glühenden Tiefen des Geistes die Kraft holt, ein ganzes übermütiges Volk zu Füßen des Kreuzes, zu ihren Füßen niederzuwerfen; die liebenswürdige Haltung im leeren und strengen Dienste der Form; das falsche, gefährliche Leben, die rasch entnervende Sehnsucht und Kunst des gebornen Betrügers: betrachtete man all dies Schicksal und wieviel gleichartiges noch, so konnte man zweifeln, ob es überhaupt einen anderen Heroismus gäbe, als denjenigen der Schwäche. Welches Heldentum aber jedenfalls wäre zeitgemäßer als dieses? Gustav Aschenbach war der Dichter all derer, die am Rande der Erschöpfung arbeiten, der Überbürdeten, schon Aufgeriebenen, sich noch Aufrechthaltenden, all dieser Moralisten der Leistung, die, schmächtig von Wuchs und spröde von Mitteln, durch Willensverzückung und kluge Verwaltung sich wenigstens eine Zeitlang die Wirkungen der Größe abgewinnen. Ihrer sind viele, sie sind die Helden des Zeitalters. Und sie alle erkannten sich wieder in seinem Werk, sie fanden sich bestätigt, erhoben, besungen darin, sie wußten ihm Dank, sie verkündeten seinen Namen.',
        zh: '对于这位作家格外偏爱、以千姿百态的个体面貌在他笔下反复重现的那种新型英雄典型，很早便有一位明慧的剖析家评论道：那是一种「智性而富于少年气的男子气概」构想，「怀着高傲的羞耻心紧咬牙关，在刀剑与长矛刺穿躯体之际依旧镇定自若地伫立不动」。这段评语尽管表面看来似乎失之消极被动，却写得优美、机智而精准。因为在厄运中保持仪态、在苦痛中保持优雅，绝不仅仅是消极忍受；它本身就是一种积极的成就、一场正面的凯旋，而[圣塞巴斯蒂安的形象]{#g-tv-02-03}即便算不得一切艺术最美的象征，也无疑是眼下所论这种艺术最美的象征。倘若探身望进他所讲述的那个文学世界，人们便会看到：有直到最后一刻仍在世人眼前将内在掏空与生理衰败掩藏得滴水不漏的优雅自制；有蜡黄干瘪、感官天赋匮乏的丑陋之躯，竟能将体内闷燃的欲火煽成纯净的烈焰，一跃登临美之王国的统治宝座；有苍白无力的孱弱者，从精神炽热的深渊中汲取伟力，迫使一整个骄狂不可一世的民众匍匐在十字架脚下、匍匐在**它自己的**脚下；有在空洞而严苛的形式苦役中依然保持的温雅风度；还有天生骗子那种虚假凶险的人生，以及迅速耗尽心神的渴慕与伪装技艺。把所有这一类命运以及许许多多同出一辙的遭际放在一起端详，人们简直要怀疑：除了弱者的英雄主义之外，世上是否还另有一种英雄主义？退一步说，无论如何，还有哪一种英雄气概比这一种更切合当今时代呢？古斯塔夫·阿申巴赫正是一切在精疲力竭边缘苦干之人的诗人，是那些负荷过重、已被磨垮却仍强撑着挺立不倒之人的诗人，是所有那些重实绩的道德主义者的诗人——他们身材瘦小，禀赋单薄，却凭着意志的迷狂与精明的精力调度，至少在一段时期内硬从自己身上榨出了宏伟气象的效果。这样的人为数众多，他们正是这个时代的英雄。而他们所有人都在他的作品里认出了自己，发现自己得到了印证、升华与歌颂；他们对他心怀感激，四处传扬他的名字。',
        glosses: [
          {
            id: 'g-tv-02-03',
            anchor: '圣塞巴斯蒂安的形象',
            content:
              '**圣塞巴斯蒂安**（Sanctus Sebastianus），公元三世纪末罗马皇帝戴克里先迫害基督徒期间殉道的近卫军军官，传其因信仰暴露被缚于柱上乱箭贯身而神色泰然（后奇迹生还，终被杖击殉道）。自文艺复兴时期曼特尼亚、波提切利、索多玛至十九世纪末象征主义艺术，其遍体插箭却宁静俊美的青年立像一直是受难与优雅克己并存的经典母题。同段随后列举的五类人物形象，亦逐一对应托马斯·曼本人已写成或构思中的作品（如《布登勃洛克一家》的托马斯·布登勃洛克、《佛罗伦萨》中的萨伏那洛拉、《王室殿下》的克劳斯·海因里希亲王，以及刚刚开篇的《骗子菲利克斯·克鲁尔的自白》）。',
          },
        ],
      },
      {
        id: 'tv-02-p07',
        type: 'paragraph',
        num: '§ 07',
        original:
          'Er war jung und roh gewesen mit der Zeit und, schlecht beraten von ihr, war er öffentlich gestrauchelt, hatte Mißgriffe getan, sich bloßgestellt, Verstöße gegen Takt und Besonnenheit begangen in Wort und Werk. Aber er hatte die Würde gewonnen, nach welcher, wie er behauptete, jedem großen Talente ein natürlicher Drang und Stachel eingeboren ist, ja, man kann sagen, daß seine ganze Entwicklung ein bewußter und trotziger, alle Hemmungen des Zweifels und der Ironie zurücklassender Aufstieg zur Würde gewesen war.',
        zh: '他当年也曾随时代风气一道年轻青涩过，受时代风气误导，他也曾当众失足跌跤，出过败笔，出过丑，在言论与作品中犯过有失分寸和审慎的过错。但他终究赢得了尊严——照他自己的论断，每一种伟大的才华骨子里都生就一股追求尊严的天然冲动与芒刺；甚至可以说，他的整个成长历程，就是一场自觉而倔强的、将怀疑与反讽的一切羁绊统统甩在身后的向尊严攀登之路。',
      },
      {
        id: 'tv-02-p08',
        type: 'paragraph',
        num: '§ 08',
        original:
          'Lebendige, geistig unverbindliche Greifbarkeit der Gestaltung bildet das Ergötzen der bürgerlichen Massen, aber leidenschaftlich unbedingte Jugend wird nur durch das Problematische gefesselt: und Aschenbach war problematisch, war unbedingt gewesen wie nur irgendein Jüngling. Er hatte dem Geiste gefrönt, mit der Erkenntnis Raubbau getrieben, Saatfrucht vermahlen, Geheimnisse preisgegeben, das Talent verdächtigt, die Kunst verraten, -- ja, während seine Bildwerke die gläubig Genießenden unterhielten, erhoben, belebten, hatte er, der jugendliche Künstler, die Zwanzigjährigen durch seine Zynismen über das fragwürdige Wesen der Kunst, des Künstlertums selbst in Atem gehalten.',
        zh: '鲜活逼真、在思想上不给人强加负担的具象塑造，最投合市民大众的娱乐口味；但狂热而绝对的青年人，却只会被疑难重重的问题意识所吸引：而阿申巴赫早年同任何热血青年一样，也曾满腹疑难、偏执绝对到了极点。他曾一味沉溺于智性，对认识竭泽而渔，把留作播种的谷种也拿去磨成面粉，泄露行业隐秘，质疑才华的清白，背叛艺术的体面——可不是吗，当年他一方面用栩栩如生的艺术形象使虔诚欣赏的读者得到消遣、升华与振奋，另一方面，作为青年艺术家的他，又凭着对艺术与艺术家本身可疑底细的犬儒式冷嘲热讽，引得二十来岁的年轻一代屏息倾倒。',
      },
      {
        id: 'tv-02-p09',
        type: 'paragraph',
        num: '§ 09',
        original:
          'Aber es scheint, daß gegen nichts ein edler und tüchtiger Geist sich rascher, sich gründlicher abstumpft als gegen den scharfen und bitteren Reiz der Erkenntnis; und gewiß ist, daß die schwermütig gewissenhafteste Gründlichkeit des Jünglings Seichtheit bedeutet im Vergleich mit dem tiefen Entschlusse des Meister gewordenen Mannes, das Wissen zu leugnen, es abzulehnen, erhobenen Hauptes darüber hinwegzusehen, sofern es den Willen, die Tat, das Gefühl und selbst die Leidenschaft im Geringsten zu lähmen, zu entmutigen, zu entwürdigen geeignet ist. Wie wäre die berühmte Erzählung vom »Elenden« wohl anders zu deuten denn als Ausbruch des Ekels gegen den unanständigen Psychologismus der Zeit, verkörpert in der Figur jenes weichen und albernen Halbschurken, der sich ein Schicksal erschleicht, indem er sein Weib, aus Ohnmacht, aus Lasterhaftigkeit, aus ethischer Velleität, in die Arme eines Unbärtigen treibt und aus Tiefe Nichtswürdigkeiten begehen zu dürfen glaubt? Die Wucht des Wortes, mit welchem hier das Verworfene verworfen wurde, verkündete die Abkehr von allem moralischen Zweifelsinn, von jeder Sympathie mit dem Abgrund, die Absage an die Laxheit des Mitleidssatzes, daß alles verstehen alles verzeihen heiße, und was sich hier vorbereitete, ja schon vollzog, war jenes »Wunder der wiedergeborenen Unbefangenheit«, auf welches ein wenig später in einem der Dialoge des Autors ausdrücklich und nicht ohne geheimnisvolle Betonung die Rede kam. Seltsame Zusammenhänge! War es eine geistige Folge dieser »Wiedergeburt«, dieser neuen Würde und Strenge, daß man um dieselbe Zeit ein fast übermäßiges Erstarken seines Schönheitssinnes beobachtete, jene adelige Reinheit, Einfachheit und Ebenmäßigkeit der Formgebung, welche seinen Produkten fortan ein so sinnfälliges, ja gewolltes Gepräge der Meisterlichkeit und Klassizität verlieh? Aber moralische Entschlossenheit jenseits des Wissens, der auflösenden und hemmenden Erkenntnis, -- bedeutet sie nicht wiederum eine Vereinfachung, eine sittliche Vereinfältigung der Welt und der Seele und also auch ein Erstarken zum Bösen, Verbotenen, zum sittlich Unmöglichen? Und hat Form nicht zweierlei Gesicht? Ist sie nicht sittlich und unsittlich zugleich, -- sittlich als Ergebnis und Ausdruck der Zucht, unsittlich aber und selbst widersittlich, sofern sie von Natur eine moralische Gleichgültigkeit in sich schließt, ja, wesentlich bestrebt ist, das Moralische unter ihr stolzes und unumschränktes Szepter zu beugen?',
        zh: '然而，一颗高贵而刚健的心灵，似乎对任何事物的麻木与厌倦，都没有像对认识那辛辣苦涩的刺激来得那样迅速、那样彻底；而且可以肯定的是，青年人那种最忧郁、最较真的刨根究底，倘若同业已跻身大师之列的成熟男子那份深沉决断相比，实在只能算作肤浅——那份决断便是：只要知识有一丝一毫可能麻痹意志、行动、感情乃至激情，使之泄气或蒙羞，就毅然否定知识、拒斥知识，昂首阔步地对它视若无睹。那部著名中篇《一个卑劣者》，除了诠释为对当今时代不成体统的心理分析癖的一次厌恶大爆发之外，还能作何解释呢？篇中那个软弱愚蠢的半吊子恶棍，出于无能、出于堕落习气、出于半真半假的伦理空想，竟把自己的妻子推入一个嘴上无毛的少年怀中，借此替自己骗取一桩悲剧命运，还自以为凭着灵魂深刻就有权干出卑鄙无耻的勾当。作者在此以雷霆万钧的笔力唾弃了这可唾弃之物，宣告自己彻底告别一切道德怀疑论、告别对深渊的一切同情，毅然唾弃「理解一切便是宽恕一切」那句宽纵软弱的滥情格言；而在这里酝酿并业已实现的，正是作者稍后在某篇对话录里郑重其事、不无神秘意味地专门谈及的那个「重获天真的奇迹」。多么奇异的内在关联！差不多就在同一时期，人们观察到他的唯美感受力几乎过度地强盛起来，观察到他造型上那种高贵的纯净、简朴与匀称，从此赋予他的作品如此鲜明夺目乃至刻意追求的大师气派与古典风范——这莫非正是那场「重生」、那份新获的尊严与严峻在精神上结出的硕果？可是，跨越在知识彼岸、跨越在消解一切又束缚手脚的认识彼岸的道德决断——它反过来岂不也意味着对世界与灵魂的简化、意味着道德上的化繁为简，从而也意味着走向罪恶、走向禁忌、走向道德上决不可行之事的力量同样随之壮大了吗？再说，形式本身不也长着两副面孔吗？它岂不是既合乎道德又不合乎道德——作为自律的结晶与表现，它是道德的；可就其天性本就包藏着对道德的漠然无动于衷、甚至骨子里总想把道德屈服在自己高傲而专制的权杖之下而言，它岂不又是不道德乃至反道德的吗？',
      },
      {
        id: 'tv-02-p10',
        type: 'paragraph',
        num: '§ 10',
        original:
          'Wie dem auch sei! Eine Entwicklung ist ein Schicksal; und wie sollte nicht diejenige anders verlaufen, die von der Teilnahme, dem Massenzutrauen einer weiten Öffentlichkeit begleitet wird, als jene, die sich ohne den Glanz und die Verbindlichkeiten des Ruhmes vollzieht? Nur ewiges Zigeunertum findet es langweilig und ist zu spotten geneigt, wenn ein großes Talent dem libertinischen Puppenstande entwächst, die Würde des Geistes ausdrucksvoll wahrzunehmen sich gewöhnt und die Hofsitten einer Einsamkeit annimmt, die voll unberatener, hart selbständiger Leiden und Kämpfe war und es zu Macht und Ehren unter den Menschen brachte. Wieviel Spiel, Trotz, Genuß ist übrigens in der Selbstgestaltung des Talentes! Etwas Amtlich-Erzieherisches trat mit der Zeit in Gustav Aschenbachs Vorführungen ein, sein Stil entriet in späteren Jahren der unmittelbaren Kühnheiten, der subtilen und neuen Abschattungen, er wandelte sich ins Mustergültig-Feststehende, Geschliffen-Herkömmliche, Erhaltende, Formelle, selbst Formelhafte, und wie die Überlieferung es von Ludwig dem Vierzehnten wissen will, so verbannte der Alternde aus seiner Sprachweise jedes gemeine Wort: Damals geschah es, daß die Unterrichtsbehörde ausgewählte Seiten von ihm in die vorgeschriebenen Schullesebücher übernahm. Es war ihm innerlich gemäß, und er lehnte nicht ab, als ein deutscher Fürst, soeben zum Throne gelangt, dem Dichter des »Friedrich« zu seinem fünfzigsten Geburtstag den persönlichen Adel verlieh.',
        zh: '不管怎么说吧！一段成长历程便是一桩宿命；一条始终伴随广大公众热切关注与大众信赖的发展道路，同另一条既无盛名光环、又无盛名责任束缚的道路相比，轨迹又怎么可能相同呢？当一种伟大的才华蜕去放浪不羁的蛹壳，习惯于庄重体面地担当起精神的尊严，并采纳一种孤高境界的宫廷礼仪——这种孤高曾饱经无人指点、独自硬撑的苦难与搏斗，终而在人世间赢得了权势与尊荣——唯有永远长不大的波希米亚浪子才会觉得这沉闷乏味，才爱对此冷嘲热讽。更何况，在才华的自我塑形之中，本就包含着多少游戏的兴味、倔强的傲骨与自得其乐啊！随着岁月推移，古斯塔夫·阿申巴赫的文风亮相渐渐添上了几分官方教化的气度；到了晚近几年，他的文体摒弃了单刀直入的险奇大胆与微妙新颖的色彩层次，转向典范定型、圆熟传统、守成持重、端庄严谨乃至程式化的风格；正如传闻中[路易十四]{#g-tv-02-04}所行的那样，步入暮年的他从自己的遣词造句中放逐了一切鄙俗字眼：就在这一时期，教育当局将他的精选篇章收入了钦定学校语文课本。当德意志某邦一位刚刚即位的君主在《腓特烈》作者五十寿辰之际册封他终身贵族头衔时，他觉得这与自己的内在身份颇相契合，便坦然受封，并未推辞。',
        glosses: [
          {
            id: 'g-tv-02-04',
            anchor: '路易十四',
            content:
              '十七世纪法兰西古典主义文坛掌故：法国国王路易十四（1638—1715）及其治下的法兰西学术院与宫廷修辞学家（如沃日拉、布瓦洛）推行严格的「雅正语体」规范，将一切市井粗俗字眼（mot bas）逐出宫廷谈吐与高级文学体裁。至于段末「刚刚即位的德意志某邦君主」，其现实原型常被联系到爱好新艺术与现代戏剧的黑森和莱茵大公恩斯特·路德维希（1892 年即位）。',
          },
        ],
      },
      {
        id: 'tv-02-p11',
        type: 'paragraph',
        num: '§ 11',
        original:
          'Nach einigen Jahren der Unruhe, einigen Versuchsaufenthalten da und dort wählte er frühzeitig München zum dauernden Wohnsitz und lebte dort in bürgerlichem Ehrenstande, wie er dem Geiste in besonderen Einzelfällen zuteil wird. Die Ehe, die er in noch jugendlichem Alter mit einem Mädchen aus gelehrter Familie eingegangen, wurde nach kurzer Glücksfrist durch den Tod getrennt. Eine Tochter, schon Gattin, war ihm geblieben. Einen Sohn hatte er nie besessen.',
        zh: '早年历经几载漂泊不定、在几处地方试住之后，他很早便选定慕尼黑作为长久定居之所，在那里过着精神界人士唯在极少数特例中方能享有的体面尊荣的市民生活。他在尚属年轻时与书香门第的一位女子结成婚姻，度过一段短暂的幸福岁月后便因妻子早逝而阴阳两隔。膝下留有一女，如今业已出嫁。他从未有过儿子。',
      },
      {
        id: 'tv-02-p12',
        type: 'paragraph',
        num: '§ 12',
        original:
          'Gustav von Aschenbach war ein wenig unter Mittelgröße, brünett, rasiert. Sein Kopf erschien ein wenig zu groß im Verhältnis zu der fast zierlichen Gestalt. Sein rückwärts gebürstetes Haar, am Scheitel gelichtet, an den Schläfen sehr voll und stark ergraut, umrahmte eine hohe, zerklüftete und gleichsam narbige Stirn. Der Bügel einer Goldbrille mit randlosen Gläsern schnitt in die Wurzel der gedrungenen, edel gebogenen Nase ein. Der Mund war groß, oft schlaff, oft plötzlich schmal und gespannt; die Wangenpartie mager und gefurcht, das wohlausgebildete Kinn weich gespalten. Bedeutende Schicksale schienen über dies meist leidend seitwärts geneigte Haupt hinweggegangen zu sein, und doch war die Kunst es gewesen, die hier jene physiognomische Durchbildung übernommen hatte, welche sonst das Werk eines schweren, bewegten Lebens ist. Hinter dieser Stirn waren die blitzenden Repliken des Gesprächs zwischen Voltaire und dem Könige über den Krieg geboren; diese Augen, müde und tief durch die Gläser blickend, hatten das blutige Inferno der Lazarette des Siebenjährigen Krieges gesehen. Auch persönlich genommen ist ja die Kunst ein erhöhtes Leben. Sie beglückt tiefer, sie verzehrt rascher. Sie gräbt in das Antlitz ihres Dieners die Spuren imaginärer und geistiger Abenteuer, und sie erzeugt, selbst bei klösterlicher Stille des äußeren Daseins, auf die Dauer eine Verwöhntheit, Überfeinerung, Müdigkeit und Neugier der Nerven, wie ein Leben voll ausschweifendster Leidenschaften und Genüsse sie kaum hervorzubringen vermag.',
        zh: '[古斯塔夫·冯·阿申巴赫身材略低于中等个头，肤色微黑，胡须刮得精光]{#g-tv-02-05}。与几乎显得纤小的身躯相比，他的头颅看起来略微偏大了一些。向后梳拢的头发在头顶已渐稀疏，两鬓却十分浓密且大半斑白，环衬着宽广、沟壑纵横、宛如留有累累伤疤的前额。一副无框金丝眼镜的鼻梁架深深嵌进敦实而线条高贵的鹰钩鼻根部。嘴很大，时常松弛下垂，时而又猛地抿紧变窄；两颊清癯多纹，发育饱满的下巴正中有一道柔和的浅窝。这颗多半带着受难神情向一侧微倾的头颅，看着仿佛经历过惊涛骇浪般的重大命运洗礼；然而在这里承担起通常唯有艰辛动荡的人生方能雕凿出的面相刻画之功的，其实却是艺术。伏尔泰与普鲁士国王论战时那些电光石火的机锋妙语，便诞生在这片前额后面；透过镜片疲惫而深邃地凝望着的这双眼睛，曾亲眼目睹过七年战争野战医院里血肉横飞的人间地狱。哪怕单就艺术家个人而言，艺术也本就是一种高浓度的生命。它赐予的幸福更深沉，它对生命的消耗也更迅猛。它在自己仆役的面庞上刻下种种想象与精神历险的印痕；即便外在日常生活保持着修道院般的寂静，天长日久之后，它依然会在神经里滋生出一种娇贵、过度纤敏、倦怠与猎奇的饥渴——那是纵情声色、极尽狂热享乐的一生都未必催生得出来的。',
        glosses: [
          {
            id: 'g-tv-02-05',
            anchor: '古斯塔夫·冯·阿申巴赫身材略低于中等个头，肤色微黑，胡须刮得精光',
            content:
              '据托马斯·曼 1921 年致画家沃尔夫冈·博恩的书信自述，阿申巴赫的名讳「古斯塔夫」与整段外貌刻画（瘦小身躯配偏大头颅、后梳发式、嵌鼻无框金丝眼镜、清癯多纹的面颊与时松时紧的大嘴），直接摹写自奥地利作曲家兼指挥家**古斯塔夫·马勒**（Gustav Mahler，1860—1911）。曼于 1910 年 9 月在慕尼黑观摩马勒《第八交响曲》首演并与其结识，视之为当代最崇高刚毅的艺术家人格化身；1911 年 5 月 18 日马勒病逝消息传抵曼旅居的伊斯特拉与威尼斯，遂促使其将马勒的形貌气质融入主人公身上。',
          },
        ],
      },
    ],
  },
  {
    id: 'tv-s03',
    roman: 'II. III',
    titleOriginal: 'Der Tod in Venedig — Drittes Kapitel',
    titleZh: '威尼斯之死（第三章）',
    blocks: [
      {
        id: 'tv-03-p01',
        type: 'paragraph',
        num: '§ 01',
        original:
          'Mehrere Geschäfte weltlicher und literarischer Natur hielten den Reiselustigen noch etwa zwei Wochen nach jenem Spaziergang in München zurück. Er gab endlich Auftrag, sein Landhaus binnen vier Wochen zum Einzuge instandzusetzen und reiste an einem Tage zwischen Mitte und Ende des Mai mit dem Nachtzuge nach Triest, wo er nur vierundzwanzig Stunden verweilte und sich am nächstfolgenden Morgen nach Pola einschiffte. Was er suchte, war das Fremdartige und Bezuglose, welches jedoch rasch zu erreichen wäre, und so nahm er Aufenthalt auf einer seit einigen Jahren gerühmten Insel der Adria, unfern der istrischen Küste gelegen, mit farbig zerlumptem, in wildfremden Lauten redendem Landvolk und schön zerrissenen Klippenpartien dort, wo das Meer offen war. Allein Regen und schwere Luft, eine kleinweltliche, geschlossen österreichische Hotelgesellschaft und der Mangel jenes ruhevoll innigen Verhältnisses zum Meere, das nur ein sanfter, sandiger Strand gewährt, verdrossen ihn, ließen ihn nicht das Bewußtsein gewinnen, den Ort seiner Bestimmung getroffen zu haben; ein Zug seines Innern, ihm war noch nicht deutlich, wohin, beunruhigte ihn, er studierte Schiffsverbindungen, er blickte suchend umher, und auf einmal, zugleich überraschend und selbstverständlich, stand ihm sein Ziel vor Augen. Wenn man über Nacht das Unvergleichliche, das märchenhaft Abweichende zu erreichen wünschte, wohin ging man? Aber das war klar. Was sollte er hier? Er war fehlgegangen. Dorthin hatte er reisen wollen. Er säumte nicht, den irrigen Aufenthalt zu kündigen. Anderthalb Wochen nach seiner Ankunft auf der Insel trug ein geschwindes Motorboot ihn und sein Gepäck in dunstiger Frühe über die Wasser in den Kriegshafen zurück, und er ging dort nur an Land, um sogleich über einen Brettersteg das feuchte Verdeck eines Schiffes zu beschreiten, das unter Dampf zur Fahrt nach Venedig lag.',
        zh: '那趟散步过后，几桩世俗事务与文坛杂务又把这位动了远游兴致的人在慕尼黑绊留了大约两个星期。他终于吩咐下去，让仆役在四周之内把他的山间别墅收拾停当以备入住，随后在五月中旬至月底之间的某一天搭夜车前往的里雅斯特，在那里只逗留了二十四小时，次日清晨便登船驶往[波拉]{#g-tv-03-01}。他所要寻觅的，是既能迅速抵达、又充满异域风情且与日常瓜葛毫无牵连的去处；因此他在距伊斯特拉海岸不远、近几年声名鹊起的一座亚得里亚海小岛上安顿下来——岛上乡民衣衫褴褛而色彩斑斓，操着全然陌生的乡音，面向外海的一侧耸立着嶙峋壮美的悬崖礁岸。无奈阴雨连绵，空气沉闷，旅馆里尽是些眼界狭隘、自成一统的奥地利住客，加上此地缺少唯有平缓沙滩方能赐予的那种与大海安详亲昵的接触，在在令他意兴索然，总觉得自己尚未找对命定的归宿；心底有一股引力——究竟引向何方他自己也尚未分明——搅得他坐立不安，他便翻查轮船航班表，四下寻觅打量，冷不防之间，既出人意表又理所当然地，真正的目的地豁然浮现在他眼前。倘若一个人想在一夜之间抵达举世无双、如童话般迥异于凡俗的境地，他该上哪儿去呢？那还不一清二楚吗。他待在这儿干什么？他走错地方了。他原本想去的就是那里。他毫不迟疑地退掉了这处找错了的寓所。登岛一个半星期之后，在一个薄雾迷蒙的清晨，一艘快捷的汽艇载着他和行李越过海面返回那座军港；他在那里登岸，也只是为了立刻踏过跳板，走上一艘早已升火待发、即将开往威尼斯的轮船潮湿的甲板。',
        glosses: [
          {
            id: 'g-tv-03-01',
            anchor: '波拉',
            content:
              '德语与意大利语作 **Pola**（今克罗地亚普拉 Pula），位于伊斯特拉半岛南端，1850 年代起为奥匈帝国海军总部与核心军港（前句**的里雅斯特** Triest 则为奥匈帝国头号商港）。文中距海岸不远的度假海岛原型为波拉西北近海的**布里俄尼群岛**（Brioni，今布里尤尼群岛）；1911 年 5 月中旬托马斯·曼偕妻先赴该岛休养十日，旋因阴雨及旅馆环境乏味，由波拉改乘轮船赴威尼斯。',
          },
        ],
      },
      {
        id: 'tv-03-p02',
        type: 'paragraph',
        num: '§ 02',
        original:
          'Es war ein betagtes Fahrzeug italienischer Nationalität, veraltet, rußig und düster. In einer höhlenartigen, künstlich erleuchteten Koje des inneren Raumes, wohin Aschenbach sofort nach Betreten des Schiffes von einem buckligen und unreinlichen Matrosen mit grinsender Höflichkeit genötigt wurde, saß hinter einem Tische, den Hut schief in der Stirn und einen Zigarettenstummel im Mundwinkel, ein ziegenbärtiger Mann von der Physiognomie eines altmodischen Zirkusdirektors, der mit grimassenhaft leichtem Geschäftsgebaren die Personalien der Reisenden aufnahm und ihnen die Fahrscheine ausstellte. »Nach Venedig!« wiederholte er Aschenbachs Ansuchen, indem er den Arm reckte und die Feder in den breiigen Restinhalt eines schräg geneigten Tintenfasses stieß. »Nach Venedig erster Klasse! Sie sind bedient, mein Herr!« Und er schrieb große Krähenfüße, streute aus einer Büchse blauen Sand auf die Schrift, ließ ihn in eine tönerne Schale ablaufen, faltete das Papier mit gelben und knochigen Fingern und schrieb aufs neue. »Ein glücklich gewähltes Reiseziel!« schwatzte er unterdessen. »Ah, Venedig! Eine herrliche Stadt! Eine Stadt von unwiderstehlicher Anziehungskraft für den Gebildeten, ihrer Geschichte sowohl wie ihrer gegenwärtigen Reize wegen!« Die glatte Raschheit seiner Bewegungen und das leere Gerede, womit er sie begleitete, hatten etwas Betäubendes und Ablenkendes, etwa als besorgte er, der Reisende möchte in seinem Entschluß, nach Venedig zu fahren, noch wankend werden. Er kassierte eilig und ließ mit Croupiergewandtheit den Differenzbetrag auf den fleckigen Tuchbezug des Tisches fallen. »Gute Unterhaltung, mein Herr!« sagte er mit schauspielerischer Verbeugung. »Es ist mir eine Ehre, Sie zu befördern... Meine Herren!« rief er sogleich mit erhobenem Arm und tat, als sei das Geschäft im flottesten Gange, obgleich niemand mehr da war, der nach Abfertigung verlangt hätte. Aschenbach kehrte auf das Verdeck zurück.',
        zh: '这是一艘上了年头的意大利籍客轮，陈旧过时，煤烟熏黑，阴暗沉闷。阿申巴赫刚一登船，一名肮脏邋遢的驼背水手便满脸堆着谄笑将他礼貌地让进内舱一间洞穴般点着灯火的小舱房里；桌子后面坐着一个留山羊胡的男人，帽子歪扣在额角，嘴角叼着半截烟蒂，长着一副老式马戏团团长的面相，正挤眉弄眼、熟极而流地登记旅客身份并开具船票。「去威尼斯！」他重复了一遍阿申巴赫的要求，一面伸长胳膊，把钢笔狠狠捅进一只歪斜墨水瓶底黏糊糊的残墨里，「去威尼斯，头等舱！马上为您办妥，先生！」他挥笔写下一行行鸦爪般的大字，从一只小盒里往字迹上撒了一层吸墨蓝沙，再把沙子倾进一只陶碟里，用蜡黄而骨节嶙峋的手指把票纸折好，又提笔写了起来。「您选的目的地真是高明极了！」他一面写一面喋喋不休地搭讪，「啊，威尼斯！一座壮丽辉煌的城市！不论论历史底蕴还是论眼下的迷人风情，对有教养的人士都具有不可抗拒的魅力！」他手底下油滑麻利的动作，配上嘴里这番空洞套话，透出一股令人晕眩分神的劲头，活像是生怕这位旅客临时变卦、动摇了前往威尼斯的决心似的。他急匆匆收了钱，以赌场庄家般的娴熟手法把找零哗啦洒在污迹斑斑的桌绒布上。「祝您旅途愉快，先生！」他像戏子般夸张地一鞠躬，「能为您效劳实乃鄙人的荣幸……下一位，诸位先生！」他随即高举手臂大声吆喝，装出生意兴隆、应接不暇的架势，其实跟前早已没有一个等候买票的旅客了。阿申巴赫转身回到了甲板上。',
      },
      {
        id: 'tv-03-p03',
        type: 'paragraph',
        num: '§ 03',
        original:
          'Einen Arm auf die Brüstung gelehnt, betrachtete er das müßige Volk, das, der Abfahrt des Schiffes beizuwohnen, am Quai lungerte, und die Passagiere an Bord. Diejenigen der zweiten Klasse kauerten, Männer und Weiber, auf dem Vorderdeck, indem sie Kisten und Bündel als Sitze benutzten. Eine Gruppe junger Leute bildete die Reisegesellschaft des ersten Verdecks, Polenser Handelsgehülfen, wie es schien, die sich in angeregter Laune zu einem Ausflug nach Italien vereinigt hatten. Sie machten nicht wenig Aufhebens von sich und ihrem Unternehmen, schwatzten, lachten, genossen selbstgefällig das eigene Gebärdenspiel und riefen den Kameraden, die, Portefeuilles unterm Arm, in Geschäften die Hafenstraße entlang gingen und den Feiernden mit dem Stöckchen drohten, über das Geländer gebeugt, zungengeläufige Spottreden nach. Einer, in hellgelbem, übermodisch geschnittenem Sommeranzug, roter Krawatte und kühn aufgebogenem Panama, tat sich mit krähender Stimme an Aufgeräumtheit vor allen andern hervor. Kaum aber hatte Aschenbach ihn genauer ins Auge gefaßt, als er mit einer Art von Entsetzen erkannte, daß der Jüngling falsch war. Er war alt, man konnte nicht zweifeln. Runzeln umgaben ihm Augen und Mund. Das matte Karmesin der Wangen war Schminke, das braune Haar unter dem farbig umwundenen Strohhut Perücke, sein Hals verfallen und sehnig, sein aufgesetztes Schnurrbärtchen und die Fliege am Kinn gefärbt, sein gelbes und vollzähliges Gebiß, das er lachend zeigte, ein billiger Ersatz, und seine Hände, mit Siegelringen an beiden Zeigefingern, waren die eines Greises. Schauerlich angemutet sah Aschenbach ihm und seiner Gemeinschaft mit den Freunden zu. Wußten, bemerkten sie nicht, daß er alt war, daß er zu Unrecht ihre stutzerhafte und bunte Kleidung trug, zu Unrecht einen der Ihren spielte? Selbstverständlich und gewohnheitsmäßig, wie es schien, duldeten sie ihn in ihrer Mitte, behandelten ihn als ihresgleichen, erwiderten ohne Abscheu seine neckischen Rippenstöße. Wie ging das zu? Aschenbach bedeckte seine Stirn mit der Hand und schloß die Augen, die heiß waren, da er zu wenig geschlafen hatte. Ihm war, als lasse nicht alles sich ganz gewöhnlich an, als beginne eine träumerische Entfremdung, eine Entstellung der Welt ins Sonderbare um sich zu greifen, der vielleicht Einhalt zu tun wäre, wenn er sein Gesicht ein wenig verdunkelte und aufs neue um sich schaute. In diesem Augenblick jedoch berührte ihn das Gefühl des Schwimmens, und mit unvernünftigem Erschrecken aufsehend, gewahrte er, daß der schwere und düstere Körper des Schiffes sich langsam vom gemauerten Ufer löste. Zollweise, unter dem Vorwärts- und Rückwärtsarbeiten der Maschine, verbreitete sich der Streifen schmutzig schillernden Wassers zwischen Quai und Schiffswand, und nach schwerfälligen Manövern kehrte der Dampfer seinen Bugspriet dem offenen Meere zu. Aschenbach ging nach der Steuerbordseite hinüber, wo der Bucklige ihm einen Liegestuhl aufgeschlagen hatte und ein Steward in fleckigem Frack nach seinen Befehlen fragte.',
        zh: '他单臂倚着船栏，打量着码头上闲逛看热闹送船的闲人，也打量着船上的乘客。二等舱的男女旅客拿箱笼包袱当坐具，蹲坐在前甲板上。头等舱甲板上的旅伴是一伙年轻人，看样子是波拉当地商号的店员，正兴高采烈地结伴去意大利郊游。他们对自己这趟出游好不张扬，大声说笑，洋洋得意地自我欣赏着夸张的手势身段，还探身船栏外，冲着那些腋下夹着公文夹、顺着海港大街奔走办事并挥动小手杖吓唬这群休假伙伴的同事们，连珠炮似地抛去俏皮挖苦话。其中有一个人身穿剪裁花哨过头的浅黄色夏装，系着红领带，头戴帽檐神气上翘的巴拿马草帽，扯着公鸡打鸣般的尖嗓门，在众人当中显得格外兴致勃勃。然而阿申巴赫才稍微定睛细看，便不无惊骇地看穿：这个青年是个冒牌货。他是个老头子，毫无疑问。眼角与嘴唇四周布满皱纹。两颊暗淡的胭脂红是涂上去的脂粉，缠着彩带的草帽底下那一头棕发是假发，脖颈干瘪起筋，唇上粘的小八字胡与下巴上的山羊胡茬全是染黑的，大笑时露出的一口齐全黄牙是廉价假牙，而两手食指上都戴着印章戒指的那双手，分明是一双老朽枯手。阿申巴赫毛骨悚然地望着他，望着他同那伙青年称兄道弟的场面。难道他们竟不知道、竟没看出来他已经老朽不堪，没看出来他根本不配穿他们那种花哨纨绔的衣裳、根本不配冒充他们的同辈吗？看样子，他们竟习以为常、理所当然地容忍他混在自己中间，拿他当同龄伙伴看待，毫不嫌恶地回敬他打情骂俏般捅过来的肘击。这究竟是怎么一回事？阿申巴赫抬手捂住额头，闭上因睡眠不足而发烫的双眼。他隐约觉得眼前的一切似乎有些不大寻常，仿佛某种如梦似幻的疏离感、某种将世界扭曲成怪诞模样的力量正开始四下蔓延；也许只要先遮住眼睛歇上一歇，再重新睁眼环顾四周，便能遏止住这种怪异感。可就在这一刹那，一阵浮荡漂移的感觉触动了他；他莫名惊恐地抬起眼来，发觉轮船沉重阴暗的船身正缓缓脱离石砌码头。随着轮机一进一退地运转，岸壁与船舷之间那道泛着污浊油光的水带一寸寸拓宽；经过一番笨重的调头操作，轮船终于把船首斜桅对准了开阔的外海。阿申巴赫走到右舷那边，驼背水手已替他支好一张躺椅，一名身穿污迹燕尾服的船舱侍者正躬身听候他的吩咐。',
      },
      {
        id: 'tv-03-p04',
        type: 'paragraph',
        num: '§ 04',
        original:
          'Der Himmel war grau, der Wind feucht; Hafen und Inseln waren zurückgeblieben, und rasch verlor sich aus dem dunstigen Gesichtskreise alles Land. Flocken von Kohlenstaub gingen, gedunsen von Nässe, auf das gewaschene Deck nieder, das nicht trocknen wollte. Schon nach einer Stunde spannte man ein Segeldach aus, da es zu regnen begann.',
        zh: '天空灰蒙蒙的，海风潮湿；海港与群岛都已抛在身后，水雾迷茫的视野里很快便不见了陆地的踪影。吸饱了水汽而发胀的煤烟碎屑纷纷扬扬落在冲洗过却总也干不了的甲板上。开船才一个钟头，天便下起雨来，船员们张起了帆布顶篷。',
      },
      {
        id: 'tv-03-p05',
        type: 'paragraph',
        num: '§ 05',
        original:
          'In seinen Mantel geschlossen, ein Buch im Schoße, ruhte der Reisende, und die Stunden verrannen ihm unversehens. Es hatte zu regnen aufgehört; man entfernte das leinene Dach. Der Horizont war vollkommen. Unter der breiten Kuppel des Himmels dehnte sich rings die ungeheure Scheibe des öden Meeres; aber im leeren, ungegliederten Raume fehlt unserem Sinn auch das Maß der Zeit, und wir dämmern im Ungemessenen. Schattenhaft sonderbare Gestalten, der greise Geck, der Ziegenbart aus dem Schiffsinnern, gingen mit unbestimmten Gebärden, mit verwirrten Traumworten durch den Geist des Ruhenden, und er schlief ein.',
        zh: '旅人裹紧大衣，膝头搁着一本书，静静歇息着，不知不觉间几个钟头便流逝过去。雨停了，亚麻帆布篷也拆了下去。海平线浑圆完整地环绕四周。宽广的苍穹圆顶之下，荒寂大海那硕大无朋的圆盘向四面八方铺展；而在空旷无垠、毫无区划的空间里，我们的感官也随之失去了时间的尺度，迷迷糊糊沉浸于浩渺无度之中。几个影影绰绰的古怪身影——那个老朽的花花公子，那个内舱里的山羊胡子——打着模棱两可的手势，吐着错乱迷离的梦呓，从歇息者的脑海中掠过，他便沉沉睡去了。',
      },
      {
        id: 'tv-03-p06',
        type: 'paragraph',
        num: '§ 06',
        original:
          'Um Mittag nötigte man ihn hinab, damit er in dem korridorartigen Speisesaal, auf den die Türen der Schlafkojen mündeten, zu Häupten eines langen Tisches, an dessen unterem Ende die Handelsgehülfen, einschließlich des Alten, seit zehn Uhr mit dem munteren Kapitän pokulierten, die bestellte Mahlzeit nähme. Sie war armselig, und er beendete sie rasch. Es trieb ihn ins Freie, nach dem Himmel zu sehen: ob er denn nicht über Venedig sich erhellen wollte.',
        zh: '正午时分，侍者请他下舱用预订的午餐。那间走廊似的狭长餐厅两侧尽是一扇扇卧舱房门；他坐在长桌首座，而在长桌末座那边，那伙商号店员连同那个老头儿在内，打从十点钟起便一直在同快活的船长举杯痛饮。饭菜粗劣寒酸，他匆匆吃完便起了身。一股冲动驱使他回到露天甲板上，去看看天空：看威尼斯上空的天色究竟肯不肯放晴。',
      },
      {
        id: 'tv-03-p07',
        type: 'paragraph',
        num: '§ 07',
        original:
          'Er hatte nicht anders gedacht, als daß dies geschehen müsse, denn stets hatte die Stadt ihn im Glanze empfangen. Aber Himmel und Meer blieben trüb und bleiern, zeitweilig ging neblichter Regen nieder, und er fand sich darein, auf dem Wasserwege ein anderes Venedig zu erreichen, als er, zu Lande sich nähernd, je angetroffen hatte. Er stand am Fockmast, den Blick im Weiten, das Land erwartend. Er gedachte des schwermütig-enthusiastischen Dichters, dem vormals die Kuppeln und Glockentürme seines Traumes aus diesen Fluten gestiegen waren, er wiederholte im Stillen einiges von dem, was damals an Ehrfurcht, Glück und Trauer zu maßvollem Gesange geworden, und von schon gestalteter Empfindung mühelos bewegt, prüfte er sein ernstes und müdes Herz, ob eine erneuernde Begeisterung und Verwirrung, ein spätes Abenteuer des Gefühles dem fahrenden Müßiggänger vielleicht noch vorbehalten sein könne.',
        zh: '他原本笃定天色非放晴不可，因为以往每一次造访，那座城市总是在灿烂辉光中迎接他的。然而天空与大海依旧阴沉如铅，还不时飘下一阵迷蒙雾雨，他也只好随遇而安，准备从水路去迎接一座与他往年由陆路抵达时截然不同的威尼斯。他站在前桅旁，极目远眺，盼望陆地浮现。他想起了[昔日那位忧郁而狂热的诗人]{#g-tv-03-02}——当年那人梦魂萦绕的座座圆顶与钟楼，正是从这片波涛间冉冉升起的；他在心底默诵起当年将敬畏、幸福与哀愁熔铸为节制谨严诗篇的几行名句，毫不费力地被前人业已赋形的感情所触动，一面审视自己这颗严肃而疲惫的心，暗自叩问：对于他这个漂泊偷闲的旅人来说，命运是否还可能为他留着一场焕发新生的狂热与迷乱、一场迟暮之年的情感历险。',
        glosses: [
          {
            id: 'g-tv-03-02',
            anchor: '昔日那位忧郁而狂热的诗人',
            content:
              '指德国诗人**奥古斯特·冯·普拉滕**（August Graf von Platen，1796—1835）。普拉滕于 1824 年秋由水路初抵威尼斯，写下古典格律严谨的组诗《威尼斯十四行诗》（**Sonette aus Venedig**，1825），开篇即咏叹自海波中浮现出梦中威尼斯圆顶与钟塔时的敬畏与哀愁。托马斯·曼后来在 1930 年专论普拉滕的演讲中亦将其奉为追求至美形式而承受孤寂爱恋的先驱。',
          },
        ],
      },
      {
        id: 'tv-03-p08',
        type: 'paragraph',
        num: '§ 08',
        original:
          'Da tauchte zur Rechten die flache Küste auf, Fischerboote belebten das Meer, die Bäderinsel erschien, der Dampfer ließ sie zur Linken, glitt verlangsamten Ganges durch den schmalen Port, der nach ihr benannt ist, und auf der Lagune, angesichts bunt armseliger Behausungen hielt er ganz, da die Barke des Sanitätsdienstes erwartet werden mußte.',
        zh: '就在这时，右侧浮现出平缓的海岸线，点点渔船使海面顿时热闹起来；海滨浴场所在的狭长岛屿出现了，轮船将它留在左舷，放慢航速滑过以该岛命名的狭窄海口；驶入潟湖后，面对岸上五颜六色而又破败寒酸的民居，轮船彻底停了下来，因为按规矩必须在此等候港务卫生署的检疫小艇。',
      },
      {
        id: 'tv-03-p09',
        type: 'paragraph',
        num: '§ 09',
        original:
          'Eine Stunde verging, bis sie erschien. Man war angekommen und war es nicht; man hatte keine Eile und fühlte sich doch von Ungeduld getrieben. Die jungen Polenser, patriotisch angezogen auch wohl von den militärischen Hornsignalen, die aus der Gegend der öffentlichen Gärten her über das Wasser klangen, waren auf Deck gekommen, und, vom Asti begeistert, brachten sie Lebehochs auf die drüben exerzierenden Bersaglieri aus. Aber widerlich war es zu sehen, in welchen Zustand den aufgestutzten Greisen seine falsche Gemeinschaft mit der Jugend gebracht hatte. Sein altes Hirn hatte dem Weine nicht wie die jugendlich rüstigen Stand zu halten vermocht, er war kläglich betrunken. Verblödeten Blicks, eine Zigarette zwischen den zitternden Fingern, schwankte er, mühsam das Gleichgewicht haltend, auf der Stelle, vom Rausche vorwärts und rückwärts gezogen. Da er beim ersten Schritte gefallen wäre, getraute er sich nicht vom Fleck, doch zeigte er einen jammervollen Übermut, hielt jeden, der sich ihm näherte, am Knopfe fest, lallte, zwinkerte, kicherte, hob seinen beringten, runzeligen Zeigefinger zu alberner Neckerei und leckte auf abscheulich zweideutige Art mit der Zungenspitze die Mundwinkel. Aschenbach sah ihm mit finsteren Brauen zu, und wiederum kam ein Gefühl von Benommenheit ihn an, so, als zeige die Welt eine leichte, doch nicht zu hemmende Neigung, sich ins Sonderbare und Fratzenhafte zu entstellen; ein Gefühl, dem nachzuhängen freilich die Umstände ihn abhielten, da eben die stampfende Tätigkeit der Maschine aufs neue begann und das Schiff seine so nah dem Ziel unterbrochene Fahrt durch den Kanal von San Marco wieder aufnahm. So sah er ihn denn wieder, den erstaunlichsten Landungsplatz, jene blendende Komposition phantastischen Bauwerks, welche die Republik den ehrfürchtigen Blicken nahender Seefahrer entgegenstellte: die leichte Herrlichkeit des Palastes und die Seufzerbrücke, die Säulen mit Löw\' und Heiligem am Ufer, die prunkend vortretende Flanke des Märchentempels, den Durchblick auf Torweg und Riesenuhr, und anschauend bedachte er, daß zu Lande, auf dem Bahnhof in Venedig anlangen, einen Palast durch eine Hintertür betreten heiße, und daß man nicht anders als wie nun er, als zu Schiffe, als über das hohe Meer die unwahrscheinlichste der Städte erreichen sollte.',
        zh: '足足等了一个钟头，检疫艇才露面。明明已经到了，却又不算到；本没有什么急事要赶，心里却偏偏焦躁难耐。那群波拉青年多半也是受了从公共花园方向越过水面传来的嘹亮军号声感召，爱国热情大发，纷纷涌上甲板，借着阿斯蒂起泡甜酒的酒兴，冲着对岸正在操练的[神射手步兵团]{#g-tv-03-03}高呼万岁。然而令人作呕的是，那个乔装打扮的老头儿为了勉强跟青年人混在一起，竟落得一副丑态百出的下场。他那颗衰老的脑袋哪能像身强力壮的小伙子那样经得起酒力，早已醉得一塌糊涂。他目光呆滞，颤抖的指间夹着一支香烟，被酒劲扯得前仰后合，好不容易才勉强稳住身子站在原地打晃。他心里明白迈出一步准会摔倒，便一步也不敢挪窝，嘴上却还带着可怜巴巴的轻狂劲儿，谁走近他跟前就一把揪住谁的衣扣，大着舌头嘟囔、挤眼、傻笑，举起那根戴戒指的皱缩食指作傻里傻气的调戏状，还用舌尖以一种恶心而暧昧下流的方式舔着两边嘴角。阿申巴赫紧锁双眉望着他，一阵昏沉恍惚的感觉再度袭上心头，仿佛整个世界正显露出一种轻微却无法遏止的倾向，一步步扭曲成古怪荒诞的鬼脸；不过眼下的情势不容他久久沉溺于这种感触，因为轮机重又砰砰运转起来，轮船在距终点咫尺之遥处中断的航程再度接续，径直驶入圣马可水道。就这样，他又一次望见了这处举世最令人叹为观止的登岸码头，望见了昔日威尼斯共和国呈现给满怀敬畏驶近水城的航海者眼前那组眩目奇幻的建筑群像：[总督宫轻盈的华美与叹息桥，岸边顶着飞狮与圣徒的双柱]{#g-tv-03-04}，童话圣殿富丽堂皇探出的侧翼，以及深处拱门通道与巨型钟楼的透视远景；凝望之间，他暗自思忖：坐火车由陆路在威尼斯火车站下车，简直无异于从后门钻进一座王宫；要抵达这座世间最不可思议的城市，断断不该走别的路，而只该像他此刻这样，乘船渡越茫茫大海而来。',
        glosses: [
          {
            id: 'g-tv-03-03',
            anchor: '神射手步兵团',
            content:
              '意大利语 **Bersaglieri**，1836 年创立的意大利精锐轻步兵部队，以宽檐黑礼帽右侧垂饰墨绿色松鸡尾羽、全程快步小跑行进及嘹亮军号齐奏著称，系意大利复兴统一运动的象征。来自奥匈帝国军港波拉的年轻店员多系心向「未收复的意大利」（Italia irredenta）民族主义思潮的意裔青年，故饮着意大利阿斯蒂（Asti）起泡酒向意军欢呼致敬。',
          },
          {
            id: 'g-tv-03-04',
            anchor: '总督宫轻盈的华美与叹息桥，岸边顶着飞狮与圣徒的双柱',
            content:
              '自圣马可水道眺望威尼斯小广场（Piazzetta）的经典海路门户景观：临水右侧为镂空尖拱廊托起的威尼斯哥特式建筑杰作**总督宫**（Palazzo Ducale）及连接宫旁监狱的巴洛克石廊桥**叹息桥**（Ponte dei Sospiri）；驳岸前沿耸立两根十二世纪立起的花岗岩巨柱，分别顶立威尼斯守护者圣马可飞狮青铜像与早期守护圣徒圣狄奥多西屠龙石像；广场内侧探出拜占庭镶金圆顶教堂**圣马可大教堂**侧翼，纵深尽头则是十五世纪末落成的**圣马可钟塔**（Torre dell\'Orologio），底层辟有高敞拱门通道，上方镶嵌蓝金天文巨钟。',
          },
        ],
      },
      {
        id: 'tv-03-p10',
        type: 'paragraph',
        num: '§ 10',
        original:
          'Die Maschine stoppte, Gondeln drängten herzu, die Fallreepstreppe ward herabgelassen, Zollbeamte stiegen an Bord und walteten obenhin ihres Amtes; die Ausschiffung konnte beginnen. Aschenbach gab zu verstehen, daß er eine Gondel wünsche, die ihn und sein Gepäck zur Station jener kleinen Dampfer bringen solle, welche zwischen der Stadt und dem Lido verkehren; denn er gedachte am Meere Wohnung zu nehmen. Man billigt sein Vorhaben, man schreit seinen Wunsch zur Wasserfläche hinab, wo die Gondelführer im Dialekt mit einander zanken. Er ist noch gehindert, hinabzusteigen, sein Koffer hindert ihn, der eben mit Mühsal die leiterartige Treppe hinunter gezerrt und geschleppt wird. So sieht er sich minutenlang außerstande, den Zudringlichkeiten des schauderhaften Alten zu entkommen, den die Trunkenheit dunkel antreibt, dem Fremden Abschiedshonneurs zu machen. »Wir wünschen den glücklichsten Aufenthalt«, meckert er unter Kratzfüßen. »Man empfiehlt sich geneigter Erinnerung! Au revoir, excusez und bon jour, Euer Exzellenz!« Sein Mund wässert, er drückt die Augen ein, er leckt die Mundwinkel, und die gefärbte Bartfliege an seiner Greisenlippe sträubt sich empor. »Unsere Komplimente«, lallt er, zwei Fingerspitzen am Munde, »unsere Komplimente dem Liebchen, dem allerliebsten, dem schönsten Liebchen...« Und plötzlich fällt ihm das falsche Obergebiß vom Kiefer auf die Unterlippe. Aschenbach konnte entweichen. »Dem Liebchen, dem feinen Liebchen«, hörte er in girrenden, hohlen und behinderten Lauten in seinem Rücken, während er, am Strickgeländer sich haltend, die Fallreepstreppe hinabklomm.',
        zh: '轮机停转，一艘艘贡多拉争先恐后拢上前来，舷梯放了下去，海关官员登船敷衍了事地例行查验一番；旅客可以下船了。阿申巴赫向船员示意，他想雇一艘贡多拉，载他和行李前往往返于市区与[丽都岛]{#g-tv-03-05}之间的小火轮码头，因为他打算在面朝外海的海滨下榻。船员点头赞同，扯开嗓子朝水面上用方言吵成一团的贡多拉船夫们喊话。他一时还下不去，他的大衣箱挡住了去路，水手们正费尽吃奶的力气把大箱子顺着梯子似的陡峭舷梯往下拖拽。结果好几分钟里，他竟无处躲避那个可怕老头儿的死缠烂打——老头儿受醉意迷迷糊糊驱使，非要向这位陌生贵客行一番送别大礼不可。「我们恭祝您在此度过最幸福的时光，」他一面滑稽地退脚行礼，一面发出山羊般的颤音，「还望大人日后多多垂念！Au revoir，excusez，外加 bon jour，阁下！」他嘴角淌着涎水，挤眯着双眼，舌头直舔嘴角，干瘪老唇下那撮染黑的山羊胡茬直翘起来。「代我们问好，」他用两根指尖按着嘴唇作飞吻状，大着舌头咕哝道，「代我们向小甜心问好，向最最可爱、最最俊俏的小甜心问好……」冷不防，他的上排假牙从牙床上脱落下来，掉在了下嘴唇上。阿申巴赫总算得以脱身。他抓着绳索扶手顺舷梯往下攀爬时，身后还传来一阵咕咕作响、空洞漏风的含糊嘟囔声：「向小甜心、向标致的小甜心问好……」',
        glosses: [
          {
            id: 'g-tv-03-05',
            anchor: '丽都岛',
            content:
              '意大利语 **Lido di Venezia**，横亘于威尼斯潟湖与亚得里亚海之间的狭长沙洲岛，东岸拥有平缓沙滩，二十世纪初为欧洲名流云集的豪华海滨疗养胜地。下文阿申巴赫入住的「海滨浴场大饭店」（Bäder-Hotel）即岛上 1900 年开业的旗舰酒店 **Grand Hôtel des Bains**（托马斯·曼 1911 年春即下榻该店）；海滨大道南端的**埃克塞尔西奥饭店**（Hotel Excelsior）为同一酒店公司于 1908 年新建的巨型度假饭店；往返本岛与丽都的公共交通小火轮则通称**水上巴士**（Vaporetto）。',
          },
        ],
      },
      {
        id: 'tv-03-p11',
        type: 'paragraph',
        num: '§ 11',
        original:
          'Wer hätte nicht einen flüchtigen Schauder, eine geheime Scheu und Beklommenheit zu bekämpfen gehabt, wenn es zum ersten Male oder nach langer Entwöhnung galt, eine venezianische Gondel zu besteigen? Das seltsame Fahrzeug, aus balladesken Zeiten ganz unverändert überkommen und so eigentümlich schwarz, wie sonst unter allen Dingen nur Särge sind, es erinnert an lautlose und verbrecherische Abenteuer in plätschernder Nacht, es erinnert noch mehr an den Tod selbst, an Bahre und düsteres Begängnis und letzte, schweigsame Fahrt. Und hat man bemerkt, daß der Sitz einer solchen Barke, dieser sargschwarz lackierte, mattschwarz gepolsterte Armstuhl, der weichste, üppigste, der erschlaffendste Sitz von der Welt ist? Aschenbach ward es gewahr, als er zu Füßen des Gondoliers, seinem Gepäck gegenüber, das am Schnabel reinlich beisammen lag, sich niedergelassen hatte. Die Ruderer zankten immer noch, rauh, unverständlich, mit drohenden Gebärden. Aber die besondere Stille der Wasserstadt schien ihre Stimmen sanft aufzunehmen, zu entkörpern, über der Flut zu zerstreuen. Es war warm hier im Hafen. Lau angerührt vom Hauch des Scirocco, auf dem nachgiebigen Element in Kissen gelehnt, schloß der Reisende die Augen im Genuß einer so ungewohnten als süßen Lässigkeit. Die Fahrt wird kurz sein, dachte er; möchte sie immer währen! In leisem Schwanken fühlte er sich dem Gedränge, dem Stimmengewirr entgleiten.',
        zh: '无论是初次造访，还是阔别多年后重游，当人踏上一艘威尼斯贡多拉之际，谁不曾不得不按捺住心头一闪而过的寒颤、一丝隐秘的怯意与局促呢？这种奇特的小舟自古老的传奇歌谣时代原封不动流传至今，通体漆成那样奇异的纯黑——世间万物之中，唯有棺材才是这般黑法——它令人联想到水声潺潺的暗夜里悄无声息的罪恶历险，更令人联想到死亡本身，联想到灵柩、阴郁的送葬行列以及人生最后一程静默的摆渡。再说，人们可曾留意过，这种小船上的座位——那张刷着棺材黑亮漆、铺着哑光黑软垫的扶手椅——竟是世上最柔软、最奢靡、最叫人骨酥筋麻的座椅？阿申巴赫在贡多拉船夫脚下、面对整整齐齐码放在船头的行李坐定之后，立时便体会到了这一点。船夫们依旧在吵嚷不休，嗓音粗哑难懂，手势凶狠吓人。然而水城特有的寂静似乎温柔地吸纳了他们的喧哗，褪去了声音的实体，将它消散在茫茫水波之上。港湾里暖洋洋的。[西罗科热风]{#g-tv-03-06}温吞的气息轻轻拂面，旅人倚着软垫漂浮在柔顺的水波之上，闭上双眼，尽情受用这既陌生又甜美的慵懒。这段水路想必很短，他心想；但愿它能永远摇下去才好！在轻柔的摇晃中，他觉得自己正悄然滑离拥挤的船群与嘈杂的人声。',
        glosses: [
          {
            id: 'g-tv-03-06',
            anchor: '西罗科热风',
            content:
              '意大利语 **Scirocco**，发源于北非撒哈拉沙漠、越过地中海吹向南欧沿岸的偏南风。吹抵亚得里亚海北端威尼斯潟湖时饱含湿热海汽，常带来阴霾闷热天气，易令人焦躁困倦、头痛胸闷。至于同段所写贡多拉通体纯黑的形制，源于 1562 年威尼斯共和国颁布的禁奢法令，规定除外国使节礼船外一切私人与营运贡多拉一律涂黑漆，以遏止贵族攀比斗富。',
          },
        ],
      },
      {
        id: 'tv-03-p12',
        type: 'paragraph',
        num: '§ 12',
        original:
          'Wie still und stiller es um ihn wurde! Nichts war zu vernehmen als das Plätschern des Ruders, das hohle Aufschlagen der Wellen gegen den Schnabel der Barke, der steil, schwarz und an der Spitze hellebardenartig bewehrt über dem Wasser stand und noch ein Drittes, ein Reden, ein Raunen, -- das Flüstern des Gondoliers, der zwischen den Zähnen, stoßweise, in Lauten, die von der Arbeit seiner Arme gepreßt waren, zu sich selber sprach. Aschenbach blickte auf, und mit leichter Befremdung gewahrte er, daß um ihn her die Lagune sich weitete und seine Fahrt dem offenen Meere zugekehrt war. Es schien folglich, daß er nicht allzu sehr ruhen dürfe, sondern auf den Vollzug seines Willens ein wenig bedacht sein müsse.',
        zh: '他周遭变得越来越静，越来越静了！耳畔除了桨叶划水的潺潺声、波浪拍打船头的空洞撞击声——那漆黑陡峭的船头顶端装着戟刃般的铁饰，高高翘立于水面之上——之外，便只有第三种声响：一阵低语，一阵咕哝——那是贡多拉船夫随着双臂摇橹发力，从牙缝里断断续续挤出声响，正自言自语地嘟囔着什么。阿申巴赫睁开眼来，略感诧异地发觉四周潟湖水面正愈发开阔，而小船航行的方向竟直指外海。看来他不能太过安逸贪睡，总得稍稍留心督促对方照自己的吩咐行事才成。',
      },
      {
        id: 'tv-03-p13',
        type: 'paragraph',
        num: '§ 13',
        original:
          '-- Zur Dampferstation also! sagte er mit einer halben Wendung rückwärts. Das Raunen verstummte. Er erhielt keine Antwort.',
        zh: '——去小火轮码头！他半转过身朝后说道。咕哝声戛然而止。但他没有得到任何回答。',
      },
      {
        id: 'tv-03-p14',
        type: 'paragraph',
        num: '§ 14',
        original:
          '-- Zur Dampferstation also! wiederholte er, indem er sich vollends umwandte und in das Gesicht des Gondoliers emporblickte, der hinter ihm, auf erhöhtem Borde stehend, vor dem fahlen Himmel aufragte. Es war ein Mann von ungefälliger, ja brutaler Physiognomie, seemännisch blau gekleidet, mit einer gelben Schärpe gegürtet und einen formlosen Strohhut, dessen Geflecht sich aufzulösen begann, verwegen schief auf dem Kopfe. Seine Gesichtsbildung, sein blonder, lockiger Schnurrbart unter der kurz aufgeworfenen Nase ließen ihn durchaus nicht italienischen Schlages erscheinen. Obgleich eher schmächtig von Leibesbeschaffenheit, so daß man ihn für seinen Beruf nicht sonderlich geschickt geglaubt hätte, führte er das Ruder, bei jedem Schlage den ganzen Körper einsetzend, mit großer Energie. Ein paarmal zog er vor Anstrengung die Lippen zurück und entblößte seine weißen Zähne. Die rötlichen Brauen gerunzelt, blickte er über den Gast hinweg, indem er bestimmten, fast groben Tones erwiderte:',
        zh: '——我是说去小火轮码头！他又重复了一遍，这回彻底转过身去，仰脸望向站在身后高高船尾板上、映着惨淡天幕巍然耸立的贡多拉船夫。这男人长着一副讨嫌乃至凶悍的面相，身穿蓝色水手服，腰束一条黄绸带，一顶编织草辫已经开始散脱的走形草帽歪戴在头上，透出一股亡命徒似的桀骜气。他的面部轮廓，以及短短上翘的塌鼻下那撇淡黄卷曲的八字胡，使他看起来绝非意大利本地人种。尽管他体格偏于瘦小，让人觉得他未必胜任摇船这一行，但他每摇一桨都倾注全身力气，运桨劲头十足。有好几次，由于用力过猛，他的嘴唇向后抽缩，露出一口白牙。他皱起微红的双眉，目光越过乘客头顶望向远处，用斩钉截铁乃至近乎粗暴的腔调答道：',
      },
      {
        id: 'tv-03-p15',
        type: 'paragraph',
        num: '§ 15',
        original: '-- Sie fahren zum Lido.',
        zh: '——您是去丽都岛。',
      },
      {
        id: 'tv-03-p16',
        type: 'paragraph',
        num: '§ 16',
        original: 'Aschenbach entgegnete:',
        zh: '阿申巴赫回道：',
      },
      {
        id: 'tv-03-p17',
        type: 'paragraph',
        num: '§ 17',
        original:
          '-- Allerdings. Aber ich habe die Gondel nur genommen, um mich nach San Marco übersetzen zu lassen. Ich wünsche den Vaporetto zu benutzen.',
        zh: '——不错。不过我雇这艘贡多拉，只是为了让人把我摆渡到圣马可码头去。我打算搭乘水上巴士过去。',
      },
      {
        id: 'tv-03-p18',
        type: 'paragraph',
        num: '§ 18',
        original: '-- Sie können den Vaporetto nicht benutzen, mein Herr.',
        zh: '——您坐不成水上巴士，先生。',
      },
      {
        id: 'tv-03-p19',
        type: 'paragraph',
        num: '§ 19',
        original: '-- Und warum nicht?',
        zh: '——那又是为什么？',
      },
      {
        id: 'tv-03-p20',
        type: 'paragraph',
        num: '§ 20',
        original: '-- Weil der Vaporetto kein Gepäck befördert.',
        zh: '——因为水上巴士不运大件行李。',
      },
      {
        id: 'tv-03-p21',
        type: 'paragraph',
        num: '§ 21',
        original:
          'Das war richtig; Aschenbach erinnerte sich. Er schwieg. Aber die schroffe, überhebliche, einem Fremden gegenüber so wenig landesübliche Art des Menschen schien unleidlich. Er sagte:',
        zh: '这话倒是不假；阿申巴赫想起来了。他一时默然。然而此人这副生硬专横、对待外宾毫无本地惯有殷勤礼数的态度，实在叫人难以容忍。他开口道：',
      },
      {
        id: 'tv-03-p22',
        type: 'paragraph',
        num: '§ 22',
        original:
          '-- Das ist meine Sache. Vielleicht will ich mein Gepäck in Verwahrung geben. Sie werden umkehren. Er blieb still. Das Ruder plätscherte, das Wasser schlug dumpf an den Bug. Und das Reden und Raunen begann wieder: der Gondolier sprach zwischen den Zähnen mit sich selbst.',
        zh: '——那是我自己的事。说不定我打算把行李先寄存起来呢。您马上掉头回去。船夫一声不吭。木桨依旧哗哗划水，波浪沉闷地拍击船头。而那阵低语与咕哝又重新响了起来：贡多拉船夫又从牙缝里自言自语起来了。',
      },
      {
        id: 'tv-03-p23',
        type: 'paragraph',
        num: '§ 23',
        original:
          'Was war zu tun? Allein auf der Flut mit dem sonderbar unbotmäßigen, unheimlich entschlossenen Menschen, sah der Reisende kein Mittel, seinen Willen durchzusetzen. Wie weich er übrigens ruhen durfte, wenn er sich nicht empörte. Hatte er nicht gewünscht, daß die Fahrt lange, daß sie immer dauern möge? Es war das Klügste, den Dingen ihren Lauf zu lassen, und es war hauptsächlich höchst angenehm. Ein Bann der Trägheit schien auszugehen von seinem Sitz, von diesem niedrigen, schwarzgepolsterten Armstuhl, so sanft gewiegt von den Ruderschlägen des eigenmächtigen Gondoliers in seinem Rücken. Die Vorstellung, einem Verbrecher in die Hände gefallen zu sein, streifte träumerisch Aschenbachs Sinn, -- unvermögend, seine Gedanken zu tätiger Abwehr aufzurufen. Verdrießlicher schien die Möglichkeit, daß alles auf simple Geldschneiderei angelegt sei. Eine Art Pflichtgefühl oder Stolz, die Erinnerung gleichsam, daß man dem vorbeugen müsse, vermochte ihn, sich noch einmal aufzuraffen. Er fragte:',
        zh: '这可如何是好？在这茫茫水面上孤身一人同这个古怪桀骜、阴森果决的家伙共处一舟，旅人实在想不出任何办法贯彻自己的意志。再说，只要他不起意反抗，躺在这儿歇着该有多么绵软惬意啊。他方才不是还盼着这趟船程能久一点、甚至永远摇下去吗？最明智的做法莫过于顺其自然，况且这主要也是太舒服不过的事。一股惰性的魔咒似乎正从他的座位上——从这张由身后专断独行的船夫一桨一桨轻柔摇晃着的低矮黑软垫扶手椅上——源源散发出来。自己莫非落进了歹徒手里？这一念头如梦似幻地掠过阿申巴赫的脑海，却无力唤起他的思绪去作积极的防备。更叫人扫兴的另一种可能是：这一切无非是冲着敲竹竿讹钱来的。某种责任感或自尊心，仿佛提醒着他对此不可不事先防范，促使他再一次振作精神。他问道：',
      },
      {
        id: 'tv-03-p24',
        type: 'paragraph',
        num: '§ 24',
        original: '-- Was fordern Sie für die Fahrt?',
        zh: '——这趟船您要价多少？',
      },
      {
        id: 'tv-03-p25',
        type: 'paragraph',
        num: '§ 25',
        original: 'Und über ihn hinsehend antwortete der Gondolier:',
        zh: '贡多拉船夫目光越过他头顶，答道：',
      },
      {
        id: 'tv-03-p26',
        type: 'paragraph',
        num: '§ 26',
        original: '-- Sie werden bezahlen.',
        zh: '——您自会付钱的。',
      },
      {
        id: 'tv-03-p27',
        type: 'paragraph',
        num: '§ 27',
        original:
          'Es stand fest, was hierauf zurückzugeben war. Aschenbach sagte mechanisch:',
        zh: '面对这话该如何回敬，那是明摆着的。阿申巴赫机械地说道：',
      },
      {
        id: 'tv-03-p28',
        type: 'paragraph',
        num: '§ 28',
        original:
          '-- Ich werde nichts bezahlen, durchaus nichts, wenn Sie mich fahren, wohin ich nicht will.',
        zh: '——要是您把我拉到我不想去的地方，我一分钱也不会付，一分不付。',
      },
      {
        id: 'tv-03-p29',
        type: 'paragraph',
        num: '§ 29',
        original: '-- Sie wollen zum Lido.',
        zh: '——您本就是要去丽都岛。',
      },
      {
        id: 'tv-03-p30',
        type: 'paragraph',
        num: '§ 30',
        original: '-- Aber nicht mit Ihnen.',
        zh: '——但不是坐您的船去。',
      },
      {
        id: 'tv-03-p31',
        type: 'paragraph',
        num: '§ 31',
        original: '-- Ich fahre Sie gut.',
        zh: '——我摇船送您，稳当得很。',
      },
      {
        id: 'tv-03-p32',
        type: 'paragraph',
        num: '§ 32',
        original:
          'Das ist wahr, dachte Aschenbach und spannte sich ab. Das ist wahr, du fährst mich gut. Selbst, wenn du es auf meine Barschaft abgesehen hast und mich hinterrücks mit einem Ruderschlage ins Haus des Aides schickst, wirst du mich gut gefahren haben. Allein nichts dergleichen geschah. Sogar Gesellschaft stellte sich ein, ein Boot mit musikalischen Wegelagerern, Männern und Weibern, die zur Guitarre, zur Mandoline sangen, aufdringlich Bord an Bord mit der Gondel fuhren und die Stille über den Wassern mit ihrer gewinnsüchtigen Fremdenpoesie erfüllten. Aschenbach warf Geld in den hingehaltenen Hut. Sie schwiegen dann und fuhren davon. Und das Flüstern des Gondoliers war wieder wahrnehmbar, der stoßweise und abgerissen mit sich selber sprach.',
        zh: '这倒不假，阿申巴赫心想，整个人松弛了下来。这倒不假，你摇船送我是挺稳当。哪怕你存心图财害命，从背后一桨打过来把我送进[哈得斯之宫]{#g-tv-03-07}，你也算把我稳稳当当送了一程。然而这一类事并未发生。半路上甚至还凑上来一伙旅伴：一艘载着水上卖唱拦路客的小船，船上男男女女弹着吉他和曼陀林引吭高歌，死皮赖脸地紧贴着贡多拉船舷并排划行，用他们那套唯利是图的招揽游客情歌填满了水面上的寂静。阿申巴赫往伸过来的帽子里丢了几枚钱币。那伙人立时住口，划船走开了。于是贡多拉船夫断断续续、有一句没一句的自语低吟声，便又重新清晰可闻起来。',
        glosses: [
          {
            id: 'g-tv-03-07',
            anchor: '哈得斯之宫',
            content:
              '原文 **Haus des Aides**，**Aïdēs** 即古希腊冥王哈得斯。荷马史诗习称死亡为「下入哈得斯之室」（**eis Aïdao domous**）；古希腊神话中，亡魂须由冥河渡工**卡戎**（Charon）摇桨摆渡越过冥界水泽，方能进入哈得斯冥府。',
          },
        ],
      },
      {
        id: 'tv-03-p33',
        type: 'paragraph',
        num: '§ 33',
        original:
          'So kam man denn an, geschaukelt vom Kielwasser eines zur Stadt fahrenden Dampfers. Zwei Munizipalbeamte, die Hände auf dem Rücken, die Gesichter der Lagune zugewandt, gingen am Ufer auf und ab. Aschenbach verließ am Stege die Gondel, unterstützt von jenem Alten, der an jedem Landungsplatze Venedigs mit seinem Enterhaken zur Stelle ist; und da es ihm an kleinerem Gelde fehlte, ging er hinüber in das der Dampferbrücke benachbarte Hotel, um dort zu wechseln und den Ruderer nach Gutdünken abzulohnen. Er wird in der Halle bedient, er kehrt zurück, er findet sein Reisegut auf einem Karren am Quai, und Gondel und Gondolier sind verschwunden.',
        zh: '小船在一艘驶往市区的小火轮尾浪摇晃之下，总算抵达了彼岸。两名市政警吏双手背在身后，面朝潟湖在岸边来回踱步。威尼斯每一处栈桥码头上都有一个手持长钩篙驻守接船的老汉，阿申巴赫在老汉搀扶下踏上栈桥走出贡多拉；由于手头缺少零钱，他便穿过马路走进紧邻轮船栈桥的那家旅馆去换零钞，打算照自己的心意打发船夫。旅馆门厅替他换好了钱，他折回岸边，见自己的行李已搁在码头一辆手推车上，而贡多拉连同船夫却早已无影无踪。',
      },
      {
        id: 'tv-03-p34',
        type: 'paragraph',
        num: '§ 34',
        original:
          '-- Er hat sich fortgemacht, sagte der Alte mit dem Enterhaken. Ein schlechter Mann, ein Mann ohne Konzession, gnädiger Herr. Er ist der einzige Gondolier, der keine Konzession besitzt. Die andern haben hierher telephoniert. Er sah, daß er erwartet wurde. Da hat er sich fortgemacht.',
        zh: '——他溜之大吉啦，拿钩篙的老汉说道，那是个坏家伙，没有营业执照的黑船夫，老爷。全威尼斯就数他一个船夫没有执照。别的船夫早打电话到这边通知过了。他一瞧岸上有警察等着拿他，掉头就溜走啦。',
      },
      {
        id: 'tv-03-p35',
        type: 'paragraph',
        num: '§ 35',
        original: 'Aschenbach zuckte die Achseln.',
        zh: '阿申巴赫耸了耸肩。',
      },
      {
        id: 'tv-03-p36',
        type: 'paragraph',
        num: '§ 36',
        original:
          '-- Der Herr ist umsonst gefahren, sagte der Alte und hielt den Hut hin. Aschenbach warf Münzen hinein. Er gab Weisung, sein Gepäck ins Bäder-Hotel zu bringen, und folgte dem Karren durch die Allee, die weißblühende Allee, welche, Tavernen, Bazare, Pensionen zu beiden Seiten, quer über die Insel zum Strande läuft.',
        zh: '——老爷这一趟算是白坐了免费船啦，老汉说着伸出帽子。阿申巴赫往帽里丢了几枚硬币，吩咐人把行李推往海滨浴场大饭店，自己则跟在手推车后面，顺着那条繁花雪白、两侧排满小酒馆、杂货铺与家庭旅舍的林荫大道横穿岛屿，直奔东岸海滩而去。',
      },
      {
        id: 'tv-03-p37',
        type: 'paragraph',
        num: '§ 37',
        original:
          'Er betrat das weitläufige Hotel von hinten, von der Gartenterrasse aus und begab sich durch die große Halle und die Vorhalle ins Office. Da er angemeldet war, wurde er mit dienstfertigem Einverständnis empfangen. Ein Manager, ein kleiner, leiser, schmeichelnd höflicher Mann mit schwarzem Schnurrbart und in französisch geschnittenem Gehrock, begleitete ihn im Lift zum zweiten Stockwerk hinauf und wies ihm sein Zimmer an, einen angenehmen, in Kirschholz möblierten Raum, den man mit starkduftenden Blumen geschmückt hatte und dessen hohe Fenster die Aussicht aufs offene Meer gewährten. Er trat an eines davon, nachdem der Angestellte sich zurückgezogen, und während man hinter ihm sein Gepäck hereinschaffte und im Zimmer unterbrachte, blickte er hinaus auf den nachmittäglich menschenarmen Strand und die unbesonnte See, die Flutzeit hatte und niedrige, gestreckte Wellen in ruhigem Gleichtakt gegen das Ufer sandte.',
        zh: '他从饭店背面经花园露台步入这座宏敞的大旅馆，穿过大厅与门厅来到前台账房。由于事先预订过房间，侍应人员心领神会、殷勤周到地接待了他。一位身材矮小、语声轻柔、礼貌得近乎谄媚、留着黑八字胡、身穿法式剪裁礼服的经理，亲自陪他乘电梯上到三楼，领他走进客房：这是一间陈设樱桃木家具的宜人房间，屋里摆着香气浓郁的鲜花，几扇高窗正对着茫茫外海。待经理退下后，他走到一扇窗前；趁着仆役们在他身后把行李搬进屋里安顿妥当的工夫，他凭窗眺望午后游人寥寥的海滩，以及不见阳光的大海——此刻正逢涨潮，低矮绵长的排排波浪正以安详匀整的节拍涌向海岸。',
      },
      {
        id: 'tv-03-p38',
        type: 'paragraph',
        num: '§ 38',
        original:
          'Die Beobachtungen und Begegnisse des Einsam-Stummen sind zugleich verschwommener und eindringlicher als die des Geselligen, seine Gedanken schwerer, wunderlicher und nie ohne einen Anflug von Traurigkeit. Bilder und Wahrnehmungen, die mit einem Blick, einem Lachen, einem Urteilsaustausch leichthin abzutun wären, beschäftigen ihn über Gebühr, vertiefen sich im Schweigen, werden bedeutsam, Erlebnis, Abenteuer, Gefühl. Einsamkeit zeitigt das Originale, das gewagt und befremdend Schöne, das Gedicht. Einsamkeit zeitigt aber auch das Verkehrte, das Unverhältnismäßige, das Absurde und Unerlaubte. -- So beunruhigten die Erscheinungen der Herreise, der gräßliche alte Stutzer mit seinem Gefasel vom Liebchen, der verpönte, um seinen Lohn geprellte Gondolier, noch jetzt das Gemüt des Reisenden. Ohne der Vernunft Schwierigkeiten zu bieten, ohne eigentlich Stoff zum Nachdenken zu geben, waren sie dennoch grundsonderbar von Natur, wie es ihm schien, und beunruhigend wohl eben durch diesen Widerspruch. Dazwischen grüßte er das Meer mit den Augen und empfand Freude, Venedig in so leicht erreichbarer Nähe zu wissen. Er wandte sich endlich, badete sein Gesicht, traf gegen das Zimmermädchen einige Anordnungen zur Vervollständigung seiner Bequemlichkeit und ließ sich von dem grün gekleideten Schweizer, der den Lift bediente, ins Erdgeschoß hinunterfahren.',
        zh: '孤身缄默之人的观察与遭际，比起善于交游的人来，既更为迷离恍惚，又更为刻骨铭心；他的思绪更沉重、更奇诡，且总难免染上一抹悲凉。那些倘若有人相伴、只需一个眼神、一笑置之或交换两句评语便可轻轻打发掉的画面与感触，却会过分长久地盘踞在他心头，在沉默中步步加深，化作意味深长的征兆，化作切身经历、精神历险与内心波澜。孤独催生出独创之物，催生出果敢而奇异的美，催生出诗篇。然而孤独同样也催生出乖谬反常、失度失衡、荒诞不经与非分禁忌之物。——正因如此，一路行来撞见的那些人物——那个满嘴胡诌什么「小甜心」的可憎老纨绔，那个遭同行举报、白白丢了船钱的黑船夫——直到此刻仍在搅扰着旅人的心绪。这些事在理性上并无难解之处，本也算不上什么值得深思的题目，可在他看来却偏偏从骨子里透着蹊跷古怪，而且多半正是由于这种既平淡无奇又莫名诡异的矛盾，才格外令人心神不宁。思忖间，他用目光向大海致意，想到威尼斯本岛近在咫尺、随时可以轻便往返，心头便涌起一阵欢喜。最后他转过身来，洗了把脸，向女仆交代了几句添置起居便利品的吩咐，随后便由身穿绿制服、掌管电梯的瑞士籍侍者送回底层大厅。',
      },
      {
        id: 'tv-03-p39',
        type: 'paragraph',
        num: '§ 39',
        original:
          'Er nahm seinen Tee auf der Terrasse der Seeseite, stieg dann hinab und verfolgte den Promenaden-Quai eine gute Strecke in der Richtung auf das Hotel Excelsior. Als er zurückkehrte, schien es schon an der Zeit, sich zur Abendmahlzeit umzukleiden. Er tat es langsam und genau, nach seiner Art, da er bei der Toilette zu arbeiten gewöhnt war, und fand sich trotzdem ein wenig verfrüht in der Halle ein, wo er einen großen Teil der Hotelgäste, fremd untereinander und in gespielter gegenseitiger Teilnahmslosigkeit, aber in der gemeinsamen Erwartung des Essens, versammelt fand. Er nahm eine Zeitung vom Tische, ließ sich in einen Ledersessel nieder und betrachtete die Gesellschaft, die sich von derjenigen seines ersten Aufenthaltes in einer ihm angenehmen Weise unterschied.',
        zh: '他在面朝大海的露台上用过茶，随后走下台阶，顺着海滨散步长堤朝埃克塞尔西奥饭店方向走了好长一段路。等他折回旅馆时，看钟点似乎已该更衣准备用晚餐了。他照自己一贯的脾性，慢条斯理、一丝不苟地换装梳洗——因为他习惯在穿衣打扮的同时构思文稿——即便如此，下到大厅时仍略微早了一些；大厅里已聚拢了大半住客，彼此素不相识，各自装出一副互不关心的冷淡神气，却怀着对开饭的共同期盼坐在一处。他从桌上拿起一份报纸，在一张皮扶手椅里坐下，打量着满堂宾客；同他前一站下榻处那帮住客相比，这里的宾客阵容令他颇感舒心。',
      },
      {
        id: 'tv-03-p40',
        type: 'paragraph',
        num: '§ 40',
        original:
          'Ein weiter, duldsam vieles umfassender Horizont tat sich auf. Gedämpft, vermischten sich die Laute der großen Sprachen. Der weltgültige Abendanzug, eine Uniform der Gesittung, faßte äußerlich die Spielarten des Menschlichen zu anständiger Einheit zusammen. Man sah die trockene und lange Miene des Amerikaners, die vielgliedrige russische Familie, englische Damen, deutsche Kinder mit französischen Bonnen. Der slavische Bestandteil schien vorzuherrschen. Gleich in der Nähe ward polnisch gesprochen.',
        zh: '一幅胸襟开阔、兼容并蓄的世界图景在眼前铺展开来。各大语种的语音低低交融在一起。通行全球的晚礼服——这套现代文明的统一制服——从外表上将人类形形色色的分支收束成体面划一的整体。目光所及，有面容瘦长呆板的美国人，人口众多的俄国大家庭，英国贵妇，由法国保姆照看的德国孩童。斯拉夫族裔似乎占了上风。就在近旁便有人在讲波兰语。',
      },
      {
        id: 'tv-03-p41',
        type: 'paragraph',
        num: '§ 41',
        original:
          'Es war eine Gruppe halb und kaum Erwachsener, unter der Obhut einer Erzieherin oder Gesellschafterin um ein Rohrtischchen versammelt: drei junge Mädchen, fünfzehn- bis siebzehnjährig, wie es schien, und ein langhaariger Knabe von vielleicht vierzehn Jahren. Mit Erstaunen bemerkte Aschenbach, daß der Knabe vollkommen schön war. Sein Antlitz, -- bleich und anmutig verschlossen, von honigfarbenem Haar umringelt, mit der gerade abfallenden Nase, dem lieblichen Munde, dem Ausdruck von holdem und göttlichem Ernst, erinnerte an griechische Bildwerke aus edelster Zeit, und bei reinster Vollendung der Form war es von so einmalig-persönlichem Reiz, daß der Schauende weder in Natur noch bildender Kunst etwas ähnlich Geglücktes angetroffen zu haben glaubte. Was ferner auffiel, war ein offenbar grundsätzlicher Kontrast zwischen den erzieherischen Gesichtspunkten, nach denen die Geschwister gekleidet und allgemein gehalten schienen. Die Herrichtung der drei Mädchen, von denen die Älteste für erwachsen gelten konnte, war bis zum Entstellenden herb und keusch. Eine gleichmäßig klösterliche Tracht, schieferfarben, halblang, nüchtern und gewollt unkleidsam von Schnitt, mit weißen Fallkrägen als einziger Aufhellung, unterdrückte und verhinderte jede Gefälligkeit der Gestalt. Das glatt und fest an den Kopf geklebte Haar ließ die Gesichter nonnenhaft leer und nichtssagend erscheinen. Gewiß, es war eine Mutter, die hier waltete, und sie dachte nicht einmal daran, auch auf den Knaben die pädagogische Strenge anzuwenden, die ihr den Mädchen gegenüber geboten schien. Weichheit und Zärtlichkeit bestimmten ersichtlich seine Existenz. Man hatte sich gehütet, die Schere an sein schönes Haar zu legen; wie beim Dornauszieher lockte es sich in die Stirn, über die Ohren und tiefer noch in den Nacken. Ein englisches Matrosenkostüm, dessen bauschige Ärmel sich nach unten verengerten und die feinen Gelenke seiner noch kindlichen, aber schmalen Hände knapp umspannten, verlieh mit seinen Schnüren, Maschen und Stickereien der zarten Gestalt etwas Reiches und Verwöhntes. Er saß, im Halbprofil gegen den Betrachtenden, einen Fuß im schwarzen Lackschuh vor den andern gestellt, einen Ellenbogen auf die Armlehne seines Korbsessels gestützt, die Wange an die geschlossene Hand geschmiegt, in einer Haltung von lässigem Anstand und ganz ohne die fast untergeordnete Steifheit, an die seine weiblichen Geschwister gewöhnt schienen. War er leidend? Denn die Haut seines Gesichtes stach weiß wie Elfenbein gegen das goldige Dunkel der umrahmenden Locken ab. Oder war er einfach ein verzärteltes Vorzugskind, von parteilicher und launischer Liebe getragen? Aschenbach war geneigt, dies zu glauben. Fast jedem Künstlernaturell ist ein üppiger und verräterischer Hang eingeboren, Schönheit schaffende Ungerechtigkeit anzuerkennen und aristokratischer Bevorzugung Teilnahme und Huldigung entgegenzubringen.',
        zh: '那是一群半大不小的少年男女，在一位女家庭教师或女伴护的照管下围坐在一张小藤桌旁：三个年轻姑娘看样子十五至十七岁上下，还有一个留长发的男孩，大约十四岁光景。阿申巴赫惊讶地发觉，这个少年美得完美无瑕。他的面庞苍白而温雅内敛，四周环绕着蜂蜜色的卷发，笔直垂落的鼻梁，秀美动人的嘴唇，神情里透着温柔而又神圣的庄重，令人想起古希腊最鼎盛高贵时期的雕塑杰作；而且在形式纯粹至极的完美之外，这张脸还散发着如此独一无二的个人魅力，以致观望者自忖无论在大自然中还是在造型艺术里，都从未遇见过这般浑然天成的造物。此外引人注目的，是姐弟几人在衣着打扮与日常教养方针上显露出的某种截然不同的原则反差。三个女孩——其中长姐已可算成年女子——的装束严苛贞静到了近乎丑化容貌的地步。一色修道院式的石板灰色半长衣裙，剪裁刻板寡淡，刻意做得不讨巧、不衬身段，全身上下唯有白色翻领添上一抹亮色，将体态的一切柔美线条统统压抑抹杀殆尽。平滑紧贴在头皮上的头发，使她们的脸庞显得像修女一般空洞乏味。毫无疑问，这背后是一位母亲在主宰家规；可她压根儿没想过要把自己认为女儿们理当恪守的那套严厉管教也施用到男孩身上。温存与娇宠显然主导着他的生活。家里人舍不得拿剪刀去碰他那一头秀发；就像古雕像[《拔刺少年》]{#g-tv-03-08}那样，卷发自然垂落在额前，覆过双耳，更深垂至颈后。他身穿一套英式水手服，蓬松的衣袖向下收窄，紧贴着他那双尚带稚气却已修长纤细的手腕，衣服上的饰带、蝴蝶结与刺绣给这副纤弱身躯平添了几分富贵娇养的气派。他以半侧面朝着观望者坐着，穿黑漆皮鞋的一只脚探在另一只脚前头，一只手肘支在藤扶手椅的扶手上，脸颊轻贴在握拢的拳背上，姿态潇洒得体，全然没有他几位姐姐似乎早已习惯的那种近乎卑顺的拘谨。他莫非身子骨孱弱有病？因为他脸上的肌肤在四周暗金色卷发的映衬下，白得宛如象牙一般醒目。抑或他只是一个被偏心任性的宠爱捧在手心里的娇惯宠儿？阿申巴赫更倾向于相信后一种猜测。几乎每一种艺术家天性里，都与生俱来怀有一种奢靡而又危险的倾向：乐于认可造就美的不公，对贵族式的偏宠满怀同情与崇敬。',
        glosses: [
          {
            id: 'g-tv-03-08',
            anchor: '《拔刺少年》',
            content:
              '德语 **Dornauszieher**（意大利语通称 **Lo Spinario**），现藏罗马卡皮托利尼博物馆的希腊化时期（约公元前一世纪）青铜名作。雕像表现一名裸身少年坐于石上，将左脚架在右膝上俯首专心拔除脚底木刺，两侧浓密鬈发随俯首姿态自然垂覆额际、双耳与后颈。',
          },
        ],
      },
      {
        id: 'tv-03-p42',
        type: 'paragraph',
        num: '§ 42',
        original:
          'Ein Kellner ging umher und meldete auf englisch, daß die Mahlzeit bereit sei. Allmählich verlor sich die Gesellschaft durch die Glastür in den Speisesaal. Nachzügler, vom Vestibül, von den Lifts kommend, gingen vorüber. Man hatte drinnen zu servieren begonnen, aber die jungen Polen verharrten noch um ihr Rohrtischchen, und Aschenbach, in tiefem Sessel behaglich aufgehoben und übrigens das Schöne vor Augen, wartete mit ihnen.',
        zh: '一名侍者四处走动，用英语通报晚餐业已备妥。宾客们陆续穿过玻璃门散入大餐厅。从前厅和电梯那边赶来的迟到住客也匆匆走过。餐厅里面已经开始上菜了，但那几个波兰少男少女依旧守在小藤桌旁没有动身；阿申巴赫舒舒服服陷在深扶手椅里，况且眼前正有绝美之景可赏，便陪着他们一道等候。',
      },
      {
        id: 'tv-03-p43',
        type: 'paragraph',
        num: '§ 43',
        original:
          'Die Gouvernante, eine kleine und korpulente Halbdame mit rotem Gesicht, gab endlich das Zeichen, sich zu erheben. Mit hochgezogenen Brauen schob sie ihren Stuhl zurück und verneigte sich, als eine große Frau, grau-weiß gekleidet und sehr reich mit Perlen geschmückt, die Halle betrat. Die Haltung dieser Frau war kühl und gemessen, die Anordnung ihres leicht gepuderten Haares sowohl wie die Machart ihres Kleides von jener Einfachheit, die überall da den Geschmack bestimmt, wo Frömmigkeit als Bestandteil der Vornehmheit gilt. Sie hätte die Frau eines hohen deutschen Beamten sein können. Etwas von phantastischem Aufwand kam in ihre Erscheinung einzig durch ihren Schmuck, der in der Tat kaum schätzbar war und aus Ohrgehängen, sowie einer dreifachen, sehr langen Kette kirschengroßer, mild schimmernder Perlen bestand.',
        zh: '女家庭教师是个身材矮胖、满脸红光、半似贵妇的女人，这时终于示意孩子们起身。当一位身穿灰白衣裙、佩戴着极其华贵珍珠首饰的高挑妇人步入大厅时，女教师高扬双眉，推开椅子躬身行礼。这位贵妇仪态冷峻端庄，微施香粉的发式与衣裙的裁制，无不透出那种凡将虔诚奉为高贵门风要素之处通行的简朴品味。单看这身打扮，她完全像是某位德国高级官员的夫人。她全身上下唯一流露出奇幻奢华气派的，便是她所佩戴的首饰——那套首饰确实价值连城，包括一对耳坠，以及一串极长的三圈大珠链，颗颗珍珠大如樱桃，泛着温润柔和的光泽。',
      },
      {
        id: 'tv-03-p44',
        type: 'paragraph',
        num: '§ 44',
        original:
          'Die Geschwister waren rasch aufgestanden. Sie beugten sich zum Kuß über die Hand ihrer Mutter, die mit einem zurückhaltenden Lächeln ihres gepflegten, doch etwas müden und spitznäsigen Gesichtes über ihre Köpfe hinwegblickte und einige Worte in französischer Sprache an die Erzieherin richtete. Dann schritt sie zur Glastür. Die Geschwister folgten ihr: die Mädchen in der Reihenfolge ihres Alters, nach ihnen die Gouvernante, zuletzt der Knabe. Aus irgend einem Grunde wandte er sich um, bevor er die Schwelle überschritt, und da niemand sonst mehr in der Halle sich aufhielt, begegneten seine eigentümlich dämmergrauen Augen denen Aschenbachs, der, seine Zeitung auf den Knien, in Anschauung versunken, der Gruppe nachblickte.',
        zh: '姐弟几人早已迅速起立，一一俯身亲吻母亲的手背；母亲那张保养得宜却略显疲惫的尖鼻子脸庞上浮现出一抹矜持的微笑，目光越过孩子们的头顶，用法语同女家庭教师交谈了几句。随后她迈步走向玻璃门。孩子们依次跟在她身后：三个女儿按长幼次序排列，后面跟着女家庭教师，少年走在最后。不知出于什么缘故，在跨过门槛之前，少年忽然回过头来；此时大厅里已无旁人，他那双奇异的暮霭灰色眼眸，便与膝上搁着报纸、正出神目送他们一行人的阿申巴赫的目光撞了个正着。',
      },
      {
        id: 'tv-03-p45',
        type: 'paragraph',
        num: '§ 45',
        original:
          'Was er gesehen, war gewiß in keiner Einzelheit auffallend gewesen. Man war nicht vor der Mutter zu Tische gegangen, man hatte sie erwartet, sie ehrerbietig begrüßt und beim Eintritt in den Saal gebräuchliche Formen beobachtet. Allein das alles hatte sich so ausdrücklich, mit einem solchen Akzent von Zucht, Verpflichtung und Selbstachtung dargestellt, daß Aschenbach sich sonderbar ergriffen fühlte. Er zögerte noch einige Augenblicke, ging dann auch seinerseits in den Speisesaal hinüber und ließ sich sein Tischchen anweisen, das, wie er mit einer kurzen Regung des Bedauerns feststellte, sehr weit von dem der polnischen Familie entfernt war.',
        zh: '他刚才所见的这一幕，单论任何一处细节固然都算不得稀奇。晚辈没有赶在母亲到来之前先行入席，而是恭候母亲驾临，毕恭毕敬地上前请安，步入餐厅时也恪守了通行礼数。然而这一切表现得如此一丝不苟，带着那样鲜明的教养、本分与自重气度，竟令阿申巴赫感到一阵奇异的触动。他在原地又逗留了片刻，方才起身步入餐厅，让侍者领到自己的小餐桌旁；他扫视一眼，不无遗憾地发觉，自己的座位离那户波兰人家的餐桌相隔甚远。',
      },
      {
        id: 'tv-03-p46',
        type: 'paragraph',
        num: '§ 46',
        original:
          'Müde und dennoch geistig bewegt, unterhielt er sich während der langwierigen Mahlzeit mit abstrakten, ja transzendenten Dingen, sann nach über die geheimnisvolle Verbindung, welche das Gesetzmäßige mit dem Individuellen eingehen müsse, damit menschliche Schönheit entstehe, kam von da aus auf allgemeine Probleme der Form und der Kunst und fand am Ende, daß seine Gedanken und Funde gewissen scheinbar glücklichen Einflüsterungen des Traumes glichen, die sich bei ernüchtertem Sinn als vollständig schal und untauglich erweisen. Er hielt sich nach Tische rauchend, sitzend, umherwandelnd, in dem abendlich duftenden Parke auf, ging zeitig zur Ruhe und verbrachte die Nacht in anhaltend tiefem, aber von Traumbildern verschiedentlich belebtem Schlaf.',
        zh: '他身体困乏，精神却颇为活跃；在漫长的晚餐席间，他在脑海里拿抽象乃至超验的命题自娱，思索普遍法则必须同个体特质结成怎样神秘的联姻方能孕育出人体之美，由此又推演到形式与艺术的一般问题上去；只是推想到最后，他却发觉自己这些思路与心得活像梦中某些看似绝妙的灵光耳语，一旦头脑清醒过来，便显得全然寡淡空洞、毫无用处。饭后他在晚香弥漫的旅馆花园里抽着烟，坐坐走走，早早便上楼安歇，整夜睡得沉稳绵长，其间却也有形形色色的梦境画面纷然浮现。',
      },
      {
        id: 'tv-03-p47',
        type: 'paragraph',
        num: '§ 47',
        original:
          'Das Wetter ließ sich am folgenden Tage nicht günstiger an. Landwind ging. Unter fahlem, bedecktem Himmel lag das Meer in stumpfer Ruhe, verschrumpft gleichsam, mit nüchtern nahem Horizont und so weit vom Strande zurückgetreten, daß es mehrere Reihen langer Sandbänke freiließ. Als Aschenbach sein Fenster öffnete, glaubte er den fauligen Geruch der Lagune zu spüren.',
        zh: '次日天气依旧毫无起色。刮的是陆风。惨淡阴沉的天幕下，大海死气沉沉地静卧着，仿佛干瘪萎缩了一圈，海平线近得乏味寡趣，潮水退离沙滩极远，露出了一道又一道狭长的沙洲。阿申巴赫推开窗户时，仿佛嗅到了潟湖飘来的那股腐臭气味。',
      },
      {
        id: 'tv-03-p48',
        type: 'paragraph',
        num: '§ 48',
        original:
          'Verstimmung befiel ihn. Schon in diesem Augenblick dachte er an Abreise. Einmal, vor Jahren, hatte nach zwei heiteren Frühlingswochen hier dies Wetter ihn heimgesucht und sein Befinden so schwer geschädigt, daß er Venedig wie ein Fliehender hatte verlassen müssen. Stellte nicht schon wieder die fiebrige Unlust von damals, der Druck in den Schläfen, die Schwere der Augenlider sich ein? Noch einmal den Aufenthalt zu wechseln würde lästig sein; wenn aber der Wind nicht umschlug, so war seines Bleibens hier nicht. Er packte zur Sicherheit nicht völlig aus. Um neun Uhr frühstückte er in dem hierfür vorbehaltenen Büfettzimmer zwischen Halle und Speisesaal.',
        zh: '一阵烦闷袭上心头。就在这一刻，他已动了离开的念头。好几年前有一次，在度过两个明朗愉快的春日星期之后，同样的天气曾在这里袭击过他，把他的身体糟蹋得厉害，逼得他像逃难一般仓皇撤离威尼斯。当年那种低烧般的委靡不振、太阳穴胀痛欲裂、眼睑沉重难抬的症状，此刻岂不又找上门来了吗？再换一次住处固然麻烦；可倘若风向不转，这地方他是断断待不下去的。为稳妥起见，他没有把箱子里的衣物彻底取出来。九点钟，他到设在大厅与正餐厅之间专供早餐的自助餐室用早点。',
      },
      {
        id: 'tv-03-p49',
        type: 'paragraph',
        num: '§ 49',
        original:
          'In dem Raum herrschte die feierliche Stille, die zum Ehrgeiz der großen Hotels gehört. Die bedienenden Kellner gingen auf leisen Sohlen umher. Ein Klappern des Teegerätes, ein halbgeflüstertes Wort war alles, was man vernahm. In einem Winkel, schräg gegenüber der Tür und zwei Tische von seinem entfernt, bemerkte Aschenbach die polnischen Mädchen mit ihrer Erzieherin. Sehr aufrecht, das aschblonde Haar neu geglättet und mit geröteten Augen, in steifen blauleinenen Kleidern mit kleinen weißen Fallkrägen und Manschetten saßen sie da und reichten einander ein Glas mit Eingemachtem. Sie waren mit ihrem Frühstück fast fertig. Der Knabe fehlte.',
        zh: '餐室里笼罩着大饭店引以为傲的那种庄严静谧。侍应生们踩着无声的鞋底往来穿梭。耳畔除了茶具轻微的磕碰声与一两句低语外，别无声息。在门斜对面的角落里，隔着两张桌子，阿申巴赫看见了那几个波兰姑娘和她们的女家庭教师。她们腰背挺得笔直，灰金色的头发重新梳得溜光服帖，眼圈微红，身穿饰有白色小翻领和白袖口的硬挺蓝亚麻布裙，正彼此传递着一罐蜜饯果酱。她们的早餐已近尾声。那个少年却不在座。',
      },
      {
        id: 'tv-03-p50',
        type: 'paragraph',
        num: '§ 50',
        original:
          'Aschenbach lächelte. Nun kleiner Phäake! dachte er. Du scheinst vor diesen das Vorrecht beliebigen Ausschlafens zu genießen. Und plötzlich aufgeheitert rezitierte er bei sich selbst den Vers:',
        zh: '阿申巴赫微微一笑。好呀，小费阿刻斯人！他心想，比起这几位姐姐来，你看来享有随心所欲睡懒觉的特权呢。他心头豁然开朗起来，暗自默诵起那行古诗：',
      },
      {
        id: 'tv-03-p51',
        type: 'verse',
        num: '§ 51',
        original: '»Oft veränderten Schmuck und warme Bäder und Ruhe.«',
        zh: '「[常换的华裳、温暖的沐浴与卧榻的安息。]{#g-tv-03-09}」',
        glosses: [
          {
            id: 'g-tv-03-09',
            anchor: '常换的华裳、温暖的沐浴与卧榻的安息。',
            content:
              '引自荷马史诗《奥德赛》第八卷第 249 行（据约翰·海因里希·福斯经典德译六音步诗行）。史诗中，理想航海乐土斯刻里亚岛的**费阿刻斯人**（Phäaken）国王阿尔基诺俄斯向奥德修斯自述族人习性，称本族不擅拳击摔跤，唯独偏爱宴饮、琴歌、舞蹈以及「常换的华裳、温暖的沐浴与卧榻的安息」。德语文学传统中遂常以「费阿刻斯人」指代优裕闲适、备受宠惯的享乐骄子。',
          },
        ],
      },
      {
        id: 'tv-03-p52',
        type: 'paragraph',
        num: '§ 52',
        original:
          'Er frühstückte ohne Eile, empfing aus der Hand des Portiers, der mit gezogener Tressenmütze in den Saal kam, einige nachgesandte Post und öffnete, eine Zigarette rauchend, ein paar Briefe. So geschah es, daß er dem Eintritt des Langschläfers noch beiwohnte, den man dort drüben erwartete.',
        zh: '他不慌不忙地用着早餐，从脱下镶金边制服帽走进厅来的门房手里接过几封转寄来的邮件，点起一支烟，拆看其中几封信。凑巧就这样，他得以亲眼看到对面那桌人正等候着的睡懒觉少年走进厅来。',
      },
      {
        id: 'tv-03-p53',
        type: 'paragraph',
        num: '§ 53',
        original:
          'Er kam durch die Glastür und ging in der Stille schräg durch den Raum zum Tisch seiner Schwestern. Sein Gehen war sowohl in der Haltung des Oberkörpers wie in der Bewegung der Kniee, dem Aufsetzen des weißbeschuhten Fußes von außerordentlicher Anmut, sehr leicht, zugleich zart und stolz und verschönt noch durch die kindliche Verschämtheit, in welcher er zweimal unterwegs, mit einer Kopfwendung in den Saal, die Augen aufschlug und senkte. Lächelnd, mit einem halblauten Wort in seiner weich verschwommenen Sprache nahm er seinen Platz ein, und jetzt zumal, da er dem Schauenden sein genaues Profil zuwandte, erstaunte dieser aufs neue, ja erschrak über die wahrhaft gottähnliche Schönheit des Menschenkindes. Der Knabe trug heute einen leichten Blusenanzug aus blau und weiß gestreiftem Waschstoff mit rotseidener Masche auf der Brust und am Halse von einem einfachen weißen Stehkragen abgeschlossen. Auf diesem Kragen aber, der nicht einmal sonderlich elegant zum Charakter des Anzugs passen wollte, ruhte die Blüte des Hauptes in unvergleichlichem Liebreiz, -- das Haupt des Eros, vom gelblichen Schmelze parischen Marmors, mit feinen und ernsten Brauen, Schläfen und Ohr vom rechtwinklig einspringenden Geringel des Haares dunkel und weich bedeckt.',
        zh: '他推开玻璃门进来，在一片静寂中斜穿餐室走向姐姐们的餐桌。无论是上身的仪态、膝盖的屈伸，还是白鞋落地的步履，他的步态都优美绝伦，极其轻盈，既柔美又矜贵，加上一路走来他曾两次朝厅内微转过头、抬起眼帘又旋即垂下的那份孩童式的羞怯，更添动人神采。他面带微笑，用他那温软含混的母语低声说了句什么，便在座位上坐定；尤其在此刻，当他把严整纯正的侧面轮廓转向观望者时，阿申巴赫再度惊叹不已，甚至为这凡间少年真如神明般的绝色美貌感到心惊。少年今天穿一身蓝白条纹耐洗布料的轻便罩衫套装，胸前系着红绸蝴蝶结，领口收束于一道素朴的白色小立领。而在这道与整身衣服格调甚至算不上特别相称的衣领之上，那颗头颅宛如花朵般绽放着无与伦比的娇美风姿——那是爱神厄洛斯的头颅，泛着[帕罗斯岛大理石]{#g-tv-03-10}温润微黄的釉泽，双眉纤秀而庄重，太阳穴与耳廓被直角折入的簇簇深色卷发柔和地掩映着。',
        glosses: [
          {
            id: 'g-tv-03-10',
            anchor: '帕罗斯岛大理石',
            content:
              '德语 **parischer Marmor**，产自爱琴海帕罗斯岛（Paros）的顶级半透明细晶白大理石，质地温润如脂，受光后呈象牙般微黄光泽；古希腊古典晚期大师普拉克西特列斯（曾塑著名的帕罗斯岛《厄洛斯像》）尤善用此石材表现少年神祇肌肤的质感。',
          },
        ],
      },
      {
        id: 'tv-03-p54',
        type: 'paragraph',
        num: '§ 54',
        original:
          'Gut, gut, dachte Aschenbach mit jener fachmännisch kühlen Billigung, in welche Künstler zuweilen einem Meisterwerk gegenüber ihr Entzücken, ihre Hingerissenheit kleiden. Und weiter dachte er: Wahrhaftig, erwarteten mich nicht Meer und Strand, ich bliebe hier, so lange du bleibst! So aber ging er denn, ging unter den Aufmerksamkeiten des Personals durch die Halle, die große Terrasse hinab und gerade aus über den Brettersteg zum abgesperrten Strand der Hotelgäste. Er ließ sich von dem barfüßigen Alten, der sich in Leinwandhose, Matrosenbluse und Strohhut dort unten als Bademeister tätig zeigte, die gemietete Strandhütte zuweisen, ließ Tisch und Sessel hinaus auf die sandig bretterne Plattform stellen und machte sich\'s bequem in dem Liegestuhl, den er weiter zum Meere hin in den wachsgelben Sand gezogen hatte.',
        zh: '妙，真妙，阿申巴赫心想，摆出艺术家面对一件杰作时常用来掩饰内心狂喜与倾倒的那副行家式的冷静赞许姿态。紧接着他又想：说真的，要不是大海和沙滩还在外头等着我，你在厅里坐多久，我就在这儿陪你坐多久！不过他终究还是起了身，在侍应人员的殷勤致礼中穿过大厅，走下大露台，顺着木板栈道径直走向专供本旅馆住客使用的围栏海滩。海滩下，一个赤着双脚、身穿亚麻长裤和水手罩衫、头戴草帽的老汉正充当海滨管理员忙前忙后；阿申巴赫让他领到自己租下的那间沙滩木屋前，叫人把桌椅搬到覆着细沙的木板前廊上，又把躺椅往海边拉出一段，搁在蜡黄色的沙滩上，舒舒服服地躺了下来。',
      },
      {
        id: 'tv-03-p55',
        type: 'paragraph',
        num: '§ 55',
        original:
          'Das Strandbild, dieser Anblick sorglos sinnlich genießender Kultur am Rande des Elementes, unterhielt und erfreute ihn wie nur je. Schon war die graue und flache See belebt von watenden Kindern, Schwimmern, bunten Gestalten, welche, die Arme unter dem Kopf verschränkt, auf den Sandbänken lagen. Andere ruderten in kleinen rot und blau gestrichenen Booten ohne Kiel und kenterten lachend. Vor der gedehnten Zeile der Capannen, auf deren Plattformen man wie auf kleinen Veranden saß, gab es spielende Bewegung und träg hingestreckte Ruhe, Besuche und Geplauder, sorgfältige Morgeneleganz neben der Nacktheit, die keck-behaglich die Freiheiten des Ortes genoß. Vorn auf dem feuchten und festen Sande lustwandelten Einzelne in weißen Bademänteln, in weiten, starkfarbigen Hemdgewändern. Eine vielfältige Sandburg zur Rechten, von Kindern hergestellt, war rings mit kleinen Flaggen in den Farben aller Länder besteckt. Verkäufer von Muscheln, Kuchen und Früchten breiteten kniend ihre Waren aus. Links, vor einer der Hütten, die quer zur Reihe der übrigen und zum Meere standen und auf dieser Seite einen Abschluß des Strandes bildeten, kampierte eine russische Familie: Männer mit Bärten und großen Zähnen, mürbe und träge Frauen, ein baltisches Fräulein, das an einer Staffelei sitzend unter Ausrufen der Verzweiflung das Meer malte, zwei gutmütig-häßliche Kinder, eine alte Magd im Kopftuch und mit zärtlich unterwürfigen Sklavenmanieren. Dankbar genießend lebten sie dort, riefen unermüdlich die Namen der unfolgsam sich tummelnden Kinder, scherzten vermittelst weniger italienischer Worte lange mit dem humoristischen Alten, von dem sie Zuckerwerk kauften, küßten einander auf die Wangen und kümmerten sich um keinen Beobachter ihrer menschlichen Gemeinschaft.',
        zh: '眼前这幅海滩风情画——在原始自然元素的边缘无忧无虑尽享感官之乐的文明景象——一如既往地令他赏心悦目。灰蒙蒙的浅海里早已热闹非凡：有蹚水嬉戏的孩童，有畅游的泳客，还有双手交叉垫在脑后仰卧在沙洲上的花花绿绿身影。另一些人划着红蓝两色无龙骨平底小船，笑着闹着翻落水中。绵延成排的沙滩木屋前，人们像坐在自家小游廊里一般坐在木板台座上，有追逐嬉戏的动影，也有慵懒横卧的静姿，串门拜访，闲话家常；考究精致的晨间华服旁，便是大胆惬意地享受海滨自由的赤身裸露。前排湿润结实的沙岸上，三三两两的游人披着白色浴袍或宽大鲜艳的长袍闲庭信步。右侧一座由孩子们堆筑的结构繁复的沙堡，四周插满了各国国旗颜色的小彩旗。兜售贝壳、糕饼与鲜果的小贩跪在沙地上摊开货品。左侧有一排与其余木屋及海岸线垂直相交、在这一端围拢海滩边界的木屋，其中一间门前扎营似地聚着一大家子俄国人：蓄大胡子、长着大板牙的男人们，体态松软慵懒的女人们，一位坐在画架前一面连声绝望哀叹一面画海景的波罗的海德裔小姐，两个憨厚丑陋的小孩，还有一个包头巾、举止间满是温存顺从奴仆习气的老女仆。他们满怀感激地受用着那里的时光，不知疲倦地呼唤着不听话到处乱跑的孩子们的名字，仅凭寥寥几个意大利语单词便同卖甜食给他们的风趣老汉说笑半天，彼此亲吻脸颊，压根儿不管有没有旁观者在打量他们这幅天伦团聚的光景。',
      },
      {
        id: 'tv-03-p56',
        type: 'paragraph',
        num: '§ 56',
        original:
          'Ich will also bleiben, dachte Aschenbach. Wo wäre es besser? Und die Hände im Schoß gefaltet, ließ er seine Augen sich in den Weiten des Meeres verlieren, seinen Blick entgleiten, verschwimmen, sich brechen im eintönigen Dunst der Raumeswüste. Er liebte das Meer aus tiefen Gründen: aus dem Ruheverlangen des schwer arbeitenden Künstlers, der von der anspruchsvollen Vielgestalt der Erscheinungen an der Brust des Einfachen, Ungeheueren sich zu bergen begehrt; aus einem verbotenen, seiner Aufgabe gerade entgegengesetzten und eben darum verführerischen Hange zum Ungegliederten, Maßlosen, Ewigen, zum Nichts. Am Vollkommenen zu ruhen, ist die Sehnsucht dessen, der sich um das Vortreffliche müht; und ist nicht das Nichts eine Form des Vollkommenen? Wie er nun aber so tief ins Leere träumte, ward plötzlich die Horizontale des Ufersaumes von einer menschlichen Gestalt überschnitten, und als er seinen Blick aus dem Unbegrenzten einholte und sammelte, da war es der schöne Knabe, der von links kommend vor ihm im Sande vorüberging. Er ging barfuß, zum Waten bereit, die schlanken Beine bis über die Knie entblößt, langsam, aber so leicht und stolz, als sei er ohne Schuhwerk sich zu bewegen ganz gewöhnt, und schaute sich nach den querstehenden Hütten um. Kaum aber hatte er die russische Familie bemerkt, die dort in dankbarer Eintracht ihr Wesen trieb, als ein Unwetter zorniger Verachtung sein Gesicht überzog. Seine Stirn verfinsterte sich, sein Mund ward emporgehoben, von den Lippen nach einer Seite ging ein erbittertes Zerren, daß die Wange zerriß, und seine Brauen waren so schwer gerunzelt, daß unter ihrem Druck die Augen eingesunken schienen und böse und dunkel darunter hervor die Sprache des Hasses führten. Er blickte zu Boden, blickte noch einmal drohend zurück, tat dann mit der Schulter eine heftig wegwerfende Bewegung und ließ die Feinde im Rücken.',
        zh: '那我就留下来吧，阿申巴赫心想。还有哪儿能比这儿更好呢？他双手交叠在膝头，任凭双目迷失在浩渺无际的海面上，任凭视线滑脱、涣散、折射消融在空旷荒漠般单调的水雾之中。他热爱大海，这背后有着深沉的根由：既源于艰辛劳作的艺术家对安息的渴求——面对万千现象咄咄逼人的繁复多姿，他渴望躲进单纯而浩瀚无垠之物的怀抱；也源于一种违犯禁忌、同他的造型使命针锋相对、却也正因如此而分外诱人的隐秘倾向——向往那毫无区划、无度无边、永恒不灭之境，向往虚无。在完美之中安息，乃是苦苦追求卓越之人的深心渴慕；而虚无，难道不正是完美的一种形态吗？然而，正当他如此深沉地对着虚空出神之际，水天相接的海岸横线忽然被一个人的身影截断；当他从无边无际之中收回并聚拢目光时，只见从左侧踏沙走过他面前的，正是那个俊美少年。少年赤着双脚准备下水蹚浪，一双修长的小腿裸露至膝盖上方，步履舒缓，却走得那样轻盈高傲，仿佛平日里早已惯于不穿鞋袜行走一般，一面转头朝那排横向木屋打量过去。可是他才一眼瞥见正在那边和乐融融享福的俄国一家人，一场愤怒轻蔑的风暴便霎时掠过他的脸庞。他的额头阴沉下来，嘴角猛地向上挑起，双唇愤恨地朝一侧抽紧，扯得脸颊都变了形，双眉更是重重紧锁，压得一双眼睛仿佛深深陷了进去，从眉骨底下凶狠阴郁地射出仇恨的语言。他低头看了一眼地面，又满怀敌意地回头瞪了一眼，随后猛地把肩膀轻蔑地一甩，将仇敌抛在了身后。',
      },
      {
        id: 'tv-03-p57',
        type: 'paragraph',
        num: '§ 57',
        original:
          'Eine Art Zartgefühl oder Erschrockenheit, etwas wie Achtung und Scham, veranlaßte Aschenbach, sich abzuwenden, als ob er nichts gesehen hätte; denn dem ernsten Zufallsbeobachter der Leidenschaft widerstrebt es, von seinen Wahrnehmungen auch nur vor sich selber Gebrauch zu machen. Er war aber erheitert und erschüttert zugleich, das heißt: beglückt. Dieser kindische Fanatismus, gerichtet gegen das gutmütigste Stück Leben, -- er stellte das Göttlich-Nichtssagende in menschliche Beziehungen; er ließ ein kostbares Bildwerk der Natur, das nur zur Augenweide getaugt hatte, einer tieferen Teilnahme wert erscheinen; und er verlieh der ohnehin durch Schönheit bedeutenden Gestalt des Halbwüchsigen eine politisch-geschichtliche Folie, die gestattete, ihn über seine Jahre ernst zu nehmen.',
        zh: '一种体贴分寸感或猝然惊悸，某种近乎敬意与羞惭的心情，促使阿申巴赫连忙转开目光，仿佛什么也没有看见；因为一个严肃的人若是偶然撞见了旁人真情激荡的瞬间，哪怕只是在自己心底里拿这番窥见去咀嚼把玩，也会觉得有失厚道。然而他既觉欣然莞尔，又觉心旌摇撼——换言之，他感到满心幸福。这股冲着人世间最憨厚无害的一角生活发泄出来的孩童式狂热偏执，将原本空洞无言的神圣之美置入了人间的爱憎关系之中；它使一件原本只堪供人饱享眼福的大自然珍贵雕像，显得值得倾注更深沉的关切；并且给这位本已凭美貌引人瞩目的半大少年衬上了一层政治与历史的背景底色，使人有理由超越他的稚龄而郑重看待他。',
      },
      {
        id: 'tv-03-p58',
        type: 'paragraph',
        num: '§ 58',
        original:
          'Noch abgewandt, lauschte Aschenbach auf die Stimme des Knaben, seine helle, ein wenig schwache Stimme, mit der er sich von weitem schon den um die Sandburg beschäftigten Gespielen grüßend anzukündigen suchte. Man antwortete ihm, indem man ihm seinen Namen oder eine Koseform seines Namens mehrfach entgegenrief, und Aschenbach horchte mit einer gewissen Neugier darauf, ohne Genaueres erfassen zu können, als zwei melodische Silben wie »Adgio« oder öfter noch »Adgiu« mit rufend gedehntem u-Laut am Ende. Er freute sich des Klanges, er fand ihn in seinem Wohllaut dem Gegenstande angemessen, wiederholte ihn im Stillen und wandte sich befriedigt seinen Briefen und Papieren zu.',
        zh: '阿申巴赫依旧转开着脸，倾听那少年的嗓音——他正用清亮却略显单薄的嗓音，远远地向围在沙堡旁忙碌的玩伴们打招呼报信。伙伴们纷纷回礼，接连好几声朝他呼喊他的名字或是乳名昵称；阿申巴赫颇带几分好奇地凝神细听，却听不出确切拼法，只捕捉到两个悦耳如乐音的音节，听着像是「阿焦」，更多时候则像是末尾拖长了呼唤尾音 u 的「阿揪」。他很喜欢这个音响，觉得如此婉转悦耳的读音与少年本人再相称不过，便在心底默念了几遍，心满意足地低头处理起手头的信件与文稿来。',
      },
      {
        id: 'tv-03-p59',
        type: 'paragraph',
        num: '§ 59',
        original:
          'Seine kleine Reiseschreibmappe auf den Knien, begann er, mit dem Füllfederhalter diese und jene Korrespondenz zu erledigen. Aber nach einer Viertelstunde schon fand er es schade, die Situation, die genießenswerteste, die er kannte, so im Geist zu verlassen und durch gleichgültige Tätigkeit zu versäumen. Er warf das Schreibzeug beiseite, er kehrte zum Meere zurück, und nicht lange, so wandte er, abgelenkt von den Stimmen der Jugend am Sandbau, den Kopf bequem an der Lehne des Stuhles nach rechts, um sich nach dem Treiben und Bleiben des trefflichen Adgio wieder umzutun.',
        zh: '他把旅行小写字夹搁在膝头，拿起自来水笔动手回复几封信函。然而才过了一刻钟，他便觉得身处平生所知最值得受用的佳境之中，心思却这样抽身离开、把大好光阴荒废在无关紧要的俗务上，未免太可惜了。于是他把纸笔丢在一旁，重又面向大海；没过多久，沙堡那边少男少女的喧笑声便引开了他的注意，他索性舒舒服服地把头靠在椅背上转向右侧，重新打量起那位可爱的阿焦在干什么、待在哪里。',
      },
      {
        id: 'tv-03-p60',
        type: 'paragraph',
        num: '§ 60',
        original:
          'Der erste Blick fand ihn; die rote Masche auf seiner Brust war nicht zu verfehlen. Mit anderen beschäftigt, eine alte Planke als Brücke über den feuchten Graben der Sandburg zu legen, gab er rufend und mit dem Kopfe winkend seine Anweisungen zu diesem Werk. Es waren da mit ihm ungefähr zehn Genossen, Knaben und Mädchen, von seinem Alter und einige jünger, die in Zungen, polnisch, französisch und auch in Balkan-Idiomen durcheinander schwatzten. Aber sein Name war es, der am öftesten erklang. Offenbar war er begehrt, umworben, bewundert. Einer namentlich, Pole gleich ihm, ein stämmiger Bursche, der ähnlich wie »Jaschu« gerufen wurde, mit schwarzem, pomadisiertem Haar und leinenem Gürtelanzug, schien sein nächster Vasall und Freund. Sie gingen, als für diesmal die Arbeit am Sandbau beendigt war, umschlungen den Strand entlang, und der, welcher »Jaschu« gerufen wurde, küßte den Schönen.',
        zh: '一眼便找到了他；他胸前那个红蝴蝶结醒目得绝不会看漏。他正和伙伴们一道忙碌，要把一块旧木板架在沙堡潮湿的护城壕上权充吊桥，一面出声吆喝、点头示意，指挥着这项工程。围在他身边的约莫有十来个玩伴，有男有女，有的与他同龄，有的略小几岁，正操着波兰语、法语以及巴尔干诸方言七嘴八舌地喧嚷着。然而在众口呼唤中响起得最频繁的，始终是他的名字。显然，他是众人争相亲近、百般献殷勤、仰慕倾倒的中心。其中尤其有一个同他一样是波兰人的敦实少年——大家管他叫作类似「亚舒」的名字，一头黑发抹得油亮，身穿亚麻束带套装——看样子是他最贴身的附庸兼挚友。这一轮沙堡工程告一段落后，两人便搂着肩膀沿沙滩并肩走去，那个名叫「亚舒」的少年还亲吻了这位美少年。',
      },
      {
        id: 'tv-03-p61',
        type: 'paragraph',
        num: '§ 61',
        original:
          'Aschenbach war versucht, ihm mit dem Finger zu drohen. »Dir aber rat ich Kritobulos«, dachte er lächelnd, »geh ein Jahr auf Reisen! Denn soviel brauchst du mindestens Zeit zur Genesung.« Und dann frühstückte er große, vollreife Erdbeeren, die er von einem Händler erstand. Es war sehr warm geworden, obgleich die Sonne die Dunstschicht des Himmels nicht zu durchdringen vermochte. Trägheit fesselte den Geist, indes die Sinne die ungeheure und betäubende Unterhaltung der Meeresstille genossen. Zu erraten, zu erforschen, welcher Name es sei, der ungefähr »Adgio« lautete, schien dem ernsten Mann eine angemessene, vollkommen ausfüllende Aufgabe und Beschäftigung. Und mit Hilfe einiger polnischer Erinnerungen stellte er fest, daß »Tadzio« gemeint sein müsse, die Abkürzung von »Tadeusz« und im Anrufe »Tadziu« lautend. Tadzio badete. Aschenbach, der ihn aus den Augen verloren hatte, entdeckte seinen Kopf, seinen Arm, mit dem er rudernd ausholte, weit draußen im Meer; denn das Meer mochte flach sein bis weit hinaus. Aber schon schien man besorgt um ihn, schon riefen Frauenstimmen nach ihm von den Hütten, stießen wiederum diesen Namen aus, der den Strand beinahe wie eine Losung beherrschte und mit seinen weichen Mitlauten, seinem gezogenen u-Ruf am Ende, etwas zugleich Süßes und Wildes hatte: »Tadziu, Tadziu!« Er gehorchte, er lief, das widerstrebende Wasser mit den Beinen zu Schaum schlagend, zurückgeworfenen Kopfes durch die Flut; und zu sehen, wie die lebendige Gestalt, vormännlich hold und herb, mit triefenden Locken und schön wie ein zarter Gott, herkommend aus den Tiefen von Himmel und Meer, dem Elemente entstieg und entrann: Dieser Anblick gab mythische Vorstellungen ein, er war wie Dichterkunde von anfänglichen Zeiten, vom Ursprung der Form und von der Geburt der Götter. Aschenbach lauschte mit geschlossenen Augen auf diesen in seinem Innern antönenden Gesang; und abermals dachte er, daß es hier gut sei und daß er bleiben wolle.',
        zh: '阿申巴赫差点儿想伸出手指去点点那个冒失鬼，吓唬他一下。[「克里托布洛斯啊，我倒要奉劝你：出门远游一年去吧！因为你至少得花这么多时间才有望痊愈。」]{#g-tv-03-11}他微笑着在心里念道。随后，他从小贩手里买来一捧颗大熟透的草莓，当作上午点心吃了起来。尽管阳光仍穿不透天幕上的水雾层，天气却已变得十分炎热。慵懒缚住了心智，感官却尽情领略着静谧大海浩瀚而又催人迷醉的款待。猜度并考证那个听起来近似「阿焦」的名字究竟是什么字眼，在这位严肃的作家看来，俨然是一项恰如其分、足以占满全部心神的课题与消遣。借助记忆里残存的些许波兰语知识，他终于考定：那名字必定是「[塔齐奥]{#g-tv-03-12}」，即「塔德乌什」的昵称缩略，而在呼唤时则变格读作「塔齐乌」。塔齐奥下海游泳去了。一度失去了他踪影的阿申巴赫，老远在外海海面上发现了他的头颅和划水挥动的手臂——想来这片海滩往外延伸极远都依旧很浅。然而岸上似乎已经有人替他担心起来，沙滩木屋那边已有几道女声在呼唤他，再一次喊出了那个几乎像暗号口令一般主宰着整片海滩的名字——柔和的辅音配上末尾拖长的 u 音呼唤，听来既甜美又透着几分蛮野：「塔齐乌，塔齐乌！」他听话地折回身来，仰着头，双腿把阻挡去路的海水踢踏得白沫飞溅，在波浪间奔跑上岸；看着这具鲜活的躯体，带着尚未长成男子的娇美与清冽，湿淋淋的卷发滴着水珠，美得宛如一位纤秀的少年神祇，从天空与大海的深处走来，破水而出，踏浪登岸：这一景象唤起了种种神话联想，恍如诗人传唱的太古遗闻，诉说着形式的起源与诸神的诞生。阿申巴赫闭上双眼，倾听着自己内心深处悄然奏响的这阕歌声；他再一次暗想：这地方真好，他要留下来。',
        glosses: [
          {
            id: 'g-tv-03-11',
            anchor: '「克里托布洛斯啊，我倒要奉劝你：出门远游一年去吧！因为你至少得花这么多时间才有望痊愈。」',
            content:
              '典出古希腊色诺芬《回忆苏格拉底》第一卷第三章第 13 节。青年克里托布洛斯（Kritobulos）曾亲吻美少年（阿尔基比亚德之子），苏格拉底在同色诺芬论及此事时斥之为莽撞涉险，戏言美貌少年的吻比毒蜘蛛噬咬更能令人神魂颠倒、丧失自由，遂奉劝克里托布洛斯离乡远游一年以求痊愈。',
          },
          {
            id: 'g-tv-03-12',
            anchor: '塔齐奥',
            content:
              '波兰语常见教名**塔德乌什**（**Tadeusz**，如波兰民族英雄柯斯丘什科及密茨凯维奇民族史诗《潘·塔德乌什》，加上前文少年仇视俄国游客的细节，点明其为被沙俄瓜分统治下的波兰贵族子弟）的爱称 **Tadzio**（波兰语读音近 `[ˈtadʑɔ]`，故初听似「阿焦」）；波兰语保留名词呼格屈折，呼唤时词尾 **-o** 变为 **-u**（**Tadziu**）。现实原型为波兰贵族少年瓦迪斯瓦夫·莫斯（Władysław Moes，1900—1986），1911 年 5—6 月随家人下榻丽都岛海滨浴场大饭店；前文其挚友「亚舒」（波兰语 **Jasiu**，Jan 的昵称）原型为同行的波兰少年扬·福达科夫斯基。',
          },
        ],
      },
      {
        id: 'tv-03-p62',
        type: 'paragraph',
        num: '§ 62',
        original:
          'Später lag Tadzio, vom Bade ausruhend, im Sande, gehüllt in sein weißes Laken, das unter der rechten Schulter durchgezogen war, den Kopf auf den bloßen Arm gebettet; und auch wenn Aschenbach ihn nicht betrachtete, sondern einige Seiten in seinem Buche las, vergaß er fast niemals, daß jener dort lag und daß es ihn nur eine leichte Wendung des Kopfes nach rechts kostete, um das Bewunderungswürdige zu erblicken. Beinahe schien es ihm, als säße er hier, um den Ruhenden zu behüten, -- mit eigenen Angelegenheiten beschäftigt und dabei doch in beständiger Wachsamkeit für das edle Menschenbild dort zur Rechten, nicht weit von ihm. Und eine väterliche Huld, die gerührte Hinneigung dessen, der sich opfernd im Geiste das Schöne zeugt, zu dem, der die Schönheit hat, erfüllte und bewegte sein Herz.',
        zh: '过后，游罢上岸歇息的塔齐奥躺在沙滩上，身上裹着从右腋下斜穿过来的白浴巾，头枕在裸露的手臂上；哪怕阿申巴赫并未看他，而是在低头读几页书，也几乎一刻不曾忘记少年就躺在那边，只需把头轻轻往右一偏，便能望见这令人赞叹的造物。他甚至觉得自己坐在这里仿佛就是为了守护这位歇息的少年——一面忙着自己的事，一面却始终警觉地看护着右侧不远处那尊高贵的人体形象。一股慈父般的温情，一种在精神中献祭自我以孕育美的人对天然拥有美的人所怀有的感动倾慕，充溢并摇荡着他的心房。',
      },
      {
        id: 'tv-03-p63',
        type: 'paragraph',
        num: '§ 63',
        original:
          'Nach Mittag verließ er den Strand, kehrte ins Hotel zurück und ließ sich hinauf vor sein Zimmer fahren. Er verweilte dort drinnen längere Zeit vor dem Spiegel und betrachtete sein graues Haar, sein müdes und scharfes Gesicht. In diesem Augenblick dachte er an seinen Ruhm und daran, daß Viele ihn auf den Straßen kannten und ehrerbietig betrachteten, um seines sicher treffenden und mit Anmut gekrönten Wortes willen, -- rief alle äußeren Erfolge seines Talentes auf, die ihm irgend einfallen wollten und gedachte sogar seiner Nobilitierung. Er begab sich dann zum Lunch hinab in den Saal und speiste an seinem Tischchen. Als er nach beendeter Mahlzeit den Lift bestieg, drängte junges Volk, das gleichfalls vom Frühstück kam, ihm nach in das schwebende Kämmerchen, und auch Tadzio trat ein. Er stand ganz nahe bei Aschenbach, zum ersten Male so nah, daß dieser ihn nicht in bildmäßigem Abstand, sondern genau, mit den Einzelheiten seiner Menschlichkeit wahrnahm und erkannte. Der Knabe ward angeredet von irgend jemandem, und während er mit unbeschreiblich lieblichem Lächeln antwortete, trat er schon wieder aus, im ersten Stockwerk, rückwärts, mit niedergeschlagenen Augen. Schönheit macht schamhaft, dachte Aschenbach und bedachte sehr eindringlich, warum. Er hatte jedoch bemerkt, daß Tadzios Zähne nicht recht erfreulich waren: etwas zackig und blaß, ohne den Schmelz der Gesundheit und von eigentümlich spröder Durchsichtigkeit wie zuweilen bei Bleichsüchtigen. Er ist sehr zart, er ist kränklich, dachte Aschenbach. Er wird wahrscheinlich nicht alt werden. Und er verzichtete darauf, sich Rechenschaft über ein Gefühl der Genugtuung oder Beruhigung zu geben, das diesen Gedanken begleitete.',
        zh: '午后他离开海滩回到旅馆，乘电梯上楼进屋。他在房内镜子前驻足良久，端详自己花白的头发、疲惫而线条冷峻的面庞。这一刻，他想起了自己的盛名，想起街上许多人都认得他，都因他那精准中的而又冠绝优雅的文辞而满怀敬意地注视他——他把一时想得起来的才华所获外在殊荣悉数在脑海中召唤了一遍，甚至连受封贵族的事也想了起来。随后他下楼到大餐厅用午餐，独自坐在小桌旁进食。饭毕他踏进电梯，一群同样刚用完午餐的少男少女跟着他挤进这间悬空升降的小厢房，塔齐奥也走了进来。他就站在紧挨阿申巴赫身旁的地方，这是头一回离得如此之近，使阿申巴赫不再是隔着观赏画作般的距离，而是真真切切、连同凡人肉身的一切细微之处将他看得分明。不知谁向少年搭了一句话，他面带难以言喻的甜美微笑作答之际，电梯已停在二楼，他便低垂着眼帘倒退着走了出去。美貌使人羞怯，阿申巴赫心想，并极其深入地思索起其中的缘由。不过他刚才也留意到，塔齐奥的牙齿并不怎么令人满意：齿缘略呈锯齿状，色泽苍白，缺少健康牙釉的光润，透出贫血病患者身上偶见的某种奇异而脆弱的半透明感。他体质非常娇弱，多半有些病根，阿申巴赫心想。他恐怕活不到高寿。伴随这一念头，心底竟浮起一丝欣慰或释然之感，至于这股感觉究竟从何而来，他却不愿向自己深究。',
      },
      {
        id: 'tv-03-p64',
        type: 'paragraph',
        num: '§ 64',
        original:
          'Er verbrachte zwei Stunden auf seinem Zimmer und fuhr am Nachmittag mit dem Vaporetto über die faulriechende Lagune nach Venedig. Er stieg aus bei San Marco, nahm den Tee auf dem Platze und trat dann, seiner hiesigen Tagesordnung gemäß, einen Spaziergang durch die Straßen an. Es war jedoch dieser Gang, der einen völligen Umschwung seiner Stimmung, seiner Entschlüsse herbeiführte.',
        zh: '他在自己房间里歇了两个钟头，下午便搭乘水上巴士横渡散发着腐臭味的潟湖前往威尼斯本岛。他在圣马可码头下船，在广场上喝过午后茶，随后照自己以往旅居此地的日常作息，动身穿街走巷散起步来。然而恰恰是这趟散步，使他的心境与决定发生了一百八十度的大逆转。',
      },
      {
        id: 'tv-03-p65',
        type: 'paragraph',
        num: '§ 65',
        original:
          'Eine widerliche Schwüle lag in den Gassen, die Luft war so dick, daß die Gerüche, die aus Wohnungen, Läden, Garküchen quollen, Öldunst, Wolken von Parfüm und viele andere in Schwaden standen, ohne sich zu zerstreuen. Zigarettenrauch hing an seinem Orte und entwich nur langsam. Das Menschengeschiebe in der Enge belästigte den Spaziergänger, statt ihn zu unterhalten. Je länger er ging, desto quälender bemächtigte sich seiner der abscheuliche Zustand, den die Seeluft zusammen mit dem Scirocco hervorbringen kann, und der zugleich Erregung und Erschlaffung ist. Peinlicher Schweiß brach ihm aus. Die Augen versagten den Dienst, die Brust war beklommen, er fieberte, das Blut pochte im Kopf. Er floh aus den drangvollen Geschäftsgassen über Brücken in die Gänge der Armen: dort behelligten ihn Bettler, und die üblen Ausdünstungen der Kanäle verleideten das Atmen. Auf stillem Platz, einer jener vergessen und verwunschen anmutenden Örtlichkeiten, die sich im Innern Venedigs finden, am Rande eines Brunnens rastend, trocknete er die Stirn und sah ein, daß er reisen müsse.',
        zh: '一股令人作呕的闷热淤积在狭巷间，空气稠浊不堪，从民居、店铺与小饭摊里涌出的种种气味——油烟味、团团香水味以及无数杂臭——凝成一团团浊雾悬在半空，久久散不开去。香烟烟雾停在原处，半晌才慢吞吞飘走。窄巷里摩肩接踵的人潮非但不能替散步者解闷，反倒令他烦躁难耐。走得越久，海风与西罗科热风交汇所能造出的那种既亢奋躁动又瘫软乏力的可憎状态，便越是折磨人地攫住了他。全身冒出黏腻难受的冷汗。双眼昏花发涩，胸口憋闷，浑身发烧，太阳穴里的血管突突狂跳。他逃出拥挤不堪的商业街巷，跨过几座小桥钻进贫民区的陋巷：那里又有乞丐纠缠不休，河道散发的恶臭更熏得人无法呼吸。在威尼斯腹地常见的那种仿佛被世人遗忘、如中魔咒般的僻静小广场上，他坐在古井栏边歇脚，擦去额头的汗水，心里明白过来：自己非离开不可了。',
      },
      {
        id: 'tv-03-p66',
        type: 'paragraph',
        num: '§ 66',
        original:
          'Zum zweitenmal und nun endgültig war es erwiesen, daß diese Stadt bei dieser Witterung ihm höchst schädlich war. Eigensinniges Ausharren erschien vernunftwidrig, die Aussicht auf ein Umschlagen des Windes ganz ungewiß. Es galt rasche Entscheidung. Schon jetzt nach Hause zurückzukehren, verbot sich. Weder Sommer- noch Winterquartier war bereit, ihn aufzunehmen. Aber nicht nur hier gab es Meer und Strand, und anderwärts fanden sie sich ohne die böse Zutat der Lagune und ihres Fieberdunstes. Er erinnerte sich eines kleinen Seebades nicht weit von Triest, das man ihm rühmlich genannt hatte. Warum nicht dorthin? Und zwar ohne Verzug, damit der abermalige Aufenthaltswechsel sich noch lohne. Er erklärte sich für entschlossen und stand auf. Am nächsten Gondelhalteplatz nahm er ein Fahrzeug und ließ sich durch das trübe Labyrinth der Kanäle, unter zierlichen Marmorbalkonen hin, die von Löwenbildern flankiert waren, um glitschige Mauerecken, vorbei an trauernden Palastfassaden, die große Firmenschilder im Abfall schaukelnden Wasser spiegelten, nach San Marco leiten. Er hatte Mühe, dorthin zu gelangen, denn der Gondolier, der mit Spitzenfabriken und Glasbläsereien im Bunde stand, versuchte überall, ihn zu Besichtigung und Einkauf abzusetzen, und wenn die bizarre Fahrt durch Venedig ihren Zauber zu üben begann, so tat der beutelschneiderische Geschäftsgeist der gesunkenen Königin das seine, den Sinn wieder verdrießlich zu ernüchtern.',
        zh: '这已经是第二次，而且是铁板钉钉地证实了：一旦遇上这种天气，这座城市对他的身体可谓贻害无穷。固执硬撑下去显然违背理性，而风向何时能转更是渺茫难期。必须当机立断。现在就打道回府是行不通的：不论夏季山庄还是冬季城宅，眼下都还没收拾妥当接纳他。然而世上并非只有此地才有大海与沙滩，别处照样找得到，而且还没有潟湖及其热病瘴气这味恶毒的添头。他想起离的里雅斯特不远有一处海滨小浴场，曾听人交口称赞过。何不前往那里去？而且必须刻不容缓，这样再换一次住处才算值得。他宣告自己心意已决，随即站起身来。他在最近的一处贡多拉停靠站雇了一艘船，穿过浑浊迷宫般的水道网，从两侧雕着石狮的精致大理石阳台下方滑过，绕过湿滑的墙角，掠过一排排神色凄凉、把巨幅商号招牌倒映在漂浮垃圾的水面上的古老宫殿立面，直往圣马可码头驶去。要顺顺当当赶到码头可真不容易，因为船夫同几家花边作坊和吹玻璃工场串通一气，一路上处处想把他拉上岸去参观购物；每当穿行威尼斯水巷的奇幻航程刚开始施展魔力，这位没落海洋女王唯利是图、敲骨吸髓的市侩习气便立刻大显身手，搅得人满心败兴地清醒过来。',
      },
      {
        id: 'tv-03-p67',
        type: 'paragraph',
        num: '§ 67',
        original:
          'Ins Hotel zurückgekehrt, gab er noch vor dem Diner im Bureau die Erklärung ab, daß unvorhergesehene Umstände ihn nötigten, morgen früh abzureisen. Man bedauerte, man quittierte seine Rechnung. Er speiste und verbrachte den lauen Abend, Journale lesend, in einem Schaukelstuhl auf der rückwärtigen Terrasse. Bevor er zur Ruhe ging, machte er sein Gepäck vollkommen zur Abreise fertig.',
        zh: '回到旅馆后，还没等开晚饭，他便到账房声明：因突发意外情况，明晨不得不动身离店。店方连声惋惜，替他结清了账单。用过晚餐后，他在后院露台的摇椅里翻阅报刊，度过了温吞闷热的夜晚。就寝之前，他把全部行李彻底收拾停当，以备次日启程。',
      },
      {
        id: 'tv-03-p68',
        type: 'paragraph',
        num: '§ 68',
        original:
          'Er schlief nicht zum besten, da der bevorstehende Wiederaufbruch ihn beunruhigte. Als er am Morgen die Fenster öffnete, war der Himmel bezogen nach wie vor, aber die Luft schien frischer, und -- es begann auch schon seine Reue. War diese Kündigung nicht überstürzt und irrtümlich, die Handlung eines kranken und unmaßgeblichen Zustandes gewesen? Hätte er sie ein wenig zurückbehalten, hätte er es, ohne so rasch zu verzagen, auf den Versuch einer Anpassung an die venezianische Luft oder auf Besserung des Wetters ankommen lassen, so stand ihm jetzt, statt Hast und Last, ein Vormittag am Strande gleich dem gestrigen bevor. Zu spät. Nun mußte er fortfahren, zu wollen, was er gestern gewollt hatte. Er kleidete sich an und fuhr um acht Uhr zum Frühstück ins Erdgeschoß hinab.',
        zh: '由于即将再度拔营启程搅得心神不宁，他这一夜睡得并不安稳。清晨推开窗户时，天空虽依旧阴云密布，空气却似乎清新了不少——而他的悔意，就在这一刻已经萌生了。昨天退房岂不是太草率、太失策了，岂不是一时病体不适、不足为凭之下的冲动之举吗？倘若他当时稍稍忍耐片刻，不要那样轻易灰心丧气，姑且试着适应一下威尼斯的气候，或者等等看天气会不会好转，那么眼下等着他的，便不是一阵慌乱奔波的苦差，而又是像昨天上午那样在海滩上度过的悠闲晨光了。太迟了。如今他只得硬着头皮继续贯彻自己昨天定下的主意。他穿戴整齐，八点钟乘电梯下到底层用早餐。',
      },
      {
        id: 'tv-03-p69',
        type: 'paragraph',
        num: '§ 69',
        original:
          'Der Büfettraum war, als er eintrat, noch leer von Gästen. Einzelne kamen, während er saß und das Bestellte erwartete. Die Teetasse am Munde, sah er die polnischen Mädchen nebst ihrer Begleiterin sich einfinden; streng und morgenfrisch, mit geröteten Augen schritten sie zu ihrem Tisch in der Fensterecke. Gleich darauf näherte sich ihm der Portier mit gezogener Mütze und mahnte zum Aufbruch. Das Automobil stehe bereit, ihn und andere Reisende nach dem Hotel »Excelsior« zu bringen, von wo das Motorboot die Herrschaften durch den Privatkanal der Gesellschaft zum Bahnhof befördern werde. Die Zeit dränge. -- Aschenbach fand, daß sie das nicht im mindesten tue. Mehr als eine Stunde blieb bis zur Abfahrt seines Zuges. Er ärgerte sich an der Gasthofsitte, den Abreisenden vorzeitig aus dem Hause zu schaffen und bedeutete dem Portier, daß er in Ruhe zu frühstücken wünsche. Der Mann zog sich zögernd zurück, um nach fünf Minuten wieder aufzutreten. Unmöglich, daß der Wagen länger warte. Dann möge er fahren und seinen Koffer mitnehmen, entgegnete Aschenbach gereizt. Er selbst wolle zur gegebenen Zeit das öffentliche Dampfboot benutzen und bitte, die Sorge um sein Fortkommen ihm selber zu überlassen. Der Angestellte verbeugte sich. Aschenbach, froh, die lästigen Mahnungen abgewehrt zu haben, beendete seinen Imbiß ohne Eile, ja ließ sich sogar noch vom Kellner Tagesblätter reichen. Die Zeit war recht knapp geworden, als er aufstand. Es fügte sich, daß im selben Augenblick Tadzio durch die Glastür hereinkam.',
        zh: '他走进自助早餐厅时，厅里还没有一位住客。等他坐下等候早点端上来的当儿，才零星进来几个人。他举着茶杯凑到唇边，看见那几个波兰姑娘由女教师陪同走了进来；她们神色端严而带着晨起的清爽，眼圈微红，迈步走向靠窗角落的餐桌。紧接着，门房脱帽走上前提醒他该动身了：汽车已在门外备好，专候送他和另外几位旅客前往埃克塞尔西奥饭店，再从那里换乘汽艇经酒店公司的私家水道直达火车站。时间紧迫。——阿申巴赫却觉得时间半点也不紧迫。离他那班列车发车还有足足一个多钟头呢。旅馆惯爱把离店旅客早早轰出门去，这种规矩令他大为光火，他便向门房表明自己想安安静静吃完早饭。门房迟疑着退了下去，五分钟后却又折了回来，说是汽车断断不能再等了。阿申巴赫恼火地回敬道：那就让车先走，把他的大衣箱拉去好了；他本人到钟点自会搭乘公共小火轮过去，劳驾把赶路的事留给他自己操心。门房鞠躬退下。阿申巴赫庆幸挡回了这番讨厌的催促，不慌不忙地用完早点，甚至还叫侍者拿来当天的报纸翻阅。等他站起身来时，时间确实已经相当紧迫了。恰巧就在这一瞬间，塔齐奥推开玻璃门走了进来。',
      },
      {
        id: 'tv-03-p70',
        type: 'paragraph',
        num: '§ 70',
        original:
          'Er kreuzte, zum Tische der Seinen gehend, den Weg des Aufbrechenden, schlug vor dem grauhaarigen, hochgestirnten Mann bescheiden die Augen nieder, um sie nach seiner lieblichen Art sogleich wieder weich und voll zu ihm aufzuschlagen und war vorüber. Adieu, Tadzio! dachte Aschenbach. Ich sah dich kurz. Und indem er gegen seine Gewohnheit das Gedachte wirklich mit den Lippen ausbildete und vor sich hinsprach, fügte er hinzu: Sei gesegnet! -- Er hielt dann Abreise, verteilte Trinkgelder, ward von dem kleinen leisen Manager im französischen Gehrock verabschiedet und verließ das Hotel zu Fuß, wie er gekommen, um sich, gefolgt von dem Handgepäck tragenden Hausdiener, durch die weiß blühende Allee quer über die Insel zur Dampferbrücke zu begeben. Er erreicht sie, er nimmt Platz, -- und was folgte, war eine Leidensfahrt, kummervoll, durch alle Tiefen der Reue.',
        zh: '少年朝家人餐桌走去，恰与正要启程的作家迎面交错；在这位白发高额的长者面前，他谦逊地垂下眼帘，旋即又照他那娇美动人的习惯，温柔而饱满地抬眼望了长者一下，便擦身过去了。再见了，塔齐奥！阿申巴赫心想。我见你的时日太短了。紧接着，他竟一反常态，当真翕动双唇，将心中所想低声念了出来，又添上一句：「愿上帝保佑你！」——随后他便办理离店，分发小费，由那位身穿法式礼服、矮小轻声的经理送出门来；一如初来时那样，他步行离开旅馆，身后跟着提手提行李的店役，顺着繁花雪白的林荫大道横穿岛屿，走向小火轮栈桥。他抵达码头，登船落座——而接下来的一路，竟成了一趟愁苦万分、历尽悔恨深渊的受难航程。',
      },
      {
        id: 'tv-03-p71',
        type: 'paragraph',
        num: '§ 71',
        original:
          'Es war die vertraute Fahrt über die Lagune, an San Marco vorbei, den großen Kanal hinauf. Aschenbach saß auf der Rundbank am Buge, den Arm aufs Geländer gestützt, mit der Hand die Augen beschattend. Die öffentlichen Gärten blieben zurück, die Piazzetta eröffnete sich noch einmal in fürstlicher Anmut und ward verlassen, es kam die große Flucht der Paläste, und als die Wasserstraße sich wendete, erschien des Rialto prächtig gespannter Marmorbogen. Der Abschiednehmende schaute, und seine Brust war zerrissen. Die Atmosphäre der Stadt, diesen leis fauligen Geruch von Meer und Sumpf, den zu fliehen es ihn so sehr gedrängt hatte, -- er atmete ihn jetzt in tiefen, zärtlich schmerzlichen Zügen. War es möglich, daß er nicht gewußt, nicht bedacht hatte, wie sehr sein Herz an dem allen hing? Was heute morgen ein halbes Bedauern, ein leiser Zweifel an der Richtigkeit seines Tuns gewesen war, das wurde jetzt zum Harm, zum wirklichen Weh, zu einer Seelennot, so bitter, daß sie ihm mehrmals Tränen in die Augen trieb, und von der er sich sagte, daß er sie unmöglich habe vorhersehen können. Was er als so schwer erträglich, ja, zuweilen als völlig unleidlich empfand, war offenbar der Gedanke, daß er Venedig nie wieder sehen solle, daß dies ein Abschied für immer sei. Denn da sich zum zweiten Male gezeigt hatte, daß die Stadt ihn krank mache, da er sie zum zweiten Male jäh zu verlassen gezwungen war, so hatte er sie ja fortan als einen ihm unmöglichen und verbotenen Aufenthalt zu betrachten, dem er nicht gewachsen war und den wieder aufzusuchen sinnlos gewesen wäre. Ja, er empfand, daß, wenn er jetzt abreise, Scham und Trotz ihn hindern müßten, die geliebte Stadt je wieder zu sehen, der gegenüber er zweimal körperlich versagt hatte; und dieser Streitfall zwischen seelischer Neigung und körperlichem Vermögen schien dem Alternden auf einmal so schwer und wichtig, die physische Niederlage so schmählich, so um jeden Preis hintanzuhalten, daß er die leichtfertige Ergebung nicht begriff, mit welcher er gestern, ohne ernstlichen Kampf, sie zu tragen und anzuerkennen beschlossen hatte.',
        zh: '这正是那段熟稔的水路：横越潟湖，掠过圣马可广场，溯大运河而上。阿申巴赫坐在船头弧形长椅上，手臂支在船栏上，以手遮眼。公共花园抛在了身后，小广场再一次展露出王者般的雍容风姿，旋即也远去了；紧接着迎面展开绵延宏伟的列列宫殿，待水道转弯处，里亚尔托桥飞跨水面的华丽大理石拱券便映入眼帘。辞行之人凝望着这一切，肝肠寸断。这座城市特有的气息，这股昨夜还逼得他急欲逃之夭夭的大海与沼泽微腐气味——此刻他却满怀温柔而刺痛的眷恋，一口接一口深深吸入肺腑。难道他事先竟真的浑然不知、丝毫未曾想到自己的心对这一切依恋到了何等田地吗？今晨原本还只是半带惋惜、对自己这番举动是否得当略存一丝犹疑，此刻却化作了悲愁，化作了切肤之痛，化作了一阵苦涩得几次催出热泪的心灵煎熬，而他暗自告诉自己，这番苦楚是他事先断断无法预料的。令他如此难以承受、甚至一阵阵觉得简直无法忍受的，显然是这样一个念头：他此生再也见不到威尼斯了，这一别便是永诀。因为既然这座城市已经是第二次叫他染病，既然他已经是第二次被迫仓皇撤离，那么从今往后，他就不得不把此地视作一处与自己无缘的禁地——一处他体魄消受不起、重游亦毫无意义的绝地了。是的，他清楚地感觉到，倘若今天就这样一走了之，羞惭与倔强日后也必定会拦着他，叫他再无颜重见这座他曾在它面前两度败下阵来的挚爱之城；在步入暮年的他看来，灵魂眷恋与肉体承受力之间的这场较量霎时间显得如此重大沉重，生理上的败北显得如此屈辱、如此必须不惜一切代价加以挽回，以至于他简直想不通自己昨天怎么竟未作一场认真的搏斗，便那样轻率顺从地决定低头认输了。',
      },
      {
        id: 'tv-03-p72',
        type: 'paragraph',
        num: '§ 72',
        original:
          'Unterdessen nähert sich das Dampfboot dem Bahnhof, und Schmerz und Ratlosigkeit steigen bis zur Verwirrung. Die Abreise dünkt dem Gequälten unmöglich, die Umkehr nicht minder. So ganz zerrissen betritt er die Station. Es ist sehr spät, er hat keinen Augenblick zu verlieren, wenn er den Zug erreichen will. Er will es und will es nicht. Aber die Zeit drängt, sie geißelt ihn vorwärts; er eilt, sich sein Billett zu verschaffen und sieht sich im Tumult der Halle nach dem hier stationierten Beamten der Hotelgesellschaft um. Der Mensch zeigt sich und meldet, der große Koffer sei aufgegeben. Schon aufgegeben? Ja, bestens, -- nach Como. Nach Como? Und aus einem hastigen Hin und Her, aus zornigen Fragen und betretenen Antworten kommt zu Tage, daß der Koffer, schon im Gepäckbeförderungs-Amt des Hotels »Excelsior« zusammen mit anderer, fremder Bagage, in völlig falsche Richtung geleitet wurde.',
        zh: '说话间小火轮已逼近火车站，痛苦与茫然无措步步加剧，直令他心神大乱。在这位饱受煎熬的旅人看来，就此离去固然不可能，半途折返却也同样办不到。他就这样怀着一颗撕裂的心踏进车站。时间已经晚极了，要想赶上火车，一秒钟也耽搁不得。他既想赶上，又不想赶上。然而钟点催人，如鞭子般抽打着他往前走；他急匆匆买好车票，在熙攘嘈杂的候车大厅里四处寻找酒店公司常驻车站的办事员。那人露了面，禀报说那只大衣箱已经办妥托运了。已经托运了？是的，办得妥妥当当——发往科莫了。发往科莫？在一阵急促的往返对质、恼怒的追问与窘迫的支吾声中，真相终于水落石出：原来早在埃克塞尔西奥饭店的行李转运处，那只大衣箱便混在旁人的行李堆里，被发往了南辕北辙的错误方向。',
      },
      {
        id: 'tv-03-p73',
        type: 'paragraph',
        num: '§ 73',
        original:
          'Aschenbach hatte Mühe, die Miene zu bewahren, die unter diesen Umständen einzig begreiflich war. Eine abenteuerliche Freude, eine unglaubliche Heiterkeit erschütterte von innen fast krampfhaft seine Brust. Der Angestellte stürzte davon, um möglicherweise den Koffer noch anzuhalten und kehrte, wie zu erwarten gewesen, unverrichteter Dinge zurück. Da erklärte denn Aschenbach, daß er ohne sein Gepäck nicht zu reisen wünsche, sondern umzukehren und das Wiedereintreffen des Stückes im Bäderhotel zu erwarten entschlossen sei. Ob das Motorboot der Gesellschaft am Bahnhof liege. Der Mann beteuerte, es liege vor der Tür. Er bestimmte in italienischer Suade den Schalterbeamten, den gelösten Fahrschein zurückzunehmen, er schwor, daß depeschiert werden, daß nichts gespart und versäumt werden solle, um den Koffer in Bälde zurückzugewinnen, und -- so fand das Seltsame statt, daß der Reisende, zwanzig Minuten nach seiner Ankunft am Bahnhof, sich wieder im Großen Kanal auf dem Rückweg zum Lido sah.',
        zh: '阿申巴赫好不容易才绷住在这种场合唯一合乎常理的恼怒面孔。一股离奇荒诞的狂喜，一阵难以置信的欢欣，正从他胸腔内部近乎痉挛般地剧烈震荡着。那个办事员飞奔而去，想看看能不能把大衣箱中途截住，结果不出所料，两手空空地跑了回来。于是阿申巴赫当即宣布：没有随身衣箱，他绝不愿动身远行，他决定就此折返，回海滨浴场大饭店坐等这件行李追回送还。他问酒店公司的汽艇是否还停在车站外。办事员赌咒发誓说汽艇就停在大门口。此人施展意大利人悬河般的口才说服售票窗口职员退掉了刚买的车票，又信誓旦旦保证立刻拍发电报，绝不惜一切代价、绝不耽搁半分，定将大衣箱及早追回奉上——就这样，奇事发生了：抵达火车站才二十分钟，这位旅人竟发现自己重又置身大运河上，踏上了返回丽都岛的水路。',
      },
      {
        id: 'tv-03-p74',
        type: 'paragraph',
        num: '§ 74',
        original:
          'Wunderlich unglaubhaftes, beschämendes, komisch traumartiges Abenteuer: Stätten, von denen man eben in tiefster Wehmut Abschied auf immer genommen, vom Schicksal umgewandt und zurückverschlagen, in derselben Stunde noch wiederzusehen! Schaum vor dem Buge, drollig behend zwischen Gondeln und Dampfern lavierend, schoß das kleine, eilfertige Fahrzeug seinem Ziele zu, indes sein Passagier unter der Maske ärgerlicher Resignation die ängstlich-übermütige Erregung eines entlaufenen Knaben verbarg. Noch immer, von Zeit zu Zeit, ward seine Brust bewegt von Lachen über dies Mißgeschick, das, wie er sich sagte, ein Sonntagskind nicht gefälliger hätte heimsuchen können. Es waren Erklärungen zu geben, erstaunte Gesichter zu bestehen, -- dann war, so sagte er sich, alles wieder gut, dann war ein Unglück verhütet, ein schwerer Irrtum richtig gestellt, und alles, was er im Rücken zu lassen geglaubt hatte, eröffnete sich ihm wieder, war auf beliebige Zeit wieder sein... Täuschte ihn übrigens die rasche Fahrt oder kam wirklich zum Überfluß der Wind nun dennoch vom Meere her?',
        zh: '多么奇异得难以置信、令人羞臊而又滑稽如梦的奇遇：刚刚才怀着最深沉的哀愁与之永诀的地方，转眼间竟被命运一把拨转船头吹送回来，在同一个钟头之内再度重逢！敏捷的小汽艇船头劈开白沫，在贡多拉与小火轮之间滑稽而灵巧地左穿右插，箭一般疾驰向目的地；而艇上的乘客则在懊恼无奈的面具底下，暗藏着逃学顽童般既忐忑又雀跃的兴奋。一阵又一阵，想起这桩意外差池，他胸中仍禁不住涌起暗笑；他对自已说，哪怕是天底下最受幸运眷顾的宠儿，也休想碰上比这更遂心如意的倒霉事了。待会儿固然还得解释几句，还得应付几张惊诧的面孔——可那之后，他对自已说，一切便又恢复如初了，一场灾祸得以幸免，一桩大错得以挽回，他原以为已永远抛在身后的一切重又向他敞开怀抱，随他心意想留多久便重归他拥有多久……再说，究竟是汽艇疾驰造成的错觉，还是锦上添花一般，此刻的风果真已经转而从外海吹来了呢？',
      },
      {
        id: 'tv-03-p75',
        type: 'paragraph',
        num: '§ 75',
        original:
          'Die Wellen schlugen gegen die betonierten Wände des schmalen Kanals, der durch die Insel zum Hotel »Excelsior« gelegt ist. Ein automobiler Omnibus erwartete dort den Wiederkehrenden und führte ihn oberhalb des gekräuselten Meeres auf geradem Wege zum Bäder-Hotel. Der kleine schnurrbärtige Manager im geschweiften Gehrock kam zur Begrüßung die Freitreppe herab.',
        zh: '波浪拍打着横贯岛屿通往埃克塞尔西奥饭店的狭窄私家运河水泥护岸。一辆汽车巴士早已在那里等候这位去而复返的旅客，载着他沿俯瞰微起涟漪的海面大道笔直驶回海滨浴场大饭店。那位留八字胡、身穿弧线剪裁燕尾礼服的矮小经理亲自走下露天台阶迎接。',
      },
      {
        id: 'tv-03-p76',
        type: 'paragraph',
        num: '§ 76',
        original:
          'Leise schmeichelnd bedauerte er den Zwischenfall, nannte ihn äußerst peinlich für ihn und das Institut, billigte aber mit Überzeugung Aschenbachs Entschluß, das Gepäckstück hier zu erwarten. Freilich sei sein Zimmer vergeben, ein anderes jedoch, nicht schlechter, sogleich zur Verfügung. »Pas de chance, monsieur«, sagte der schweizerische Liftführer lächelnd, als man hinaufglitt. Und so wurde der Flüchtling wieder einquartiert, in einem Zimmer, das dem vorigen nach Lage und Einrichtung fast vollkommen glich.',
        zh: '经理轻声细语、满脸谦恭地对这桩差池深表歉意，称此事令他本人与本饭店万分难堪，但又满口赞同阿申巴赫留在此地等候行李追回的决定。只是他原先住的那间客房业已另行租出，不过立刻便有另一间毫不逊色的客房可供入住。乘电梯滑升上楼时，那名瑞士籍电梯侍者微笑着用法语说道：「运气不佳呀，先生。」就这样，这位逃亡者重又安顿下来，住进了一间无论朝向还是陈设都与先前那间几乎一模一样的客房。',
      },
      {
        id: 'tv-03-p77',
        type: 'paragraph',
        num: '§ 77',
        original:
          'Ermüdet, betäubt von dem Wirbel dieses seltsamen Vormittags, ließ er sich, nachdem er den Inhalt seiner Handtasche im Zimmer verteilt, in einem Lehnstuhl am offenen Fenster nieder. Das Meer hatte eine blaßgrüne Färbung angenommen, die Luft schien dünner und reiner, der Strand mit seinen Hütten und Booten farbiger, obgleich der Himmel noch grau war. Aschenbach blickte hinaus, die Hände im Schoß gefaltet, zufrieden, wieder hier zu sein, kopfschüttelnd unzufrieden über seinen Wankelmut, seine Unkenntnis der eigenen Wünsche. So saß er wohl eine Stunde, ruhend und gedankenlos träumend. Um Mittag erblickte er Tadzio, der in gestreiftem Leinenanzug mit roter Masche, vom Meere her, durch die Strandsperre und die Bretterwege entlang zum Hotel zurückkehrte. Aschenbach erkannte ihn aus seiner Höhe sofort, bevor er ihn eigentlich ins Auge gefaßt, und wollte etwas denken, wie: »Sieh, Tadzio, da bist ja auch du wieder!« Aber im gleichen Augenblick fühlte er, wie der lässige Gruß vor der Wahrheit seines Herzens hinsank und verstummte, -- fühlte die Begeisterung seines Blutes, die Freude, den Schmerz seiner Seele und erkannte, daß ihm um Tadzios willen der Abschied so schwer geworden war.',
        zh: '被这个古怪上午的一阵旋风折腾得筋疲力尽、头脑发懵，他把手提袋里的随身物品在房内摆开后，便在敞开的窗前一张扶手椅里坐了下来。尽管天空依旧灰蒙蒙的，大海却已呈现出淡绿的色泽，空气似乎变得清爽纯净，点缀着木屋与小船的沙滩也显得色彩鲜明起来。阿申巴赫双手交叠在膝头凝望窗外，既庆幸自己重又回到了这里，又对自己这般朝三暮四、连自己内心真正想要什么都懵然不知而暗自摇头不满。他就这样静静歇息、漫无思绪地出神坐了足足一个钟头。正午时分，他望见塔齐奥身穿系红蝴蝶结的条纹亚麻套装，正从海边穿过沙滩栅栏，顺着木板栈道返回旅馆。阿申巴赫从高处一眼便认出了他——甚至还没等定睛细看便已认出——脑子里正想浮起一句诸如「瞧，塔齐奥，你也又回来啦！」之类的轻松招呼；然而就在同一瞬间，他感觉到这句故作洒脱的问候在自己内心的真相面前颓然坍塌、哑口无言——他感受到了血液里的狂热沸腾，感受到了灵魂深处的欢欣与剧痛，终于幡然醒悟：方才那场离别之所以令他如此痛彻心扉，纯粹是为了塔齐奥的缘故。',
      },
      {
        id: 'tv-03-p78',
        type: 'paragraph',
        num: '§ 78',
        original:
          'Er saß ganz still, ganz ungesehen an seinem hohen Platze und blickte in sich hinein. Seine Züge waren erwacht, seine Brauen stiegen, ein aufmerksames, neugierig geistreiches Lächeln spannte seinen Mund. Dann hob er den Kopf und beschrieb mit beiden, schlaff über die Lehne des Sessels hinabhängenden Armen eine langsam drehende und hebende Bewegung, die Handflächen vorwärts kehrend, so, als deute er ein Öffnen und Ausbreiten der Arme an. Es war eine bereitwillig willkommen heißende, gelassen aufnehmende Gebärde.',
        zh: '他在高处不为人见的窗前静静坐着，向自己的内心深处凝望。他的五官苏醒振奋起来，双眉扬起，一抹专注、好奇而又机敏的微笑牵动了他的嘴角。随后他抬起头来，原本松弛垂落在扶手椅两侧的双臂缓缓翻转抬起，掌心朝前摊开，仿佛做出敞开怀抱、张臂相迎的示意。那是一个欣然欢迎、从容接纳的姿态。',
      },
    ],
  },
];
