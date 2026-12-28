import type { BookSection } from '../../../types/book';

export const qcnPart2Sections: BookSection[] = [
  {
    id: 'qcn-part-2',
    roman: 'II',
    titleOriginal:
      'Critique des critères insuffisants : dynastie, race, langue, religion, intérêts et géographie',
    titleZh: '伪判准辨析：王朝、种族、语言、宗教、利益与地理',
    aiModel: 'Gemini-4-Carbon',
    blocks: [
      {
        id: 'qcn-s2-b01',
        type: 'paragraph',
        num: '§ 01',
        fr: 'À entendre certains théoriciens politiques, une nation est avant tout une dynastie, représentant une ancienne conquête, conquête acceptée d’abord, puis oubliée par la masse du peuple. Selon les politiques dont je parle, le groupement de provinces effectué par une dynastie, par ses guerres, par ses mariages, par ses traités, finit avec la dynastie qui l’a formé. Il est très vrai que la plupart des nations modernes ont été faites par une famille d’origine féodale, qui a contracté mariage avec le sol et qui a été en quelque sorte un noyau de centralisation. Les limites de la France en 1789 n’avaient rien de naturel ni de nécessaire. La large zone que la maison capétienne avait ajoutée à l’étroite lisière du traité de Verdun fut bien l’acquisition personnelle de cette maison. À l’époque où furent faites les annexions, on n’avait l’idée ni des limites naturelles, ni du droit des nations, ni de la volonté des provinces. La réunion de l’Angleterre, de l’Irlande et de l’Écosse fut de même un fait dynastique. L’Italie n’a tardé si longtemps à être une nation que parce que, parmi ses nombreuses maisons régnantes, aucune, avant notre siècle, ne se fit le centre de l’unité. Chose étrange, c’est à l’obscure île de Sardaigne, terre à peine italienne, qu’elle a pris un titre royal[1]. La Hollande, qui s’est créée elle-même, par un acte d’héroïque résolution, a néanmoins contracté un mariage intime avec la maison d’Orange, et elle courrait de vrais dangers le jour où cette union serait compromise.',
        zh: '听某些政治理论家说来，一个民族首先是一个王朝，代表着一场古老的征服——一场起初为民众所接受、继而为大众所遗忘的征服。按照我所说的这些政论家的看法，一个王朝通过战争、联姻与条约将若干省份聚合在一起，这种聚合体也会随着缔造它的王朝一道终结。诚然，大多数现代民族确实是由某个封建出身的家族塑造而成的；这个家族与土地缔结了婚姻，并在某种意义上充当了中央集权的内核。1789 年法兰西的疆界并无任何天然或必然之处。[卡佩王室在《凡尔登条约》那条狭长边地之外陆续添置的广阔地带]{#g-qcn-s2-01}，确系这一王室的私人斩获。在实施那些兼并的年代里，人们既没有天然疆界的观念，也没有民族权利的观念，更没有各省自身意志的观念。英格兰、爱尔兰与苏格兰的联合同样是一桩王朝事实。意大利之所以迟迟未能成为一个民族，原因正在于在她那众多统治王室当中，在我们这个世纪以前，没有任何一家挺身充当统一的中心。说来奇特，她竟是从僻处一隅、几乎算不上意大利土地的[撒丁岛]{#g-qcn-s2-02}那里取得了王号[^qcn-fn01]。至于凭着一桩英勇决断之举自我创立的荷兰，也毕竟与[奥兰治王室]{#g-qcn-s2-03}缔结了休戚与共的姻缘；一旦这一结合受到动摇，荷兰便会面临真正的险境。',
        authorNotes: [
          {
            id: 'qcn-fn01',
            fr: 'La maison de Savoie ne doit son titre royal qu’à la possession de la Sardaigne (1720).',
            zh: '萨伏依王室的王号纯粹得自对撒丁岛的领有（1720 年）。',
          },
        ],
        glosses: [
          {
            id: 'g-qcn-s2-01',
            anchor: '卡佩王室在《凡尔登条约》那条狭长边地之外陆续添置的广阔地带',
            content:
              '此处「卡佩王室」（la maison capétienne）统括 987 年建立的卡佩直系及其支系瓦卢瓦王朝（1328 起）与波旁王朝（1589 起）。自十四世纪至十八世纪，法国王室在西法兰克旧境东侧先后通过联姻继承、购买、条约割让与军事征服，将梅斯、图尔、凡尔登三主教区（1552 年实际占领，1648 年《威斯特伐利亚和约》确认）、阿尔萨斯（1648—1681）及洛林公国（1766）等原属神圣罗马帝国的广阔地带逐块并入法兰西版图。',
          },
          {
            id: 'g-qcn-s2-02',
            anchor: '撒丁岛',
            content:
              '统治皮埃蒙特（首府都灵）的萨伏依公爵维克托·阿梅代二世在西班牙王位继承战争后，于 1713 年依《乌得勒支和约》首获西西里国王称号；1720 年四国同盟战争结束，列强在《海牙条约》中迫使其以富庶的西西里岛换取长期受阿拉贡-西班牙统治、通行撒丁语与加泰罗尼亚语的撒丁岛，改称「撒丁国王」。1861 年意大利王国宣告成立时，正是以该王国为法统母体。',
          },
          {
            id: 'g-qcn-s2-03',
            anchor: '奥兰治王室',
            content:
              '即奥兰治-拿骚家族（Maison d’Orange-Nassau）。十六世纪荷兰独立战争期间，沉默者威廉率北方各省反抗西班牙哈布斯堡王朝（1581 年《弃绝法案》），其后裔在联省共和国世代出任执政（Stadhouder），1815 年维也纳会议后正式登基为荷兰国王。勒南演讲之时（1882），荷兰国王威廉三世长子奥兰治亲王威廉已于 1879 年病逝、次子亚历山大体弱无嗣（1884 年亦卒），仅余两岁的威廉明娜公主（1880 年生），荷兰朝野正因王室男嗣濒绝及德意志帝国窥伺而深感王朝断绝之忧。',
          },
        ],
      },
      {
        id: 'qcn-s2-b02',
        type: 'paragraph',
        num: '§ 02',
        fr: 'Une telle loi, cependant, est-elle absolue ? Non, sans doute. La Suisse et les États-Unis, qui se sont formés comme des conglomérats d’additions successives, n’ont aucune base dynastique. Je ne discuterai pas la question en ce qui concerne la France. Il faudrait avoir le secret de l’avenir. Disons seulement que cette grande royauté française avait été si hautement nationale, que, le lendemain de sa chute, la nation a pu tenir sans elle. Et puis le xviiie siècle avait changé toute chose. L’homme était revenu, après des siècles d’abaissement, à l’esprit antique, au respect de lui-même, à l’idée de ses droits. Les mots de patrie et de citoyen avaient repris leur sens. Ainsi a pu s’accomplir l’opération la plus hardie qui ait été pratiquée dans l’histoire, opération que l’on peut comparer à ce que serait, en physiologie, la tentative de faire vivre en son identité première un corps à qui l’on aurait enlevé le cerveau et le cœur.',
        zh: '然而，这样一条法则是绝对的吗？无疑不是。像砾岩般经由一次次陆续加入而凝聚成型的瑞士与美利坚合众国，便毫无王朝根基可言。涉及法兰西的这一问题，我不拟在此深加讨论——那得预先知晓未来的奥秘才行。我们只需指出，法兰西这尊伟大的王权曾经具有如此高度的民族性，以致在它倾覆的次日，整个民族便得以在没有它的情况下屹立不倒。况且，十八世纪已经改变了一切。在历经数百年屈辱低微之后，人重新回到了古典精神，回到了对自身的尊重，回到了自身权利的观念。「祖国」与「公民」这两个词重新找回了它们的涵义。唯其如此，历史上曾施行过的最大胆的手术才得以大功告成——这一手术，就好比[在生理学上试图让一具被摘除了大脑和心脏的躯体依然保持原有的同一性而存活下去]{#g-qcn-s2-04}。',
        glosses: [
          {
            id: 'g-qcn-s2-04',
            anchor: '在生理学上试图让一具被摘除了大脑和心脏的躯体依然保持原有的同一性而存活下去',
            content:
              '指 1792 年 9 月废除君主制与 1793 年 1 月 21 日处决路易十六。普法战争刚结束时，勒南在《法兰西的智力与道德改革》（1871）中曾把处决国王比作「斩去民族的头颅」，怀疑失去王朝中枢的法国能否长久维系；至 1879 年共和派全面执掌法兰西第三共和国参众两院与总统职位后，勒南公开承认共和政体已在无王朝的条件下稳固存续。这一比喻亦借用了十九世纪法国生理学家皮埃尔·弗卢朗与克洛德·贝尔纳著名的脑区摘除动物实验。',
          },
        ],
      },
      {
        id: 'qcn-s2-b03',
        type: 'paragraph',
        num: '§ 03',
        fr: 'Il faut donc admettre qu’une nation peut exister sans principe dynastique, et même que des nations qui ont été formées par des dynasties peuvent se séparer de cette dynastie sans pour cela cesser d’exister. Le vieux principe, qui ne tient compte que du droit des princes, ne saurait plus être maintenu ; outre le droit dynastique, il y a le droit national. Ce droit national, sur quel critérium le fonder ? à quel signe le connaître ? de quel fait tangible le faire dériver ?',
        zh: '因此必须承认，一个民族没有王朝原则也可以存在，甚至那些由王朝塑造而成的民族也可以脱离该王朝而并不因此停止存在。那种只顾及君主权利的陈旧原则已无法继续维持；在王朝权利之外，还存在着民族权利。那么，这一民族权利应当建立在何种判准之上？凭何种标志去辨认它？又该从哪一项切实可感的事实中将它推衍出来？',
      },
      {
        id: 'qcn-s2-b04',
        type: 'paragraph',
        num: '§ 04',
        fr: 'I. ― De la race, disent plusieurs avec assurance. Les divisions artificielles, résultant de la féodalité, des mariages princiers, des congrès de diplomates, sont caduques. Ce qui reste ferme et fixe, c’est la race des populations. Voilà ce qui constitue un droit, une légitimité. La famille germanique, par exemple, selon la théorie que j’expose, a le droit de reprendre les membres épars du germanisme, même quand ces membres ne demandent pas à se rejoindre. Le droit du germanisme sur telle province est plus fort que le droit des habitants de cette province sur eux-mêmes. On crée ainsi une sorte de droit primordial analogue à celui des rois de droit divin ; au principe des nations on substitue celui de l’ethnographie. C’est là une très grande erreur, qui, si elle devenait dominante, perdrait la civilisation européenne. Autant le principe des nations est juste et légitime, autant celui du droit primordial des races est étroit et plein de danger pour le véritable progrès.',
        zh: '**一** ——「源于种族，」不少人满怀把握地断言。由封建制度、王室联姻、外交官会议所造成的那些人为划分，统统是过时失效的东西；唯独各地人口的种族，才是稳固不变的基石。在他们看来，这便构成了权利与正当性。举例而言，按照我所概述的这套理论，[日耳曼大家庭有权收回日耳曼民族散落各处的肢体，哪怕这些肢体并不要求重新归并]{#g-qcn-s2-05}。日耳曼民族对某一省份所享有的权利，要强于该省居民对他们自身所享有的权利。如此一来，人们便凭空造出了一种类似于君权神授之国王权利的所谓本原权利；人们用人种学原则偷换了民族原则。这是一桩弥天大错，一旦占居统治地位，必将毁掉欧洲文明。民族原则有多么公正、多么正当，种族的本原权利原则就有多么褊狭、对真正的进步潜藏着多么深重的危险。',
        glosses: [
          {
            id: 'g-qcn-s2-05',
            anchor: '日耳曼大家庭有权收回日耳曼民族散落各处的肢体，哪怕这些肢体并不要求重新归并',
            content:
              '直接针对 1870 年普法战争爆发后德国学界的吞并论调。施特劳斯于 1870 年 8 月与 10 月在《奥格斯堡汇报》致勒南的公开信、蒙森于同年 8 月发表的《致意大利人书》，以及柏林大学史学家特赖茨克在《普鲁士年鉴》发表的《我们向法国要求什么？》（1870 年 8 月），均主张阿尔萨斯居民在血统与方言上属日耳曼分支；特赖茨克甚至宣称：「我们这些既了解德国也了解法国的德国人，比那些不幸的阿尔萨斯人自己更清楚什么对他们有益……我们要违背他们的意愿，把他们归还给他们真正的自我。」',
          },
        ],
      },
      {
        id: 'qcn-s2-b05',
        type: 'paragraph',
        num: '§ 05',
        fr: 'Dans la tribu et la cité antiques, le fait de la race avait, nous le reconnaissons, une importance de premier ordre. La tribu et la cité antiques n’étaient qu’une extension de la famille. À Sparte, à Athènes, tous les citoyens étaient parents à des degrés plus ou moins rapprochés. Il en était de même chez les Beni-Israël ; il en est encore ainsi dans les tribus arabes. D’Athènes, de Sparte, de la tribu israélite, transportons-nous dans l’empire romain. La situation est tout autre. Formée d’abord par la violence, puis maintenue par l’intérêt, cette grande agglomération de villes, de provinces absolument différentes, porte à l’idée de race le coup le plus grave. Le christianisme, avec son caractère universel et absolu, travaille plus efficacement encore dans le même sens. Il contracte avec l’empire romain une alliance intime, et, par l’effet de ces deux incomparables agents d’unification, la raison ethnographique est écartée du gouvernement des choses humaines pour des siècles.',
        zh: '我们承认，在古代部落与城邦之中，种族这一事实确实具有头等重要的意义。[古代部落与城邦不过是家庭的延伸]{#g-qcn-s2-06}。在斯巴达、在雅典，全体公民彼此间都是远近不等的亲戚。[以色列子孙]{#g-qcn-s2-07}当中是如此；今日阿拉伯各部落当中依然如此。现在，让我们从雅典、从斯巴达、从以色列部落移步到罗马帝国去看看吧。情形已是截然不同。这座起初靠武力缔造、继而靠利益维系起来的宏大聚合体，囊括了千差万别的城市与行省，给种族观念以最沉重的打击。具有普世性与绝对性的基督教，更沿着同一方向发挥了远为强劲的作用。基督教与罗马帝国缔结了紧密同盟；在这两股举世无双的统一力量的共同作用下，人种学理由在长达数个世纪的时间里被彻底排除在人类事务的治理之外。',
        glosses: [
          {
            id: 'g-qcn-s2-06',
            anchor: '古代部落与城邦不过是家庭的延伸',
            content:
              '化用法国历史学家菲斯泰尔·德·古朗日名著《古代城邦》（La Cité antique，1864）的核心论断：古希腊罗马城邦由共享家火与祖先祭祀的家族（genos / gens）依次联结为胞族（phratria / curia）、部落（phylē / tribus）与城邦，公民资格严格系于拟制血缘世系与共同家神崇拜，外邦人与奴隶均被排斥于血缘祭礼共同体之外。',
          },
          {
            id: 'g-qcn-s2-07',
            anchor: '以色列子孙',
            content:
              '原文采用闪米特语正偏组合转写 **Beni-Israël**（希伯来语 **Bənei Yisrā’ēl**，阿拉伯语 **Banū Isrā’īl**，字面义为「以色列/雅各之诸子」）。勒南本人任法兰西公学希伯来语、迦勒底语与叙利亚语讲席教授，此处特用部落血缘称谓指称早期按十二支派宗族世系结合的古代以色列部落联盟，以别于前文作为离散宗教社群的「以色列人」（Israélites）。',
          },
        ],
      },
      {
        id: 'qcn-s2-b06',
        type: 'paragraph',
        num: '§ 06',
        fr: 'L’invasion des barbares fut, malgré les apparences, un pas de plus dans cette voie. Les découpures de royaumes barbares n’ont rien d’ethnographique ; elles sont réglées par la force ou le caprice des envahisseurs. La race des populations qu’ils subordonnaient était pour eux la chose la plus indifférente. Charlemagne refit à sa manière ce que Rome avait déjà fait : un empire unique composé des races les plus diverses ; les auteurs du traité de Verdun, en traçant imperturbablement leurs deux grandes lignes du nord au sud, n’eurent pas le moindre souci de la race des gens qui se trouvaient à droite ou à gauche. Les mouvements de frontière qui s’opérèrent dans la suite du moyen âge furent aussi en dehors de toute tendance ethnographique. Si la politique suivie de la maison capétienne est arrivée à grouper à peu près, sous le nom de France, les territoires de l’ancienne Gaule, ce n’est pas là un effet de la tendance qu’auraient eue ces pays à se rejoindre à leurs congénères. Le Dauphiné, la Bresse, la Provence, la Franche-Comté ne se souvenaient plus d’une origine commune. Toute conscience gauloise avait péri dès le iie siècle de notre ère, et ce n’est que par une vue d’érudition que, de nos jours, on a retrouvé rétrospectivement l’individualité du caractère gaulois.',
        zh: '蛮族入侵尽管表面上看似相反，实则是在这条道路上又向前迈出了一步。各蛮族王国的疆域切分毫无任何人种学依据，全凭入侵者的实力或一时兴致来决定。被他们征服的那些居民究竟属于什么种族，对他们而言是最无关痛痒的事。查理曼以自己的方式重做了罗马早已做过的事：建立一个由最形形色色的种族组成的单一帝国；《凡尔登条约》的起草者们不动声色地自北向南划下那两条大界线时，也丝毫没有顾及界线左右两边居民的种族。中世纪随后发生的历次疆界变动，同样完全游离于任何人种学趋向之外。倘若卡佩王室持之以恒的政策最终在法兰西之名下把昔日高卢的故土大致重新聚拢了起来，那也绝不是这些地区自发趋向于同族归并的结果。[多菲内、布雷斯、普罗旺斯、弗朗什-孔泰]{#g-qcn-s2-08}早已不再记得什么共同起源了。一切高卢意识早在公元二世纪便已泯灭；[直到我们这个时代，人们才凭着博学考据的眼光，回溯性地重新发现了高卢民族性格的独特性]{#g-qcn-s2-09}。',
        glosses: [
          {
            id: 'g-qcn-s2-08',
            anchor: '多菲内、布雷斯、普罗旺斯、弗朗什-孔泰',
            content:
              '罗讷河与索恩河以东的四处法国东部与东南部历史省区：古罗马时代虽皆属高卢，中世纪却长期归属神圣罗马帝国治下的阿尔勒（勃艮第）王国，后经纯粹的王朝交易或军事征服先后并入法国——**多菲内**于 1349 年由维埃纳领主温伯特二世售予法王腓力六世（法国王太子自此称「多芬」Dauphin）；**普罗旺斯**于 1481 年安茹家族绝嗣时遗赠法王路易十一；**布雷斯**于 1601 年依《里昂条约》由萨伏依公国割让予亨利四世；**弗朗什-孔泰**（意为「勃艮第自由伯国」）于 1678 年依《奈梅亨条约》由西班牙哈布斯堡王朝割让予路易十四。',
          },
          {
            id: 'g-qcn-s2-09',
            anchor: '直到我们这个时代，人们才凭着博学考据的眼光，回溯性地重新发现了高卢民族性格的独特性',
            content:
              '指十九世纪法国浪漫派史学构建的「我们的祖先高卢人」（nos ancêtres les Gaulois）民族谱系：阿梅代·蒂埃里在《高卢人史》（Histoire des Gaulois，1828）与亨利·马丁在多卷本《法国史》（1833—1836）中依据古罗马文献重新塑造了高卢民族性格与维钦托利形象，拿破仑三世时期更资助阿莱西亚遗址发掘并于 1865 年竖立维钦托利巨像。',
          },
        ],
      },
      {
        id: 'qcn-s2-b07',
        type: 'paragraph',
        num: '§ 07',
        fr: 'La considération ethnographique n’a donc été pour rien dans la constitution des nations modernes. La France est celtique, ibérique, germanique. L’Allemagne est germanique, celtique et slave. L’Italie est le pays où l’ethnographie est la plus embarrassée. Gaulois, Étrusques, Pélasges, Grecs, sans parler de bien d’autres éléments, s’y croisent dans un indéchiffrable mélange. Les îles Britanniques, dans leur ensemble, offrent un mélange de sang celtique et germain dont les proportions sont singulièrement difficiles à définir.',
        zh: '因此，在现代各民族的构成之中，人种学考量根本未起任何作用。法兰西兼有凯尔特、[伊比利亚]{#g-qcn-s2-10}与日耳曼成分。德意志兼有日耳曼、凯尔特与斯拉夫成分。意大利则是令整个人种学最感棘手的国度：高卢人、伊特鲁里亚人、[皮拉斯基人]{#g-qcn-s2-11}、希腊人——更不必说其他诸多成分——在那里交错混杂，纠结成一团无从破译的混合体。不列颠群岛从整体来看，也呈现出凯尔特血统与日耳曼血统的交融，二者的比例极其难以界定。',
        glosses: [
          {
            id: 'g-qcn-s2-10',
            anchor: '伊比利亚',
            content:
              '恺撒《高卢战记》开篇将高卢划分为比利其人、阿基坦人与凯尔特人三大族群，古希腊地理学家斯特拉波指出加龙河以南的阿基坦人在体貌与语言上近于比利牛斯山以南的古伊比利亚人；十九世纪语言学家威廉·冯·洪堡在《借巴斯克语考证西班牙原住民研究》（1821）中进一步将法国西南部加斯科涅、巴斯克地区的古阿基坦语系归入前印欧时代的「伊比利亚」底层的遗存。',
          },
          {
            id: 'g-qcn-s2-11',
            anchor: '皮拉斯基人',
            content:
              '法语 **Pélasges**（希腊语 **Πελασγοί**）。希罗多德、修昔底德与哈利卡纳苏斯的狄奥尼修斯等古希腊史家以此统称希腊本土、爱琴海诸岛及意大利半岛在希腊人与拉丁人定居之前的史前原住民；十九世纪古典学界（如尼布尔等）亦将意大利中部残留的史前巨石城垣归为皮拉斯基人遗迹，与非印欧语系的伊特鲁里亚人、北意大利山南高卢人及南意大利「大希腊」殖民城邦并列为古意大利四大族源层。',
          },
        ],
      },
      {
        id: 'qcn-s2-b08',
        type: 'paragraph',
        num: '§ 08',
        fr: 'La vérité est qu’il n’y a pas de race pure et que faire reposer la politique sur l’analyse ethnographique, c’est la faire porter sur une chimère. Les plus nobles pays, l’Angleterre, la France, l’Italie, sont ceux où le sang est le plus mêlé. L’Allemagne fait-elle à cet égard une exception ? Est-elle un pays germanique pur ? Quelle illusion ! Tout le Sud a été gaulois. Tout l’Est, à partir de l’Elbe, est slave. Et les parties que l’on prétend réellement pures le sont-elles en effet ? Nous touchons ici à un des problèmes sur lesquels il importe le plus de se faire des idées claires et de prévenir les malentendus.',
        zh: '事实真相是：**世上根本没有纯粹的种族，把政治建立在人种学分析之上，无异于把它建立在虚妄的幻影之上。**最高贵的国度——英格兰、法兰西、意大利——恰恰是血统混合得最彻底的国度。德意志在这一方面难道是例外吗？她是一个纯粹的日耳曼国度吗？何等虚幻的错觉！整个南部曾经是高卢人的土地；[自易北河以东的整个东部都是斯拉夫人的土地]{#g-qcn-s2-12}。至于那些被宣称为真正纯粹的地区，莫非就当真纯粹吗？我们在此触及了最需要廓清观念、防范误解的关键问题之一。',
        glosses: [
          {
            id: 'g-qcn-s2-12',
            anchor: '自易北河以东的整个东部都是斯拉夫人的土地',
            content:
              '六至十二世纪间，易北河与萨勒河防线（Limes Sorabicus）长期构成日耳曼语居民与西斯拉夫波拉布诸族的分界线；易北河以东包括梅克伦堡、勃兰登堡（含柏林一带）、波美拉尼亚、西里西亚等地（现代史学称「斯拉夫日耳曼尼亚」，Germania Slavica）原为斯拉夫人聚居区，直至十二至十四世纪德意志「东向拓殖运动」（Ostsiedlung）后方逐步日耳曼化。',
          },
        ],
      },
      {
        id: 'qcn-s2-b09',
        type: 'paragraph',
        num: '§ 09',
        fr: 'Les discussions sur les races sont interminables, parce que le mot race est pris par les historiens philologues et par les anthropologistes physiologistes dans deux sens tout à fait différents. Pour les anthropologistes, la race a le même sens qu’en zoologie ; elle indique une descendance réelle, une parenté par le sang. Or l’étude des langues et de l’histoire ne conduit pas aux mêmes divisions que la physiologie. Les mots de brachycéphales, de dolichocéphales n’ont pas de place en histoire ni en philologie. Dans le groupe humain qui créa les langues et la discipline aryennes, il y avait déjà des brachycéphales et des dolichocéphales. Il en faut dire autant du groupe primitif qui créa les langues et l’institution dites sémitiques. En d’autres termes, les origines zoologiques de l’humanité sont énormément antérieures aux origines de la culture, de la civilisation, du langage. Les groupes aryen primitif, sémitique primitif, touranien primitif n’avaient aucune unité physiologique. Ces groupements sont des faits historiques qui ont eu lieu à une certaine époque, mettons il y a quinze ou vingt mille ans, tandis que l’origine zoologique de l’humanité se perd dans des ténèbres incalculables. Ce qu’on appelle philologiquement et historiquement la race germanique est sûrement une famille bien distincte dans l’espèce humaine. Mais est-ce là une famille au sens anthropologique ? Non, assurément. L’apparition de l’individualité germanique dans l’histoire ne se fait que très peu de siècles avant Jésus-Christ. Apparemment les Germains ne sont pas sortis de terre à cette époque. Avant cela, fondus avec les Slaves dans la grande masse indistincte des Scythes, ils n’avaient pas leur individualité à part. Un Anglais est bien un type dans l’ensemble de l’humanité. Or le type de ce qu’on appelle très improprement la race anglo-saxonne[2], n’est ni le Breton du temps de César, ni l’Anglo-Saxon de Hengist, ni le Danois de Knut, ni le Normand de Guillaume le Conquérant ; c’est la résultante de tout cela. Le Français n’est ni un Gaulois, ni un Franc, ni un Burgonde. Il est ce qui est sorti de la grande chaudière où, sous la présidence du roi de France, ont fermenté ensemble les éléments les plus divers. Un habitant de Jersey ou de Guernesey ne diffère en rien, pour les origines, de la population normande de la côte voisine. Au XIe siècle, l’œil le plus pénétrant n’eût pas saisi des deux côtés du canal la plus légère différence. D’insignifiantes circonstances font que Philippe-Auguste ne prend pas ces îles avec le reste de la Normandie. Séparées les unes des autres depuis près de sept cents ans, les deux populations sont devenues non seulement étrangères les unes aux autres, mais tout à fait dissemblables. La race, comme nous l’entendons, nous autres historiens, est donc quelque chose qui se fait et se défait. L’étude de la race est capitale pour le savant qui s’occupe de l’histoire de l’humanité. Elle n’a pas d’application en politique. La conscience instinctive qui a présidé à la confection de la carte d’Europe n’a tenu aucun compte de la race, et les premières nations de l’Europe sont des nations de sang essentiellement mélangé.',
        zh: '围绕种族的争论之所以没完没了，是因为语文学历史学家与生理学人类学家是在两种截然不同的意义上使用「种族」一词的。在人类学家看来，种族的涵义与动物学中毫无二致，指的是一种真实的世系传承、一种血缘上的亲属关系。然而，语言研究与历史研究所导出的划分，与生理学的划分并不重合。[短头型与长头型]{#g-qcn-s2-13}这类字眼，在历史学和语文学里根本没有容身之地。在创造出雅利安诸语言与雅利安礼法制度的那个人类群体内部，本来就已经既有短头型人，也有长头型人了。对于创造出所谓闪米特诸语言与闪米特制度的那个原始群体，也同样应当这样说。换言之，人类的动物学起源远远早于文化、文明与语言的起源。[原始雅利安群体、原始闪米特群体、原始图兰群体]{#g-qcn-s2-14}在生理上并不具备任何统一性。这些群体的形成乃是发生于某一特定历史时期的历史事实——不妨说在一万五千年或两万年前；而人类的动物学起源则湮没在不可胜计的幽暗岁月中。从语文学和历史学角度称之为「日耳曼种族」的群体，在人类物种之中诚然是一个相当独特的家族。可是，它是人类学意义上的一个家族吗？断然不是。日耳曼人的独特性在历史上的显现，不过是在耶稣基督之前区区几个世纪的事。显然，日耳曼人并不是在那个时代才突然从地里冒出来的。在此之前，他们与斯拉夫人一道混融在[斯基泰人]{#g-qcn-s2-15}那片混沌难辨的庞大群体之中，并不拥有自己单独的个性。英国人在整个人类当中诚然是一种鲜明的类型。然而，人们极不恰当地称之为「盎格鲁-撒克逊种族」[^qcn-fn02]的那种类型，既不是恺撒时代的不列颠人，也不是[亨吉斯特治下的盎格鲁-撒克逊人，也不是克努特治下的丹麦人]{#g-qcn-s2-16}，更不是征服者威廉治下的诺曼人，而是所有这一切共同造就的合力结果。法国人既不是高卢人，也不是法兰克人，更不是勃艮第人；他是在法兰西国王主持的那口大釜之中，由最千差万别的成分共同发酵而产生出来的产物。泽西岛或根西岛的居民，就血缘起源而言，与邻近大陆海岸的诺曼底居民毫无二致。在十一世纪，哪怕最敏锐的目光，也无法在海峡两岸之间捕捉到最细微的差别。[一些微不足道的偶然情势，使得腓力·奥古斯都未能将这些岛屿连同诺曼底其余地区一并夺取]{#g-qcn-s2-17}。彼此分离将近七百年之后，这两处居民非但成了互不相属的异国人，而且变得截然不同了。由此可见，像我们历史学家所理解的那种种族，乃是一种既可生成、亦可消解的东西。对于研究人类历史的学者而言，种族研究至关重要；但它在政治上毫无应用余地。当初主持绘制欧洲版图的那种本能意识，丝毫没有把种族放在心上；而欧洲头等重要的各民族，全都是血统在本质上高度混融的民族。',
        authorNotes: [
          {
            id: 'qcn-fn02',
            fr: 'Les éléments germaniques ne sont pas beaucoup plus considérables dans le Royaume-Uni qu’ils ne l’étaient dans la France, à l’époque où elle possédait l’Alsace et Metz. La langue germanique a dominé dans les îles Britanniques, uniquement parce que le latin n’y avait pas entièrement remplacé les idiomes celtiques, ainsi que cela eut lieu dans les Gaules.',
            zh: '联合王国之内的日耳曼成分，并不比昔日领有阿尔萨斯与梅斯时期的法兰西多出多少。日耳曼语之所以在不列颠群岛占据主导地位，纯粹是因为拉丁语在那里并未像在高卢各地那样彻底取代凯尔特诸方言。',
          },
        ],
        glosses: [
          {
            id: 'g-qcn-s2-13',
            anchor: '短头型与长头型',
            content:
              '法语 **brachycéphales**（源自希腊语 **βραχύς**「短」加 **κεφαλή**「头」）与 **dolichocéphales**（源自 **δολιχός**「长」）。瑞典解剖学家安德斯·雷齐乌斯于 1842 年创制「头颅指数」（颅骨最大宽度与最大长度之比乘以 100），法国体质人类学奠基人保罗·布罗卡（1859 年创立巴黎人类学会）与阿尔芒·德·卡特法热将其系统化：指数达 80 及以上者称短头型，低于 75 者称长头型。当时法国颅骨测量学发现同一印欧语国家（包括法国与德国南北各地）内部均混合并存着长头型与短头型人口；勒南本人早年在《闪米特语通史及比较体系》（1855）中曾混用「闪米特种族」与「雅利安种族」，此处特地澄清其所谓「种族」仅指语文学与文化史传统而非生物学血统。',
          },
          {
            id: 'g-qcn-s2-14',
            anchor: '原始雅利安群体、原始闪米特群体、原始图兰群体',
            content:
              '十九世纪中叶比较语文学通行的人类语言三大早期谱系假说，由德裔旅英东方学家马克斯·缪勒（《语言科学讲演录》，1861）推广：**雅利安**（即印欧语系）、**闪米特**（希伯来语、阿拉米语、阿拉伯语、阿卡德语等）与**图兰**（**touranien**，借自波斯史诗中与伊朗相对的中亚「图兰」地名，当时用作印欧与闪米特之外欧亚大陆黏着语——后世拆分为乌拉尔、突厥、蒙古、通古斯等语系——的统称）。普法战争后，缪勒本人亦于 1872 年在施特拉斯堡大学演说中公开声明，谈论「雅利安血统」或「长头型雅利安头骨」犹如谈论「长头型词典」一样荒谬。',
          },
          {
            id: 'g-qcn-s2-15',
            anchor: '斯基泰人',
            content:
              '法语 **Scythes**（希腊语 **Σκύθαι**）。在恺撒与塔西佗（公元 98 年《日耳曼尼亚志》）将日耳曼人作为独立族群加以记述之前，自希罗多德《历史》第四卷以来的古希腊地理与史学文献，长期将多瑙河、莱茵河与维斯瓦河以北广大北欧与东欧内陆未知部族笼统归入「斯基泰人」（或与凯尔特人并列）的总称之下。',
          },
          {
            id: 'g-qcn-s2-16',
            anchor: '亨吉斯特治下的盎格鲁-撒克逊人，也不是克努特治下的丹麦人',
            content:
              '据比德《英吉利教会史》（731）与《盎格鲁-撒克逊编年史》记载，**亨吉斯特**（Hengist）与兄弟霍萨于五世纪中叶应不列颠王沃蒂根之召率朱特人与撒克逊人渡海登陆，建立肯特王国，开启盎格鲁-撒克逊定居时代；**克努特大帝**（Knut，1016—1035 年在英格兰在位）系丹麦维京君主，曾建立统合英格兰、丹麦与挪威的北海帝国，并在英格兰东部「丹麦法区」留下大量北欧移民。',
          },
          {
            id: 'g-qcn-s2-17',
            anchor: '一些微不足道的偶然情势，使得腓力·奥古斯都未能将这些岛屿连同诺曼底其余地区一并夺取',
            content:
              '1204 年，法王腓力二世（尊号腓力·奥古斯都，1180—1223 年在位）宣布没收英王无地王约翰在法国大陆的封地并出兵攻占诺曼底本土，但因缺乏海军力量，未能跨海夺取紧邻科唐坦半岛西岸的诺曼底群岛（即英吉利海峡群岛，含泽西岛、根西岛、奥尔德尼岛、萨克岛）。1259 年《巴黎条约》确认英王放弃大陆诺曼底公国，唯海峡群岛作为英国王室直属领地保留至今。',
          },
        ],
      },
      {
        id: 'qcn-s2-b10',
        type: 'paragraph',
        num: '§ 10',
        fr: 'Le fait de la race, capital à l’origine, va donc toujours perdant de son importance. L’histoire humaine diffère essentiellement de la zoologie. La race n’y est pas tout, comme chez les rongeurs ou les félins, et on n’a pas le droit d’aller par le monde tâter le crâne des gens, puis les prendre à la gorge en leur disant : « Tu es notre sang ; tu nous appartiens ! » En dehors des caractères anthropologiques, il y a la raison, la justice, le vrai, le beau, qui sont les mêmes pour tous. Tenez, cette politique ethnographique n’est pas sûre. Vous l’exploitez aujourd’hui contre les autres ; puis vous la voyez se tourner contre vous-mêmes. Est-il certain que les Allemands, qui ont élevé si haut le drapeau de l’ethnographie, ne verront pas les Slaves venir analyser, à leur tour, les noms des villages de la Saxe et de la Lusace, rechercher les traces des Wiltzes ou des Obotrites, et demander compte des massacres et des ventes en masse que les Othons firent de leurs aïeux ? Pour tous il est bon de savoir oublier.',
        zh: '因此，在起源处至关重要的种族事实，其重要性一直在不断消减。人类历史与动物学有着本质的不同。在人类历史中，种族并不像在啮齿类或猫科动物那里一样决定一切；谁也没有权利走遍天下，挨个去摸别人的头骨，然后扼住人家的咽喉说：「你流着我们的血；你属于我们！」在人类学特征之外，还有理性、公义、真与美，这些对所有人来说都是同一的。瞧吧，这套人种学政治是靠不住的。今天你们利用它来对付别人，转眼就会看见它掉转头来对付你们自己。把人种学旗帜举得如此之高的德国人，难道就敢断定有朝一日斯拉夫人不会反过来逐一考证[萨克森与卢萨蒂亚的村落名称]{#g-qcn-s2-18}，追寻[维尔茨人或奥博特里特人]{#g-qcn-s2-19}的遗迹，并向他们清算当年奥托诸帝对斯拉夫先祖施行的大屠杀与成批贩卖吗？对所有人而言，懂得遗忘都是一件好事。',
        glosses: [
          {
            id: 'g-qcn-s2-18',
            anchor: '萨克森与卢萨蒂亚的村落名称',
            content:
              '德国东部萨克森与卢萨蒂亚（德语 **Lausitz**，跨萨克森东部与勃兰登堡东南部）保留有大量带 **-itz**、**-ow**、**-au** 词尾的西斯拉夫语源地名（如莱比锡 Leipzig 源出斯拉夫语 Lipsk「椴树之地」，德累斯顿 Dresden 源出 Drežďany「沼林居民」）；卢萨蒂亚地区直至十九世纪末仍聚居着操西斯拉夫索布语（德国旧称温德人，Wenden）的原住民社群。',
          },
          {
            id: 'g-qcn-s2-19',
            anchor: '维尔茨人或奥博特里特人',
            content:
              '中世纪聚居于易北河与奥得河之间波罗的海沿岸的两大波拉布斯拉夫部落联盟：**维尔茨人**（Wiltzes，又称韦莱蒂人 Veleti 或卢蒂奇人，分布于今梅克伦堡东部与前波美拉尼亚）与**奥博特里特人**（Obotrites，分布于今荷尔斯泰因东部与梅克伦堡西部）。十世纪德意志萨克森王朝（「奥托王朝」，自捕鸟者亨利一世 928—929 年东征起，历奥托一世、奥托二世、奥托三世三代皇帝）多次越过易北河血腥镇压两族（如 955 年拉克萨河战役），屠杀成年男丁并将大批斯拉夫战俘经凡尔登与威尼斯贩往科尔多瓦等环地中海奴隶市场——西欧诸语言中「奴隶」一词（法语 **esclave**，中世纪拉丁语 **sclavus**）即由此自「斯拉夫人」（Slave）演变而来。',
          },
        ],
      },
      {
        id: 'qcn-s2-b11',
        type: 'paragraph',
        num: '§ 11',
        fr: 'J’aime beaucoup l’ethnographie ; c’est une science d’un rare intérêt ; mais, comme je la veux libre, je la veux sans application politique. En ethnographie, comme dans toutes les études, les systèmes changent ; c’est la condition du progrès. Les nations changeraient donc aussi avec les systèmes ? Les limites des États suivraient les fluctuations de la science. Le patriotisme dépendrait d’une dissertation plus ou moins paradoxale. On viendrait dire au patriote : « Vous vous trompiez ; vous versiez votre sang pour telle ou telle cause ; vous croyiez être Celte ; non, vous êtes Germain ». Puis, dix ans après, on viendra vous dire que vous êtes Slave. Pour ne pas fausser la science, dispensons-la de donner un avis dans ces problèmes, où sont engagés tant d’intérêts. Soyez sûrs que, si on la charge de fournir des éléments à la diplomatie, on la surprendra bien des fois en flagrant délit de complaisance. Elle a mieux à faire : demandons-lui tout simplement la vérité.',
        zh: '我十分喜爱人种学，这是一门饶有趣味的科学；但正因为我希望它保持自由，所以我希望它不带任何政治应用。在人种学里，正如在一切学术研究中一样，理论体系是不断更迭的；这正是学术进步的条件。难道各民族也要随着学术体系一道更迭不成？国家的疆界难道要追随科学的起伏波动而游移？爱国主义难道要取决于某篇或多或少有些惊世骇俗的学位论文？人们会跑来对一位爱国者说：「您弄错了；您先前为某某事业抛洒热血，还以为自己是凯尔特人；不，您其实是日耳曼人。」再过十年，人们又会跑来告诉您，说您其实是斯拉夫人。为了不使科学沦于失真，还是免去它在这些牵涉重重利益的难题上发表意见的差事吧。诸位大可确信，一旦指派科学去为外交提供论据，人们就必定会屡屡当场抓获它曲意逢迎的现行。科学有更正经的事要做：我们只管向它求取纯粹的真理便好。',
      },
      {
        id: 'qcn-s2-b12',
        type: 'paragraph',
        num: '§ 12',
        fr: 'II. ― Ce que nous venons de dire de la race, il faut le dire de la langue. La langue invite à se réunir ; elle n’y force pas. Les États-Unis et l’Angleterre, l’Amérique espagnole et l’Espagne parlent la même langue et ne forment pas une seule nation. Au contraire, la Suisse, si bien faite, puisqu’elle a été faite par l’assentiment de ses différentes parties, compte trois ou quatre langues. Il y a dans l’homme quelque chose de supérieur à la langue : c’est la volonté. La volonté de la Suisse d’être unie, malgré la variété de ses idiomes, est un fait bien plus important qu’une similitude souvent obtenue par des vexations.',
        zh: '**二** ——我们方才就种族所说的一切，同样适用于语言。语言邀约人们结合在一起，却并不强迫人们如此。美利坚合众国与英格兰、西属美洲诸国与西班牙讲着同一种语言，却并不构成同一个民族。反之，瑞士之所以结合得如此完善，正因为她是由各个组成部分的同意缔造而成的，而[瑞士拥有三四种语言]{#g-qcn-s2-20}。在人身上，有某种高于语言的东西：那就是意志。尽管方言殊异，瑞士仍决意保持统一的这一意志，远比那种常常靠百般苛扰才强求得来的语言划一重要得多。',
        glosses: [
          {
            id: 'g-qcn-s2-20',
            anchor: '瑞士拥有三四种语言',
            content:
              '1848 年《瑞士联邦宪法》（1874 年全面修订）确立德语、法语、意大利语为联邦三种官方语言；此外，东部格劳宾登州通行属雷托-罗曼语支的**罗曼什语**（Romansh，直至 1938 年方经全民公投修宪列为第四种民族语言），故勒南精确表述为「三四种语言」。',
          },
        ],
      },
      {
        id: 'qcn-s2-b13',
        type: 'paragraph',
        num: '§ 13',
        fr: 'Un fait honorable pour la France, c’est qu’elle n’a jamais cherché à obtenir l’unité de la langue par des mesures de coercition. Ne peut-on pas avoir les mêmes sentiments et les mêmes pensées, aimer les mêmes choses en des langages différents ? Nous parlions tout à l’heure de l’inconvénient qu’il y aurait à faire dépendre la politique internationale de l’ethnographie. Il n’y en aurait pas moins à la faire dépendre de la philologie comparée. Laissons à ces intéressantes études l’entière liberté de leurs discussions ; ne les mêlons pas à ce qui en altérerait la sérénité. L’importance politique qu’on attache aux langues vient de ce qu’on les regarde comme des signes de race. Rien de plus faux. La Prusse, où l’on ne parle plus qu’allemand, parlait slave il y a quelques siècles ; le pays de Galles parle anglais ; la Gaule et l’Espagne parlent l’idiome primitif d’Albe la Longue ; l’Égypte parle arabe ; les exemples sont innombrables. Même aux origines, la similitude de langue n’entraînait pas la similitude de race. Prenons la tribu proto-aryenne ou proto-sémite ; il s’y trouvait des esclaves qui parlaient la même langue que leurs maîtres ; or l’esclave était alors bien souvent d’une race différente de celle de son maître. Répétons-le : ces divisions de langues indo-européennes, sémitiques et autres, créées avec une si admirable sagacité par la philologie comparée, ne coïncident pas avec les divisions de l’anthropologie. Les langues sont des formations historiques, qui indiquent peu de choses sur le sang de ceux qui les parlent, et qui, en tout cas, ne sauraient enchaîner la liberté humaine, quand il s’agit de déterminer la famille avec laquelle on s’unit pour la vie et pour la mort.',
        zh: '[法兰西有一桩值得称道的事实，那就是她从未试图靠强制手段来谋求语言的统一]{#g-qcn-s2-21}。难道人们不能用不同的语言怀抱同样的情感与同样的思想、热爱同样的事物吗？方才我们谈到了使国际政治依附于人种学的弊害；倘若使国际政治依附于[比较语文学]{#g-qcn-s2-22}，其弊害也绝不会稍减。还是把讨论的充分自由留给这些饶有兴味的学问吧，不要把它们卷入足以败坏其澄明心境的纷争之中。人们之所以赋予语言如此重大的政治意义，是因为把语言看作了种族的标志。再没有比这更荒谬的了。[普鲁士如今只讲德语，几个世纪前讲的却是斯拉夫语]{#g-qcn-s2-23}；威尔士讲英语；高卢与西班牙讲的是昔日[阿尔巴隆加]{#g-qcn-s2-24}的原始方言；埃及讲阿拉伯语——这样的例子不胜枚举。即便追溯到起源之处，语言的相同也并不意味着种族的相同。就拿原始雅利安部落或原始闪米特部落来说吧，部落里都有同主人讲着同一种语言的奴隶；而在那个时代，奴隶往往同他的主人分属不同的种族。让我们再重申一遍：比较语文学以如此令人钦佩的卓识建立起来的印欧语、闪米特语及其他语系的划分，与人类学的划分并不重合。语言乃是历史的产物，几乎说明不了使用者血统上的什么情况；况且，在决定一个人要同哪一个大家庭生死与共的时候，语言无论如何都无权束缚人的自由。',
        glosses: [
          {
            id: 'g-qcn-s2-21',
            anchor: '法兰西有一桩值得称道的事实，那就是她从未试图靠强制手段来谋求语言的统一',
            content:
              '勒南本人生长于法国下布列塔尼布列塔尼语区的特雷吉耶，十九世纪法国边疆各省尚广泛通行布列塔尼语、巴斯克语、加泰罗尼亚语、佛兰芒语及阿尔萨斯德语方言（1539 年《维莱科特雷法令》仅规定司法与行政公文须用法语取代拉丁语，未禁止民间方言）。此处主要对照德意志帝国自 1872 至 1876 年在阿尔萨斯-洛林及普属波兰省区推行的强制德语化法令；不过就在勒南此次演讲仅十七天后（1882 年 3 月 28 日），法兰西第三共和国颁布《费里法案》推行免费世俗义务初等教育，全国公立小学亦随之全面实行法语单一教学。',
          },
          {
            id: 'g-qcn-s2-22',
            anchor: '比较语文学',
            content:
              '法语 **la philologie comparée**。十九世纪初，德国学者弗朗茨·博普（1816 年《论梵语动词变位系统》）、丹麦学者拉斯穆斯·拉斯克与雅各布·格林通过梵语、希腊语、拉丁语、日耳曼语及波斯语的语音与语法对应规律奠定了历史比较语言学（「印欧语」Indo-European 一词由英国学者托马斯·杨于 1813 年首创）。自费希特《告德意志民族书》（1808）、恩斯特·莫里茨·阿恩特名曲《德意志人的祖国是什么？》（1813，「只要德语之声响起的地方」）至雅各布·格林，德意志浪漫派民族主义长期以比较语文学的语族边界作为划定德意志民族国家疆界的依据。',
          },
          {
            id: 'g-qcn-s2-23',
            anchor: '普鲁士如今只讲德语，几个世纪前讲的却是斯拉夫语',
            content:
              '除易北河以东原属西斯拉夫语区的领地外，普鲁士王国得名之本源地东普鲁士，其原住民古普鲁士人在十三世纪条顿骑士团征服前操古普鲁士语（至十八世纪初彻底消亡）；该语言严格说来属印欧语系**波罗的语族**（与立陶宛语、拉脱维亚语同源，十九世纪奥古斯特·施莱歇尔等比较语文学家常将其统归入「波罗的-斯拉夫语族」，故勒南此处笼统称之为斯拉夫语）。',
          },
          {
            id: 'g-qcn-s2-24',
            anchor: '阿尔巴隆加',
            content:
              '拉丁语 **Alba Longa**，位于罗马东南阿尔班山麓的古老拉丁城市，罗马建城传说中由特洛伊英雄埃涅阿斯之子阿斯卡尼乌斯创建，系拉丁同盟母邦及罗慕路斯、雷穆斯兄弟诞生地，公元前七世纪为罗马王政所毁。此处以阿尔巴隆加借代最初仅通行于台伯河下游拉丁姆狭小地域的早期拉丁方言——法语与西班牙语均由罗马帝国推行的通俗拉丁语演变而来。',
          },
        ],
      },
      {
        id: 'qcn-s2-b14',
        type: 'paragraph',
        num: '§ 14',
        fr: 'Cette considération exclusive de la langue a, comme l’attention trop forte donnée à la race, ses dangers, ses inconvénients. Quand on y met de l’exagération, on se renferme dans une culture déterminée, tenue pour nationale ; on se limite, on se claquemure. On quitte le grand air qu’on respire dans le vaste champ de l’humanité pour s’enfermer dans des conventicules de compatriotes. Rien de plus mauvais pour l’esprit ; rien de plus fâcheux pour la civilisation. N’abandonnons pas ce principe fondamental, que l’homme est un être raisonnable et moral, avant d’être parqué dans telle ou telle langue, avant d’être un membre de telle ou telle race, un adhérent de telle ou telle culture. Avant la culture française, la culture allemande, la culture italienne, il y a la culture humaine. Voyez les grands hommes de la Renaissance ; ils n’étaient ni Français, ni Italiens, ni Allemands. Ils avaient retrouvé, par leur commerce avec l’antiquité, le secret de l’éducation véritable de l’esprit humain, et ils s’y dévouaient corps et âme. Comme ils firent bien !',
        zh: '这种唯语言是从的考量，与过分看重种族的做法一样，有着它自身的危险与弊端。一旦在这上面走上极端，人们就会把自己封闭在某一种被奉为民族本位的特定文化之中，作茧自缚，画地为牢。人们舍弃了在人类广袤原野上呼吸的开阔空气，转而把自己关进[同乡的小宗派聚会]{#g-qcn-s2-25}里去。对于心灵而言，再没有比这更糟糕的了；对于文明而言，再没有比这更可叹的了。我们切不可放弃这一根本原则：在被圈进某一种语言之前，在成为某一个种族的成员、某一种文化的信徒之前，人首先是一个理性而道德的存在者。在法兰西文化、德意志文化、意大利文化之前，先有人类文化。且看文艺复兴时代的那些伟人吧：他们既不是法兰西人，也不是意大利人，更不是德意志人。他们通过与古典古代的亲密交往，重新找回了真正陶冶人类心灵的奥秘，并为此倾注了全部身心。他们做得何其高明！',
        glosses: [
          {
            id: 'g-qcn-s2-25',
            anchor: '同乡的小宗派聚会',
            content:
              '法语 **conventicules de compatriotes**。**conventicule**（源出拉丁语指小词 **conventiculum**）原系教会法贬义词，指脱离普世教会、私下秘密集会的异端小教派团体；此处用以讥刺十九世纪欧洲各国排他的民族主义同乡会与学生社团，并与十五至十六世纪伊拉斯谟、比代、罗伊希林等文艺复兴人文主义者跨越国界、通用拉丁语往来唱和的「文人共和国」（Respublica litterarum）相映照。',
          },
        ],
      },
      {
        id: 'qcn-s2-b15',
        type: 'paragraph',
        num: '§ 15',
        fr: 'III. ― La religion ne saurait non plus offrir une base suffisante à l’établissement d’une nationalité moderne. À l’origine, la religion tenait à l’existence même du groupe social. Le groupe social était une extension de la famille. La religion, les rites étaient des rites de famille. La religion d’Athènes, c’était le culte d’Athènes même, de ses fondateurs mythiques, de ses lois, de ses usages. Elle n’impliquait aucune théologie dogmatique. Cette religion était, dans toute la force du terme, une religion d’État. On n’était pas Athénien si on refusait de la pratiquer. C’était au fond le culte de l’Acropole personnifiée. Jurer sur l’autel d’Aglaure[3], c’était prêter le serment de mourir pour la patrie. Cette religion était l’équivalent de ce qu’est chez nous l’acte de tirer au sort, ou le culte du drapeau. Refuser de participer à un tel culte était comme serait dans nos sociétés modernes refuser le service militaire. C’était déclarer qu’on n’était pas Athénien. D’un autre côté, il est clair qu’un tel culte n’avait pas de sens pour celui qui n’était pas d’Athènes ; aussi n’exerçait-on aucun prosélytisme pour forcer des étrangers à l’accepter ; les esclaves d’Athènes ne le pratiquaient pas. Il en fut de même dans quelques petites républiques du moyen âge. On n’était pas bon Vénitien si l’on ne jurait point par saint Marc ; on n’était pas bon Amalfitain si l’on ne mettait pas saint André au-dessus de tous les autres saints du paradis. Dans ces petites sociétés, ce qui a été plus tard persécution, tyrannie, était légitime et tirait aussi peu à conséquence que le fait chez nous de souhaiter la fête au père de famille et de lui adresser des vœux au premier jour de l’an.',
        zh: '**三** ——宗教同样不足以为现代民族的建立提供充分根基。在起源处，宗教直接关乎社会群体本身的存亡。那时的社会群体是家庭的延伸；宗教与仪礼便是家族的祭礼。雅典的宗教，就是对雅典本身、对她的神话建城始祖、对她的法律与习俗的崇拜。它并不包含任何教义神学。就这个词最严格的意义而言，这种宗教是一种国教。谁拒绝践行这种宗教，谁就不是雅典人。归根到底，那是对人格化的雅典卫城的崇拜。在[阿格劳罗斯祭坛]{#g-qcn-s2-26}[^qcn-fn03]前起誓，就是宣誓为祖国效死。这种宗教相当于我们今日的[抽签应征]{#g-qcn-s2-27}，或是对国旗的敬礼。拒绝参与这样的崇拜，就如同在我们现代社会里拒绝服兵役一样，等于公开声明自己不是雅典人。另一方面，显而易见，这样的崇拜对于非雅典人来说毫无意义；因此雅典人也从不热衷传教，绝不强迫外邦人接受这套崇拜；雅典的奴隶便不践行它。中世纪若干小型共和国的情形也是如此。一个人若是不指着圣马可起誓，便算不得好威尼斯人；[阿马尔菲人若是不把圣安德烈置于天国一切圣徒之上]{#g-qcn-s2-28}，便算不得好阿马尔菲人。在这些小型社会里，那些放在后世便属于迫害与专制的事，当时却是正当合理的，而且无伤大雅，就像今日我们在一家之主的命名瞻礼日向他道贺、在元旦向他拜年祝愿一样自然。',
        authorNotes: [
          {
            id: 'qcn-fn03',
            fr: 'Aglaure, c’est l’Acropole elle-même, qui s’est dévouée pour sauver la patrie.',
            zh: '阿格劳罗斯即是雅典卫城本身的化身，她曾为拯救祖国而献身。',
          },
        ],
        glosses: [
          {
            id: 'g-qcn-s2-26',
            anchor: '阿格劳罗斯祭坛',
            content:
              '**阿格劳罗斯**（希腊语 **Ἄγλαυρος**），神话中雅典首任国王刻克罗普斯之女。据古雅典地方史家菲洛科罗斯及演说家莱库古《控留克拉底》记载，厄琉息斯人进犯雅典时，德尔斐神谕示须有人自愿献身方能退敌，阿格劳罗斯遂从雅典卫城峭壁纵身跃下殉国。古雅典公民年满十八岁列入青年军事训练团（埃菲比，**ἔφηβοι**）时，均须在卫城岩坡下的阿格劳罗斯圣所（Aglaurion）领受盾牌长矛并宣读著名的《雅典青年公民誓词》，立誓绝不弃阵辱没神圣武装、誓死捍卫祖国祭坛与法制。',
          },
          {
            id: 'g-qcn-s2-27',
            anchor: '抽签应征',
            content:
              '法语 **l’acte de tirer au sort**，指十九世纪法国兵役制中的「征兵抽签」（tirage au sort）。依 1832 年《苏尔特兵役法》及普法战败后颁布的 1872 年 7 月《西塞征兵法》（直至 1889 年《弗雷西内兵役法》方废除抽签差等），全法年满二十岁的适龄男青年均须赴本乡公所从签筒中公开抽号，按号数决定编入五年常备现役（「坏签」）抑或仅服一年短期兵役（「好签」），抽签日遂成为法国城乡青年标志成年公民义务的公共仪式。',
          },
          {
            id: 'g-qcn-s2-28',
            anchor: '阿马尔菲人若是不把圣安德烈置于天国一切圣徒之上',
            content:
              '**阿马尔菲**（Amalfi）位于南意大利萨莱诺湾，九至十二世纪初曾为与威尼斯、比萨、热那亚并称的地中海海上商业共和国（《阿马尔菲海商法典》发源地）。正如威尼斯共和国于 828 年自亚历山大港迎回福音书作者圣马可遗骨并奉为城市主保圣人一样，阿马尔菲籍枢机主教彼得·卡普阿诺在第四次十字军攻陷君士坦丁堡后，于 1208 年将使徒**圣安德烈**（Sant’Andrea）遗骨迎归阿马尔菲主教座堂供奉，圣安德烈自此成为该城邦公民认同的最高象征。',
          },
        ],
      },
      {
        id: 'qcn-s2-b16',
        type: 'paragraph',
        num: '§ 16',
        fr: 'Ce qui était vrai à Sparte, à Athènes, ne l’était déjà plus dans les royaumes sortis de la conquête d’Alexandre, ne l’était surtout plus dans l’empire romain. Les persécutions d’Antiochus Épiphane pour amener l’Orient au culte de Jupiter Olympien, celles de l’empire romain pour maintenir une prétendue religion d’État furent une faute, un crime, une véritable absurdité. De nos jours, la situation est parfaitement claire. Il n’y a plus de masses croyant d’une manière uniforme. Chacun croit et pratique à sa guise, ce qu’il peut, comme il veut. Il n’y a plus de religion d’État ; on peut être Français, Anglais, Allemand, en étant catholique, protestant, israélite, en ne pratiquant aucun culte. La religion est devenue chose individuelle ; elle regarde la conscience de chacun. La division des nations en catholiques, protestantes, n’existe plus. La religion, qui, il y a cinquante-deux ans, était un élément si considérable dans la formation de la Belgique, garde toute son importance dans le for intérieur de chacun ; mais elle est sortie presque entièrement des raisons qui tracent les limites des peuples.',
        zh: '在斯巴达、在雅典曾经成立的道理，在亚历山大征服后涌现的诸王国里便已不再成立，在罗马帝国里更是早已不再成立。[安条克·伊皮法尼斯]{#g-qcn-s2-29}为了迫使东方改奉奥林匹亚朱庇特崇拜而发动的迫害，以及罗马帝国为了维持一种所谓国教而发动的历次迫害，全都是错误，是罪行，是彻头彻尾的荒谬。到了我们这个时代，情势已是一目了然。世上已不再有整齐划一地信奉同一种教义的大众。每个人各按己意，能信什么便信什么，愿怎么修行便怎么修行。国教已不复存在；一个人无论是天主教徒、新教徒、犹太教徒，还是不践行任何宗教礼拜，都可以同样是法国人、英国人或德国人。宗教已变成个人的事务，只关乎每个人自己的良知。把各民族划分为天主教民族与新教民族的做法，已经不复存在。[五十二年前在比利时的形成过程中曾扮演过如此重要角色的宗教]{#g-qcn-s2-30}，在每个人的内心深处固然保有全部重要性，但它几乎已经彻底退出了划定各民族疆界的那些理由。',
        glosses: [
          {
            id: 'g-qcn-s2-29',
            anchor: '安条克·伊皮法尼斯',
            content:
              '塞琉古王朝国王**安条克四世**（Antiochus IV Épiphane，公元前 175—前 164 年在位，王号「伊皮法尼斯」意为「神显者」）。公元前 167 年，他颁令强行推行希腊化政策，禁止犹太人谨守摩西律法与安息日，并将耶路撒冷第二圣殿改奉「奥林匹亚宙斯」（《玛加伯上》第 1 章、《玛加伯下》第 6 章第 2 节；勒南按罗马惯例译称「奥林匹亚朱庇特」），直接激起了犹太人的马加比起义。',
          },
          {
            id: 'g-qcn-s2-30',
            anchor: '五十二年前在比利时的形成过程中曾扮演过如此重要角色的宗教',
            content:
              '自 1882 年上推五十二年，即 **1830 年比利时革命**。1815 年维也纳会议将南部天主教尼德兰强行并入由信奉加尔文宗的奥兰治王室威廉一世统治的尼德兰联合王国；南部天主教派与自由派于 1828 年结成「联盟主义」阵线反对新教国王的教会与教育政策，并于 1830 年 8 至 10 月发动布鲁塞尔起义宣告比利时独立。',
          },
        ],
      },
      {
        id: 'qcn-s2-b17',
        type: 'paragraph',
        num: '§ 17',
        fr: 'IV. ― La communauté des intérêts est assurément un lien puissant entre les hommes. Les intérêts, cependant, suffisent-ils à faire une nation ? Je ne le crois pas. La communauté des intérêts fait les traités de commerce. Il y a dans la nationalité un côté de sentiment ; elle est âme et corps tout à la fois ; un Zollverein n’est pas une patrie.',
        zh: '**四** ——利益的共同体诚然是人与人之间强有力的纽带。然而，单凭利益就足以造就一个民族吗？我不这样认为。利益的共同体只能造就通商条约。在民族性之中包含着情感的一面；它是灵魂与躯体的合一；一个[**关税同盟**]{#g-qcn-s2-31}**并不是一个祖国**。',
        glosses: [
          {
            id: 'g-qcn-s2-31',
            anchor: '关税同盟',
            content:
              '原文直接使用德语专名 **Zollverein**，指普鲁士主导、于 1834 年 1 月 1 日正式生效的「德意志关税同盟」（Deutscher Zollverein）。该同盟在把哈布斯堡奥地利排除在外的前提下废除了德意志诸邦之间的内部关税，先于政治统一构建了共同市场；但在 1866 年普奥战争爆发时，巴伐利亚、符腾堡、巴登、萨克森等关税同盟成员邦仍纷纷站在奥地利一方与普鲁士交战。',
          },
        ],
      },
      {
        id: 'qcn-s2-b18',
        type: 'paragraph',
        num: '§ 18',
        fr: 'V. ― La géographie, ce qu’on appelle les frontières naturelles, a certainement une part considérable dans la division des nations. La géographie est un des facteurs essentiels de l’histoire. Les rivières ont conduit les races ; les montagnes les ont arrêtées. Les premières ont favorisé, les secondes ont limité les mouvements historiques. Peut-on dire cependant, comme le croient certains partis, que les limites d’une nation sont écrites sur la carte et que cette nation a le droit de s’adjuger ce qui est nécessaire pour arrondir certains contours, pour atteindre telle montagne, telle rivière, à laquelle on prête une sorte de faculté limitante a priori. Je ne connais pas de doctrine plus arbitraire ni plus funeste. Avec cela, on justifie toutes les violences. Et, d’abord, sont-ce les montagnes ou bien sont-ce les rivières qui forment ces prétendues frontières naturelles ? Il est incontestable que les montagnes séparent ; mais les fleuves réunissent plutôt. Et puis toutes les montagnes ne sauraient découper des États. Quelles sont celles qui séparent et celles qui ne séparent pas ? De Biarritz à Tornea, il n’y a pas une embouchure de fleuve qui ait plus qu’une autre un caractère bornal. Si l’histoire l’avait voulu, la Loire, la Seine, la Meuse, l’Elbe, l’Oder auraient, autant que le Rhin, ce caractère de frontière naturelle qui a fait commettre tant d’infractions au droit fondamental, qui est la volonté des hommes. On parle de raisons stratégiques. Rien n’est absolu ; il est clair que bien des concessions doivent être faites à la nécessité. Mais il ne faut pas que ces concessions aillent trop loin. Autrement, tout le monde réclamera ses convenances militaires, et ce sera la guerre sans fin. Non, ce n’est pas la terre plus que la race qui fait une nation. La terre fournit le substratum, le champ de la lutte et du travail ; l’homme fournit l’âme. L’homme est tout dans la formation de cette chose sacrée qu’on appelle un peuple. Rien de matériel n’y suffit. Une nation est un principe spirituel, résultant des complications profondes de l’histoire, une famille spirituelle, non un groupe déterminé par la configuration du sol.',
        zh: '**五** ——地理，亦即人们所谓的[天然疆界]{#g-qcn-s2-32}，在各民族的划分之中无疑占有相当可观的分量。地理乃是历史的基本要素之一。江河引导了各族的迁徙，山脉则阻截了他们的脚步；前者助长了历史的流动，后者则限制了历史的伸展。然而，难道我们可以像某些党派所笃信的那样，断言一个民族的疆界早已预先写在地图之上，断言这个民族有权自行判归那些为了凑整某段版图轮廓、为了推进到某座被赋予某种先验划界效力的山脉或某条河流所必需的领土吗？我不知道还有比这更武断、更贻害无穷的学说了。凭着这套学说，一切暴力行径都可以被粉饰得振振有词。首先，构成这些所谓天然疆界的，究竟是山脉还是江河呢？山脉诚然起着分隔作用，这是无可争辩的；但大河毋宁说是把两岸联结在一起。再说，也并非所有山脉都能切分出不同的国家来。究竟哪些山脉应当分界，哪些又不应当分界呢？[从比亚里茨到托尔内奥]{#g-qcn-s2-33}，没有任何一个河流入海口比另一个河口更天然地具有界碑的性质。倘若历史当初有意如此安排，卢瓦尔河、塞纳河、默兹河、易北河、奥得河，便统统会像莱茵河一样具有这种所谓「天然疆界」的性质——而人们正是假借莱茵河的这一性质，对那项最根本的权利、亦即人的意志，犯下了如此众多的侵害。人们又搬出种种战略理由。世上固然没有绝对的事；显而易见，面对现实必然性，不得不作出许多让步。但这类让步决不能走得太远。否则，人人都要索取符合自身军事便利的疆界，那就只能是永无休止的战争。不，土地并不比种族更能造就一个民族。土地提供了基质，提供了奋斗与劳作的场所；人则提供了灵魂。在塑造「人民」这一神圣事物的过程中，人就是一切。任何物质要素都不足以胜任。**民族是一种精神原则**，源于历史深沉繁复的演进；它是一个精神家族，而不是一个由地表地形所决定的群体。',
        glosses: [
          {
            id: 'g-qcn-s2-32',
            anchor: '天然疆界',
            content:
              '同时批评法德双方的领土扩张学说：在法国一侧，大革命时期丹东于 1793 年 1 月 31 日在国民公会上宣称「法兰西的疆界由大自然亲手标定，我们将在地平线的四角抵达它们：莱茵河一侧、大洋一侧、比利牛斯山一侧、阿尔卑斯山一侧」，据此吞并莱茵河左岸德语区（1840 年莱茵危机期间法国舆论仍重申此说）；在德国一侧，1871 年普军总参谋长赫尔穆特·冯·毛奇与俾斯麦不仅要求以孚日山脉山脊作为「天然疆界」割取阿尔萨斯，更纯粹出于「战略理由」（raisons stratégiques，即控制防御要塞群）强行并吞了法语城市梅斯及摩泽尔省周边法语区。',
          },
          {
            id: 'g-qcn-s2-33',
            anchor: '从比亚里茨到托尔内奥',
            content:
              '自西南向东北纵贯整个欧洲大西洋、北海与波罗的海海岸线的两端极点：**比亚里茨**（Biarritz）位于比斯开湾南端法西边境阿杜尔河与比达索阿河入海口附近；**托尔内奥**（Tornea，瑞典语 **Torneå**，芬兰语 **Tornio**）位于波罗的海波的尼亚湾最北端北极圈附近的托尔讷河入海口（1809 年瑞俄《弗雷德里克港条约》以此河划定瑞典与俄属芬兰大公国国界，1736—1737 年法国科学院莫佩尔蒂子午线测量队亦曾远赴该地而闻名法国学界）。',
          },
        ],
      },
      {
        id: 'qcn-s2-b19',
        type: 'paragraph',
        num: '§ 19',
        fr: 'Nous venons de voir ce qui ne suffit pas à créer un tel principe spirituel : la race, la langue, les intérêts, l’affinité religieuse, la géographie, les nécessités militaires. Que faut-il donc en plus ? Par suite de ce qui a été dit antérieurement, je n’aurai pas désormais à retenir bien longtemps votre attention.',
        zh: '我们方才已经看到，有哪些东西不足以创造出这样一种精神原则：种族、语言、利益、宗教亲缘、地理、军事需要，统统不够。那么，除此之外究竟还需要什么呢？有了前面所讲的一切作为铺垫，接下来我便无须再占用诸位太久的注意力了。',
      },
    ],
  },
];
