import type { BookSection } from '../../../types/book';

export const russellPart4Sections: BookSection[] = [
  {
    id: 'ch07-rational-real-and-complex-numbers',
    roman: 'VII',
    titleOriginal: 'Chapter VII. Rational, Real, and Complex Numbers',
    titleZh: '第七章 有理数、实数与复数',
    aiModel: 'Gemini-4-Carbon',
    blocks: [
      {
        id: 'imp-ch07-p01',
        type: 'paragraph',
        num: '§ 01',
        original:
          'We have now seen how to define cardinal numbers, and also relation-numbers, of which what are commonly called ordinal numbers are a particular species. It will be found that each of these kinds of number may be infinite just as well as finite. But neither is capable, as it stands, of the more familiar extensions of the idea of number, namely, the extensions to negative, fractional, irrational, and complex numbers. In the present chapter we shall briefly supply logical definitions of these various extensions.',
        zh: '至此，我们已经看到如何定义基数，也看到了如何定义关系数——通常所谓序数只是关系数中的一个特殊种类。我们将会发现，这两类数当中的每一类既可以是有穷的，也同样可以是无穷的。然而，按其现有的形态，这两类数都无法直接容纳数这一观念更为人熟知的那些扩充，即向负数、分数、无理数与复数的扩充。在本章中，我们将简略地为这些形形色色的扩充提供逻辑定义。',
      },
      {
        id: 'imp-ch07-p02',
        type: 'paragraph',
        num: '§ 02',
        original:
          'One of the mistakes that have delayed the discovery of correct definitions in this region is the common idea that each extension of number included the previous sorts as special cases. It was thought that, in dealing with positive and negative integers, the positive integers might be identified with the original signless integers. Again it was thought that a fraction whose denominator is 1 may be identified with the natural number which is its numerator. And the irrational numbers, such as the square root of 2, were supposed to find their place among rational fractions, as being greater than some of them and less than the others, so that rational and irrational numbers could be taken together as one class, called “real numbers.” And when the idea of number was further extended so as to include “complex” numbers, i.e. numbers involving the square root of -1, it was thought that real numbers could be regarded as those among complex numbers in which the imaginary part (i.e. the part which was a multiple of the square root of -1) was zero. All these suppositions were erroneous, and must be discarded, as we shall find, if correct definitions are to be given.',
        zh: '在这一领域内，迟滞人们发现正确定义的错误之一，是一种习见的观念：[把每一次对数的扩充都看作将先前各类数作为特例包含在内]{#g-imp-c7-01}。人们曾以为，在处理正整数与负整数时，可以把正整数直接等同于原先的无符号整数。人们又以为，分母为 1 的分数可以等同于充当其分子的那个自然数。至于像 2 的平方根那样的无理数，则被认为可以在有理分数中间找到自己的位置，大于其中一部分有理分数而小于另一部分，因而有理数与无理数可以合在一起归为一个类，称为「实数」。及至数的观念进一步扩充到把「复数」——即涉及 −1 的平方根的数——也囊括进来，人们又以为可以把实数视作复数当中虚部（即作为 −1 的平方根之倍数的那一部分）为零的那些复数。所有这些设想都是错误的；正如我们将会看到的那样，要想给出正确的定义，就必须将它们悉数摒弃。',
        glosses: [
          {
            id: 'g-imp-c7-01',
            anchor: '把每一次对数的扩充都看作将先前各类数作为特例包含在内',
            content:
              '十九世纪德国数学家汉克尔（Hermann Hankel）在《复数系理论》（1867）中将数系扩充奉为「形式不易原理」，通行算术与分析教材遂将自然数径直视作正整数、分母为 1 的分数及虚部为 0 之复数的子集。弗雷格在《算术基本规律》第二卷（1903）第 56—65 节严厉批评这种「偷梁换柱式的同化」混淆了不同逻辑层级的对象；《数学原理》第三卷亦严格按类型区分作为「类的类」的无符号基数 m、作为关系的 +m 与 m/1、作为比数截段的实数以及作为实数有序偶的复数。',
          },
        ],
      },
      {
        id: 'imp-ch07-p03',
        type: 'paragraph',
        num: '§ 03',
        original:
          'Let us begin with positive and negative integers. It is obvious on a moment’s consideration that +1 and -1 must both be relations, and in fact must be each other’s converses. The obvious and sufficient definition is that +1 is the relation of n+1 to n, and -1 is the relation of n to n+1. Generally, if m is any inductive number, +m will be the relation of n+m to n (for any n), and -m will be the relation of n to n+m. According to this definition, +m is a relation which is one-one so long as n is a cardinal number (finite or infinite) and m is an inductive cardinal number. But +m is under no circumstances capable of being identified with m, which is not a relation, but a class of classes. Indeed, +m is every bit as distinct from m as -m is.',
        zh: '让我们从正整数与负整数开始。稍加思索便不难看出，+1 与 −1 必定都是关系，而且事实上必定互为逆关系。显而易见且充分的定义是：+1 是 n + 1 对 n 的关系，而 −1 则是 n 对 n + 1 的关系。一般而言，若 m 是任意归纳数，+m 便是（对于任意 n）n + m 对 n 的关系，−m 则是 n 对 n + m 的关系。依照这项定义，只要 n 是（有穷或无穷的）基数且 m 是归纳基数，+m 便是一个一一关系。然而，+m 在任何情况下都绝不可能等同于 m，因为 m 不是关系，而是类的类。事实上，+m 与 m 之间的差别，同 −m 与 m 之间的差别可谓分毫不差。',
      },
      {
        id: 'imp-ch07-p04',
        type: 'paragraph',
        num: '§ 04',
        original:
          'Fractions are more interesting than positive or negative integers. We need fractions for many purposes, but perhaps most obviously for purposes of measurement. My friend and collaborator Dr A. N. Whitehead has developed a theory of fractions specially adapted for their application to measurement, which is set forth in Principia Mathematica.[1] But if all that is needed is to define objects having the required purely mathematical properties, this purpose can be achieved by a simpler method, which we shall here adopt. We shall define the fraction m/n as being that relation which holds between two inductive numbers x, y when xn=ym. This definition enables us to prove that m/n is a one-one relation, provided neither m nor n is zero. And of course n/m is the converse relation to m/n.',
        zh: '分数比正负整数更富兴味。出于许多目的我们都需要分数，其中最显而易见的大概是为了测量的目的。我的挚友兼合作者 A. N. 怀特海博士[专为适配测量应用而发展出一套分数理论]{#g-imp-c7-02}，已详载于《数学原理》之中[^imp-fn-07-1]。但如果所需要的只是定义出具备所需纯粹数学性质的对象，这一目的可以通过一种更简便的方法达成，我们在此便采取这种方法。我们将把分数 m/n 定义为：当 xn = ym 时在两个归纳数 x, y 之间成立的那种关系。这项定义使我们能够证明，只要 m 与 n 皆不为零，m/n 便是一个一一关系。当然，n/m 正是 m/n 的逆关系。',
        authorNotes: [
          {
            id: 'imp-fn-07-1',
            original: 'Vol. iii. *300ff., especially 303.',
            zh: '第三卷第 300 节及以下诸节，尤见第 303 节。',
          },
        ],
        glosses: [
          {
            id: 'g-imp-c7-02',
            anchor: '专为适配测量应用而发展出一套分数理论',
            content:
              '怀特海在《数学原理》第三卷第六编「量论」（第 300—303 节）旨在为长度、时间区间、质量等连续可加物理量建立不预设人为单位的比例理论，故将「比数」（ratio）m/n 定义为任意关系 R 的关系幂复合（即存在中间项使 x 经 n 步 R 与 y 经 m 步 R 汇合同一终点），可直接施用于任何向量群；本书正文采取的「xn = ym」则是将作用域限制在归纳基数上的简化版本。',
          },
        ],
      },
      {
        id: 'imp-ch07-p05',
        type: 'paragraph',
        num: '§ 05',
        original:
          'From the above definition it is clear that the fraction m/1 is that relation between two integers x and y which consists in the fact that x=my. This relation, like the relation +m, is by no means capable of being identified with the inductive cardinal number m, because a relation and a class of classes are objects of utterly different kinds.[2] It will be seen that 0/n is always the same relation, whatever inductive number n may be; it is, in short, the relation of 0 to any other inductive cardinal. We may call this the zero of rational numbers; it is not, of course, identical with the cardinal number 0. Conversely, the relation m/0 is always the same, whatever inductive number m may be. There is not any inductive cardinal to correspond to m/0. We may call it “the infinity of rationals.” It is an instance of the sort of infinite that is traditional in mathematics, and that is represented by “∞.” This is a totally different sort from the true Cantorian infinite, which we shall consider in our next chapter. The infinity of rationals does not demand, for its definition or use, any infinite classes or infinite integers. It is not, in actual fact, a very important notion, and we could dispense with it altogether if there were any object in doing so. The Cantorian infinite, on the other hand, is of the greatest and most fundamental importance; the understanding of it opens the way to whole new realms of mathematics and philosophy.',
        zh: '由上述定义可以清楚看出，分数 m/1 是在两个整数 x 与 y 之间成立的在于 x = my 这一事实的关系。同关系 +m 一样，这一关系绝不可能等同于归纳基数 m，因为关系与类的类乃是截然不同种类的对象[^imp-fn-07-2]。不难看出，无论 n 是什么归纳数，0/n 始终是同一个关系；简言之，它是 0 对任何其他归纳基数的关系。我们可以称之为有理数的零；当然，它与基数 0 并不同一。反过来，无论 m 是什么归纳数，关系 m/0 也始终是同一个关系。没有任何归纳基数与 m/0 相对应。我们可以称之为「有理数的无穷」。它是[传统数学中习见并以「∞」表示的那种无穷]{#g-imp-c7-03}的一个实例。这与我们将在下一章考察的真正的康托尔式无穷属于完全不同的种类。有理数的无穷，无论就其定义还是就其使用而言，都不要求任何无穷类或无穷整数。事实上，它并不是一个十分重要的概念，假如有必要的话，我们完全可以彻底免除它。反之，康托尔式的无穷则具有至高无上且最为根本的重要性；理解了它，便为通往数学与哲学的整片崭新疆域敞开了大门。',
        authorNotes: [
          {
            id: 'imp-fn-07-2',
            original:
              'Of course in practice we shall continue to speak of a fraction as (say) greater or less than 1, meaning greater or less than the ratio 1/1. So long as it is understood that the ratio 1/1 and the cardinal number 1 are different, it is not necessary to be always pedantic in emphasising the difference.',
            zh: '当然，在实际行文中我们仍将继续把某个分数说成（比方说）大于或小于 1，意思是大于或小于比数 1/1。只要明白比数 1/1 与基数 1 并不相同，便没有必要事事拘泥学究气去刻意强调这一区别。',
          },
        ],
        glosses: [
          {
            id: 'g-imp-c7-03',
            anchor: '传统数学中习见并以「∞」表示的那种无穷',
            content:
              '符号「∞」由英国数学家约翰·沃利斯（John Wallis）在《无穷算术》（1655）中首创。古典解析几何与微积分中写作「∞」的无穷（以及此处作为 0/n 之逆关系定义的比数 m/0，满足 x × 0 = y × m，即任意归纳数 x 对 0 的多对一关系），仅代表有穷数序列的边界关系或无界增长记号，并不涉及实无穷集合的基数。',
          },
        ],
      },
      {
        id: 'imp-ch07-p06',
        type: 'paragraph',
        num: '§ 06',
        original:
          'It will be observed that zero and infinity, alone among ratios, are not one-one. Zero is one-many, and infinity is many-one.',
        zh: '不难注意到，在一切比数之中，唯独零与无穷不是一一关系。零是一对多关系，而无穷则是多对一关系。',
      },
      {
        id: 'imp-ch07-p07',
        type: 'paragraph',
        num: '§ 07',
        original:
          'There is not any difficulty in defining greater and less among ratios (or fractions). Given two ratios m/n and p/q, we shall say that m/n is less than p/q if mq is less than pn. There is no difficulty in proving that the relation “less than,” so defined, is serial, so that the ratios form a series in order of magnitude. In this series, zero is the smallest term and infinity is the largest. If we omit zero and infinity from our series, there is no longer any smallest or largest ratio; it is obvious that if m/n is any ratio other than zero and infinity, m/2n is smaller and 2m/n is larger, though neither is zero or infinity, so that m/n is neither the smallest nor the largest ratio, and therefore (when zero and infinity are omitted) there is no smallest or largest, since m/n was chosen arbitrarily. In like manner we can prove that however nearly equal two fractions may be, there are always other fractions between them. For, let m/n and p/q be two fractions, of which p/q is the greater. Then it is easy to see (or to prove) that (m+p)/(n+q) will be greater than m/n and less than p/q. Thus the series of ratios is one in which no two terms are consecutive, but there are always other terms between any two. Since there are other terms between these others, and so on ad infinitum, it is obvious that there are an infinite number of ratios between any two, however nearly equal these two may be.[3] A series having the property that there are always other terms between any two, so that no two are consecutive, is called “compact.” Thus the ratios in order of magnitude form a “compact” series. Such series have many important properties, and it is important to observe that ratios afford an instance of a compact series generated purely logically, without any appeal to space or time or any other empirical datum.',
        zh: '在比数（或分数）之间定义大于和小于毫无困难。给定两个比数 m/n 与 p/q，若 mq 小于 pn，我们便说 m/n 小于 p/q。不难证明，如此定义的「小于」关系是序列关系，因而诸比数按大小次序构成一个序列。在这个序列中，零是最小项，无穷是最大项。倘若从我们的序列中删去零与无穷，便不再有任何最小或最大的比数了；显而易见，若 m/n 是异于零与无穷的任意比数，则 m/2n 更小而 2m/n 更大，且二者皆既非零亦非无穷，因而 m/n 既不是最小的比数也不是最大的比数；既然 m/n 是任意选取的，可见（删去零与无穷之后）根本不存在最小或最大的比数。用同样的方式我们可以证明，无论两个分数多么接近相等，它们之间总还有其他分数。因为不妨设 m/n 与 p/q 为两个分数，其中 p/q 较大；不难看出（或证明）(m + p)/(n + q) 必定大于 m/n 而小于 p/q。因此，比数序列是一个没有任何两项相邻、任意两项之间总有其他项的序列。既然在这些中间项之间又另有其他项，如此以至无穷，那么显而易见，无论两个比数多么接近相等，它们之间都存在着无穷多个比数[^imp-fn-07-3]。凡具有「任意两项之间总有其他项、因而没有任何两项相邻」这一性质的序列，[便称为「**稠密的**」]{#g-imp-c7-04}。于是，按大小次序排列的比数构成一个「稠密」序列。这类序列具有许多重要性质；尤须注意的是，比数提供了一个纯由逻辑生成、丝毫不诉诸空间、时间或任何其他经验材料的稠密序列实例。',
        authorNotes: [
          {
            id: 'imp-fn-07-3',
            original:
              'Strictly speaking, this statement, as well as those following to the end of the paragraph, involves what is called the “axiom of infinity,” which will be discussed in a later chapter.',
            zh: '严格说来，这一陈述以及本段直至末尾的后续陈述，都涉及所谓「无穷公理」，我们将在后面的章节中加以讨论。',
          },
        ],
        glosses: [
          {
            id: 'g-imp-c7-04',
            anchor: '便称为「稠密的」',
            content:
              '英文原文为 compact。十九世纪末至二十世纪二十年代的英语数学文献（包括《数学的原则》与《数学原理》第 270 节）均以 compact 对应康托尔所谓序列「处处稠密」（德文 überall dicht，现代英语通称 dense，即任意两项间恒有中间项）；至于现代点集拓扑学中由弗雷歇（1906）与豪斯多夫确立的「紧致性」（compactness），则是与序列稠密性无关的另一拓扑概念。',
          },
        ],
      },
      {
        id: 'imp-ch07-p08',
        type: 'paragraph',
        num: '§ 08',
        original:
          'Positive and negative ratios can be defined in a way analogous to that in which we defined positive and negative integers. Having first defined the sum of two ratios m/n and p/q as (mq + pn)/nq, we define +p/q as the relation of m/n + p/q to m/n, where m/n is any ratio; and -p/q is of course the converse of +p/q. This is not the only possible way of defining positive and negative ratios, but it is a way which, for our purpose, has the merit of being an obvious adaptation of the way we adopted in the case of integers.',
        zh: '正比数与负比数可以仿照我们定义正负整数的方式加以定义。首先将两个比数 m/n 与 p/q 的和定义为 (mq + pn)/nq，随后我们将 +p/q 定义为 m/n + p/q 对 m/n 的关系，其中 m/n 为任意比数；而 −p/q 自然就是 +p/q 的逆关系。这并非定义正负比数唯一可行的途径，但就我们的目的而言，它的长处在于显然是由我们在整数情形下所采取的办法直接改写而成的。',
      },
      {
        id: 'imp-ch07-p09',
        type: 'paragraph',
        num: '§ 09',
        original:
          'We come now to a more interesting extension of the idea of number, i.e. the extension to what are called “real” numbers, which are the kind that embrace irrationals. In Chapter I. we had occasion to mention “incommensurables” and their discovery by Pythagoras. It was through them, i.e. through geometry, that irrational numbers were first thought of. A square of which the side is one inch long will have a diagonal of which the length is the square root of 2 inches. But, as the ancients discovered, there is no fraction of which the square is 2. This proposition is proved in the tenth book of Euclid, which is one of those books that schoolboys supposed to be fortunately lost in the days when Euclid was still used as a text-book. The proof is extraordinarily simple. If possible, let m/n be the square root of 2, so that m^2/n^2 = 2, i.e. m^2 = 2n^2. Thus m^2 is an even number, and therefore m must be an even number, because the square of an odd number is odd. Now if m is even, m^2 must divide by 4, for if m=2p, then m^2=4p^2. Thus we shall have 4p^2=2n^2, where p is half of m. Hence 2p^2=n^2, and therefore n/p will also be the square root of 2. But then we can repeat the argument: if n=2q, p/q will also be the square root of 2, and so on, through an unending series of numbers that are each half of its predecessor. But this is impossible; if we divide a number by 2, and then halve the half, and so on, we must reach an odd number after a finite number of steps. Or we may put the argument even more simply by assuming that the m/n we start with is in its lowest terms; in that case, m and n cannot both be even; yet we have seen that, if m^2/n^2=2, they must be. Thus there cannot be any fraction m/n whose square is 2.',
        zh: '现在我们来到数这一观念更富兴味的一项扩充，即向所谓「实数」——也就是囊括无理数在内的那一类数——的扩充。在第一章中，我们曾顺带提及「不可公度量」以及毕达哥拉斯对它们的发现。人们最初想到无理数，正是经由不可公度量，亦即经由几何学。一个边长为一英寸的正方形，其对角线长度的英寸数是 2 的平方根。然而正如古人早已发现的那样，没有任何分数的平方等于 2。这一命题在[欧几里得《几何原本》第十卷]{#g-imp-c7-05}中得到了证明——在昔日仍拿欧几里得当教科书的年代里，这一卷正是学童们满以为幸而佚失的那些卷帙之一。证明本身极为简单。假定此事可能，设 m/n 为 2 的平方根，使得 m²/n² = 2，亦即 m² = 2n²。由此可知 m² 是偶数，因而 m 必定也是偶数，因为奇数的平方仍是奇数。而既然 m 是偶数，m² 就必定能被 4 整除，因为若 m = 2p，则 m² = 4p²。于是我们将得到 4p² = 2n²，其中 p 是 m 的一半。由此推出 2p² = n²，因此 n/p 也将是 2 的平方根。但接下来我们可以重复同一论证：若 n = 2q，则 p/q 也将是 2 的平方根，依此类推，走过一列无穷无尽的数，其中每一项都是前一项的一半。然而这是不可能的；倘若我们把一个数除以 2，再将其一半折半，如此继续下去，经过有穷步之后必定会抵达一个奇数。或者，我们还可以假定最初出发时的 m/n 已约化为最简分数，把这一论证表述得更加简捷：那样一来，m 与 n 便不可能同为偶数；然而我们刚才已经看到，若 m²/n² = 2，它们又必定同为偶数。因此，绝不可能存在任何平方等于 2 的分数 m/n。',
        glosses: [
          {
            id: 'g-imp-c7-05',
            anchor: '欧几里得《几何原本》第十卷',
            content:
              '《几何原本》第十卷专论不可公度线段分类，共含 115 个命题，居全书十三卷篇幅之冠；十九世纪英国公学采用欧氏原本授课时通常只教第一至六卷及第十一、十二卷，故学童戏言其余诸卷「幸而失传」。现代古希腊文校勘本（海贝格本）中，这段关于正方形对角线与边不可公度的奇偶归谬证明载于第十卷卷末第 117 命题（多数学者认作古代注家据亚里士多德《前分析篇》补入的附注）。',
          },
        ],
      },
      {
        id: 'imp-ch07-p10',
        type: 'paragraph',
        num: '§ 10',
        original:
          'Thus no fraction will express exactly the length of the diagonal of a square whose side is one inch long. This seems like a challenge thrown out by nature to arithmetic. However the arithmetician may boast (as Pythagoras did) about the power of numbers, nature seems able to baffle him by exhibiting lengths which no numbers can estimate in terms of the unit. But the problem did not remain in this geometrical form. As soon as algebra was invented, the same problem arose as regards the solution of equations, though here it took on a wider form, since it also involved complex numbers.',
        zh: '由此可见，没有任何分数能够精确表达边长为一英寸的正方形的对角线长度。这仿佛是大自然向算术抛出的挑战书。无论算术家如何（像毕达哥拉斯那样）夸耀数的威力，大自然似乎总能拿出无法用任何数以单位去衡量的长度来令他束手无策。不过，这一难题并未始终停留在这种几何形态上。代数学一经发明，在解方程的问题上便浮现出同样的难题，只不过在代数中它采取了更为宽泛的形态，因为它同时还牵涉到了复数。',
      },
      {
        id: 'imp-ch07-p11',
        type: 'paragraph',
        num: '§ 11',
        original:
          'It is clear that fractions can be found which approach nearer and nearer to having their square equal to 2. We can form an ascending series of fractions all of which have their squares less than 2, but differing from 2 in their later members by less than any assigned amount. That is to say, suppose I assign some small amount in advance, say one-billionth, it will be found that all the terms of our series after a certain one, say the tenth, have squares that differ from 2 by less than this amount. And if I had assigned a still smaller amount, it might have been necessary to go further along the series, but we should have reached sooner or later a term in the series, say the twentieth, after which all terms would have had squares differing from 2 by less than this still smaller amount. If we set to work to extract the square root of 2 by the usual arithmetical rule, we shall obtain an unending decimal which, taken to so-and-so many places, exactly fulfils the above conditions. We can equally well form a descending series of fractions whose squares are all greater than 2, but greater by continually smaller amounts as we come to later terms of the series, and differing, sooner or later, by less than any assigned amount. In this way we seem to be drawing a cordon round the square root of 2, and it may seem difficult to believe that it can permanently escape us. Nevertheless, it is not by this method that we shall actually reach the square root of 2.',
        zh: '显而易见，我们可以找到平方越来越接近于 2 的分数。我们可以构造一个递增的分数序列，其中每一项的平方都小于 2，但其靠后的成员的平方与 2 的差值却小于预先指定的任何数量。也就是说，假定我预先指定某个极小的量，比方说万亿分之一，那么我们将会发现，在这个序列的某一项（比方说第十项）之后的一切项，其平方与 2 的差值都小于这个量。倘若我指定一个更小的量，或许就需要沿着序列再往后走得更远些，但我们迟早总会抵达序列中的某一项，比方说第二十项，在此之后的一切项，其平方与 2 的差值都将小于这个更小的量。倘若我们按照通常的算术开方法则着手求取 2 的平方根，便会得到一个无穷不循环小数，把它截取到若干位，便恰好满足上述条件。同样，我们也可以构造一个递减的分数序列，其平方全都大于 2，但随着走向序列越来越靠后的项，超出的幅度不断缩小，并且迟早会使与 2 的差值小于预先指定的任何数量。通过这种方式，我们仿佛正在 2 的平方根四周拉起一道包围圈，似乎很难相信它竟能永远逃脱我们的围捕。然而，我们却无法靠这种方法真正抵达 2 的平方根。',
      },
      {
        id: 'imp-ch07-p12',
        type: 'paragraph',
        num: '§ 12',
        original:
          'If we divide all ratios into two classes, according as their squares are less than 2 or not, we find that, among those whose squares are not less than 2, all have their squares greater than 2. There is no maximum to the ratios whose square is less than 2, and no minimum to those whose square is greater than 2. There is no lower limit short of zero to the difference between the numbers whose square is a little less than 2 and the numbers whose square is a little greater than 2. We can, in short, divide all ratios into two classes such that all the terms in one class are less than all in the other, there is no maximum to the one class, and there is no minimum to the other. Between these two classes, where √2 ought to be, there is nothing. Thus our cordon, though we have drawn it as tight as possible, has been drawn in the wrong place, and has not caught √2.',
        zh: '倘若我们按平方是否小于 2 把全体比数划分为两个类，便会发现在平方不小于 2 的那些比数当中，所有比数的平方全都严格大于 2。平方小于 2 的那些比数没有最大项，平方大于 2 的那些比数也没有最小项。在平方略小于 2 的数与平方略大于 2 的数之间，其差值除了零以外没有任何下限。简言之，我们可以把全体比数划分为两个类，使得其中一个类中的一切项都小于另一个类中的一切项，前一个类没有最大项，后一个类也没有最小项。在这两个类之间，本该是 √2 所在的地方，却空无一物。因此，我们的包围圈尽管已经收得不能再紧，却拉错了地方，并没有捉住 √2。',
      },
      {
        id: 'imp-ch07-p13',
        type: 'paragraph',
        num: '§ 13',
        original:
          'The above method of dividing all the terms of a series into two classes, of which the one wholly precedes the other, was brought into prominence by Dedekind,[4] and is therefore called a “Dedekind cut.” With respect to what happens at the point of section, there are four possibilities: (1) there may be a maximum to the lower section and a minimum to the upper section, (2) there may be a maximum to the one and no minimum to the other, (3) there may be no maximum to the one, but a minimum to the other, (4) there may be neither a maximum to the one nor a minimum to the other. Of these four cases, the first is illustrated by any series in which there are consecutive terms: in the series of integers, for instance, a lower section must end with some number n and the upper section must then begin with n+1. The second case will be illustrated in the series of ratios if we take as our lower section all ratios up to and including 1, and in our upper section all ratios greater than 1. The third case is illustrated if we take for our lower section all ratios less than 1, and for our upper section all ratios from 1 upward (including 1 itself). The fourth case, as we have seen, is illustrated if we put in our lower section all ratios whose square is less than 2, and in our upper section all ratios whose square is greater than 2.',
        zh: '上述将一个序列的全部项划分为两个类、使得其中一个类完全先于另一个类的方法，由戴德金发扬光大[^imp-fn-07-4]，因而被称为「**戴德金分割**」。就分割点处发生的情形而言，共有四种可能：（1）下截部有最大项，且上截部有最小项；（2）下截部有最大项，而上截部无最小项；（3）下截部无最大项，而上截部有最小项；（4）下截部既无最大项，上截部亦无最小项。在这四种情形中，第一种可以任何含有相邻项的序列为例：比方说在整数序列中，下截部必定以某数 n 告终，而上截部随后必定以 n + 1 开端。第二种情形在比数序列中的例证是：取小于及等于 1 的一切比数作为下截部，取大于 1 的一切比数归入上截部。第三种情形的例证则是：取小于 1 的一切比数作为下截部，取从 1 往上（含 1 本身在内）的一切比数作为上截部。至于第四种情形，正如我们方才所见，只需把平方小于 2 的一切比数放入下截部，而把平方大于 2 的一切比数放入上截部，便得到了它的例证。',
        authorNotes: [
          {
            id: 'imp-fn-07-4',
            original: 'Stetigkeit und irrationale Zahlen, 2nd edition, Brunswick, 1892.',
            zh: '《连续性与无理数》，第二版，不伦瑞克，1892 年。',
          },
        ],
      },
      {
        id: 'imp-ch07-p14',
        type: 'paragraph',
        num: '§ 14',
        original:
          'We may neglect the first of our four cases, since it only arises in series where there are consecutive terms. In the second of our four cases, we say that the maximum of the lower section is the lower limit of the upper section, or of any set of terms chosen out of the upper section in such a way that no term of the upper section is before all of them. In the third of our four cases, we say that the minimum of the upper section is the upper limit of the lower section, or of any set of terms chosen out of the lower section in such a way that no term of the lower section is after all of them. In the fourth case, we say that there is a “gap”: neither the upper section nor the lower has a limit or a last term. In this case, we may also say that we have an “irrational section,” since sections of the series of ratios have “gaps” when they correspond to irrationals.',
        zh: '这四种情形中的第一种我们可以略而不论，因为它只出现在含有相邻项的序列之中。在第二种情形中，我们称下截部的最大项为上截部的**下极限**——它也是从上截部中按「上截部没有任何项排在这些所选项全体之前」这一方式选出的任何项集的下极限。在第三种情形中，我们称上截部的最小项为下截部的**上极限**——它也是从下截部中按「下截部没有任何项排在这些所选项全体之后」这一方式选出的任何项集的上极限。在第四种情形中，我们说那里存在一个「**空隙**」：无论上截部还是下截部，既没有极限，也没有端项。在这种情形下，我们也可以说得到了一个「无理分割」，因为当比数序列的分割对应于无理数时，它们正好带有「空隙」。',
      },
      {
        id: 'imp-ch07-p15',
        type: 'paragraph',
        num: '§ 15',
        original:
          'What delayed the true theory of irrationals was a mistaken belief that there must be “limits” of series of ratios. The notion of “limit” is of the utmost importance, and before proceeding further it will be well to define it.',
        zh: '迟滞无理数真正理论问世的，是一种错误的信念，即以为比数序列必定存在「极限」。「极限」这一概念至关重要，在继续往下推进之前，我们最好先给它下个定义。',
      },
      {
        id: 'imp-ch07-p16',
        type: 'paragraph',
        num: '§ 16',
        original:
          'A term x is said to be an “upper limit” of a class α with respect to a relation P if (1) α has no maximum in P, (2) every member of α which belongs to the field of P precedes x, (3) every member of the field of P which precedes x precedes some member of α. (By “precedes” we mean “has the relation P to.”)\n\nThis presupposes the following definition of a “maximum”:—\n\nA term x is said to be a “maximum” of a class α with respect to a relation P if x is a member of α and of the field of P and does not have the relation P to any other member of α.\n\nThese definitions do not demand that the terms to which they are applied should be quantitative. For example, given a series of moments of time arranged by earlier and later, their “maximum” (if any) will be the last of the moments; but if they are arranged by later and earlier, their “maximum” (if any) will be the first of the moments.',
        zh: '若满足以下三个条件，则称项 x 为类 α 关于关系 P 的一个「**上极限**」：（1）α 在 P 中没有最大项；（2）α 中属于 P 之场的每一个成员都先于 x；（3）P 之场中先于 x 的每一个成员都先于 α 的某个成员。（所谓「先于」，意思就是「对……具有关系 P」。）\n\n这一定义预设了如下关于「最大项」的定义：\n\n若项 x 既是 α 的成员又是 P 之场的成员，并且不对 α 的任何其他成员具有关系 P，则称 x 为类 α 关于关系 P 的一个「**最大项**」。\n\n这些定义并不要求所适用的项具有量的性质。举例来说，给定按早晚关系排列的一列时间瞬间，它们的「最大项」（若存在的话）将是其中最晚的那个瞬间；但倘若它们按晚早关系排列，其「最大项」（若存在的话）就将是其中最早的那个瞬间。',
      },
      {
        id: 'imp-ch07-p17',
        type: 'paragraph',
        num: '§ 17',
        original:
          'The “minimum” of a class with respect to P is its maximum with respect to the converse of P; and the “lower limit” with respect to P is the upper limit with respect to the converse of P.',
        zh: '一个类关于 P 的「**最小项**」，就是它关于 P 之逆关系的最大项；关于 P 的「**下极限**」，则是关于 P 之逆关系的上极限。',
      },
      {
        id: 'imp-ch07-p18',
        type: 'paragraph',
        num: '§ 18',
        original:
          'The notions of limit and maximum do not essentially demand that the relation in respect to which they are defined should be serial, but they have few important applications except to cases when the relation is serial or quasi-serial. A notion which is often important is the notion “upper limit or maximum,” to which we may give the name “upper boundary.” Thus the “upper boundary” of a set of terms chosen out of a series is their last member if they have one, but, if not, it is the first term after all of them, if there is such a term. If there is neither a maximum nor a limit, there is no upper boundary. The “lower boundary” is the lower limit or minimum.',
        zh: '极限与最大项的概念在本质上并不要求据以定义它们的那种关系必须是序列关系，但除非该关系是序列关系或准序列关系，否则它们鲜有重要的应用。另一个常常十分重要的概念是「上极限或最大项」，我们可以将其命名为「**上界限**」。于是，从某个序列中选出的一组项的「上界限」，在它们拥有末项时便是其末项；在没有末项时，则是排在它们全体之后的第一项（倘若存在这样一项的话）。倘若既没有最大项也没有极限，便不存在上界限。「**下界限**」则是下极限或最小项。',
      },
      {
        id: 'imp-ch07-p19',
        type: 'paragraph',
        num: '§ 19',
        original:
          'Reverting to the four kinds of Dedekind section, we see that in the case of the first three kinds each section has a boundary (upper or lower as the case may be), while in the fourth kind neither has a boundary. It is also clear that, whenever the lower section has an upper boundary, the upper section has a lower boundary. In the second and third cases, the two boundaries are identical; in the first, they are consecutive terms of the series.\n\nA series is called “Dedekindian” when every section has a boundary, upper or lower as the case may be.\n\nWe have seen that the series of ratios in order of magnitude is not Dedekindian.',
        zh: '回到那四种戴德金分割上来，我们看到：在前三种情形下，每一个截部都有界限（视情形为上界限或下界限），而在第四种情形下，两个截部都没有界限。同样清楚的是，每当下截部有上界限时，上截部必定有下界限。在第二种与第三种情形下，这两个界限是同一项；在第一种情形下，它们则是序列中的相邻两项。\n\n当一个序列的每一个截部都具有界限（视情形为上界限或下界限）时，该序列便称为「**戴德金的**」。\n\n我们已经看到，按大小次序排列的比数序列并不是戴德金的。',
      },
      {
        id: 'imp-ch07-p20',
        type: 'paragraph',
        num: '§ 20',
        original:
          'From the habit of being influenced by spatial imagination, people have supposed that series must have limits in cases where it seems odd if they do not. Thus, perceiving that there was no rational limit to the ratios whose square is less than 2, they allowed themselves to “postulate” an irrational limit, which was to fill the Dedekind gap. Dedekind, in the above-mentioned work, set up the axiom that the gap must always be filled, i.e. that every section must have a boundary. It is for this reason that series where his axiom is verified are called “Dedekindian.” But there are an infinite number of series for which it is not verified.\n\nThe method of “postulating” what we want has many advantages; they are the same as the advantages of theft over honest toil. Let us leave them to others and proceed with our honest toil.',
        zh: '出于受空间想象支配的习惯，人们总以为，凡是没有极限便显得古怪的地方，序列就必定拥有极限。于是，当察觉到平方小于 2 的那些比数并没有有理极限时，他们便擅自「公设」出一个无理极限，用来填补那个戴德金空隙。戴德金在上述著作中便立下公理，规定空隙必须处处得到填补，亦即每一个截部都必须有界限。正因如此，满足他这条公理的序列才被称为「戴德金的」。然而，世上另有无穷多个序列并不满足这条公理。\n\n需要什么便径直「公设」什么，这种方法诚然有许多长处；[它们的长处，恰如偷窃比起诚实劳作的长处]{#g-imp-c7-06}。还是把这类长处留给别人，让我们继续自己的诚实劳作吧。',
        glosses: [
          {
            id: 'g-imp-c7-06',
            anchor: '它们的长处，恰如偷窃比起诚实劳作的长处',
            content:
              '数理哲学史上广为传诵的警句（英文 the advantages of theft over honest toil），直接针对戴德金《连续性与无理数》（1872）第 3 节的公设法：戴德金在发现有理数集存在无界限的空隙分割后，宣称「每逢遇到并非由有理数产生的分割，我们便创造（erschaffen）一个新的无理数，视该分割完全由此数产生」。罗素早在《数学的原则》（1903）第 270 节便指出，公设新对象的存在并不能逻辑地担保其存在与无矛盾性，故必须以已知有理数构成的「截段」（类本身）通过逻辑构造定义实数。',
          },
        ],
      },
      {
        id: 'imp-ch07-p21',
        type: 'paragraph',
        num: '§ 21',
        original:
          'It is clear that an irrational Dedekind cut in some way “represents” an irrational. In order to make use of this, which to begin with is no more than a vague feeling, we must find some way of eliciting from it a precise definition; and in order to do this, we must disabuse our minds of the notion that an irrational must be the limit of a set of ratios. Just as ratios whose denominator is 1 are not identical with integers, so those rational numbers which can be greater or less than irrationals, or can have irrationals as their limits, must not be identified with ratios. We have to define a new kind of numbers called “real numbers,” of which some will be rational and some irrational. Those that are rational “correspond” to ratios, in the same kind of way in which the ratio n/1 corresponds to the integer n; but they are not the same as ratios. In order to decide what they are to be, let us observe that an irrational is represented by an irrational cut, and a cut is represented by its lower section. Let us confine ourselves to cuts in which the lower section has no maximum; in this case we will call the lower section a “segment.” Then those segments that correspond to ratios are those that consist of all ratios less than the ratio they correspond to, which is their boundary; while those that represent irrationals are those that have no boundary. Segments, both those that have boundaries and those that do not, are such that, of any two pertaining to one series, one must be part of the other; hence they can all be arranged in a series by the relation of whole and part. A series in which there are Dedekind gaps, i.e. in which there are segments that have no boundary, will give rise to more segments than it has terms, since each term will define a segment having that term for boundary, and then the segments without boundaries will be extra.',
        zh: '显而易见，一个无理的戴德金分割在某种方式上「代表」了一个无理数。为了利用这一起初不过是朦胧直觉的想法，我们必须设法从中引出精确的定义；而要做到这一点，就必须从头脑中破除「无理数必定是一组比数的极限」这一成见。正如分母为 1 的比数并不等同于整数一样，那些能够大于或小于无理数、或者能够以无理数为其极限的有理数，也绝不可等同于比数。我们必须定义一种称为「**实数**」的新数，其中一部分是有理的，另一部分则是无理的。其中有理的那些实数与比数「相对应」，其对应方式恰如比数 n/1 与整数 n 相对应一样；但它们与比数并非同一样东西。为了确定它们究竟应当是什么，不妨注意到：一个无理数由一个无理分割所代表，而一个分割又由它的下截部所代表。让我们把自己限定在下截部没有最大项的那些分割上；在这种情形下，我们将把该下截部称为一个「**截段**」。于是，同各个比数相对应的那些截段，就是由小于该对应比数的一切比数所组成的截段，而该对应比数正是它们的界限；至于代表无理数的那些截段，则是没有界限的截段。无论是带有界限的截段还是没有界限的截段，只要同属一个序列，任意两个截段之中必定有一个是另一个的一部分；因此，它们全都可以借由部分与整体的包含关系排成一个序列。一个存在戴德金空隙——亦即存在无界限截段——的序列，所产生的截段数目必定多于它自身的项数，因为它的每一项都会定义一个以该项为界限的截段，而那些没有界限的截段则是额外多出来的。',
      },
      {
        id: 'imp-ch07-p22',
        type: 'paragraph',
        num: '§ 22',
        original:
          'We are now in a position to define a real number and an irrational number.\n\nA “real number” is a segment of the series of ratios in order of magnitude.\n\nAn “irrational number” is a segment of the series of ratios which has no boundary.\n\nA “rational real number” is a segment of the series of ratios which has a boundary.\n\nThus a rational real number consists of all ratios less than a certain ratio, and it is the rational real number corresponding to that ratio. The real number 1, for instance, is the class of proper fractions.\n\nIn the cases in which we naturally supposed that an irrational must be the limit of a set of ratios, the truth is that it is the limit of the corresponding set of rational real numbers in the series of segments ordered by whole and part. For example, √2 is the upper limit of all those segments of the series of ratios that correspond to ratios whose square is less than 2. More simply still, √2 is the segment consisting of all those ratios whose square is less than 2.',
        zh: '现在我们便可以给出实数与无理数的定义了：\n\n**「实数」是按大小次序排列的比数序列的一个截段。**\n\n**「无理数」是比数序列中没有界限的一个截段。**\n\n**「有理实数」是比数序列中具有界限的一个截段。**\n\n因此，一个有理实数由小于某一特定比数的一切比数组成，它便是与该比数相对应的那个有理实数。举例来说，实数 1 就是全体真分数所构成的类。\n\n在那些我们自然而然以为某个无理数必定是一组比数之极限的场合，真实情况是：在按部分与整体关系排序的截段序列中，它是与之相对应的那组有理实数的极限。例如，√2 就是比数序列中对应于平方小于 2 之各比数的全体截段的上极限。说得更简捷些，**√2 就是由平方小于 2 的一切比数所组成的那个截段**。',
      },
      {
        id: 'imp-ch07-p23',
        type: 'paragraph',
        num: '§ 23',
        original:
          'It is easy to prove that the series of segments of any series is Dedekindian. For, given any set of segments, their boundary will be their logical sum, i.e. the class of all those terms that belong to at least one segment of the set.[5]\n\nThe above definition of real numbers is an example of “construction” as against “postulation,” of which we had another example in the definition of cardinal numbers. The great advantage of this method is that it requires no new assumptions, but enables us to proceed deductively from the original apparatus of logic.',
        zh: '很容易证明，任何序列的截段序列都是戴德金的。因为给定任意一组截段，它们的界限就将是它们的逻辑和，亦即属于该组中至少一个截段的一切项所构成的类[^imp-fn-07-5]。\n\n上述实数定义，正是以「**构造**」对抗「**公设**」的一个范例；此前在基数的定义中，我们也曾见过另一个这样的范例。这一方法的巨大长处在于它无需引入任何新的假定，而使我们能够单凭原有的那套逻辑工具一路演绎推进。',
        authorNotes: [
          {
            id: 'imp-fn-07-5',
            original:
              'For a fuller treatment of the subject of segments and Dedekindian relations, see Principia Mathematica, vol. ii. *210–214. For a fuller treatment of real numbers, see ibid., vol. iii. *310ff., and Principles of Mathematics, chaps. xxxiii. and xxxiv.',
            zh: '关于截段与戴德金关系的更详尽论述，参见《数学原理》第二卷第 210—214 节。关于实数的更详尽论述，参见同书第三卷第 310 节及以下诸节，以及《数学的原则》第三十三章与第三十四章。',
          },
        ],
      },
      {
        id: 'imp-ch07-p24',
        type: 'paragraph',
        num: '§ 24',
        original:
          'There is no difficulty in defining addition and multiplication for real numbers as above defined. Given two real numbers μ and ν, each being a class of ratios, take any member of μ and any member of ν and add them together according to the rule for the addition of ratios. Form the class of all such sums obtainable by varying the selected members of μ and ν. This gives a new class of ratios, and it is easy to prove that this new class is a segment of the series of ratios. We define it as the sum of μ and ν. We may state the definition more shortly as follows:—\n\nThe arithmetical sum of two real numbers is the class of the arithmetical sums of a member of the one and a member of the other chosen in all possible ways.\n\nWe can define the arithmetical product of two real numbers in exactly the same way, by multiplying a member of the one by a member of the other in all possible ways. The class of ratios thus generated is defined as the product of the two real numbers. (In all such definitions, the series of ratios is to be defined as excluding 0 and infinity.)\n\nThere is no difficulty in extending our definitions to positive and negative real numbers and their addition and multiplication.',
        zh: '对于如上定义的实数，定义其加法与乘法毫无困难。给定两个实数 μ 与 ν——二者各自都是一个比数之类——任取 μ 的一个成员与 ν 的一个成员，按照比数的加法法则将它们相加。把借由变换从 μ 与 ν 中所选成员而能得出的一切此类和汇集为一个类。这就给出了一个新的比数之类，而且很容易证明，这个新类也是比数序列的一个截段。我们将它定义为 μ 与 ν 的和。这项定义可以更简短地陈述如下：\n\n**两个实数的算术和，是以一切可能方式从其中一个实数取一成员、从另一个实数取一成员所得的算术和所构成的类。**\n\n我们可以用完全相同的方式定义两个实数的算术积，只需以一切可能方式拿其中一个实数的成员去乘另一个实数的成员即可。如此生成的比数之类便定义为这两个实数的积。（在所有这类定义中，比数序列都应当定义为排除了 0 与无穷的序列。）\n\n把我们的定义推广到正负实数及其加法与乘法，同样没有任何困难。',
      },
      {
        id: 'imp-ch07-p25',
        type: 'paragraph',
        num: '§ 25',
        original:
          'It remains to give the definition of complex numbers.\n\nComplex numbers, though capable of a geometrical interpretation, are not demanded by geometry in the same imperative way in which irrationals are demanded. A “complex” number means a number involving the square root of a negative number, whether integral, fractional, or real. Since the square of a negative number is positive, a number whose square is to be negative has to be a new sort of number. Using the letter i for the square root of -1, any number involving the square root of a negative number can be expressed in the form x+yi, where x and y are real. The part yi is called the “imaginary” part of this number, x being the “real” part. (The reason for the phrase “real numbers” is that they are contrasted with such as are “imaginary.”) Complex numbers have been for a long time habitually used by mathematicians, in spite of the absence of any precise definition. It has been simply assumed that they would obey the usual arithmetical rules, and on this assumption their employment has been found profitable. They are required less for geometry than for algebra and analysis. We desire, for example, to be able to say that every quadratic equation has two roots, and every cubic equation has three, and so on. But if we are confined to real numbers, such an equation as x^2+1=0 has no roots, and such an equation as x^3-1=0 has only one. Every generalisation of number has first presented itself as needed for some simple problem: negative numbers were needed in order that subtraction might be always possible, since otherwise a-b would be meaningless if a were less than b; fractions were needed in order that division might be always possible; and complex numbers are needed in order that extraction of roots and solution of equations may be always possible. But extensions of number are not created by the mere need for them: they are created by the definition, and it is to the definition of complex numbers that we must now turn our attention.',
        zh: '最后还需要给出复数的定义。\n\n复数虽然可以作几何解释，但几何学对它的要求，却不像对无理数的要求那样迫切。「复数」是指涉及负数的平方根的数——无论那个负数是负整数、负分数还是负实数。由于负数的平方是正数，一个平方为负数的数就不得不成为一种新种类的数。用字母 i 表示 −1 的平方根，任何涉及负数平方根的数都可以表达为 x + yi 的形式，其中 x 与 y 均为实数。yi 这一部分称为该数的「虚」部，x 则为其「实」部。（「实数」一词的由来，正是为了与这类「虚数」相对照。）尽管长期缺乏精确的定义，数学家们却早已习惯于使用复数了。人们只是径直假定它们服从通常的算术法则，而在此假定之下，运用它们被证明大有裨益。与其说是几何学需要复数，不如说是代数学与分析学更需要复数。举例来说，我们希望能说每一个二次方程都有两个根，每一个三次方程都有三个根，依此类推。但倘若只局限于实数，像 x² + 1 = 0 这样的方程便没有根，像 x³ − 1 = 0 这样的方程也只有一个根。对数的每一次推广，最初都是作为解决某个简单问题的需要而呈现出来的：需要负数，是为了使减法永远可行，否则当 a 小于 b 时 a − b 便毫无意义；需要分数，是为了使除法永远可行；需要复数，则是为了使开方与解方程永远可行。然而，**数的扩充绝不是单凭对它们的需要就能创造出来的：它们是由定义创造出来的**；现在我们必须把注意力转向复数的定义。',
      },
      {
        id: 'imp-ch07-p26',
        type: 'paragraph',
        num: '§ 26',
        original:
          'A complex number may be regarded and defined as simply an ordered couple of real numbers. Here, as elsewhere, many definitions are possible. All that is necessary is that the definitions adopted shall lead to certain properties. In the case of complex numbers, if they are defined as ordered couples of real numbers, we secure at once some of the properties required, namely, that two real numbers are required to determine a complex number, and that among these we can distinguish a first and a second, and that two complex numbers are only identical when the first real number involved in the one is equal to the first involved in the other, and the second to the second. What is needed further can be secured by defining the rules of addition and multiplication. We are to have\n\n    (x+yi)+(x′ + y′ i) = (x + x′) + (y + y′)i\n    (x+yi)(x′ + y′ i) = (xx′ - yy′) + (xy′ + x′ y)i.\n\nThus we shall define that, given two ordered couples of real numbers, (x,y) and (x′, y′), their sum is to be the couple (x+x′, y+y′), and their product is to be the couple (xx′ - yy′, xy′ + x′ y). By these definitions we shall secure that our ordered couples shall have the properties we desire. For example, take the product of the two couples (0, y) and (0, y′). This will, by the above rule, be the couple (-yy′, 0). Thus the square of the couple (0, 1) will be the couple (-1, 0). Now those couples in which the second term is 0 are those which, according to the usual nomenclature, have their imaginary part zero; in the notation x+yi, they are x+0i, which it is natural to write simply x. Just as it is natural (but erroneous) to identify ratios whose denominator is unity with integers, so it is natural (but erroneous) to identify complex numbers whose imaginary part is zero with real numbers. Although this is an error in theory, it is a convenience in practice; “x+0i” may be replaced simply by “x” and “0+yi” by “yi,” provided we remember that the “x” is not really a real number, but a special case of a complex number. And when y is 1, “yi” may of course be replaced by “i.” Thus the couple (0, 1) is represented by i, and the couple (-1, 0) is represented by -1. Now our rules of multiplication make the square of (0, 1) equal to (-1, 0), i.e. the square of i is -1. This is what we desired to secure. Thus our definitions serve all necessary purposes.',
        zh: '一个复数可以径直视作并[定义为实数的有序偶]{#g-imp-c7-07}。在这里正如在别处一样，可以有多种不同的定义。唯一必要的条件是，所采纳的定义能够导出特定的性质。就复数而言，一旦将它们定义为实数的有序偶，我们便立即确保了若干所需的性质：即需要两个实数才能确定一个复数；在这两个实数中可以区分出第一项与第二项；并且两个复数唯有当其中一个所涉的第一个实数等于另一个所涉的第一个实数、第二个实数也等于第二个实数时，二者才完全同一。其余所需的一切性质，都可以通过定义加法与乘法法则来加以确保。我们需要使下式成立：\n\n(x + yi) + (x′ + y′i) = (x + x′) + (y + y′)i\n\n(x + yi)(x′ + y′i) = (xx′ − yy′) + (xy′ + x′y)i。\n\n因此我们将定义：给定两个实数有序偶 (x, y) 与 (x′, y′)，它们的和是有序偶 (x + x′, y + y′)，它们的积是有序偶 (xx′ − yy′, xy′ + x′y)。凭借这几项定义，我们便能确保我们的有序偶具备所期望的各项性质。试以两个有序偶 (0, y) 与 (0, y′) 的乘积为例。按照上述法则，其乘积将是有序偶 (−yy′, 0)。于是，有序偶 (0, 1) 的平方就将是有序偶 (−1, 0)。而第二项为 0 的那些有序偶，按照通常的命名法，正是虚部为零的复数；在 x + yi 的记法中，它们便是 x + 0i，人们很自然会将其简写为 x。正如把分母为 1 的比数等同于整数很自然（却是错误的）一样，把虚部为零的复数等同于实数也很自然（却同样是错误的）。尽管这在理论上是一项错误，在实践中却不失为一种便利；只要我们牢记这里的「x」并非真正的实数，而是复数的一个特例，便不妨把「x + 0i」径直写作「x」，把「0 + yi」径直写作「yi」。而当 y 为 1 时，「yi」自然又可以写作「i」。于是，有序偶 (0, 1) 由 i 代表，有序偶 (−1, 0) 由 −1 代表。既然我们的乘法法则使 (0, 1) 的平方等于 (−1, 0)，这也就是说 i 的平方等于 −1。这正是我们想要确保的结果。至此，我们的定义便满足了一切必要的目的。',
        glosses: [
          {
            id: 'g-imp-c7-07',
            anchor: '定义为实数的有序偶',
            content:
              '这一纯代数构造由爱尔兰数学家威廉·罗恩·哈密顿（William Rowan Hamilton，1805—1865）于 1833—1835 年在都柏林皇家爱尔兰科学院发表的论文《论共轭函数或代数偶，兼论代数作为纯时间科学的初探》中首创：将复数严格定义为满足上述加法与乘法规则的实数有序偶 (a, b)，彻底涤除了十六世纪以来围绕虚数符号 √(−1) 的神秘色彩。',
          },
        ],
      },
      {
        id: 'imp-ch07-p27',
        type: 'paragraph',
        num: '§ 27',
        original:
          'It is easy to give a geometrical interpretation of complex numbers in the geometry of the plane. This subject was agreeably expounded by W. K. Clifford in his Common Sense of the Exact Sciences, a book of great merit, but written before the importance of purely logical definitions had been realised.\n\nComplex numbers of a higher order, though much less useful and important than those what we have been defining, have certain uses that are not without importance in geometry, as may be seen, for example, in Dr Whitehead’s Universal Algebra. The definition of complex numbers of order n is obtained by an obvious extension of the definition we have given. We define a complex number of order n as a one-many relation whose domain consists of certain real numbers and whose converse domain consists of the integers from 1 to n.[6] This is what would ordinarily be indicated by the notation (x_1, x_2, x_3, ... x_n), where the suffixes denote correlation with the integers used as suffixes, and the correlation is one-many, not necessarily one-one, because x_r and x_s may be equal when r and s are not equal. The above definition, with a suitable rule of multiplication, will serve all purposes for which complex numbers of higher orders are needed.',
        zh: '在平面几何中不难为复数给出一种几何解释。W. K. [克利福德在其《精密科学的常识》中]{#g-imp-c7-08}曾对这一课题作过妙趣横生的阐述——那是一部极有价值的佳作，只可惜写成于纯粹逻辑定义的重要性尚未被人认清之前。\n\n高阶复数虽然远不如我们方才所定义的普通复数那样得用和重要，但在几何学中仍有一些不容忽视的用途，例如在[怀特海博士的《泛代数论》]{#g-imp-c7-09}中便可见一斑。n 阶复数的定义只需对我们已给出的定义作一显而易见的推广即可得出。我们将一个 n 阶复数定义为一个一对多关系，其定义域由若干实数组成，其逆域则由从 1 到 n 的整数组成[^imp-fn-07-6]。这便是通常用记号 (x₁, x₂, x₃, …, xₙ) 所表示的东西：其中的下标表示同充当下标的各个整数之间的关联，而且这种关联是一对多的，未必是一一的，因为当 r 与 s 不相等时，xᵣ 与 xₛ 完全可能相等。上述定义再配合一条适当的乘法法则，便足以胜任需要高阶复数的一切场合。',
        authorNotes: [
          {
            id: 'imp-fn-07-6',
            original: 'Cf. Principles of Mathematics, §360, p. 379.',
            zh: '参见《数学的原则》第 360 节，第 379 页。',
          },
        ],
        glosses: [
          {
            id: 'g-imp-c7-08',
            anchor: '克利福德在其《精密科学的常识》中',
            content:
              '威廉·金顿·克利福德（William Kingdon Clifford，1845—1879），英国几何学家；遗著《精密科学的常识》（1885 年由卡尔·皮尔逊补成出版）第四章以平面有向线段的旋转与伸缩算子通俗解说复数（韦塞尔—阿尔冈—高斯复平面几何解释），罗素十五岁初读此书大受震撼。',
          },
          {
            id: 'g-imp-c7-09',
            anchor: '怀特海博士的《泛代数论》',
            content:
              '怀特海《泛代数论》（A Treatise on Universal Algebra，1898）系统整合了哈密顿四元数、格拉斯曼外代数（Ausdehnungslehre）等高阶超复数与多元向量体系。',
          },
        ],
      },
      {
        id: 'imp-ch07-p28',
        type: 'paragraph',
        num: '§ 28',
        original:
          'We have now completed our review of those extensions of number which do not involve infinity. The application of number to infinite collections must be our next topic.',
        zh: '至此，我们已经审视完毕不涉及无穷的那些数的扩充。如何将数施用于无穷汇集，便是我们接下来的课题。',
      },
    ],
  },
  {
    id: 'ch08-infinite-cardinal-numbers',
    roman: 'VIII',
    titleOriginal: 'Chapter VIII. Infinite Cardinal Numbers',
    titleZh: '第八章 无穷基数',
    aiModel: 'Gemini-4-Carbon',
    blocks: [
      {
        id: 'imp-ch08-p01',
        type: 'paragraph',
        num: '§ 01',
        original:
          'The definition of cardinal numbers which we gave in Chapter II. was applied in Chapter III. to finite numbers, i.e. to the ordinary natural numbers. To these we gave the name “inductive numbers,” because we found that they are to be defined as numbers which obey mathematical induction starting from 0. But we have not yet considered collections which do not have an inductive number of terms, nor have we inquired whether such collections can be said to have a number at all. This is an ancient problem, which has been solved in our own day, chiefly by Georg Cantor. In the present chapter we shall attempt to explain the theory of transfinite or infinite cardinal numbers as it results from a combination of his discoveries with those of Frege on the logical theory of numbers.',
        zh: '我们在第二章给出的基数定义，已在第三章中应用于有穷数，即普通的自然数。我们曾把这类数命名为「归纳数」，因为我们发现，它们应当定义为服从从 0 出发之数学归纳法的那些数。然而，我们尚未考察过项数并非归纳数的那些汇集，也还没有追问这类汇集究竟能不能说拥有一个数。这是一个古老的难题，直到我们自己的时代才主要借格奥尔格·康托尔之手得到解决。在本章中，我们将尝试解说把康托尔的各项发现同弗雷格关于数的逻辑理论结合起来而得出的超穷基数——亦即无穷基数——理论。',
      },
      {
        id: 'imp-ch08-p02',
        type: 'paragraph',
        num: '§ 02',
        original:
          'It cannot be said to be certain that there are in fact any infinite collections in the world. The assumption that there are is what we call the “axiom of infinity.” Although various ways suggest themselves by which we might hope to prove this axiom, there is reason to fear that they are all fallacious, and that there is no conclusive logical reason for believing it to be true. At the same time, there is certainly no logical reason against infinite collections, and we are therefore justified, in logic, in investigating the hypothesis that there are such collections. The practical form of this hypothesis, for our present purposes, is the assumption that, if n is any inductive number, n is not equal to n+1. Various subtleties arise in identifying this form of our assumption with the form that asserts the existence of infinite collections; but we will leave these out of account until, in a later chapter, we come to consider the axiom of infinity on its own account. For the present we shall merely assume that, if n is an inductive number, n is not equal to n+1. This is involved in Peano’s assumption that no two inductive numbers have the same successor; for, if n=n+1, then n-1 and n have the same successor, namely n. Thus we are assuming nothing that was not involved in Peano’s primitive propositions.',
        zh: '世界上究竟是否确实存在着无穷汇集，对此我们不能说是确定无疑的。假定世上存在无穷汇集，便是我们所说的「**无穷公理**」。尽管人们很容易想到种种途径，希图借以证明这条公理，但我们有理由担心所有那些途径皆属谬误，并没有任何决定性的逻辑理由足以让人相信它必定为真。与此同时，也肯定没有任何逻辑理由足以排斥无穷汇集；因此在逻辑上，我们完全有理由去探究「存在此类汇集」这一假说。就眼下的目的而言，这一假说的实用形式便是假定：若 n 是任意归纳数，则 n 不等于 n + 1。要把这一形式的假定同断定无穷汇集存在的那一形式等同起来，中间还会浮现若干微妙之处；但这些我们暂且按下不表，留待后面的章节专门考察无穷公理本身时再议。目前我们只需假定：若 n 是归纳数，则 n 不等于 n + 1。这一点原本就包含在皮亚诺关于「没有两个归纳数具有相同后继」的假定之中；因为倘若 n = n + 1，那么 n − 1 与 n 就会拥有同一个后继，即 n。可见我们所假定的东西，丝毫没有超出皮亚诺各条初始命题早已包含的范围。',
      },
      {
        id: 'imp-ch08-p03',
        type: 'paragraph',
        num: '§ 03',
        original:
          'Let us now consider the collection of the inductive numbers themselves. This is a perfectly well-defined class. In the first place, a cardinal number is a set of classes which are all similar to each other and are not similar to anything except each other. We then define as the “inductive numbers” those among cardinals which belong to the posterity of 0 with respect to the relation of n to n+1, i.e. those which possess every property possessed by 0 and by the successors of possessors, meaning by the “successor” of n the number n+1. Thus the class of “inductive numbers” is perfectly definite. By our general definition of cardinal numbers, the number of terms in the class of inductive numbers is to be defined as “all those classes that are similar to the class of inductive numbers”—i.e. this set of classes is the number of the inductive numbers according to our definitions.',
        zh: '现在让我们来考察全体归纳数本身所组成的汇集。这是一个定义得极其明确的类。首先，一个基数是由彼此相似、且不与它们之外任何东西相似的一组类所构成的集合。接着，我们把基数当中属于 0 关于 n 对 n + 1 之关系的后裔类的那些数定义为「归纳数」——亦即具备「0 所具有、且凡具有者之后继亦具有」的每一项性质的那些基数，此处所谓 n 的「后继」即指 n + 1。由此可见，「归纳数」所构成的类是完全确定的。依照我们关于基数的一般定义，归纳数之类中的项数应当定义为「与归纳数之类相似的一切类」——也就是说，按照我们的定义，这组类所构成的集合**就是**全体归纳数的数。',
      },
      {
        id: 'imp-ch08-p04',
        type: 'paragraph',
        num: '§ 04',
        original:
          'Now it is easy to see that this number is not one of the inductive numbers. If n is any inductive number, the number of numbers from 0 to n (both included) is n+1; therefore the total number of inductive numbers is greater than n, no matter which of the inductive numbers n may be. If we arrange the inductive numbers in a series in order of magnitude, this series has no last term; but if n is an inductive number, every series whose field has n terms has a last term, as it is easy to prove. Such differences might be multiplied ad lib. Thus the number of inductive numbers is a new number, different from all of them, not possessing all inductive properties. It may happen that 0 has a certain property, and that if n has it so has n+1, and yet that this new number does not have it. The difficulties that so long delayed the theory of infinite numbers were largely due to the fact that some, at least, of the inductive properties were wrongly judged to be such as must belong to all numbers; indeed it was thought that they could not be denied without contradiction. The first step in understanding infinite numbers consists in realising the mistakenness of this view.',
        zh: '现在不难看出，这个数并不是归纳数当中的任何一个。若 n 是任意归纳数，从 0 到 n（首尾均含在内）的数的个数是 n + 1；因此，无论 n 是哪一个归纳数，归纳数的总数都大于 n。倘若把归纳数按大小次序排成一个序列，这个序列没有末项；但若 n 是归纳数，则不难证明，任何一个场中含有 n 项的序列都必定有末项。诸如此类的差异可以随意列举下去。因此，归纳数的数目是一个全新的数，不同于任何一个归纳数，并不具备一切归纳性质。完全可能发生这样的情况：0 具有某项性质，而且只要 n 具有该性质，n + 1 也具有该性质，然而这个新数却并不具有该性质。长期阻滞无穷数理论问世的种种困难，很大程度上正是由于人们误以为归纳性质当中至少有一部分是必然属于一切数的，甚至以为一旦否定它们便会陷入矛盾。理解无穷数的第一步，就在于认清这种看法是错误的。',
      },
      {
        id: 'imp-ch08-p05',
        type: 'paragraph',
        num: '§ 05',
        original:
          'The most noteworthy and astonishing difference between an inductive number and this new number is that this new number is unchanged by adding 1 or subtracting 1 or doubling or halving or any of a number of other operations which we think of as necessarily making a number larger or smaller. The fact of being not altered by the addition of 1 is used by Cantor for the definition of what he calls “transfinite” cardinal numbers; but for various reasons, some of which will appear as we proceed, it is better to define an infinite cardinal number as one which does not possess all inductive properties, i.e. simply as one which is not an inductive number. Nevertheless, the property of being unchanged by the addition of 1 is a very important one, and we must dwell on it for a time.',
        zh: '在归纳数与这个新数之间，最值得注意也最令人惊异的差别在于：给这个新数加 1、减 1、翻倍、折半，或者施行其他许多在我们惯常印象中必定会使一个数变大或变小的运算，这个新数却丝毫不变。加 1 而不改变这一事实，曾被康托尔用来定义他所谓的「超穷」基数；但出于种种理由——其中一部分理由将随着后文的推进而显现——更好的做法是把无穷基数定义为不具备一切归纳性质的基数，亦即径直定义为不是归纳数的基数。尽管如此，加 1 而不改变这一性质依然极为重要，我们必须在此稍作盘桓。',
      },
      {
        id: 'imp-ch08-p06',
        type: 'paragraph',
        num: '§ 06',
        original:
          'To say that a class has a number which is not altered by the addition of 1 is the same thing as to say that, if we take a term x which does not belong to the class, we can find a one-one relation whose domain is the class and whose converse domain is obtained by adding x to the class. For in that case, the class is similar to the sum of itself and the term x, i.e. to a class having one extra term; so that it has the same number as a class with one extra term, so that if n is this number, n=n+1. In this case, we shall also have n=n-1, i.e. there will be one-one relations whose domains consist of the whole class and whose converse domains consist of just one term short of the whole class. It can be shown that the cases in which this happens are the same as the apparently more general cases in which some part (short of the whole) can be put into one-one relation with the whole. When this can be done, the correlator by which it is done may be said to “reflect” the whole class into a part of itself; for this reason, such classes will be called “reflexive.” Thus:\n\nA “reflexive” class is one which is similar to a proper part of itself. (A “proper part” is a part short of the whole.)\n\nA “reflexive” cardinal number is the cardinal number of a reflexive class.\n\nWe have now to consider this property of reflexiveness.',
        zh: '说一个类所具有的数不因加 1 而改变，就等于说：倘若任取一个不属于该类的项 x，我们都能够找到一个一一关系，以该类为定义域，并以把 x 添入该类所得的新类为逆域。因为在这种情况下，该类便与它自身同项 x 的和——亦即与一个多出一项的类——相似；因而它与一个多出一项的类具有相同的数，使得若以 n 表示这个数，便有 n = n + 1。在同一情形下，我们也同样会有 n = n − 1，也就是说，必存在以其定义域为整个类、而以其逆域为恰好比整个类少一项之子类的一一关系。可以证明，发生这种情形的场合，同表面看来似乎更为一般的另一种场合——即某个（并非全体的）部分能够与全体建立起一一关系的场合——是完全一致的。当能够做到这一点时，借以做到这一点的关联子便可以说把整个类「反射」进了它自身的一部分；出于这一缘由，这样的类将[称为「反射类」]{#g-imp-c8-01}。于是我们有：\n\n**「反射」类是与自身某个真部分相似的类。**（「真部分」即并非全体的部分。）\n\n**「反射」基数是反射类的基数。**\n\n现在我们就来考察这种反射性。',
        glosses: [
          {
            id: 'g-imp-c8-01',
            anchor: '称为「反射类」',
            content:
              '英文 reflexive class（旧译亦作「反身类」）。无穷集合可与自身真子集一一对应的现象，早见于伽利略《关于两门新科学的对话》（1638）对正整数与平方数的比较及波尔查诺《无穷悖论》（1851）；戴德金在《数是什么且应当是什么？》（1888）第 64 节正式以「相似于自身真部分」作为无穷系统的定义（现代集合论通称「戴德金无穷集」）。罗素鉴于在不假定选择公理时无法证明它与「非归纳类」等价，特取地图投影与镜面「反射」（reflexion）之义另立此名；须注意勿与第二章中关系对自身成立的「自反关系」（reflexive relation）相混。',
          },
        ],
      },
      {
        id: 'imp-ch08-p07',
        type: 'paragraph',
        num: '§ 07',
        original:
          'One of the most striking instances of a “reflexion” is Royce’s illustration of the map: he imagines it decided to make a map of England upon a part of the surface of England. A map, if it is accurate, has a perfect one-one correspondence with its original; thus our map, which is part, is in one-one relation with the whole, and must contain the same number of points as the whole, which must therefore be a reflexive number. Royce is interested in the fact that the map, if it is correct, must contain a map of the map, which must in turn contain a map of the map of the map, and so on ad infinitum. This point is interesting, but need not occupy us at this moment. In fact, we shall do well to pass from picturesque illustrations to such as are more completely definite, and for this purpose we cannot do better than consider the number-series itself.',
        zh: '「反射」最引人入胜的实例之一，是[罗伊斯关于地图的例证]{#g-imp-c8-02}：他设想人们决定在英格兰地表的一部分上绘制一幅英格兰地图。一幅地图倘若精确无误，便与它的原物具有完备的一一对应；于是，我们这幅仅占一部分的地图便与整体处于一一关系之中，必定包含与整体同样多的点，而那个点数因此必定是一个反射数。罗伊斯所感兴趣的是这样一个事实：这幅地图倘若准确无误，就必定包含一幅该地图本身的地图，而图中之图又必定包含一幅图中之图的地图，如此以至无穷。这一点诚然饶有趣味，但眼下无须占用我们的篇幅。事实上，我们最好从生动的比喻转向完全精确的实例；为此，莫如直接考察数序列本身。',
        glosses: [
          {
            id: 'g-imp-c8-02',
            anchor: '罗伊斯关于地图的例证',
            content:
              '乔赛亚·罗伊斯（Josiah Royce，1855—1916），美国哈佛大学绝对唯心论哲学家。他在代表作《世界与个体》第一卷（1899）附录《一与多》中构想在英格兰领土上实地绘制一幅纤毫不爽的英格兰全境地图，借图中之图无穷递归产生的自表象系统，反驳布拉德雷以无穷倒退否定关系实在性的论证。',
          },
        ],
      },
      {
        id: 'imp-ch08-p08',
        type: 'paragraph',
        num: '§ 08',
        original:
          'The relation of n to n+1, confined to inductive numbers, is one-one, has the whole of the inductive numbers for its domain, and all except 0 for its converse domain. Thus the whole class of inductive numbers is similar to what the same class becomes when we omit 0. Consequently it is a “reflexive” class according to the definition, and the number of its terms is a “reflexive” number. Again, the relation of n to 2n, confined to inductive numbers, is one-one, has the whole of the inductive numbers for its domain, and the even inductive numbers alone for its converse domain. Hence the total number of inductive numbers is the same as the number of even inductive numbers. This property was used by Leibniz (and many others) as a proof that infinite numbers are impossible; it was thought self-contradictory that “the part should be equal to the whole.” But this is one of those phrases that depend for their plausibility upon an unperceived vagueness: the word “equal” has many meanings, but if it is taken to mean what we have called “similar,” there is no contradiction, since an infinite collection can perfectly well have parts similar to itself. Those who regard this as impossible have, unconsciously as a rule, attributed to numbers in general properties which can only be proved by mathematical induction, and which only their familiarity makes us regard, mistakenly, as true beyond the region of the finite.',
        zh: '限定在归纳数之内的 n 对 n + 1 的关系是一一关系，以全体归纳数为定义域，并以除 0 以外的全部归纳数为逆域。因此，整个归纳数之类与同一个类删去 0 之后所得的类相似。依照定义，它便是一个「反射」类，其项数则是一个「反射」数。同理，限定在归纳数之内的 n 对 2n 的关系也是一一关系，以全体归纳数为定义域，而仅以偶数归纳数为逆域。由此可见，归纳数的总数与偶数归纳数的数目相同。[莱布尼茨（以及许多其他人）曾利用这一性质来证明无穷数是不可能的]{#g-imp-c8-03}；当时人们认为「部分等于整体」是自相矛盾的。然而，这恰恰是那种靠未被察觉的含混性才显得言之成理的说法：「等于」一词有许多种含义，但倘若将它理解为意指我们所谓的「相似」，那就毫无矛盾可言，因为一个无穷汇集完全可以拥有与自身相似的部分。认为此事不可能的人，通常是在不知不觉间，把唯有靠数学归纳法才能证明的性质归诸一般意义上的数了——仅仅因为对这些性质太过熟悉，才使我们误以为它们在有穷范围之外也同样成立。',
        glosses: [
          {
            id: 'g-imp-c8-03',
            anchor: '莱布尼茨（以及许多其他人）曾利用这一性质来证明无穷数是不可能的',
            content:
              '莱布尼茨在《人类理智新论》（1704，第二卷第十七章）及致约翰·贝努利书信中指出：每一整数皆有其双倍的偶数与之逐一配对，若承认全体整数构成一个确定的「无穷数」，则偶数之数便等于全体整数之数，违背欧几里得公理「整体大于部分」；他遂据此判定「一切数之最大数」含内在矛盾，只承认不可总括为单一之数的同步杂多。',
          },
        ],
      },
      {
        id: 'imp-ch08-p09',
        type: 'paragraph',
        num: '§ 09',
        original:
          'Whenever we can “reflect” a class into a part of itself, the same relation will necessarily reflect that part into a smaller part, and so on ad infinitum. For example, we can reflect, as we have just seen, all the inductive numbers into the even numbers; we can, by the same relation (that of n to 2n) reflect the even numbers into the multiples of 4, these into the multiples of 8, and so on. This is an abstract analogue to Royce’s problem of the map. The even numbers are a “map” of all the inductive numbers; the multiples of 4 are a map of the map; the multiples of 8 are a map of the map of the map; and so on. If we had applied the same process to the relation of n to n+1, our “map” would have consisted of all the inductive numbers except 0; the map of the map would have consisted of all from 2 onward, the map of the map of the map of all from 3 onward; and so on. The chief use of such illustrations is in order to become familiar with the idea of reflexive classes, so that apparently paradoxical arithmetical propositions can be readily translated into the language of reflexions and classes, in which the air of paradox is much less.',
        zh: '每当我们能够把一个类「反射」进它自身的一部分时，同一个关系也必然会把那一部分反射进更小的一部分，如此以至无穷。举例来说，正如我们刚才所见，我们可以把全体归纳数反射进偶数之中；凭借同一个关系（即 n 对 2n 的关系），我们又可以把偶数反射进 4 的倍数之中，把 4 的倍数反射进 8 的倍数之中，依此类推。这正是罗伊斯地图问题的抽象对应物。偶数是全体归纳数的一幅「地图」；4 的倍数是这幅地图的地图；8 的倍数则是地图之地图的地图；依此类推。倘若把同一过程施用于 n 对 n + 1 的关系，我们的「地图」便将由除 0 以外的全部归纳数组成；地图的地图将由从 2 往后的全部归纳数组成，地图之地图的地图则由从 3 往后的全部归纳数组成；依此类推。这类例证的主要用处，在于使我们熟习反射类的观念，以便一旦遇到表面看来近乎悖论的算术命题，便能随时将其翻译成反射与类的语言——在后一种语言里，悖论的气息要淡薄得多。',
      },
      {
        id: 'imp-ch08-p10',
        type: 'paragraph',
        num: '§ 10',
        original:
          'It will be useful to give a definition of the number which is that of the inductive cardinals. For this purpose we will first define the kind of series exemplified by the inductive cardinals in order of magnitude. The kind of series which is called a “progression” has already been considered in Chapter I. It is a series which can be generated by a relation of consecutiveness: every member of the series is to have a successor, but there is to be just one which has no predecessor, and every member of the series is to be in the posterity of this term with respect to the relation “immediate predecessor.” These characteristics may be summed up in the following definition:—[1]\n\nA “progression” is a one-one relation such that there is just one term belonging to the domain but not to the converse domain, and the domain is identical with the posterity of this one term.',
        zh: '为全体归纳基数所具有的那个数给出一个定义，将会大有用处。为此，我们先来定义由按大小次序排列的归纳基数所例示的那种序列。被称为「递进序列」的那种序列，我们在第一章中已经考察过了。它是一种可以由相继关系生成的序列：序列的每一个成员都有一个后继，但恰好只有一个成员没有前驱，而且序列的每一个成员都处于这唯一成员关于「直接前驱」关系的后裔类之中。这几项特征可以归结为如下定义[^imp-fn-08-1]：\n\n**「递进序列」是这样一个一一关系：恰好只有一项属于其定义域而不属于其逆域，且其定义域与这唯一一项的后裔类完全同一。**',
        authorNotes: [
          {
            id: 'imp-fn-08-1',
            original: 'Cf. Principia Mathematica, vol. ii. *123.',
            zh: '参见《数学原理》第二卷第 123 节。',
          },
        ],
      },
      {
        id: 'imp-ch08-p11',
        type: 'paragraph',
        num: '§ 11',
        original:
          'It is easy to see that a progression, so defined, satisfies Peano’s five axioms. The term belonging to the domain but not to the converse domain will be what he calls “0”; the term to which a term has the one-one relation will be the “successor” of the term; and the domain of the one-one relation will be what he calls “number.” Taking his five axioms in turn, we have the following translations:—\n\n(1) “0 is a number” becomes: “The member of the domain which is not a member of the converse domain is a member of the domain.” This is equivalent to the existence of such a member, which is given in our definition. We will call this member “the first term.”\n\n(2) “The successor of any number is a number” becomes: “The term to which a given member of the domain has the relation in question is again a member of the domain.” This is proved as follows: By the definition, every member of the domain is a member of the posterity of the first term; hence the successor of a member of the domain must be a member of the posterity of the first term (because the posterity of a term always contains its own successors, by the general definition of posterity), and therefore a member of the domain, because by the definition the posterity of the first term is the same as the domain.\n\n(3) “No two numbers have the same successor.” This is only to say that the relation is one-many, which it is by definition (being one-one).\n\n(4) “0 is not the successor of any number” becomes: “The first term is not a member of the converse domain,” which is again an immediate result of the definition.\n\n(5) This is mathematical induction, and becomes: “Every member of the domain belongs to the posterity of the first term,” which was part of our definition.',
        zh: '不难看出，如此定义的递进序列完全满足皮亚诺的五条公理。属于定义域而不属于逆域的那一项，便是他所谓的「0」；某一项对之具有该一一关系的那一项，便是该项的「后继」；而该一一关系的定义域，则是他所谓的「数」。依次取他的五条公理，我们便得到如下对译：\n\n（1）「0 是一个数」变为：「定义域中不属于逆域的那个成员是定义域的一个成员。」这等价于存在这样一个成员，而我们的定义已直接给出了这一点。我们将把这个成员称为「首项」。\n\n（2）「任何数的后继都是一个数」变为：「定义域中一给定成员对之具有所论关系的那一项，依然是定义域的一个成员。」其证明如下：按定义，定义域的每一个成员都是首项之后裔类的成员；因此，定义域中任一成员的后继必定也是首项之后裔类的成员（因为依照后裔类的一般定义，一项的后裔类总是包含其自身成员的后继），从而也就是定义域的成员，因为按定义，首项的后裔类与定义域是同一个类。\n\n（3）「没有两个数具有相同的后继。」这无非是说该关系是一对多关系，而按定义它本就是如此（因为它是「一一」关系）。\n\n（4）「0 不是任何数的后继」变为：「首项不是逆域的成员」，这同样是定义的直接结果。\n\n（5）这一条即数学归纳法，它变为：「定义域的每一个成员都属于首项的后裔类」，而这本来就是我们定义的组成部分。',
      },
      {
        id: 'imp-ch08-p12',
        type: 'paragraph',
        num: '§ 12',
        original:
          'Thus progressions as we have defined them have the five formal properties from which Peano deduces arithmetic. It is easy to show that two progressions are “similar” in the sense defined for similarity of relations in Chapter VI. We can, of course, derive a relation which is serial from the one-one relation by which we define a progression: the method used is that explained in Chapter IV., and the relation is that of a term to a member of its proper posterity with respect to the original one-one relation.\n\nTwo transitive asymmetrical relations which generate progressions are similar, for the same reasons for which the corresponding one-one relations are similar. The class of all such transitive generators of progressions is a “serial number” in the sense of Chapter VI.; it is in fact the smallest of infinite serial numbers, the number to which Cantor has given the name ω, by which he has made it famous.',
        zh: '由此可见，按我们上述方式定义的递进序列，具备皮亚诺据以演绎出算术的那五项形式性质。按照第六章为关系的相似性所规定的意义，很容易证明任意两个递进序列都是「相似的」。当然，我们也可以从用以定义递进序列的那个一一关系导出一个序列关系：所用的方法已在第四章中解释过，所得的关系就是任一项对其关于原一一关系的真后裔类中任一成员的关系。\n\n生成递进序列的两个传递非对称关系彼此相似，其理由同相应的一一关系彼此相似完全相同。一切此类递进序列的传递生成关系所构成的类，便是第六章意义上的一个「序列数」；事实上，它是最小的无穷序列数，正是[康托尔赋予它 ω 这一名称]{#g-imp-c8-04}并使之闻名遐迩的那个数。',
        glosses: [
          {
            id: 'g-imp-c8-04',
            anchor: '康托尔赋予它 ω 这一名称',
            content:
              '希腊字母表末位字母 ω（omega），由康托尔在《一般集合论基础》（1883）中正式引入（此前在 1880 年论文中曾暂记作 ∞），专指自然数按大小排列而成的良序集之序数，标志着紧接在全体有穷数 0, 1, 2, … 之后的首个超穷序数。',
          },
        ],
      },
      {
        id: 'imp-ch08-p13',
        type: 'paragraph',
        num: '§ 13',
        original:
          'But we are concerned, for the moment, with cardinal numbers. Since two progressions are similar relations, it follows that their domains (or their fields, which are the same as their domains) are similar classes. The domains of progressions form a cardinal number, since every class which is similar to the domain of a progression is easily shown to be itself the domain of a progression. This cardinal number is the smallest of the infinite cardinal numbers; it is the one to which Cantor has appropriated the Hebrew Aleph with the suffix 0, to distinguish it from larger infinite cardinals, which have other suffixes. Thus the name of the smallest of infinite cardinals is ℵ_0.',
        zh: '不过眼下我们关注的是基数。既然任意两个递进序列都是相似的关系，由此便可推出它们的定义域（或者它们的场，此处场与定义域完全同一）也是相似的类。一切递进序列的定义域构成一个基数，因为不难证明，凡是与某个递进序列之定义域相似的类，其自身必定也是某个递进序列的定义域。这个基数是无穷基数中最小的一个；为了将它同带其他下标的更大无穷基数区分开来，[康托尔专门为它选用了带下标 0 的希伯来字母阿列夫]{#g-imp-c8-05}。因此，最小无穷基数的名称便是 **ℵ₀**。',
        glosses: [
          {
            id: 'g-imp-c8-05',
            anchor: '康托尔专门为它选用了带下标 0 的希伯来字母阿列夫',
            content:
              '希伯来字母表首字母 ℵ（Aleph），由康托尔在《超穷集合论基础贡献》第一篇（1895）中启用。康托尔认为希腊与拉丁字母已在日常数学中耗尽，遂选用希伯来首字母配以序数下标（ℵ₀, ℵ₁, ℵ₂, …）专指一切良序无穷集的超穷基数（势），其中 ℵ₀（读作「阿列夫零」）即全体可数无穷集的基数。',
          },
        ],
      },
      {
        id: 'imp-ch08-p14',
        type: 'paragraph',
        num: '§ 14',
        original:
          'To say that a class has ℵ_0 terms is the same thing as to say that it is a member of ℵ_0, and this is the same thing as to say that the members of the class can be arranged in a progression. It is obvious that any progression remains a progression if we omit a finite number of terms from it, or every other term, or all except every tenth term or every hundredth term. These methods of thinning out a progression do not make it cease to be a progression, and therefore do not diminish the number of its terms, which remains ℵ_0. In fact, any selection from a progression is a progression if it has no last term, however sparsely it may be distributed. Take (say) inductive numbers of the form n^n, or n^{n^n}. Such numbers grow very rare in the higher parts of the number series, and yet there are just as many of them as there are inductive numbers altogether, namely, ℵ_0.',
        zh: '说一个类有 ℵ₀ 项，就等于说它是 ℵ₀ 的一个成员，也就等于说该类的各个成员可以排成一个递进序列。显而易见，从任何一个递进序列中删去有穷多项，或者每隔一项删去一项，或者每隔十项乃至每隔一百项才保留一项，它依然是一个递进序列。这些把递进序列抽稀的做法，并不会使它不再成为递进序列，因此也丝毫不会减少它的项数——其项数依然是 ℵ₀。事实上，从递进序列中抽出的任何子类，只要没有末项，无论分布得多么稀疏，本身依然是一个递进序列。不妨取形如 n^n 或 n^(n^n) 的归纳数为例。在数序列的高段，这类数变得极其稀少，然而它们的总个数却同全体归纳数的总个数分毫不差，依然是 ℵ₀。',
      },
      {
        id: 'imp-ch08-p15',
        type: 'paragraph',
        num: '§ 15',
        original:
          'Conversely, we can add terms to the inductive numbers without increasing their number. Take, for example, ratios. One might be inclined to think that there must be many more ratios than integers, since ratios whose denominator is 1 correspond to the integers, and seem to be only an infinitesimal proportion of ratios. But in actual fact the number of ratios (or fractions) is exactly the same as the number of inductive numbers, namely, ℵ_0. This is easily seen by arranging ratios in a series on the following plan: If the sum of numerator and denominator in one is less than in the other, put the one before the other; if the sum is equal in the two, put first the one with the smaller numerator. This gives us the series\n\n    1, 1/2, 2, 1/3, 3, 1/4, 2/3, 3/2, 4, 1/5, ...\n\nThis series is a progression, and all ratios occur in it sooner or later. Hence we can arrange all ratios in a progression, and their number is therefore ℵ_0.',
        zh: '反过来，我们也可以往归纳数中增添新项，而不增加它们的数目。不妨以比数为例。人们或许很容易以为，比数必定比整数多得多，因为分母为 1 的比数与整数一一对应，而在全体比数中似乎只占微乎其微的一小部分。然而事实上，全体比数（或分数）的数目与全体归纳数的数目完全相等，同为 ℵ₀。只需按如下方案将比数排成一个序列，这一点便一望而知：若一个比数的分子与分母之和小于另一个比数的分子与分母之和，就把前者排在后者之前；若二者的分子与分母之和相等，就把分子较小的那个排在前面。这就给了我们如下序列：\n\n1, 1/2, 2, 1/3, 3, 1/4, 2/3, 3/2, 4, 1/5, …\n\n这个序列是一个递进序列，而一切比数迟早都会在其中出现。因此，我们可以把全体比数排成一个递进序列，它们的数目因而也就是 ℵ₀。',
      },
      {
        id: 'imp-ch08-p16',
        type: 'paragraph',
        num: '§ 16',
        original:
          'It is not the case, however, that all infinite collections have ℵ_0 terms. The number of real numbers, for example, is greater than ℵ_0; it is, in fact, 2^{ℵ_0}, and it is not hard to prove that 2^n is greater than n even when n is infinite. The easiest way of proving this is to prove, first, that if a class has n members, it contains 2^n sub-classes—in other words, that there are 2^n ways of selecting some of its members (including the extreme cases where we select all or none); and secondly, that the number of sub-classes contained in a class is always greater than the number of members of the class. Of these two propositions, the first is familiar in the case of finite numbers, and is not hard to extend to infinite numbers. The proof of the second is so simple and so instructive that we shall give it:',
        zh: '然而，并非一切无穷汇集都只有 ℵ₀ 项。举例来说，全体实数的数目便大于 ℵ₀；事实上它是 2^ℵ₀，而且不难证明，即便当 n 为无穷时，2^n 也依然大于 n。证明这一点最简便的途径是：第一步先证明，若一个类有 n 个成员，它便包含 2^n 个子类——换言之，从中选取若干成员的方式共有 2^n 种（包括全选与一个也不选这两种极端情形）；第二步再证明，一个类所包含的子类数目恒大于该类的成员数目。在这两条命题中，第一条在有穷数的情形下为人熟知，也不难推广到无穷数。第二条命题的证明既简明又极富启发性，我们在此不妨将它完整写出：',
      },
      {
        id: 'imp-ch08-p17',
        type: 'paragraph',
        num: '§ 17',
        original:
          'In the first place, it is clear that the number of sub-classes of a given class (say α) is at least as great as the number of members, since each member constitutes a sub-class, and we thus have a correlation of all the members with some of the sub-classes. Hence it follows that, if the number of sub-classes is not equal to the number of members, it must be greater. Now it is easy to prove that the number is not equal, by showing that, given any one-one relation whose domain is the members and whose converse domain is contained among the set of sub-classes, there must be at least one sub-class not belonging to the converse domain. The proof is as follows:[2] When a one-one correlation R is established between all the members of α and some of the sub-classes, it may happen that a given member x is correlated with a sub-class of which it is a member; or, again, it may happen that x is correlated with a sub-class of which it is not a member. Let us form the whole class, β say, of those members x which are correlated with sub-classes of which they are not members. This is a sub-class of α, and it is not correlated with any member of α. For, taking first the members of β, each of them is (by the definition of β) correlated with some sub-class of which it is not a member, and is therefore not correlated with β. Taking next the terms which are not members of β, each of them (by the definition of β) is correlated with some sub-class of which it is a member, and therefore again is not correlated with β. Thus no member of α is correlated with β. Since R was any one-one correlation of all members with some sub-classes, it follows that there is no correlation of all members with all sub-classes. It does not matter to the proof if β has no members: all that happens in that case is that the sub-class which is shown to be omitted is the null-class. Hence in any case the number of sub-classes is not equal to the number of members, and therefore, by what was said earlier, it is greater. Combining this with the proposition that, if n is the number of members, 2^n is the number of sub-classes, we have the theorem that 2^n is always greater than n, even when n is infinite.',
        zh: '首先显而易见的是，一个给定类（不妨设为 α）的子类数目至少与它的成员数目一样大，因为每一个成员各自单独构成一个单元子类，从而使全体成员与一部分子类建立了一一关联。由此可见，倘若子类的数目不等于成员的数目，就必定大于成员的数目。而要证明二者不相等则轻而易举：只需表明，给定任何一个以全体成员为定义域、而其逆域包含在全体子类集合之中的一一关系，必定至少存在一个子类不属于该逆域。[证明如下]{#g-imp-c8-06}[^imp-fn-08-2]：当在 α 的全体成员与一部分子类之间建立起某个一一关联 R 时，对于某一给定成员 x，可能出现 x 与一个以它为成员的子类相关联的情形；也可能出现 x 与一个不以它为成员的子类相关联的情形。现在让我们把所有「与不以自身为成员之子类相关联」的那些成员 x 汇集起来，组成一个完整的类，不妨称之为 β。这个 β 是 α 的一个子类，而它却不与 α 的任何成员相关联。因为，先看 β 的各个成员：按照 β 的定义，其中每一个成员所关联的都是某个不以它为成员的子类，因而绝不会与 β 相关联。再看并非 β 之成员的那些项：按照 β 的定义，其中每一项所关联的都是某个以它为成员的子类，因而同样不会与 β 相关联。由此可见，α 中没有任何成员与 β 相关联。既然 R 是全体成员与部分子类之间的任意一一关联，便可推出根本不存在全体成员与全体子类之间的一一关联。即便 β 没有任何成员，对这一证明也毫无妨碍：在那种情况下，被证明漏掉的那个子类无非就是空类而已。因此，无论如何，子类的数目都不等于成员的数目；根据前文所言，它必定大于成员的数目。将这一结果与「若成员数为 n，则子类数为 2^n」这条命题结合起来，我们便得到了如下定理：**即便当 n 为无穷时，2^n 也恒大于 n。**',
        authorNotes: [
          {
            id: 'imp-fn-08-2',
            original:
              'This proof is taken from Cantor, with some simplifications: see Jahresbericht der Deutschen Mathematiker-Vereinigung, i. (1892), p. 77.',
            zh: '这一证明取自康托尔，并略作简化：参见《德国数学家联合会年报》第一卷（1892 年），第 77 页。',
          },
        ],
        glosses: [
          {
            id: 'g-imp-c8-06',
            anchor: '证明如下',
            content:
              '即现代集合论中的「康托尔定理」（幂集基数恒严格大于原集基数）。康托尔在原注所引论文《论集合论的一个初等问题》（1891 年宣读、1892 年刊行）中首创「对角线法」：先证给定集合上全体二值函数的基数严格大于该集合本身，由此导出任意超穷基数之上皆有更大的超穷基数。罗素此处将二值函数改写为子类 β = {x ∈ α : x ∉ R(x)}，正是这一对角线构造直接启发他在 1901 年省察包罗万象之类时发现了著名的自指悖论。',
          },
        ],
      },
      {
        id: 'imp-ch08-p18',
        type: 'paragraph',
        num: '§ 18',
        original:
          'It follows from this proposition that there is no maximum to the infinite cardinal numbers. However great an infinite number n may be, 2^n will be still greater. The arithmetic of infinite numbers is somewhat surprising until one becomes accustomed to it. We have, for example,\n\n    ℵ_0 + 1 = ℵ_0,\n    ℵ_0 + n = ℵ_0, where n is any inductive number,\n    ℵ_0^2 = ℵ_0.\n\n    (This follows from the case of the ratios, for, since a ratio is determined by a pair of inductive numbers, it is easy to see that the number of ratios is the square of the number of inductive numbers, i.e. it is ℵ_0^2; but we saw that it is also ℵ_0.)\n\n    ℵ_0^n = ℵ_0, where n is any inductive number.\n    (This follows from ℵ_0^2 = ℵ_0 by induction; for if ℵ_0^n = ℵ_0,\n    then ℵ_0^{n+1} = ℵ_0^2 = ℵ_0.)\n    But 2^{ℵ_0} > ℵ_0.\n\nIn fact, as we shall see later, 2^{ℵ_0} is a very important number, namely, the number of terms in a series which has “continuity” in the sense in which this word is used by Cantor. Assuming space and time to be continuous in this sense (as we commonly do in analytical geometry and kinematics), this will be the number of points in space or of instants in time; it will also be the number of points in any finite portion of space, whether line, area, or volume. After ℵ_0, 2^{ℵ_0} is the most important and interesting of infinite cardinal numbers.',
        zh: '由这条命题可以推出，无穷基数不存在最大者。无论一个无穷数 n 有多大，2^n 都会比它更大。在习惯之前，无穷数的算术多少有些出人意表。举例来说，我们有：\n\nℵ₀ + 1 = ℵ₀，\n\nℵ₀ + n = ℵ₀（其中 n 为任意归纳数），\n\nℵ₀² = ℵ₀。\n\n（这可由比数的情形推出：因为一个比数由一对归纳数确定，不难看出比数的数目是归纳数数目的平方，即 ℵ₀²；而我们方才已看到它同样是 ℵ₀。）\n\nℵ₀^n = ℵ₀（其中 n 为任意归纳数）。\n\n（这可由 ℵ₀² = ℵ₀ 借归纳法推出：因为若 ℵ₀^n = ℵ₀，则 ℵ₀^(n+1) = ℵ₀² = ℵ₀。）\n\n**然而 2^ℵ₀ > ℵ₀。**\n\n事实上，正如我们后文将要看到的那样，2^ℵ₀ 是一个极其重要的数，即在康托尔使用「连续性」一词的意义上具有「连续性」的序列中的项数。假定空间与时间在这一意义上是连续的（正如我们在解析几何与运动学中通常所假定的那样），这个数就将是整个空间中点的数目，或整个时间中瞬间的数目；它同时也将是空间任何有穷部分——无论是一段线、一片面积还是一块体积——中点的数目。在无穷基数当中，2^ℵ₀ 是仅次于 ℵ₀ 的最重要也最富兴味的一个数。',
      },
      {
        id: 'imp-ch08-p19',
        type: 'paragraph',
        num: '§ 19',
        original:
          'Although addition and multiplication are always possible with infinite cardinals, subtraction and division no longer give definite results, and cannot therefore be employed as they are employed in elementary arithmetic. Take subtraction to begin with: so long as the number subtracted is finite, all goes well; if the other number is reflexive, it remains unchanged. Thus ℵ_0 - n=ℵ_0, if n is finite; so far, subtraction gives a perfectly definite result. But it is otherwise when we subtract ℵ_0 from itself; we may then get any result, from 0 up to ℵ_0. This is easily seen by examples. From the inductive numbers, take away the following collections of ℵ_0 terms:—\n\n(1) All the inductive numbers—remainder, zero.\n\n(2) All the inductive numbers from n onwards—remainder, the numbers from 0 to n-1, numbering n terms in all.\n\n(3) All the odd numbers—remainder, all the even numbers, numbering ℵ_0 terms.\n\nAll these are different ways of subtracting ℵ_0 from ℵ_0, and all give different results.\n\nAs regards division, very similar results follow from the fact that ℵ_0 is unchanged when multiplied by 2 or 3 or any finite number n or by ℵ_0. It follows that ℵ_0 divided by ℵ_0 may have any value from 1 up to ℵ_0.\n\nFrom the ambiguity of subtraction and division it results that negative numbers and ratios cannot be extended to infinite numbers. Addition, multiplication, and exponentiation proceed quite satisfactorily, but the inverse operations—subtraction, division, and extraction of roots—are ambiguous, and the notions that depend upon them fail when infinite numbers are concerned.',
        zh: '尽管对无穷基数永远可以施行加法与乘法，减法与除法却不再给出确定的结果，因此不能再像在初等算术中那样加以运用。先看减法：只要被减去的数是有穷的，一切都相安无事；只要另一个数是反射数，它便保持不变。因此，若 n 有穷，则 ℵ₀ − n = ℵ₀；到此为止，减法依然给出完全确定的结果。可一旦从 ℵ₀ 中减去它自身，情形就大不相同了；此时我们可能得到从 0 一直到 ℵ₀ 的任何结果。举几个例子便一望而知。从全体归纳数中分别拿走如下几个含 ℵ₀ 项的汇集：\n\n（1）拿走全体归纳数——余数为零。\n\n（2）拿走从 n 往后的全部归纳数——余数为从 0 到 n − 1 的各数，共计 n 项。\n\n（3）拿走全体奇数——余数为全体偶数，共计 ℵ₀ 项。\n\n以上全都是从 ℵ₀ 中减去 ℵ₀ 的不同方式，而得出的结果却各不相同。\n\n至于除法，由于 ℵ₀ 乘以 2、乘以 3、乘以任何有穷数 n 乃至乘以 ℵ₀ 本身都保持不变，由此便得出极为相似的结果：ℵ₀ 除以 ℵ₀ 可以取从 1 一直到 ℵ₀ 的任何值。\n\n减法与除法的这种歧义性导致负数与比数无法推广到无穷数之上。加法、乘法与幂运算推进得十分圆满，但它们的逆运算——减法、除法与开方——却带有歧义，凡依赖于这些逆运算的概念在涉及无穷数时便一概失效了。',
      },
      {
        id: 'imp-ch08-p20',
        type: 'paragraph',
        num: '§ 20',
        original:
          'The characteristic by which we defined finitude was mathematical induction, i.e. we defined a number as finite when it obeys mathematical induction starting from 0, and a class as finite when its number is finite. This definition yields the sort of result that a definition ought to yield, namely, that the finite numbers are those that occur in the ordinary number-series 0, 1, 2, 3, ... But in the present chapter, the infinite numbers we have discussed have not merely been non-inductive: they have also been reflexive. Cantor used reflexiveness as the definition of the infinite, and believes that it is equivalent to non-inductiveness; that is to say, he believes that every class and every cardinal is either inductive or reflexive. This may be true, and may very possibly be capable of proof; but the proofs hitherto offered by Cantor and others (including the present author in former days) are fallacious, for reasons which will be explained when we come to consider the “multiplicative axiom.” At present, it is not known whether there are classes and cardinals which are neither reflexive nor inductive. If n were such a cardinal, we should not have n=n+1, but n would not be one of the “natural numbers,” and would be lacking in some of the inductive properties. All known infinite classes and cardinals are reflexive; but for the present it is well to preserve an open mind as to whether there are instances, hitherto unknown, of classes and cardinals which are neither reflexive nor inductive. Meanwhile, we adopt the following definitions:—\n\nA finite class or cardinal is one which is inductive.\n\nAn infinite class or cardinal is one which is not inductive. All reflexive classes and cardinals are infinite; but it is not known at present whether all infinite classes and cardinals are reflexive. We shall return to this subject in Chapter XII.',
        zh: '我们借以定义有穷性的特征是数学归纳法，也就是说，我们将服从从 0 出发之数学归纳法的数定义为有穷数，并将项数有穷的类定义为有穷类。这项定义恰好给出了一个良好定义理应给出的结果，即有穷数就是出现在普通数序列 0, 1, 2, 3, … 中的那些数。然而在本章中，我们所讨论的无穷数不仅是非归纳的，同时也是反射的。康托尔曾用反射性作为无穷的定义，并且相信它与非归纳性等价；也就是说，他相信每一个类、每一个基数不是归纳的便是反射的。这或许是真的，甚至颇有可能得到证明；但迄今为止由康托尔及其他人（包括本书作者早年）所提出的证明却皆属谬误，其缘由待我们后文考察「乘法公理」时再行解说。就目前所知，人们尚不清楚世上是否存在既非反射亦非归纳的类与基数。假定 n 是这样一个基数，我们将不会有 n = n + 1，但 n 却不属于「自然数」之列，并且会缺乏某些归纳性质。一切已知的无穷类与无穷基数都是反射的；但眼下最好还是保持开放的心态，不去武断裁决是否存在迄今未知的、既非反射亦非归纳的类与基数。在此期间，我们采纳如下定义：\n\n**有穷类或有穷基数，是归纳的类或基数。**\n\n**无穷类或无穷基数，是非归纳的类或基数。**一切反射类与反射基数都是无穷的；但目前尚不知道是否一切无穷类与无穷基数都是反射的。我们将在第十二章重返这一课题。',
      },
    ],
  },
  {
    id: 'ch09-infinite-series-and-ordinals',
    roman: 'IX',
    titleOriginal: 'Chapter IX. Infinite Series and Ordinals',
    titleZh: '第九章 无穷序列与序数',
    aiModel: 'Gemini-4-Carbon',
    blocks: [
      {
        id: 'imp-ch09-p01',
        type: 'paragraph',
        num: '§ 01',
        original:
          'An “infinite series” may be defined as a series of which the field is an infinite class. We have already had occasion to consider one kind of infinite series, namely, progressions. In this chapter we shall consider the subject more generally.',
        zh: '「无穷序列」可以定义为其场为无穷类的序列。此前我们已经有机会考察过一种无穷序列，即递进序列。在本章中，我们将更一般地考察这一课题。',
      },
      {
        id: 'imp-ch09-p02',
        type: 'paragraph',
        num: '§ 02',
        original:
          'The most noteworthy characteristic of an infinite series is that its serial number can be altered by merely re-arranging its terms. In this respect there is a certain oppositeness between cardinal and serial numbers. It is possible to keep the cardinal number of a reflexive class unchanged in spite of adding terms to it; on the other hand, it is possible to change the serial number of a series without adding or taking away any terms, by mere re-arrangement. At the same time, in the case of any infinite series it is also possible, as with cardinals, to add terms without altering the serial number: everything depends upon the way in which they are added.',
        zh: '无穷序列最值得注意的特征在于，仅仅重新排列它的各项，便可以改变它的序列数。在这一方面，基数与序列数之间存在着某种鲜明的对立。对于一个反射类，尽管往里面增添新项，仍有可能使其基数保持不变；反过来，对于一个无穷序列，不增添也不删减任何项，单凭重新排列，却有可能改变它的序列数。与此同时，对于任何无穷序列，也完全可以像基数那样往里面增添新项而不改变其序列数：一切全看新项是以何种方式添入的。',
      },
      {
        id: 'imp-ch09-p03',
        type: 'paragraph',
        num: '§ 03',
        original:
          'In order to make matters clear, it will be best to begin with examples. Let us first consider various different kinds of series which can be made out of the inductive numbers arranged on various plans. We start with the series\n\n    1, 2, 3, 4, ... n, ...,\n\nwhich, as we have already seen, represents the smallest of infinite serial numbers, the sort that Cantor calls ω. Let us proceed to thin out this series by repeatedly performing the operation of removing to the end the first even number that occurs. We thus obtain in succession the various series:\n\n    1, 3, 4, 5, ... n, ... 2,\n    1, 3, 5, 6, ... n+1, ... 2, 4,\n    1, 3, 5, 7, ... n+2, ... 2, 4, 6,\n\nand so on. If we imagine this process carried on as long as possible, we finally reach the series\n\n    1, 3, 5, 7, ... 2n+1, ... 2, 4, 6, 8, ... 2n, ...,\n\nin which we have first all the odd numbers and then all the even numbers.',
        zh: '为了把事情说清楚，最好从实例入手。让我们先考察按照不同方案排列归纳数所能造出的种种不同种类的序列。我们从如下序列出发：\n\n1, 2, 3, 4, …, n, …，\n\n正如前文所见，它代表了最小的无穷序列数，即康托尔称为 ω 的那一种。现在让我们反复施行「把当前出现的第一项偶数移到最末尾」这一操作，将这个序列逐步抽稀。于是我们依次得到如下各个序列：\n\n1, 3, 4, 5, …, n, …, 2，\n\n1, 3, 5, 6, …, n + 1, …, 2, 4，\n\n1, 3, 5, 7, …, n + 2, …, 2, 4, 6，\n\n依此类推。倘若设想把这一过程尽可能彻底地推进下去，我们最终便会抵达如下序列：\n\n1, 3, 5, 7, …, 2n + 1, …, 2, 4, 6, 8, …, 2n, …，\n\n在这个序列里，排在前面的是全体奇数，紧随其后的则是全体偶数。',
      },
      {
        id: 'imp-ch09-p04',
        type: 'paragraph',
        num: '§ 04',
        original:
          'The serial numbers of these various series are ω+1, ω+2, ω+3, ... 2ω. Each of these numbers is “greater” than any of its predecessors, in the following sense:—\n\nOne serial number is said to be “greater” than another if any series having the first number contains a part having the second number, but no series having the second number contains a part having the first number.\n\nIf we compare the two series\n\n    1, 2, 3, 4, ... n, ...\n    1, 3, 4, 5, ... n+1, ... 2,\n\nwe see that the first is similar to the part of the second which omits the last term, namely, the number 2, but the second is not similar to any part of the first. (This is obvious, but is easily demonstrated.) Thus the second series has a greater serial number than the first, according to the definition—i.e. ω+1 is greater than ω. But if we add a term at the beginning of a progression instead of the end, we still have a progression. Thus 1+ω=ω. Thus 1+ω is not equal to ω+1. This is characteristic of relation-arithmetic generally: if μ and ν are two relation-numbers, the general rule is that μ + ν is not equal to ν + μ. The case of finite ordinals, in which there is equality, is quite exceptional.',
        zh: '上述各个序列的序列数依次是 ω + 1, ω + 2, ω + 3, …, 2ω。其中每一个数都在如下意义上「大于」它前面的任何一个数：\n\n**若具有第一个序列数的任何序列都包含一个具有第二个序列数的部分，而具有第二个序列数的任何序列都不包含具有第一个序列数的部分，则称第一个序列数「大于」第二个序列数。**\n\n试比较下面两个序列：\n\n1, 2, 3, 4, …, n, …\n\n1, 3, 4, 5, …, n + 1, …, 2，\n\n我们可以看出，第一个序列与第二个序列删去末项（即数字 2）后所得的部分相似，但第二个序列却不与第一个序列的任何部分相似。（这一点一望而知，也很容易严格证明。）因此，按照定义，第二个序列具有比第一个序列更大的序列数——也就是说，ω + 1 大于 ω。反之，倘若我们在递进序列的开头而不是末尾添上一项，所得的依然是一个递进序列。因此 1 + ω = ω。由此可见，**1 + ω 不等于 ω + 1**。这正是一般关系算术的典型特征：若 μ 与 ν 是两个关系数，通例是 μ + ν 不等于 ν + μ。二者相等的有穷序数情形，反倒纯属例外。',
      },
      {
        id: 'imp-ch09-p05',
        type: 'paragraph',
        num: '§ 05',
        original:
          'The series we finally reached just now consisted of first all the odd numbers and then all the even numbers, and its serial number is 2ω. This number is greater than ω or ω + n, where n is finite. It is to be observed that, in accordance with the general definition of order, each of these arrangements of integers is to be regarded as resulting from some definite relation. E.g. the one which merely removes 2 to the end will be defined by the following relation: “x and y are finite integers, and either y is 2 and x is not 2, or neither is 2 and x is less than y.” The one which puts first all the odd numbers and then all the even ones will be defined by: “x and y are finite integers, and either x is odd and y is even or x is less than y and both are odd or both are even.” We shall not trouble, as a rule, to give these formulæ in future; but the fact that they could be given is essential.',
        zh: '我们刚才最终抵达的那个序列，由排在前面的全体奇数与排在后面的全体偶数组成，其序列数为 2ω。这个数大于 ω，也大于任何 ω + n（其中 n 为有穷数）。应当注意，依照序的一般定义，整数的这每一种排列都必须被视作由某个确定的关系所生成。例如，仅仅把 2 移到末尾的那种排列，可由如下关系定义：「x 与 y 均为有穷整数，且或者 y 是 2 而 x 不是 2，或者二者皆不是 2 且 x 小于 y。」把全体奇数排在前面、全体偶数排在后面的那种排列，则可由如下关系定义：「x 与 y 均为有穷整数，且或者 x 为奇数而 y 为偶数，或者二者同为奇数或同为偶数且 x 小于 y。」往后我们通常不再费神逐一写出这类公式；但它们随时可以写出来这一事实，却是至关重要的。',
      },
      {
        id: 'imp-ch09-p06',
        type: 'paragraph',
        num: '§ 06',
        original:
          'The number which we have called 2ω, namely, the number of a series consisting of two progressions, is sometimes called ω · 2. Multiplication, like addition, depends upon the order of the factors: a progression of couples gives a series such as\n\n    x_1, y_1, x_2, y_2, x_3, y_3, ... x_n, y_n, ...,\n\nwhich is itself a progression; but a couple of progressions gives a series which is twice as long as a progression. It is therefore necessary to distinguish between 2ω and ω · 2. Usage is variable; we shall use 2ω for a couple of progressions and ω · 2 for a progression of couples, and this decision of course governs our general interpretation of “α · β” when α and β are relation-numbers: “α · β” will have to stand for a suitably constructed sum of α relations each having β terms.',
        zh: '我们称为 2ω 的这个数——即由两个递进序列组成的序列之数——有时也被人写作 ω ⋅ 2。乘法同加法一样，取决于因子的先后次序：由一个个偶对排成的递进序列给出形如\n\nx₁, y₁, x₂, y₂, x₃, y₃, …, xₙ, yₙ, …\n\n的序列，它本身依然是一个递进序列；而由两个递进序列组成的一对序列，给出的则是长度为递进序列两倍的序列。因此必须严格区分 2ω 与 ω ⋅ 2。学界记法并不统一；[我们将用 2ω 表示一对递进序列，用 ω ⋅ 2 表示由偶对构成的递进序列]{#g-imp-c9-01}，而这一规定自然也支配着当 α 与 β 为关系数时我们对「α ⋅ β」的一般解释：「α ⋅ β」必须代表由 α 个各含 β 项的关系经适当构造而成的和。',
        glosses: [
          {
            id: 'g-imp-c9-01',
            anchor: '我们将用 2ω 表示一对递进序列，用 ω ⋅ 2 表示由偶对构成的递进序列',
            content:
              '须留意《数学原理》（第 172 节）的序数乘法因子顺序恰好与康托尔（1897）及当今通行集合论教材相反：现代教材将 α ⋅ β 定义为「把 β 的每一项替换为 α 的一个副本」（故两段 ω 相接记作 ω ⋅ 2，ω 个偶对相接记作 2 ⋅ ω = ω）；罗素与怀特海则令前因子代表宏观框架、后因子代表填入的微观单元，把两段 ω 相接记作 2ω。',
          },
        ],
      },
      {
        id: 'imp-ch09-p07',
        type: 'paragraph',
        num: '§ 07',
        original:
          'We can proceed indefinitely with the process of thinning out the inductive numbers. For example, we can place first the odd numbers, then their doubles, then the doubles of these, and so on. We thus obtain the series\n\n    1, 3, 5, 7, ...; 2, 6, 10, 14, ...; 4, 12, 20, 28, ...;\n    8, 24, 40, 56, ...,\n\nof which the number is ω^2, since it is a progression of progressions. Any one of the progressions in this new series can of course be thinned out as we thinned out our original progression. We can proceed to ω^3, ω^4, ... ω^ω, and so on; however far we have gone, we can always go further.',
        zh: '我们可以把抽稀归纳数的过程无止境地推进下去。举例来说，我们可以先把全体奇数排在最前面，接着排它们的两倍，再接着排后者的两倍，依此类推。这样我们便得到如下序列：\n\n1, 3, 5, 7, …；2, 6, 10, 14, …；4, 12, 20, 28, …；8, 24, 40, 56, …，\n\n它的序列数是 ω²，因为它是一个由递进序列排成的递进序列。这个新序列当中的任何一个递进序列，当然都可以像我们抽稀原先那个递进序列那样进一步加以抽稀。我们可以一路推进到 ω³, ω⁴, …, ω^ω 等等；无论已经走出了多远，我们总还能更进一步。',
      },
      {
        id: 'imp-ch09-p08',
        type: 'paragraph',
        num: '§ 08',
        original:
          'The series of all the ordinals that can be obtained in this way, i.e. all that can be obtained by thinning out a progression, is itself longer than any series that can be obtained by re-arranging the terms of a progression. (This is not difficult to prove.) The cardinal number of the class of such ordinals can be shown to be greater than ℵ_0; it is the number which Cantor calls ℵ_1. The ordinal number of the series of all ordinals that can be made out of an ℵ_0, taken in order of magnitude, is called ω_1. Thus a series whose ordinal number is ω_1 has a field whose cardinal number is ℵ_1.',
        zh: '用这种方式所能得出的一切序数——亦即通过抽稀一个递进序列所能得出的一切序数——它们全体所构成的序列，本身比单靠重新排列一个递进序列之各项所能得到的任何序列都要长。（这一点不难证明。）可以证明，由这类序数所构成的类的基数大于 ℵ₀；它就是[康托尔称之为 ℵ₁ 的那个数]{#g-imp-c9-02}。由一个含 ℵ₀ 项的集合所能造出的全体序数按大小次序排成的序列，其序数称为 ω₁。因此，序数为 ω₁ 的序列，其场的基数便是 ℵ₁。',
        glosses: [
          {
            id: 'g-imp-c9-02',
            anchor: '康托尔称之为 ℵ₁ 的那个数',
            content:
              '康托尔在《一般集合论基础》（1883）中将有穷序数归为第一数类，将一切良序可数无穷集（基数为 ℵ₀）所能生成的超穷序数（ω, ω + 1, …, 2ω, …, ω², …, ω^ω, …）归为「第二数类」，并证明第二数类按大小排成的良序集（序数记作 ω₁）不能与 ℵ₀ 一一对应，且在 ℵ₀ 与它的基数之间不存在任何中间基数，遂将其基数定名为紧随 ℵ₀ 之后的第二个超穷基数 ℵ₁。',
          },
        ],
      },
      {
        id: 'imp-ch09-p09',
        type: 'paragraph',
        num: '§ 09',
        original:
          'We can proceed from ω_1 and ℵ_1 to ω_2 and ℵ_2 by a process exactly analogous to that by which we advanced from ω and ℵ_0 to ω_1 and ℵ_1. And there is nothing to prevent us from advancing indefinitely in this way to new cardinals and new ordinals. It is not known whether 2^{ℵ_0} is equal to any of the cardinals in the series of Alephs. It is not even known whether it is comparable with them in magnitude; for aught we know, it may be neither equal to nor greater nor less than any one of the Alephs. This question is connected with the multiplicative axiom, of which we shall treat later.',
        zh: '借由同我们从 ω 与 ℵ₀ 推进到 ω₁ 与 ℵ₁ 完全类似的过程，我们又可以从 ω₁ 与 ℵ₁ 推进到 ω₂ 与 ℵ₂。而且没有任何障碍阻止我们以这种方式无止境地推进到新的基数与新的序数。[目前尚不知道 2^ℵ₀ 是否等于阿列夫序列中的某一个基数]{#g-imp-c9-03}。甚至连它在大小上是否能同阿列夫序列中的基数相比较，目前也无从知晓；就我们现有的知识而言，它完全可能既不等于、也不大于、亦不小于任何一个阿列夫数。这个问题与我们后文将要讨论的乘法公理密切相关。',
        glosses: [
          {
            id: 'g-imp-c9-03',
            anchor: '目前尚不知道 2^ℵ₀ 是否等于阿列夫序列中的某一个基数',
            content:
              '康托尔于 1878 年猜想实数连续统的基数 2^ℵ₀ 恰好等于 ℵ₁，史称「连续统假设」（希尔伯特 1900 年巴黎演讲列为二十三个数学问题之首）。罗素撰书时（1918），不仅连续统假设悬而未决，且若不预设选择公理（乘法公理），便无法证明实数集可被良序化，故 2^ℵ₀ 甚至未必属于阿列夫良序基数序列；后经哥德尔（1938）与科恩（1963）证明，连续统假设在含选择公理的标准集合论（ZFC）中具有独立性（既不可证伪亦不可证明）。',
          },
        ],
      },
      {
        id: 'imp-ch09-p10',
        type: 'paragraph',
        num: '§ 10',
        original:
          'All the series we have been considering so far in this chapter have been what is called “well-ordered.” A well-ordered series is one which has a beginning, and has consecutive terms, and has a term next after any selection of its terms, provided there are any terms after the selection. This excludes, on the one hand, compact series, in which there are terms between any two, and on the other hand series which have no beginning, or in which there are subordinate parts having no beginning. The series of negative integers in order of magnitude, having no beginning, but ending with -1, is not well-ordered; but taken in the reverse order, beginning with -1, it is well-ordered, being in fact a progression. The definition is:\n\nA “well-ordered” series is one in which every sub-class (except, of course, the null-class) has a first term.\n\nAn “ordinal” number means the relation-number of a well-ordered series. It is thus a species of serial number.',
        zh: '本章到目前为止所考察的一切序列，全都属于所谓「良序的」序列。良序序列是具有开端、含有相邻项，并且在从其各项中取出的任何子集之后（只要该子集后面确实还有项）都紧接着有下一项的序列。这一方面排除了任意两项之间皆有中间项的稠密序列，另一方面也排除了没有开端、或包含某个无开端之从属部分的序列。按大小次序排列的负整数序列没有开端，而以 −1 告终，因此不是良序的；但倘若按相反的次序从 −1 开始排列，它便是良序的，事实上就是一个递进序列。其严格定义如下：\n\n[「**良序**」序列是其中每一个子类（当然除空类外）都有首项的序列]{#g-imp-c9-04}。\n\n「**序数**」意指良序序列的关系数。因此，它是序列数的一个特殊种类。',
        glosses: [
          {
            id: 'g-imp-c9-04',
            anchor: '「良序」序列是其中每一个子类（当然除空类外）都有首项的序列',
            content:
              '英文 well-ordered series，对应康托尔于 1883 年确立的「良序集」（wohlgeordnete Menge）。康托尔最初以「有首项且任何后面尚有元素的子集皆有紧邻后继」刻画良序，后简化为等价的「每一非空子集皆有首元（最小元）」条件，从而排除了无穷递降链。',
          },
        ],
      },
      {
        id: 'imp-ch09-p11',
        type: 'paragraph',
        num: '§ 11',
        original:
          'Among well-ordered series, a generalised form of mathematical induction applies. A property may be said to be “transfinitely hereditary” if, when it belongs to a certain selection of the terms in a series, it belongs to their immediate successor provided they have one. In a well-ordered series, a transfinitely hereditary property belonging to the first term of the series belongs to the whole series. This makes it possible to prove many propositions concerning well-ordered series which are not true of all series.',
        zh: '在良序序列之中，一种广义形式的数学归纳法得以适用。倘若某项性质每当属于序列中选出的某一组项时，只要它们拥有直接后继，该性质便也属于它们的直接后继，那么这项性质就可以称为「**超穷遗传的**」。在良序序列中，凡属于序列首项的超穷遗传性质，必定属于整个序列。这使得我们能够就良序序列证明许多并非对一切序列皆成立的命题。',
      },
      {
        id: 'imp-ch09-p12',
        type: 'paragraph',
        num: '§ 12',
        original:
          'It is easy to arrange the inductive numbers in series which are not well-ordered, and even to arrange them in compact series. For example, we can adopt the following plan: consider the decimals from ·1 (inclusive) to 1 (exclusive), arranged in order of magnitude. These form a compact series; between any two there are always an infinite number of others. Now omit the dot at the beginning of each, and we have a compact series consisting of all finite integers except such as divide by 10. If we wish to include those that divide by 10, there is no difficulty; instead of starting with ·1, we will include all decimals less than 1, but when we remove the dot, we will transfer to the right any 0’s that occur at the beginning of our decimal. Omitting these, and returning to the ones that have no 0’s at the beginning, we can state the rule for the arrangement of our integers as follows: Of two integers that do not begin with the same digit, the one that begins with the smaller digit comes first. Of two that do begin with the same digit, but differ at the second digit, the one with the smaller second digit comes first, but first of all the one with no second digit; and so on. Generally, if two integers agree as regards the first n digits, but not as regards the (n+1)th, that one comes first which has either no (n+1)th digit or a smaller one than the other. This rule of arrangement, as the reader can easily convince himself, gives rise to a compact series containing all the integers not divisible by 10; and, as we saw, there is no difficulty about including those that are divisible by 10. It follows from this example that it is possible to construct compact series having ℵ_0 terms. In fact, we have already seen that there are ℵ_0 ratios, and ratios in order of magnitude form a compact series; thus we have here another example. We shall resume this topic in the next chapter.',
        zh: '把归纳数排成并非良序的序列，甚至排成稠密序列，都是轻而易举的事。例如，我们可以采取如下方案：考察从 .1（含）到 1（不含）之间按大小次序排列的全部有穷小数。它们构成一个稠密序列；在任意两个小数之间总有无穷多个其他小数。现在把每一个小数开头的那个小数点抹去，我们便得到了一个由不能被 10 整除的全体有穷整数组成的稠密序列。倘若还想把能被 10 整除的那些整数也囊括进来，同样毫无困难：我们不再从 .1 起步，而是把小于 1 的一切小数悉数纳入，只不过在抹去小数点的时候，把原先出现在小数开头的所有 0 一律移到最右端即可。且先略去这些数，回到开头没有 0 的那些数上来，我们可以将这套整数排列规则陈述如下：两个首位数字不同的整数，首位数字较小的排在前面。两个首位数字相同而第二位数字不同的整数，第二位数字较小的排在前面，但根本没有第二位数字的那个数则排在最前面；依此类推。一般而言，若两个整数的前 n 位数字完全一致，而在第 (n + 1) 位上不同，则根本没有第 (n + 1) 位数字、或第 (n + 1) 位数字小于对方的那个数排在前面。读者很容易自行确信，这条排列规则生成了一个包含一切不能被 10 整除之整数的稠密序列；而且正如我们刚才所见，把能被 10 整除的整数一并纳入也毫无困难。由这个例子可以推出，构造含 ℵ₀ 项的稠密序列是完全可能的。其实我们早先已经看到，全体比数共有 ℵ₀ 个，而按大小次序排列的比数就构成一个稠密序列；可见那里早已有了另一个现成的实例。我们将在下一章继续探讨这一话题。',
      },
      {
        id: 'imp-ch09-p13',
        type: 'paragraph',
        num: '§ 13',
        original:
          'Of the usual formal laws of addition, multiplication, and exponentiation, all are obeyed by transfinite cardinals, but only some are obeyed by transfinite ordinals, and those that are obeyed by them are obeyed by all relation-numbers. By the “usual formal laws” we mean the following:—\n\n    I. The commutative law:\n    α + β = β + α and α × β = β × α.\n    II. The associative law:\n    (α + β) + γ = α + (β + γ) and (α × β) × γ = α × (β × γ).\n    III. The distributive law:\n    α(β + γ) = αβ + αγ.\n\nWhen the commutative law does not hold, the above form of the distributive law must be distinguished from\n\n    (β + γ)α = βα + γα.\n\nAs we shall see immediately, one form may be true and the other false.\n\n    IV. The laws of exponentiation:\n    α^β · α^γ = α^{β + γ}, α^γ · β^γ = (αβ)^γ, (α^β)^γ = α^{βγ}.\n\nAll these laws hold for cardinals, whether finite or infinite, and for finite ordinals. But when we come to infinite ordinals, or indeed to relation-numbers in general, some hold and some do not. The commutative law does not hold; the associative law does hold; the distributive law (adopting the convention we have adopted above as regards the order of the factors in a product) holds in the form\n\n    (β + γ) α = βα + γα,\n\nbut not in the form\n\n    α(β + γ) = αβ + αγ;\n\nthe exponential laws\n\n    α^β · α^γ = α^{β+γ} and (α ^ β)^γ = α^{βγ}\n\nstill hold, but not the law\n\n    α^γ · β^γ = (α β)^γ,\n\nwhich is obviously connected with the commutative law for multiplication.\n\nThe definitions of multiplication and exponentiation that are assumed in the above propositions are somewhat complicated. The reader who wishes to know what they are and how the above laws are proved must consult the second volume of Principia Mathematica, *172–176.',
        zh: '对于加法、乘法与幂运算通常所服从的各条形式定律，超穷基数全部遵从，超穷序数则只遵从其中一部分；而凡是超穷序数所遵从的定律，一切关系数也都普遍遵从。我们所说的「通常形式定律」是指以下各条：\n\n一、交换律：\n\nα + β = β + α 以及 α × β = β × α。\n\n二、结合律：\n\n(α + β) + γ = α + (β + γ) 以及 (α × β) × γ = α × (β × γ)。\n\n三、分配律：\n\nα(β + γ) = αβ + αγ。\n\n当交换律不成立时，必须将上述形式的分配律同下面这一形式区分开来：\n\n(β + γ)α = βα + γα。\n\n我们马上就会看到，完全可能其中一种形式为真而另一种形式为假。\n\n四、指数律：\n\nα^β ⋅ α^γ = α^(β+γ)，α^γ ⋅ β^γ = (αβ)^γ，(α^β)^γ = α^(βγ)。\n\n所有这些定律对于基数（无论有穷还是无穷）以及有穷序数全都成立。但当我们转向无穷序数，乃至一般的关系数时，其中有些定律依然成立，有些则不再成立。交换律不成立；结合律成立；[分配律（采用我们前文就乘积中因子顺序所采纳的约定）在如下形式下成立]{#g-imp-c9-04b}：\n\n(β + γ)α = βα + γα，\n\n而在如下形式下则不成立：\n\nα(β + γ) = αβ + αγ；\n\n指数律中的\n\nα^β ⋅ α^γ = α^(β+γ) 与 (α^β)^γ = α^(βγ)\n\n依然成立，但下面这一条却不成立：\n\nα^γ ⋅ β^γ = (αβ)^γ，\n\n它显然同乘法的交换律息息相关。\n\n上述各命题所预设的乘法与幂运算定义颇为繁复。有志于了解这些定义详情以及上述各定律如何证明的读者，须参阅《数学原理》第二卷第 172—176 节。',
        glosses: [
          {
            id: 'g-imp-c9-04b',
            anchor: '分配律（采用我们前文就乘积中因子顺序所采纳的约定）在如下形式下成立',
            content:
              '因罗素在前文约定序数乘积的因子次序与康托尔及现代通行集合论教材相反（以 2ω 而非 ω ⋅ 2 表示两段递进序列相接），此处成立的右分配律 (β + γ)α = βα + γα 恰对应现代教材记法下的左分配律 α(β + γ) = αβ + αγ。',
          },
        ],
      },
      {
        id: 'imp-ch09-p14',
        type: 'paragraph',
        num: '§ 14',
        original:
          'Ordinal transfinite arithmetic was developed by Cantor at an earlier stage than cardinal transfinite arithmetic, because it has various technical mathematical uses which led him to it. But from the point of view of the philosophy of mathematics it is less important and less fundamental than the theory of transfinite cardinals. Cardinals are essentially simpler than ordinals, and it is a curious historical accident that they first appeared as an abstraction from the latter, and only gradually came to be studied on their own account. This does not apply to Frege’s work, in which cardinals, finite and transfinite, were treated in complete independence of ordinals; but it was Cantor’s work that made the world aware of the subject, while Frege’s remained almost unknown, probably in the main on account of the difficulty of his symbolism. And mathematicians, like other people, have more difficulty in understanding and using notions which are comparatively “simple” in the logical sense than in manipulating more complex notions which are more akin to their ordinary practice. For these reasons, it was only gradually that the true importance of cardinals in mathematical philosophy was recognised. The importance of ordinals, though by no means small, is distinctly less than that of cardinals, and is very largely merged in that of the more general conception of relation-numbers.',
        zh: '[康托尔发展超穷序数算术的时间早于超穷基数算术]{#g-imp-c9-05}，正是分析学中种种专门的数学用途将他引向了超穷序数。然而从数理哲学的观点来看，它却不如超穷基数理论那样重要和根本。基数在本质上比序数更为简单；基数起初竟作为从序数中抽离出来的抽象物登场，后来才渐渐作为独立课题受到研究，这实在是一桩奇特的历史偶然。当然，这一点并不适用于弗雷格的著作——在弗雷格那里，无论有穷基数还是超穷基数，都是完全独立于序数而加以处理的；然而令世人知晓这一课题的是康托尔的著作，弗雷格的工作则几乎无人问津，主要原因大概在于他那套符号系统过于艰深。况且，数学家也和常人一样，理解并运用逻辑意义上相对「简单」的概念，反倒比摆弄那些更贴近他们日常习惯的复杂概念更加困难。出于这些缘由，基数在数理哲学中的真正重要性只是逐步才为人认清的。序数的重要性固然绝不算小，却明显逊于基数，而且在极大程度上已经汇入了关系数这一更为普遍的概念之中。',
        glosses: [
          {
            id: 'g-imp-c9-05',
            anchor: '康托尔发展超穷序数算术的时间早于超穷基数算术',
            content:
              '1870—1872 年间，康托尔为推广三角级数（傅里叶级数）展开式的唯一性定理，需对区间例外点集反复求取极限点集（导集）P′, P″, …, P^(n)；当有穷次求导仍余无穷多点时，他于 1880—1883 年引入超穷求导标号 P^(ω), P^(ω+1), …, P^(2ω), …，由此率先建立超穷序数理论。直至《超穷集合论基础贡献》（1895），他才把基数定义为从集合抽去元素性质与排列次序两重特征后的「势」（Mächtigkeit）；而弗雷格的二维树状《概念文字》符号因排版与阅读极为繁难，当时几无数学家卒读。',
          },
        ],
      },
    ],
  },
];
