import type { BookSection } from '../../../types/book';

export const poincareCh12Ch14Sections: BookSection[] = [
  {
    "id": "ch12-optique-et-electricite",
    "roman": "XII",
    "titleOriginal": "Chapitre XII. L’optique et l’électricité",
    "titleZh": "第十二章 光学与电学",
    "aiModel": "Gemini-4-Carbon",
    "blocks": [
      {
        "id": "sh-ch12-p01",
        "type": "paragraph",
        "num": "§ 01",
        "fr": "La théorie de Fresnel. — Le meilleur exemple [1] que l’on puisse choisir est la théorie de la lumière et ses rapports avec la théorie de l’électricité. Grâce à Fresnel, l’optique est la partie la plus avancée de la physique ; la théorie dite des ondulations forme un ensemble vraiment satisfaisant pour l’esprit ; mais il ne faut pas lui demander ce qu’elle ne peut nous donner.",
        "zh": "**菲涅耳的理论**——人们所能挑选的最佳实例[^sh-fn-c12-1]，莫过于光的理论及其与电学理论的关系。多亏了菲涅耳，光学成为物理学中最成熟先进的分支；所谓的波动理论构成了一个真正令心智满意的整体；但我们切莫向它索取它根本无法给予我们的东西。",
        "authorNotes": [
          {
            "id": "sh-fn-c12-1",
            "fr": "Ce chapitre est la reproduction partielle des préfaces de deux de mes ouvrages : Théorie mathématique de la lumière (Paris, Naud, 1889) et Électricité et optique (Paris, Naud, 1901).",
            "zh": "本章部分转录自拙著《光的数学理论》（巴黎，诺出版社，1889 年）与《电学与光学》（巴黎，诺出版社，1901 年）两书的序言。"
          }
        ]
      },
      {
        "id": "sh-ch12-p02",
        "type": "paragraph",
        "num": "§ 02",
        "fr": "Les théories mathématiques n’ont pas pour objet de nous révéler la véritable nature des choses ; ce serait là une prétention déraisonnable. Leur but unique est de coordonner les lois physiques que l’expérience nous fait connaître, mais que sans le secours des mathématiques nous ne pourrions même énoncer.",
        "zh": "各门数学理论的目标并不是向我们揭示事物的真实本性；那样的奢望是不近情理的。它们唯一的目标，是把经验使我们获知、但若不借助数学我们甚至连陈述都无从陈述的各项物理定律协调统一起来。"
      },
      {
        "id": "sh-ch12-p03",
        "type": "paragraph",
        "num": "§ 03",
        "fr": "Peu nous importe que l’éther existe réellement, c’est l’affaire des métaphysiciens ; l’essentiel pour nous c’est que tout se passe comme s’il existait et que cette hypothèse est commode pour l’explication des phénomènes. Après tout, avons-nous d’autre raison de croire à l’existence des objets matériels ? Ce n’est là aussi qu’une hypothèse commode ; seulement elle ne cessera jamais de l’être, tandis qu’un jour viendra sans doute où l’éther sera rejeté comme inutile.",
        "zh": "以太究竟是否真实存在，对我们而言无关宏旨，那是形而上学家的分内事；对我们紧要的只是：一切现象发生起来都**宛如以太存在一般**，而且这一假设对于解释现象是便利的。说到底，我们相信物质对象的存在，难道还有别的什么理由吗？那也同样不过是一项便利的假设；只不过后一项假设永远不会丧失其便利性，而以太则在将来某一天无疑会被当作无用的累赘予以抛弃。"
      },
      {
        "id": "sh-ch12-p04",
        "type": "paragraph",
        "num": "§ 04",
        "fr": "Mais ce jour-là même, les lois de l’optique et les équations qui les traduisent analytiquement resteront vraies, au moins comme première approximation. Il sera donc toujours utile d’étudier une doctrine qui relie entre elles toutes ces équations.",
        "zh": "然而，即便到了那一天，光学的各项定律以及用分析语言将其翻译出来的那些方程，仍将（至少作为第一级近似）继续成立。因此，研习一门把所有这些方程彼此联结起来的学说，将永远是有益的事。"
      },
      {
        "id": "sh-ch12-p05",
        "type": "paragraph",
        "num": "§ 05",
        "fr": "La théorie des ondulations repose sur une hypothèse moléculaire ; pour les uns qui croient découvrir ainsi la cause sous la loi, c’est un avantage ; pour les autres, c’est une raison de méfiance ; mais cette méfiance me paraît aussi peu justifiée que l’illusion des premiers.",
        "zh": "波动理论建立在一项分子假设之上；对于那些自以为借此发现了隐藏在定律底下之原因的人来说，这是一项长处；对于另一些人来说，这却是引起猜疑的理由；但在我看来，后一种人的猜疑同前一种人的幻觉一样缺乏正当根据。"
      },
      {
        "id": "sh-ch12-p06",
        "type": "paragraph",
        "num": "§ 06",
        "fr": "Ces hypothèses ne jouent qu’un rôle secondaire. On pourrait les sacrifier ; on ne le fait pas d’ordinaire parce que l’exposition y perdrait en clarté, mais cette raison est la seule.",
        "zh": "这类假设只扮演着次要的角色。人们完全可以把它们舍弃；人们通常不这样做，纯粹是因为一旦舍弃，理论阐述便会在清晰明快上有所折损——而这乃是唯一的理由。"
      },
      {
        "id": "sh-ch12-p07",
        "type": "paragraph",
        "num": "§ 07",
        "fr": "En effet, si on y regardait de près, on verrait qu’on n’emprunte aux hypothèses moléculaires que deux choses : le principe de la conservation de l’énergie et la forme linéaire des équations qui est la loi générale des petits mouvements, comme de toutes les petites variations.",
        "zh": "事实上，只要凑近细看便会发觉，人们向分子假设所借取的只有两样东西：能量守恒原理，以及方程的线性形式——后者乃是微小运动以及一切微小变分的普遍规律。"
      },
      {
        "id": "sh-ch12-p08",
        "type": "paragraph",
        "num": "§ 08",
        "fr": "C’est ce qui explique pourquoi la plupart des conclusions de Fresnel subsistent sans changement quand on adopte la théorie électro-magnétique de la lumière.",
        "zh": "这便解释了为什么在改采光的电磁理论之后，菲涅耳的绝大部分结论依然能够原封不动地留存下来。"
      },
      {
        "id": "sh-ch12-p09",
        "type": "paragraph",
        "num": "§ 09",
        "fr": "La Théorie de Maxwell. — C’est, on le sait, Maxwell qui a rattaché par un lien étroit deux parties de la physique, jusque-là complètement étrangères l’une à l’autre, l’optique et l’électricité. En se fondant ainsi dans un ensemble plus vaste, dans une harmonie supérieure, l’optique de Fresnel n’a pas cessé d’être vivante. Ses diverses parties subsistent, et leurs rapports mutuels sont toujours les mêmes. Seulement, le langage dont nous nous servons pour les exprimer a changé, et d’autre part, Maxwell nous a révélé d’autres rapports, jusqu’à lui insoupçonnés, entre les différentes parties de l’optique et le domaine de l’électricité.",
        "zh": "**麦克斯韦的理论**——众所周知，正是麦克斯韦用一条紧密的纽带，把此前完全互不相干的两个物理学分支——光学与电学——联结在了一起。菲涅耳的光学就这样融汇进一个更辽阔的整体、一种更高层次的和谐之中，却并未因此失去生机。它的各个组成部分依然存留，它们彼此间的相互关系也始终如故。只不过，我们用以表达它们的语言改变了；与此同时，麦克斯韦还在光学各分支与电学领域之间向我们揭示出了在他之前无人料及的另一些关系。"
      },
      {
        "id": "sh-ch12-p10",
        "type": "paragraph",
        "num": "§ 10",
        "fr": "La première fois qu’un lecteur français ouvre le livre de Maxwell, un sentiment de malaise, et souvent même de défiance se mêle d’abord à son admiration. Ce n’est qu’après un commerce prolongé et au prix de beaucoup d’efforts, que ce sentiment se dissipe. Quelques esprits éminents le conservent même toujours.",
        "zh": "当一位法国读者初次翻开麦克斯韦的著作时，在赞叹之余，心头起初总不免夹杂着一丝不安，甚至往往带有一丝戒心。唯有经过长久研读并付出巨大努力之后，这种不适感才会消散。更有若干杰出头脑甚至终生也未能消除这种戒心。"
      },
      {
        "id": "sh-ch12-p11",
        "type": "paragraph",
        "num": "§ 11",
        "fr": "Pourquoi les idées du savant anglais ont-elles tant de peine à s’acclimater chez nous ? C’est sans doute que l’éducation reçue par la plupart des Français éclairés les dispose à goûter la précision et la logique avant toute autre qualité.",
        "zh": "为什么这位英国学者的思想在我们这里竟如此水土不服、难以扎根呢？原因无疑在于，大多数受过良好教育的法国人所接受的学术熏陶，使他们养成了把精确性与逻辑严密性置于其他一切品质之上的品味。"
      },
      {
        "id": "sh-ch12-p12",
        "type": "paragraph",
        "num": "§ 12",
        "fr": "Les anciennes théories de la physique mathématique nous donnaient à cet égard une satisfaction complète. Tous nos maîtres, depuis Laplace jusqu’à Cauchy, ont procédé de la même manière. Partant d’hypothèses nettement énoncées, ils en ont déduit toutes les conséquences avec une rigueur mathématique, et les ont comparées ensuite avec l’expérience. Ils semblent vouloir donner à chacune des branches de la physique la même précision qu’à la mécanique céleste.",
        "zh": "旧日的法国数学物理学理论在这一方面曾给予我们十足的满足。[自拉普拉斯直至柯西]{#g-sh-c12-01}，我们的历代大师莫不遵循同一套治学门径：从明确陈述出来的假设出发，以数学上的严密性推演出它的全部推论，然后再拿这些推论同实验加以比照。他们似乎渴望赋予物理学的每一个分支以天体力学那样的精确性。",
        "glosses": [
          {
            "id": "g-sh-c12-01",
            "anchor": "自拉普拉斯直至柯西",
            "content": "十九世纪上半叶法国数理物理学派的正统范式：拉普拉斯与泊松倡导以质点间有心力推导毛细、声学、热学与静电学；奥古斯丁-路易·柯西（Augustin-Louis Cauchy，1789—1857）则在 1830 年代将以太模塑为由数学质点按有心力相互作用构成的晶格点阵，试图以严密的分子动力学方程演绎晶体弹性波与光的色散、偏振。"
          }
        ]
      },
      {
        "id": "sh-ch12-p13",
        "type": "paragraph",
        "num": "§ 13",
        "fr": "Pour un esprit accoutumé à admirer de tels modèles, une théorie est difficilement satisfaisante. Non seulement il n’y tolérera pas la moindre apparence de contradiction, mais il exigera que les diverses parties en soient logiquement reliées les unes aux autres et que le nombre des hypothèses distinctes soit réduit au minimum.",
        "zh": "对于习惯了仰慕这类典范的头脑来说，一套新理论很难轻易令他满意。他不仅容不得理论中出现哪怕最微小的表面矛盾，还要求理论的各个部分之间都有严丝合缝的逻辑联系，并要求将彼此独立的假设数目压缩到最低限度。"
      },
      {
        "id": "sh-ch12-p14",
        "type": "paragraph",
        "num": "§ 14",
        "fr": "Ce n’est pas tout, il aura encore d’autres exigences qui me paraissent moins raisonnables. Derrière la matière qu’atteignent nos sens et que l’expérience nous fait connaître, il voudra voir une autre matière, la seule véritable à ses yeux, qui n’aura plus que des qualités purement géométriques et dont les atomes ne seront plus que des points mathématiques soumis aux seules lois de la dynamique. Et pourtant ces atomes invisibles et sans couleur, il cherchera, par une inconsciente contradiction, à se les représenter et par conséquent à les rapprocher le plus possible de la matière vulgaire.",
        "zh": "这还不算完，他还会提出另一些在我看来不那么合乎情理的要求。在我们的感官所能触及、经验使我们认识的物质背后，他总想看到另一种物质——在他眼中那才是唯一的真物质：它只具备纯粹几何学上的性质，它的原子不过是一些仅受动力学定律支配的数学点。然而，凭着一种不自觉的自相矛盾，他又总是设法在想象中具体表象出这些不可见、无颜色的原子，从而力求使它们尽可能接近日常的寻常物质。"
      },
      {
        "id": "sh-ch12-p15",
        "type": "paragraph",
        "num": "§ 15",
        "fr": "C’est alors seulement qu’il sera pleinement satisfait et s’imaginera avoir pénétré le secret de l’univers. Si cette satisfaction est trompeuse, il n’en est pas moins pénible d’y renoncer.",
        "zh": "唯有到了那一步，他才会心满意足，自以为已经洞悉了宇宙的奥秘。这种满足感纵然是虚幻欺人的，真要割舍它却依然令人痛苦。"
      },
      {
        "id": "sh-ch12-p16",
        "type": "paragraph",
        "num": "§ 16",
        "fr": "Ainsi, en ouvrant Maxwell, un Français s’attend à y trouver un ensemble théorique aussi logique et aussi précis que l’optique physique fondée sur l’hypothèse de l’éther ; il se prépare ainsi une déception que je voudrais éviter au lecteur en l’avertissant tout de suite de ce qu’il doit chercher dans Maxwell et de ce qu’il n’y saurait trouver.",
        "zh": "因此，当一位法国人翻开麦克斯韦的书时，他指望在里面找到一套像建立在以太假说之上的物理光学那样逻辑井然、精确严密的理论体系；他由此便给自己埋下了一场失望，而我愿在此预先提醒读者在麦克斯韦书中应当寻找什么、又不可能在其中找到什么，好让读者免受这场失望之苦。"
      },
      {
        "id": "sh-ch12-p17",
        "type": "paragraph",
        "num": "§ 17",
        "fr": "Maxwell ne donne pas une explication mécanique de l’électricité et du magnétisme ; il se borne à démontrer que cette explication est possible.",
        "zh": "**麦克斯韦并没有给出关于电与磁的力学解释；他仅限于证明这种解释是可能的。**"
      },
      {
        "id": "sh-ch12-p18",
        "type": "paragraph",
        "num": "§ 18",
        "fr": "Il montre également que les phénomènes optiques ne sont qu’un cas particulier des phénomènes électromagnétiques. De toute théorie de l’électricité, on pourra donc déduire immédiatement une théorie de la lumière.",
        "zh": "他同样证明了，光学现象不过是电磁现象的一个特例。因此，从任何一套电学理论中，都能立即演绎出一套光的理论。"
      },
      {
        "id": "sh-ch12-p19",
        "type": "paragraph",
        "num": "§ 19",
        "fr": "La réciproque n’est malheureusement pas vraie ; d’une explication complète de la lumière, il n’est pas toujours aisé de tirer une explication complète des phénomènes électriques. Cela n’est pas facile, en particulier, si l’on veut partir de la théorie de Fresnel ; cela ne serait sans doute pas impossible ; mais on n’en arrive pas moins à se demander si l’on ne va pas être forcé de renoncer à d’admirables résultats que l’on croyait définitivement acquis. Cela semble un pas en arrière ; et beaucoup de bons esprits ne veulent pas s’y résigner.",
        "zh": "遗憾的是，其逆命题却并不成立：从一套完备的光的解释出发，并不总是容易引申出一套完备的电学现象解释。尤其是倘若人们想要从菲涅耳的理论出发，做起这件事来便绝非易事；这无疑并非绝对办不到，但人们终归还是不禁扪心自问，自己是否将被迫放弃那些原以为早已稳如磐石的辉煌成果。这看起来像是一次倒退；许多明达的头脑都不愿甘心接受这一局面。"
      },
      {
        "id": "sh-ch12-p20",
        "type": "paragraph",
        "num": "§ 20",
        "fr": "Quand le lecteur aura consenti à borner ses espérances, il se heurtera encore à d’autres difficultés, le savant anglais ne cherche pas à construire un édifice unique, définitif et bien ordonné, il semble plutôt qu’il élève un grand nombre de constructions provisoires et indépendantes, entre lesquelles les communications sont difficiles et quelquefois impossibles.",
        "zh": "就算读者同意节制自己的期盼，他也还会撞上另一些困难：这位英国学者并不试图构筑一座唯一、定型且井然有序的宏伟大厦，他看上去倒更像是在搭建一大批权宜而彼此独立的临时建筑，各座建筑之间的交通往来颇为艰难，有时甚至根本无法互通。"
      },
      {
        "id": "sh-ch12-p21",
        "type": "paragraph",
        "num": "§ 21",
        "fr": "Prenons comme exemple le chapitre où l’on explique les attractions électrostatiques par des pressions et des tensions qui régneraient dans le milieu diélectrique. Ce chapitre pourrait être supprimé sans que le reste du volume en devînt moins clair et moins complet, et d’un autre côté il contient une théorie qui se suffit à elle-même et on pourrait le comprendre sans avoir lu une seule des lignes qui précèdent ou qui suivent. Mais il n’est pas seulement indépendant du reste de l’ouvrage ; il est difficile de le concilier avec les idées fondamentales du livre. Maxwell ne tente même pas cette conciliation, il se borne à dire : « I have not been able to make the next step, namely, to account by mechanical considerations for these stresses in the dielectric. »",
        "zh": "不妨拿书中靠电介质媒质内部盛行的压力与张力来解释静电引力的那一章为例。哪怕把这一章整章删去，全书其余部分也丝毫不会因此变得不够清晰或不够完备；而另一方面，这一章本身又包含着一套自给自足的理论，哪怕前后的文字一行也没读过，读者也照样能够读懂它。然而它不仅独立于全书其余部分，甚至很难同该书的基本思想调和起来。麦克斯韦甚至根本不尝试作这种调和，他只是淡淡地说了一句：「[我尚未能迈出下一步，即借助力学考量来解释电介质中的这些应力。]{#g-sh-c12-02}」",
        "glosses": [
          {
            "id": "g-sh-c12-02",
            "anchor": "我尚未能迈出下一步，即借助力学考量来解释电介质中的这些应力。",
            "content": "引自麦克斯韦《电磁学通论》（1873 年，第一卷第一编第五章第 111 节），原文保留英文：「I have not been able to make the next step, namely, to account by mechanical considerations for these stresses in the dielectric.」麦克斯韦在该章推导了再现库仑静电力的麦克斯韦应力张量（沿电力线方向为张力、垂直电力线方向为压力），但坦承并未给出产生该应力的以太微观力学机制。"
          }
        ]
      },
      {
        "id": "sh-ch12-p22",
        "type": "paragraph",
        "num": "§ 22",
        "fr": "Cet exemple suffira pour faire comprendre ma pensée ; je pourrais en citer beaucoup d’autres. Ainsi, qui se douterait en lisant les pages consacrées à la polarisation rotatoire magnétique qu’il y a identité entre les phénomènes optiques et magnétiques ?",
        "zh": "单凭这一个例子便足以说明我的意思了；我本还可以举出许多别的例子。譬如，在阅读书中专论磁致旋光偏振的那些页码时，谁能猜得出光学现象与磁学现象之间竟具有同一性呢？"
      },
      {
        "id": "sh-ch12-p23",
        "type": "paragraph",
        "num": "§ 23",
        "fr": "On ne doit donc pas se flatter d’éviter toute contradiction ; mais il faut en prendre son parti. Deux théories contradictoires peuvent en effet pourvu qu’on ne les mêle pas, et qu’on n’y cherche pas le fond des choses, être toutes deux d’utiles instruments de recherches, et peut-être la lecture de Maxwell serait-elle moins suggestive s’il ne nous avait pas ouvert tant de voies nouvelles divergentes.",
        "zh": "因此，切莫奢望能在其中避免一切矛盾；对此必须泰然处之。事实上，两套彼此矛盾的理论，只要人们不把它们混杂揉合在一起，也不指望在它们里面探求事物的终极底蕴，便完全可以双双充当有用的研究工具；假使麦克斯韦当初没有为我们开辟出这么多条彼此分岔的新路径，阅读他的著作恐怕也不会像今天这样富有启发性了。"
      },
      {
        "id": "sh-ch12-p24",
        "type": "paragraph",
        "num": "§ 24",
        "fr": "Mais l’idée fondamentale se trouve de la sorte un peu masquée. Elle l’est si bien, que dans la plupart des ouvrages de vulgarisation, elle est le seul point qui soit complètement laissé de côté.",
        "zh": "然而如此一来，全书的**根本思想**便多少被遮蔽了起来。它被遮蔽得如此严实，以致在绝大多数通俗介绍读物中，唯独这最核心的一点被彻底略而不谈。"
      },
      {
        "id": "sh-ch12-p25",
        "type": "paragraph",
        "num": "§ 25",
        "fr": "Je crois donc devoir, pour en mieux faire ressortir l’importance, expliquer en quoi consiste cette idée fondamentale. Mais pour cela une courte digression est nécessaire.",
        "zh": "因此，为了更鲜明地凸显它的重要性，我认为有必要专门解释一下这一根本思想究竟是什么。为此需要先作一段简短的题外铺垫。"
      },
      {
        "id": "sh-ch12-p26",
        "type": "paragraph",
        "num": "§ 26",
        "fr": "De l’explication mécanique des phénomènes physiques. — Dans tout phénomène physique, il y a un certain nombre de paramètres que l’expérience atteint directement et qu’elle permet de mesurer. Je les appellerai les paramètres q.",
        "zh": "**论物理现象的力学解释**——在一切物理现象中，都存在若干可由实验直接触及并加以测量的参数。我将把它们称为参数 q。"
      },
      {
        "id": "sh-ch12-p27",
        "type": "paragraph",
        "num": "§ 27",
        "fr": "L’observation nous fait connaître ensuite les lois des variations de ces paramètres et ces lois peuvent généralement se mettre sous la forme d’équations différentielles qui lient entre eux les paramètres q et le temps.",
        "zh": "随后，观测使我们获知这些参数变化的定律，而这些定律通常可以写成把各个参数 q 与时间联系起来的微分方程形式。"
      },
      {
        "id": "sh-ch12-p28",
        "type": "paragraph",
        "num": "§ 28",
        "fr": "Que faut-il faire pour donner une interprétation mécanique d’un pareil phénomène ?",
        "zh": "要想为这样一种现象提供一套力学解释，应当怎样做呢？"
      },
      {
        "id": "sh-ch12-p29",
        "type": "paragraph",
        "num": "§ 29",
        "fr": "On cherchera à l’expliquer soit par les mouvements de la matière ordinaire, soit par ceux d’un ou de plusieurs fluides hypothétiques.",
        "zh": "人们会设法要么靠寻常物质的运动、要么靠一种或几种假想流体的运动来解释它。"
      },
      {
        "id": "sh-ch12-p30",
        "type": "paragraph",
        "num": "§ 30",
        "fr": "Ces fluides seront considérés comme formés d’un très grand nombre de molécules isolées m.",
        "zh": "这些流体将被看作由数目极其庞大的分立分子 m 所组成。"
      },
      {
        "id": "sh-ch12-p31",
        "type": "paragraph",
        "num": "§ 31",
        "fr": "Quand dirons-nous alors que nous avons une explication mécanique complète du phénomène ? Ce sera d’une part quand nous connaîtrons les équations différentielles auxquelles satisfont les coordonnées de ces molécules hypothétiques m, équations qui d’ailleurs devront être conformes aux principes de la dynamique ; et d’autre part quand nous connaîtrons les relations qui définissent les coordonnées des molécules m en fonctions des paramètres q, accessibles à l’expérience.",
        "zh": "那么，什么时候我们才可以说自己已经获得了该现象的一套**完备力学解释**呢？一方面，当我们知道了这些假想分子 m 的坐标所满足的微分方程——且这些方程必须符合动力学各项原理；另一方面，当我们知道了把分子 m 的坐标确定为实验可及参数 q 之函数的关系式时。"
      },
      {
        "id": "sh-ch12-p32",
        "type": "paragraph",
        "num": "§ 32",
        "fr": "Ces équations, je l’ai dit, doivent être conformes aux principes de la dynamique et en particulier au principe de la conservation de l’énergie et au principe de moindre action.",
        "zh": "我已经说过，这些方程必须符合动力学的各项原理，尤其必须符合能量守恒原理与最小作用量原理。"
      },
      {
        "id": "sh-ch12-p33",
        "type": "paragraph",
        "num": "§ 33",
        "fr": "Le premier de ces deux principes nous apprend que l’énergie totale est constante et que cette énergie se divise en deux parties :",
        "zh": "这两条原理中的第一条告诉我们，总能量是恒定的，且这一能量分为两部分："
      },
      {
        "id": "sh-ch12-p34",
        "type": "paragraph",
        "num": "§ 34",
        "fr": "1° L’énergie cinétique ou force vive, qui dépend des masses des molécules hypothétiques m et de leurs vitesses, et que j’appellerai T ;",
        "zh": "第一，动能，亦即活力，它取决于假想分子 m 的质量及其速度，我将称之为 T；"
      },
      {
        "id": "sh-ch12-p35",
        "type": "paragraph",
        "num": "§ 35",
        "fr": "2° Et l’énergie potentielle qui dépend seulement des coordonnées de ces molécules et que j’appellerai U. C’est la somme des deux énergies T et U qui est constante.",
        "zh": "第二，势能，它仅取决于这些分子的坐标，我将称之为 U。保持恒定的，正是 T 与 U 这两种能量之和。"
      },
      {
        "id": "sh-ch12-p36",
        "type": "paragraph",
        "num": "§ 36",
        "fr": "Que nous enseigne maintenant le principe de moindre action ? Il nous enseigne que pour passer de la situation initiale qu’il occupe à l’instant t₀ à la situation finale qu’il occupe à l’instant t₁, le système doit prendre un chemin tel que, dans l’intervalle de temps qui s’écoule entre les deux instants t₀ et t₁ la valeur moyenne de « l’action » (c’est-à-dire de la différence entre les deux énergies T et U) soit aussi petite que possible. Le premier des deux principes est d’ailleurs une conséquence du second.",
        "zh": "那么，最小作用量原理又教导我们什么呢？它教导我们：为了从时刻 t₀ 所占据的初始位形过渡到时刻 t₁ 所占据的最终位形，系统所采取的路径，必须使在 t₀ 与 t₁ 两个时刻之间流逝的时间间隔内，「作用量」（亦即 T 与 U 两种能量之差）的平均值尽可能小。况且，前一条原理本身便是这第二条原理的推论。"
      },
      {
        "id": "sh-ch12-p37",
        "type": "paragraph",
        "num": "§ 37",
        "fr": "Si l’on connaît les deux fonctions T et U, ce principe suffit pour déterminer les équations du mouvement.",
        "zh": "只要已知 T 与 U 这两个函数，单凭这条原理便足以确定运动方程。"
      },
      {
        "id": "sh-ch12-p38",
        "type": "paragraph",
        "num": "§ 38",
        "fr": "Parmi tous les chemins qui permettent de passer d’une situation à une autre, il y en a évidemment un pour lequel la valeur moyenne de l’action est plus petite que pour tous les autres. Il n’y en a d’ailleurs qu’un, et il en résulte que le principe de moindre action suffit pour déterminer le chemin suivi et par conséquent les équations du mouvement.",
        "zh": "在允许从一种位形过渡到另一种位形的所有路径当中，显然存在一条路径，其作用量的平均值小于其余一切路径。而且这样的路径只有唯一一条；由此可知，最小作用量原理足以确定系统所遵循的路径，从而确定运动方程。"
      },
      {
        "id": "sh-ch12-p39",
        "type": "paragraph",
        "num": "§ 39",
        "fr": "On obtient ainsi ce qu’on appelle les équations de Lagrange.",
        "zh": "人们由此得到的，便是通称的**拉格朗日方程**。"
      },
      {
        "id": "sh-ch12-p40",
        "type": "paragraph",
        "num": "§ 40",
        "fr": "Dans ces équations, les variables indépendantes sont les coordonnées des molécules hypothétiques m ; mais je suppose maintenant que l’on prenne pour variables les paramètres q directement accessibles à l’expérience.",
        "zh": "在这些方程中，自变量原本是假想分子 m 的坐标；但现在我假定，我们改取实验可直接触及的参数 q 作为自变量。"
      },
      {
        "id": "sh-ch12-p41",
        "type": "paragraph",
        "num": "§ 41",
        "fr": "Les deux parties de l’énergie devront alors s’exprimer en fonction des paramètres q et de leurs dérivées ; ce sera évidemment sous cette forme qu’elles apparaîtront à l’expérimentateur. Celui-ci cherchera naturellement à définir l’énergie potentielle et l’énergie cinétique à l’aide des quantités qu’il peut directement observer [2].",
        "zh": "此时，能量的这两个部分便必须表为参数 q 及其导数的函数；显而易见，它们正是以这种形式呈现在实验家面前的。实验家自然而然会设法借助自己能够直接观测的那些量来定义势能与动能[^sh-fn-c12-2]。",
        "authorNotes": [
          {
            "id": "sh-fn-c12-2",
            "fr": "Ajoutons que U dépendra seulement des q, que T dépendra des q et de leurs dérivées par rapport au temps et sera un polynôme homogène du second degré par rapport à ces dérivées.",
            "zh": "不妨补充说明：U 仅依赖于各参数 q，而 T 则依赖于各参数 q 及其对时间的导数，且是关于这些导数的二次齐次多项式。"
          }
        ]
      },
      {
        "id": "sh-ch12-p42",
        "type": "paragraph",
        "num": "§ 42",
        "fr": "Cela posé, le système ira toujours d’une situation à une autre par un chemin tel que l’action moyenne soit minima.",
        "zh": "既明乎此，系统从一种位形前往另一种位形时，就依然总是沿着使平均作用量取极小值的路径行进。"
      },
      {
        "id": "sh-ch12-p43",
        "type": "paragraph",
        "num": "§ 43",
        "fr": "Peu importe que T et U soient maintenant exprimés à l’aide des paramètres q et de leurs dérivées ; peu importe que ce soit également par le moyen de ces paramètres que nous définissions les situations initiale et finale ; le principe de moindre action reste toujours vrai.",
        "zh": "无论此时 T 与 U 是借助参数 q 及其导数来表示的，也无论我们同样是借助这些参数来定义初始位形与最终位形的，都无关紧要：最小作用量原理依然始终成立。"
      },
      {
        "id": "sh-ch12-p44",
        "type": "paragraph",
        "num": "§ 44",
        "fr": "Or, ici encore, de tous les chemins qui mènent d’une situation à une autre, il y en a un pour lequel l’action moyenne est minima et il n’y en a qu’un. Le principe de moindre action suffit donc pour déterminer les équations différentielles qui définissent les variations des paramètres q.",
        "zh": "而在这里，通向另一位形的一切路径当中，依然有且仅有唯一一条路径使平均作用量取极小值。因此，单凭最小作用量原理，便足以确定支配各参数 q 如何变化的微分方程。"
      },
      {
        "id": "sh-ch12-p45",
        "type": "paragraph",
        "num": "§ 45",
        "fr": "Les équations ainsi obtenues sont une autre forme des équations de Lagrange.",
        "zh": "如此所得的方程，便是**拉格朗日方程的另一种形式**。"
      },
      {
        "id": "sh-ch12-p46",
        "type": "paragraph",
        "num": "§ 46",
        "fr": "Pour former ces équations, nous n’avons pas besoin de connaître les relations qui lient les paramètres q aux coordonnées des molécules hypothétiques, ni les masses de ces molécules, ni l’expression de U en fonction des coordonnées de ces molécules. Tout ce que nous avons besoin de connaître, c’est l’expression de U en fonction des q et celle de T en fonction des q et de leurs dérivées, c’est-à-dire les expressions de l’énergie cinétique et de l’énergie potentielle en fonctions des données expérimentales.",
        "zh": "为了列出这组方程，我们根本不需要知道把参数 q 同假想分子坐标联系起来的关系式，也不需要知道那些分子的质量，更不需要知道 U 作为那些分子坐标之函数的具体表达式。我们唯一需要知道的，只是 U 作为 q 之函数的表达式，以及 T 作为 q 及其导数之函数的表达式——换言之，即动能与势能表为各项实验数据之函数的表达式。"
      },
      {
        "id": "sh-ch12-p47",
        "type": "paragraph",
        "num": "§ 47",
        "fr": "Alors de deux choses l’une, ou bien pour un choix convenable des fonctions T et U, les équations de Lagrange, construites comme nous venons de le dire, seront identiques aux équations différentielles déduites des expériences ; ou bien il n’existera pas de fonctions T et U, pour lesquelles cet accord ait lieu. Dans ce dernier cas, il est clair qu’aucune explication mécanique n’est possible.",
        "zh": "此时必居其一：要么在恰当选取函数 T 与 U 之后，按我们方才所述方式构筑起来的拉格朗日方程，与从实验中归纳出来的微分方程完全一致；要么根本不存在任何函数 T 与 U 能使二者达成一致。在后一种情形下，显而易见，任何力学解释都是不可能的。"
      },
      {
        "id": "sh-ch12-p48",
        "type": "paragraph",
        "num": "§ 48",
        "fr": "La condition nécessaire pour qu’une explication mécanique soit possible, c’est donc que l’on puisse choisir les fonctions T et U, de façon à satisfaire au principe de la moindre action, entraînant celui de la conservation de l’énergie.",
        "zh": "因此，一种力学解释之所以可能的**必要条件**，就是能够适当选取函数 T 与 U，使之满足最小作用量原理（并由此自然蕴涵能量守恒原理）。"
      },
      {
        "id": "sh-ch12-p49",
        "type": "paragraph",
        "num": "§ 49",
        "fr": "Cette condition est d’ailleurs suffisante ; supposons en effet qu’on ait trouvé une fonction U des paramètres q, qui représente une des parties de l’énergie, qu’une autre partie de l’énergie que nous représenterons par T soit une fonction des q et de leurs dérivées, et qu’elle soit un polynôme homogène du second degré par rapport à ces dérivées ; et enfin que les équations de Lagrange formées à l’aide de ces deux fonctions T et U soient conformes aux données de l’expérience.",
        "zh": "不仅如此，这一条件同时也是**充分的**。事实上，假定人们已经找到了代表能量其中一部分的、关于参数 q 的函数 U；代表能量另一部分的函数 T 则是关于 q 及其导数的函数，且是关于这些导数的二次齐次多项式；最后，借助 T 与 U 这两个函数列出的拉格朗日方程与实验数据完全吻合。"
      },
      {
        "id": "sh-ch12-p50",
        "type": "paragraph",
        "num": "§ 50",
        "fr": "Que faut-il pour déduire de là une explication mécanique ? Il faut que U puisse être regardé comme l’énergie potentielle d’un système et T comme la force vive de ce même système.",
        "zh": "要想从中推演出一套具体的力学解释，还需要什么条件呢？只需要 U 能够被看作某一个系统的势能，同时 T 能够被看作同一个系统的活力即可。"
      },
      {
        "id": "sh-ch12-p51",
        "type": "paragraph",
        "num": "§ 51",
        "fr": "Pas de difficulté en ce qui concerne U ; mais T pourra-t-il être regardé comme la force vive d’un système matériel ?",
        "zh": "就 U 而言毫无困难；可是 T 能否被看作某个物质系统的活力呢？"
      },
      {
        "id": "sh-ch12-p52",
        "type": "paragraph",
        "num": "§ 52",
        "fr": "Il est aisé de montrer que cela est toujours possible, et même d’une infinité de manières. Je me bornerai à renvoyer pour plus de détails à la préface de mon ouvrage : Électricité et optique.",
        "zh": "不难证明，这**永远是办得到的，甚至可以用无穷多种方式办到**。关于更多细节，我仅限于指引读者参阅拙著《电学与光学》的序言。"
      },
      {
        "id": "sh-ch12-p53",
        "type": "paragraph",
        "num": "§ 53",
        "fr": "Ainsi si on ne peut pas satisfaire au principe de moindre action, il n’y a pas d’explication mécanique possible ; si on y peut satisfaire, il y en a non seulement une, mais une infinité, d’où il résulte que dès qu’il y en a une, il y en a une infinité d’autres.",
        "zh": "由此可见，倘若无法满足最小作用量原理，便不存在任何可能的力学解释；倘若能够满足该原理，则不仅存在一种力学解释，而且存在**无穷多种**；由此便得出结论：只要存在一种力学解释，就必定同时存在无穷多种其他的力学解释。"
      },
      {
        "id": "sh-ch12-p54",
        "type": "paragraph",
        "num": "§ 54",
        "fr": "Une observation encore.",
        "zh": "还要再作一点说明。"
      },
      {
        "id": "sh-ch12-p55",
        "type": "paragraph",
        "num": "§ 55",
        "fr": "Parmi les quantités que l’expérience nous fait directement atteindre, nous regarderons les unes comme des fonctions des coordonnées de nos molécules hypothétiques ; ce sont celles-là qui seront nos paramètres q ; nous envisagerons les autres comme dépendant non seulement des coordonnées, mais des vitesses, ou, ce qui revient au même, des dérivées des paramètres q, ou comme des combinaisons de ces paramètres et de leurs dérivées.",
        "zh": "在经验使我们直接触及的各个量当中，我们将把其中一部分看作假想分子坐标的函数，这一部分就是我们的参数 q；而把另一部分看作不仅依赖于坐标、还依赖于速度——或者换言之，依赖于参数 q 的导数——的量，或是看作这些参数及其导数的某种组合。"
      },
      {
        "id": "sh-ch12-p56",
        "type": "paragraph",
        "num": "§ 56",
        "fr": "Et alors une question se pose : parmi toutes ces quantités mesurées expérimentalement, quelles sont celles que nous choisirons pour représenter les paramètres q ? Quelles sont celles que nous préférerons regarder comme les dérivées de ces paramètres ? Ce choix reste arbitraire dans une très large mesure, mais il suffit qu’on puisse le faire de façon à rester d’accord avec le principe de moindre action pour qu’une explication mécanique soit possible.",
        "zh": "于是问题便来了：在所有这些由实验测得的量当中，我们将挑选哪些量来代表参数 q？又更愿意把哪些量看作这些参数的导数呢？这一选择在极大程度上依然是任意的；但只要能以符合最小作用量原理的方式完成这一选择，一种力学解释便成为可能了。"
      },
      {
        "id": "sh-ch12-p57",
        "type": "paragraph",
        "num": "§ 57",
        "fr": "Et alors Maxwell s’est demandé s’il pouvait faire ce choix et celui des deux énergies T et U, de façon que les phénomènes électriques satisfassent à ce principe. L’expérience nous montre que l’énergie d’un champ électromagnétique se décompose en deux parties, l’énergie électrostatique et l’énergie électrodynamique. Maxwell a reconnu que si l’on regarde la première comme représentant l’énergie potentielle U, la seconde comme représentant l’énergie cinétique T ; si, d’autre part, les charges électrostatiques des conducteurs sont considérées comme des paramètres q et les intensités de courants comme les dérivées d’autres paramètres q ; dans ces conditions, dis-je, Maxwell a reconnu que les phénomènes électriques satisfont au principe de moindre action. Il était certain, dès lors, de la possibilité d’une explication mécanique.",
        "zh": "于是，麦克斯韦便追问自己，他能否作出上述选择以及对 T、U 两种能量的选择，使得电学现象满足这一原理。实验向我们表明，电磁场的能量可分解为两部分：静电能与电动力学能量。麦克斯韦认识到，只要把前者看作代表势能 U，把后者看作代表动能 T；另一方面，把各导体上的静电荷看作参数 q，把各电流强度看作另一些参数 q 的导数——在这样的条件下，麦克斯韦认识到，**电学现象严格满足最小作用量原理**。从那一刻起，他便确信力学解释是完全可能的了。"
      },
      {
        "id": "sh-ch12-p58",
        "type": "paragraph",
        "num": "§ 58",
        "fr": "S’il avait exposé cette idée au début de son livre au lieu de la reléguer dans un coin du second volume, elle n’aurait pas échappé à la plupart des lecteurs.",
        "zh": "假使他当年把这一思想摆在全书开篇加以阐明，[而不是把它挤在第二卷的某个角落里]{#g-sh-c12-03}，它就不会逃过绝大多数读者的眼睛了。",
        "glosses": [
          {
            "id": "g-sh-c12-03",
            "anchor": "而不是把它挤在第二卷的某个角落里",
            "content": "指麦克斯韦《电磁学通论》（1873）第二卷第四编第五至六章（第 553—577 节，《论联结系统的运动方程》与《电磁学的动力学理论》）：麦克斯韦直到全书后半部才引入拉格朗日广义坐标与广义动量，在完全不预设以太具体机械构造的前提下直接导出电磁场与电路耦合方程。"
          }
        ]
      },
      {
        "id": "sh-ch12-p59",
        "type": "paragraph",
        "num": "§ 59",
        "fr": "Si donc un phénomène comporte une explication mécanique complète, il en comportera une infinité d’autres qui rendront également bien compte de toutes les particularités révélées par l’expérience.",
        "zh": "因此，只要某一现象容许一种完备的力学解释，它就必定容许无穷多种其他的力学解释，它们全都能够同样完满地解释实验所揭示的一切细节特征。"
      },
      {
        "id": "sh-ch12-p60",
        "type": "paragraph",
        "num": "§ 60",
        "fr": "Et cela est confirmé par l’histoire de toutes les parties de la physique ; en optique, par exemple, Fresnel croit la vibration perpendiculaire au plan de polarisation ; Newmann la regarde comme parallèle à ce plan. On a cherché longtemps un « experimentum crucis » qui permit de décider entre ces deux théories et on n’a pu le trouver.",
        "zh": "而这一点得到了物理学所有分支历史的证实：譬如在光学中，[菲涅耳认为振动垂直于偏振面，诺伊曼则认为振动平行于该平面]{#g-sh-c12-04}。人们曾长期苦苦寻觅一项能在这两种理论之间作出裁决的「判决性实验」，却始终未能找到。",
        "glosses": [
          {
            "id": "g-sh-c12-04",
            "anchor": "菲涅耳认为振动垂直于偏振面，诺伊曼则认为振动平行于该平面",
            "content": "德国物理学家弗朗茨·恩斯特·诺伊曼（Franz Ernst Neumann，1798—1895；法文原书拼作 Newmann）于 1835—1837 年假定不同媒质中以太密度恒定而弹性系数可变，导出以太位移振动平行于传统偏振面（入射光线与反射面法线所成平面）的晶体反射折射公式；菲涅耳（1821—1823）则假定以太弹性恒定而密度可变，要求振动垂直于偏振面。两套力学模型给出完全相同的光强观测预言；进入麦克斯韦电磁光学后，电场矢量与磁场矢量恰分别在两个互相垂直的平面内同步振动，百年争端遂自然消解。"
          }
        ]
      },
      {
        "id": "sh-ch12-p61",
        "type": "paragraph",
        "num": "§ 61",
        "fr": "De même sans sortir du domaine de l’électricité, nous pouvons constater que la théorie des deux fluides et celle du fluide unique rendent toutes deux compte d’une façon également satisfaisante de toutes les lois observées en électrostatique.",
        "zh": "同样，不必跨出电学的疆界，我们也可以查明：[双流体说与单流体说]{#g-sh-c12-05}这两套理论，对于静电学中所观测到的全部定律都能作出同样令人满意的解释。",
        "glosses": [
          {
            "id": "g-sh-c12-05",
            "anchor": "双流体说与单流体说",
            "content": "十八世纪静电学的两大竞争模型：法国学者杜费（Charles du Fay，1733）提出、经西默尔与库仑发展的「双流体说」认为存在玻璃电（正电）与树脂电（负电）两种独立流体；本杰明·富兰克林（1747）与埃皮努斯提出的「单流体说」则认为只存在单一电流体，带正电与带负电分别对应物体所含该流体的盈余与亏缺。"
          }
        ]
      },
      {
        "id": "sh-ch12-p62",
        "type": "paragraph",
        "num": "§ 62",
        "fr": "Tous ces faits s’expliquent aisément, grâce aux propriétés des équations de Lagrange que je viens de rappeler.",
        "zh": "得益于我方才回顾的拉格朗日方程的那些性质，所有这些事实都不难得到解释。"
      },
      {
        "id": "sh-ch12-p63",
        "type": "paragraph",
        "num": "§ 63",
        "fr": "Il est facile de comprendre maintenant quelle est l’idée fondamentale de Maxwell.",
        "zh": "现在便很容易理解麦克斯韦的根本思想究竟是什么了。"
      },
      {
        "id": "sh-ch12-p64",
        "type": "paragraph",
        "num": "§ 64",
        "fr": "Pour démontrer la possibilité d’une explication mécanique de l’électricité, nous n’avons pas à nous préoccuper de trouver cette explication elle-même, il nous suffit de connaître l’expression des deux fonctions T et U, qui sont les deux parties de l’énergie, de former avec ces deux fonctions les équations de Lagrange et de comparer ensuite ces équations avec les lois expérimentales.",
        "zh": "为了证明电学有可能获得力学解释，我们根本无须操心去把那套具体解释本身找出来；我们只需知道构成能量两个部分的函数 T 与 U 的表达式，用这两个函数列出拉格朗日方程，随后再拿这组方程同实验定律加以比照就足够了。"
      },
      {
        "id": "sh-ch12-p65",
        "type": "paragraph",
        "num": "§ 65",
        "fr": "Entre toutes ces explications possibles, comment faire un choix pour lequel le secours de l’expérience nous fait défaut ? Un jour viendra peut-être où les physiciens se désintéresseront de ces questions, inaccessibles aux méthodes positives, et les abandonneront aux métaphysiciens. Ce jour n’est pas venu ; l’homme ne se résigne pas si aisément à ignorer éternellement le fond des choses.",
        "zh": "在所有这些可能的解释之间，既然缺乏实验的协助，又该如何作出取舍呢？或许有朝一日，物理学家会对这些实证方法无从企及的问题彻底失去兴趣，把它们留给形而上学家去操心。但那一天尚未到来；人类并不是那么轻易就甘心永远对事物的终极底蕴一无所知的。"
      },
      {
        "id": "sh-ch12-p66",
        "type": "paragraph",
        "num": "§ 66",
        "fr": "Notre choix ne peut donc être guidé que par des considérations où la part de l’appréciation personnelle est très grande ; il y a cependant des solutions que tout le monde rejettera à cause de leur bizarrerie et d’autres que tout le monde préférera à cause de leur simplicité.",
        "zh": "因此，我们的选择只能由个人品评占极大份量的种种考量来引导；不过，总还是有一些方案会因其怪诞离奇而被所有人一致摒弃，另一些方案则会因其简洁明快而受所有人一致偏爱。"
      },
      {
        "id": "sh-ch12-p67",
        "type": "paragraph",
        "num": "§ 67",
        "fr": "En ce qui concerne l’électricité et le magnétisme, Maxwell s’abstient de faire aucun choix. Ce n’est pas qu’il dédaigne systématiquement tout ce que ne peuvent atteindre les méthodes positives ; le temps qu’il a consacré à la théorie cinétique des gaz en fait suffisamment foi. J’ajouterai que si, dans son grand ouvrage, il ne développe aucune explication complète, il avait antérieurement tenté d’en donner une dans un article du Philosophical Magazine. L’étrangeté et la complication des hypothèses qu’il avait été obligé de faire, l’avaient amené ensuite à y renoncer.",
        "zh": "就电与磁而言，麦克斯韦克制住自己，不作任何具体选择。这并非因为他一概蔑视实证方法所无法企及的一切——他在气体分子运动论上倾注的大量心血便足以证明这一点。我还要补充一句：尽管他在那部皇皇巨著中没有展开任何一套完整的具体力学解释，此前他却曾在[《哲学杂志》上的一篇文章]{#g-sh-c12-06}里尝试给出过一套。只是当时被迫作出的种种假设实在太过古怪繁复，才促使他后来放弃了那条路子。",
        "glosses": [
          {
            "id": "g-sh-c12-06",
            "anchor": "《哲学杂志》上的一篇文章",
            "content": "指麦克斯韦于 1861—1862 年分四部分发表在英国《哲学杂志》（Philosophical Magazine）上的开创性论文《论物理力线》：文中构想空间充满代表磁场的六角形分子涡旋胞腔，相邻涡旋之间夹着一层充当惰轮滚珠的带电微粒，借胞腔弹性形变首次导出位移电流与光速电磁波；至《电磁场的动力学理论》（1865）与《电磁学通论》（1873）时，麦克斯韦主动撤去了这套繁复的齿轮涡旋脚手架，仅保留拉格朗日能量与场方程结构。"
          }
        ]
      },
      {
        "id": "sh-ch12-p68",
        "type": "paragraph",
        "num": "§ 68",
        "fr": "Le même esprit se retrouve dans tout l’ouvrage. Ce qu’il y a d’essentiel, c’est-à-dire ce qui doit rester commun à toutes les théories, est mis en lumière ; tout ce qui ne conviendrait qu’à une théorie particulière est presque toujours passé sous silence. Le lecteur se trouve ainsi en présence d’une forme presque vide de matière qu’il est d’abord tenté de prendre pour une ombre fugitive et insaisissable. Mais les efforts auxquels il est ainsi condamné le forcent à penser et il finit par comprendre ce qu’il y avait souvent d’un peu artificiel dans les ensembles théoriques qu’il admirait autrefois.",
        "zh": "同样的精神贯穿了整部著作。凡属本质性的东西——亦即必须在一切具体理论中保持共有的东西——都被鲜明地揭示出来；凡属仅适用于某一套特殊理论的东西，则几乎一概付诸沉默。读者就这样面对着一种近乎抽空了质料的纯粹形式，起初很容易忍不住把它当成一道飘忽不定、无从捉摸的影子。然而，他因此被迫付出的艰苦思索却逼着他开动脑筋，最终使他领悟到，自己往昔所赞叹不已的那些理论体系里，其实往往包含着几分人为造作的成分。"
      }
    ]
  },
  {
    "id": "ch13-electrodynamique",
    "roman": "XIII",
    "titleOriginal": "Chapitre XIII. L’électrodynamique",
    "titleZh": "第十三章 电动力学",
    "aiModel": "Gemini-4-Carbon",
    "blocks": [
      {
        "id": "sh-ch13-p01",
        "type": "paragraph",
        "num": "§ 01",
        "fr": "L’histoire de l’électrodynamique est particulièrement instructive à notre point de vue.",
        "zh": "从我们的认识论视角来看，电动力学的历史尤具启迪意义。"
      },
      {
        "id": "sh-ch13-p02",
        "type": "paragraph",
        "num": "§ 02",
        "fr": "Ampère a intitulé son immortel ouvrage « Théorie des phénomènes électrodynamiques, uniquement fondée sur l’expérience ». Il s’imaginait donc qu’il n’avait fait aucune hypothèse ; il en avait fait pourtant, nous ne tarderons pas à le voir ; seulement il les avait faites sans s’en apercevoir.",
        "zh": "安培为他那部不朽名著题名为《纯粹建立在经验之上的电动力学现象理论》。因此，他自以为没有作过任何假设；然而正如我们马上就要看到的，他其实作了假设，只不过是在毫无觉察的情况下作出来的罢了。"
      },
      {
        "id": "sh-ch13-p03",
        "type": "paragraph",
        "num": "§ 03",
        "fr": "Ceux qui vinrent après lui, les aperçurent au contraire, parce que leur attention fut attirée par les points faibles de la solution d’Ampère. Ils firent des hypothèses nouvelles, dont ils eurent cette fois pleine conscience ; mais combien de fois il fallut en changer avant d’arriver au système classique d’aujourd’hui qui n’est peut-être pas encore définitif ; c’est ce que nous allons voir.",
        "zh": "相反，继他之后的学者们却看出了这些假设，因为安培解答中的薄弱环节引起了他们的注意。他们提出了新的假设，而且这一次对自己的假设怀有充分的自觉；然而在抵达今日这套（说不定也尚未最终定型的）经典体系之前，人们究竟不得不改换了多少回假设——这正是我们即将看到的历程。"
      },
      {
        "id": "sh-ch13-p04",
        "type": "paragraph",
        "num": "§ 04",
        "fr": "I. — Théorie d’Ampère. — Quand Ampère a étudié expérimentalement les actions mutuelles des courants, il n’a opéré et il ne pouvait opérer que sur des courants fermés.",
        "zh": "**一、安培的理论**——当年安培通过实验研究电流之间的相互作用时，他实际操作的、而且唯一能够操作的，仅仅是**闭合电流**。"
      },
      {
        "id": "sh-ch13-p05",
        "type": "paragraph",
        "num": "§ 05",
        "fr": "Ce n’est pas qu’il niât la possibilité des courants ouverts. Si deux conducteurs sont chargés d’électricité de nom contraire et si on les met en communication par un fil, il s’établit un courant allant de l’un à l’autre et qui dure jusqu’à ce que les deux potentiels soient devenus égaux. Dans les idées qui régnaient du temps d’Ampère, c’était là un courant ouvert ; on voyait bien le courant aller du premier conducteur au second, on ne le voyait pas revenir du second au premier.",
        "zh": "这倒不是说他否认开路电流的可能性。倘若两个导体带有异号电荷，用一根导线把它们连通起来，便会产生一股从其中一个流向另一个的电流，一直持续到两处电势相等为止。按照安培那个时代占统治地位的观念，这就是一股开路电流：人们清楚地看到电流从第一个导体流向第二个导体，却看不到它从第二个导体流回第一个导体。"
      },
      {
        "id": "sh-ch13-p06",
        "type": "paragraph",
        "num": "§ 06",
        "fr": "Ainsi, Ampère considérait comme ouverts les courants de cette nature, par exemple les courants de décharge des condensateurs, mais il ne pouvait en faire l’objet de ses expériences, parce que la durée en est trop courte.",
        "zh": "因此，安培把这一类电流——譬如电容器的放电电流——看作开路电流，但他却无法拿它们作为自己的实验对象，因为它们的持续时间实在太过短暂了。"
      },
      {
        "id": "sh-ch13-p07",
        "type": "paragraph",
        "num": "§ 07",
        "fr": "On peut imaginer aussi une autre sorte de courant ouvert. Je suppose deux conducteurs, A et B, reliés par un fil AMB. De petites masses conductrices en mouvement se mettent d’abord en contact avec le conducteur B, lui empruntent une charge électrique, quittent le contact de B, se mettent en mouvement en suivant le chemin BNA, et, en transportant avec elles leur charge, viennent au contact de A et leur abandonnent leur charge, qui revient ensuite en B en suivant le fil AMB.",
        "zh": "人们还可以设想另一种开路电流。假定有两个导体 A 与 B，由一根导线 AMB 相连。若干运动着的微小导体团块先与导体 B 接触，向它借取一份电荷，随后脱离与 B 的接触，沿着路径 BNA 运动，携带着各自的电荷前往与 A 接触，把电荷交给 A，而电荷随后又沿着导线 AMB 流回 B。"
      },
      {
        "id": "sh-ch13-p08",
        "type": "paragraph",
        "num": "§ 08",
        "fr": "On a bien là en un sens un circuit fermé, puisque l’électricité décrit le circuit fermé BNAMB ; mais les deux parties de ce courant sont très différentes : dans le fil AMB, l’électricité se déplace à travers un conducteur fixe, à la façon d’un courant voltaïque, en surmontant une résistance ohmique et en développant de la chaleur ; on dit qu’elle se déplace par conduction ; dans la partie BNA, l’électricité est transportée par un conducteur mobile ; on dit qu’elle se déplace par convection.",
        "zh": "从某种意义上说，这里诚然构成了一个闭合回路，因为电荷描绘出了闭合回路 BNAMB；然而这股电流的两段却截然不同：在导线 AMB 中，电荷像伏打电流那样穿过固定不动的导体，克服欧姆电阻并产生热量——人们说它是通过**传导**而移动的；在 BNA 这一段中，电荷则是由运动着的导体运载过去的——人们说它是通过**运流**而移动的。"
      },
      {
        "id": "sh-ch13-p09",
        "type": "paragraph",
        "num": "§ 09",
        "fr": "Si, alors, le courant de convection est considéré comme tout à fait analogue au courant de conduction, le circuit BNAMB est fermé ; si, au contraire, le courant de convection n’est pas « un vrai courant », et, par exemple, n’agit pas sur les aimants, il ne reste plus que le courant de conduction AMB, qui est ouvert.",
        "zh": "此时，倘若认为运流电流与传导电流完全类似，那么回路 BNAMB 就是闭合的；相反，倘若运流电流算不上「真正的电流」，譬如说不能对磁铁产生作用，那么就只剩下传导电流 AMB，而它便是开路的。"
      },
      {
        "id": "sh-ch13-p10",
        "type": "paragraph",
        "num": "§ 10",
        "fr": "Par exemple, si l’on réunit par un fil les deux pôles d’une machine de Holtz, le plateau tournant chargé transporte d’un pôle à l’autre par convection de l’électricité, qui revient au premier pôle par conduction à travers le fil.",
        "zh": "举例来说，倘若用一根导线把一台[霍尔茨起电机]{#g-sh-c13-01}的两极连接起来，带电的旋转圆盘便通过运流把电荷从一极运送到另一极，而电荷随后又通过传导沿着导线返回第一极。",
        "glosses": [
          {
            "id": "g-sh-c13-01",
            "anchor": "霍尔茨起电机",
            "content": "德国物理学家威廉·霍尔茨（Wilhelm Holtz，1836—1913）于 1865 年发明的感应静电起电机：依靠高速旋转的绝缘玻璃圆盘与固定感应极板配合，借静电感应在旋转盘面上持续分离并机械运载电荷至两极集电梳，可维持稳定的高电压静电放电。"
          }
        ]
      },
      {
        "id": "sh-ch13-p11",
        "type": "paragraph",
        "num": "§ 11",
        "fr": "Mais des courants de cette espèce sont très difficiles à réaliser avec une intensité appréciable. Avec les moyens dont disposait Ampère, on peut dire que c’était impossible.",
        "zh": "然而，要想使这一类电流达到可观的强度却难乎其难。凭着安培当年手头所掌握的实验手段，可以说根本办不到。"
      },
      {
        "id": "sh-ch13-p12",
        "type": "paragraph",
        "num": "§ 12",
        "fr": "En résumé, Ampère pouvait concevoir l’existence de deux espèces de courants ouverts, mais il ne pouvait opérer ni sur les uns ni sur les autres, parce qu’ils étaient trop intenses ou parce qu’ils duraient trop peu de temps.",
        "zh": "总而言之，安培虽然能够设想出两种开路电流的存在，却无论对哪一种都无法动手开展实验，因为它们要么过于猛烈短促，要么持续时间实在太短。"
      },
      {
        "id": "sh-ch13-p13",
        "type": "paragraph",
        "num": "§ 13",
        "fr": "L’expérience ne pouvait donc lui montrer que l’action d’un courant fermé sur un courant fermé, ou, à la rigueur, l’action d’un courant fermé sur une portion de courant, parce qu’on peut faire parcourir à un courant un circuit fermé composé d’une partie mobile et d’une partie fixe. On peut alors étudier les déplacements de la partie mobile sous l’action d’un autre courant fermé.",
        "zh": "因此，实验所能向他展示的，仅仅是一股闭合电流对另一股闭合电流的作用——或者退一步说，是一股闭合电流对某一段电流的作用，因为人们可以让电流流经一个由活动部分与固定部分共同组成的闭合回路，从而研究活动部分在另一股闭合电流作用下的位移。"
      },
      {
        "id": "sh-ch13-p14",
        "type": "paragraph",
        "num": "§ 14",
        "fr": "En revanche, Ampère n’avait aucun moyen d’étudier l’action d’un courant ouvert, soit sur un courant fermé, soit sur un autre courant ouvert.",
        "zh": "反过来，安培没有任何手段去研究一股开路电流无论对闭合电流、还是对另一股开路电流的作用。"
      },
      {
        "id": "sh-ch13-p15",
        "type": "paragraph",
        "num": "§ 15",
        "fr": "1. Cas des courants fermés. — Dans le cas de l’action mutuelle de deux courants fermés, l’expérience révéla à Ampère des lois remarquablement simples.",
        "zh": "**1. 闭合电流的情形**——在两股闭合电流相互作用的情形下，实验向安培揭示出了异常简洁的若干定律。"
      },
      {
        "id": "sh-ch13-p16",
        "type": "paragraph",
        "num": "§ 16",
        "fr": "Je rappelle rapidement ici celles qui nous seront utiles dans la suite.",
        "zh": "我在此迅速回顾一下对下文有用的那几条。"
      },
      {
        "id": "sh-ch13-p17",
        "type": "paragraph",
        "num": "§ 17",
        "fr": "1° Si l’intensité des courants est maintenue constante, et si les deux circuits, après avoir subi des déplacements et des déformations quelconques, reviennent finalement à leurs positions initiales, le travail total des actions électrodynamiques sera nul.",
        "zh": "第一，若各电流的强度保持恒定，且两个回路在经历任意位移与形变之后最终回到各自的初始位置，则电动力学作用所作的总功为零。"
      },
      {
        "id": "sh-ch13-p18",
        "type": "paragraph",
        "num": "§ 18",
        "fr": "En d’autres termes, il y a un potentiel électrodynamique des deux circuits proportionnel au produit des intensités et dépendant de la forme et de la position relative des circuits ; le travail des actions électrodynamiques est égal à la variation de ce potentiel ;",
        "zh": "换言之，这两个回路存在一个与两电流强度之积成正比、且仅取决于两回路形状与相对位置的**电动力学势**；电动力学作用所作的功等于这一势的变化量；"
      },
      {
        "id": "sh-ch13-p19",
        "type": "paragraph",
        "num": "§ 19",
        "fr": "2° L’action d’un solénoïde fermé est nulle ;",
        "zh": "第二，闭合螺线管对外的作用为零；"
      },
      {
        "id": "sh-ch13-p20",
        "type": "paragraph",
        "num": "§ 20",
        "fr": "3° L’action d’un circuit C sur un autre circuit voltaïque C′ ne dépend que du « champ magnétique » développé par ce circuit C. En chaque point de l’espace, on peut, en effet, définir en grandeur et direction une certaine force appelée force magnétique et qui jouit des propriétés suivantes :",
        "zh": "第三，回路 C 对另一伏打回路 C′ 的作用，仅仅取决于由该回路 C 所激发的「磁场」。事实上，在空间的每一点处，都可以在大小与方向上定义一个被称为**磁力**的特定力，它具备如下性质："
      },
      {
        "id": "sh-ch13-p21",
        "type": "paragraph",
        "num": "§ 21",
        "fr": "a) La force exercée par C sur un pôle magnétique est appliquée à ce pôle ; elle est égale à la force magnétique multipliée par la masse magnétique du pôle ;",
        "zh": "（甲）C 施加于某一磁极上的力作用在该磁极上，其大小等于磁力乘以该磁极的磁荷质量；"
      },
      {
        "id": "sh-ch13-p22",
        "type": "paragraph",
        "num": "§ 22",
        "fr": "b) Une aiguille aimantée très courte tend à prendre la direction de la force magnétique, et le couple qui tend à l’y ramener est proportionnel au produit de la force magnétique, du moment magnétique de l’aiguille et du sinus de l’angle d’écart ;",
        "zh": "（乙）一根极短的磁针趋向于顺着磁力的方向排列，试图将它拉回该方向的力偶，正比于磁力、磁针磁矩以及偏角正弦三者的乘积；"
      },
      {
        "id": "sh-ch13-p23",
        "type": "paragraph",
        "num": "§ 23",
        "fr": "c) Si le circuit C′ se déplace, le travail de l’action électrodynamique exercée par C sur C′ sera égal à l’accroissement du « flux de force magnétique » qui traverse ce circuit.",
        "zh": "（丙）若回路 C′ 发生位移，C 施加于 C′ 的电动力学作用所作的功，等于穿过该回路的「磁力通量」的增量。"
      },
      {
        "id": "sh-ch13-p24",
        "type": "paragraph",
        "num": "§ 24",
        "fr": "2. Action d’un courant fermé sur une portion de courant. — Ampère n’ayant pu réaliser de courant ouvert proprement dit, n’avait qu’un moyen d’étudier l’action d’un courant fermé sur une portion de courant.",
        "zh": "**2. 闭合电流对一段电流的作用**——安培既然无法实现严格意义上的开路电流，要想研究闭合电流对一段电流的作用，便只有唯一一种办法。"
      },
      {
        "id": "sh-ch13-p25",
        "type": "paragraph",
        "num": "§ 25",
        "fr": "C’était d’opérer sur un circuit C′ composé de deux parties, l’une fixe, l’autre mobile. La partie mobile était par exemple un fil mobile α β dont les extrémités α et β pouvaient glisser le long d’un fil fixe. Dans une des positions du fil mobile, l’extrémité α reposait sur le point A du fil fixe et l’extrémité β sur le point B du fil fixe. Le courant circulait de α en β, c’est-à-dire de A en B le long du fil mobile, et il revenait ensuite de B en A en suivant le fil fixe. Ce courant était donc fermé.",
        "zh": "那便是在一个由固定部分与活动部分共同组成的回路 C′ 上开展操作。活动部分譬如说是一段活动导线 αβ，其两端 α 与 β 可以沿着一根固定导线滑动。在活动导线的第一个位置上，端点 α 搭在固定导线的点 A 上，端点 β 搭在固定导线的点 B 上。电流从 α 流向 β——亦即沿活动导线从 A 流向 B——随后再沿固定导线从 B 流回 A。因此，这股电流是闭合的。"
      },
      {
        "id": "sh-ch13-p26",
        "type": "paragraph",
        "num": "§ 26",
        "fr": "Dans une seconde position, le fil mobile ayant glissé, l’extrémité α reposait sur un autre point A′ du fil fixe et l’extrémité β sur un autre point B′ du fil fixe. Le courant circulait alors de α en β, c’est-à-dire de A′ en B′ le long du fil mobile, et il revenait ensuite de B′ en B, puis de B en A, puis enfin de A en A′, toujours en suivant le fil fixe. Le courant était donc encore fermé.",
        "zh": "在活动导线滑过一段距离后的第二个位置上，端点 α 搭在固定导线的另一点 A′ 上，端点 β 搭在固定导线的另一点 B′ 上。此时电流从 α 流向 β——亦即沿活动导线从 A′ 流向 B′——随后依次从 B′ 流向 B，再从 B 流向 A，最后从 A 流向 A′，全程都沿着固定导线返回。因此，这股电流依然是闭合的。"
      },
      {
        "id": "sh-ch13-p27",
        "type": "paragraph",
        "num": "§ 27",
        "fr": "Si un semblable circuit est soumis à l’action d’un courant fermé C, la partie mobile se déplacera comme si elle subissait l’action d’une force. Ampère admet que la force apparente à laquelle cette partie mobile AB semble ainsi soumise, représentant l’action de C sur la portion αβ du courant, est la même que si αβ était parcouru par un courant ouvert qui s’arrêterait en α et en β, au lieu de l’être par un courant fermé qui, après être arrivé en β, revient en α à travers la partie fixe du circuit.",
        "zh": "倘若这样一个回路受到某股闭合电流 C 的作用，其活动部分便会发生位移，宛如承受着某个力的作用一般。安培假定，活动部分 AB 看似承受的这个表观作用力——它代表着 C 对 αβ 那一段电流的作用——同假使流经 αβ 的是一股在 α 与 β 两端截断止步的开路电流（而不是在抵达 β 后又经回路固定部分流回 α 的闭合电流）时所受的力完全相同。"
      },
      {
        "id": "sh-ch13-p28",
        "type": "paragraph",
        "num": "§ 28",
        "fr": "Cette hypothèse peut sembler assez naturelle et Ampère la fait sans s’en apercevoir ; néanmoins, elle ne s’impose pas, puisque nous verrons plus tard que Helmholtz l’a rejetée. Quoi qu’il en soit, elle permit à Ampère, bien qu’il n’ait pu jamais réaliser un courant ouvert, d’énoncer des lois de l’action d’un courant fermé sur un courant ouvert, ou même sur un élément de courant.",
        "zh": "这项假设看起来颇为自然，安培也是在不知不觉中作出了它；然而它并非必然强加于人的，因为我们稍后便会看到，亥姆霍兹拒斥了它。不管怎样，正是这项假设，使从未实现过任何开路电流的安培得以陈述出闭合电流对开路电流、甚或对一个**电流元**的作用定律。"
      },
      {
        "id": "sh-ch13-p29",
        "type": "paragraph",
        "num": "§ 29",
        "fr": "Les lois restent simples :",
        "zh": "所得定律依然简洁："
      },
      {
        "id": "sh-ch13-p30",
        "type": "paragraph",
        "num": "§ 30",
        "fr": "1° La force qui agit sur un élément de courant est appliquée à cet élément ; elle est normale à l’élément et à la force magnétique et proportionnelle à la composante de cette force magnétique qui est normale à l’élément ;",
        "zh": "第一，作用于一个电流元上的力就作用在该电流元上；它同时垂直于该电流元与磁力，且正比于磁力垂直于该电流元的分量；"
      },
      {
        "id": "sh-ch13-p31",
        "type": "paragraph",
        "num": "§ 31",
        "fr": "2° L’action d’un solénoïde fermé sur un élément de courant reste nulle.",
        "zh": "第二，闭合螺线管对一个电流元的作用依然为零。"
      },
      {
        "id": "sh-ch13-p32",
        "type": "paragraph",
        "num": "§ 32",
        "fr": "Mais il n’y a plus de potentiel électrodynamique, c’est-à-dire que, quand un courant fermé et un courant ouvert, dont les intensités ont été maintenues constantes, reviennent à leurs positions initiales, le travail total n’est pas nul.",
        "zh": "但此时**不再存在电动力学势**了；也就是说，当强度保持恒定的一股闭合电流与一股开路电流各自运动一圈后回到初始位置时，总功不再为零。"
      },
      {
        "id": "sh-ch13-p33",
        "type": "paragraph",
        "num": "§ 33",
        "fr": "3. Rotations continues. — Parmi les expériences électrodynamiques, les plus curieuses sont celles où l’on a pu réaliser des rotations continues et qu’on appelle quelquefois expériences d’induction unipolaire. Un aimant peut tourner autour de son axe ; un courant parcourt d’abord un fil fixe, entre dans l’aimant par le pôle N par exemple, parcourt la moitié de l’aimant, en sort par un contact glissant et rentre dans le fil fixe.",
        "zh": "**3. 连续旋转**——在各类电动力学实验当中，最奇特的莫过于实现了连续旋转的那些实验，人们有时称之为单极感应实验。设有一块可绕自身轴线转动的磁铁；一股电流先流经一根固定导线，譬如从 N 极进入磁铁，流过磁铁的一半长度后，经由一个滑动触点流出磁铁，再重新流回固定导线。"
      },
      {
        "id": "sh-ch13-p34",
        "type": "paragraph",
        "num": "§ 34",
        "fr": "L’aimant entre alors en rotation continue sans pouvoir jamais atteindre une position d’équilibre. C’est l’expérience de Faraday.",
        "zh": "此时磁铁便会进入连续不断的旋转，永远无法抵达平衡位置。这就是[法拉第实验]{#g-sh-c13-02}。",
        "glosses": [
          {
            "id": "g-sh-c13-02",
            "anchor": "法拉第实验",
            "content": "迈克尔·法拉第于 1821 年 9 月首次实现通电导线与磁铁间的连续电磁旋转（最早的电动机雏形）；安培旋即于 1822 年设计水银槽滑动接触装置，使电流由圆柱磁铁一极流入、从磁铁中段柱面经水银滑触流出，令磁铁绕自身几何轴持续自转。十九世纪文献常将该类轴对称连续电磁旋转实验与法拉第 1831 年圆盘单极电磁感应实验统归于「单极感应/单极旋转」名下。"
          }
        ]
      },
      {
        "id": "sh-ch13-p35",
        "type": "paragraph",
        "num": "§ 35",
        "fr": "Comment cela est-il possible ? Si l’on avait affaire à deux circuits de forme invariable, l’un fixe C, l’autre C′ mobile autour d’un axe, ce dernier ne pourrait jamais prendre de rotation continue ; en effet, il existe un potentiel électrodynamique ; il y aura donc forcément une position d’équilibre, ce sera celle où ce potentiel sera maximum.",
        "zh": "这种事何以可能呢？假使我们面对的是两个形状固定不变的回路，其中一个回路 C 固定不动，另一个回路 C′ 可绕某根轴转动，那么后者绝不可能发生连续旋转；事实上，既然此时存在着电动力学势，就必然存在一个平衡位置，即该势取最大值的位置。"
      },
      {
        "id": "sh-ch13-p36",
        "type": "paragraph",
        "num": "§ 36",
        "fr": "Les rotations continues ne sont donc possibles que si le circuit C′ se compose de deux parties : l’une fixe, l’autre mobile autour d’un axe, comme cela a lieu dans l’expérience de Faraday. Encore convient-il de faire une distinction. Le passage de la partie fixe à la partie mobile ou inversement peut se faire, soit par un contact simple (le même point de la partie mobile restant constamment en contact avec le même point de la partie fixe), soit par un contact glissant (le même point de la partie mobile venant successivement en contact avec divers points de la partie fixe).",
        "zh": "因此，唯有像法拉第实验中那样，当回路 C′ 由固定部分与可绕轴转动的活动部分这两部分组成时，连续旋转才是可能的。而且这里还须再作一项区分：从固定部分向活动部分的过渡（或反向过渡），既可以通过**单纯触点**（即活动部分的同一点始终与固定部分的同一点保持接触）来实现，也可以通过**滑动触点**（即活动部分的同一点相继与固定部分上的不同点接触）来实现。"
      },
      {
        "id": "sh-ch13-p37",
        "type": "paragraph",
        "num": "§ 37",
        "fr": "C’est seulement dans le second cas qu’il peut y avoir rotation continue. Voici ce qui arrive alors : le système tend bien à prendre une position d’équilibre ; mais, quand elle va être atteinte, le contact glissant met la partie mobile en communication avec un nouveau point de la partie fixe ; elle change les connexions, elle change donc les conditions d’équilibre, de sorte que, la position d’équilibre fuyant, pour ainsi dire, devant le système qui cherche à l’atteindre, la rotation peut se poursuivre indéfiniment.",
        "zh": "唯有在第二种情形下，才可能产生连续旋转。此时发生的情形如下：系统固然趋向于前往某个平衡位置；但就在即将抵达该平衡位置的瞬间，滑动触点已使活动部分改同固定部分上的一个新点连通；它改变了电路连接方式，从而改变了平衡条件，使得平衡位置仿佛在苦苦追赶它的系统面前一路逃逸，旋转便得以无止境地持续下去。"
      },
      {
        "id": "sh-ch13-p38",
        "type": "paragraph",
        "num": "§ 38",
        "fr": "Ampère admet que l’action du circuit sur la partie mobile de C′ est la même que si la partie fixe de C′ n’existait pas et si, par conséquent, le courant qui circule dans la partie mobile était ouvert.",
        "zh": "安培假定，外部回路对 C′ 活动部分的作用，同假使 C′ 的固定部分根本不存在、从而在活动部分中流过的电流是一股开路电流时的作用完全相同。"
      },
      {
        "id": "sh-ch13-p39",
        "type": "paragraph",
        "num": "§ 39",
        "fr": "Il conclut donc que l’action d’un courant fermé sur un courant ouvert, ou inversement celle d’un courant ouvert sur un courant fermé, peut donner lieu à une rotation continue.",
        "zh": "他由此得出结论：闭合电流对开路电流的作用，或者反过来开路电流对闭合电流的作用，可以产生连续旋转。"
      },
      {
        "id": "sh-ch13-p40",
        "type": "paragraph",
        "num": "§ 40",
        "fr": "Mais cette conclusion dépend de l’hypothèse que je viens d’énoncer et qui, ainsi que je l’ai dit plus haut, n’est pas admise par Helmholtz.",
        "zh": "但这一结论依赖于我方才陈述的那项假设，而正如我上文所说，亥姆霍兹并不承认这项假设。"
      },
      {
        "id": "sh-ch13-p41",
        "type": "paragraph",
        "num": "§ 41",
        "fr": "4. Action mutuelle de deux courants ouverts. — En ce qui concerne l’action mutuelle de deux courants ouverts et, en particulier, celle de deux éléments de courant, toute expérience fait défaut. Ampère a recours à l’hypothèse. Il suppose : 1° que l’action mutuelle de deux éléments se réduit à une force dirigée suivant la droite qui les joint ; 2° que l’action de deux courants fermés est la résultante des actions mutuelles de leurs divers éléments, lesquelles sont, d’ailleurs, les mêmes que si ces éléments étaient isolés.",
        "zh": "**4. 两股开路电流的相互作用**——至于两股开路电流之间的相互作用，尤其是两个电流元之间的相互作用，一切实验均告缺席。安培只得诉诸假设。他假定：第一，两个电流元之间的相互作用归结为一个沿二者连线方向的力；第二，两股闭合电流之间的作用，等于它们各个电流元之间相互作用的合力，且这些电流元之间的相互作用与它们各自孤立存在时毫无二致。"
      },
      {
        "id": "sh-ch13-p42",
        "type": "paragraph",
        "num": "§ 42",
        "fr": "Ce qui est remarquable, c’est qu’ici encore Ampère fait ces deux hypothèses sans s’en apercevoir.",
        "zh": "值得瞩目的是，在这里，安培依然是在不知不觉中作出了这两项假设。"
      },
      {
        "id": "sh-ch13-p43",
        "type": "paragraph",
        "num": "§ 43",
        "fr": "Quoi qu’il en soit, ces deux hypothèses, jointes aux expériences sur les courants fermés, suffisent pour déterminer complètement la loi de l’action mutuelle de deux éléments.",
        "zh": "不管怎样，这两项假设再加上关于闭合电流的各项实验，便足以完全确定两个电流元之间的相互作用定律了。"
      },
      {
        "id": "sh-ch13-p44",
        "type": "paragraph",
        "num": "§ 44",
        "fr": "Mais alors, la plupart des lois simples que nous avons rencontrées dans le cas des courants fermés ne sont plus vraies.",
        "zh": "可是这样一来，先前我们在闭合电流情形下遇到的绝大部分简洁定律便都不再成立了。"
      },
      {
        "id": "sh-ch13-p45",
        "type": "paragraph",
        "num": "§ 45",
        "fr": "D’abord, il n’y a pas de potentiel électrodynamique ; il n’y en avait d’ailleurs pas non plus, comme nous l’avons vu, dans le cas d’un courant fermé agissant sur un courant ouvert.",
        "zh": "首先，不再有电动力学势；其实正如我们方才所见，在闭合电流作用于开路电流的情形下，电动力学势就已经不存在了。"
      },
      {
        "id": "sh-ch13-p46",
        "type": "paragraph",
        "num": "§ 46",
        "fr": "Ensuite, il n’y a plus, à proprement parler, de force magnétique.",
        "zh": "其次，严格说来，**磁力**也不复存在了。"
      },
      {
        "id": "sh-ch13-p47",
        "type": "paragraph",
        "num": "§ 47",
        "fr": "Et, en effet, nous avons donné plus haut de cette force trois définitions différentes :",
        "zh": "事实上，我们上文曾给磁力下过三种不同的定义："
      },
      {
        "id": "sh-ch13-p48",
        "type": "paragraph",
        "num": "§ 48",
        "fr": "1° Par l’action subie par un pôle magnétique ;",
        "zh": "第一，通过单个磁极所受的作用来定义；"
      },
      {
        "id": "sh-ch13-p49",
        "type": "paragraph",
        "num": "§ 49",
        "fr": "2° Par le couple directeur qui oriente l’aiguille aimantée ;",
        "zh": "第二，通过使磁针定向的定向力偶来定义；"
      },
      {
        "id": "sh-ch13-p50",
        "type": "paragraph",
        "num": "§ 50",
        "fr": "3° Par l’action subie par un élément de courant.",
        "zh": "第三，通过单个电流元所受的作用来定义。"
      },
      {
        "id": "sh-ch13-p51",
        "type": "paragraph",
        "num": "§ 51",
        "fr": "Or, dans le cas qui nous occupe maintenant, non seulement ces trois définitions ne concordent plus, mais chacune d’elles est dépourvue de sens, et en effet :",
        "zh": "然而在我们目前所探讨的情形下，不仅这三种定义不再彼此吻合，而且其中每一种定义本身都丧失了意义；事实上："
      },
      {
        "id": "sh-ch13-p52",
        "type": "paragraph",
        "num": "§ 52",
        "fr": "1° Un pôle magnétique n’est plus simplement soumis à une force unique appliquée à ce pôle. Nous avons vu, en effet, que la force due à l’action d’un élément de courant sur un pôle n’est pas appliquée au pôle, mais à l’élément ; elle peut, d’ailleurs, être remplacée par une force appliquée au pôle et par un couple ;",
        "zh": "第一，一个磁极不再只是单纯承受一个作用在该磁极上的单一力。我们已经看到，由一个电流元作用于磁极所产生的力，其作用点并不在磁极上，而在电流元上；诚然，它可以等效替换为一个作用在磁极上的力外加一个力偶；"
      },
      {
        "id": "sh-ch13-p53",
        "type": "paragraph",
        "num": "§ 53",
        "fr": "2° Le couple qui agit sur l’aiguille aimantée n’est plus un simple couple directeur ; car son moment par rapport à l’axe de l’aiguille n’est pas nul. Il se décompose en un couple directeur proprement dit et un couple supplémentaire qui tend à produire la rotation continue dont j’ai parlé plus haut ;",
        "zh": "第二，作用在磁针上的力偶不再是一个单纯的定向力偶，因为它对磁针自身轴线的力矩并不为零。它分解为一个严格意义上的定向力偶，以及一个趋向于产生上文所述连续旋转的附加力偶；"
      },
      {
        "id": "sh-ch13-p54",
        "type": "paragraph",
        "num": "§ 54",
        "fr": "3° Enfin, la force subie par un élément de courant n’est pas normale à cet élément.",
        "zh": "第三，最后，电流元所受的力也不再垂直于该电流元。"
      },
      {
        "id": "sh-ch13-p55",
        "type": "paragraph",
        "num": "§ 55",
        "fr": "En d’autres termes, l’unité de la force magnétique a disparu.",
        "zh": "换言之，**磁力的统一性消失了**。"
      },
      {
        "id": "sh-ch13-p56",
        "type": "paragraph",
        "num": "§ 56",
        "fr": "Voici en quoi consiste cette unité. Deux systèmes qui exercent la même action sur un pôle magnétique, exerceront aussi la même action sur une aiguille aimantée infiniment petite, ou sur un élément de courant, placés au même point de l’espace où était ce pôle.",
        "zh": "所谓磁力的统一性，其含义如下：凡是对某一磁极施加相同作用的两个系统，对于放置在该磁极原先所在空间同一点处的无穷小磁针或电流元，也必定施加相同的作用。"
      },
      {
        "id": "sh-ch13-p57",
        "type": "paragraph",
        "num": "§ 57",
        "fr": "Eh bien, cela est vrai si ces deux systèmes ne contiennent que des courants fermés ; cela ne serait plus vrai, d’après Ampère, si ces systèmes contenaient des courants ouverts.",
        "zh": "那么，只要这两个系统只包含闭合电流，这条命题便确乎成立；但依据安培的理论，一旦这两个系统包含开路电流，它就不再成立了。"
      },
      {
        "id": "sh-ch13-p58",
        "type": "paragraph",
        "num": "§ 58",
        "fr": "Il suffit de remarquer, par exemple, que, si un pôle magnétique est placé en A et un élément en B, la direction de l’élément étant sur le prolongement de la droite AB, cet élément, qui n’exercera aucune action sur ce pôle, en exercera une, au contraire, soit sur une aiguille aimantée placée au point A, soit sur un élément de courant placé au point A.",
        "zh": "只需注意下面这个例子便一清二楚：设在点 A 放置一个磁极，在点 B 放置一个电流元，且该电流元的方向恰好落在直线 AB 的延长线上；此时该电流元对这个磁极不施加任何作用，相反，若改在点 A 放置一根小磁针或一个电流元，它却会对后者施加作用。"
      },
      {
        "id": "sh-ch13-p59",
        "type": "paragraph",
        "num": "§ 59",
        "fr": "5. Induction. — On sait que la découverte de l’induction électrodynamique ne tarda pas à suivre les immortels travaux d’Ampère.",
        "zh": "**5. 电磁感应**——众所周知，在安培的不朽工作问世之后不久，电动力学感应现象便紧接着被发现了。"
      },
      {
        "id": "sh-ch13-p60",
        "type": "paragraph",
        "num": "§ 60",
        "fr": "Tant qu’il ne s’agit que de courants fermés, il n’y a aucune difficulté, et Helmholtz a même remarqué que le principe de la conservation de l’énergie pouvait suffire pour déduire les lois de l’induction des lois électrodynamiques d’Ampère. À une condition toutefois, M. Bertrand l’a bien montré, c’est qu’on admette en outre un certain nombre d’hypothèses.",
        "zh": "只要涉及的仅仅是闭合电流，这里便毫无困难；亥姆霍兹甚至指出，单凭能量守恒原理，便足以从安培的电动力学定律推演出电磁感应定律。不过贝特朗先生也已清楚地证明，这一推演须满足一项条件，即此外还必须承认若干补充假设。"
      },
      {
        "id": "sh-ch13-p61",
        "type": "paragraph",
        "num": "§ 61",
        "fr": "Le même principe permet encore cette déduction dans le cas des courants ouverts, quoique, bien entendu, on ne puisse soumettre le résultat au contrôle de l’expérience, puisque l’on ne peut réaliser de pareils courants.",
        "zh": "在开路电流的情形下，同一条原理依然允许完成这一推演；当然，由于人们根本无法实现这类开路电流，推演所得的结果也就无从交付实验检验。"
      },
      {
        "id": "sh-ch13-p62",
        "type": "paragraph",
        "num": "§ 62",
        "fr": "Si l’on veut appliquer ce mode d’analyse à la théorie d’Ampère sur les courants ouverts, on arrive à des résultats bien faits pour nous surprendre.",
        "zh": "倘若把这一分析方式应用于安培关于开路电流的理论，便会得出一批足以令我们大吃一惊的结果。"
      },
      {
        "id": "sh-ch13-p63",
        "type": "paragraph",
        "num": "§ 63",
        "fr": "D’abord, l’induction ne peut se déduire de la variation du champ magnétique d’après la formule bien connue des savants et des praticiens, et en effet, comme nous l’avons dit, il n’y a plus à proprement parler de champ magnétique.",
        "zh": "首先，电磁感应再也无法按照科学家与工程技术人员耳熟能详的那条公式从磁场的变化中推导出来了；事实上，正如我们所说，严格意义上的磁场已根本不复存在。"
      },
      {
        "id": "sh-ch13-p64",
        "type": "paragraph",
        "num": "§ 64",
        "fr": "Mais il y a plus. Si un circuit C est soumis à l’induction d’un système voltaïque variable S ; si ce système S se déplace et se déforme d’une manière quelconque, que l’intensité des courants de ce système varie suivant une loi quelconque, mais qu’après ces variations, le système revienne finalement à sa situation initiale, il semble naturel de supposer que la force électromotrice moyenne induite dans le circuit C est nulle.",
        "zh": "更有甚者。设回路 C 承受某一可变伏打系统 S 的感应作用；若该系统 S 发生任意位移与形变，系统内各电流的强度也按任意规律变化，但在经历所有这些变化之后，系统最终完全回到其初始状态，那么假定在回路 C 中感生出的平均电动势等于零，似乎是再自然不过的事。"
      },
      {
        "id": "sh-ch13-p65",
        "type": "paragraph",
        "num": "§ 65",
        "fr": "Cela est vrai si le circuit C est fermé et si le système S ne renferme que des courants fermés. Cela ne serait plus vrai, si l’on accepte la théorie d’Ampère, dès qu’il y aurait des courants ouverts. De sorte que, non seulement l’induction ne sera plus la variation du flux de force magnétique dans aucun des sens habituels de ce mot, mais elle ne pourra pas être représentée par la variation de quoi que ce soit.",
        "zh": "倘若回路 C 是闭合的，且系统 S 只包含闭合电流，这一点确乎成立。但倘若接受安培的理论，那么只要其中出现开路电流，这一点便不再成立了。如此一来，电磁感应非但不再是该词任何惯常意义下的磁力通量变化，甚至根本无法表为**任何某个量的变化**。"
      },
      {
        "id": "sh-ch13-p66",
        "type": "paragraph",
        "num": "§ 66",
        "fr": "II. — Théorie de Helmholtz. — J’ai insisté sur les conséquences de la théorie d’Ampère et de sa façon de comprendre l’action des courants ouverts.",
        "zh": "**二、亥姆霍兹的理论**——我在安培理论及其理解开路电流作用之方式的种种推论上多费了一些笔墨。"
      },
      {
        "id": "sh-ch13-p67",
        "type": "paragraph",
        "num": "§ 67",
        "fr": "Il est difficile de méconnaître le caractère paradoxal et artificiel des propositions auxquelles on est ainsi conduit ; on est amené à penser que « çà ne doit pas être ça ».",
        "zh": "人们很难否认由此导出的那些命题所带有的悖谬与人为色彩；人们不由得心想：「事情绝不该是这个样子。」"
      },
      {
        "id": "sh-ch13-p68",
        "type": "paragraph",
        "num": "§ 68",
        "fr": "On conçoit donc que Helmholtz ait été amené à chercher autre chose.",
        "zh": "因此，不难理解亥姆霍兹为何会被引向另觅出路。"
      },
      {
        "id": "sh-ch13-p69",
        "type": "paragraph",
        "num": "§ 69",
        "fr": "Helmholtz rejette l’hypothèse fondamentale d’Ampère, à savoir que l’action mutuelle de deux éléments de courant se ramène à une force dirigée suivant la droite qui les joint.",
        "zh": "亥姆霍兹拒斥了安培的基本假设，即认为两个电流元的相互作用可化归为一个沿二者连线方向的力。"
      },
      {
        "id": "sh-ch13-p70",
        "type": "paragraph",
        "num": "§ 70",
        "fr": "Il admet qu’un élément de courant n’est pas soumis à une force unique, mais à une force et à un couple. C’est même ce qui a donné lieu à la polémique célèbre de Bertrand et d’Helmholtz.",
        "zh": "他承认一个电流元所受的并非单一的力，而是一个力外加一个力偶。正是这一点引发了[贝特朗与亥姆霍兹之间那场著名的论战]{#g-sh-c13-03}。",
        "glosses": [
          {
            "id": "g-sh-c13-03",
            "anchor": "贝特朗与亥姆霍兹之间那场著名的论战",
            "content": "1871—1875 年间在巴黎《科学院院报》与柏林科学院月报上往复交锋的法德电动力学论战。亥姆霍兹于 1870 年发表广义电动力学势论文，涵盖安培、诺伊曼与韦伯三家公式；约瑟夫·贝特朗撰文猛烈抨击亥姆霍兹势公式蕴涵无穷小电流元之间除相互作用力外还彼此施加基元力偶，指为几何与力学上的悖谬；亥姆霍兹则通过严格变分计算与可动导体实验设计反证：一旦放弃安培沿连线有心力公设并承认开路电流存在电动力学势，基元力偶在数学上完全自洽且势所必至。"
          }
        ]
      },
      {
        "id": "sh-ch13-p71",
        "type": "paragraph",
        "num": "§ 71",
        "fr": "Helmholtz remplace l’hypothèse d’Ampère par la suivante : deux éléments de courant admettent toujours un potentiel électrodynamique, dépendant uniquement de leur position et de leur orientation, et le travail des forces qu’ils exercent l’un sur l’autre est égal à la variation de ce potentiel. Ainsi Helmholtz ne peut pas plus qu’Ampère se passer de l’hypothèse ; mais au moins il ne la fait pas sans l’énoncer explicitement.",
        "zh": "亥姆霍兹用如下假设取代了安培的假设：两个电流元之间始终存在一个仅取决于二者位置与取向的电动力学势，且它们彼此施加的力所作的功等于该势的变化量。由此可见，亥姆霍兹也同安培一样离不开假设；但至少他不是在不作明确陈述的情况下暗自作出假设的。"
      },
      {
        "id": "sh-ch13-p72",
        "type": "paragraph",
        "num": "§ 72",
        "fr": "Dans le cas des courants fermés, seul accessible à l’expérience, les deux théories concordent : dans tous les autres cas, elles différent.",
        "zh": "在唯一可通过实验触及的闭合电流情形下，两套理论完全吻合；在其余一切情形下，二者则分道扬镳。"
      },
      {
        "id": "sh-ch13-p73",
        "type": "paragraph",
        "num": "§ 73",
        "fr": "D’abord, contrairement à ce que supposait Ampère, la force à laquelle semble soumise la portion mobile d’un courant fermé n’est pas la même que cette portion mobile subirait si elle était isolée et constituait un courant ouvert.",
        "zh": "首先，与安培所假定的恰恰相反，闭合电流中活动部分看似承受的那个力，并不等于假使该活动部分孤立出来单独构成一股开路电流时所会承受的力。"
      },
      {
        "id": "sh-ch13-p74",
        "type": "paragraph",
        "num": "§ 74",
        "fr": "Revenons au circuit C′ dont nous avons parlé plus haut et qui était formé d’un fil mobile αβ glissant sur un fil fixe ; dans la seule expérience réalisable, la portion mobile αβ n’est pas isolée, mais fait partie d’un circuit fermé. Quand elle vient de AB en A′B′, le potentiel électrodynamique total varie pour deux raisons : 1° il subit un premier accroissement parce que le potentiel de A′B′ par rapport au circuit C n’est pas le même que celui de AB ; 2° il subit un second accroissement, parce qu’il faut l’augmenter des potentiels des éléments AA′ et B′B par rapport à C.",
        "zh": "让我们回到上文谈过的那个由活动导线 αβ 在固定导线上滑动所构成的回路 C′：在唯一可实际操作的实验里，活动部分 αβ 并非孤立的，而是闭合回路的一部分。当它从 AB 滑到 A′B′ 时，总电动力学势之所以发生变化，源于两重原因：第一，由于 A′B′ 相对于回路 C 的势不同于 AB 相对于回路 C 的势，总势经历第一次增量；第二，由于还必须在总势上添入微元 AA′ 与 B′B 相对于 C 的势，总势又经历第二次增量。"
      },
      {
        "id": "sh-ch13-p75",
        "type": "paragraph",
        "num": "§ 75",
        "fr": "C’est ce double accroissement qui représente le travail de la force à laquelle la portion AB semble soumise.",
        "zh": "正是这**双重增量**，代表着 AB 那一段看似承受的表观作用力所作的功。"
      },
      {
        "id": "sh-ch13-p76",
        "type": "paragraph",
        "num": "§ 76",
        "fr": "Si, au contraire, αβ était isolé, le potentiel ne subirait que le premier accroissement, et c’est ce premier accroissement seulement qui mesurerait le travail de la force qui agit sur AB.",
        "zh": "反之，假使 αβ 是孤立的，电动力学势便只会经历第一项增量，因而也就唯有这第一项增量才会用来度量作用在 AB 上的力所作的功。"
      },
      {
        "id": "sh-ch13-p77",
        "type": "paragraph",
        "num": "§ 77",
        "fr": "En second lieu, il ne peut pas y avoir de rotation continue sans contact glissant ; et, en effet, c’est là, comme nous l’avons vu à propos des courants fermés, une conséquence immédiate de l’existence d’un potentiel électrodynamique.",
        "zh": "其次，只要没有滑动触点，就绝不可能产生连续旋转；事实上，正如我们在讨论闭合电流时所见，这是存在电动力学势的直接推论。"
      },
      {
        "id": "sh-ch13-p78",
        "type": "paragraph",
        "num": "§ 78",
        "fr": "Dans l’expérience de Faraday, si l’aimant est fixe et si la partie du courant extérieure à l’aimant parcourt un fil mobile, cette partie mobile pourra subir une rotation continue. Mais cela ne veut pas dire que si l’on supprimait les contacts du fil avec l’aimant et qu’on fit parcourir le fil par un courant ouvert, le fil prendrait encore un mouvement de rotation continue.",
        "zh": "在法拉第实验中，若磁铁固定不动，而磁铁外部的那部分电流流经一根活动导线，这段活动部分便可以发生连续旋转。但这绝不意味着，假使撤去导线与磁铁之间的接触点，改让一股开路电流流经该导线，导线依然能够作连续旋转运动。"
      },
      {
        "id": "sh-ch13-p79",
        "type": "paragraph",
        "num": "§ 79",
        "fr": "Je viens de dire, en effet, qu’un élément isolé ne subit pas la même action qu’un élément mobile faisant partie d’un circuit fermé.",
        "zh": "事实上我方才已经说过，一个孤立的电流元，同作为闭合回路一部分的活动电流元，二者所承受的作用绝不相同。"
      },
      {
        "id": "sh-ch13-p80",
        "type": "paragraph",
        "num": "§ 80",
        "fr": "Autre différence : L’action d’un solénoïde fermé sur un courant fermé est nulle d’après l’expérience et d’après les deux théories ; son action sur un courant ouvert serait nulle d’après Ampère ; elle ne serait pas nulle d’après Helmholtz.",
        "zh": "还有另一项差异：闭合螺线管对闭合电流的作用，无论依据实验还是依据这两套理论，均等于零；至于它对开路电流的作用，依据安培理论为零，依据亥姆霍兹理论却**不为零**。"
      },
      {
        "id": "sh-ch13-p81",
        "type": "paragraph",
        "num": "§ 81",
        "fr": "D’où une conséquence importante. Nous avons donné plus haut trois définitions de la force magnétique ; la troisième n’a ici aucun sens puisqu’un élément de courant n’est plus soumis à une force unique. La première n’en a pas non plus. Qu’est-ce, en effet, qu’un pôle magnétique ? C’est l’extrémité d’un aimant linéaire indéfini. Cet aimant peut être remplacé par un solénoïde indéfini. Pour que la définition de la force magnétique eût un sens, il faudrait que l’action exercée par un courant ouvert sur un solénoïde indéfini ne dépendit que de la position de l’extrémité de ce solénoïde, c’est-à-dire que l’action sur un solénoïde fermé fût nulle. Or, nous venons de voir que ce n’était pas vrai.",
        "zh": "由此引出一条重要推论。我们上文曾给出磁力的三种定义：第三种定义在此毫无意义，因为电流元不再只受单一力的作用。第一种定义同样毫无意义。事实上，什么是磁极呢？它是一根半无限长线状磁铁的端点。这根磁铁可以等效替换为一只半无限长的螺线管。要想让第一种磁力定义具有意义，就必须使开路电流对半无限长螺线管所施加的作用仅仅取决于该螺线管端点的位置——换言之，对闭合螺线管所施加的作用必须为零。然而我们方才已经看到，事实并非如此。"
      },
      {
        "id": "sh-ch13-p82",
        "type": "paragraph",
        "num": "§ 82",
        "fr": "En revanche, rien n’empêche d’adopter la deuxième définition, celle qui est fondée sur la mesure du couple directeur qui tend à orienter une aiguille aimantée.",
        "zh": "反过来，倒没有任何理由妨碍我们采纳第二种定义，即建立在测量使磁针定向之定向力偶基础上的那个定义。"
      },
      {
        "id": "sh-ch13-p83",
        "type": "paragraph",
        "num": "§ 83",
        "fr": "Mais, si on l’adopte, ni les effets d’induction ni les effets électrodynamiques ne dépendront uniquement de la distribution des lignes de force de ce champ magnétique.",
        "zh": "然而一旦采纳这一定义，无论是电磁感应效应还是电动力学效应，就都不会仅仅取决于这个磁场的磁力线分布了。"
      },
      {
        "id": "sh-ch13-p84",
        "type": "paragraph",
        "num": "§ 84",
        "fr": "III. — Difficultés soulevées par ces théories. — La théorie de Helmholtz est un progrès sur celle d’Ampère ; il s’en faut cependant que toutes les difficultés soient aplanies. Dans l’une comme dans l’autre, le mot champ magnétique n’a pas de sens, ou, si on lui en donne un par une convention plus ou moins artificielle, les lois ordinaires, si familières à tous les électriciens, ne s’appliquent plus ; c’est ainsi que la force électromotrice induite dans un fil n’est plus mesurée par le nombre des lignes de force rencontrées par ce fil.",
        "zh": "**三、这些理论所引发的困难**——亥姆霍兹的理论较之安培的理论诚然是一大进步；然而距离扫平一切困难却还差得远。无论在前一套还是后一套理论中，「磁场」这个词都没有确切意义；即便通过某项多少有些人为的约定硬赋予它一个意义，一切电学家耳熟能详的那些寻常定律也都不再适用了——譬如在导线中感生出的电动势，将不再由该导线所切割的磁力线条数来度量。"
      },
      {
        "id": "sh-ch13-p85",
        "type": "paragraph",
        "num": "§ 85",
        "fr": "Et nos répugnances ne proviennent pas seulement de ce qu’il est difficile de renoncer à des habitudes invétérées de langage et de pensée. Il y a quelque chose de plus. Si nous ne croyons pas aux actions à distance, il faut expliquer les phénomènes électrodynamiques par une modification du milieu. C’est précisément cette modification que l’on appelle champ magnétique, et alors les effets électrodynamiques ne devraient dépendre que de ce champ.",
        "zh": "而且，我们心头的抵触情绪并不仅仅源于难以割舍根深蒂固的语言习惯与思维习惯。这里还有更深一层的道理。只要我们不相信超距作用，就必须用媒质的某种状态改变来解释电动力学现象。人们正是把媒质的这种状态改变称为**磁场**；既然如此，一切电动力学效应就理应仅仅取决于这个场才对。"
      },
      {
        "id": "sh-ch13-p86",
        "type": "paragraph",
        "num": "§ 86",
        "fr": "Toutes ces difficultés proviennent de l’hypothèse des courants ouverts.",
        "zh": "所有这些困难，统统源自**开路电流假设**。"
      },
      {
        "id": "sh-ch13-p87",
        "type": "paragraph",
        "num": "§ 87",
        "fr": "IV. — Théorie de Maxwell. — Telles étaient les difficultés soulevées par les théories régnantes quand parut Maxwell, qui, d’un trait de plume, les fit toutes disparaître. Dans ses idées, en effet, il n’y a plus que des courants fermés.",
        "zh": "**四、麦克斯韦的理论**——正当占统治地位的各家理论引发上述重重困难之际，麦克斯韦登场了；他大笔一挥，便令所有这些困难烟消云散。事实上，在他的思想体系里，**世上只有闭合电流**。"
      },
      {
        "id": "sh-ch13-p88",
        "type": "paragraph",
        "num": "§ 88",
        "fr": "Maxwell admet que, si, dans un diélectrique, le champ électrique vient à varier, ce diélectrique devient le siège d’un phénomène particulier agissant sur le galvanomètre comme un courant et qu’il appelle courant de déplacement.",
        "zh": "麦克斯韦假定，倘若电介质中的电场发生变化，该电介质便会成为一种特殊现象的场所，该现象能像真电流一样对检流计产生作用，他称之为**位移电流**。"
      },
      {
        "id": "sh-ch13-p89",
        "type": "paragraph",
        "num": "§ 89",
        "fr": "Si alors deux conducteurs portant des charges contraires sont mis en communication par un fil, il règne dans ce fil pendant la décharge un courant de conduction ouvert ; mais il se produit en même temps, dans le diélectrique ambiant, des courants de déplacement qui ferment ce courant de conduction.",
        "zh": "如此一来，当两个带有异号电荷的导体用一根导线连通时，在放电过程中，导线上诚然流过一股开路的传导电流；但与此同时，在周围的电介质中也会产生位移电流，恰好将这股传导电流闭合起来。"
      },
      {
        "id": "sh-ch13-p90",
        "type": "paragraph",
        "num": "§ 90",
        "fr": "On sait que la théorie de Maxwell conduit à l’explication des phénomènes optiques, qui seraient dus à des oscillations électriques extrêmement rapides.",
        "zh": "众所周知，麦克斯韦的理论导出了对光学现象的解释：光学现象源于频率极高的快速电振荡。"
      },
      {
        "id": "sh-ch13-p91",
        "type": "paragraph",
        "num": "§ 91",
        "fr": "À cette époque une pareille conception n’était qu’une hypothèse hardie qui ne pouvait s’appuyer d’aucune expérience.",
        "zh": "在当年，这样的构想还只是一项没有任何实验支撑的大胆假设。"
      },
      {
        "id": "sh-ch13-p92",
        "type": "paragraph",
        "num": "§ 92",
        "fr": "Au bout de vingt ans, les idées de Maxwell reçurent la confirmation de l’expérience. Hertz parvint à produire des systèmes d’oscillations électriques qui reproduisent toutes les propriétés de la lumière et n’en diffèrent que par la longueur d’onde, c’est-à-dire comme le violet diffère du rouge. Il fit en quelque sorte la synthèse de la lumière. C’est de là comme chacun sait qu’est sortie la télégraphie sans fil.",
        "zh": "二十年之后，麦克斯韦的思想获得了实验的证实。[赫兹]{#g-sh-c13-04}成功产生出成套的电振荡系统，它们重现了光的全部性质，与光的唯一区别仅在于波长不同——正如同紫光与红光的区别一样。他可以说完成了「光的合成」。人人都知道，无线电报便是由此诞生的。",
        "glosses": [
          {
            "id": "g-sh-c13-04",
            "anchor": "赫兹",
            "content": "赫兹于 1887—1888 年在卡尔斯鲁厄工学院利用感应线圈火花隙振子与开口铜环谐振器，首次在实验室激发出分米至米波段的自由电磁波，并逐一验证其反射、沥青棱镜折射、线偏振、衍射及驻波波长与有限传播速度，证实电磁波与光波同质；马可尼等人旋即于 1895—1896 年将其发展为实用无线电报技术。"
          }
        ]
      },
      {
        "id": "sh-ch13-p93",
        "type": "paragraph",
        "num": "§ 93",
        "fr": "On pourrait dire que Hertz n’a pas démontré directement l’idée fondamentale de Maxwell, l’action du courant de déplacement sur le galvanomètre. C’est vrai dans un sens, et ce qu’il a montré directement, en somme, c’est que l’induction électromagnétique ne se propage pas instantanément comme le croyait, mais avec la vitesse de la lumière.",
        "zh": "或许有人会说，赫兹并未直接证明麦克斯韦的根本思想，即位移电流对检流计的作用。这话在某种意义上诚然不错；归根结底，赫兹直接证明的事情是：电磁感应并非像人们从前所以为的那样瞬时传播，而是**以光速传播**。"
      },
      {
        "id": "sh-ch13-p94",
        "type": "paragraph",
        "num": "§ 94",
        "fr": "Seulement, supposer qu’il n’y a pas de courant de déplacement et que l’induction se propage avec la vitesse de la lumière ; ou bien, supposer que les courants de déplacement produisent des effets d’induction et que l’induction se propage instantanément, cela est la même chose.",
        "zh": "只不过，假定不存在位移电流而电磁感应以光速传播，同假定位移电流产生感应效应而电磁感应瞬时传播，**这两件事在数学上是完全等价的**。"
      },
      {
        "id": "sh-ch13-p95",
        "type": "paragraph",
        "num": "§ 95",
        "fr": "C’est ce qu’on ne voit pas au premier abord, mais ce que l’on démontre par une analyse que je ne puis même songer à résumer ici.",
        "zh": "这一点初看之下并不明显，却可以通过一番数学分析严格加以证明——在此我自然连概述这番分析的念头也不敢有。"
      },
      {
        "id": "sh-ch13-p96",
        "type": "paragraph",
        "num": "§ 96",
        "fr": "V. — Expériences de Rowland. — Mais, je l’ai dit plus haut, il y a deux sortes de courants de conduction ouverts : il y a d’abord les courants de décharge d’un condensateur ou d’un conducteur quelconque.",
        "zh": "**五、罗兰的实验**——但我上文已经说过，开路的传导电流分为两种：第一种是电容器或任意导体的放电电流。"
      },
      {
        "id": "sh-ch13-p97",
        "type": "paragraph",
        "num": "§ 97",
        "fr": "Il y a aussi les cas où des charges électriques décrivent un contour fermé, en se déplaçant par conduction dans une partie du circuit et par convection dans l’autre partie.",
        "zh": "还有第二种情形，即电荷沿着一条闭合轮廓运动，在回路的一段中靠传导移动，在另一段中则靠运流移动。"
      },
      {
        "id": "sh-ch13-p98",
        "type": "paragraph",
        "num": "§ 98",
        "fr": "Pour les courants ouverts de la première sorte, la question pouvait être regardée comme résolue : ils étaient fermés par les courants de déplacement.",
        "zh": "对于第一种开路电流，问题可以看作已经圆满解决：它们由位移电流闭合了起来。"
      },
      {
        "id": "sh-ch13-p99",
        "type": "paragraph",
        "num": "§ 99",
        "fr": "Pour les courants ouverts de la deuxième sorte, la solution paraissait encore plus simple ; si le courant était fermé, ce ne pouvait être, semblait-il, que par le courant de convection lui-même. Pour cela, il suffisait d’admettre qu’un « courant de convection », c’est-à-dire un conducteur chargé en mouvement, pouvait agir sur le galvanomètre. Mais la confirmation expérimentale manquait. Il paraissait difficile, en effet, d’obtenir une intensité suffisante, même en augmentant autant que possible la charge et la vitesse des conducteurs.",
        "zh": "对于第二种开路电流，解决方案看起来还要更简单些：倘若电流依然是闭合的，那看来只能是由运流电流本身将它闭合起来了。为此，只需承认「运流电流」——亦即运动着的带电导体——能够对检流计产生作用即可。然而当时还缺少实验上的证实。事实上，哪怕尽可能提高导体的带电量与运动速度，要想获得足以观测到的电流强度似乎也难乎其难。"
      },
      {
        "id": "sh-ch13-p100",
        "type": "paragraph",
        "num": "§ 100",
        "fr": "Ce fut Rowland, un expérimentateur extrêmement habile, qui le premier triompha de ces difficultés. Un disque recevait une forte charge électrostatique et une très grande vitesse de rotation. Un système magnétique astatique, placé à côté du disque, subissait des déviations.",
        "zh": "率先攻克这些难关的，是一位技艺极其精湛的实验家[罗兰]{#g-sh-c13-05}。他让一只圆盘带上很强的静电荷，并以极高的转速旋转起来。放置在圆盘旁边的无定向磁针组随即发生了偏转。",
        "glosses": [
          {
            "id": "g-sh-c13-05",
            "anchor": "罗兰",
            "content": "亨利·奥古斯都·罗兰（Henry Augustus Rowland，1848—1901），美国物理学家、约翰斯·霍普金斯大学首任物理学教授。他于 1876 年在亥姆霍兹主持的柏林大学实验室用镀金硬橡胶高电压旋转圆盘首次测出运流电荷对无定向磁针的磁效应，1889 年又在巴尔的摩与哈钦森重做定量测量；德国物理学家弗朗茨·希姆施泰特（Franz Himstedt）亦于 1889 年复现了该实验。"
          }
        ]
      },
      {
        "id": "sh-ch13-p101",
        "type": "paragraph",
        "num": "§ 101",
        "fr": "L’expérience fut faite deux fois par Rowland : une fois à Berlin, une fois à Baltimore ; elle fut ensuite reprise par Himstedt. Ces physiciens crurent même pouvoir annoncer qu’ils avaient pu effectuer des mesures quantitatives.",
        "zh": "罗兰先后做过两次这项实验：一次在柏林，一次在巴尔的摩；随后希姆施泰特又重做了该实验。这些物理学家甚至认为自己已经能够宣布完成了定量测量。"
      },
      {
        "id": "sh-ch13-p102",
        "type": "paragraph",
        "num": "§ 102",
        "fr": "Cette loi de Rowland fut admise sans contestation par tous les physiciens.",
        "zh": "这条罗兰定律毫无争议地为全体物理学家所一致接受。"
      },
      {
        "id": "sh-ch13-p103",
        "type": "paragraph",
        "num": "§ 103",
        "fr": "Tout, d’ailleurs, paraissait la confirmer. L’étincelle produit certainement un effet magnétique ; or, ne semble-t-il pas vraisemblable que la décharge par étincelle est due à des particules arrachées à l’une des électrodes et transportées sur l’autre électrode avec leur charge ? Le spectre même de l’étincelle, où l’on reconnaît les raies du métal de l’électrode n’en est-il pas une preuve ? L’étincelle serait alors un véritable courant de convection.",
        "zh": "况且，周围的一切事实看来也都在印证它。电火花无疑会产生磁效应；而火花放电难道不极有可能是源于从一侧电极上被撕脱下来、携带着自身电荷飞向另一侧电极的物质微粒吗？电火花本身的光谱——人们在其中清楚辨认出电极金属的特征谱线——难道不就是明证吗？果真如此，电火花便是一股如假包换的运流电流了。"
      },
      {
        "id": "sh-ch13-p104",
        "type": "paragraph",
        "num": "§ 104",
        "fr": "D’un autre côté, on admet aussi que, dans un électrolyte, l’électricité est convoyée par les ions en mouvement. Le courant dans un électrolyte serait donc aussi un courant de convection ; or, il agit sur l’aiguille aimantée.",
        "zh": "另一方面，人们也公认在电解质内部，电荷是由运动着的离子运载的。因此，电解质中的电流也同样是一股运流电流；而它确乎能对磁针产生作用。"
      },
      {
        "id": "sh-ch13-p105",
        "type": "paragraph",
        "num": "§ 105",
        "fr": "De même pour les rayons cathodiques ; Crookes attribue ces rayons à l’effet d’une matière très subtile, chargée d’électricité négative et animée d’une très grande vitesse ; il les regarde, en d’autres termes, comme des courants de convection et sa façon de voir, un instant contestée, est aujourd’hui adoptée partout. Or, ces rayons cathodiques sont déviés par l’aimant. En vertu du principe de l’action et de la réaction, ils doivent à leur tour dévier l’aiguille aimantée.",
        "zh": "阴极射线的情形也莫不如此：克鲁克斯把这类射线归因于某种带有负电荷且以极高速度运动的极精微物质的作用；换言之，他把阴极射线看作运流电流；他的这一看法虽曾一度遭到质疑，如今却已到处都被采纳了。而这些阴极射线在磁铁作用下会发生偏折。依据作用与反作用原理，它们反过来也必定能使磁针发生偏转。"
      },
      {
        "id": "sh-ch13-p106",
        "type": "paragraph",
        "num": "§ 106",
        "fr": "Il est vrai que Hertz crut avoir démontré que les rayons cathodiques ne convoient pas d’électricité négative et qu’ils n’agissent pas sur l’aiguille aimantée. Mais Hertz se trompait ; d’abord Perrin a pu recueillir l’électricité transportée par ces rayons et dont Hertz niait l’existence ; le savant allemand paraît avoir été trompé par des effets dus à l’action des rayons X, qui n’étaient pas encore découverts. Ensuite, et tout récemment, on a mis en évidence l’action des rayons cathodiques sur l’aiguille aimantée et reconnu la cause de l’erreur commise par Hertz.",
        "zh": "诚然，赫兹曾自以为证明了阴极射线并不运载负电荷，也不会对磁针产生作用。但赫兹弄错了：首先，[佩兰得以收集到由这些射线输运的电荷]{#g-sh-c13-06}——即赫兹曾否认其存在的那部分电荷；那位德国学者看来是被当时尚未发现的 X 射线作用所引起的电离效应蒙蔽了。其次，就在不久之前，人们已经直接揭示出了阴极射线对磁针的作用，并查明了赫兹当年犯错的根源。",
        "glosses": [
          {
            "id": "g-sh-c13-06",
            "anchor": "佩兰得以收集到由这些射线输运的电荷",
            "content": "赫兹在 1883 与 1892 年实验中未能测出阴极射线的静电场偏转及其对管外磁针的反作用，遂主张阴极射线并非带电粒子流而是某种以太波。1895 年 12 月，法国物理学家让·佩兰（Jean Perrin，1870—1942，1926 年诺贝尔物理学奖得主）在放电管内安置法拉第圆筒直接截获阴极射线并配合磁场偏转对照，无可辩驳地证实阴极射线携运负电荷；赫兹实验的偏差则源于管内残余气体在射线及管壁激发的 X 射线电离下屏蔽了外电场，且管壁回流电流抵消了对外部磁针的磁场。"
          }
        ]
      },
      {
        "id": "sh-ch13-p107",
        "type": "paragraph",
        "num": "§ 107",
        "fr": "Ainsi, tous ces phénomènes regardés comme des courants de convection, étincelles, courants électrolytiques, rayons cathodiques, agissent de la même manière sur le galvanomètre et conformément à la loi de Rowland.",
        "zh": "就这样，所有这些被看作运流电流的现象——电火花、电解电流、阴极射线——都以同样的方式并严格遵照罗兰定律对检流计产生作用。"
      },
      {
        "id": "sh-ch13-p108",
        "type": "paragraph",
        "num": "§ 108",
        "fr": "VI. — Théorie de Lorentz. — On ne tarda pas à aller plus loin. D’après la théorie de Lorentz, les courants de conduction eux-mêmes seraient de véritables courants de convection : l’électricité resterait indissolublement attachée à certaines particules matérielles appelées électrons ; ce serait la circulation de ces électrons à travers les corps qui produirait les courants voltaïques, et ce qui distinguerait les conducteurs des isolants, c’est que les uns se laisseraient traverser par ces électrons, tandis que les autres arrêteraient leurs mouvements.",
        "zh": "**六、洛伦兹的理论**——不久之后，人们又更进了一步。依据洛伦兹的理论，就连传导电流本身也是货真价实的运流电流：电荷始终不可分割地依附在某些被称为**电子**的物质微粒之上；正是这些电子在物体内部的循环流动产生了伏打电流，而导体与绝缘体的区别仅在于：前者容许这些电子穿行通过，后者则阻截了它们的运动。"
      },
      {
        "id": "sh-ch13-p109",
        "type": "paragraph",
        "num": "§ 109",
        "fr": "La théorie de Lorentz est très séduisante, elle donne une explication très simple de certains phénomènes dont les anciennes théories, même celle de Maxwell sous sa forme primitive, ne pouvaient rendre compte d’une façon satisfaisante, par exemple, l’aberration de la lumière, l’entraînement partiel des ondes lumineuses, la polarisation magnétique, l’expérience de Zeeman.",
        "zh": "洛伦兹的理论极具魅力：对于某些旧理论——甚至包括原始形态下的麦克斯韦理论——无从作出满意解释的现象，如光行差、光波的部分曳引、磁致偏振以及塞曼实验，它都给出了极为简明的解释。"
      },
      {
        "id": "sh-ch13-p110",
        "type": "paragraph",
        "num": "§ 110",
        "fr": "Quelques objections subsistaient encore. Les phénomènes dont un système est le siège semblaient devoir dépendre de la vitesse absolue de translation du centre de gravité de ce système, ce qui est contraire à l’idée que nous nous faisons de la relativité de l’espace. À la soutenance de M. Crémieu, M. Lippmann a mis cette objection sous une forme saisissante. Supposons deux conducteurs chargés, animés d’une même vitesse de translation. Ils sont en repos relatif ; cependant, chacun d’eux équivalant à un courant de convection, ils doivent s’attirer, et on pourrait, en mesurant cette attraction, mesurer leur vitesse absolue.",
        "zh": "不过仍然留存着几项诘难。发生在一个系统内部的现象，看起来似乎应当依赖于该系统重心的绝对平动速度，而这同我们心目中关于空间相对性的观念相抵触。[在克雷米厄先生的博士论文答辩会上，李普曼先生以一种引人注目的形式提出了这项诘难]{#g-sh-c13-07}。试设想两个以同一平动速度运动的带电导体。它们彼此处于相对静止状态；然而既然它们各自都等效于一股运流电流，它们之间就应当产生磁引力，于是人们似乎便可以通过测量这一引力来测出它们的绝对速度。",
        "glosses": [
          {
            "id": "g-sh-c13-07",
            "anchor": "在克雷米厄先生的博士论文答辩会上，李普曼先生以一种引人注目的形式提出了这项诘难",
            "content": "法国实验物理学家维克托·克雷米厄（Victor Crémieu，1872—1935）于 1901 年在巴黎索邦提交博士论文，声称复现罗兰旋转带电盘实验却始终得零结果（后于 1903 年与美国学者哈罗德·彭德在巴黎联合实验查明系绝缘涂层介电屏蔽所致，确认罗兰定律正确）。在 1901 年答辩席上，导师李普曼指出：随地球一道平动的两个相对静止同号带电体除静电斥力外还应产生正比于 v²/c² 的平行运流磁引力；文末所称洛伦兹「更精妙的回答」，即计入运动参考系中分子内聚力同步按斐兹杰拉德—洛伦兹变换改变后对二阶磁效应的精确抵消（1903 年特劳顿—诺布尔实验亦验证了该零结果）。"
          }
        ]
      },
      {
        "id": "sh-ch13-p111",
        "type": "paragraph",
        "num": "§ 111",
        "fr": "Non, répondaient les partisans de Lorentz ; ce que l’on mesurerait ainsi, ce n’est pas leur vitesse absolue, mais leur vitesse relative par rapport à l’éther, de sorte que le principe de relativité est sauf. Depuis, Lorentz a d’ailleurs trouvé une réponse plus subtile, mais beaucoup plus satisfaisante.",
        "zh": "「不，」洛伦兹的拥护者们回答说，「用这种方式测量出来的并不是它们的绝对速度，而是它们**相对于以太的相对速度**，因此相对性原理依然安然无恙。」况且自那以后，洛伦兹还找到了一个更加精妙、也远为令人满意的回答。"
      },
      {
        "id": "sh-ch13-p112",
        "type": "paragraph",
        "num": "§ 112",
        "fr": "Quoi qu’il en soit de ces dernières objections, l’édifice de l’électrodynamique semble, au moins dans ses grandes lignes, définitivement construit ; tout se présente sous l’aspect le plus satisfaisant ; les théories d’Ampère et de Helmholtz, faites pour les courants ouverts qui n’existent plus, ne semblent plus avoir qu’un intérêt purement historique.",
        "zh": "无论最后这几项诘难结果如何，电动力学的大厦至少在其宏伟轮廓上看来已经最终落成了；一切都呈现出最令人满意的面貌；当年专门为如今已不复存在的开路电流所量身打造的安培理论与亥姆霍兹理论，看来已只剩下纯粹历史上的兴味了。"
      },
      {
        "id": "sh-ch13-p113",
        "type": "paragraph",
        "num": "§ 113",
        "fr": "L’histoire de ces variations n’en sera pas moins instructive ; elle nous apprendra à quels pièges le savant est exposé, et comment il peut avoir l’espoir d’y échapper.",
        "zh": "尽管如此，这段理论更迭变迁的历史依然富有教益；它将教会我们：科学家面临着怎样的陷阱，又如何才有望避开这些陷阱。"
      }
    ]
  },
  {
    "id": "ch14-fin-de-la-matiere",
    "roman": "XIV",
    "titleOriginal": "Chapitre XIV. La fin de la matière",
    "titleZh": "第十四章 物质的终结",
    "aiModel": "Gemini-4-Carbon",
    "blocks": [
      {
        "id": "sh-ch14-p01",
        "type": "paragraph",
        "num": "§ 01",
        "fr": "L’une des découvertes les plus étonnantes que les physiciens aient annoncées dans ces dernières années, c’est que la matière n’existe pas. Hâtons-nous de dire que cette découverte n’est pas encore définitive. L’attribut essentiel de la matière, c’est sa masse, son inertie. La masse est ce qui partout et toujours demeure constant, ce qui subsiste quand une transformation chimique a altéré toutes les qualités sensibles de la matière et semble en avoir fait un autre corps. Si donc on venait à démontrer que la masse, l’inertie de la matière ne lui appartiennent pas en réalité, que c’est un luxe d’emprunt dont elle se pare, que cette masse, la constante par excellence, est elle-même susceptible d’altération, on pourrait bien dire que la matière n’existe pas. Or, c’est là précisément ce qu’on annonce.",
        "zh": "近几年来物理学家所宣告的最惊人的发现之一，便是[物质并不存在]{#g-sh-c14-01}[^sh-fn-c14-1]。不过我们得赶紧补充一句：这一发现目前还不是定论。物质的本质属性是它的质量，即它的惯性。质量是随时随地保持恒定的东西，是当一场化学变化改变了物质的一切可感性质、看似已将它变成另一种物体时依然留存不灭的东西。因此，假使有朝一日人们竟然证明，物质的质量与惯性在实际上并不属于物质自身，而只是它披挂在身上撑门面的一件借来的华服；假使连质量这个首屈一指的恒量本身也是可以改变的，那么人们就完全可以说物质并不存在了。而眼下人们所宣告的，恰恰就是这件事。",
        "authorNotes": [
          {
            "id": "sh-fn-c14-1",
            "fr": "Voir l’Évolution de la Matière, par Gustave Le Bon.",
            "zh": "参见居斯塔夫·勒庞著《物质的演化》。"
          }
        ],
        "glosses": [
          {
            "id": "g-sh-c14-01",
            "anchor": "物质并不存在",
            "content": "本章未见于 1902 年初印本，系庞加莱于 1906 年初撰写的通俗综述（先以英译文刊于 1906 年 2 月 17 日伦敦《雅典娜神庙》周刊，旋即于 1907 年增补收入弗拉马里翁出版社《科学与假设》定本卷末；原注所引《物质的演化》系丛书主编居斯塔夫·勒庞于 1905 年出版的畅销书）。文中「化学变化后质量依然留存不灭」指拉瓦锡确立的化学反应质量守恒定律。"
          }
        ]
      },
      {
        "id": "sh-ch14-p02",
        "type": "paragraph",
        "num": "§ 02",
        "fr": "Les vitesses que nous avions pu observer jusqu’ici étaient bien faibles, puisque les corps célestes, qui laissent bien loin derrière eux tous nos automobiles, font à peine du 60 ou du 100 « kilomètres » à la seconde ; la lumière, il est vrai, va 3,000 fois plus vite, mais ce n’est pas une matière qui se déplace, c’est une perturbation qui chemine à travers une substance relativement immobile comme une vague à la surface de l’océan. Toutes les observations faites avec ces faibles vitesses montraient la constance de la masse, et personne ne s’était demandé s’il en serait encore de même avec des vitesses plus grandes.",
        "zh": "我们此前所能观测到的各种速度实在微不足道：就连把我们一切汽车远远甩在身后的各个天体，每秒钟也不过才走 60 或 100「公里」；诚然，光的传播速度要比这快上 3000 倍，但光并不是一块在移动的物质，而是一阵穿过相对静止媒质向前推进的扰动，就像海面上奔涌的一道波浪。在所有这些低速条件下所做的观测全都表明质量恒定不变，当时也没有任何人追问过，在高得多的速度下情形是否依然如此。"
      },
      {
        "id": "sh-ch14-p03",
        "type": "paragraph",
        "num": "§ 03",
        "fr": "Ce sont les infiniment petits qui ont battu le record de Mercure, la planète la plus rapide : je veux parler des corpuscules dont les mouvements produisent les rayons cathodiques et les rayons du radium. On sait que ces radiations sont dues à un véritable bombardement moléculaire. Les projectiles lancés dans ce bombardement sont chargés d’électricité négative, et on peut s’en assurer en recueillant cette électricité dans un cylindre de Faraday. À cause de leur charge ils sont déviés tant par un champ magnétique que par un champ électrique, et la comparaison de ces déviations peut nous faire connaître leur vitesse et le rapport de leur charge à leur masse.",
        "zh": "打破跑得最快的行星——水星——速度纪录的，乃是那些无穷微小的东西：我指的是其运动产生了阴极射线与镭射线的那些微粒。众所周知，这些射线源于一场名副其实的分子轰击。在这场轰击中发射出来的弹丸带有负电荷，我们可以通过把这批电荷收集到法拉第圆筒中来确证这一点。由于带有电荷，它们既会受磁场偏转，也会受电场偏转；而将这两种偏转加以比较，便能使我们获知它们的速度以及它们的荷质比。"
      },
      {
        "id": "sh-ch14-p04",
        "type": "paragraph",
        "num": "§ 04",
        "fr": "Or, ces mesures nous ont révélé d’une part que leur vitesse est énorme, qu’elle est le dixième ou le tiers de celle de la lumière, mille fois celle des planètes, et d’autre part que leur charge est très considérable par rapport à leur masse. Chaque corpuscule en mouvement représente donc un courant électrique notable. Mais nous savons que les courants électriques présentent une sorte d’inertie spéciale appelée self-induction. Un courant une fois établi tend à se maintenir, et c’est pour cela que quand on veut rompre un courant, en coupant le conducteur qu’il traverse, on voit jaillir une étincelle au point de rupture. Ainsi le courant tend à conserver son intensité de même qu’un corps en mouvement tend à conserver sa vitesse. Donc notre corpuscule cathodique résistera aux causes qui pourraient altérer sa vitesse pour deux raisons : par son inertie proprement dite d’abord, et ensuite par sa self-induction, parce que toute altération de la vitesse serait en même temps une altération du courant correspondant. Le corpuscule — l’électron, comme on dit — aura donc deux inerties : l’inertie mécanique, et l’inertie électromagnétique.",
        "zh": "而这些测量一方面向我们揭示，它们的速度极其惊人，达到光速的十分之一乃至三分之一，是行星速度的一千倍；另一方面又揭示出，它们的电荷与质量之比极其庞大。因此，每一颗运动着的微粒都代表着一股相当可观的电流。然而我们知道，电流呈现出一种被称为**自感**的特殊惯性：一股电流一旦建立起来，便趋向于维持自身；正因如此，当人们切断电流所流经的导体而试图断开电流时，便会看到断点处迸发出电火花。可见，电流趋向于保持自身的强度，正如同运动物体趋向于保持自身的速度一样。于是，我们的阴极微粒将出于两重理由抗拒一切试图改变其速度的外因：首先靠它自身严格意义上的惯性，其次则靠它的自感——因为速度的任何改变同时也就是相应电流的改变。这样一来，这颗微粒——亦即人们所谓的**电子**——便拥有两种惯性：**力学惯性与电磁惯性**。"
      },
      {
        "id": "sh-ch14-p05",
        "type": "paragraph",
        "num": "§ 05",
        "fr": "MM. Abraham et Kaufmann, l’un calculateur, l’autre expérimentateur, ont uni leurs efforts pour déterminer la part de l’une et de l’autre. Ils ont été pour cela obligés d’admettre une hypothèse ; ils ont pensé que tous les électrons négatifs sont identiques, qu’ils portent la même charge, essentiellement constante, que les dissemblances que l’on constate entre eux proviennent uniquement des vitesses différentes dont ils sont animés. Quand la vitesse varie, la masse réelle, la masse mécanique, demeure constante, c’est pour ainsi dire sa définition même ; mais l’inertie électromagnétique, qui contribue à former la masse apparente, croît avec la vitesse suivant une certaine loi. Il doit donc y avoir une relation entre la vitesse et le rapport de la masse à la charge, quantités que l’on peut calculer, nous l’avons dit, en observant les déviations des rayons sous l’action d’un aimant ou d’un champ électrique ; et l’étude de cette relation permet de déterminer la part des deux inerties. Le résultat est tout à fait surprenant : la masse réelle est nulle. Il est vrai qu’il faut admettre l’hypothèse faite au début, mais la concordance de la courbe théorique et de la courbe expérimentale est assez grande pour rendre cette hypothèse fort vraisemblable.",
        "zh": "[亚伯拉罕与考夫曼二位先生]{#g-sh-c14-02}——一位是理论计算家，一位是实验家——携手合力，去测定这两种惯性各自所占的份额。为此他们不得不先承认一项假设：他们认为所有负电子都是完全全同的，携带着本质上恒定不变的同一份电荷，人们在它们之间观察到的差异纯粹源于它们各自所具有的不同速度。当速度变化时，真实的质量——即力学质量——保持恒定，这不妨说正是它的定义本身；然而参与构成表观质量的电磁惯性，则会随着速度的增大而按某条特定定律递增。因此，在速度与质荷比这两个量之间必定存在某种函数关系——正如我们方才所说，这两个量均可通过观测射线在磁铁或电场作用下的偏转推算出来；而对这一关系的研究，便使我们能够测定两种惯性各自的份额。所得结果令人大吃一惊：**真实质量等于零。**诚然，得出这一结论须以承认开端所作的那项假设为前提，但理论曲线与实验曲线的吻合程度如此之高，足以使这项假设显得极具似真性。",
        "glosses": [
          {
            "id": "g-sh-c14-02",
            "anchor": "亚伯拉罕与考夫曼二位先生",
            "content": "德国理论物理学家马克斯·亚伯拉罕（Max Abraham，1875—1922）于 1902—1903 年建立刚性球电子模型，推导出纯电磁纵向质量与横向质量随速度递增的理论公式；实验物理学家瓦尔特·考夫曼（Walter Kaufmann，1871—1947）于 1901—1903 年在哥廷根以平行电场与磁场同时偏转镭放射出的高速 β 射线（高速电子），首次实测证实电子表观质量随速度趋近光速而显著增大，并据此推断电子的固有力学质量为零、全部质量皆源于自身电磁场能量。"
          }
        ]
      },
      {
        "id": "sh-ch14-p06",
        "type": "paragraph",
        "num": "§ 06",
        "fr": "Ainsi ces électrons négatifs n’ont pas de masse proprement dite ; s’ils semblent doués d’inertie c’est qu’ils ne sauraient changer de vitesse sans déranger l’éther. Leur inertie apparente n’est qu’un emprunt, elle n’est pas à eux, elle est à l’éther. Mais ces électrons négatifs ne sont pas toute la matière ; on pourrait donc admettre qu’en dehors d’eux il y a une vraie matière douée d’une inertie propre. Il y a certaines radiations — comme les rayons-canal de Goldstein, les rayons α du radium — qui sont dues aussi à une pluie de projectiles, mais de projectiles chargés positivement ; ces électrons positifs sont-ils eux aussi dépourvus de masse ? Il est impossible de le dire, parce qu’ils sont beaucoup plus lourds et beaucoup moins rapides que les électrons négatifs. Et alors deux hypothèses restent admissibles : ou bien les électrons sont plus lourds, parce qu’en dehors de leur inertie électromagnétique empruntée ils ont une inertie mécanique propre, et alors ce sont eux qui sont la vraie matière ; ou bien ils sont sans masse comme les autres, et s’ils nous paraissent plus lourds, c’est parce qu’ils sont plus petits. Je dis bien plus petits, quoique cela puisse paraître paradoxal ; car dans cette conception le corpuscule ne serait qu’un vide dans l’éther, seul réel, seul doué d’inertie.",
        "zh": "由此可见，这些负电子根本没有严格意义上的质量；它们之所以显得具有惯性，仅仅是因为它们若不扰动周围的以太便无从改变自身的速度。它们的表观惯性不过是借来的东西，并不属于它们自己，而是属于以太。然而这些负电子并非物质的全部；因此人们或许还可以假定，在它们之外仍存在着真正具有固有惯性的真物质。确实存在某些射线——例如[戈德斯坦的阳极射线]{#g-sh-c14-03}、镭的 α 射线——同样源于一场弹丸雨，只不过是带正电的弹丸；这些正电子是否也同样没有固有质量呢？这一点目前还无从断言，因为它们比负电子要重得多，速度也慢得多。于是便剩下两种皆可成立的假设：要么这些正电子之所以更重，是因为除了借来的电磁惯性之外，它们还拥有固有的力学惯性——果真如此，它们才是真正的物质；要么它们也同负电子一样毫无固有质量，而它们之所以在我们看来更重，恰恰是因为它们**更小**。我说的确乎是「更小」，尽管这话听起来似乎有些悖谬；因为按照这种构想，微粒不过是以太中的一处空穴，唯有以太才是实在的，唯有以太才具备惯性。",
        "glosses": [
          {
            "id": "g-sh-c14-03",
            "anchor": "戈德斯坦的阳极射线",
            "content": "德国物理学家奥伊根·戈德斯坦（Eugen Goldstein，1850—1930）于 1886 年在带孔阴极放电管中发现穿过阴极孔道向后射出的正离子束，命名为「孔道射线」（Kanalstrahlen，即阳极射线）；镭的 α 射线后经卢瑟福证实为带正电的氦原子核。按经典电磁质量公式，均匀带电球体的静电磁场总能量与球半径成反比（m ∝ e² / ac²）：电荷量 e 相同时，带电球半径 a 越小，球面附近电磁场越密集，电磁自感惯性反而越大，故正电荷载体若纯由电磁质量构成，其半径须比电子小上千倍。"
          }
        ]
      },
      {
        "id": "sh-ch14-p07",
        "type": "paragraph",
        "num": "§ 07",
        "fr": "Jusqu’ici la matière n’est pas trop compromise ; nous pouvons encore adopter la première hypothèse, ou même croire qu’en dehors des électrons positifs et négatifs, il y a des atomes neutres. Les récentes recherches de Lorentz vont nous enlever cette dernière ressource. Nous sommes entraînés dans le mouvement de la Terre, qui est très rapide ; les phénomènes optiques et électriques ne vont-ils pas être altérés par cette translation ? On l’a cru longtemps, et on a supposé que les observations décèleraient des différences, suivant l’orientation des appareils par rapport au mouvement de la Terre. Il n’en a rien été, et les mesures les plus délicates n’ont rien montré de semblable. Et en cela les expériences justifiaient une répugnance commune à tous les physiciens ; si on avait trouvé quelque chose en effet, on aurait pu connaître non seulement le mouvement relatif de la Terre par rapport au Soleil, mais son mouvement absolu dans l’éther. Or, beaucoup de personnes ont peine à croire qu’aucune expérience puisse donner autre chose qu’un mouvement relatif ; elles accepteraient plus volontiers de croire que la matière n’a pas de masse.",
        "zh": "到这一步为止，物质的地位还不算过于岌岌可危；我们仍然可以采纳前一种假设，甚或相信在正电子与负电子之外还存在着电中性的原子。然而洛伦兹的晚近研究却要将我们最后的这条退路也一举夺去。我们随着地球的运动一道被携带着飞驰，而地球的速度是相当可观的；光学现象与电学现象难道不会因这一平动而发生改变吗？人们曾长期以为会如此，设想观测结果将随着仪器相对于地球运动方向的取向不同而显露出差异。然而事实却毫无二致，最精密微妙的测量也没有显示出丝毫这类迹象。就这一点而言，实验结果倒恰好印证了全体物理学家共有的一种本能反感：事实上，假使人们果真测出了什么差异，便不仅能获知地球相对于太阳的相对运动，还能获知它在以太中的绝对运动了。然而许多人无论如何也难以相信会有任何实验能给出相对运动以外的东西；相比之下，他们倒宁肯相信物质没有质量。"
      },
      {
        "id": "sh-ch14-p08",
        "type": "paragraph",
        "num": "§ 08",
        "fr": "On ne fut donc pas trop étonné des résultats négatifs obtenus ; ils étaient contraires aux théories enseignées, mais ils flattaient un instinct profond, antérieur à toutes ces théories. Encore fallait-il modifier ces théories en conséquence, pour les mettre en harmonie avec les faits. C’est ce qu’a fait Fitzgerald, par une hypothèse surprenante : il admet que tous les corps subissent une contraction d’un cent-millionième environ dans la direction du mouvement de la Terre. Une sphère parfaite devient un ellipsoïde aplati, et si on la fait tourner, elle se déforme de façon que le petit axe de l’ellipsoïde reste toujours parallèle à la vitesse de la Terre. Comme les instruments de mesure subissent les mêmes déformations que les objets à mesurer, on ne s’aperçoit de rien, à moins qu’on ne s’avise de déterminer le temps que met la lumière pour parcourir la longueur de l’objet.",
        "zh": "因此，对于所得到的零结果，人们并未感到过于惊诧；这些结果固然同教科书里讲授的理论相抵牾，却迎合了一种先于所有那些理论的深层直觉。只不过，终归还必须相应地修改那些理论，使之与事实重归和谐。这正是斐兹杰拉德凭一项惊人假设所做到的事：他假定，[所有物体在地球运动的方向上都会经历大约一亿分之一的收缩]{#g-sh-c14-04}。一颗完美的圆球会变成一个扁球体；倘若将它旋转一下，它便会随之改变形状，使得扁球体的短轴始终保持平行于地球的速度方向。由于测量仪器与待测物体经历了完全相同的形变，人们便丝毫察觉不到任何异样，除非有人想到去测定光走完该物体长度所需耗费的时间。",
        "glosses": [
          {
            "id": "g-sh-c14-04",
            "anchor": "所有物体在地球运动的方向上都会经历大约一亿分之一的收缩",
            "content": "爱尔兰物理学家乔治·弗朗西斯·斐兹杰拉德（George Francis FitzGerald，1851—1901）于 1889 年致美国《科学》周刊的短讯中率先提出（洛伦兹于 1892 年独立提出），为解释迈克耳孙—莫雷实验零结果，运动物体沿运动方向按因子 √(1 − v²/c²) ≈ 1 − v²/(2c²) 收缩；代入地球公转速度 v ≈ 30 公里/秒与光速 c ≈ 30 万公里/秒，收缩率恰约为 0.5 × 10⁻⁸（半个一亿分之一）。"
          }
        ]
      },
      {
        "id": "sh-ch14-p09",
        "type": "paragraph",
        "num": "§ 09",
        "fr": "Cette hypothèse rend compte des faits observés. Mais ce n’est pas assez ; on fera un jour des observations plus précises encore ; les résultats seront-ils cette fois positifs ; nous mettront-ils en mesure de déterminer le mouvement absolu de la Terre ? Lorentz ne l’a pas pensé ; il croit que cette détermination sera toujours impossible ; l’instinct commun de tous les physiciens, les insuccès éprouvés jusqu’ici le lui garantissent suffisamment. Considérons donc cette impossibilité comme une loi générale de la nature ; admettons-la comme postulat. Quelles en seront les conséquences ? C’est ce qu’a cherché Lorentz, et il a trouvé que tous les atomes, tous les électrons positifs ou négatifs, devaient avoir une inertie variable avec la vitesse, et précisément d’après les mêmes lois. Ainsi tout atome matériel serait formé d’électrons positifs, petits et lourds, et d’électrons négatifs, gros et légers, et si la matière sensible ne nous paraît pas électrisée, c’est que les deux sortes d’électrons sont à peu près en nombre égal. Les uns et les autres sont dépourvus de masse et n’ont qu’une inertie d’emprunt. Dans ce système il n’y a pas de vraie matière, il n’y a plus que des trous dans l’éther.",
        "zh": "这项假设圆满解释了已观测到的各项事实。但光是这样还不够；将来有朝一日人们还会做出更加精密的观测；到那时结果会不会变成正的？会不会使我们有能力测出地球的绝对运动呢？洛伦兹认为绝不会如此；他相信这种测定将**永远是不可能的**；全体物理学家共有的直觉，连同迄今所遭遇的一切失败，已向他提供了足够充分的保证。那么，就让我们把这种不可能性当作一条普遍的自然定律，将它作为**公设**予以承认吧。由此会引出怎样的推论呢？这正是洛伦兹所探求的问题，而他发现：[一切原子、一切正电子或负电子，都必须具有随速度而变化的惯性]{#g-sh-c14-04b}，而且严格遵循完全相同的变化定律。如此一来，任何物质原子都将由细小而沉重的正电子与硕大而轻盈的负电子共同组成；可感物质之所以在我们看来并不带电，仅仅是因为这两种电子的数目大体相等。无论正电子还是负电子，全都毫无固有质量，只拥有一份借来的惯性。在这一体系中，**根本不存在真物质，只剩下以太中的一个个空洞**。",
        "glosses": [
          {
            "id": "g-sh-c14-04b",
            "anchor": "一切原子、一切正电子或负电子，都必须具有随速度而变化的惯性",
            "content": "指洛伦兹 1904 年论文《以低于光速的任意速度运动之系统中的电磁现象》：洛伦兹将相对性公设推广至低于光速的一切阶项，导出电子电磁惯性随速度变化的普遍公式（庞加莱本人旋即于 1905 年 6—7 月《论电子动力学》中补齐其群结构并正式命名为「洛伦兹变换」，与爱因斯坦 1905 年 6 月狭义相对论论文殊途同归）。"
          }
        ]
      },
      {
        "id": "sh-ch14-p10",
        "type": "paragraph",
        "num": "§ 10",
        "fr": "Pour M. Langevin, la matière serait de l’éther liquéfié, et ayant perdu ses propriétés ; quand la matière se déplacerait, ce ne serait pas cette masse liquéfiée qui cheminerait à travers l’éther ; mais la liquéfaction s’étendrait de proche en proche à de nouvelles portions de l’éther, pendant qu’en arrière les parties d’abord liquéfiées reprendraient leur état primitif. La matière en se mouvant ne conserverait pas son identité.",
        "zh": "照[朗之万先生]{#g-sh-c14-05}看来，物质则是液化了的、且已丧失自身原有性质的以太；当物质发生移动时，并不是这团液化了的质块真正在穿过以太向前跋涉，而是液化状态在以太中由近及远逐层蔓延到新的以太区域，与此同时，后方原先液化了的那些区域则重新恢复其初始状态。物质在运动时并不保持自身的同一性。",
        "glosses": [
          {
            "id": "g-sh-c14-05",
            "anchor": "朗之万先生",
            "content": "法国物理学家保罗·朗之万（Paul Langevin，1872—1946，法兰西公学院教授）。他在 1904 年圣路易斯国际科学大会报告《电子的物理学》（1905 年刊于《形而上学与道德评论》）中提出这一比喻，将电子周围高度集中的静电场区比作以太局部「液化」相变区，电子的位移并非实体穿行，而是该相变状态在静止以太中的传播消长。"
          }
        ]
      },
      {
        "id": "sh-ch14-p11",
        "type": "paragraph",
        "num": "§ 11",
        "fr": "Voilà où en était la question il y a quelque temps ; mais voici que M. Kaufmann annonce de nouvelles expériences. L’électron négatif, dont la vitesse est énorme, devrait éprouver la contraction de Fitzgerald, et la relation entre la vitesse et la masse s’en trouverait modifiée ; or, les expériences récentes ne confirment pas cette prévision ; tout s’écroulerait alors, et la matière reprendrait ses droits à l’existence. Mais les expériences sont délicates, et une conclusion définitive serait aujourd’hui prématurée.",
        "zh": "前些时候，这个问题便推进到了上述境地；然而就在眼下，考夫曼先生又宣布了一批新实验。速度极高的负电子理应经历斐兹杰拉德收缩，速度与质量之间的关系也应随之呈现特定形态；可是晚近的这批实验却并未证实这一预言；倘若果真如此，整座理论大厦便将轰然倒塌，而物质也将重新夺回自己存在的权利。[然而实验极为精细微妙，今天便下定论未免为时过早]{#g-sh-c14-06}。",
        "glosses": [
          {
            "id": "g-sh-c14-06",
            "anchor": "然而实验极为精细微妙，今天便下定论未免为时过早",
            "content": "1905 年 11 月至 1906 年初，考夫曼发表新一轮 β 射线偏转测量结果，宣称数据支持亚伯拉罕的刚球电子公式而否决了洛伦兹与爱因斯坦共同导出的相对论质速关系 m(v) = m₀ / √(1 − v²/c²)。庞加莱在此展现了对精密实验系统误差的审慎洞察：1906—1907 年间普朗克等人即查明考夫曼装置中极板间残余气体电离导致电场均匀性失真；随后布赫雷尔（1908）、胡普卡（1910）与诺伊曼（1914）以更高真空度与改进磁谱仪复测，一致确证了洛伦兹—爱因斯坦相对论质速公式；而爱因斯坦狭义相对论（1905）在摒弃以太实体的同时，以质能等价关系 E = mc² 赋予了惯性质量与能量全新的统一内涵。"
          }
        ]
      }
    ]
  }
];
