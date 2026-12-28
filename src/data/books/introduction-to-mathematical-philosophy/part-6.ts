import type { BookSection } from '../../../types/book';

export const russellPart6Sections: BookSection[] = [
  {
    id: 'ch13-the-axiom-of-infinity-and-logical-types',
    roman: 'XIII',
    titleOriginal: 'Chapter XIII. The Axiom of Infinity and Logical Types',
    titleZh: '第十三章 无穷公理与逻辑类型',
    aiModel: 'Gemini-4-Carbon',
    blocks: [
      {
        id: 'imp-ch13-p01',
        type: 'paragraph',
        num: '§ 01',
        original:
          'The axiom of infinity is an assumption which may be enunciated as follows:—\n\n“If n be any inductive cardinal number, there is at least one class of individuals having n terms.”\n\nIf this is true, it follows, of course, that there are many classes of individuals having n terms, and that the total number of individuals in the world is not an inductive number. For, by the axiom, there is at least one class having n+1 terms, from which it follows that there are many classes of n terms and that n is not the number of individuals in the world. Since n is any inductive number, it follows that the number of individuals in the world must (if our axiom be true) exceed any inductive number. In view of what we found in the preceding chapter, about the possibility of cardinals which are neither inductive nor reflexive, we cannot infer from our axiom that there are at least ℵ_0 individuals, unless we assume the multiplicative axiom. But we do know that there are at least ℵ_0 classes of classes, since the inductive cardinals are classes of classes, and form a progression if our axiom is true.',
        zh: '无穷公理是一项可以作如下陈述的假定：\n\n**「若 n 是任意归纳基数，则至少存在一个含有 n 项的个体之类。」**\n\n倘若这条公理为真，当然就会推出存在着许多含有 n 项的个体之类，而且世界上个体的总数不是归纳数。因为根据该公理，至少存在一个含有 n + 1 项的类，由此便可推出存在许多含有 n 项的类，且 n 不是世界上个体的总数。既然 n 是任意归纳数，由此便推出（倘若我们的公理为真）世界上个体的总数必定超出任何归纳数。鉴于我们在前一章关于「可能存在既非归纳亦非反射的基数」所发现的情况，除非假定乘法公理，否则我们无法从这条公理直接推知世界上至少有 ℵ₀ 个个体。但我们确实知道至少有 ℵ₀ 个类的类，因为各个归纳基数本身就是类的类，而且只要我们的无穷公理为真，全体归纳基数便构成一个递进序列。',
      },
      {
        id: 'imp-ch13-p02',
        type: 'paragraph',
        num: '§ 02',
        original:
          'The way in which the need for this axiom arises may be explained as follows. One of Peano’s assumptions is that no two inductive cardinals have the same successor, i.e. that we shall not have m+1=n+1 unless m=n, if m and n are inductive cardinals. In Chapter VIII. we had occasion to use what is virtually the same as the above assumption of Peano’s, namely, that, if n is an inductive cardinal, n is not equal to n+1. It might be thought that this could be proved. We can prove that, if α is an inductive class, and n is the number of members of α, then n is not equal to n+1. This proposition is easily proved by induction, and might be thought to imply the other. But in fact it does not, since there might be no such class as α. What it does imply is this: If n is an inductive cardinal such that there is at least one class having n members, then n is not equal to n+1. The axiom of infinity assures us (whether truly or falsely) that there are classes having n members, and thus enables us to assert that n is not equal to n+1. But without this axiom we should be left with the possibility that n and n+1 might both be the null-class.',
        zh: '为什么会需要这条公理，其缘由可以作如下解说。皮亚诺的假定之一，是没有两个归纳基数具有相同的后继，亦即若 m 与 n 为归纳基数，除非 m = n，否则绝不会有 m + 1 = n + 1。在第八章中，我们曾有机会动用了一条与皮亚诺上述假定实质相同的假定，即：若 n 是归纳基数，则 n 不等于 n + 1。人们或许以为这是可以证明的。我们确实可以证明：若 α 是一个归纳类，且 n 是 α 的成员数目，则 n 不等于 n + 1。这条命题很容易用归纳法证明，乍看起来似乎蕴涵了前一条命题。然而事实上它并不蕴涵前者，因为世上完全可能根本不存在 α 这样一个类。它真正蕴涵的是：若 n 是一个使得至少存在一个类具有 n 个成员的归纳基数，则 n 不等于 n + 1。无穷公理向我们担保（无论这担保是真是假）确实存在具有 n 个成员的类，从而使我们能够断定 n 不等于 n + 1。倘若没有这条公理，我们就无法排除 n 与 n + 1 二者双双沦为空类的可能性。',
      },
      {
        id: 'imp-ch13-p03',
        type: 'paragraph',
        num: '§ 03',
        original:
          'Let us illustrate this possibility by an example: Suppose there were exactly nine individuals in the world. (As to what is meant by the word “individual,” I must ask the reader to be patient.) Then the inductive cardinals from 0 up to 9 would be such as we expect, but 10 (defined as 9+1) would be the null-class. It will be remembered that n+1 may be defined as follows: n+1 is the collection of all those classes which have a term x such that, when x is taken away, there remains a class of n terms. Now applying this definition, we see that, in the case supposed, 9+1 is a class consisting of no classes, i.e. it is the null-class. The same will be true of 9+2, or generally of 9+n, unless n is zero. Thus 10 and all subsequent inductive cardinals will all be identical, since they will all be the null-class. In such a case the inductive cardinals will not form a progression, nor will it be true that no two have the same successor, for 9 and 10 will both be succeeded by the null-class (10 being itself the null-class). It is in order to prevent such arithmetical catastrophes that we require the axiom of infinity.',
        zh: '不妨举一个例子来说明这种可能性：假定世界上恰好只有九个个体。（至于「个体」一词究竟意指什么，还请读者稍安毋躁。）那么，从 0 到 9 的各个归纳基数都会一如我们所预期，但定义为 9 + 1 的 10 却会沦为空类。读者当还记得，n + 1 可以作如下定义：n + 1 是一切含有某项 x、且拿走 x 之后剩下一个含 n 项之类的那些类所构成的汇集。现在应用这项定义便不难看出，在所设想的情形下，9 + 1 是一个不由任何类组成的类，亦即它是空类。9 + 2 的情形完全相同，一般而言只要 n 不为零，9 + n 也莫不如此。于是，10 以及其后的一切归纳基数都将彼此完全同一，因为它们全都是空类。在这样的情形下，全体归纳基数便不再构成一个递进序列，「没有两个数具有相同后继」也不再成真，因为 9 与 10 二者的后继都将是空类（10 本身便已是空类）。正是为了防止诸如此类的算术灾难，我们才需要无穷公理。',
      },
      {
        id: 'imp-ch13-p04',
        type: 'paragraph',
        num: '§ 04',
        original:
          'As a matter of fact, so long as we are content with the arithmetic of finite integers, and do not introduce either infinite integers or infinite classes or series of finite integers or ratios, it is possible to obtain all desired results without the axiom of infinity. That is to say, we can deal with the addition, multiplication, and exponentiation of finite integers and of ratios, but we cannot deal with infinite integers or with irrationals. Thus the theory of the transfinite and the theory of real numbers fails us. How these various results come about must now be explained.\n\nAssuming that the number of individuals in the world is n, the number of classes of individuals will be 2^n. This is in virtue of the general proposition mentioned in Chapter VIII. that the number of classes contained in a class which has n members is 2^n. Now 2^n is always greater than n. Hence the number of classes in the world is greater than the number of individuals. If, now, we suppose the number of individuals to be 9, as we did just now, the number of classes will be 2^9, i.e. 512. Thus if we take our numbers as being applied to the counting of classes instead of to the counting of individuals, our arithmetic will be normal until we reach 512: the first number to be null will be 513. And if we advance to classes of classes we shall do still better: the number of them will be 2^{512}, a number which is so large as to stagger imagination, since it has about 153 digits. And if we advance to classes of classes of classes, we shall obtain a number represented by 2 raised to a power which has about 153 digits; the number of digits in this number will be about three times 10^{152}. In a time of paper shortage it is undesirable to write out this number, and if we want larger ones we can obtain them by travelling further along the logical hierarchy. In this way any assigned inductive cardinal can be made to find its place among numbers which are not null, merely by travelling along the hierarchy for a sufficient distance.[1]',
        zh: '事实上，只要我们满足于单个有穷整数的算术，既不引入无穷整数，也不引入由有穷整数或比数构成的无穷类或无穷序列，那么无需借助无穷公理也能得出一切想要的结果。也就是说，我们可以处理有穷整数与比数的加法、乘法和幂运算，却无法处理无穷整数或无理数。因此，超穷理论与实数理论便会双双落空。这几种结果究竟是如何产生的，现在必须加以解说。\n\n假定世界上个体的数目是 n，那么个体之类的数目就将是 2^n。这源于第八章提及的那条普遍命题：一个具有 n 个成员的类所包含的子类数目是 2^n。而 2^n 恒大于 n。因此，世界上类的数目必定大于个体的数目。倘若现在仍像刚才那样假定个体的数目为 9，那么类的数目就将是 2⁹，即 512。于是，假如我们把自己的数用来清点类而不是清点个体，在抵达 512 之前我们的算术都将一切正常：第一个沦为空类的数将是 513。倘若再进一步上升到类的类，收效还要可观得多：它们的数目将是 2^512，这个数大得令人瞠目结舌，足有约 153 位数字。倘若更进一步上升到类的类的类，我们将得到一个以 2 为底、以那个约有 153 位数字的数为指数的巨数；这个数本身的位数约为 3 × 10^152。[在纸张短缺的年代]{#g-imp-c13-01}，把这个数完整写出来未免不合时宜；如果还想要更大的数，只需沿着逻辑层级继续往上走便可获得。通过这种方式，任何一个指定的归纳基数，只要沿着逻辑层级向上走得足够远，都能在不为空类的数中间找到自己的位置[^imp-fn-13-1]。',
        authorNotes: [
          {
            id: 'imp-fn-13-1',
            original:
              'On this subject see Principia Mathematica, vol. ii. *120ff. On the corresponding problems as regards ratio, see ibid., vol. iii. *303ff.',
            zh: '关于这一课题，参见《数学原理》第二卷第 120 节及以下诸节。关于比数方面的相应问题，参见同书第三卷第 303 节及以下诸节。',
          },
        ],
        glosses: [
          {
            id: 'g-imp-c13-01',
            anchor: '在纸张短缺的年代',
            content:
              '1918 年初，罗素因在反征兵周刊《法庭》撰文抨击美军参战后可能被用于弹压英法国内罢工，被依《国土防卫法》判入伦敦布里克斯顿监狱服刑六个月（1918 年 5 月—9 月），本书全稿即在狱中写成；其时第一次世界大战正值最后数月，英国因海运封锁实行严厉的战时纸张配给管制。',
          },
        ],
      },
      {
        id: 'imp-ch13-p05',
        type: 'paragraph',
        num: '§ 05',
        original:
          'As regards ratios, we have a very similar state of affairs. If a ratio μ/ν is to have the expected properties, there must be enough objects of whatever sort is being counted to insure that the null-class does not suddenly obtrude itself. But this can be insured, for any given ratio μ/ν, without the axiom of infinity, by merely travelling up the hierarchy a sufficient distance. If we cannot succeed by counting individuals, we can try counting classes of individuals; if we still do not succeed, we can try classes of classes, and so on. Ultimately, however few individuals there may be in the world, we shall reach a stage where there are many more than μ objects, whatever inductive number μ may be. Even if there were no individuals at all, this would still be true, for there would then be one class, namely, the null-class, 2 classes of classes (namely, the null-class of classes and the class whose only member is the null-class of individuals), 4 classes of classes of classes, 16 at the next stage, 65,536 at the next stage, and so on. Thus no such assumption as the axiom of infinity is required in order to reach any given ratio or any given inductive cardinal.\n\nIt is when we wish to deal with the whole class or series of inductive cardinals or of ratios that the axiom is required. We need the whole class of inductive cardinals in order to establish the existence of ℵ_0, and the whole series in order to establish the existence of progressions: for these results, it is necessary that we should be able to make a single class or series in which no inductive cardinal is null. We need the whole series of ratios in order of magnitude in order to define real numbers as segments: this definition will not give the desired result unless the series of ratios is compact, which it cannot be if the total number of ratios, at the stage concerned, is finite.',
        zh: '至于比数，我们面对的状况极为相似。要想使某一个比数 μ/ν 具备所预期的各项性质，无论正在清点的是哪一类对象，该层级上都必须有足够多的对象，以确保空类不会半途突兀地闯进来搅局。但对于任何给定的单个比数 μ/ν，无须借助无穷公理，只需沿着逻辑层级向上攀升足够远的距离便可确保这一点。倘若清点个体不能奏效，我们可以改试清点个体之类；倘若仍不奏效，可以再试类的类，依此类推。归根结底，无论世界上的个体有多么稀少，也无论 μ 是多大的归纳数，我们最终总会抵达某个层级，在那里存在着远多于 μ 个的对象。哪怕世界上连一个个体也没有，这一点依然成立：因为在那种情况下，仍会有一个类，即空类；接着有 2 个类的类（即空类的类，以及仅以个体之空类为唯一成员的类）；再往上有 4 个类的类的类；下一级有 16 个；再下一级有 65,536 个；依此类推。因此，单是为了抵达某一个给定的比数或某一个给定的归纳基数，完全不需要无穷公理这样的假定。\n\n唯有当我们想要处理由**全体**归纳基数或**全体**比数所构成的整个类或整个序列时，才非有无穷公理不可。为了确立 ℵ₀ 的存在，我们需要全体归纳基数所成的整个类；为了确立递进序列的存在，我们需要它们所成的整个序列：要得出这些结果，就必须能够在同一个类型层级上构成一个其中没有任何归纳基数沦为空类的单一之类或单一序列。同样，为了把实数定义为截段，我们需要按大小次序排列的整个比数序列：除非比数序列是稠密的，否则这项定义便无法给出预期的结果；而倘若在所论的同一层级上比数的总数是有穷的，比数序列便绝不可能是稠密的。',
      },
      {
        id: 'imp-ch13-p06',
        type: 'paragraph',
        num: '§ 06',
        original:
          'It would be natural to suppose—as I supposed myself in former days—that, by means of constructions such as we have been considering, the axiom of infinity could be proved. It may be said: Let us assume that the number of individuals is n, where n may be 0 without spoiling our argument; then if we form the complete set of individuals, classes, classes of classes, etc., all taken together, the number of terms in our whole set will be\n\n    n + 2^n + 2^{2^n} ... ad inf.,\n\nwhich is ℵ_0. Thus taking all kinds of objects together, and not confining ourselves to objects of any one type, we shall certainly obtain an infinite class, and shall therefore not need the axiom of infinity. So it might be said.\n\nNow, before going into this argument, the first thing to observe is that there is an air of hocus-pocus about it: something reminds one of the conjurer who brings things out of the hat. The man who has lent his hat is quite sure there wasn’t a live rabbit in it before, but he is at a loss to say how the rabbit got there. So the reader, if he has a robust sense of reality, will feel convinced that it is impossible to manufacture an infinite collection out of a finite collection of individuals, though he may be unable to say where the flaw is in the above construction. It would be a mistake to lay too much stress on such feelings of hocus-pocus; like other emotions, they may easily lead us astray. But they afford a prima facie ground for scrutinising very closely any argument which arouses them. And when the above argument is scrutinised it will, in my opinion, be found to be fallacious, though the fallacy is a subtle one and by no means easy to avoid consistently.',
        zh: '人们很自然会以为——我自己早年也曾这样以为——凭借我们方才所考察的这类构造，便足以证明无穷公理了。或许有人会这样说：不妨假定个体的数目为 n（即便 n 为 0 也不会损害我们的论证）；那么只要我们把全体个体、类、类的类等等悉数归拢在一起组成一个完备的总集合，这整个集合中的项数就将是\n\nn + 2^n + 2^(2^n) + … 以至无穷，\n\n其总和正是 ℵ₀。因此，只要把一切种类的对象合在一起，而不把自己局限于某一个单一类型的对象之内，我们肯定能够得到一个无穷类，从而也就不再需要无穷公理了。人们大可以这样声称。\n\n在深入剖析这一论证之前，首先应当注意到它周身透着一股变戏法的气息：总让人想起从礼帽里变出东西来的魔术师。借出礼帽的观众十分确信帽子里原先绝没有活兔子，却说不出兔子究竟是怎么钻进去的。同样，读者[只要具有健全的实在感]{#g-imp-c13-02}，便会深信绝不可能单从一个有穷的个体汇集中凭空制造出一个无穷汇集来，尽管他一时未必说得出上述构造的破绽究竟在哪里。过分倚重这种觉得像在变戏法的直觉固然是错误的；同其他情绪一样，这种直觉很容易把我们引入歧途。但它至少提供了一个初步理由，促使我们对任何激起这种直觉的论证作极严密的审视。而在我看来，只要对上述论证加以严密审视，就会发现它确属谬误——尽管其中的谬误颇为微妙，要想一以贯之地加以避免绝非易事。',
        glosses: [
          {
            id: 'g-imp-c13-02',
            anchor: '只要具有健全的实在感',
            content:
              '英文 a robust sense of reality。罗素在《数学的原则》（1903）第 479 节尚持极端柏拉图实在论，以为凡可思及的概念与空类层级皆天然实存，故曾试图以空类 0、{0}、{0, 1}……递生证出无穷；1905—1908 年转向不完全符号论与类型论后，他遂以「健全的实在感」为标尺，拒斥借符号层叠凭空变出实存无穷或虚幻对象的戏法。',
          },
        ],
      },
      {
        id: 'imp-ch13-p07',
        type: 'paragraph',
        num: '§ 07',
        original:
          'The fallacy involved is the fallacy which may be called “confusion of types.” To explain the subject of “types” fully would require a whole volume; moreover, it is the purpose of this book to avoid those parts of the subjects which are still obscure and controversial, isolating, for the convenience of beginners, those parts which can be accepted as embodying mathematically ascertained truths. Now the theory of types emphatically does not belong to the finished and certain part of our subject: much of this theory is still inchoate, confused, and obscure. But the need of some doctrine of types is less doubtful than the precise form the doctrine should take; and in connection with the axiom of infinity it is particularly easy to see the necessity of some such doctrine.\n\nThis necessity results, for example, from the “contradiction of the greatest cardinal.” We saw in Chapter VIII. that the number of classes contained in a given class is always greater than the number of members of the class, and we inferred that there is no greatest cardinal number. But if we could, as we suggested a moment ago, add together into one class the individuals, classes of individuals, classes of classes of individuals, etc., we should obtain a class of which its own sub-classes would be members. The class consisting of all objects that can be counted, of whatever sort, must, if there be such a class, have a cardinal number which is the greatest possible. Since all its sub-classes will be members of it, there cannot be more of them than there are members. Hence we arrive at a contradiction.',
        zh: '其中所涉的谬误，是一种可称为「**类型混淆**」的谬误。要想把「类型」这一课题解释透彻，足足需要一整卷专书；况且本书的宗旨在于避开这门学问中仍然晦暗不明、聚讼纷纭的部分，专为初学者的便利而把那些堪可作为数学上业已确立之真理接受下来的部分单列出来。而类型论断然不属于我们这门学科中业已定型而确凿无疑的部分：这一理论的许多内容至今仍处于雏形阶段，显得纷乱而晦涩。然而，必须有某种类型学说这一需求本身，却比该学说究竟应当采取何种精确形式要确定得多；尤其结合无穷公理来看，更是极易看清建立某种此类学说的必要性。\n\n举例来说，这种必要性可直接由[「最大基数悖论」]{#g-imp-c13-03}引出。我们在第八章已经看到，一个给定类所包含的子类数目恒大于该类的成员数目，并由此推知不存在最大的基数。然而，假如我们果真能够像刚才设想的那样，把个体、个体之类、个体之类的类等等全都相加合并进同一个大类之中，我们就会得到一个连它自身的各个子类也都是其成员的类。由一切可被计数的对象——无论属于何种种类的对象——所组成的那个总类，倘若果真存在这样一个类的话，就必定拥有一个尽可能大的基数。既然它的一切子类同时又都是它的成员，子类的数目便不可能多于成员的数目。于是我们便陷入了一个矛盾。',
        glosses: [
          {
            id: 'g-imp-c13-03',
            anchor: '「最大基数悖论」',
            content:
              '现代集合论通称「康托尔悖论」。康托尔本人早在 1897—1899 年致希尔伯特与戴德金的私下通信中便已发现：若设想一切基数或一切集合构成一个已完成的集合 Ω，则其幂集 2^Ω 的基数既须严格大于 Ω 的基数，又因 2^Ω 的每一元素皆属 Ω 而不得大于 Ω 的基数；康托尔遂区分可作集合处理的「超穷集合」与不可归为单一集合的「不一致杂多」。罗素在不知晓康托尔通信的情况下，于 1901 年春核验康托尔定理时独立发现了这一矛盾。',
          },
        ],
      },
      {
        id: 'imp-ch13-p08',
        type: 'paragraph',
        num: '§ 08',
        original:
          'When I first came upon this contradiction, in the year 1901, I attempted to discover some flaw in Cantor’s proof that there is no greatest cardinal, which we gave in Chapter VIII. Applying this proof to the supposed class of all imaginable objects, I was led to a new and simpler contradiction, namely, the following:—\n\nThe comprehensive class we are considering, which is to embrace everything, must embrace itself as one of its members. In other words, if there is such a thing as “everything,” then “everything” is something, and is a member of the class “everything.” But normally a class is not a member of itself. Mankind, for example, is not a man. Form now the assemblage of all classes which are not members of themselves. This is a class: is it a member of itself or not? If it is, it is one of those classes that are not members of themselves, i.e. it is not a member of itself. If it is not, it is not one of those classes that are not members of themselves, i.e. it is a member of itself. Thus of the two hypotheses—that it is, and that it is not, a member of itself—each implies its contradictory. This is a contradiction.\n\nThere is no difficulty in manufacturing similar contradictions ad lib. The solution of such contradictions by the theory of types is set forth fully in Principia Mathematica,[2] and also, more briefly, in articles by the present author in the American Journal of Mathematics[3] and in the Revue de Métaphysique et de Morale.[4] For the present an outline of the solution must suffice.',
        zh: '1901 年我初次撞见这一矛盾时，曾试图在我们第八章给出的康托尔关于「不存在最大基数」的证明中寻找某处漏洞。当我把那个证明施用于所设想的「一切可想象对象之类」时，便被引向了一个更新也更简单的矛盾，即如下矛盾：\n\n我们正在考察的这个旨在囊括万物的包罗万象之类，必定也将它自身作为它的成员之一囊括在内。换言之，假如世上真有所谓「万物」，那么「万物」本身也是某物，因而也是「万物」这一类的成员。然而通常情况下，一个类并不是它自身的成员。例如，人类并不是一个人。现在，让我们[把一切不以自身为成员的类汇集起来]{#g-imp-c13-04}。这是一个类：试问，它是它自身的成员，还是不是它自身的成员？假如它是，那它就属于那些不以自身为成员的类之一，也就是说，它不是它自身的成员。假如它不是，那它就不属于那些不以自身为成员的类之列，也就是说，它是它自身的成员。于是，在「它是自身成员」与「它不是自身成员」这两个假设当中，每一个假设都蕴涵了它自己的矛盾命题。这便是一个矛盾。\n\n仿造诸如此类的矛盾可谓信手拈来，毫无困难。借助类型论消解这类矛盾的完整方案载于《数学原理》[^imp-fn-13-2]，本书作者发表于《美国数学杂志》[^imp-fn-13-3]与《形而上学与道德评论》[^imp-fn-13-4]上的论文亦作了较简明的阐述。就眼下而言，略述这一解法的梗概便已足够。',
        authorNotes: [
          {
            id: 'imp-fn-13-2',
            original:
              'Vol. i., Introduction, chap. ii., *12 and *20; vol. ii., Prefatory Statement.',
            zh: '第一卷，导论第二章，第 12 节与第 20 节；第二卷，卷首说明。',
          },
          {
            id: 'imp-fn-13-3',
            original:
              '“Mathematical Logic as based on the Theory of Types,” vol. xxx., 1908, pp. 222–262.',
            zh: '《以类型论为基础的数理逻辑》，第三十卷，1908 年，第 222—262 页。',
          },
          {
            id: 'imp-fn-13-4',
            original: '“Les paradoxes de la logique,” 1906, pp. 627–650.',
            zh: '《逻辑的悖论》，1906 年，第 627—650 页。',
          },
        ],
        glosses: [
          {
            id: 'g-imp-c13-04',
            anchor: '把一切不以自身为成员的类汇集起来',
            content:
              '即「罗素悖论」（R = {x : x ∉ x}，则 R ∈ R 当且仅当 R ∉ R）。该悖论直接击穿了素朴集合论的「无限制概括原则」（以为任一性质皆无条件决定一个同层级外延类）及弗雷格《算术基本规律》的第五条基本规律：1902 年 6 月罗素致信弗雷格通报此悖论，迫使弗雷格在第二卷卷末承认算术逻辑化大厦的根基动摇，亦催生了罗素分支类型论（1908）与策梅洛公理集合论的「分离公理」（1908）。',
          },
        ],
      },
      {
        id: 'imp-ch13-p09',
        type: 'paragraph',
        num: '§ 09',
        original:
          'The fallacy consists in the formation of what we may call “impure” classes, i.e. classes which are not pure as to “type.” As we shall see in a later chapter, classes are logical fictions, and a statement which appears to be about a class will only be significant if it is capable of translation into a form in which no mention is made of the class. This places a limitation upon the ways in which what are nominally, though not really, names for classes can occur significantly: a sentence or set of symbols in which such pseudo-names occur in wrong ways is not false, but strictly devoid of meaning. The supposition that a class is, or that it is not, a member of itself is meaningless in just this way. And more generally, to suppose that one class of individuals is a member, or is not a member, of another class of individuals will be to suppose nonsense; and to construct symbolically any class whose members are not all of the same grade in the logical hierarchy is to use symbols in a way which makes them no longer symbolise anything.\n\nThus if there are n individuals in the world, and 2^n classes of individuals, we cannot form a new class, consisting of both individuals and classes and having n+2^n members. In this way the attempt to escape from the need for the axiom of infinity breaks down. I do not pretend to have explained the doctrine of types, or done more than indicate, in rough outline, why there is need of such a doctrine. I have aimed only at saying just so much as was required in order to show that we cannot prove the existence of infinite numbers and classes by such conjurer’s methods as we have been examining. There remain, however, certain other possible methods which must be considered.',
        zh: '这一谬误就在于构造了所谓「不纯」的类，即在「类型」上不纯粹的类。正如我们在后面的章节中将要看到的，类是逻辑虚构；一条表面看来谈论某个类的陈述，唯有当它能够翻译成完全不提及该类的形式时，才是真正有意义的。这就对那些名义上（实则并非真正）充当类之名称的符号如何才能有意义地出现施加了严格限制：倘若一个句子或一串符号让这类伪名称以错误的方式出现，所得结果并不是假的，而是严格说来**毫无意义**。设想一个类是它自身的成员，或者设想它不是它自身的成员，恰恰就在这种意义上毫无意义。更一般地说，设想某一个个体之类是另一个个体之类的成员，或不是另一个个体之类的成员，都是胡言乱语；在符号上构造任何并非全体成员都处于逻辑层级同一等级上的类，都是在以使符号不再表征任何东西的方式滥用符号。\n\n因此，倘若世界上有 n 个个体，并有 2^n 个个体之类，我们绝不能把个体与类混在一起，另行拼出一个含有 n + 2^n 个成员的新类。企图借此逃避无穷公理的尝试就这样宣告破产了。我并不自诩已经解释清楚了类型学说，充其量只是粗线条地指明了为何需要这样一套学说而已。我的目的仅仅是点到为止，足以表明我们绝不能靠刚才审视过的那种变戏法手段来证明无穷数与无穷类的存在。不过，还有其他几种可能的证明途径仍须加以考察。',
      },
      {
        id: 'imp-ch13-p10',
        type: 'paragraph',
        num: '§ 10',
        original:
          'Various arguments professing to prove the existence of infinite classes are given in the Principles of Mathematics, §339 (p. 357). In so far as these arguments assume that, if n is an inductive cardinal, n is not equal to n+1, they have been already dealt with. There is an argument, suggested by a passage in Plato’s Parmenides, to the effect that, if there is such a number as 1, then 1 has being; but 1 is not identical with being, and therefore 1 and being are two, and therefore there is such a number as 2, and 2 together with 1 and being gives a class of three terms, and so on. This argument is fallacious, partly because “being” is not a term having any definite meaning, and still more because, if a definite meaning were invented for it, it would be found that numbers do not have being—they are, in fact, what are called “logical fictions,” as we shall see when we come to consider the definition of classes.\n\nThe argument that the number of numbers from 0 to n (both inclusive) is n+1 depends upon the assumption that up to and including n no number is equal to its successor, which, as we have seen, will not be always true if the axiom of infinity is false. It must be understood that the equation n=n+1, which might be true for a finite n if n exceeded the total number of individuals in the world, is quite different from the same equation as applied to a reflexive number. As applied to a reflexive number, it means that, given a class of n terms, this class is “similar” to that obtained by adding another term. But as applied to a number which is too great for the actual world, it merely means that there is no class of n individuals, and no class of n+1 individuals; it does not mean that, if we mount the hierarchy of types sufficiently far to secure the existence of a class of n terms, we shall then find this class “similar” to one of n+1 terms, for if n is inductive this will not be the case, quite independently of the truth or falsehood of the axiom of infinity.',
        zh: '《数学的原则》第 339 节（第 357 页）曾列举过若干种自称能够证明无穷类存在的论证。就这些论证暗中假定了「若 n 是归纳基数则 n 不等于 n + 1」而言，前文已经予以驳斥。另有一种[受到柏拉图《巴门尼德篇》某段文字的启发]{#g-imp-c13-05}而提出的论证，大意是说：倘若有 1 这样一个数，则 1 具有「存有」；然而 1 与「存有」并不同一，因此 1 与「存有」合起来便是两个东西，于是便有了 2 这样一个数；而 2 连同 1 与「存有」合起来又给出一个含三项的类，依此类推。这一论证是谬误的：部分原因在于「存有」并不是一个具有任何确定意义的词项；更深一层的原因则在于，哪怕人们为它强行拟造出某种确定意义，也会发现数根本不具有那种「存有」——事实上，正如我们后文考察类的定义时将要看到的，数乃是所谓的「逻辑虚构」。\n\n至于断言「从 0 到 n（首尾均含在内）的数的个数是 n + 1」的那种论证，则依赖于假定直至 n 并包含 n 在内没有任何数等于其自身的后继；而正如我们方才所见，倘若无穷公理为假，这项假定便不会永远成立。必须认清，当有穷数 n 超出世界上个体的总数时可能成真的等式 n = n + 1，与施用于反射数时的同一个等式截然不同。当施用于反射数时，它的意思是：给定一个含 n 项的类，该类与添入另一项后所得的类「相似」。而当施用于一个对现实世界而言过大的有穷数时，它仅仅意味着世上既没有含 n 个个体的类，也没有含 n + 1 个个体的类；这绝不意味着当我们沿着类型层级攀升得足够高、从而确保了含 n 项之类的存在时，会发现这个类与含 n + 1 项的类「相似」——因为只要 n 是归纳数，无论无穷公理是真是假，这种事都绝不会发生。',
        glosses: [
          {
            id: 'g-imp-c13-05',
            anchor: '受到柏拉图《巴门尼德篇》某段文字的启发',
            content:
              '典出柏拉图《巴门尼德篇》第二组假设（142b—144a）：巴门尼德论证「存在的一」既含「一」又含「存在」，二者相异遂成「二」，进而叠生出「三」与无穷多的数。罗素在 1903 年《数学的原则》第 339 节曾一度采信此说，试图不借经验前提而由纯逻辑推出无穷多对象的存在，此处系对其早年柏拉图主义旧说的正式清算。',
          },
        ],
      },
      {
        id: 'imp-ch13-p11',
        type: 'paragraph',
        num: '§ 11',
        original:
          'There is an argument employed by both Bolzano[5] and Dedekind[6] to prove the existence of reflexive classes. The argument, in brief, is this: An object is not identical with the idea of the object, but there is (at least in the realm of being) an idea of any object. The relation of an object to the idea of it is one-one, and ideas are only some among objects. Hence the relation “idea of” constitutes a reflexion of the whole class of objects into a part of itself, namely, into that part which consists of ideas. Accordingly, the class of objects and the class of ideas are both infinite. This argument is interesting, not only on its own account, but because the mistakes in it (or what I judge to be mistakes) are of a kind which it is instructive to note. The main error consists in assuming that there is an idea of every object. It is, of course, exceedingly difficult to decide what is meant by an “idea”; but let us assume that we know. We are then to suppose that, starting (say) with Socrates, there is the idea of Socrates, and then the idea of the idea of Socrates, and so on ad inf. Now it is plain that this is not the case in the sense that all these ideas have actual empirical existence in people’s minds. Beyond the third or fourth stage they become mythical. If the argument is to be upheld, the “ideas” intended must be Platonic ideas laid up in heaven, for certainly they are not on earth. But then it at once becomes doubtful whether there are such ideas. If we are to know that there are, it must be on the basis of some logical theory, proving that it is necessary to a thing that there should be an idea of it. We certainly cannot obtain this result empirically, or apply it, as Dedekind does, to “meine Gedankenwelt”—the world of my thoughts.',
        zh: '[波尔查诺与戴德金二人都曾采用过一种论证]{#g-imp-c13-06}[^imp-fn-13-5][^imp-fn-13-6]，试图用来证明反射类的存在。简言之，这一论证如下：一个对象并不等同于关于该对象的观念，但（至少在存有界中）对于任何对象都存在一个关于它的观念。对象对关于它之观念的关系是一一关系，而观念又仅仅是全体对象中的一部分。因此，「关于……的观念」这一关系便把整个对象之类反射进了它自身的一部分，即由全体观念组成的那一部分。由此可见，对象之类与观念之类二者都是无穷的。这一论证颇富兴味，不仅在于它本身，还在于其中所犯的错误（或者依我判断属于错误的地方）极具借镜意义。其最主要的错误在于假定每一个对象都有一个关于它的观念。要确定「观念」一词究竟是什么意思自然极其困难；但且假定我们已经明白它的意思。按照这一论证，我们就得设想：从（比方说）苏格拉底出发，有关于苏格拉底的观念，接着又有关于「关于苏格拉底的观念」的观念，如此以至无穷。然而显而易见，若就所有这些观念都在人们的头脑中具有实际的经验存在而言，事实绝非如此。超出第三层或第四层之后，它们就纯属子虚乌有的神话了。倘若非要维持这一论证，它所指的「观念」就只能是高悬天界的柏拉图式理念，因为人间断乎没有这样的东西。可这样一来，世上究竟有没有此类理念便立刻成了疑问。如果我们竟能确知其有，也必定是依据某套逻辑理论，证明凡一事物必有关于它的一个理念存在。我们绝不可能从经验上得出这一结果，更不可能像戴德金那样将其施用于「meine Gedankenwelt」——即「我的思想世界」。',
        authorNotes: [
          {
            id: 'imp-fn-13-5',
            original: 'Bolzano, Paradoxien des Unendlichen, 13.',
            zh: '波尔查诺，《无穷悖论》，第 13 节。',
          },
          {
            id: 'imp-fn-13-6',
            original: 'Dedekind, Was sind und was sollen die Zahlen? No. 66.',
            zh: '戴德金，《数是什么且应当是什么？》，第 66 节。',
          },
        ],
        glosses: [
          {
            id: 'g-imp-c13-06',
            anchor: '波尔查诺与戴德金二人都曾采用过一种论证',
            content:
              '伯纳德·波尔查诺（Bernard Bolzano，1781—1848），波希米亚逻辑学家与分析学家，在遗著《无穷悖论》（1851）第 13 节由客观命题 A 构造「A 为真」的无穷真命题链；戴德金则在《数是什么且应当是什么？》（1888）第 66 节定理中将「我的思想世界」（meine Gedankenwelt，一切可思事物之总系统）中的任意元素 s 映为「s 可作为我思想的对象」这一思想 s′，宣称由此给出了无穷集存在性的严格逻辑证明。',
          },
        ],
      },
      {
        id: 'imp-ch13-p12',
        type: 'paragraph',
        num: '§ 12',
        original:
          'If we were concerned to examine fully the relation of idea and object, we should have to enter upon a number of psychological and logical inquiries, which are not relevant to our main purpose. But a few further points should be noted. If “idea” is to be understood logically, it may be identical with the object, or it may stand for a description (in the sense to be explained in a subsequent chapter). In the former case the argument fails, because it was essential to the proof of reflexiveness that object and idea should be distinct. In the second case the argument also fails, because the relation of object and description is not one-one: there are innumerable correct descriptions of any given object. Socrates (e.g.) may be described as “the master of Plato,” or as “the philosopher who drank the hemlock,” or as “the husband of Xantippe.” If—to take up the remaining hypothesis—“idea” is to be interpreted psychologically, it must be maintained that there is not any one definite psychological entity which could be called the idea of the object: there are innumerable beliefs and attitudes, each of which could be called an idea of the object in the sense in which we might say “my idea of Socrates is quite different from yours,” but there is not any central entity (except Socrates himself) to bind together various “ideas of Socrates,” and thus there is not any such one-one relation of idea and object as the argument supposes. Nor, of course, as we have already noted, is it true psychologically that there are ideas (in however extended a sense) of more than a tiny proportion of the things in the world. For all these reasons, the above argument in favour of the logical existence of reflexive classes must be rejected.',
        zh: '倘若我们要全面考察观念与对象的关系，就不得不踏入一系列同我们的主要宗旨无关的心理学与逻辑学探究之中。不过还有几点值得顺带指出。如果从逻辑意义上去理解「观念」，那么它要么与对象本身同一，要么代表一个摹状词（其涵义将在后面一章中解说）。在前一种情形下，上述论证归于失效，因为对象与观念彼此相异乃是证明反射性必不可少的前提。在后一种情形下，该论证同样失效，因为对象与摹状词之间的关系并非一一关系：对于任何一个给定对象，都有数不胜数的正确摹状词。举例来说，苏格拉底既可以被摹状为「柏拉图的老师」，也可以被摹状为「饮毒芹汁自尽的哲学家」，还可以被摹状为「克珊西佩的丈夫」。最后再看剩下的一种假设——倘若从心理学意义上去解释「观念」，那就必须指出，根本不存在任何单一确定的心理实体配称为关于该对象的**那唯一**观念：世上有无数种信念与态度，在「我对苏格拉底的观念与你大不相同」这种说法的意义上，其中每一种都可以称为关于该对象的一个观念，但除了苏格拉底本人之外，并不存在任何居于核心的心理实体把形形色色的「关于苏格拉底的观念」捆绑为一，因而也就根本不存在该论证所假定的那种观念与对象间的一一关系。况且，正如我们方才已经指出的，从心理学事实上说，世界上绝大多数事物也根本没有与之对应的观念（无论把「观念」一词放得多宽），拥有对应观念的事物只占微乎其微的一小部分。基于以上种种理由，上述企图论证反射类在逻辑上必然存在的论证必须予以摒弃。',
      },
      {
        id: 'imp-ch13-p13',
        type: 'paragraph',
        num: '§ 13',
        original:
          'It might be thought that, whatever may be said of logical arguments, the empirical arguments derivable from space and time, the diversity of colours, etc., are quite sufficient to prove the actual existence of an infinite number of particulars. I do not believe this. We have no reason except prejudice for believing in the infinite extent of space and time, at any rate in the sense in which space and time are physical facts, not mathematical fictions. We naturally regard space and time as continuous, or, at least, as compact; but this again is mainly prejudice. The theory of “quanta” in physics, whether true or false, illustrates the fact that physics can never afford proof of continuity, though it might quite possibly afford disproof. The senses are not sufficiently exact to distinguish between continuous motion and rapid discrete succession, as anyone may discover in a cinema. A world in which all motion consisted of a series of small finite jerks would be empirically indistinguishable from one in which motion was continuous. It would take up too much space to defend these theses adequately; for the present I am merely suggesting them for the reader’s consideration. If they are valid, it follows that there is no empirical reason for believing the number of particulars in the world to be infinite, and that there never can be; also that there is at present no empirical reason to believe the number to be finite, though it is theoretically conceivable that some day there might be evidence pointing, though not conclusively, in that direction.\n\nFrom the fact that the infinite is not self-contradictory, but is also not demonstrable logically, we must conclude that nothing can be known a priori as to whether the number of things in the world is finite or infinite. The conclusion is, therefore, to adopt a Leibnizian phraseology, that some of the possible worlds are finite, some infinite, and we have no means of knowing to which of these two kinds our actual world belongs. The axiom of infinity will be true in some possible worlds and false in others; whether it is true or false in this world, we cannot tell.',
        zh: '或许还会有人以为，不管逻辑论证如何，从空间与时间、色彩的多样性等等引出的经验论证，总足以证明现实中存在着无穷多个殊相了吧。我并不相信这一点。至少在空间与时间作为物理事实而非数学虚构的意义上，除了成见之外，我们没有任何理由相信空间与时间在广延上无穷无尽。我们自然而然会把空间与时间看作连续的，或者至少看作稠密的；但这同样主要是成见使然。[物理学中的「量子」理论]{#g-imp-c13-07}，无论其最终是真是假，都清楚表明了一桩事实：物理学永远不可能提供连续性的证明，尽管它颇有可能提供连续性的反证。正如任何人在电影院里都能亲身发觉的那样，人类感官的精确度根本不足以分辨连续运动与快速离散相继。一个一切运动皆由一连串微小有穷跃动所组成的世界，在经验上同运动连续的世界是毫无二致、无法区分的。要为这些论断作充分辩护未免太占篇幅；眼下我只是将它们提出来供读者思考。倘若这些论断成立，便可推出：目前既没有任何经验理由让人相信世界上殊相的数目是无穷的，而且永远也不可能有这样的经验理由；同时目前也没有任何经验理由让人相信这一数目是有穷的，尽管在理论上可以设想，有朝一日或许会出现指向有穷方向的（虽非决定性的）证据。\n\n既然无穷并非自相矛盾，同时在逻辑上又无法加以证明，我们就不得不作结说：关于世界上事物的数目究竟是有穷还是无穷，我们不可能有任何先天的认识。因此，借用莱布尼茨式的措辞来说，结论便是：在一切可能世界当中，有些可能世界是有穷的，有些可能世界是无穷的，而我们无从知晓我们所处的现实世界究竟属于这两类中的哪一类。无穷公理在某些可能世界中为真，在另一些可能世界中为假；至于它在这个现实世界中究竟为真还是为假，我们无从断定。',
        glosses: [
          {
            id: 'g-imp-c13-07',
            anchor: '物理学中的「量子」理论',
            content:
              '指普朗克（1900）辐射能量子假说、爱因斯坦（1905）光量子说及玻尔（1913）定态跃迁原子模型所代表的早期量子论。1918 年量子力学矩阵与波动力学形式体系还未诞生，罗素已敏锐援引量子跃迁的非连续图景，论证时空与物理运动的连续性并非经验必然事实。',
          },
        ],
      },
      {
        id: 'imp-ch13-p14',
        type: 'paragraph',
        num: '§ 14',
        original:
          'Throughout this chapter the synonyms “individual” and “particular” have been used without explanation. It would be impossible to explain them adequately without a longer disquisition on the theory of types than would be appropriate to the present work, but a few words before we leave this topic may do something to diminish the obscurity which would otherwise envelop the meaning of these words.\n\nIn an ordinary statement we can distinguish a verb, expressing an attribute or relation, from the substantives which express the subject of the attribute or the terms of the relation. “Cæsar lived” ascribes an attribute to Cæsar; “Brutus killed Cæsar” expresses a relation between Brutus and Cæsar. Using the word “subject” in a generalised sense, we may call both Brutus and Cæsar subjects of this proposition: the fact that Brutus is grammatically subject and Cæsar object is logically irrelevant, since the same occurrence may be expressed in the words “Cæsar was killed by Brutus,” where Cæsar is the grammatical subject. Thus in the simpler sort of proposition we shall have an attribute or relation holding of or between one, two or more “subjects” in the extended sense. (A relation may have more than two terms: e.g. “A gives B to C” is a relation of three terms.) Now it often happens that, on a closer scrutiny, the apparent subjects are found to be not really subjects, but to be capable of analysis; the only result of this, however, is that new subjects take their places. It also happens that the verb may grammatically be made subject: e.g. we may say, “Killing is a relation which holds between Brutus and Cæsar.” But in such cases the grammar is misleading, and in a straightforward statement, following the rules that should guide philosophical grammar, Brutus and Cæsar will appear as the subjects and killing as the verb.',
        zh: '纵贯本章，我们一直在未加解释的情况下交替使用「个体」与「殊相」这两个同义词。若不就类型论展开一番超出本书体例的长篇专题论述，原本不可能对它们作出充分的解释；但在告别这一话题之前略赘数语，或许多少有助于驱散原本笼罩在这两个词涵义之上的迷雾。\n\n在一条普通的陈述句中，我们可以把表达属性或关系的动词，同表达属性之主词或关系之各项的名词区分开来。「恺撒曾活在世上」把一项属性归诸恺撒；「布鲁图斯刺杀了恺撒」则表达了布鲁图斯与恺撒之间的一种关系。在广义上使用「主词」一词，我们可以把布鲁图斯与恺撒二者都称为这条命题的主词：布鲁图斯在语法上充当主语、恺撒充当宾语这一事实在逻辑上毫不相干，因为同一桩事件也可以表述为「恺撒被布鲁图斯刺杀了」，而在后一句中恺撒成了语法主语。因此，在较简单的一类命题中，我们总会看到某项属性或某种关系对一个、两个或更多个广义「主词」成立，或在它们之间成立。（关系可以具有两项以上的项：例如「A 把 B 给 C」便是一个三项关系。）然而经常见到的情形是，一旦细加审视，那些表面上的主词便被发现并非真正的主词，而是可以进一步加以分析的；不过这样分析的唯一结果，无非是由另一些新的主词站出来接替它们的位置。此外也常有把动词在语法上变成主语的情形：例如我们可以说，「刺杀是在布鲁图斯与恺撒之间成立的一种关系」。但在这一类场合，普通语法具有误导性；倘若遵循理当指引哲学语法的准则作出直截了当的陈述，布鲁图斯与恺撒仍将作为主词出现，而刺杀则作为动词出现。',
      },
      {
        id: 'imp-ch13-p15',
        type: 'paragraph',
        num: '§ 15',
        original:
          'We are thus led to the conception of terms which, when they occur in propositions, can only occur as subjects, and never in any other way. This is part of the old scholastic definition of substance; but persistence through time, which belonged to that notion, forms no part of the notion with which we are concerned. We shall define “proper names” as those terms which can only occur as subjects in propositions (using “subject” in the extended sense just explained). We shall further define “individuals” or “particulars” as the objects that can be named by proper names. (It would be better to define them directly, rather than by means of the kind of symbols by which they are symbolised; but in order to do that we should have to plunge deeper into metaphysics than is desirable here.) It is, of course, possible that there is an endless regress: that whatever appears as a particular is really, on closer scrutiny, a class or some kind of complex. If this be the case, the axiom of infinity must of course be true. But if it be not the case, it must be theoretically possible for analysis to reach ultimate subjects, and it is these that give the meaning of “particulars” or “individuals.” It is to the number of these that the axiom of infinity is assumed to apply. If it is true of them, it is true of classes of them, and classes of classes of them, and so on; similarly if it is false of them, it is false throughout this hierarchy. Hence it is natural to enunciate the axiom concerning them rather than concerning any other stage in the hierarchy. But whether the axiom is true or false, there seems no known method of discovering.',
        zh: '循此思路，我们便被引向了这样一类项的概念：当它们出现在命题中时，只能作为主词出现，绝不能以任何其他方式出现。这本是[经院哲学旧日关于「实体」之定义的一部分]{#g-imp-c13-08}；只不过旧实体概念中所包含的「在时间中持存」那一特征，丝毫不属于我们此处所关切的概念。我们将把「**专名**」定义为在命题中只能作为主词（按刚才解释过的广义「主词」而言）出现的那些词项。我们进一步把「**个体**」或「**殊相**」定义为能够用专名加以命名的对象。（直接定义它们，而不是借表征它们的那类符号去定义它们，固然更好；但那样做就不得不更深地扎进形而上学之中，超出了本书所宜涉足的范围。）当然，也存在无穷倒退的可能性：即无论什么东西表面上看似一个殊相，细加审视之下其实都是一个类或某种复合体。倘若果真如此，无穷公理当然必定为真。但倘若并非如此，分析在理论上就必定能够抵达终极主词，而赋予「殊相」或「个体」以确切涵义的正是这些终极主词。无穷公理所针对的，正是这类终极主词的数目。倘若无穷公理对它们为真，那么对它们所成的类、类的类等等便全都为真；同理，倘若无穷公理对它们为假，那么纵贯整个逻辑层级也便全都为假。因此，针对个体而不是针对层级中的其他任何阶段来陈述无穷公理，乃是最自然不过的事。至于这条公理究竟是真是假，目前看来还没有任何已知的方法能够查明。',
        glosses: [
          {
            id: 'g-imp-c13-08',
            anchor: '经院哲学旧日关于「实体」之定义的一部分',
            content:
              '源出亚里士多德《范畴篇》第五章（2a11—14）对「第一实体」的定义（「既不述说一个主词、亦不依存于一个主词之中的东西」），经波爱修斯与托马斯·阿奎那传衍为经院哲学的实体（substantia）准则。罗素同年在伦敦宣读的《逻辑原子主义哲学》（1918）中据此阐述逻辑原子主义：剥离传统实体历经时间而不灭的形而上学设定，将瞬时感官张本（如一片色斑、一声响动）视作只能由逻辑专名指称的终极殊相。',
          },
        ],
      },
    ],
  },
  {
    id: 'ch14-incompatibility-and-the-theory-of-deduction',
    roman: 'XIV',
    titleOriginal: 'Chapter XIV. Incompatibility and the Theory of Deduction',
    titleZh: '第十四章 不相容性与演绎理论',
    aiModel: 'Gemini-4-Carbon',
    blocks: [
      {
        id: 'imp-ch14-p01',
        type: 'paragraph',
        num: '§ 01',
        original:
          'We have now explored, somewhat hastily it is true, that part of the philosophy of mathematics which does not demand a critical examination of the idea of class. In the preceding chapter, however, we found ourselves confronted by problems which make such an examination imperative. Before we can undertake it, we must consider certain other parts of the philosophy of mathematics, which we have hitherto ignored. In a synthetic treatment, the parts which we shall now be concerned with come first: they are more fundamental than anything that we have discussed hitherto. Three topics will concern us before we reach the theory of classes, namely: (1) the theory of deduction, (2) propositional functions, (3) descriptions. Of these, the third is not logically presupposed in the theory of classes, but it is a simpler example of the kind of theory that is needed in dealing with classes. It is the first topic, the theory of deduction, that will concern us in the present chapter.',
        zh: '到目前为止，我们已经探索了——诚然不免有些匆促——数理哲学中无须对「类」这一观念作批判性审视的那一部分。然而在前一章中，我们发现自己面对的种种难题，已使这样一番批判性审视变得势在必行。在正式着手这项工作之前，我们还必须先考察数理哲学中迄今一直搁置未谈的另外几个部分。在综合式的演绎论述中，我们现在所要关注的这些部分本应排在最前面：它们比我们迄今讨论过的任何内容都更加根本。在抵达类的理论之前，我们将依次探讨三个课题：（1）演绎理论，（2）命题函数，（3）摹状词。在这三者当中，第三个课题虽然在逻辑上不为类的理论所预设，但对于处理类所需的那种理论而言，它提供了一个更为简明的范例。本章所要探讨的，便是其中第一个课题，即演绎理论。',
      },
      {
        id: 'imp-ch14-p02',
        type: 'paragraph',
        num: '§ 02',
        original:
          'Mathematics is a deductive science: starting from certain premisses, it arrives, by a strict process of deduction, at the various theorems which constitute it. It is true that, in the past, mathematical deductions were often greatly lacking in rigour; it is true also that perfect rigour is a scarcely attainable ideal. Nevertheless, in so far as rigour is lacking in a mathematical proof, the proof is defective; it is no defence to urge that common sense shows the result to be correct, for if we were to rely upon that, it would be better to dispense with argument altogether, rather than bring fallacy to the rescue of common sense. No appeal to common sense, or “intuition,” or anything except strict deductive logic, ought to be needed in mathematics after the premisses have been laid down.\n\nKant, having observed that the geometers of his day could not prove their theorems by unaided argument, but required an appeal to the figure, invented a theory of mathematical reasoning according to which the inference is never strictly logical, but always requires the support of what is called “intuition.” The whole trend of modern mathematics, with its increased pursuit of rigour, has been against this Kantian theory. The things in the mathematics of Kant’s day which cannot be proved, cannot be known—for example, the axiom of parallels. What can be known, in mathematics and by mathematical methods, is what can be deduced from pure logic. What else is to belong to human knowledge must be ascertained otherwise—empirically, through the senses or through experience in some form, but not a priori. The positive grounds for this thesis are to be found in Principia Mathematica, passim; a controversial defence of it is given in the Principles of Mathematics. We cannot here do more than refer the reader to those works, since the subject is too vast for hasty treatment. Meanwhile, we shall assume that all mathematics is deductive, and proceed to inquire as to what is involved in deduction.',
        zh: '数学是一门演绎科学：它从若干前提出发，经由严格的演绎过程，抵达构成这门科学的各条定理。诚然，在过去，数学推演往往严重缺乏严密性；同样诚然的是，十全十美的严密性是一个几乎难以企及的理想。尽管如此，一项数学证明只要在严密性上有所欠缺，这项证明就是有缺陷的；声称常识足以表明其结论正确，绝不能成为替它开脱的辩护，因为倘若我们真要倚仗常识，那还不如干脆彻底取消论证，也好过搬出谬误来替常识解围。在数学中，一旦前提确立下来，除严格的演绎逻辑之外，绝不应当再需要诉诸常识、「直观」或其他任何东西。\n\n[康德观察到他那个时代的几何学家无法单靠论证证明定理，而必须诉诸图形]{#g-imp-c14-01}，遂发明了一套数学推理理论，断言数学推论从来不是严格逻辑的，而总是需要所谓「直观」的支撑。现代数学日益追求严密性的整个发展趋向，一直都在反驳康德的这套理论。康德时代的数学中那些无法加以证明的东西，也是无法作为纯粹数学真理被人知晓的东西——例如平行公理。在数学中、凭借数学方法所能知晓的，唯有能够从纯粹逻辑演绎出来的东西。人类知识中的其余一切内容，都必须通过别的途径来查明——即通过感官或通过某种形式的经验，以经验方式去查明，而绝不能先天地获知。支持这一论断的正面根据散见于《数学原理》全书各处；针对各方异议的论辩性辩护则载于《数学的原则》。鉴于这一课题过于宏大，不容草率敷衍，我们在此只能请读者参阅上述两部著作。眼下我们将假定一切数学皆为演绎的，进而追问演绎之中究竟包含着哪些要素。',
        glosses: [
          {
            id: 'g-imp-c14-01',
            anchor: '康德观察到他那个时代的几何学家无法单靠论证证明定理，而必须诉诸图形',
            content:
              '康德在《纯粹理性批判》「先验方法论」（A716/B744）中以欧几里得《几何原本》第一卷第 32 命题（三角形三内角之和等于两直角）为例，指出哲学家单凭三角形概念分析不出这一结论，唯有几何学家在空间先天直观中画出图形、延长一边并作平行辅助线方能完成证明；实则欧氏原本之所以必须诉诸图形，系因欠缺帕施与希尔伯特后来补足的顺序（介于）公理。',
          },
        ],
      },
      {
        id: 'imp-ch14-p03',
        type: 'paragraph',
        num: '§ 03',
        original:
          'In deduction, we have one or more propositions called premisses, from which we infer a proposition called the conclusion. For our purposes, it will be convenient, when there are originally several premisses, to amalgamate them into a single proposition, so as to be able to speak of the premiss as well as of the conclusion. Thus we may regard deduction as a process by which we pass from knowledge of a certain proposition, the premiss, to knowledge of a certain other proposition, the conclusion. But we shall not regard such a process as logical deduction unless it is correct, i.e. unless there is such a relation between premiss and conclusion that we have a right to believe the conclusion if we know the premiss to be true. It is this relation that is chiefly of interest in the logical theory of deduction.',
        zh: '在演绎中，我们有一个或多个称为**前提**的命题，并由之推论出一个称为**结论**的命题。就我们的目的而言，当原先有若干个前提时，为方便起见不妨将它们合并为单一一个合取命题，以便既能单称那个结论，也能单称**那个**前提。于是，我们可以把演绎视作这样一个过程：借此我们从对某一命题（前提）的知识，过渡到对另一命题（结论）的知识。但除非这一过程是正确的——亦即除非在前提与结论之间存在着某种关系，使我们在确知前提为真时有权相信结论亦为真——否则我们便不把这样的过程视作逻辑演绎。在关于演绎的逻辑理论中，最令人关注的正是这一关系。',
      },
      {
        id: 'imp-ch14-p04',
        type: 'paragraph',
        num: '§ 04',
        original:
          'In order to be able validly to infer the truth of a proposition, we must know that some other proposition is true, and that there is between the two a relation of the sort called “implication,” i.e. that (as we say) the premiss “implies” the conclusion. (We shall define this relation shortly.) Or we may know that a certain other proposition is false, and that there is a relation between the two of the sort called “disjunction,” expressed by “p or q,”[1] so that the knowledge that the one is false allows us to infer that the other is true. Again, what we wish to infer may be the falsehood of some proposition, not its truth. This may be inferred from the truth of another proposition, provided we know that the two are “incompatible,” i.e. that if one is true, the other is false. It may also be inferred from the falsehood of another proposition, in just the same circumstances in which the truth of the other might have been inferred from the truth of the one; i.e. from the falsehood of p we may infer the falsehood of q, when q implies p. All these four are cases of inference. When our minds are fixed upon inference, it seems natural to take “implication” as the primitive fundamental relation, since this is the relation which must hold between p and q if we are to be able to infer the truth of q from the truth of p. But for technical reasons this is not the best primitive idea to choose. Before proceeding to primitive ideas and definitions, let us consider further the various functions of propositions suggested by the above-mentioned relations of propositions.',
        zh: '为了能够有效地推论出某一命题为真，我们必须知道另一命题为真，并且知道在这两个命题之间存在着所谓「蕴涵」那一类关系，亦即（照我们通常的说法）前提「蕴涵」结论。（我们马上就会定义这一关系。）或者，我们也可以知道另一命题为假，并且知道在二者之间存在着所谓「析取」那一类关系——表达为「p 或 q」[^imp-fn-14-1]——使得确知其中一个为假便容许我们推知另一个为真。又或者，我们想要推知的可能是某一命题为假，而不是它为真。只要知道两个命题彼此「不相容」——即若其中一个为真，另一个必为假——便可以从另一命题为真推知该命题为假。此外，也可以从另一命题为假推知该命题为假，其条件恰与本可由后者之真推知前者之真的条件相同；也就是说，当 q 蕴涵 p 时，由 p 为假便可推知 q 为假。以上四种都是推论的情形。当我们把注意力集中在推论上时，似乎很自然会把「蕴涵」选作最基本的初始关系，因为要想从 p 之真推知 q 之真，在 p 与 q 之间必须成立的正是这一关系。然而出于技术上的原因，它并不是最值得选用的初始观念。在正式进入初始观念与定义之前，让我们先进一步考察由上述几种命题间关系所提示的各种命题之函数。',
        authorNotes: [
          {
            id: 'imp-fn-14-1',
            original:
              'We shall use the letters p, q, r, s, t to denote variable propositions.',
            zh: '我们将用字母 p, q, r, s, t 表示可变命题。',
          },
        ],
      },
      {
        id: 'imp-ch14-p05',
        type: 'paragraph',
        num: '§ 05',
        original:
          'The simplest of such functions is the negative, “not-p.” This is that function of p which is true when p is false, and false when p is true. It is convenient to speak of the truth of a proposition, or its falsehood, as its “truth-value”[2]; i.e. truth is the “truth-value” of a true proposition, and falsehood of a false one. Thus not-p has the opposite truth-value to p.\n\nWe may take next disjunction, “p or q.” This is a function whose truth-value is truth when p is true and also when q is true, but is falsehood when both p and q are false.\n\nNext we may take conjunction, “p and q.” This has truth for its truth-value when p and q are both true; otherwise it has falsehood for its truth-value.\n\nTake next incompatibility, i.e. “p and q are not both true.” This is the negation of conjunction; it is also the disjunction of the negations of p and q, i.e. it is “not-p or not-q.” Its truth-value is truth when p is false and likewise when q is false; its truth-value is falsehood when p and q are both true.\n\nLast take implication, i.e. “p implies q,” or “if p, then q.” This is to be understood in the widest sense that will allow us to infer the truth of q if we know the truth of p. Thus we interpret it as meaning: “Unless p is false, q is true,” or “either p is false or q is true.” (The fact that “implies” is capable of other meanings does not concern us; this is the meaning which is convenient for us.) That is to say, “p implies q” is to mean “not-p or q”: its truth-value is to be truth if p is false, likewise if q is true, and is to be falsehood if p is true and q is false.',
        zh: '这类函数中最简单的是否定式，「非 p」。这是关于 p 的这样一个函数：当 p 为假时它为真，当 p 为真时它为假。为方便起见，我们把一个命题的真或假[称为它的「真值」]{#g-imp-c14-02}[^imp-fn-14-2]；也就是说，「真」是真命题的「真值」，「假」则是假命题的真值。于是，非 p 具有与 p 相反的真值。\n\n接下来看**析取**，「p 或 q」。当 p 为真时它的真值为真，当 q 为真时它的真值亦为真，唯当 p 与 q 二者皆假时它的真值为假。\n\n再看**合取**，「p 且 q」。当 p 与 q 二者皆真时它的真值为真；在其他一切情形下它的真值皆为假。\n\n接着看**不相容**，即「p 与 q 不都为真」。它是合取的否定；同时也是 p 的否定与 q 的否定的析取，即「非 p 或非 q」。当 p 为假时它的真值为真，当 q 为假时它的真值同样为真；当 p 与 q 二者皆真时它的真值为假。\n\n最后看**蕴涵**，即「p 蕴涵 q」，或「若 p，则 q」。应当在「只要确知 p 为真便容许我们推知 q 为真」这一条件下尽可能宽泛的意义上去理解它。因此，我们把它解释为意指：「除非 p 为假，否则 q 为真」，或者「要么 p 为假，要么 q 为真」。（英语日常语词「蕴涵」还可以有其他含义这一事实与我们无关；眼下这种含义才是对我们最便利的含义。）也就是说，[「p 蕴涵 q」意指「非 p 或 q」]{#g-imp-c14-03}：若 p 为假，其真值为真；若 q 为真，其真值同样为真；唯当 p 为真而 q 为假时，其真值为假。',
        authorNotes: [
          {
            id: 'imp-fn-14-2',
            original: 'This term is due to Frege.',
            zh: '这一术语归功于弗雷格。',
          },
        ],
        glosses: [
          {
            id: 'g-imp-c14-02',
            anchor: '称为它的「真值」',
            content:
              '德文 Wahrheitswert，由弗雷格在《函数与概念》（1891）中首创：弗雷格将命题（陈述句）视作以「真」（das Wahre）或「假」（das Falsche）为指称的复合符号，使逻辑联结词得以被严格处理为从真值映射到真值的函数。',
          },
          {
            id: 'g-imp-c14-03',
            anchor: '「p 蕴涵 q」意指「非 p 或 q」',
            content:
              '即「实质蕴涵」（material implication）。这一纯真值定义最早由公元前四世纪古希腊麦加拉学派逻辑学家斐洛（Philo of Megara）提出，现代由弗雷格《概念文字》（1879）重新确立，《数学原理》记作 p ⊃ q。注意此处的「或」（析取）均为相容析取，即当 p 与 q 同真时「p 或 q」亦为真。',
          },
        ],
      },
      {
        id: 'imp-ch14-p06',
        type: 'paragraph',
        num: '§ 06',
        original:
          'We have thus five functions: negation, disjunction, conjunction, incompatibility, and implication. We might have added others, for example, joint falsehood, “not-p and not-q,” but the above five will suffice. Negation differs from the other four in being a function of one proposition, whereas the others are functions of two. But all five agree in this, that their truth-value depends only upon that of the propositions which are their arguments. Given the truth or falsehood of p, or of p and q (as the case may be), we are given the truth or falsehood of the negation, disjunction, conjunction, incompatibility, or implication. A function of propositions which has this property is called a “truth-function.”\n\nThe whole meaning of a truth-function is exhausted by the statement of the circumstances under which it is true or false. “Not-p,” for example, is simply that function of p which is true when p is false, and false when p is true: there is no further meaning to be assigned to it. The same applies to “p or q” and the rest. It follows that two truth-functions which have the same truth-value for all values of the argument are indistinguishable. For example, “p and q” is the negation of “not-p or not-q” and vice versa; thus either of these may be defined as the negation of the other. There is no further meaning in a truth-function over and above the conditions under which it is true or false.',
        zh: '至此我们共有五种函数：否定、析取、合取、不相容与蕴涵。我们原本还可以添上其他几种，例如同假（「非 p 且非 q」），但上面这五种便已足够。否定与其余四种的区别在于它是关于单一命题的一元函数，而其余四种则是关于两个命题的二元函数。不过这五种函数在以下这一点上完全一致：它们的真值仅仅取决于充当其自变元的那些命题的真值。一旦给定了 p 的真假，或者（视情形而定）给定了 p 与 q 的真假，其否定、析取、合取、不相容或蕴涵的真假也就随之确定了。具备这一性质的命题之函数，称为「**真值函数**」。\n\n一个真值函数的全部意义，已被陈述它在何种情况下为真、何种情况下为假的规定彻底穷尽。举例来说，「非 p」纯粹就是当 p 为假时为真、当 p 为真时为假的那个关于 p 的函数：除此之外再无任何其他意义可赋予它。「p 或 q」以及其余几个函数也莫不如此。由此可以推出，对于自变元的一切取值都具有相同真值的两个真值函数是毫无二致、不可区分的。例如，「p 且 q」是「非 p 或非 q」的否定，反之亦然；因此其中任何一个都可以定义为另一个的否定。在一个真值函数中，除了使它为真或为假的真值条件之外，再没有任何更深一层的意义。',
      },
      {
        id: 'imp-ch14-p07',
        type: 'paragraph',
        num: '§ 07',
        original:
          'It is clear that the above five truth-functions are not all independent. We can define some of them in terms of others. There is no great difficulty in reducing the number to two; the two chosen in Principia Mathematica are negation and disjunction. Implication is then defined as “not-p or q”; incompatibility as “not-p or not-q”; conjunction as the negation of incompatibility. But it has been shown by Sheffer[3] that we can be content with one primitive idea for all five, and by Nicod[4] that this enables us to reduce the primitive propositions required in the theory of deduction to two non-formal principles and one formal one. For this purpose, we may take as our one indefinable either incompatibility or joint falsehood. We will choose the former.\n\nOur primitive idea, now, is a certain truth-function called “incompatibility,” which we will denote by p/q. Negation can be at once defined as the incompatibility of a proposition with itself, i.e. “not-p” is defined as “p/p.” Disjunction is the incompatibility of not-p and not-q, i.e. it is (p/p) | (q/q). Implication is the incompatibility of p and not-q, i.e. p | (q/q). Conjunction is the negation of incompatibility, i.e. it is (p/q) | (p/q). Thus all our four other functions are defined in terms of incompatibility.',
        zh: '显而易见，上述五种真值函数并非彼此全部独立。我们可以用其中几种来定义另外几种。把初始函数的数目缩减到两个并不费事；《数学原理》所选定的两个便是否定与析取。随后，蕴涵被定义为「非 p 或 q」；不相容被定义为「非 p 或非 q」；合取则被定义为不相容的否定。然而，[谢弗已经证明，对于全部五种真值函数，我们只需满足于一个初始观念即可]{#g-imp-c14-04}[^imp-fn-14-3]；尼科又进一步证明[^imp-fn-14-4]，这一做法使我们能够把演绎理论所需的初始命题缩减为两条非形式原则与唯一一条形式原则。为此，我们可以从「不相容」与「同假」二者之中任选其一充当唯一的未定义概念。我们在此选择前者。\n\n现在，我们的唯一初始观念是称为「不相容」的某个真值函数，我们将其记作 p/q。否定立刻可以定义为一个命题与它自身的不相容，亦即将「非 p」定义为「p/p」。析取是非 p 与非 q 的不相容，即 (p/p) | (q/q)。蕴涵是 p 与非 q 的不相容，即 p | (q/q)。合取则是不相容的否定，即 (p/q) | (p/q)。就这样，其余四种真值函数全都用不相容定义出来了。',
        authorNotes: [
          {
            id: 'imp-fn-14-3',
            original: 'Trans. Am. Math. Soc., vol. xiv. pp. 481–488.',
            zh: '《美国数学会汇刊》，第十四卷，第 481—488 页。',
          },
          {
            id: 'imp-fn-14-4',
            original: 'Proc. Camb. Phil. Soc., vol. xix., i., January 1917.',
            zh: '《剑桥哲学学会会报》，第十九卷第一期，1917 年 1 月。',
          },
        ],
        glosses: [
          {
            id: 'g-imp-c14-04',
            anchor: '谢弗已经证明，对于全部五种真值函数，我们只需满足于一个初始观念即可',
            content:
              '亨利·莫里斯·谢弗（Henry Maurice Sheffer，1882—1964）于 1913 年论文中证明单凭「不相容」（与非 NAND，后世通称「谢弗竖线」p | q，原版排印中在同一公式内交替以斜线 / 与竖线 | 区分括号层级）或「同假」（或非 NOR）一个联结词即可表达一切真值函数。罗素在剑桥的学生、法国青年逻辑学家让·尼科（Jean Nicod，1893—1924）继而于 1917 年仅凭谢弗竖线将命题演算公理压缩为单条形式公理；罗素在 1925 年《数学原理》第二版导论中将此誉为纯粹逻辑最重大的简化突破。',
          },
        ],
      },
      {
        id: 'imp-ch14-p08',
        type: 'paragraph',
        num: '§ 08',
        original:
          'It is obvious that there is no limit to the manufacture of truth-functions, either by introducing more arguments or by repeating arguments. What we are concerned with is the connection of this subject with inference.\n\nIf we know that p is true and that p implies q, we can proceed to assert q. There is always unavoidably something psychological about inference: inference is a method by which we arrive at new knowledge, and what is not psychological about it is the relation which allows us to infer correctly; but the actual passage from the assertion of p to the assertion of q is a psychological process, and we must not seek to represent it in purely logical terms.\n\nIn mathematical practice, when we infer, we have always some expression containing variable propositions, say p and q, which is known, in virtue of its form, to be true for all values of p and q; we have also some other expression, part of the former, which is also known to be true for all values of p and q; and in virtue of the principles of inference, we are able to drop this part of our original expression, and assert what is left. This somewhat abstract account may be made clearer by a few examples.',
        zh: '显而易见，无论通过引入更多自变元，还是通过重复原有自变元，真值函数的构造都是永无止境的。我们所关切的是这一课题与推论之间的联系。\n\n倘若我们知道 p 为真，又知道 p 蕴涵 q，我们便可以进而断定 q。在推论之中，总无可避免地带有某种心理学成分：推论是我们借以抵达新知识的一种方法，其中不属于心理学的部分，是容许我们正确作出推论的那种客观逻辑关系；但从断定 p 实际过渡到断定 q 这一行动本身，却是一个心理过程，我们绝不可企图用纯粹逻辑词项去表征这一心理过渡。\n\n在数学实践中，每当我们进行推论时，手头总有某个含有可变命题（比方说 p 与 q）的表达式，单凭其形式便已知它对于 p 与 q 的一切取值皆为真；同时手头又有另一个构成前一表达式之一部分的表达式，同样已知它对于 p 与 q 的一切取值皆为真；凭借推论原则，我们便能够卸掉原表达式中的这一部分，而单独断定余下的部分。举几个例子，便可以把这段略显抽象的说明讲得更加清楚。',
      },
      {
        id: 'imp-ch14-p09',
        type: 'paragraph',
        num: '§ 09',
        original:
          'Let us assume that we know the five formal principles of deduction enumerated in Principia Mathematica. (M. Nicod has reduced these to one, but as it is a complicated proposition, we will begin with the five.) These five propositions are as follows:—\n\n(1) “p or p” implies p—i.e. if either p is true or p is true, then p is true.\n\n(2) q implies “p or q”—i.e. the disjunction “p or q” is true when one of its alternatives is true.\n\n(3) “p or q” implies “q or p.” This would not be required if we had a theoretically more perfect notation, since in the conception of disjunction there is no order involved, so that “p or q” and “q or p” should be identical. But since our symbols, in any convenient form, inevitably introduce an order, we need suitable assumptions for showing that the order is irrelevant.\n\n(4) If either p is true or “q or r” is true, then either q is true or “p or r” is true. (The twist in this proposition serves to increase its deductive power.)\n\n(5) If q implies r, then “p or q” implies “p or r.”',
        zh: '不妨假定我们已知[《数学原理》中所列举的五条形式演绎原则]{#g-imp-c14-05}。（尼科先生已将这五条缩减为一条，但鉴于那是一条相当复杂的命题，我们还是先从这五条谈起。）这五条命题如下：\n\n（1）「p 或 p」蕴涵 p——即若要么 p 为真、要么 p 为真，则 p 为真。\n\n（2）q 蕴涵「p 或 q」——即只要其中一个选言支为真，析取式「p 或 q」便为真。\n\n（3）「p 或 q」蕴涵「q 或 p」。倘若我们拥有一套在理论上更完美的记号法，这一条本不必要，因为在析取的概念中并不涉及先后次序，因而「p 或 q」与「q 或 p」理应完全同一。但由于我们的符号在任何便于书写的形态下都不可避免地引入了排列次序，我们就需要适当的假定来表明这一次序无关紧要。\n\n（4）若要么 p 为真、要么「q 或 r」为真，则要么 q 为真、要么「p 或 r」为真。（这条命题里故意扭转了一下次序，旨在增强它的演绎威力。）\n\n（5）若 q 蕴涵 r，则「p 或 q」蕴涵「p 或 r」。',
        glosses: [
          {
            id: 'g-imp-c14-05',
            anchor: '《数学原理》中所列举的五条形式演绎原则',
            content:
              '见《数学原理》第一卷第 1.2—1.6 条初始命题，依次简称重言律（Taut）、添加律（Add）、置换律（Perm）、结合律（Assoc）与求和律（Sum）。1926 年，希尔伯特的助手保罗·贝尔奈斯（Paul Bernays）借助多值真值表方法严格证明：其中第（4）条结合律可由（1）（2）（3）（5）四条推出，并非独立公理；其余四条则彼此完全独立且对经典命题演算具备完备性。',
          },
        ],
      },
      {
        id: 'imp-ch14-p10',
        type: 'paragraph',
        num: '§ 10',
        original:
          'These are the formal principles of deduction employed in Principia Mathematica. A formal principle of deduction has a double use, and it is in order to make this clear that we have cited the above five propositions. It has a use as the premiss of an inference, and a use as establishing the fact that the premiss implies the conclusion. In the schema of an inference we have a proposition p, and a proposition “p implies q,” from which we infer q. Now when we are concerned with the principles of deduction, our apparatus of primitive propositions has to yield both the p and the “p implies q” of our inferences. That is to say, our rules of deduction are to be used, not only as rules, which is their use for establishing “p implies q,” but also as substantive premisses, i.e. as the p of our schema. Suppose, for example, we wish to prove that if p implies q, then if q implies r it follows that p implies r. We have here a relation of three propositions which state implications. Put\n\n    p_1 = p implies q, p_2 = q implies r, p_3 = p implies r.\n\nThen we have to prove that p_1 implies that p_2 implies p_3. Now take the fifth of our above principles, substitute not-p for p, and remember that “not-p or q” is by definition the same as “p implies q.” Thus our fifth principle yields:\n\n    “If q implies r, then ‘p implies q’ implies ‘p implies r,’” i.e. “p_2 implies that p_1 implies p_3.” Call this proposition A.\n\nBut the fourth of our principles, when we substitute not-p, not-q, for p and q, and remember the definition of implication, becomes:\n\n    “If p implies that q implies r, then q implies that p implies r.”\n\nWriting p_2 in place of p, p_1 in place of q, and p_3 in place of r, this becomes:\n\n    “If p_2 implies that p_1 implies p_3, then p_1 implies that p_2 implies p_3.” Call this B.\n\nNow we proved by means of our fifth principle that\n\n    “p_2 implies that p_1 implies p_3,” which was what we called A.\n\nThus we have here an instance of the schema of inference, since A represents the p of our scheme, and B represents the “p implies q.” Hence we arrive at q, namely,\n\n    “p_1 implies that p_2 implies p_3,”\n\nwhich was the proposition to be proved. In this proof, the adaptation of our fifth principle, which yields A, occurs as a substantive premiss; while the adaptation of our fourth principle, which yields B, is used to give the form of the inference. The formal and material employments of premisses in the theory of deduction are closely intertwined, and it is not very important to keep them separated, provided we realise that they are in theory distinct.',
        zh: '以上便是《数学原理》所采用的五条形式演绎原则。一条形式演绎原则具有双重用途，我们之所以引述上面这五条命题，正是为了把这一点说清楚。它既可用作一次推论的实质前提，又可用以确立「前提蕴涵结论」这一事实。在推论的基本图式中，我们有一个命题 p，还有一个命题「p 蕴涵 q」，由此推论出 q。而当我们处理演绎本身的基本原则时，我们这套初始命题装置必须同时提供推论中的 p 与「p 蕴涵 q」。也就是说，我们的演绎规则不仅要当作规则来使用（即用来确立「p 蕴涵 q」），还要当作实质前提来使用（即充当推论图式中的 p）。举例来说，假定我们想要证明：若 p 蕴涵 q，则只要 q 蕴涵 r，便可推出 p 蕴涵 r。这里涉及三个陈述蕴涵关系的命题之间的关系。令\n\np₁ = p 蕴涵 q，p₂ = q 蕴涵 r，p₃ = p 蕴涵 r。\n\n于是我们要证明的便是：p₁ 蕴涵「p₂ 蕴涵 p₃」。现在取上述第五条原则，用非 p 代换其中的 p，并牢记按定义「非 p 或 q」与「p 蕴涵 q」是同一回事。于是第五条原则便给出：\n\n「若 q 蕴涵 r，则『p 蕴涵 q』蕴涵『p 蕴涵 r』」，亦即「p₂ 蕴涵『p₁ 蕴涵 p₃』」。不妨称此命题为 A。\n\n另一方面，当我们在第四条原则中分别用非 p、非 q 代换 p 与 q，并牢记蕴涵的定义时，它便化为：\n\n「若 p 蕴涵『q 蕴涵 r』，则 q 蕴涵『p 蕴涵 r』。」\n\n用 p₂ 代换其中的 p，用 p₁ 代换 q，用 p₃ 代换 r，上式便成为：\n\n「若 p₂ 蕴涵『p₁ 蕴涵 p₃』，则 p₁ 蕴涵『p₂ 蕴涵 p₃』。」不妨称此命题为 B。\n\n而刚才我们已经凭借第五条原则证明了：\n\n「p₂ 蕴涵『p₁ 蕴涵 p₃』」，也就是我们称为 A 的那个命题。\n\n于是这里便得到了推论基本图式的一个实例，因为 A 代表图式中的 p，而 B 则代表「p 蕴涵 q」。由此我们便推得图式中的 q，即：\n\n「p₁ 蕴涵『p₂ 蕴涵 p₃』」，\n\n这正是待证的命题。在这段证明中，由第五条原则改写而得的 A 是作为实质前提出现的；由第四条原则改写而得的 B 则是用来提供此次推论之蕴涵形式的。在演绎理论中，前提的形式用法与实质用法紧密交织在一起；只要我们认识到二者在理论上有别，实际推演中倒无须处处拘泥于将二者强行分开。',
      },
      {
        id: 'imp-ch14-p11',
        type: 'paragraph',
        num: '§ 11',
        original:
          'The earliest method of arriving at new results from a premiss is one which is illustrated in the above deduction, but which itself can hardly be called deduction. The primitive propositions, whatever they may be, are to be regarded as asserted for all possible values of the variable propositions p, q, r which occur in them. We may therefore substitute for (say) p any expression whose value is always a proposition, e.g. not-p, “s implies t,” and so on. By means of such substitutions we really obtain sets of special cases of our original proposition, but from a practical point of view we obtain what are virtually new propositions. The legitimacy of substitutions of this kind has to be insured by means of a non-formal principle of inference.[5]',
        zh: '从某一前提得出新结果的最早一步方法，在上述推演中已经有所体现，但它本身却很难称为演绎。无论所选的初始命题是什么，它们都应当被视作对于其中出现的可变命题 p, q, r 的一切可能取值加以断定。因此，我们可以把任何取值恒为命题的表达式——例如非 p、「s 蕴涵 t」等等——代入（比方说）p 的位置。凭借这类代换，从理论上说我们得到的只是原命题的一批特例，但从实际效果来看，我们却得到了不啻全新的命题。这类代换的正当性，[必须借助一条非形式的推演原则来加以担保]{#g-imp-c14-06}[^imp-fn-14-5]。',
        authorNotes: [
          {
            id: 'imp-fn-14-5',
            original:
              'No such principle is enunciated in Principia Mathematica or in M. Nicod’s article mentioned above. But this would seem to be an omission.',
            zh: '无论在《数学原理》中，还是在上述尼科先生的论文中，均未明确陈述这样一条原则。但这看来是一处疏漏。',
          },
        ],
        glosses: [
          {
            id: 'g-imp-c14-06',
            anchor: '必须借助一条非形式的推演原则来加以担保',
            content:
              '即现代数理逻辑中的「代入规则」（Rule of Uniform Substitution）。罗素所谓「非形式原则」（即关于形式系统的元语言推理规则，如分离规则与代入规则），不同于系统内部以逻辑符号写出的形式公理。《数学原理》（1910）第一卷仅显式列出了分离规则（第 1.1 条「凡为真命题所蕴涵者亦为真」），而未将命题变元的一致代入单列为推演规则，罗素此处明确补正了这一元逻辑缺漏。',
          },
        ],
      },
      {
        id: 'imp-ch14-p12',
        type: 'paragraph',
        num: '§ 12',
        original:
          'We may now state the one formal principle of inference to which M. Nicod has reduced the five given above. For this purpose we will first show how certain truth-functions can be defined in terms of incompatibility. We saw already that\n\np | (q/q) means “p implies q.”\n\nWe now observe that\n\np | (q/r) means “p implies both q and r.”\n\nFor this expression means “p is incompatible with the incompatibility of q and r,” i.e. “p implies that q and r are not incompatible,” i.e. “p implies that q and r are both true”—for, as we saw, the conjunction of q and r is the negation of their incompatibility.\n\nObserve next that t | (t/t) means “t implies itself.” This is a particular case of p | (q/q).\n\nLet us write p̅ for the negation of p; thus p̅/̅s̅ will mean the negation of p/s, i.e. it will mean the conjunction of p and s. It follows that\n\n    (s/q) | p̅/̅s̅\n\nexpresses the incompatibility of s/q with the conjunction of p and s; in other words, it states that if p and s are both true, s/q is false, i.e. s and q are both true; in still simpler words, it states that p and s jointly imply s and q jointly.\n\n    Now, put P = p | (q/r),\n    π = t | (t/t),\n    Q = (s/q) | p̅/̅s̅.\n\nThen M. Nicod’s sole formal principle of deduction is\n\n    P | π/Q,\n\nin other words, P implies both π and Q.\n\nHe employs in addition one non-formal principle belonging to the theory of types (which need not concern us), and one corresponding to the principle that, given p, and given that p implies q, we can assert q. This principle is:\n\n“If p | (r/q) is true, and p is true, then q is true.” From this apparatus the whole theory of deduction follows, except in so far as we are concerned with deduction from or to the existence or the universal truth of “propositional functions,” which we shall consider in the next chapter.',
        zh: '现在我们可以把尼科先生将上述五条形式原则归约而成的唯一一条形式推论原则陈述出来了。为此，我们先来说明如何用不相容来表达若干复合真值函数。前面我们已经看到：\n\np | (q/q) 意为「p 蕴涵 q」。\n\n现在进一步注意：\n\np | (q/r) 意为「p 同时蕴涵 q 与 r」。\n\n因为这个表达式的意思是「p 与『q 和 r 的不相容』不相容」，亦即「p 蕴涵 q 与 r 并非不相容」，也就是「p 蕴涵 q 与 r 二者皆真」——因为正如前文所见，q 与 r 的合取正是二者不相容的否定。\n\n其次注意，t | (t/t) 意为「t 蕴涵其自身」。这只是 p | (q/q) 的一个特例。\n\n不妨把 p 的否定简记为 p̅；于是 p̅/̅s̅ 便表示 p/s 的否定，亦即表示 p 与 s 的合取。由此可知：\n\n(s/q) | p̅/̅s̅\n\n表达的是 s/q 同「p 与 s 之合取」的不相容；换言之，它断定若 p 与 s 二者皆真，则 s/q 为假，亦即 s 与 q 二者皆真；用更简明的话来说，它断定 p 与 s 联合起来蕴涵 s 与 q 联合起来。\n\n现在令：\n\nP = p | (q/r)，\n\nπ = t | (t/t)，\n\nQ = (s/q) | p̅/̅s̅。\n\n于是，尼科先生唯一的一条形式演绎原则便是：\n\n**P | π/Q**，\n\n换言之，P 同时蕴涵 π 与 Q。\n\n除此之外，他还采用了属于类型论的一条非形式原则（此处无须深究），以及对应于「给定 p，且给定 p 蕴涵 q，便可断定 q」的另一条非形式推演规则。这条规则是：\n\n**「若 p | (r/q) 为真，且 p 为真，则 q 为真。」**\n\n单凭这套精简的装置，便可以推演出整个演绎理论——当然，涉及从「命题函数」的存在性或普遍真理性出发、或推向其存在性或普遍真理性的那部分量词演绎除外，那是我们下一章将要考察的主题。',
      },
      {
        id: 'imp-ch14-p13',
        type: 'paragraph',
        num: '§ 13',
        original:
          'There is, if I am not mistaken, a certain confusion in the minds of some authors as to the relation, between propositions, in virtue of which an inference is valid. In order that it may be valid to infer q from p, it is only necessary that p should be true and that the proposition “not-p or q” should be true. Whenever this is the case, it is clear that q must be true. But inference will only in fact take place when the proposition “not-p or q” is known otherwise than through knowledge of not-p or knowledge of q. Whenever p is false, “not-p or q” is true, but is useless for inference, which requires that p should be true. Whenever q is already known to be true, “not-p or q” is of course also known to be true, but is again useless for inference, since q is already known, and therefore does not need to be inferred. In fact, inference only arises when “not-p or q” can be known without our knowing already which of the two alternatives it is that makes the disjunction true. Now, the circumstances under which this occurs are those in which certain relations of form exist between p and q. For example, we know that if r implies the negation of s, then s implies the negation of r. Between “r implies not-s” and “s implies not-r” there is a formal relation which enables us to know that the first implies the second, without having first to know that the first is false or to know that the second is true. It is under such circumstances that the relation of implication is practically useful for drawing inferences.',
        zh: '倘若我没有看错的话，关于两个命题之间究竟凭借何种关系才使一次推论有效，某些学者的头脑中存在着一定的混淆。为了使从 p 推论出 q 有效，唯一必要的条件是 p 为真，并且命题「非 p 或 q」也为真。每当满足这一条件时，q 显然必定为真。然而，唯有当我们并非经由「已知非 p 为真」或「已知 q 为真」这两个途径、而是经由其他途径获知「非 p 或 q」为真时，实际的推论才会发生。每当 p 为假时，「非 p 或 q」固然为真，却对推论毫无用处，因为推论要求前提 p 必须为真。每当预先已知 q 为真时，「非 p 或 q」当然也已知为真，但对推论同样毫无用处，因为 q 既然早已知道，也就用不着再去推论了。事实上，唯有当我们无须预先知晓究竟是哪一个选言支使该析取式成真，便能预先知晓「非 p 或 q」为真时，推论才会真正发生。而出现这种情况的场合，正是 p 与 q 之间存在某种形式关系的场合。举例来说，我们知道：若 r 蕴涵 s 的否定，则 s 蕴涵 r 的否定。在「r 蕴涵非 s」与「s 蕴涵非 r」之间存在着一种形式关系，使我们无须预先知道前者为假或预先知道后者为真，便能确知前者蕴涵后者。正是在这一类场合下，蕴涵关系在实际上才对作出推论派得上用场。',
      },
      {
        id: 'imp-ch14-p14',
        type: 'paragraph',
        num: '§ 14',
        original:
          'But this formal relation is only required in order that we may be able to know that either the premiss is false or the conclusion is true. It is the truth of “not-p or q” that is required for the validity of the inference; what is required further is only required for the practical feasibility of the inference. Professor C. I. Lewis[6] has especially studied the narrower, formal relation which we may call “formal deducibility.” He urges that the wider relation, that expressed by “not-p or q,” should not be called “implication.” That is, however, a matter of words. Provided our use of words is consistent, it matters little how we define them. The essential point of difference between the theory which I advocate and the theory advocated by Professor Lewis is this: He maintains that, when one proposition q is “formally deducible” from another p, the relation which we perceive between them is one which he calls “strict implication,” which is not the relation expressed by “not-p or q” but a narrower relation, holding only when there are certain formal connections between p and q. I maintain that, whether or not there be such a relation as he speaks of, it is in any case one that mathematics does not need, and therefore one that, on general grounds of economy, ought not to be admitted into our apparatus of fundamental notions; that, whenever the relation of “formal deducibility” holds between two propositions, it is the case that we can see that either the first is false or the second true, and that nothing beyond this fact is necessary to be admitted into our premisses; and that, finally, the reasons of detail which Professor Lewis adduces against the view which I advocate can all be met in detail, and depend for their plausibility upon a covert and unconscious assumption of the point of view which I reject. I conclude, therefore, that there is no need to admit as a fundamental notion any form of implication not expressible as a truth-function.',
        zh: '然而，需要这种形式关系，仅仅是为了使我们能够**获知**「要么前提为假，要么结论为真」。推论本身的**有效性**所要求的，只是「非 p 或 q」为真；除此之外的进一步要求，仅仅是推论在实践上的**可行性**所要求的。[C. I. 刘易斯教授专门研究了这一较窄的形式关系]{#g-imp-c14-07}[^imp-fn-14-6]——我们不妨称之为「形式可演绎性」。他力主不应当把由「非 p 或 q」所表达的那种较宽泛的关系称为「蕴涵」。不过这只是字眼之争罢了。只要我们的用词前后一贯，怎样定义字眼本无关宏旨。我所主张的理论与刘易斯教授所主张的理论之间真正的实质分歧在于：他认为，当一个命题 q 可以从另一个命题 p「形式地演绎出来」时，我们在二者之间所察觉到的关系是他所谓「**严格蕴涵**」，它并非由「非 p 或 q」所表达的那种关系，而是一种更窄的关系，唯有当 p 与 q 之间存在特定形式关联时才成立。我则认为，无论世上究竟有没有他所说的那样一种关系，反正数学根本不需要它，因此根据普遍的思想经济原则，不应当将它纳入我们的基本概念装置之中；每当两个命题之间成立「形式可演绎性」关系时，我们总能看出要么第一个命题为假、要么第二个命题为真，而在我们的前提中根本无须接纳超出这一事实之外的任何东西；最后，刘易斯教授为反驳我所主张的观点而援引的各项具体理由，都可以逐条予以回应，那些理由之所以看似言之成理，全在于暗中不自觉地预设了我所拒斥的那种立场。因此我得出结论：没有任何必要把某种无法表达为真值函数的蕴涵形式接纳为基本概念。',
        authorNotes: [
          {
            id: 'imp-fn-14-6',
            original:
              'See Mind, vol. xxi., 1912, pp. 522–531; and vol. xxiii., 1914, pp. 240–247.',
            zh: '参见《心灵》，第二十一卷，1912 年，第 522—531 页；第二十三卷，1914 年，第 240—247 页。',
          },
        ],
        glosses: [
          {
            id: 'g-imp-c14-07',
            anchor: 'C. I. 刘易斯教授专门研究了这一较窄的形式关系',
            content:
              '克拉伦斯·欧文·刘易斯（Clarence Irving Lewis，1883—1964），美国哲学家与现代模态逻辑开创者。他在原注所引 1912 年论文《蕴涵与逻辑代数》及 1918 年专著《符号逻辑概览》中批评《数学原理》的实质蕴涵会导致「假命题蕴涵一切命题」「真命题为一切命题所蕴涵」等有悖日常推论直觉的结果，遂引入不可还原为外延真值函数的模态词「不可能」，开创了严格蕴涵与现代模态逻辑系统。',
          },
        ],
      },
    ],
  },
  {
    id: 'ch15-propositional-functions',
    roman: 'XV',
    titleOriginal: 'Chapter XV. Propositional Functions',
    titleZh: '第十五章 命题函数',
    aiModel: 'Gemini-4-Carbon',
    blocks: [
      {
        id: 'imp-ch15-p01',
        type: 'paragraph',
        num: '§ 01',
        original:
          'When, in the preceding chapter, we were discussing propositions, we did not attempt to give a definition of the word “proposition.” But although the word cannot be formally defined, it is necessary to say something as to its meaning, in order to avoid the very common confusion with “propositional functions,” which are to be the topic of the present chapter.\n\nWe mean by a “proposition” primarily a form of words which expresses what is either true or false. I say “primarily,” because I do not wish to exclude other than verbal symbols, or even mere thoughts if they have a symbolic character. But I think the word “proposition” should be limited to what may, in some sense, be called “symbols,” and further to such symbols as give expression to truth and falsehood. Thus “two and two are four” and “two and two are five” will be propositions, and so will “Socrates is a man” and “Socrates is not a man.” The statement: “Whatever numbers a and b may be, (a+b)^2 = a^2 + 2ab + b^2” is a proposition; but the bare formula “(a+b)^2 = a^2 + 2ab + b^2” alone is not, since it asserts nothing definite unless we are further told, or led to suppose, that a and b are to have all possible values, or are to have such-and-such values. The former of these is tacitly assumed, as a rule, in the enunciation of mathematical formulæ, which thus become propositions; but if no such assumption were made, they would be “propositional functions.” A “propositional function,” in fact, is an expression containing one or more undetermined constituents, such that, when values are assigned to these constituents, the expression becomes a proposition. In other words, it is a function whose values are propositions. But this latter definition must be used with caution. A descriptive function, e.g. “the hardest proposition in A’s mathematical treatise,” will not be a propositional function, although its values are propositions. But in such a case the propositions are only described: in a propositional function, the values must actually enunciate propositions.',
        zh: '前一章讨论命题时，我们并未尝试给「命题」一词下定义。尽管这个词无法作形式定义，却很有必要就它的涵义略作说明，以免陷入极常见的把命题同本章主题「**命题函数**」混为一谈的错误。\n\n我们所谓「**命题**」，首先是指表达非真即假之事的一串语词形式。我之所以说「首先」，是因为我并不想把语词以外的其他符号排除在外，甚至只要单纯的思想具有符号性质，也不必将其排除在外。但我认为，「命题」一词应当限定在某种意义上可称为「符号」的东西之内，而且进一步限定在表达真与假的那类符号之内。于是，「二加二等于四」与「二加二等于五」都是命题，「苏格拉底是人」与「苏格拉底不是人」也都是命题。「无论 a 与 b 是什么数，(a + b)² = a² + 2ab + b²」这一陈述是一个命题；但光秃秃的公式「(a + b)² = a² + 2ab + b²」本身却不是命题，因为除非进一步告知我们、或引导我们假定 a 与 b 应当取遍一切可能的值（或者应当取如此这般的特定值），否则它并没有断定任何确定的事情。在陈述数学公式时，人们通常不言而喻地默许了前一种全称假定，从而使那些公式成为了命题；但倘若不作此类假定，它们就只是「命题函数」。事实上，**「命题函数」是一个含有一个或多个未定成分的表达式，使得一旦给这些未定成分指派了确定的值，该表达式便成为一个命题**。换言之，它是以命题为其函数值的函数。不过后一种定义在使用时必须格外小心。像「A 的数学专著中最难的那条命题」这样的摹状函数，尽管随着 A 取值不同其函数值也是命题，它本身却并不是命题函数。因为在那样的情形下，各个命题只是被间接**摹状**出来而已；而在命题函数中，各个函数值必须直接**陈述**出命题本身。',
      },
      {
        id: 'imp-ch15-p02',
        type: 'paragraph',
        num: '§ 02',
        original:
          'Examples of propositional functions are easy to give: “x is human” is a propositional function; so long as x remains undetermined, it is neither true nor false, but when a value is assigned to x it becomes a true or false proposition. Any mathematical equation is a propositional function. So long as the variables have no definite value, the equation is merely an expression awaiting determination in order to become a true or false proposition. If it is an equation containing one variable, it becomes true when the variable is made equal to a root of the equation, otherwise it becomes false; but if it is an “identity” it will be true when the variable is any number. The equation to a curve in a plane or to a surface in space is a propositional function, true for values of the co-ordinates belonging to points on the curve or surface, false for other values. Expressions of traditional logic such as “all A is B” are propositional functions: A and B have to be determined as definite classes before such expressions become true or false.',
        zh: '命题函数的例子俯拾即是：「x 是人」就是一个命题函数；只要 x 保持未定，它便既不真也不假，而一旦给 x 指派了一个值，它就变成了一个真命题或假命题。任何数学方程都是一个命题函数。只要其中的变元尚未取定确切的值，该方程就只是一个有待确定以便成为真假命题的表达式。倘若那是一个含有一个变元的方程，当令变元等于方程的某个根时它便成真，否则便成假；倘若那是一个「恒等式」，那么当变元取任意数时它都将成真。平面内一条曲线的方程或空间中一张曲面的方程也是一个命题函数，对于曲线或曲面上各点所属的坐标取值成真，对于其他坐标取值成假。传统逻辑中诸如「凡 A 皆是 B」这样的表达式同样是命题函数：必须先把 A 与 B 确定为具体的类，这类表达式才会具有真假。',
      },
      {
        id: 'imp-ch15-p03',
        type: 'paragraph',
        num: '§ 03',
        original:
          'The notion of “cases” or “instances” depends upon propositional functions. Consider, for example, the kind of process suggested by what is called “generalisation,” and let us take some very primitive example, say, “lightning is followed by thunder.” We have a number of “instances” of this, i.e. a number of propositions such as: “this is a flash of lightning and is followed by thunder.” What are these occurrences “instances” of? They are instances of the propositional function: “If x is a flash of lightning, x is followed by thunder.” The process of generalisation (with whose validity we are fortunately not concerned) consists in passing from a number of such instances to the universal truth of the propositional function: “If x is a flash of lightning, x is followed by thunder.” It will be found that, in an analogous way, propositional functions are always involved whenever we talk of instances or cases or examples.',
        zh: '「事例」或「实例」的概念完全依赖于命题函数。不妨考察所谓「概括」所提示的那类过程，试举一个极其朴素的例子，比方说「闪电之后继之以雷鸣」。我们拥有它的若干个「实例」，即若干条诸如「这是一道闪电，且其后继之以雷鸣」的命题。试问，这些事件究竟是什么东西的「实例」？它们正是「若 x 是一道闪电，则 x 之后继之以雷鸣」这一命题函数的实例。概括的过程（所幸我们在此无须操心经验归纳概括的有效性问题），就在于从若干个这样的实例过渡到断定「若 x 是一道闪电，则 x 之后继之以雷鸣」这一命题函数普遍为真。不难发现，凡是我们谈论实例、事例或例证的地方，总以类似的方式牵涉着命题函数。',
      },
      {
        id: 'imp-ch15-p04',
        type: 'paragraph',
        num: '§ 04',
        original:
          'We do not need to ask, or attempt to answer, the question: “What is a propositional function?” A propositional function standing all alone may be taken to be a mere schema, a mere shell, an empty receptacle for meaning, not something already significant. We are concerned with propositional functions, broadly speaking, in two ways: first, as involved in the notions “true in all cases” and “true in some cases”; secondly, as involved in the theory of classes and relations. The second of these topics we will postpone to a later chapter; the first must occupy us now.\n\nWhen we say that something is “always true” or “true in all cases,” it is clear that the “something” involved cannot be a proposition. A proposition is just true or false, and there is an end of the matter. There are no instances or cases of “Socrates is a man” or “Napoleon died at St Helena.” These are propositions, and it would be meaningless to speak of their being true “in all cases.” This phrase is only applicable to propositional functions. Take, for example, the sort of thing that is often said when causation is being discussed. (We are not concerned with the truth or falsehood of what is said, but only with its logical analysis.) We are told that A is, in every instance, followed by B. Now if there are “instances” of A, A must be some general concept of which it is significant to say “x_1 is A,” “x_2 is A,” “x_3 is A,” and so on, where x_1, x_2, x_3 are particulars which are not identical one with another. This applies, e.g., to our previous case of lightning. We say that lightning (A) is followed by thunder (B). But the separate flashes are particulars, not identical, but sharing the common property of being lightning. The only way of expressing a common property generally is to say that a common property of a number of objects is a propositional function which becomes true when any one of these objects is taken as the value of the variable. In this case all the objects are “instances” of the truth of the propositional function—for a propositional function, though it cannot itself be true or false, is true in certain instances and false in certain others, unless it is “always true” or “always false.” When, to return to our example, we say that A is in every instance followed by B, we mean that, whatever x may be, if x is an A, it is followed by a B; that is, we are asserting that a certain propositional function is “always true.”',
        zh: '我们无须发问、也无须试图回答「命题函数本身究竟是什么？」这个问题。孤零零单摆在那里的一个命题函数，大可以被看作一个单纯的图式、一副空壳、一个盛放意义的空容器，而不是某种本身业已具备独立意义的东西。大体说来，我们从两个方面关注命题函数：第一，作为「在一切事例中为真」与「在某些事例中为真」这两个概念所包含的要素；第二，作为类与关系理论所包含的要素。其中第二个课题我们留待后面的章节再谈；现在必须先探讨第一个课题。\n\n当我们说某物「恒真」或「在一切事例中为真」时，显而易见，这里所涉的「某物」绝不可能是命题。一个命题要么为真、要么为假，事情到此便告终结。「苏格拉底是人」或「拿破仑死于圣赫勒拿岛」根本不存在什么不同的实例或事例。它们本身就是命题，谈论它们「在一切事例中」为真是毫无意义的。这一短语唯独适用于命题函数。试看人们在讨论因果律时常说的那一类话（我们在此不关心所说内容本身的真假，只关心对它的逻辑分析）。人们告诉我们：在每一个实例中，A 之后都继之以 B。既然 A 有许多「实例」，A 就必定是某个普遍概念，使得说「x₁ 是 A」、「x₂ 是 A」、「x₃ 是 A」等等是有意义的，其中 x₁, x₂, x₃ 是彼此并不相同的各个殊相。例如刚才闪电的例子便是如此。我们说闪电（A）之后继之以雷鸣（B）。然而每一道单独的闪光都是一个殊相，彼此并不同一，只是共享着作为闪电这一共同性质。要一般地表达一项共同性质，唯一的途径便是说：若干对象的共同性质是一个命题函数，当把其中任何一个对象取作变元的值时，该命题函数便成真。在这种情形下，所有这些对象都是该命题函数成真的「实例」——因为一个命题函数尽管自身无所谓真假，却（除非它是「恒真」或「恒假」的）在某些实例中为真，在另一些实例中为假。回到我们的例子上来，当我们说在每一个实例中 A 之后都继之以 B 时，我们的意思是：无论 x 是什么，若 x 是一个 A，它之后便继之以一个 B；换言之，我们是在断定某一个命题函数「恒真」。',
      },
      {
        id: 'imp-ch15-p05',
        type: 'paragraph',
        num: '§ 05',
        original:
          'Sentences involving such words as “all,” “every,” “a,” “the,” “some” require propositional functions for their interpretation. The way in which propositional functions occur can be explained by means of two of the above words, namely, “all” and “some.”\n\nThere are, in the last analysis, only two things that can be done with a propositional function: one is to assert that it is true in all cases, the other to assert that it is true in at least one case, or in some cases (as we shall say, assuming that there is to be no necessary implication of a plurality of cases). All the other uses of propositional functions can be reduced to these two. When we say that a propositional function is true “in all cases,” or “always” (as we shall also say, without any temporal suggestion), we mean that all its values are true. If “φx” is the function, and a is the right sort of object to be an argument to “φx,” then φa is to be true, however a may have been chosen. For example, “if a is human, a is mortal” is true whether a is human or not; in fact, every proposition of this form is true. Thus the propositional function “if x is human, x is mortal” is “always true,” or “true in all cases.” Or, again, the statement “there are no unicorns” is the same as the statement “the propositional function ‘x is not a unicorn’ is true in all cases.” The assertions in the preceding chapter about propositions, e.g. “‘p or q’ implies ‘q or p,’” are really assertions that certain propositional functions are true in all cases. We do not assert the above principle, for example, as being true only of this or that particular p or q, but as being true of any p or q concerning which it can be made significantly. The condition that a function is to be significant for a given argument is the same as the condition that it shall have a value for that argument, either true or false. The study of the conditions of significance belongs to the doctrine of types, which we shall not pursue beyond the sketch given in the preceding chapter.',
        zh: '凡包含「一切」、「每一个」、「一个」、「那个」、「有些」这类语词的句子，在解释时都离不开命题函数。借助上述语词中的两个——即「一切」与「有些」——便足以把命题函数出现的方式解说清楚。\n\n归根到底，对一个命题函数只能做两件事：一是断定它在一切事例中为真；二是断定它在至少一个事例中为真，或者照我们将要采用的说法，在「某些」事例中为真（此处假定该说法并不必然蕴涵事例不止一个）。命题函数的其余一切用法都可以还原为这两种。当我们说某个命题函数「在一切事例中」为真，或者说它「恒」真（我们也常这样说，其中丝毫不带时间意味）时，意思就是它的全部函数值皆为真。设「φx」为该函数，只要 a 属于适于充当「φx」之自变元的那一类对象，那么无论怎样选取 a，φa 都为真。例如，「若 a 是人，则 a 是会死的」，无论 a 本身是不是人，这句话都为真；事实上，具有这一形式的每一个命题都为真。因此，「若 x 是人，则 x 是会死的」这一命题函数便是「恒真」的，即「在一切事例中为真」。再如，「世上没有独角兽」这一陈述，等同于「命题函数『x 不是独角兽』在一切事例中为真」。前一章中关于命题的各项断定，例如「『p 或 q』蕴涵『q 或 p』」，实际上也都是断定某些命题函数在一切事例中为真。比方说，我们断定上述原则时，并非仅仅断定它对这一个或那一个特定的 p 或 q 为真，而是断定它对一切能使该陈述具有意义的 p 或 q 皆为真。一个函数对于某一给定自变元有意义的条件，等同于它对于该自变元拥有一个非真即假的函数值的条件。对有意义性之条件的研究属于类型学说，除了前一章已勾勒的梗概之外，我们在此不再深究。',
      },
      {
        id: 'imp-ch15-p06',
        type: 'paragraph',
        num: '§ 06',
        original:
          'Not only the principles of deduction, but all the primitive propositions of logic, consist of assertions that certain propositional functions are always true. If this were not the case, they would have to mention particular things or concepts—Socrates, or redness, or east and west, or what not—and clearly it is not the province of logic to make assertions which are true concerning one such thing or concept but not concerning another. It is part of the definition of logic (but not the whole of its definition) that all its propositions are completely general, i.e. they all consist of the assertion that some propositional function containing no constant terms is always true. We shall return in our final chapter to the discussion of propositional functions containing no constant terms. For the present we will proceed to the other thing that is to be done with a propositional function, namely, the assertion that it is “sometimes true,” i.e. true in at least one instance.\n\nWhen we say “there are men,” that means that the propositional function “x is a man” is sometimes true. When we say “some men are Greeks,” that means that the propositional function “x is a man and a Greek” is sometimes true. When we say “cannibals still exist in Africa,” that means that the propositional function “x is a cannibal now in Africa” is sometimes true, i.e. is true for some values of x. To say “there are at least n individuals in the world” is to say that the propositional function “α is a class of individuals and a member of the cardinal number n” is sometimes true, or, as we may say, is true for certain values of α. This form of expression is more convenient when it is necessary to indicate which is the variable constituent which we are taking as the argument to our propositional function. For example, the above propositional function, which we may shorten to “α is a class of n individuals,” contains two variables, α and n. The axiom of infinity, in the language of propositional functions, is: “The propositional function ‘if n is an inductive number, it is true for some values of α that α is a class of n individuals’ is true for all possible values of n.” Here there is a subordinate function, “α is a class of n individuals,” which is said to be, in respect of α, sometimes true; and the assertion that this happens if n is an inductive number is said to be, in respect of n, always true.',
        zh: '不仅是演绎的各条原则，逻辑的全部初始命题，也都是由断定某些命题函数恒真所组成的。倘若不然，它们就势必要提及特定的事物或特定的概念——如苏格拉底、红色、东与西之类——而显而易见，作出关于某一个此类事物或概念为真、关于另一个却不为真的断定，绝非逻辑的分内之事。逻辑定义的一部分（尽管并非其定义的全部），就在于它的一切命题都是彻底普遍的，也就是说，它们全都在于断定某个不含任何常项的命题函数恒真。我们将在最后一章重返不含常项之命题函数的讨论。眼下我们先转向对命题函数所能做的另一件事，即断定它「有时为真」，亦即在至少一个实例中为真。\n\n当我们说「有人」时，意思是命题函数「x 是人」有时为真。当我们说「有些人是希腊人」时，意思是命题函数「x 是人且是希腊人」有时为真。当我们说「非洲仍有食人族存在」时，意思是命题函数「x 是现今在非洲的食人族」有时为真，即对于 x 的某些取值为真。说「世界上至少有 n 个个体」，意思则是命题函数「α 是一个个体之类且是基数 n 的成员」有时为真，或者照我们另一种说法，对于 α 的某些取值为真。当需要指明究竟把哪一个可变成分当作所论命题函数的自变元时，后一种表达方式更为便利。举例来说，上面这个可简写为「α 是含 n 个个体之类」的命题函数包含两个变元 α 与 n。用命题函数的语言来表述，无穷公理便是：「命题函数『若 n 是归纳数，则 α 是含 n 个个体之类这一命题函数对于 α 的某些取值为真』对于 n 的一切可能取值为真。」在这里有一个从属函数「α 是含 n 个个体之类」，我们先就 α 而言断定它有时为真；随后又就 n 而言，断定「若 n 是归纳数则上述情况成立」恒真。',
      },
      {
        id: 'imp-ch15-p07',
        type: 'paragraph',
        num: '§ 07',
        original:
          'The statement that a function φx is always true is the negation of the statement that not-φx is sometimes true, and the statement that φx is sometimes true is the negation of the statement that not-φx is always true. Thus the statement “all men are mortals” is the negation of the statement that the function “x is an immortal man” is sometimes true. And the statement “there are unicorns” is the negation of the statement that the function “x is not a unicorn” is always true. [1] We say that φx is “never true” or “always false” if not-φx is always true. We can, if we choose, take one of the pair “always,” “sometimes” as a primitive idea, and define the other by means of the one and negation. Thus if we choose “sometimes” as our primitive idea, we can define: “‘φx is always true’ is to mean ‘it is false that not-φx is sometimes true.’” But for reasons connected with the theory of types it seems more correct to take both “always” and “sometimes” as primitive ideas, and define by their means the negation of propositions in which they occur. That is to say, assuming that we have already defined (or adopted as a primitive idea) the negation of propositions of the type to which φ x belongs, we define: “The negation of ‘φx always’ is ‘not-φx sometimes’; and the negation of ‘φx sometimes’ is ‘not-φx always.’” In like manner we can re-define disjunction and the other truth-functions, as applied to propositions containing apparent variables, in terms of the definitions and primitive ideas for propositions containing no apparent variables. Propositions containing no apparent variables are called “elementary propositions.” From these we can mount up step by step, using such methods as have just been indicated, to the theory of truth-functions as applied to propositions containing one, two, three ... variables, or any number up to n, where n is any assigned finite number. [2]',
        zh: '断定函数 φx 恒真的陈述，是断定非 φx 有时为真的陈述的否定；而断定 φx 有时为真的陈述，则是断定非 φx 恒真的陈述的否定。因此，「凡人皆会死」这一陈述，是「函数『x 是不死的人』有时为真」的否定；而「有独角兽」这一陈述，则是「函数『x 不是独角兽』恒真」的否定[^imp-fn-15-1]。若非 φx 恒真，我们便说 φx「永不为真」或「恒假」。如果我们愿意，原本可以从「恒」与「有时」这一对概念中任选其一作为初始观念，再借由它与否定来定义另一个。例如，若选定「有时」作为初始观念，便可以定义：「『φx 恒真』意指『非 φx 有时为真』为假。」然而，出于同类型论相关的理由，更恰当的做法似乎是把「恒」与「有时」二者双双采为初始观念，反过来借助它们去定义它们在其中出现的那些命题的否定。也就是说，假定我们已经定义了（或作为初始观念采纳了）φx 所属那一类型的命题的否定，我们便定义：「『φx 恒成立』的否定是『非 φx 有时成立』；『φx 有时成立』的否定则是『非 φx 恒成立』。」用同样的方式，我们可以依据针对不含表象变元之命题所确立的各项定义与初始观念，重新定义施用于[包含表象变元的命题]{#g-imp-c15-01}的析取及其他真值函数。不含任何表象变元的命题称为「**初等命题**」。从初等命题出发，运用刚才所指明的那类方法，我们便可以拾级而上，把真值函数理论一步步推广到含有一个、两个、三个……乃至多达 n 个（其中 n 为任意指定的有穷数）变元的命题之上[^imp-fn-15-2]。',
        authorNotes: [
          {
            id: 'imp-fn-15-1',
            original:
              'For linguistic reasons, to avoid suggesting either the plural or the singular, it is often convenient to say “φx is not always false” rather than “φx sometimes” or “φx is sometimes true.”',
            zh: '出于语言表达上的考虑，为了避免暗示复数或暗示单数，说「φx 并非恒假」往往比说「φx 有时成立」或「φx 有时为真」更为妥帖便利。',
          },
          {
            id: 'imp-fn-15-2',
            original: 'The method of deduction is given in Principia Mathematica, vol. i. *9.',
            zh: '这一推演方法载于《数学原理》第一卷第 9 节。',
          },
        ],
        glosses: [
          {
            id: 'g-imp-c15-01',
            anchor: '包含表象变元的命题',
            content:
              '英文 apparent variables，承袭皮亚诺术语 variable apparente，即现代逻辑通称的「约束变元」（bound variable）：因全称命题 (x).φx 与存在命题 (∃x).φx 的真值不再随 x 取值变动，变元 x 仅起内部绑定指代作用。又在《数学原理》第 9 节分支类型论中，含量词命题的真假预设了初等命题总体的真假，为遵守恶性循环原则，不能将高阶命题直接代入初等命题的否定与析取函数，故须利用量词由底层逐级向上递归重定义高阶否定与析取。',
          },
        ],
      },
      {
        id: 'imp-ch15-p08',
        type: 'paragraph',
        num: '§ 08',
        original:
          'The forms which are taken as simplest in traditional formal logic are really far from being so, and all involve the assertion of all values or some values of a compound propositional function. Take, to begin with, “all S is P.” We will take it that S is defined by a propositional function φx, and P by a propositional function ψx. E.g., if S is men, φx will be “x is human”; if P is mortals, ψx will be “there is a time at which x dies.” Then “all S is P” means: “‘φx implies ψx’ is always true.” It is to be observed that “all S is P” does not apply only to those terms that actually are S’s; it says something equally about terms which are not S’s. Suppose we come across an x of which we do not know whether it is an S or not; still, our statement “all S is P” tells us something about x, namely, that if x is an S, then x is a P. And this is every bit as true when x is not an S as when x is an S. If it were not equally true in both cases, the reductio ad absurdum would not be a valid method; for the essence of this method consists in using implications in cases where (as it afterwards turns out) the hypothesis is false. We may put the matter another way. In order to understand “all S is P,” it is not necessary to be able to enumerate what terms are S’s; provided we know what is meant by being an S and what by being a P, we can understand completely what is actually affirmed by “all S is P,” however little we may know of actual instances of either. This shows that it is not merely the actual terms that are S’s that are relevant in the statement “all S is P,” but all the terms concerning which the supposition that they are S’s is significant, i.e. all the terms that are S’s, together with all the terms that are not S’s—i.e. the whole of the appropriate logical “type.” What applies to statements about all applies also to statements about some. “There are men,” e.g., means that “x is human” is true for some values of x. Here all values of x (i.e. all values for which “x is human” is significant, whether true or false) are relevant, and not only those that in fact are human. (This becomes obvious if we consider how we could prove such a statement to be false.) Every assertion about “all” or “some” thus involves not only the arguments that make a certain function true, but all that make it significant, i.e. all for which it has a value at all, whether true or false.',
        zh: '传统形式逻辑当作最简单形式看待的那几种命题形式，实际上远非最简单的形式，它们全都涉及对某个复合命题函数之一切值或某些值的断定。先看「所有 S 是 P」。我们假定 S 由命题函数 φx 定义，P 由命题函数 ψx 定义。例如，若 S 是人，φx 便是「x 是人」；若 P 是会死之物，ψx 便是「存在某个 x 在其中死去的时刻」。那么，「所有 S 是 P」的意思就是：「『φx 蕴涵 ψx』恒真。」应当注意，「所有 S 是 P」并非仅仅针对那些实际上是 S 的项而言；对于并非 S 的那些项，它也同样有所陈述。假定我们遇到一个尚不知它究竟是不是 S 的对象 x；即便如此，我们的陈述「所有 S 是 P」依然告诉了我们关于 x 的一件事，即：若 x 是一个 S，则 x 是一个 P。当 x 不是 S 时，这句话的真实程度同 x 是 S 时分毫不差。倘若它并非在两种情形下同样为真，归谬法就不会是一种有效的证明方法了；因为归谬法的精髓，恰恰在于在假设为假（事后证明为假）的情形下运用蕴涵关系。我们还可以换一种方式来说明这件事。为了理解「所有 S 是 P」，并不需要能够逐一列举出哪些项是 S；只要我们知道作为 S 是什么意思、作为 P 又是什么意思，无论我们对二者的实际实例所知多么有限，都能完完全全理解「所有 S 是 P」实际所断言的内容。这就表明，与「所有 S 是 P」这一陈述相关的，绝不仅仅是实际上作为 S 的那些项，而是使「它是 S」这一设想具有意义的**一切**项，亦即一切是 S 的项连同一切不是 S 的项——换言之，即整个相应的逻辑「类型」。适用于关于「一切」之陈述的道理，也同样适用于关于「有些」之陈述。举例来说，「有人」意指「x 是人」对于 x 的某些取值为真。在这里，x 的一切取值（即一切使「x 是人」有意义的取值，无论其结果为真为假）全都与之相关，绝不仅限于事实上是人的那些取值。（只要想一想我们怎样才能证明一条此类存在陈述为假，这一点便一望而知。）因此，关于「一切」或「有些」的每一项断定，所涉及的都不仅是使某一特定函数成真的那些自变元，而且是使该函数有意义的全部自变元，即一切使该函数拥有真值（无论为真还是为假）的自变元。',
      },
      {
        id: 'imp-ch15-p09',
        type: 'paragraph',
        num: '§ 09',
        original:
          'We may now proceed with our interpretation of the traditional forms of the old-fashioned formal logic. We assume that S is those terms x for which φx is true, and P is those for which ψx is true. (As we shall see in a later chapter, all classes are derived in this way from propositional functions.) Then:\n\n    “All S is P” means “‘φx implies ψx’ is always true.”\n\n    “Some S is P” means “‘φx and ψx’ is sometimes true.”\n\n    “No S is P” means “‘φx implies not-ψx’ is always true.”\n\n    “Some S is not P” means “‘φx and not-ψx’ is sometimes true.”\n\nIt will be observed that the propositional functions which are here asserted for all or some values are not φx and ψx themselves, but truth-functions of φx and ψx for the same argument x. The easiest way to conceive of the sort of thing that is intended is to start not from φx and ψx in general, but from φa and ψa, where a is some constant. Suppose we are considering “all men are mortal”: we will begin with\n\n“If Socrates is human, Socrates is mortal,”\n\nand then we will regard “Socrates” as replaced by a variable x wherever “Socrates” occurs. The object to be secured is that, although x remains a variable, without any definite value, yet it is to have the same value in “φx” as in “ψx” when we are asserting that “φx implies ψx” is always true. This requires that we shall start with a function whose values are such as “φa implies ψa,” rather than with two separate functions φx and ψx; for if we start with two separate functions we can never secure that the x, while remaining undetermined, shall have the same value in both.\n\nFor brevity we say “φx always implies ψx” when we mean that “φx implies ψx” is always true. Propositions of the form “φx always implies ψx” are called “formal implications”; this name is given equally if there are several variables.',
        zh: '现在我们可以继续对旧式形式逻辑的几种传统命题形式作出解释。假定 S 是使 φx 为真的那些项 x，P 是使 ψx 为真的那些项 x。（正如我们在后面一章将要看到的，一切类都是以这种方式从命题函数派生出来的。）于是：\n\n「所有 S 是 P」意为「『φx 蕴涵 ψx』恒真」。\n\n「有些 S 是 P」意为「『φx 且 ψx』有时为真」。\n\n「没有 S 是 P」意为「『φx 蕴涵非 ψx』恒真」。\n\n「有些 S 不是 P」意为「『φx 且非 ψx』有时为真」。\n\n不难注意到，此处就一切值或某些值加以断定的命题函数，并不是单独的 φx 与单独的 ψx 本身，而是针对**同一个**自变元 x 由 φx 与 ψx 复合而成的真值函数。要想领会这里所指的构造，最简便的办法是不要直接从一般的 φx 与 ψx 出发，而是先从 φa 与 ψa（其中 a 是某个常项）出发。假定我们正在考察「凡人皆会死」：我们先从\n\n「若苏格拉底是人，则苏格拉底是会死的」\n\n这句话开始，然后再把凡是出现「苏格拉底」的地方一律看作替换成了同一个变元 x。这样做所要确保的目标是：当我们断定「φx 蕴涵 ψx」恒真时，尽管 x 始终是一个不取任何特定值的变元，它在「φx」之中却必须取与在「ψx」之中**相同**的值。这就要求我们必须从一个函数值形如「φa 蕴涵 ψa」的单一复合函数出发，而不能从两个各自独立的分立函数 φx 与 ψx 出发；因为倘若从两个分立的函数出发，我们就永远无法确保在 x 保持未定的同时让它在两边取同一个值。\n\n为简短起见，当我们想表达「φx 蕴涵 ψx」恒真时，便径直说「φx 恒蕴涵 ψx」。形如「φx 恒蕴涵 ψx」的命题称为「**形式蕴涵**」；含有多个变元时也同样赋予这一名称。',
      },
      {
        id: 'imp-ch15-p10',
        type: 'paragraph',
        num: '§ 10',
        original:
          'The above definitions show how far removed from the simplest forms are such propositions as “all S is P,” with which traditional logic begins. It is typical of the lack of analysis involved that traditional logic treats “all S is P” as a proposition of the same form as “x is P”—e.g., it treats “all men are mortal” as of the same form as “Socrates is mortal.” As we have just seen, the first is of the form “φx always implies ψx,” while the second is of the form “ψx.” The emphatic separation of these two forms, which was effected by Peano and Frege, was a very vital advance in symbolic logic.\n\nIt will be seen that “all S is P” and “no S is P” do not really differ in form, except by the substitution of not-ψx for ψx, and that the same applies to “some S is P” and “some S is not P.” It should also be observed that the traditional rules of conversion are faulty, if we adopt the view, which is the only technically tolerable one, that such propositions as “all S is P” do not involve the “existence” of S’s, i.e. do not require that there should be terms which are S’s. The above definitions lead to the result that, if φx is always false, i.e. if there are no S’s, then “all S is P” and “no S is P” will both be true, whatever P may be. For, according to the definition in the last chapter, “φx implies ψx” means “not-φx or ψx,” which is always true if not-φx is always true. At the first moment, this result might lead the reader to desire different definitions, but a little practical experience soon shows that any different definitions would be inconvenient and would conceal the important ideas. The proposition “φx always implies ψx, and φx is sometimes true” is essentially composite, and it would be very awkward to give this as the definition of “all S is P,” for then we should have no language left for “φx always implies ψx,” which is needed a hundred times for once that the other is needed. But, with our definitions, “all S is P” does not imply “some S is P,” since the first allows the non-existence of S and the second does not; thus conversion per accidens becomes invalid, and some moods of the syllogism are fallacious, e.g. Darapti: “All M is S, all M is P, therefore some S is P,” which fails if there is no M.',
        zh: '上述各项定义清楚表明，传统逻辑赖以起步的「所有 S 是 P」这类命题，离真正最简单的逻辑形式有多么遥远。传统逻辑把「所有 S 是 P」当作与「x 是 P」具有相同形式的命题来处理——例如把「凡人皆会死」当作与「苏格拉底是会死的」具有相同的形式——这正是传统逻辑缺乏分析的典型写照。正如我们刚才所见，前者的形式是「φx 恒蕴涵 ψx」，后者的形式则是「ψx」。[由皮亚诺与弗雷格完成的把这两种形式明确区分开来的工作]{#g-imp-c15-02}，乃是符号逻辑史上至关紧要的一大进步。\n\n不难看出，除了以非 ψx 替换 ψx 之外，「所有 S 是 P」与「没有 S 是 P」在形式上其实毫无差别；「有些 S 是 P」与「有些 S 不是 P」也是如此。同时还应当看到，倘若我们采纳在技术上唯一行得通的观点——即认为「所有 S 是 P」这类全称命题并不蕴含 S 的「存在」，亦即并不要求世上确实有作为 S 的项——那么传统的换位法规则便是有缺陷的。依照上述定义，倘若 φx 恒假，也就是说世上根本没有 S，那么无论 P 是什么，「所有 S 是 P」与「没有 S 是 P」就将双双为真。因为按照上一章的定义，「φx 蕴涵 ψx」意指「非 φx 或 ψx」，只要非 φx 恒真，该式便恒真。乍一接触这一结果，读者或许会渴望另换一套定义，但稍有实际推演经验便会立刻明白，换用其他任何定义都会极不便利，且会掩盖真正紧要的观念。「φx 恒蕴涵 ψx，且 φx 有时为真」本质上是一条复合命题，倘若把它拿来充当「所有 S 是 P」的定义就会十分笨拙，因为那样一来我们反而没有现成的语言去表达「φx 恒蕴涵 ψx」了——而在实际推理中，需要用到后者一百次的地方，需要用到前者的场合还不到一次。然而，一旦采纳我们的定义，「所有 S 是 P」便不再蕴涵「有些 S 是 P」，因为前者容许 S 不存在而后者却不容许；于是，[换位法中的限量换位便归于无效，三段论中的某些式也沦为谬误，例如第三格的达拉普提式]{#g-imp-c15-03}：「所有 M 是 S，所有 M 是 P，所以有些 S 是 P」——一旦不存在 M，这一推理便宣告失效。',
        glosses: [
          {
            id: 'g-imp-c15-02',
            anchor: '由皮亚诺与弗雷格完成的把这两种形式明确区分开来的工作',
            content:
              '传统三段论长期将单称命题「苏格拉底是会死的」并入全称肯定命题处理，混淆了「个体属于类」（皮亚诺 1889 年专造符号 x ∈ α）与「类包含于类」（α ⊂ β，即全称形式蕴涵 ∀x(φx → ψx)）这两种截然不同的逻辑结构（如属于关系不具传递性，包含关系则具传递性）。',
          },
          {
            id: 'g-imp-c15-03',
            anchor: '换位法中的限量换位便归于无效，三段论中的某些式也沦为谬误，例如第三格的达拉普提式',
            content:
              '传统形式逻辑预设全称主词皆非空，故承认由「所有 S 是 P」经限量换位（拉丁文 conversio per accidens）推出「有些 P 是 S」，并在三段论十九个有效式中列入四个由两全称前提推出特称结论的弱式（如第三格首式 Darapti「达拉普提」，歌诀元音 A-A-I 依次标示大前提、小前提为全称肯定，结论为特称肯定）。现代谓词逻辑取消全称命题的存在预设后，这批依赖非空主词假设的推演在主词或中项为空类时一律失效。',
          },
        ],
      },
      {
        id: 'imp-ch15-p11',
        type: 'paragraph',
        num: '§ 11',
        original:
          'The notion of “existence” has several forms, one of which will occupy us in the next chapter; but the fundamental form is that which is derived immediately from the notion of “sometimes true.” We say that an argument a “satisfies” a function φx if φa is true; this is the same sense in which the roots of an equation are said to satisfy the equation. Now if φx is sometimes true, we may say there are x’s for which it is true, or we may say “arguments satisfying φx exist.” This is the fundamental meaning of the word “existence.” Other meanings are either derived from this, or embody mere confusion of thought. We may correctly say “men exist,” meaning that “x is a man” is sometimes true. But if we make a pseudo-syllogism: “Men exist, Socrates is a man, therefore Socrates exists,” we are talking nonsense, since “Socrates” is not, like “men,” merely an undetermined argument to a given propositional function. The fallacy is closely analogous to that of the argument: “Men are numerous, Socrates is a man, therefore Socrates is numerous.” In this case it is obvious that the conclusion is nonsensical, but in the case of existence it is not obvious, for reasons which will appear more fully in the next chapter. For the present let us merely note the fact that, though it is correct to say “men exist,” it is incorrect, or rather meaningless, to ascribe existence to a given particular x who happens to be a man. Generally, “terms satisfying φx exist” means “φx is sometimes true”; but “a exists” (where a is a term satisfying φx) is a mere noise or shape, devoid of significance. It will be found that by bearing in mind this simple fallacy we can solve many ancient philosophical puzzles concerning the meaning of existence.',
        zh: '「存在」这一概念有几种不同的形式，其中一种将是下一章专门探讨的对象；但它最根本的形式，则是直接由「有时为真」这一概念派生出来的。若 φa 为真，我们便说自变元 a「满足」函数 φx；这同说方程的根满足该方程是同一种意思。于是，只要 φx 有时为真，我们便可以说有使它成真的 x，或者说「满足 φx 的自变元存在」。这便是「存在」一词最根本的意义。其他的意义要么是由此派生出来的，要么纯粹体现了思想的混乱。我们可以正确地说「人存在」，意思是「x 是人」有时为真。但倘若我们拼凑出一个伪三段论：「人存在，苏格拉底是人，所以苏格拉底存在」，那我们就是在说胡话了，因为「苏格拉底」并不像「人」那样代表某一给定命题函数的未定自变元。这一谬误同下面这个论证的谬误如出一辙：「人有很多，苏格拉底是人，所以苏格拉底有很多。」在后一个例子里，结论荒谬不通是一望而知的；但在存在的例子里，这一点却并不显豁，其缘由在下一章中将更充分地显现出来。眼下我们只需记住这一事实：[尽管说「人存在」是正确的，把存在归诸某个碰巧是人的给定殊相 x 却是错误的，或者更确切地说是毫无意义的]{#g-imp-c15-04}。一般而言，「满足 φx 的项存在」意指「φx 有时为真」；但「a 存在」（其中 a 是满足 φx 的某一个确定项）则不过是一串空洞的声响或字形，毫无意义可言。我们将会发现，只要牢记这一简单的谬误，许多围绕存在之意义而起的古老哲学谜题便能迎刃而解。',
        glosses: [
          {
            id: 'g-imp-c15-04',
            anchor: '尽管说「人存在」是正确的，把存在归诸某个碰巧是人的给定殊相 x 却是错误的，或者更确切地说是毫无意义的',
            content:
              '承接康德「存在不是实在谓词」（《纯粹理性批判》A598/B626）与弗雷格「存在是二阶概念，仅断定一阶概念外延非空」（《算术基础》第 53 节）的思想脉络，罗素更进一步从类型句法上裁定：存在量词只能作用于命题函数 φx，一旦将逻辑专名 a 直接拼入「……存在」的空位，所得字符串并非假命题，而是违反类型语法的无意义符号串。',
          },
        ],
      },
      {
        id: 'imp-ch15-p12',
        type: 'paragraph',
        num: '§ 12',
        original:
          'Another set of notions as to which philosophy has allowed itself to fall into hopeless confusions through not sufficiently separating propositions and propositional functions are the notions of “modality”: necessary, possible, and impossible. (Sometimes contingent or assertoric is used instead of possible.) The traditional view was that, among true propositions, some were necessary, while others were merely contingent or assertoric; while among false propositions some were impossible, namely, those whose contradictories were necessary, while others merely happened not to be true. In fact, however, there was never any clear account of what was added to truth by the conception of necessity. In the case of propositional functions, the threefold division is obvious. If “φx” is an undetermined value of a certain propositional function, it will be necessary if the function is always true, possible if it is sometimes true, and impossible if it is never true. This sort of situation arises in regard to probability, for example. Suppose a ball x is drawn from a bag which contains a number of balls: if all the balls are white, “x is white” is necessary; if some are white, it is possible; if none, it is impossible. Here all that is known about x is that it satisfies a certain propositional function, namely, “x was a ball in the bag.” This is a situation which is general in probability problems and not uncommon in practical life—e.g. when a person calls of whom we know nothing except that he brings a letter of introduction from our friend so-and-so. In all such cases, as in regard to modality in general, the propositional function is relevant. For clear thinking, in many very diverse directions, the habit of keeping propositional functions sharply separated from propositions is of the utmost importance, and the failure to do so in the past has been a disgrace to philosophy.',
        zh: '由于未能把命题与命题函数充分区分开来，哲学曾任由自己陷入无可救药之混乱的另一组概念，便是[「模态」概念：必然的、可能的与不可能的]{#g-imp-c15-05}。（有时也用偶然的或实然的来代替可能的。）传统的看法认为，在真命题当中，有些是必然的，另一些则仅仅是偶然的或实然的；而在假命题当中，有些是不可能的（即其矛盾命题为必然的那些假命题），另一些则仅仅是碰巧不为真而已。然而事实上，关于必然性概念究竟在「真」之外新添了什么内容，过去从来没有人给出过任何清晰的说明。反观命题函数的情形，这一三分法则一望而知。若「φx」是某一特定命题函数的一个未定值，那么当该函数恒真时它便是**必然的**，当该函数有时为真时它便是**可能的**，当该函数永不为真时它便是**不可能的**。举例来说，在概率问题上就会出现这一类处境。假定从装有若干只球的袋子里摸出一只球 x：倘若袋中所有的球都是白球，「x 是白球」便是必然的；倘若有些球是白球，它便是可能的；倘若没有一只白球，它便是不可能的。在这里，关于 x 所知道的全部事情，仅仅是它满足某个特定的命题函数，即「x 曾是袋中的一只球」。这种处境在概率问题中普遍存在，在实际生活中也并不罕见——例如当一位陌生人登门拜访，除了知道他携有我们某某朋友的介绍信之外，我们对他的底细一无所知。在所有这类场合，正如同在一般模态问题上一样，真正起作用的乃是命题函数。无论在多么悬殊的各个思想方向上，要想做到清晰思考，养成将命题函数同命题严格区分开来的习惯都至关重要；而过去未能做到这一点，实乃哲学的耻辱。',
        glosses: [
          {
            id: 'g-imp-c15-05',
            anchor: '「模态」概念：必然的、可能的与不可能的',
            content:
              '自亚里士多德《解释篇》与康德判断表（将模态分为问题性「可能」、实然性「现实」、确然性「必然」三类）以来，西方哲学传统多将模态视为判断或命题本身的等级。罗素与弗雷格一致摒弃内在于单个命题的模态算子，把必然、可能、不可能悉数归约为命题函数的全称满足、存在满足与零满足。',
          },
        ],
      },
    ],
  },
];
