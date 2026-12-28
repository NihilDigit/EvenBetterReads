import type { BookSection } from '../../../types/book';

export const russellPart5Sections: BookSection[] = [
  {
    id: 'ch10-limits-and-continuity',
    roman: 'X',
    titleOriginal: 'Chapter X. Limits and Continuity',
    titleZh: '第十章 极限与连续性',
    aiModel: 'Gemini-4-Carbon',
    blocks: [
      {
        id: 'imp-ch10-p01',
        type: 'paragraph',
        num: '§ 01',
        original:
          'The conception of a “limit” is one of which the importance in mathematics has been found continually greater than had been thought. The whole of the differential and integral calculus, indeed practically everything in higher mathematics, depends upon limits. Formerly, it was supposed that infinitesimals were involved in the foundations of these subjects, but Weierstrass showed that this is an error: wherever infinitesimals were thought to occur, what really occurs is a set of finite quantities having zero for their lower limit. It used to be thought that “limit” was an essentially quantitative notion, namely, the notion of a quantity to which others approached nearer and nearer, so that among those others there would be some differing by less than any assigned quantity. But in fact the notion of “limit” is a purely ordinal notion, not involving quantity at all (except by accident when the series concerned happens to be quantitative). A given point on a line may be the limit of a set of points on the line, without its being necessary to bring in co-ordinates or measurement or anything quantitative. The cardinal number ℵ_0 is the limit (in the order of magnitude) of the cardinal numbers 1, 2, 3, ... n, ..., although the numerical difference between ℵ_0 and a finite cardinal is constant and infinite: from a quantitative point of view, finite numbers get no nearer to ℵ_0 as they grow larger. What makes ℵ_0 the limit of the finite numbers is the fact that, in the series, it comes immediately after them, which is an ordinal fact, not a quantitative fact.',
        zh: '「极限」是一个在数学中的重要性被发现不断超出原先预想的概念。整个微分学与积分学——事实上几乎高等数学中的一切内容——都建立在极限之上。昔日人们以为这些学科的基础牵涉无穷小量，但魏尔斯特拉斯证明了这是一种错误：凡是过去以为出现无穷小量的地方，真正出现的其实是一组以零为下极限的有穷量。过去人们还以为「极限」本质上是一个量的概念，即其他量越来越逼近的某一个量，使得在那些其他量当中总有一些与它的差值小于预先指定的任何量。然而事实上，「极限」的概念是一个纯粹的序概念，根本不涉及量（除非所论序列碰巧是量的序列，那也纯属偶然）。直线上某一给定的点可以是直线上某一组点的极限，完全无须引入坐标、测量或任何涉及量的东西。基数 ℵ₀（按大小次序而言）是基数 1, 2, 3, …, n, … 的极限，尽管 ℵ₀ 与任一有穷基数之间的数值差始终恒定且为无穷：从量的观点来看，有穷数并不会随着自身变大而离 ℵ₀ 更近一分。使 ℵ₀ 成为全体有穷数之极限的，是在基数序列中它紧接着全体有穷数排在后面这一事实，而这是一桩序的事实，并非量的事实。',
      },
      {
        id: 'imp-ch10-p02',
        type: 'paragraph',
        num: '§ 02',
        original:
          'There are various forms of the notion of “limit,” of increasing complexity. The simplest and most fundamental form, from which the rest are derived, has been already defined, but we will here repeat the definitions which lead to it, in a general form in which they do not demand that the relation concerned shall be serial. The definitions are as follows:—\n\nThe “minima” of a class α with respect to a relation P are those members of α and the field of P (if any) to which no member of α has the relation P.\n\nThe “maxima” with respect to P are the minima with respect to the converse of P.\n\nThe “sequents” of a class α with respect to a relation P are the minima of the “successors” of α, and the “successors” of α are those members of the field of P to which every member of the common part of α and the field of P has the relation P.\n\nThe “precedents” with respect to P are the sequents with respect to the converse of P.\n\nThe “upper limits” of α with respect to P are the sequents provided α has no maximum; but if α has a maximum, it has no upper limits.\n\nThe “lower limits” with respect to P are the upper limits with respect to the converse of P.\n\nWhenever P has connexity, a class can have at most one maximum, one minimum, one sequent, etc. Thus, in the cases we are concerned with in practice, we can speak of “the limit” (if any).',
        zh: '「极限」概念有若干种复杂度递增的形式。其中最简单、最根本的形式——其余形式均由它派生而来——前文已经定义过；但这里我们不妨采用一种不要求所涉关系必须是序列关系的一般形式，把导向它的各项定义重述如下：\n\n类 α 关于关系 P 的「**最小项**」，是指既属于 α 又属于 P 之场的这样一些成员（若存在的话）：α 中没有任何成员对它们具有关系 P。\n\n关于 P 的「**最大项**」，就是关于 P 之逆关系的最小项。\n\n类 α 关于关系 P 的「**紧随项**」，是 α 的全体「后继项」中的最小项；而 α 的「**后继项**」，是指 P 之场中满足「α 与 P 之场的公共部分的每一个成员都对它具有关系 P」的那些成员。\n\n关于 P 的「**紧前项**」，就是关于 P 之逆关系的紧随项。\n\n只要 α 没有最大项，α 关于 P 的「**上极限**」便是它的紧随项；但如果 α 有最大项，它便没有任何上极限。\n\n关于 P 的「**下极限**」，就是关于 P 之逆关系的上极限。\n\n每当 P 具有连通性时，一个类至多只能有一个最大项、一个最小项、一个紧随项，等等。因此，在我们实际关注的那些场合，都可以单称「该极限」（若存在的话）。',
      },
      {
        id: 'imp-ch10-p03',
        type: 'paragraph',
        num: '§ 03',
        original:
          'When P is a serial relation, we can greatly simplify the above definition of a limit. We can, in that case, define first the “boundary” of a class α, i.e. its limit or maximum, and then proceed to distinguish the case where the boundary is the limit from the case where it is a maximum. For this purpose it is best to use the notion of “segment.”\n\nWe will speak of the “segment of P defined by a class α” as all those terms that have the relation P to some one or more of the members of α. This will be a segment in the sense defined in Chapter VII.; indeed, every segment in the sense there defined is the segment defined by some class α. If P is serial, the segment defined by α consists of all the terms that precede some term or other of α. If α has a maximum, the segment will be all the predecessors of the maximum. But if α has no maximum, every member of α precedes some other member of α, and the whole of α is therefore included in the segment defined by α. Take, for example, the class consisting of the fractions\n\n    1/2, 3/4, 7/8, 15/16, ...,\n\ni.e. of all fractions of the form 1 - 1/2^n for different finite values of n. This series of fractions has no maximum, and it is clear that the segment which it defines (in the whole series of fractions in order of magnitude) is the class of all proper fractions. Or, again, consider the prime numbers, considered as a selection from the cardinals (finite and infinite) in order of magnitude. In this case the segment defined consists of all finite integers.',
        zh: '当 P 是序列关系时，我们可以大大简化上述极限定义。在这种情况下，我们可以先定义类 α 的「界限」，即它的极限或最大项，然后再进一步区分界限是极限的情形与界限是最大项的情形。为此，最好动用「截段」这一概念。\n\n我们将把对 α 中某一个或多个成员具有关系 P 的一切项，称为「由类 α 所定义的 P 的截段」。这就是第七章所定义的那种意义上的截段；事实上，第七章意义上的每一个截段，都是由某一个类 α 所定义的截段。若 P 是序列关系，由 α 定义的截段便由先于 α 中某一项或另一项的一切项组成。若 α 有最大项，该截段便是此最大项的全部前驱。但若 α 没有最大项，则 α 的每一个成员都先于 α 的某个其他成员，因而整个 α 都被包含在由 α 定义的截段之中。试以由如下分数组成的类为例：\n\n1/2, 3/4, 7/8, 15/16, …，\n\n亦即当 n 取不同有穷值时形如 1 − 1/2^n 的全部分数。这一分数序列没有最大项，而且显而易见，它（在按大小次序排列的整个分数序列中）所定义的截段便是全体真分数之类。再如，把全体素数视作从按大小次序排列的（有穷与无穷）基数中选出的子集来考察：在这种情形下，它所定义的截段便由全体有穷整数组成。',
      },
      {
        id: 'imp-ch10-p04',
        type: 'paragraph',
        num: '§ 04',
        original:
          'Assuming that P is serial, the “boundary” of a class α will be the term x (if it exists) whose predecessors are the segment defined by α.\n\nA “maximum” of α is a boundary which is a member of α.\n\nAn “upper limit” of α is a boundary which is not a member of α.\n\nIf a class has no boundary, it has neither maximum nor limit. This is the case of an “irrational” Dedekind cut, or of what is called a “gap.”\n\nThus the “upper limit” of a set of terms α with respect to a series P is that term x (if it exists) which comes after all the α’s, but is such that every earlier term comes before some of the α’s.',
        zh: '假定 P 是序列关系，类 α 的「**界限**」便是其全体前驱恰好构成由 α 所定义之截段的那一项 x（若该项存在的话）。\n\nα 的「**最大项**」是属于 α 的界限。\n\nα 的「**上极限**」是不属于 α 的界限。\n\n倘若一个类没有界限，它便既无最大项亦无极限。这正是「无理」戴德金分割的情形，亦即所谓「空隙」的情形。\n\n由此可见，一组项 α 关于序列 P 的「上极限」，就是排在一切 α 之后，但又使得排在它之前的每一项都排在某个 α 之前的那一项 x（若该项存在的话）。',
      },
      {
        id: 'imp-ch10-p05',
        type: 'paragraph',
        num: '§ 05',
        original:
          'We may define all the “upper limiting-points” of a set of terms β as all those that are the upper limits of sets of terms chosen out of β. We shall, of course, have to distinguish upper limiting-points from lower limiting-points. If we consider, for example, the series of ordinal numbers:\n\n    1, 2, 3, ... ω, ω + 1, ... 2ω, 2ω + 1, ... 3ω, ... ω^2, ... ω^3, ...,\n\nthe upper limiting-points of the field of this series are those that have no immediate predecessors, i.e.\n\n    1, ω, 2ω, 3ω, ... ω^2, ω^2 + ω, ... 2ω^2, ... ω^3 ...\n\nThe upper limiting-points of the field of this new series will be\n\n    1, ω^2, 2ω^2, ... ω^3, ω^3+ω^2 ...\n\nOn the other hand, the series of ordinals—and indeed every well-ordered series—has no lower limiting-points, because there are no terms except the last that have no immediate successors. But if we consider such a series as the series of ratios, every member of this series is both an upper and a lower limiting-point for suitably chosen sets. If we consider the series of real numbers, and select out of it the rational real numbers, this set (the rationals) will have all the real numbers as upper and lower limiting-points. The limiting-points of a set are called its “first derivative,” and the limiting-points of the first derivative are called the second derivative, and so on.',
        zh: '我们可以把一组项 β 的全体「上极限点」，定义为作为从 β 中选出的某组项之上极限的一切项。当然，我们必须区分上极限点与下极限点。试考察如下序数序列：\n\n1, 2, 3, …, ω, ω + 1, …, 2ω, 2ω + 1, …, 3ω, …, ω², …, ω³, …，\n\n该序列之场的上极限点是没有直接前驱的那些项，即：\n\n1, ω, 2ω, 3ω, …, ω², ω² + ω, …, 2ω², …, ω³, …\n\n这个新序列之场的上极限点又将是：\n\n1, ω², 2ω², …, ω³, ω³ + ω², …\n\n另一方面，序数序列——乃至任何一个良序序列——都没有任何下极限点，因为除了末项之外，没有任何项缺乏直接后继。但倘若我们考察比数序列这样的序列，则对于适当选出的子集而言，该序列的每一个成员都既是上极限点又是下极限点。倘若我们考察实数序列，并从中选出全体有理实数，那么这一集合（有理实数集）将以全体实数作为它的上极限点与下极限点。一个集合的[极限点称为它的「第一导集」]{#g-imp-c10-01}，第一导集的极限点称为第二导集，依此类推。',
        glosses: [
          {
            id: 'g-imp-c10-01',
            anchor: '极限点称为它的「第一导集」',
            content:
              '英文 first derivative，译自康托尔 1872 年三角级数论文首创的点集拓扑术语 erste Ableitung（现代数学通称「导集」derived set，记作 P′，与微积分中函数的导数无涉）。又本段序数例中将首项 1 列入上极限点，系因依本章前文对上极限的形式定义，空类 Λ 无最大项且其截段为空类，故序列首项 1 形式上成为空类 Λ 的上极限。',
          },
        ],
      },
      {
        id: 'imp-ch10-p06',
        type: 'paragraph',
        num: '§ 06',
        original:
          'With regard to limits, we may distinguish various grades of what may be called “continuity” in a series. The word “continuity” had been used for a long time, but had remained without any precise definition until the time of Dedekind and Cantor. Each of these two men gave a precise significance to the term, but Cantor’s definition is narrower than Dedekind’s: a series which has Cantorian continuity must have Dedekindian continuity, but the converse does not hold.',
        zh: '围绕极限，我们可以在序列中区分出所谓「连续性」的若干不同等级。「连续性」一词沿用已久，却一直到戴德金与康托尔的时代才获得精确的定义。他们二人各自赋予了这一术语以精确的涵义，不过康托尔的定义比戴德金的定义更窄：凡具有康托尔连续性的序列必定具有戴德金连续性，反之则不然。',
      },
      {
        id: 'imp-ch10-p07',
        type: 'paragraph',
        num: '§ 07',
        original:
          'The first definition that would naturally occur to a man seeking a precise meaning for the continuity of series would be to define it as consisting in what we have called “compactness,” i.e. in the fact that between any two terms of the series there are others. But this would be an inadequate definition, because of the existence of “gaps” in series such as the series of ratios. We saw in Chapter VII. that there are innumerable ways in which the series of ratios can be divided into two parts, of which one wholly precedes the other, and of which the first has no last term, while the second has no first term. Such a state of affairs seems contrary to the vague feeling we have as to what should characterise “continuity,” and, what is more, it shows that the series of ratios is not the sort of series that is needed for many mathematical purposes. Take geometry, for example: we wish to be able to say that when two straight lines cross each other they have a point in common, but if the series of points on a line were similar to the series of ratios, the two lines might cross in a “gap” and have no point in common. This is a crude example, but many others might be given to show that compactness is inadequate as a mathematical definition of continuity.',
        zh: '一个为序列连续性寻求精确意义的人，脑海中自然浮现的第一种定义，大概是把连续性定义为在于我们所谓的「稠密性」，即在于序列任意两项之间总有其他项这一事实。但这样的定义并不充分，因为像比数序列这样的序列中存在着「空隙」。我们在第七章已经看到，有无数种方式可以把比数序列划分为两个部分，其中前一部分完全先于后一部分，而前一部分没有末项，后一部分也没有首项。这种状况似乎有悖于我们对「连续性」理应具备何种特征的朦胧直觉；更重要的是，它表明比数序列并非满足众多数学目的所需的那种序列。试以几何学为例：我们希望能够说，[当两条直线彼此相交时它们拥有一个公共点]{#g-imp-c10-02}；但倘若一条直线上诸点的序列与比数序列相似，这两条直线就完全可能在某个「空隙」处穿过彼此，从而没有任何公共点。这只是一个粗浅的例子，还可以举出许多别的例子来表明，单凭稠密性不足以充当连续性的数学定义。',
        glosses: [
          {
            id: 'g-imp-c10-02',
            anchor: '当两条直线彼此相交时它们拥有一个公共点',
            content:
              '在仅含全体有理坐标点的笛卡尔平面上，联结 (0, 0) 与 (2, 2) 的直线 y = x，同过无理截口（如满足 x + y = √2 的有理方向直线或圆周 x² + y² = 1）的曲线相交处恰落于有理空隙 (√2/2, √2/2)，并无有理公共点；欧几里得《几何原本》第一卷命题一（两等圆相交作等边三角形）即因欠缺连续性公理而在纯有理几何模型中失效。',
          },
        ],
      },
      {
        id: 'imp-ch10-p08',
        type: 'paragraph',
        num: '§ 08',
        original:
          'It was the needs of geometry, as much as anything, that led to the definition of “Dedekindian” continuity. It will be remembered that we defined a series as Dedekindian when every sub-class of the field has a boundary. (It is sufficient to assume that there is always an upper boundary, or that there is always a lower boundary. If one of these is assumed, the other can be deduced.) That is to say, a series is Dedekindian when there are no gaps. The absence of gaps may arise either through terms having successors, or through the existence of limits in the absence of maxima. Thus a finite series or a well-ordered series is Dedekindian, and so is the series of real numbers. The former sort of Dedekindian series is excluded by assuming that our series is compact; in that case our series must have a property which may, for many purposes, be fittingly called continuity. Thus we are led to the definition:\n\nA series has “Dedekindian continuity” when it is Dedekindian and compact.',
        zh: '正是几何学的需要——丝毫不亚于其他动因——促成了「戴德金」连续性的定义。读者当还记得，我们曾把其场的每一个子类都有界限的序列定义为戴德金序列。（只需假定总有上界限，或者总有下界限便已足够；假定其中之一，便可推出另一个。）也就是说，没有空隙的序列便是戴德金序列。没有空隙，既可能源于各项拥有紧邻后继，也可能源于在没有最大项时存在极限。因此，有穷序列或良序序列都是戴德金的，实数序列同样也是戴德金的。只要假定我们的序列是稠密的，便排除了前一类戴德金序列；在此假定下，该序列必定具备一项就许多目的而言都堪称为连续性的性质。于是我们被引向如下定义：\n\n**当一个序列既是戴德金的又是稠密的时，它便具有「戴德金连续性」。**',
      },
      {
        id: 'imp-ch10-p09',
        type: 'paragraph',
        num: '§ 09',
        original:
          'But this definition is still too wide for many purposes. Suppose, for example, that we desire to be able to assign such properties to geometrical space as shall make it certain that every point can be specified by means of co-ordinates which are real numbers: this is not insured by Dedekindian continuity alone. We want to be sure that every point which cannot be specified by rational co-ordinates can be specified as the limit of a progression of points whose co-ordinates are rational, and this is a further property which our definition does not enable us to deduce.',
        zh: '然而对于许多目的而言，这项定义依然过于宽泛。举例来说，假定我们希望赋予几何空间某些性质，以确保空间中的每一个点都能用实数坐标来标定：单凭戴德金连续性并不能担保这一点。我们还希望确保，凡无法用有理坐标标定的每一个点，都能够作为一列具有有理坐标之点所构成的递进序列的极限而被标定出来；而这是一项更进一步的性质，单凭我们上面的定义是推导不出来的。',
      },
      {
        id: 'imp-ch10-p10',
        type: 'paragraph',
        num: '§ 10',
        original:
          'We are thus led to a closer investigation of series with respect to limits. This investigation was made by Cantor and formed the basis of his definition of continuity, although, in its simplest form, this definition somewhat conceals the considerations which have given rise to it. We shall, therefore, first travel through some of Cantor’s conceptions in this subject before giving his definition of continuity.\n\nCantor defines a series as “perfect” when all its points are limiting-points and all its limiting-points belong to it. But this definition does not express quite accurately what he means. There is no correction required so far as concerns the property that all its points are to be limiting-points; this is a property belonging to compact series, and to no others if all points are to be upper limiting- or all lower limiting-points. But if it is only assumed that they are limiting-points one way, without specifying which, there will be other series that will have the property in question—for example, the series of decimals in which a decimal ending in a recurring 9 is distinguished from the corresponding terminating decimal and placed immediately before it. Such a series is very nearly compact, but has exceptional terms which are consecutive, and of which the first has no immediate predecessor, while the second has no immediate successor. Apart from such series, the series in which every point is a limiting-point are compact series; and this holds without qualification if it is specified that every point is to be an upper limiting-point (or that every point is to be a lower limiting-point).',
        zh: '这样一来，我们便不得不围绕极限对序列作更细密的考察。这项考察由康托尔完成，并构成了他关于连续性定义的基础——尽管该定义在其最简形式下多少掩盖了催生它的那些考量。因此，在给出他的连续性定义之前，我们先来巡览一下康托尔在这一课题上的若干概念。\n\n康托尔规定：当一个序列的所有点都是极限点、且它的所有极限点都属于它自身时，该序列便[称为「完备的」]{#g-imp-c10-03}。但这一定义并未十分准确地表达出他的本意。就其所有点都必须是极限点这一性质而言，无须作任何修正；假如要求所有点都是上极限点（或者全都是下极限点），那么这项性质唯独属于稠密序列而不属于其他任何序列。但如果只假定每个点在某一个方向上是极限点而不指明是哪个方向，就会有其他序列也具备这一性质——例如这样一个小数序列，在其中把以循环 9 结尾的无穷小数同与之对应的有尽小数区分开来，并紧挨着排在后者的正前方。这样的序列非常接近于稠密序列，却带有若干相邻的例外项，其中前一项没有直接前驱，后一项没有直接后继。除开这类序列不论，每一点皆为极限点的序列就是稠密序列；而倘若明确规定每一点都必须是上极限点（或者每一点都必须是下极限点），这一结论便无条件成立了。',
        glosses: [
          {
            id: 'g-imp-c10-03',
            anchor: '称为「完备的」',
            content:
              '康托尔在《论无穷线性点流形》第五篇（1883）中引入点集拓扑三大范畴：每一点皆为极限点者称「自密集」（insichdicht）；包含自身一切极限点者称「闭集」（abgeschlossen）；既自密又闭者称「完备集」（perfekt，亦译「完全集」）。康托尔原初考察的点集皆作为欧氏实直线 ℝ 的子集给出，其「极限点」亦相对于外部实直线母空间而言。',
          },
        ],
      },
      {
        id: 'imp-ch10-p11',
        type: 'paragraph',
        num: '§ 11',
        original:
          'Although Cantor does not explicitly consider the matter, we must distinguish different kinds of limiting-points according to the nature of the smallest sub-series by which they can be defined. Cantor assumes that they are to be defined by progressions, or by regressions (which are the converses of progressions). When every member of our series is the limit of a progression or regression, Cantor calls our series “condensed in itself” (insichdicht).',
        zh: '尽管康托尔本人未曾显式考察这一点，我们却必须按照足以定义极限点的最小子序列的性质，对不同种类的极限点加以区分。康托尔假定极限点均可由递进序列或逆递进序列（即递进序列的逆关系）来定义。当序列中的每一个成员都是某个递进序列或逆递进序列的极限时，康托尔便称该序列是「**自密的**」（insichdicht）。',
      },
      {
        id: 'imp-ch10-p12',
        type: 'paragraph',
        num: '§ 12',
        original:
          'We come now to the second property by which perfection was to be defined, namely, the property which Cantor calls that of being “closed” (abgeschlossen). This, as we saw, was first defined as consisting in the fact that all the limiting-points of a series belong to it. But this only has any effective significance if our series is given as contained in some other larger series (as is the case, e.g., with a selection of real numbers), and limiting-points are taken in relation to the larger series. Otherwise, if a series is considered simply on its own account, it cannot fail to contain its limiting-points. What Cantor means is not exactly what he says; indeed, on other occasions he says something rather different, which is what he means. What he really means is that every subordinate series which is of the sort that might be expected to have a limit does have a limit within the given series; i.e. every subordinate series which has no maximum has a limit, i.e. every subordinate series has a boundary. But Cantor does not state this for every subordinate series, but only for progressions and regressions. (It is not clear how far he recognises that this is a limitation.) Thus, finally, we find that the definition we want is the following:—\n\nA series is said to be “closed” (abgeschlossen) when every progression or regression contained in the series has a limit in the series.\n\nWe then have the further definition:—\n\nA series is “perfect” when it is condensed in itself and closed, i.e. when every term is the limit of a progression or regression, and every progression or regression contained in the series has a limit in the series.',
        zh: '现在我们来看用以定义完备性的第二项性质，即康托尔称为「闭的」（abgeschlossen）那项性质。正如我们刚才所见，它起初被定义为在于一个序列的一切极限点都属于该序列自身。然而，唯有当我们的序列是作为包含在某个更大序列之中的子序列（例如实数的一个子集）而给出、且极限点是相对于那个更大序列而言时，这种说法才具有实际意义。否则，倘若单纯就一个序列本身来考察它，它根本不可能不包含自己的极限点。康托尔的本意并不完全是他字面所说的那样；事实上，在其他场合他曾换过一种颇为不同的说法，那才是他的真实意思。他的真实意思是：凡属理当拥有极限的那类从属序列，都在该给定序列内部拥有极限；换言之，每一个没有最大项的从属序列都有极限，亦即每一个从属序列都有界限。不过康托尔并未就一切从属序列作此陈述，而只就递进序列与逆递进序列作了陈述。（他究竟在多大程度上意识到这是一项限制，目前并不清楚。）于是归根结底，我们发现所需的定义如下：\n\n**当包含在一个序列中的每一个递进序列或逆递进序列都在该序列内部拥有极限时，称该序列是「闭的」（abgeschlossen）。**\n\n由此我们进一步得到如下定义：\n\n**当一个序列既是自密的又是闭的时——亦即当每一项都是某个递进序列或逆递进序列的极限，且包含在该序列中的每一个递进序列或逆递进序列都在该序列内部拥有极限时——该序列是「完备的」。**',
      },
      {
        id: 'imp-ch10-p13',
        type: 'paragraph',
        num: '§ 13',
        original:
          'In seeking a definition of continuity, what Cantor has in mind is the search for a definition which shall apply to the series of real numbers and to any series similar to that, but to no others. For this purpose we have to add a further property. Among the real numbers some are rational, some are irrational; although the number of irrationals is greater than the number of rationals, yet there are rationals between any two real numbers, however little the two may differ. The number of rationals, as we saw, is ℵ_0. This gives a further property which suffices to characterise continuity completely, namely, the property of containing a class of ℵ_0 members in such a way that some of this class occur between any two terms of our series, however near together. This property, added to perfection, suffices to define a class of series which are all similar and are in fact a serial number. This class Cantor defines as that of continuous series.',
        zh: '康托尔在寻求连续性的定义时，心中所想的是寻找这样一项定义：它适用于实数序列以及与实数序列相似的任何序列，除此之外不适用于其他任何序列。为此我们必须再添上一项性质。在实数当中，有些是有理的，有些是无理的；尽管无理数的数目大于有理数的数目，但无论两个实数相差多么微小，在任意两个实数之间总有有理数存在。而有理数的数目，正如我们前文所见，是 ℵ₀。这就提供了一项足以彻底刻画连续性的进一步性质，即：以如下方式包含一个具有 ℵ₀ 个成员的类，使得无论我们序列中的两项靠得多么近，在任意两项之间都有该类的某些成员出现。把这项性质添到完备性之上，便足以定义出一个所有成员彼此相似的序列之类——事实上它就是一个序列数。康托尔便把这个类定义为连续序列之类。',
      },
      {
        id: 'imp-ch10-p14',
        type: 'paragraph',
        num: '§ 14',
        original:
          'We may slightly simplify his definition. To begin with, we say:\n\nA “median class” of a series is a sub-class of the field such that members of it are to be found between any two terms of the series.\n\nThus the rationals are a median class in the series of real numbers. It is obvious that there cannot be median classes except in compact series.\n\nWe then find that Cantor’s definition is equivalent to the following:—\n\nA series is “continuous” when (1) it is Dedekindian, (2) it contains a median class having ℵ_0 terms.\n\nTo avoid confusion, we shall speak of this kind as “Cantorian continuity.” It will be seen that it implies Dedekindian continuity, but the converse is not the case. All series having Cantorian continuity are similar, but not all series having Dedekindian continuity.',
        zh: '我们可以把他的定义略加简化。首先，我们规定：\n\n**序列的「中介类」是其场的一个子类，使得在序列的任意两项之间都能找到该子类的成员。**\n\n于是，在实数序列中，全体有理实数便是一个中介类。显而易见，除稠密序列之外，不可能存在中介类。\n\n随后我们发现，康托尔的定义等价于如下定义：\n\n当一个序列满足（1）它是戴德金的，[（2）它包含一个含 ℵ₀ 项的中介类]{#g-imp-c10-04}时，该序列是「**连续的**」。\n\n为免混淆，我们将把这种连续性称为「**康托尔连续性**」。由此可见，它蕴涵戴德金连续性，反之则不然。具有康托尔连续性的一切序列彼此相似，而具有戴德金连续性的序列却并非全都彼此相似。',
        glosses: [
          {
            id: 'g-imp-c10-04',
            anchor: '（2）它包含一个含 ℵ₀ 项的中介类',
            content:
              '康托尔在《超穷集合论基础贡献》第一篇（1895）第 11 节正式证明这一实数连续统序型刻画定理（原文针对闭区间 [0, 1] 的序型 θ，限定其含首末两端点；《数学原理》第 275 节则一般化地证明凡无端点的此类康托尔连续序列皆与全体实数序型 η 完备化后的开连续统同构，带两端点者皆同构于闭连续统）：现代拓扑学称含可数稠密子集（「中介类」）的性质为「可分性」（separability）。若仅有戴德金连续性而无可数中介类（例如按字典序排列的 [0, 1] × [0, 1] 平面点集或亚历山德罗夫「长直线」），虽无空隙且处处稠密，其局部跨度或总基数却超出实直线而不与实数序列同构。',
          },
        ],
      },
      {
        id: 'imp-ch10-p15',
        type: 'paragraph',
        num: '§ 15',
        original:
          'The notions of limit and continuity which we have been defining must not be confounded with the notions of the limit of a function for approaches to a given argument, or the continuity of a function in the neighbourhood of a given argument. These are different notions, very important, but derivative from the above and more complicated. The continuity of motion (if motion is continuous) is an instance of the continuity of a function; on the other hand, the continuity of space and time (if they are continuous) is an instance of the continuity of series, or (to speak more cautiously) of a kind of continuity which can, by sufficient mathematical manipulation, be reduced to the continuity of series. In view of the fundamental importance of motion in applied mathematics, as well as for other reasons, it will be well to deal briefly with the notions of limits and continuity as applied to functions; but this subject will be best reserved for a separate chapter.',
        zh: '我们方才所定义的序列极限与序列连续性概念，绝不可同「当自变元趋近某一给定值时函数的极限」或「函数在某一给定自变元邻域内的连续性」这两个概念混为一谈。后两者是不同的概念，虽然同样极为重要，却是派生于上述概念且更为复杂的概念。运动的连续性（倘若运动果真连续的话）是函数连续性的一个实例；反之，空间与时间的连续性（倘若时空果真连续的话）则是序列连续性的一个实例——或者说得更审慎些，是一种经过充分数学处理之后可以化归为序列连续性的连续性。鉴于运动在应用数学中具有根本的重要性，兼及若干其他理由，我们很有必要简略讨论施用于函数的极限与连续性概念；不过这一课题最好留待单独一章专门处理。',
      },
      {
        id: 'imp-ch10-p16',
        type: 'paragraph',
        num: '§ 16',
        original:
          'The definitions of continuity which we have been considering, namely, those of Dedekind and Cantor, do not correspond very closely to the vague idea which is associated with the word in the mind of the man in the street or the philosopher. They conceive continuity rather as absence of separateness, the sort of general obliteration of distinctions which characterises a thick fog. A fog gives an impression of vastness without definite multiplicity or division. It is this sort of thing that a metaphysician means by “continuity,” declaring it, very truly, to be characteristic of his mental life and of that of children and animals.\n\nThe general idea vaguely indicated by the word “continuity” when so employed, or by the word “flux,” is one which is certainly quite different from that which we have been defining. Take, for example, the series of real numbers. Each is what it is, quite definitely and uncompromisingly; it does not pass over by imperceptible degrees into another; it is a hard, separate unit, and its distance from every other unit is finite, though it can be made less than any given finite amount assigned in advance. The question of the relation between the kind of continuity existing among the real numbers and the kind exhibited, e.g. by what we see at a given time, is a difficult and intricate one. It is not to be maintained that the two kinds are simply identical, but it may, I think, be very well maintained that the mathematical conception which we have been considering in this chapter gives the abstract logical scheme to which it must be possible to bring empirical material by suitable manipulation, if that material is to be called “continuous” in any precisely definable sense. It would be quite impossible to justify this thesis within the limits of the present volume. The reader who is interested may read an attempt to justify it as regards time in particular by the present author in the Monist for 1914-5, as well as in parts of Our Knowledge of the External World. With these indications, we must leave this problem, interesting as it is, in order to return to topics more closely connected with mathematics.',
        zh: '我们一直在考察的这些连续性定义——即戴德金与康托尔的定义——同普通路人或哲学家头脑中与「连续性」一词相联系的那种朦胧观念并不十分吻合。他们宁可把连续性设想为彼此分离性的消失，就像浓雾弥漫时那种一切界限尽皆泯灭的状态。一场浓雾给人以浩茫一片的印象，其中既无确定的杂多，亦无分明的区划。形而上学家所谓「连续性」指的正是这一类东西，而且他们宣称这是他们自身精神生活以及儿童与动物精神生活的特征——这话倒确实不假。\n\n在上述用法中由「连续性」一词或「流变」一词所隐约指称的那个笼统观念，无疑同我们前文所定义的概念大相径庭。试以实数序列为例。其中每一个实数都毫不含糊、斩钉截铁地是它自身；它绝不会不知不觉地渐变过渡成另一个实数；它是一个坚硬而分立的单元，它同其他每一个单元之间的距离都是有穷的——尽管这一距离可以小于预先指定的任何有穷量。存在于诸实数之间的那种连续性，同（比方说）我们在某一给定时刻的视觉所呈现的那种连续性，二者之间究竟是什么关系，乃是一个艰深而错综复杂的问题。我们并不能断言这两种连续性简单同一；但我认为完全可以合理地主张：任何经验材料，倘若要在任何可精确界定的意义上被称为「连续的」，就必须能够通过适当的逻辑处理纳入本章所考察的这一数学概念所提供的抽象逻辑图式之中。在本书篇幅限制之内，绝无可能为这一论断提供充分辩护。有兴趣的读者不妨参阅[本书作者发表于 1914—1915 年《一元论者》杂志上的文章]{#g-imp-c10-05}，以及《我们关于外在世界的知识》中的相关章节，其中曾专门针对时间尝试为这一论断作过论证。点明这些线索之后，尽管这一问题饶有趣味，我们仍不得不就此打住，以便回到同数学联系更切近的诸课题上来。',
        glosses: [
          {
            id: 'g-imp-c10-05',
            anchor: '本书作者发表于 1914—1915 年《一元论者》杂志上的文章',
            content:
              '指罗素于 1915 年 4 月发表在《一元论者》（The Monist）第二十五卷的论文《论时间经验》（On the Experience of Time；同年他还在该刊连载《论亲知的本性》等认识论论文）：针对柏格森与威廉·詹姆斯主张意识绵延浑然不可分而拒斥数学时间点的观点，罗素不假定无广延瞬间为经验原初材料，而是利用有穷感觉事件间的「同时重叠」与「完全早于」两种经验关系，将「瞬间」定义为两两重叠的极大事件族，从而由模糊绵延严格构造出稠密乃至连续的数学时间序。',
          },
        ],
      },
    ],
  },
  {
    id: 'ch11-limits-and-continuity-of-functions',
    roman: 'XI',
    titleOriginal: 'Chapter XI. Limits and Continuity of Functions',
    titleZh: '第十一章 函数的极限与连续性',
    aiModel: 'Gemini-4-Carbon',
    blocks: [
      {
        id: 'imp-ch11-p01',
        type: 'paragraph',
        num: '§ 01',
        original:
          'In this chapter we shall be concerned with the definition of the limit of a function (if any) as the argument approaches a given value, and also with the definition of what is meant by a “continuous function.” Both of these ideas are somewhat technical, and would hardly demand treatment in a mere introduction to mathematical philosophy but for the fact that, especially through the so-called infinitesimal calculus, wrong views upon our present topics have become so firmly embedded in the minds of professional philosophers that a prolonged and considerable effort is required for their uprooting. It has been thought ever since the time of Leibniz that the differential and integral calculus required infinitesimal quantities. Mathematicians (especially Weierstrass) proved that this is an error; but errors incorporated, e.g. in what Hegel has to say about mathematics, die hard, and philosophers have tended to ignore the work of such men as Weierstrass.',
        zh: '在本章中，我们将探讨当自变元趋近某一给定值时函数之极限（若存在的话）的定义，同时探讨所谓「连续函数」意指什么的定义。这两个观念都略带专门技术性，在一部纯粹的数理哲学导论中本未必需要专门论述；只因尤其是经由所谓「无穷小微积分」，关于这两个课题的种种谬见已在职业哲学家的头脑中扎根太深，非下一番持久而可观的功夫不足以将其连根拔除。自莱布尼茨时代以来，人们便一直以为微分学与积分学离不开无穷小量。数学家们（尤其是魏尔斯特拉斯）早已证明这是一种错误；然而，诸如[黑格尔关于数学的论述中所吸纳的那些谬误]{#g-imp-c11-01}却僵而不死，哲学家们向来倾向于对魏尔斯特拉斯这类学者的工作视而不见。',
        glosses: [
          {
            id: 'g-imp-c11-01',
            anchor: '黑格尔关于数学的论述中所吸纳的那些谬误',
            content:
              '黑格尔在《逻辑学》（「大逻辑」第一卷定量篇关于微分演算的三篇长篇注释，1812；1832 年修订）中排斥达朗贝尔的极限说，把微分 dx、dy 诠释为既已扬弃有限定量、又非空无所有的「正在消逝的量」（verschwindende Größen），奉为存在与非存在辩证统一的铁证；直至十九世纪末二十世纪初，英德新黑格尔派与部分新康德派（如赫尔曼·柯亨《无穷小方法原理与历史》，1883）仍据此坚持实存无穷小量。',
          },
        ],
      },
      {
        id: 'imp-ch11-p02',
        type: 'paragraph',
        num: '§ 02',
        original:
          'Limits and continuity of functions, in works on ordinary mathematics, are defined in terms involving number. This is not essential, as Dr Whitehead has shown.[1] We will, however, begin with the definitions in the text-books, and proceed afterwards to show how these definitions can be generalised so as to apply to series in general, and not only to such as are numerical or numerically measurable.',
        zh: '在普通数学著作中，函数的极限与连续性都是用涉及数的词项来定义的。正如怀特海博士业已证明的那样，这并非本质上必不可少的[^imp-fn-11-1]。不过，我们仍将从通行教科书中的定义谈起，然后再进一步说明如何把这些定义加以推广，使其适用于一般的序列，而不仅限于由数构成或可用数度量的序列。',
        authorNotes: [
          {
            id: 'imp-fn-11-1',
            original: 'See Principia Mathematica, vol. ii. *230–234.',
            zh: '参见《数学原理》第二卷第 230—234 节。',
          },
        ],
      },
      {
        id: 'imp-ch11-p03',
        type: 'paragraph',
        num: '§ 03',
        original:
          'Let us consider any ordinary mathematical function fx, where x and fx are both real numbers, and fx is one-valued—i.e. when x is given, there is only one value that fx can have. We call x the “argument,” and fx the “value for the argument x.” When a function is what we call “continuous,” the rough idea for which we are seeking a precise definition is that small differences in x shall correspond to small differences in fx, and if we make the differences in x small enough, we can make the differences in fx fall below any assigned amount. We do not want, if a function is to be continuous, that there shall be sudden jumps, so that, for some value of x, any change, however small, will make a change in fx which exceeds some assigned finite amount. The ordinary simple functions of mathematics have this property: it belongs, for example, to x^2, x^3, ... log x, sin x, and so on. But it is not at all difficult to define discontinuous functions. Take, as a non-mathematical example, “the place of birth of the youngest person living at time t.” This is a function of t; its value is constant from the time of one person’s birth to the time of the next birth, and then the value changes suddenly from one birthplace to the other. An analogous mathematical example would be “the integer next below x,” where x is a real number. This function remains constant from one integer to the next, and then gives a sudden jump. The actual fact is that, though continuous functions are more familiar, they are the exceptions: there are infinitely more discontinuous functions than continuous ones.',
        zh: '让我们考察任意一个普通的数学函数 fx，其中 x 与 fx 都是实数，且 fx 是单值的——也就是说，当给定 x 时，fx 只能取唯一一个值。我们称 x 为「自变元」，称 fx 为「对应于自变元 x 的值」。当一个函数属于我们所谓「连续的」函数时，我们正要为其寻求精确定义的那个粗略想法是：x 的微小差异应当对应于 fx 的微小差异，而且只要让 x 的差异足够小，就能使 fx 的差异低于预先指定的任何数量。倘若一个函数要是连续的，我们便不希望它出现突兀的跳跃，以致在 x 的某个值处，无论多么微小的变动都会在 fx 中造成超出某给定有穷量的剧变。数学中习见的简单函数都具备这一连续性质：例如 x², x³, …, log x, sin x 等等莫不如此。然而，要定义不连续函数也丝毫不难。试举一个非数学的例子：「在时刻 t 在世的最年幼者的出生地。」这是关于 t 的一个函数；从一个人出生到下一个人出生这段时间内，它的值始终恒定不变，而到下一名婴儿降生的瞬间，它的值便从前一个出生地突变为另一个出生地。与之相似的数学例子是「紧接在 x 下方的那个整数」，其中 x 为实数。这个函数从一个整数到下一个整数之间始终保持不变，随后便突然发生一次跳跃。真实情况是，尽管连续函数更为我们熟知，它们却纯属例外：[不连续函数比连续函数要多出无穷多倍]{#g-imp-c11-02}。',
        glosses: [
          {
            id: 'g-imp-c11-02',
            anchor: '不连续函数比连续函数要多出无穷多倍',
            content:
              '由超穷基数算术即可严格推出：任意实变连续函数完全由它在全部有理数（共 ℵ₀ 个点）上的取值唯一确定，故全体连续实函数的基数仅为 (2^ℵ₀)^ℵ₀ = 2^ℵ₀（与实数集本身等势）；而全体实变单值函数的基数高达 (2^ℵ₀)^(2^ℵ₀) = 2^(2^ℵ₀)，依康托尔定理严格大于 2^ℵ₀。',
          },
        ],
      },
      {
        id: 'imp-ch11-p04',
        type: 'paragraph',
        num: '§ 04',
        original:
          'Many functions are discontinuous for one or several values of the variable, but continuous for all other values. Take as an example sin 1/x. The function sin θ passes through all values from -1 to 1 every time that θ passes from -π/2 to π/2, or from π/2 to 3π/2, or generally from (2n-1)π/2 to (2n+1)π/2, where n is any integer. Now if we consider 1/x when x is very small, we see that as x diminishes 1/x grows faster and faster, so that it passes more and more quickly through the cycle of values from one multiple of π/2 to another as x becomes smaller and smaller. Consequently sin 1/x passes more and more quickly from -1 to 1 and back again, as x grows smaller. In fact, if we take any interval containing 0, say the interval from -ε to +ε where ε is some very small number, sin 1/x will go through an infinite number of oscillations in this interval, and we cannot diminish the oscillations by making the interval smaller. Thus round about the argument 0 the function is discontinuous. It is easy to manufacture functions which are discontinuous in several places, or in ℵ_0 places, or everywhere. Examples will be found in any book on the theory of functions of a real variable.',
        zh: '许多函数在变元取某一个或某几个值时不连续，而在其余一切值处皆连续。不妨[以 sin 1/x 为例]{#g-imp-c11-03}。每当 θ 从 −π/2 变到 π/2，或者从 π/2 变到 3π/2，或者一般地从 (2n − 1)π/2 变到 (2n + 1)π/2（其中 n 为任意整数）时，函数 sin θ 都会取遍从 −1 到 1 的全部值。现在考察当 x 非常小时 1/x 的表现：随着 x 减小，1/x 增长得越来越快，因而随着 x 变得越来越小，它穿过从 π/2 的一个倍数到下一个倍数这一取值周期的速度也越来越急促。结果便是，随着 x 变小，sin 1/x 从 −1 变到 1 再折返 −1 的往复也越来越急促。事实上，只要我们任取一个包含 0 的区间，比方说从 −ε 到 +ε 的区间（其中 ε 是某个极小的正数），sin 1/x 在这个区间内就会经历无穷多次振荡，而且无论把区间缩得多小，我们都无法减少这种振荡。因此，在自变元 0 附近，这个函数是不连续的。要构造在若干处不连续、在 ℵ₀ 处不连续乃至处处不连续的函数都轻而易举。在任何一部实变函数论著作中都能找到这类实例。',
        glosses: [
          {
            id: 'g-imp-c11-03',
            anchor: '以 sin 1/x 为例',
            content:
              '即函数 f(x) = sin(1/x)，十九世纪实变函数论用以剖析第二类（振荡型）间断点的标准范例；本段末所提「在 ℵ₀ 处不连续」如黎曼函数（仅在全体有理点处间断），「处处不连续」则如狄利克雷函数（1829 年提出，有理点取 1、无理点取 0）。',
          },
        ],
      },
      {
        id: 'imp-ch11-p05',
        type: 'paragraph',
        num: '§ 05',
        original:
          'Proceeding now to seek a precise definition of what is meant by saying that a function is continuous for a given argument, when argument and value are both real numbers, let us first define a “neighbourhood” of a number x as all the numbers from x-ε to x+ε, where ε is some number which, in important cases, will be very small. It is clear that continuity at a given point has to do with what happens in any neighbourhood of that point, however small.\n\nWhat we desire is this: If a is the argument for which we wish our function to be continuous, let us first define a neighbourhood (α say) containing the value fa which the function has for the argument a; we desire that, if we take a sufficiently small neighbourhood containing a, all values for arguments throughout this neighbourhood shall be contained in the neighbourhood α, no matter how small we may have made α. That is to say, if we decree that our function is not to differ from fa by more than some very tiny amount, we can always find a stretch of real numbers, having a in the middle of it, such that throughout this stretch fx will not differ from fa by more than the prescribed tiny amount. And this is to remain true whatever tiny amount we may select. Hence we are led to the following definition:—\n\nThe function f(x) is said to be “continuous” for the argument a if, for every positive number σ, different from 0, but as small as we please, there exists a positive number ε, different from 0, such that, for all values of δ which are numerically less[2] than ε, the difference f(a+δ) - f(a) is numerically less than σ.\n\nIn this definition, σ first defines a neighbourhood of f(a), namely, the neighbourhood from f(a) - σ to f(a) + σ. The definition then proceeds to say that we can (by means of ε) define a neighbourhood, namely, that from a - ε to a+ε, such that, for all arguments within this neighbourhood, the value of the function lies within the neighbourhood from f(a) - σ to f(a) + σ. If this can be done, however σ may be chosen, the function is “continuous” for the argument a.',
        zh: '当自变元与函数值均为实数时，为了给「函数对于某一给定自变元连续」寻求一项精确定义，让我们先把一个数 x 的「邻域」定义为从 x − ε 到 x + ε 的全体实数，其中 ε 是某个（在紧要场合将非常微小的）正数。显而易见，在某给定点处的连续性，关乎该点无论多么微小的任何邻域内所发生的情形。\n\n我们所要求的是：设 a 是我们希望函数在那里连续的自变元，先定义一个包含该函数在自变元 a 处所取值 fa 的邻域（不妨记作 α）；我们要求，无论把 α 选得多么微小，只要取一个包含 a 在内的充分小的邻域，对应于这整个邻域内一切自变元的函数值就全都包含在邻域 α 之中。也就是说，倘若我们规定函数值与 fa 的偏差不得超过某个极其微小的量，就总能找到以 a 为中心的一段实数区间，使得在这整段区间内，fx 与 fa 的偏差都不会超过那个规定的微小量。而且无论我们挑选怎样的微小量，这一点都必须始终成立。由此我们被引向如下定义：\n\n若对于每一个异于 0、但可随我们心意任意微小的正数 σ，都存在一个异于 0 的正数 ε，使得对于一切在数值上小于[^imp-fn-11-2] ε 的 δ 值，差值 f(a + δ) − f(a) 在数值上都小于 σ，则[称函数 f(x) 对于自变元 a 是「连续的」]{#g-imp-c11-04}。\n\n在这项定义中，σ 首先界定了 f(a) 的一个邻域，即从 f(a) − σ 到 f(a) + σ 的邻域。定义接着指出，我们可以（借由 ε）界定一个邻域，即从 a − ε 到 a + ε 的邻域，使得对于该邻域内部的一切自变元，函数的值都落在从 f(a) − σ 到 f(a) + σ 的邻域之内。只要无论怎样选取 σ 都能做到这一点，该函数对于自变元 a 便是「连续的」。',
        authorNotes: [
          {
            id: 'imp-fn-11-2',
            original:
              'A number is said to be “numerically less” than ε when it lies between -ε and +ε.',
            zh: '当一个数位于 −ε 与 +ε 之间时，便称它「在数值上小于」ε。',
          },
        ],
        glosses: [
          {
            id: 'g-imp-c11-04',
            anchor: '称函数 f(x) 对于自变元 a 是「连续的」',
            content:
              '即现代分析学通行的魏尔斯特拉斯静力化连续定义（现代教材常将罗素此处的正数对 σ, ε 记作 ε, δ）：以全称—存在量词的嵌套彻底取代早期微积分所谓「当自变元发生无穷小增量时函数亦只发生无穷小变化」的模糊表述。',
          },
        ],
      },
      {
        id: 'imp-ch11-p06',
        type: 'paragraph',
        num: '§ 06',
        original:
          'So far we have not defined the “limit” of a function for a given argument. If we had done so, we could have defined the continuity of a function differently: a function is continuous at a point where its value is the same as the limit of its values for approaches either from above or from below. But it is only the exceptionally “tame” function that has a definite limit as the argument approaches a given point. The general rule is that a function oscillates, and that, given any neighbourhood of a given argument, however small, a whole stretch of values will occur for arguments within this neighbourhood. As this is the general rule, let us consider it first.',
        zh: '到目前为止，我们还没有定义函数对于某一给定自变元的「极限」。假如我们先定义了函数极限，原本也可以换一种方式来定义函数的连续性：当函数在某一点处的值，同自变元无论从上方还是从下方趋近该点时函数值的极限完全相同时，该函数在该点便是连续的。然而，唯有格外「温顺」的函数，才会在自变元趋近某给定点时拥有一个确定的极限。普遍的通例反倒是函数发生振荡，使得对于给定自变元的无论多么微小的任何邻域，该邻域内的自变元都会取出一整段的函数值。既然这才是通例，我们不妨先来考察这种一般情形。',
      },
      {
        id: 'imp-ch11-p07',
        type: 'paragraph',
        num: '§ 07',
        original:
          'Let us consider what may happen as the argument approaches some value a from below. That is to say, we wish to consider what happens for arguments contained in the interval from a-ε to a, where ε is some number which, in important cases, will be very small.\n\nThe values of the function for arguments from a-ε to a (a excluded) will be a set of real numbers which will define a certain section of the set of real numbers, namely, the section consisting of those numbers that are not greater than all the values for arguments from a-ε to a. Given any number in this section, there are values at least as great as this number for arguments between a-ε and a, i.e. for arguments that fall very little short of a (if ε is very small). Let us take all possible ε’s and all possible corresponding sections. The common part of all these sections we will call the “ultimate section” as the argument approaches a. To say that a number z belongs to the ultimate section is to say that, however small we may make ε, there are arguments between a-ε and a for which the value of the function is not less than z.',
        zh: '让我们考察当自变元从下方趋近某值 a 时可能发生的情形。也就是说，我们要考察对于包含在从 a − ε 到 a 这一区间内的自变元（其中 ε 在紧要场合将是一个极小的正数）会发生什么。\n\n函数对于从 a − ε 到 a（不含 a 本身）之间各自变元所取的值构成一组实数，这组实数将在全体实数集合中确定某一个下截部，即由并非大于「从 a − ε 到 a 之间各自变元所对应的全部函数值」的那些实数所组成的截部。给定这个截部中的任意一个数，在 a − ε 与 a 之间的自变元——亦即（当 ε 极小时）仅比 a 略小一点点的自变元——当中，总能找到至少与这个数一样大的函数值。现在让我们取遍一切可能的 ε 以及与之对应的一切可能的下截部。所有这些下截部的公共部分，我们将称之为当自变元趋近 a 时的「**终极截部**」。说某数 z 属于该终极截部，意思就是：无论我们把 ε 取多么小，在 a − ε 与 a 之间总存在某些自变元，使得函数在那里的值不小于 z。',
      },
      {
        id: 'imp-ch11-p08',
        type: 'paragraph',
        num: '§ 08',
        original:
          'We may apply exactly the same process to upper sections, i.e. to sections that go from some point up to the top, instead of from the bottom up to some point. Here we take those numbers that are not less than all the values for arguments from a-ε to a; this defines an upper section which will vary as ε varies. Taking the common part of all such sections for all possible ε’s, we obtain the “ultimate upper section.” To say that a number z belongs to the ultimate upper section is to say that, however small we make ε, there are arguments between a-ε and a for which the value of the function is not greater than z.\n\nIf a term z belongs both to the ultimate section and to the ultimate upper section, we shall say that it belongs to the “ultimate oscillation.” We may illustrate the matter by considering once more the function sin 1/x as x approaches the value 0. We shall assume, in order to fit in with the above definitions, that this value is approached from below.\n\nLet us begin with the “ultimate section.” Between -ε and 0, whatever ε may be, the function will assume the value 1 for certain arguments, but will never assume any greater value. Hence the ultimate section consists of all real numbers, positive and negative, up to and including 1; i.e. it consists of all negative numbers together with 0, together with the positive numbers up to and including 1.\n\nSimilarly the “ultimate upper section” consists of all positive numbers together with 0, together with the negative numbers down to and including -1.\n\nThus the “ultimate oscillation” consists of all real numbers from -1 to 1, both included.\n\nWe may say generally that the “ultimate oscillation” of a function as the argument approaches a from below consists of all those numbers x which are such that, however near we come to a, we shall still find values as great as x and values as small as x.',
        zh: '我们可以把完全相同的程序施用于上截部，即从某一点一路向上延伸到顶、而非从底部向上延伸到某一点的那些截部。在这里，我们取并非小于「从 a − ε 到 a 之间各自变元所对应的全部函数值」的那些数；这就定义了一个随 ε 变化而变化的上截部。取遍一切可能 ε 所对应的全部此类上截部的公共部分，我们便得到「**终极上截部**」。说某数 z 属于终极上截部，意思就是：无论我们把 ε 取多么小，在 a − ε 与 a 之间总存在某些自变元，使得函数在那里的值不大于 z。\n\n若某一项 z 既属于终极截部又属于终极上截部，我们便说它属于「**终极振幅**」。不妨再次考察当 x 趋近 0 时函数 sin 1/x 的表现，以此来阐明这一概念。为了契合上述定义，我们假定它是从下方趋近 0 的。\n\n先看「终极截部」。无论 ε 是什么正数，在 −ε 与 0 之间，该函数都会在若干自变元处取到值 1，却绝不会取到任何更大的值。因此，终极截部由直至 1 并包含 1 在内的全体正负实数组成；也就是说，它由全体负数、0 以及直至 1 并包含 1 在内的正数合在一起组成。\n\n同理，「终极上截部」由全体正数、0 以及向下直至 −1 并包含 −1 在内的负数合在一起组成。\n\n于是，「终极振幅」便由从 −1 到 1（首尾均含在内）的全体实数组成。\n\n一般而言，我们可以说：当自变元从下方趋近 a 时，一个函数的「终极振幅」由一切满足如下条件的数 x 组成——无论我们从下方逼近 a 到何种程度，总还能找到至少与 x 一样大的函数值，也总还能找到至少与 x 一样小的函数值。',
      },
      {
        id: 'imp-ch11-p09',
        type: 'paragraph',
        num: '§ 09',
        original:
          'The ultimate oscillation may contain no terms, or one term, or many terms. In the first two cases the function has a definite limit for approaches from below. If the ultimate oscillation has one term, this is fairly obvious. It is equally true if it has none; for it is not difficult to prove that, if the ultimate oscillation is null, the boundary of the ultimate section is the same as that of the ultimate upper section, and may be defined as the limit of the function for approaches from below. But if the ultimate oscillation has many terms, there is no definite limit to the function for approaches from below. In this case we can take the lower and upper boundaries of the ultimate oscillation (i.e. the lower boundary of the ultimate upper section and the upper boundary of the ultimate section) as the lower and upper limits of its “ultimate” values for approaches from below. Similarly we obtain lower and upper limits of the “ultimate” values for approaches from above. Thus we have, in the general case, four limits to a function for approaches to a given argument. The limit for a given argument a only exists when all these four are equal, and is then their common value. If it is also the value for the argument a, the function is continuous for this argument. This may be taken as defining continuity: it is equivalent to our former definition.',
        zh: '终极振幅可能不含任何项，也可能只含一项，还可能含有许多项。在前两种情形下，当自变元从下方趋近时，该函数拥有一个确定的极限。若终极振幅只含一项，这一点相当明显。若终极振幅不含任何项，结论也同样成立；因为不难证明，当终极振幅为空时，终极截部的上界限与终极上截部的下界限完全重合，而这一公共界限便可定义为自变元从下方趋近时该函数的极限。但如果终极振幅含有许多项，该函数在自变元从下方趋近时便没有确定的极限。在这种情形下，我们可以取终极振幅的下界限与上界限（亦即终极上截部的下界限与终极截部的上界限），分别作为自变元从下方趋近时其「终极」取值的下极限与上极限。用同样的方法，我们又可以得到自变元从上方趋近时其「终极」取值的下极限与上极限。因此，[在一般情况下，当自变元趋近某一给定自变元时，一个函数共有四个极限]{#g-imp-c11-05}。唯有当这四个极限全部相等时，函数对应于给定自变元 a 的极限才存在，此时该极限便是它们四者的公共值。倘若这个公共值同时又恰好等于函数在自变元 a 处所取的值，那么该函数对于这一自变元便是连续的。这也可以直接采纳为连续性的定义：它与我们先前的定义完全等价。',
        glosses: [
          {
            id: 'g-imp-c11-05',
            anchor: '在一般情况下，当自变元趋近某一给定自变元时，一个函数共有四个极限',
            content:
              '即实变函数论中的四个单侧上下极限（左极限的下极限与上极限、右极限的下极限与上极限），由意大利数学家迪尼（Ulisse Dini）在《实变函数论基础》（1878）中连同四类迪尼导数一并系统确立；《数学原理》第二卷第 231—232 节由怀特海纯用序关系的截部交集予以重构。',
          },
        ],
      },
      {
        id: 'imp-ch11-p10',
        type: 'paragraph',
        num: '§ 10',
        original:
          'We can define the limit of a function for a given argument (if it exists) without passing through the ultimate oscillation and the four limits of the general case. The definition proceeds, in that case, just as the earlier definition of continuity proceeded. Let us define the limit for approaches from below. If there is to be a definite limit for approaches to a from below, it is necessary and sufficient that, given any small number σ, two values for arguments sufficiently near to a (but both less than a) will differ by less than σ; i.e. if ε is sufficiently small, and our arguments both lie between a-ε and a (a excluded), then the difference between the values for these arguments will be less than σ. This is to hold for any σ, however small; in that case the function has a limit for approaches from below. Similarly we define the case when there is a limit for approaches from above. These two limits, even when both exist, need not be identical; and if they are identical, they still need not be identical with the value for the argument a. It is only in this last case that we call the function continuous for the argument a.\n\nA function is called “continuous” (without qualification) when it is continuous for every argument.',
        zh: '我们也可以不必绕道终极振幅以及一般情形下的四个极限，而直接定义函数对于某一给定自变元的极限（若极限存在的话）。那样一来，定义的推进方式便与前文连续性定义的推进方式如出一辙。不妨先定义从下方趋近时的极限存在条件。要想在从下方趋近 a 时存在一个确定的极限，其充要条件是：给定任意微小正数 σ，对应于充分接近 a（但均小于 a）的两个自变元的两个函数值，其差值小于 σ；也就是说，只要 ε 充分小，且所取的两个自变元都位于 a − ε 与 a 之间（不含 a），对应于这两个自变元的函数值之差便小于 σ。这一条件须对无论多么微小的任何 σ 皆成立；满足这一条件时，该函数在从下方趋近时便拥有极限。用同样的方式，我们可以定义从上方趋近时拥有极限的情形。这两个单侧极限即便双双存在，也未必相同；即便它们彼此相同，也依然未必与函数在自变元 a 处所取的值相同。唯有在最后这一种三者皆同的情形下，我们才称该函数对于自变元 a 是连续的。\n\n当一个函数对于其每一个自变元都连续时，便不加限定地径称该函数为「**连续的**」。',
      },
      {
        id: 'imp-ch11-p11',
        type: 'paragraph',
        num: '§ 11',
        original:
          'Another slightly different method of reaching the definition of continuity is the following:—\n\nLet us say that a function “ultimately converges into a class α” if there is some real number such that, for this argument and all arguments greater than this, the value of the function is a member of the class α. Similarly we shall say that a function “converges into α as the argument approaches x from below” if there is some argument y less than x such that throughout the interval from y (included) to x (excluded) the function has values which are members of α. We may now say that a function is continuous for the argument a, for which it has the value fa, if it satisfies four conditions, namely:—\n\n(1) Given any real number less than fa, the function converges into the successors of this number as the argument approaches a from below;\n\n(2) Given any real number greater than fa, the function converges into the predecessors of this number as the argument approaches a from below;\n\n(3) and (4) Similar conditions for approaches to a from above.\n\nThe advantage of this form of definition is that it analyses the conditions of continuity into four, derived from considering arguments and values respectively greater or less than the argument and value for which continuity is to be defined.',
        zh: '通往连续性定义的另一条略有差异的途径如下：\n\n若存在某个实数，使得对于这个自变元以及一切大于它的自变元，函数的值都是类 α 的成员，我们便说该函数「终极收敛于类 α」。同理，若存在某个小于 x 的自变元 y，使得在从 y（含）到 x（不含）的整个区间内，函数所取的值都是 α 的成员，我们便说「当自变元从下方趋近 x 时，该函数收敛于 α」。现在我们可以说：设函数对于自变元 a 取值为 fa，若该函数满足以下四项条件，则它对于自变元 a 是连续的：\n\n（1）给定任意小于 fa 的实数，当自变元从下方趋近 a 时，函数收敛于该数的全体后继；\n\n（2）给定任意大于 fa 的实数，当自变元从下方趋近 a 时，函数收敛于该数的全体前驱；\n\n（3）与（4）对于自变元从上方趋近 a 的情形，同样满足两项类似条件。\n\n这一定义形式的长处在于，它通过分别考察大于或小于待界定连续性之点处的自变元与函数值，把连续性的条件清晰地拆解成了四项纯序条件。',
      },
      {
        id: 'imp-ch11-p12',
        type: 'paragraph',
        num: '§ 12',
        original:
          'We may now generalise our definitions so as to apply to series which are not numerical or known to be numerically measurable. The case of motion is a convenient one to bear in mind. There is a story by H. G. Wells which will illustrate, from the case of motion, the difference between the limit of a function for a given argument and its value for the same argument. The hero of the story, who possessed, without his knowledge, the power of realising his wishes, was being attacked by a policeman, but on ejaculating “Go to——” he found that the policeman disappeared. If f(t) was the policeman’s position at time t, and t_0 the moment of the ejaculation, the limit of the policeman’s positions as t approached to t_0 from below would be in contact with the hero, whereas the value for the argument t_0 was —. But such occurrences are supposed to be rare in the real world, and it is assumed, though without adequate evidence, that all motions are continuous, i.e. that, given any body, if f(t) is its position at time t, f(t) is a continuous function of t. It is the meaning of “continuity” involved in such statements which we now wish to define as simply as possible.',
        zh: '现在我们可以把上述各项定义加以推广，使其适用于并非由数构成、亦未必可用数度量的序列。不妨心中记着运动这一实例作为参照。[H. G. 威尔斯写过一篇小说]{#g-imp-c11-06}，恰好可以从运动的角度生动说明函数在某一给定自变元处的极限与它在同一自变元处的值有何区别。故事的主人公在浑然不觉间拥有了心想事成的神力；一次他遭到一名警察袭击，脱口喊了一句「去——吧！」，结果发现那名警察当场凭空消失了。假如以 f(t) 表示警察在时刻 t 的位置，以 t₀ 表示脱口呼喊的那一瞬间，那么当 t 从下方趋近 t₀ 时，警察位置的极限乃是与主人公近身接触之处，而对应于自变元 t₀ 本身的函数值却在「——」了。不过一般认为，这类事件在现实世界中殊不多见；人们通常假定——尽管并无充足的证据——一切运动都是连续的，亦即给定任何物体，若 f(t) 是它在时刻 t 的位置，则 f(t) 是关于 t 的连续函数。我们现在想要尽可能简明地加以定义的，正是此类陈述中所蕴含的「连续性」之意义。',
        glosses: [
          {
            id: 'g-imp-c11-06',
            anchor: 'H. G. 威尔斯写过一篇小说',
            content:
              '赫伯特·乔治·威尔斯（H. G. Wells，1866—1946），英国作家。此处引自其奇幻短篇小说《能创造奇迹的人》（The Man Who Could Work Miracles，1898）：平庸小职员福瑟林盖意外获得言出法随的超能力，夜间与巡警温奇冲突时脱口骂出「见鬼去吧！」（Go to Hades!——罗素在文中按英语避讳惯例隐作长破折号），巡警瞬间消失并坠入烈焰腾腾的地下冥界（随后主人公反悔，又改口将其瞬移至旧金山）。',
          },
        ],
      },
      {
        id: 'imp-ch11-p13',
        type: 'paragraph',
        num: '§ 13',
        original:
          'The definitions given for the case of functions where argument and value are real numbers can readily be adapted for more general use.\n\nLet P and Q be two relations, which it is well to imagine serial, though it is not necessary to our definitions that they should be so. Let R be a one-many relation whose domain is contained in the field of P, while its converse domain is contained in the field of Q. Then R is (in a generalised sense) a function, whose arguments belong to the field of Q, while its values belong to the field of P. Suppose, for example, that we are dealing with a particle moving on a line: let Q be the time-series, P the series of points on our line from left to right, R the relation of the position of our particle on the line at time a to the time a, so that “the R of a” is its position at time a. This illustration may be borne in mind throughout our definitions.\n\nWe shall say that the function R is continuous for the argument a if, given any interval α on the P-series containing the value of the function for the argument a, there is an interval on the Q-series containing a not as an end-point and such that, throughout this interval, the function has values which are members of α. (We mean by an “interval” all the terms between any two; i.e. if x and y are two members of the field of P, and x has the relation P to y, we shall mean by the “P-interval x to y” all terms z such that x has the relation P to z and z has the relation P to y—together, when so stated, with x or y themselves.)',
        zh: '前文针对自变元与函数值皆为实数的函数所给出的各项定义，很容易改写以供更一般的场合使用。\n\n设 P 与 Q 是两个关系——最好把它们设想为序列关系，尽管我们的定义本身并不要求它们非得如此不可。设 R 是一个一对多关系，其定义域包含在 P 的场中，其逆域包含在 Q 的场中。于是（在广义上）R 便是一个函数，它的自变元属于 Q 的场，它的值则属于 P 的场。比方说，假定我们正在处理一个在直线上运动的质点：设 Q 为时间序列，P 为直线上从左到右的点序列，R 为该质点在时刻 a 位于直线上的位置对时刻 a 所具有的关系，使得「a 的 R」便是它在时刻 a 的位置。在阅读以下定义时，不妨始终将这一实例存于心中。\n\n我们规定：若给定 P-序列上包含函数在自变元 a 处所取值在内的任意区间 α，在 Q-序列上都存在一个包含 a 且不以 a 为端点的区间，使得在后一整个区间内，函数所取的值全都是 α 的成员，则称函数 R 对于自变元 a 是**连续的**。（我们所谓「区间」，是指任意两项之间的一切项；也就是说，若 x 与 y 是 P 之场的两个成员，且 x 对 y 具有关系 P，则「从 x 到 y 的 P-区间」意指满足「x 对 z 具有关系 P 且 z 对 y 具有关系 P」的一切项 z——当另行指明时，亦可连同端点 x 或 y 本身一并计入。）',
      },
      {
        id: 'imp-ch11-p14',
        type: 'paragraph',
        num: '§ 14',
        original:
          'We can easily define the “ultimate section” and the “ultimate oscillation.” To define the “ultimate section” for approaches to the argument a from below, take any argument y which precedes a (i.e. has the relation Q to a), take the values of the function for all arguments up to and including y, and form the section of P defined by these values, i.e. those members of the P-series which are earlier than or identical with some of these values. Form all such sections for all y’s that precede a, and take their common part; this will be the ultimate section. The ultimate upper section and the ultimate oscillation are then defined exactly as in the previous case.',
        zh: '我们同样不难定义「终极截部」与「终极振幅」。为了定义当自变元从下方趋近 a 时的「终极截部」，任取一个先于 a（即对 a 具有关系 Q）的自变元 y，[取直至 y 并包含 y 在内的全部自变元所对应的函数值]{#g-imp-c11-07}，并构造由这些函数值所确定的 P 之截部，即 P-序列中早于上述某个函数值或与之同一的那些成员。针对一切先于 a 的 y 构造出全部此类截部，再取它们的公共部分，所得便是终极截部。至于终极上截部与终极振幅，则按与先前实数情形完全相同的方式加以定义。',
        glosses: [
          {
            id: 'g-imp-c11-07',
            anchor: '取直至 y 并包含 y 在内的全部自变元所对应的函数值',
            content:
              '系罗素 1919 年初版与 1920 年再版的行文笔误。对照本章前文实数函数情形（取 a − ε 与 a 之间的自变元）及《数学原理》第二卷第 230.01 条形式定义，此处应为取从 y（含）起直至 a（不含）这一 Q-区间内的全部自变元所对应的函数值。',
          },
        ],
      },
      {
        id: 'imp-ch11-p15',
        type: 'paragraph',
        num: '§ 15',
        original:
          'The adaptation of the definition of convergence and the resulting alternative definition of continuity offers no difficulty of any kind.\n\nWe say that a function R is “ultimately Q-convergent into α” if there is a member y of the converse domain of R and the field of Q such that the value of the function for the argument y and for any argument to which y has the relation Q is a member of α. We say that R “Q-converges into α as the argument approaches a given argument a” if there is a term y having the relation Q to a and belonging to the converse domain of R and such that the value of the function for any argument in the Q-interval from y (inclusive) to a (exclusive) belongs to α.\n\nOf the four conditions that a function must fulfil in order to be continuous for the argument a, the first is, putting b for the value for the argument a:\n\nGiven any term having the relation P to b, R Q-converges into the successors of b (with respect to P) as the argument approaches a from below.\n\nThe second condition is obtained by replacing P by its converse; the third and fourth are obtained from the first and second by replacing Q by its converse.',
        zh: '将收敛的定义以及由此得出的第二种连续性定义加以改写，同样不存在任何困难。\n\n若存在一个既属于 R 之逆域又属于 Q 之场的成员 y，使得函数对于自变元 y 以及对于 y 对之具有关系 Q 的任何自变元所取的值都是 α 的成员，我们便称函数 R「终极 Q-收敛于 α」。若存在一个对 a 具有关系 Q 且属于 R 之逆域的项 y，使得对于从 y（含）到 a（不含）的 Q-区间内的任何自变元，函数所取的值都属于 α，我们便称「当自变元趋近给定自变元 a 时，R Q-收敛于 α」。\n\n在函数为对于自变元 a 连续所必须满足的四项条件中，设对应于自变元 a 的函数值为 b，则第一项条件为：\n\n给定对 b 具有关系 P 的任意一项，当自变元从下方趋近 a 时，[R Q-收敛于 b（关于 P 而言）的全体后继]{#g-imp-c11-08}。\n\n把其中的 P 替换为它的逆关系，便得到第二项条件；把第一、第二两项条件中的 Q 替换为它的逆关系，便得到第三项与第四项条件。',
        glosses: [
          {
            id: 'g-imp-c11-08',
            anchor: 'R Q-收敛于 b（关于 P 而言）的全体后继',
            content:
              '原文作 successors of b，亦系罗素沿袭初版的一处笔误：对照本章前文实数函数连续性的第一项条件（「收敛于该数的全体后继」，该数严格小于 fa）及《数学原理》第二卷第 234.12 条定理，此处应为「收敛于该给定项（而非 b 本身）关于 P 的全体后继」，否则 b 本身将被排除在收敛目标类之外。',
          },
        ],
      },
      {
        id: 'imp-ch11-p16',
        type: 'paragraph',
        num: '§ 16',
        original:
          'There is thus nothing, in the notions of the limit of a function or the continuity of a function, that essentially involves number. Both can be defined generally, and many propositions about them can be proved for any two series (one being the argument-series and the other the value-series). It will be seen that the definitions do not involve infinitesimals. They involve infinite classes of intervals, growing smaller without any limit short of zero, but they do not involve any intervals that are not finite. This is analogous to the fact that if a line an inch long be halved, then halved again, and so on indefinitely, we never reach infinitesimals in this way: after n bisections, the length of our bit is 1/2^n of an inch; and this is finite whatever finite number n may be. The process of successive bisection does not lead to divisions whose ordinal number is infinite, since it is essentially a one-by-one process. Thus infinitesimals are not to be reached in this way. Confusions on such topics have had much to do with the difficulties which have been found in the discussion of infinity and continuity.',
        zh: '由此可见，在函数的极限或函数的连续性这两个概念中，没有任何成分本质上非涉及数不可。二者都可以作完全一般的定义，而且关于它们的许多命题对于任意两个序列（一个作为自变元序列，另一个作为函数值序列）都可以得到证明。不难看出，这些定义丝毫不涉及无穷小量。它们固然涉及无穷多个区间所构成的类——这些区间不断缩小，在抵达零之前没有任何下限——却并不涉及任何非有穷的区间。这就好比把一条一英寸长的线段对折，再对折，如此无止境地继续下去，我们永远不会靠这种方式抵达无穷小量：经过 n 次二等分之后，所得小段的长度是一英寸的 1/2^n；而无论 n 是什么有穷数，这个长度都是有穷的。由于逐次二等分本质上是一个一步接一步推进的过程，它绝不会产生序数为无穷的分割。因此，循此途径绝无可能抵达无穷小量。人们在探讨无穷与连续性时所遭遇的重重困难，很大程度上正是源于在这一类问题上的思想混乱。',
      },
    ],
  },
  {
    id: 'ch12-selections-and-the-multiplicative-axiom',
    roman: 'XII',
    titleOriginal: 'Chapter XII. Selections and the Multiplicative Axiom',
    titleZh: '第十二章 选择与乘法公理',
    aiModel: 'Gemini-4-Carbon',
    blocks: [
      {
        id: 'imp-ch12-p01',
        type: 'paragraph',
        num: '§ 01',
        original:
          'In this chapter we have to consider an axiom which can be enunciated, but not proved, in terms of logic, and which is convenient, though not indispensable, in certain portions of mathematics. It is convenient, in the sense that many interesting propositions, which it seems natural to suppose true, cannot be proved without its help; but it is not indispensable, because even without those propositions the subjects in which they occur still exist, though in a somewhat mutilated form.\n\nBefore enunciating the multiplicative axiom, we must first explain the theory of selections, and the definition of multiplication when the number of factors may be infinite.',
        zh: '在本章中，我们要考察一条可以用逻辑词项加以陈述、却无法用逻辑加以证明的公理；在数学的若干部分中，它虽非不可或缺，却颇为便利。说它便利，是因为有许多饶有趣味且人们自然而然会以为是真的命题，非借助它便无法得到证明；说它并非不可或缺，则是因为即便没有那些命题，它们所在的数学分支依然存在，只不过形态略显残缺罢了。\n\n在正式陈述乘法公理之前，我们必须先解说选择理论，以及当因子的个数可能为无穷时乘法的定义。',
      },
      {
        id: 'imp-ch12-p02',
        type: 'paragraph',
        num: '§ 02',
        original:
          'In defining the arithmetical operations, the only correct procedure is to construct an actual class (or relation, in the case of relation-numbers) having the required number of terms. This sometimes demands a certain amount of ingenuity, but it is essential in order to prove the existence of the number defined. Take, as the simplest example, the case of addition. Suppose we are given a cardinal number μ, and a class α which has μ terms. How shall we define μ+μ? For this purpose we must have two classes having μ terms, and they must not overlap. We can construct such classes from α in various ways, of which the following is perhaps the simplest: Form first all the ordered couples whose first term is a class consisting of a single member of α, and whose second term is the null-class; then, secondly, form all the ordered couples whose first term is the null-class and whose second term is a class consisting of a single member of α. These two classes of couples have no member in common, and the logical sum of the two classes will have μ+μ terms. Exactly analogously we can define μ+ν, given that μ is the number of some class α and ν is the number of some class β.\n\nSuch definitions, as a rule, are merely a question of a suitable technical device. But in the case of multiplication, where the number of factors may be infinite, important problems arise out of the definition.',
        zh: '在定义各项算术运算时，唯一正确的程序是实际构造出一个具有所需项数的类（在关系数的情形下则是构造出一个关系）。这有时需要几分巧思，但对于证明所定义之数的存在性却是必不可少的。试以最简单的加法为例。假定给定一个基数 μ 以及一个含 μ 项的类 α。我们应当如何定义 μ + μ 呢？为此，我们必须拥有两个各含 μ 项的类，而且这两个类绝不能重叠。我们可以从 α 出发用多种方式构造出这样的两个类，其中最简便的大概莫过于下面这一种：首先，构造第一项为由 α 之单一成员组成的单元类、第二项为空类的全体有序偶；其次，再构造第一项为空类、第二项为由 α 之单一成员组成的单元类的全体有序偶。这两个由有序偶构成的类没有任何公共成员，因此这两个类的逻辑和便恰好拥有 μ + μ 项。以完全类似的方式，只要给定 μ 是某类 α 的数、ν 是某类 β 的数，我们便可以定义出 μ + ν。\n\n诸如此类的定义，通常不过是寻找某种恰当技术手段的问题。然而在乘法的情形下，一旦因子的个数可能为无穷，定义本身便会引出关系重大的问题。',
      },
      {
        id: 'imp-ch12-p03',
        type: 'paragraph',
        num: '§ 03',
        original:
          'Multiplication when the number of factors is finite offers no difficulty. Given two classes α and β, of which the first has μ terms and the second ν terms, we can define μ × ν as the number of ordered couples that can be formed by choosing the first term out of α and the second out of β. It will be seen that this definition does not require that α and β should not overlap; it even remains adequate when α and β are identical. For example, let α be the class whose members are x_1, x_2, x_3. Then the class which is used to define the product μ × μ is the class of couples:\n\n    (x_1, x_1), (x_1, x_2), (x_1, x_3); (x_2, x_1), (x_2, x_2), (x_2, x_3); (x_3, x_1),\n\n(x_3, x_2), (x_3, x_3).\n\nThis definition remains applicable when μ or ν or both are infinite, and it can be extended step by step to three or four or any finite number of factors. No difficulty arises as regards this definition, except that it cannot be extended to an infinite number of factors.',
        zh: '当因子的个数有穷时，乘法毫无困难。给定两个类 α 与 β，前者含 μ 项，后者含 ν 项，我们可以将 μ × ν 定义为：从 α 中选取第一项、从 β 中选取第二项所能组成的全体有序偶的数目。不难看出，这项定义并不要求 α 与 β 互不重叠；甚至当 α 与 β 完全同一时，它依然充分有效。举例来说，设 α 是成员为 x₁, x₂, x₃ 的类，那么用以定义乘积 μ × μ 的类便是由如下有序偶所组成的类：\n\n(x₁, x₁), (x₁, x₂), (x₁, x₃)；(x₂, x₁), (x₂, x₂), (x₂, x₃)；(x₃, x₁), (x₃, x₂), (x₃, x₃)。\n\n当 μ 或 ν 或二者同为无穷时，这项定义依然适用；而且它可以一步步推广到三个、四个乃至任意有穷多个因子。关于这项定义不会产生任何困难，唯一的局限在于它无法推广到无穷多个因子。',
      },
      {
        id: 'imp-ch12-p04',
        type: 'paragraph',
        num: '§ 04',
        original:
          'The problem of multiplication when the number of factors may be infinite arises in this way: Suppose we have a class κ consisting of classes; suppose the number of terms in each of these classes is given. How shall we define the product of all these numbers? If we can frame our definition generally, it will be applicable whether κ is finite or infinite. It is to be observed that the problem is to be able to deal with the case when κ is infinite, not with the case when its members are. If κ is not infinite, the method defined above is just as applicable when its members are infinite as when they are finite. It is the case when κ is infinite, even though its members may be finite, that we have to find a way of dealing with.\n\nThe following method of defining multiplication generally is due to Dr Whitehead. It is explained and treated at length in Principia Mathematica, vol. i. *80ff., and vol. ii. *114.',
        zh: '当因子个数可能为无穷时，乘法问题是这样产生的：假定我们有一个由若干类组成的类 κ；并假定其中每一个类的项数均已给定。我们应当如何定义所有这些数的乘积呢？倘若我们能够拟定一项完全一般的定义，那么无论 κ 有穷还是无穷，它都将同样适用。务请注意，问题在于如何处理 κ 本身为无穷的情形，而不在于处理 κ 的各个成员为无穷的情形。只要 κ 不是无穷的，那么无论它的成员是无穷还是有穷，上一段所定义的方法都同样适用。哪怕 κ 的每一个成员都是有穷的，只要 κ 本身为无穷，这才是我们必须设法对付的情形。\n\n下面这种一般地定义乘法的方法归功于怀特海博士。它在《数学原理》第一卷第 80 节及以下诸节与第二卷第 114 节中得到了详尽的解说与推演。',
      },
      {
        id: 'imp-ch12-p05',
        type: 'paragraph',
        num: '§ 05',
        original:
          'Let us suppose to begin with that κ is a class of classes no two of which overlap—say the constituencies in a country where there is no plural voting, each constituency being considered as a class of voters. Let us now set to work to choose one term out of each class to be its representative, as constituencies do when they elect members of Parliament, assuming that by law each constituency has to elect a man who is a voter in that constituency. We thus arrive at a class of representatives, who make up our Parliament, one being selected out of each constituency. How many different possible ways of choosing a Parliament are there? Each constituency can select any one of its voters, and therefore if there are μ voters in a constituency, it can make μ choices. The choices of the different constituencies are independent; thus it is obvious that, when the total number of constituencies is finite, the number of possible Parliaments is obtained by multiplying together the numbers of voters in the various constituencies. When we do not know whether the number of constituencies is finite or infinite, we may take the number of possible Parliaments as defining the product of the numbers of the separate constituencies. This is the method by which infinite products are defined. We must now drop our illustration, and proceed to exact statements.',
        zh: '起初不妨先假定 κ 是一个其中任意两个成员皆不重叠的类的类——好比在一个没有复票制的国家里的各个选区，把每一个选区都视作一个由选民组成的类。现在让我们着手从每一个类中各选出一项作为它的代表，正像各选区选举国会议员那样，假定法律规定每个选区必须选出一名属于本选区选民的人。这样我们便得到了一个由代表们组成的类，他们合在一起组成我们的议会，每个选区恰好选出一人。试问，选出一届议会共有多少种不同的可能方式？每一个选区都可以挑选本选区选民中的任意一人，因此，倘若某选区有 μ 名选民，它就可以作出 μ 种选择。不同选区的选择彼此独立；因此显而易见，当选区的总数有穷时，可能组成的议会总数只需把各个选区的选民人数连乘起来便可得出。而当我们不知道选区的数目究竟是有穷还是无穷时，便可以反过来把可能组成的议会总数采纳为各个选区人数之乘积的**定义**。无穷乘积正是用这种方法定义的。现在我们必须放下比喻，转入精确的陈述。',
      },
      {
        id: 'imp-ch12-p06',
        type: 'paragraph',
        num: '§ 06',
        original:
          'Let κ be a class of classes, and let us assume to begin with that no two members of κ overlap, i.e. that if α and β are two different members of κ, then no member of the one is a member of the other. We shall call a class a “selection” from κ when it consists of just one term from each member of κ; i.e. μ is a “selection” from κ if every member of μ belongs to some member of κ, and if α be any member of κ, μ and α have exactly one term in common. The class of all “selections” from κ we shall call the “multiplicative class” of κ. The number of terms in the multiplicative class of κ, i.e. the number of possible selections from κ, is defined as the product of the numbers of the members of κ. This definition is equally applicable whether κ is finite or infinite.',
        zh: '设 κ 是一个类的类，起初仍假定 κ 中任意两个成员皆不重叠，也就是说，若 α 与 β 是 κ 中两个不同的成员，则其中一个类的任何成员都不是另一个类的成员。当某个类由从 κ 的每一个成员中各取恰好一项所组成时，我们便称这个类为从 κ 中作出的一个「**选择类**」；换言之，若 μ 的每一个成员都属于 κ 的某个成员，且对于 κ 的任意成员 α，μ 与 α 都恰好只有一项公共成员，则 μ 是从 κ 中作出的一个「选择类」。从 κ 中作出的一切「选择类」所构成的类，我们称之为 κ 的「**乘法类**」。κ 的乘法类中的项数——即从 κ 中可能作出的全部选择类的数目——便定义为 κ 各个成员之数的乘积。无论 κ 有穷还是无穷，这项定义都同样适用。',
      },
      {
        id: 'imp-ch12-p07',
        type: 'paragraph',
        num: '§ 07',
        original:
          'Before we can be wholly satisfied with these definitions, we must remove the restriction that no two members of κ are to overlap. For this purpose, instead of defining first a class called a “selection,” we will define first a relation which we will call a “selector.” A relation R will be called a “selector” from κ if, from every member of κ, it picks out one term as the representative of that member, i.e. if, given any member α of κ, there is just one term x which is a member of α and has the relation R to α; and this is to be all that R does. The formal definition is:\n\nA “selector” from a class of classes κ is a one-many relation, having κ for its converse domain, and such that, if x has the relation to α, then x is a member of α.\n\nIf R is a selector from κ, and α is a member of κ, and x is the term which has the relation R to α, we call x the “representative” of α in respect of the relation R.\n\nA “selection” from κ will now be defined as the domain of a selector; and the multiplicative class, as before, will be the class of selections.\n\nBut when the members of κ overlap, there may be more selectors than selections, since a term x which belongs to two classes α and β may be selected once to represent α and once to represent β, giving rise to different selectors in the two cases, but to the same selection. For purposes of defining multiplication, it is the selectors we require rather than the selections. Thus we define:\n\n“The product of the numbers of the members of a class of classes κ” is the number of selectors from κ.',
        zh: '在对这些定义完全满意之前，我们还必须解除「κ 中任意两个成员不得重叠」这一限制。为此，我们不再先去定义称为「选择类」的类，而是先定义一个称为「**选择子**」的关系。若关系 R 从 κ 的每一个成员中各挑出一项充当该成员的代表——亦即给定 κ 的任意成员 α，恰好只有一项 x 既是 α 的成员又对 α 具有关系 R，且 R 除此之外不再建立其他关联——则称关系 R 为从 κ 中取出的一个「选择子」。其形式定义如下：\n\n**类的类 κ 的一个「选择子」，是一个以 κ 为其逆域的一对多关系，且满足：若 x 对 α 具有该关系，则 x 是 α 的成员。**\n\n若 R 是 κ 的一个选择子，α 是 κ 的一个成员，而 x 是对 α 具有关系 R 的那一项，我们便称 x 为相对于关系 R 而言 α 的「**代表项**」。\n\n现在，从 κ 中作出的「选择类」便可定义为某个选择子的定义域；而乘法类仍如前文，定义为全体选择类所构成的类。\n\n然而，当 κ 的各个成员发生重叠时，选择子的数目可能会多于选择类的数目：因为同时属于 α 与 β 两个类的某一项 x，可能一次被选中用来代表 α，另一次又被选中用来代表 β，在两种情形下产生不同的选择子，却给出同一个选择类。为了定义乘法的目的，我们真正需要的是选择子而非选择类。因此我们定义：\n\n**「类的类 κ 各个成员之数的乘积」，就是 κ 的全体选择子的数目。**',
      },
      {
        id: 'imp-ch12-p08',
        type: 'paragraph',
        num: '§ 08',
        original:
          'We can define exponentiation by an adaptation of the above plan. We might, of course, define μ^ν as the number of selectors from ν classes, each of which has μ terms. But there are objections to this definition, derived from the fact that the multiplicative axiom (of which we shall speak shortly) is unnecessarily involved if it is adopted. We adopt instead the following construction:—\n\nLet α be a class having μ terms, and β a class having ν terms. Let y be a member of β, and form the class of all ordered couples that have y for their second term and a member of α for their first term. There will be μ such couples for a given y, since any member of α may be chosen for the first term, and α has μ members. If we now form all the classes of this sort that result from varying y, we obtain altogether ν classes, since y may be any member of β, and β has ν members. These ν classes are each of them a class of couples, namely, all the couples that can be formed of a variable member of α and a fixed member of β. We define μ^ν as the number of selectors from the class consisting of these ν classes. Or we may equally well define μ^ν as the number of selections, for, since our classes of couples are mutually exclusive, the number of selectors is the same as the number of selections. A selection from our class of classes will be a set of ordered couples, of which there will be exactly one having any given member of β for its second term, and the first term may be any member of α. Thus μ^ν is defined by the selectors from a certain set of ν classes each having μ terms, but the set is one having a certain structure and a more manageable composition than is the case in general. The relevance of this to the multiplicative axiom will appear shortly.\n\nWhat applies to exponentiation applies also to the product of two cardinals. We might define “μ × ν” as the sum of the numbers of ν classes each having μ terms, but we prefer to define it as the number of ordered couples to be formed consisting of a member of α followed by a member of β, where α has μ terms and β has ν terms. This definition, also, is designed to evade the necessity of assuming the multiplicative axiom.',
        zh: '对上述方案稍作改写，我们便可以定义幂运算。我们固然可以把 μ^ν 定义为从 ν 个各含 μ 项的类中取出的选择子数目。但这一定义有其弊病，因为一旦采纳它，就会不必要地牵扯进我们马上要谈到的乘法公理。因此，我们改采如下构造：\n\n设 α 为含 μ 项的类，β 为含 ν 项的类。设 y 为 β 的一个成员，构造以 y 为第二项、以 α 的任一成员为第一项的全体有序偶所构成的类。对于给定的 y，这样的有序偶共有 μ 个，因为 α 的任何成员都可以选作第一项，而 α 共有 μ 个成员。现在让 y 在 β 中取遍各值，把由此产生的一切此类有序偶之类汇集起来，我们总共便得到 ν 个类，因为 y 可以是 β 的任意成员，而 β 共有 ν 个成员。这 ν 个类中的每一个都是一个有序偶之类，即由 α 的一个可变成员与 β 的一个固定成员所能组成的全体有序偶。我们将 μ^ν 定义为由这 ν 个类所构成的类的类的选择子数目。或者，我们也同样可以把 μ^ν 定义为选择类的数目，因为我们所构造的这些有序偶之类彼此互斥，选择子的数目与选择类的数目完全相等。从这个类的类中作出的任何一个选择类，都是一组有序偶：对于 β 的任何给定成员，其中都恰好只有一个有序偶以它为第二项，而第一项则可以是 α 的任意成员。由此可见，μ^ν 虽然仍是借由某一组各含 μ 项的 ν 个类的选择子来定义的，但这一组类具有特定的结构，其构成方式比一般情形更容易驾驭。这一做法与乘法公理的关联不久便会显现出来。\n\n适用于幂运算的考量，同样适用于两个基数的乘积。我们原本可以把「μ × ν」定义为 ν 个各含 μ 项之类的项数之和，但我们宁可将它定义为由 α 的一个成员后接 β 的一个成员所能组成的有序偶数目，其中 α 含 μ 项，β 含 ν 项。这一定义同样旨在避免不必要地假定乘法公理。',
      },
      {
        id: 'imp-ch12-p09',
        type: 'paragraph',
        num: '§ 09',
        original:
          'With our definitions, we can prove the usual formal laws of multiplication and exponentiation. But there is one thing we cannot prove: we cannot prove that a product is only zero when one of its factors is zero. We can prove this when the number of factors is finite, but not when it is infinite. In other words, we cannot prove that, given a class of classes none of which is null, there must be selectors from them; or that, given a class of mutually exclusive classes, there must be at least one class consisting of one term out of each of the given classes. These things cannot be proved; and although, at first sight, they seem obviously true, yet reflection brings gradually increasing doubt, until at last we become content to register the assumption and its consequences, as we register the axiom of parallels, without assuming that we can know whether it is true or false. The assumption, loosely worded, is that selectors and selections exist when we should expect them. There are many equivalent ways of stating it precisely. We may begin with the following:—\n\n“Given any class of mutually exclusive classes, of which none is null, there is at least one class which has exactly one term in common with each of the given classes.”\n\nThis proposition we will call the “multiplicative axiom.”[1] We will first give various equivalent forms of the proposition, and then consider certain ways in which its truth or falsehood is of interest to mathematics.',
        zh: '凭借我们所给出的各项定义，可以证明乘法与幂运算的各条通常形式定律。但唯独有一件事我们无法证明：我们无法证明一个乘积唯有在其中某个因子为零时才等于零。当因子的个数有穷时，我们可以证明这一点；但当因子的个数为无穷时，却无法加以证明。换言之，我们无法证明：给定一个其中没有任何成员为空类的类的类，必定存在从它们当中取出的选择子；或者给定一个由彼此互斥的非空类所构成的类的类，必定至少存在一个由从每个给定类中各取一项所组成的类。这些命题都是无法证明的；尽管初看之下它们似乎显而易见地为真，可越是深思，疑虑便越是与日俱增，直到最后我们只好满足于将这项假定及其推论记录在案——就像我们记录平行公理那样——而不敢妄断自己能够知晓它究竟是真还是假。用粗略的话来说，这项假定就是断言在我们预期存在选择子与选择类的地方，它们确实存在。要把这项假定精确地陈述出来，有许多种彼此等价的方式。我们不妨从下面这一种开始：\n\n**「给定由彼此互斥的类所组成的任意类的类，只要其中没有任何一个类为空类，就至少存在一个类，它与每一个给定的类都恰好只有一项公共成员。」**\n\n这条命题[我们将称之为「乘法公理」]{#g-imp-c12-01}[^imp-fn-12-1]。我们将先列出这条命题的若干种等价形式，然后再考察它的真假在哪些方面与数学息息相关。',
        authorNotes: [
          {
            id: 'imp-fn-12-1',
            original: 'See Principia Mathematica, vol. i. *88. Also vol. iii. *257–258.',
            zh: '参见《数学原理》第一卷第 88 节；并参第三卷第 257—258 节。',
          },
        ],
        glosses: [
          {
            id: 'g-imp-c12-01',
            anchor: '我们将称之为「乘法公理」',
            content:
              '罗素于 1904 年夏研究无穷基数连乘积时独立发现此公理不可证，并在 1906 年《伦敦数学会会报》论文《论超穷基数与序数理论中的若干困难》中将其定名为「乘法公理」（multiplicative axiom），指出它虽比策梅洛同年发表的选择公设表面形式更窄（仅针对互斥非空类族），在逻辑上却完全等价；现代集合论统称「选择公理」（Axiom of Choice）。',
          },
        ],
      },
      {
        id: 'imp-ch12-p10',
        type: 'paragraph',
        num: '§ 10',
        original:
          'The multiplicative axiom is equivalent to the proposition that a product is only zero when at least one of its factors is zero; i.e. that, if any number of cardinal numbers be multiplied together, the result cannot be 0 unless one of the numbers concerned is 0.\n\nThe multiplicative axiom is equivalent to the proposition that, if R be any relation, and κ any class contained in the converse domain of R, then there is at least one one-many relation implying R and having κ for its converse domain.\n\nThe multiplicative axiom is equivalent to the assumption that if α be any class, and κ all the sub-classes of α with the exception of the null-class, then there is at least one selector from κ. This is the form in which the axiom was first brought to the notice of the learned world by Zermelo, in his “Beweis, dass jede Menge wohlgeordnet werden kann.”[2] Zermelo regards the axiom as an unquestionable truth. It must be confessed that, until he made it explicit, mathematicians had used it without a qualm; but it would seem that they had done so unconsciously. And the credit due to Zermelo for having made it explicit is entirely independent of the question whether it is true or false.',
        zh: '乘法公理等价于如下命题：一个乘积唯有在至少有一个因子为零时才等于零；也就是说，把任意多个基数连乘起来，除非所涉诸数中有一个是 0，否则其结果绝不可能为 0。\n\n乘法公理等价于如下命题：若 R 是任意关系，κ 是包含在 R 之逆域中的任意类，则至少存在一个蕴涵 R 且以 κ 为其逆域的一对多关系。\n\n乘法公理等价于如下假定：若 α 是任意类，κ 是除空类外 α 的全体子类所构成的类，则至少存在一个从 κ 中取出的选择子。这一形式正是该公理[由策梅洛在其《证明每一集合皆可良序化》一文中首次提请学界注意]{#g-imp-c12-02}时的形态[^imp-fn-12-2]。策梅洛把这条公理视作不容置疑的真理。必须承认，在他将它明确揭示出来以前，数学家们一直毫无顾忌地在使用它；但看起来他们当时都是在不知不觉中这样做的。无论这条公理究竟是真是假，策梅洛将它明确揭示出来的功绩都不容抹杀。',
        authorNotes: [
          {
            id: 'imp-fn-12-2',
            original:
              'Mathematische Annalen, vol. lix. pp. 514–6. In this form we shall speak of it as Zermelo’s axiom.',
            zh: '《数学年刊》第五十九卷，第 514—516 页。对于这一形式，我们将称之为策梅洛公理。',
          },
        ],
        glosses: [
          {
            id: 'g-imp-c12-02',
            anchor: '由策梅洛在其《证明每一集合皆可良序化》一文中首次提请学界注意',
            content:
              '恩斯特·策梅洛（Ernst Zermelo，1871—1953），德国数学家，1908 年创立首个公理化集合论系统。他在原注所引 1904 年 9 月致希尔伯特公开信（载《数学年刊》第五十九卷）中首次显式提出「选择公设」，证明了康托尔悬置二十余年的良序定理（其实意大利数学家皮亚诺与列维在 1890—1902 年间已局部察觉无穷任意选择的不可证性，但策梅洛的良序证明才真正震动了国际数学界）。',
          },
        ],
      },
      {
        id: 'imp-ch12-p11',
        type: 'paragraph',
        num: '§ 11',
        original:
          'The multiplicative axiom has been shown by Zermelo, in the above-mentioned proof, to be equivalent to the proposition that every class can be well-ordered, i.e. can be arranged in a series in which every sub-class has a first term (except, of course, the null-class). The full proof of this proposition is difficult, but it is not difficult to see the general principle upon which it proceeds. It uses the form which we call “Zermelo’s axiom,” i.e. it assumes that, given any class α, there is at least one one-many relation R whose converse domain consists of all existent sub-classes of α and which is such that, if x has the relation R to ξ, then x is a member of ξ. Such a relation picks out a “representative” from each sub-class; of course, it will often happen that two sub-classes have the same representative. What Zermelo does, in effect, is to count off the members of α, one by one, by means of R and transfinite induction. We put first the representative of α; call it x_1. Then take the representative of the class consisting of all of α except x_1; call it x_2. It must be different from x_1, because every representative is a member of its class, and x_1 is shut out from this class. Proceed similarly to take away x_2, and let x_3 be the representative of what is left. In this way we first obtain a progression x_1, x_2, ... x_n, ..., assuming that α is not finite. We then take away the whole progression; let x_ω be the representative of what is left of α. In this way we can go on until nothing is left. The successive representatives will form a well-ordered series containing all the members of α. (The above is, of course, only a hint of the general lines of the proof.) This proposition is called “Zermelo’s theorem.”',
        zh: '策梅洛在上述证明中已经表明，乘法公理等价于「每一个类都可以良序化」这一命题——也就是说，每一个类都可以排成这样一个序列，使得它的每一个子类（当然除空类外）都有首项。这条命题的完整证明颇为艰深，但要看清它所依据的总体原则却并不困难。它采用我们称为「策梅洛公理」的那一形式，即假定：给定任意类 α，至少存在一个一对多关系 R，其逆域由 α 的全体非空子类组成，且满足若 x 对 ξ 具有关系 R，则 x 是 ξ 的成员。这样一个关系从每一个非空子类中各挑出一个「代表项」；当然，两个不同子类拥有同一个代表项的情形会屡见不鲜。策梅洛实际所做的，就是借助 R 与超穷归纳法，将 α 的各个成员逐一清点出来。我们先把 α 本身的代表项排在第一位，记作 x₁。接着取由 α 中除 x₁ 以外其余一切成员所成之类的代表项，记作 x₂。它必定异于 x₁，因为每个代表项都是其所属之类的成员，而 x₁ 已被排除在这个类之外。照此继续拿走 x₂，并设 x₃ 为剩余部分的代表项。假定 α 不是有穷的，用这种方式我们首先便得到一个递进序列 x₁, x₂, …, xₙ, …。随后我们把这整个递进序列拿走；设 x(ω) 为 α 中剩余部分的代表项。依此方式我们可以一路继续下去，直到 α 中一无所剩为止。这些接踵而出的代表项便将构成一个包含 α 全体成员的良序序列。（当然，以上只是对证明总体思路的一点提示。）这条命题称为「**策梅洛定理**」。',
      },
      {
        id: 'imp-ch12-p12',
        type: 'paragraph',
        num: '§ 12',
        original:
          'The multiplicative axiom is also equivalent to the assumption that of any two cardinals which are not equal, one must be the greater. If the axiom is false, there will be cardinals μ and ν such that μ is neither less than, equal to, nor greater than ν. We have seen that ℵ_1 and 2^{ℵ_0} possibly form an instance of such a pair.\n\nMany other forms of the axiom might be given, but the above are the most important of the forms known at present. As to the truth or falsehood of the axiom in any of its forms, nothing is known at present.',
        zh: '[乘法公理还等价于这样一项假定：任意两个不相等的基数，必有一个较大]{#g-imp-c12-03}。倘若这条公理为假，就会存在基数 μ 与 ν，使得 μ 既不小于 ν，也不等于 ν，亦不大于 ν。我们前文已经看到，ℵ₁ 与 2^ℵ₀ 便有可能构成这样一对基数的实例。\n\n还可以举出这条公理的许多其他等价形式，但以上几种是目前已知诸形式中最重要的。至于这条公理在其任何一种形式下究竟为真还是为假，目前仍一无所知。',
        glosses: [
          {
            id: 'g-imp-c12-03',
            anchor: '乘法公理还等价于这样一项假定：任意两个不相等的基数，必有一个较大',
            content:
              '即基数比较的「三分律」（Trichotomy）。从良序定理推出基数三分律固然直接，但反方向「由基数三分律推出选择公理」则直到 1915 年才由德国数学家哈托格斯（Friedrich Hartogs）在《数学年刊》发表的哈托格斯定理严格证出。',
          },
        ],
      },
      {
        id: 'imp-ch12-p13',
        type: 'paragraph',
        num: '§ 13',
        original:
          'The propositions that depend upon the axiom, without being known to be equivalent to it, are numerous and important. Take first the connection of addition and multiplication. We naturally think that the sum of ν mutually exclusive classes, each having μ terms, must have μ × ν terms. When ν is finite, this can be proved. But when ν is infinite, it cannot be proved without the multiplicative axiom, except where, owing to some special circumstance, the existence of certain selectors can be proved. The way the multiplicative axiom enters in is as follows: Suppose we have two sets of ν mutually exclusive classes, each having μ terms, and we wish to prove that the sum of one set has as many terms as the sum of the other. In order to prove this, we must establish a one-one relation. Now, since there are in each case ν classes, there is some one-one relation between the two sets of classes; but what we want is a one-one relation between their terms. Let us consider some one-one relation S between the classes. Then if κ and λ are the two sets of classes, and α is some member of κ, there will be a member β of λ which will be the correlate of α with respect to S. Now α and β each have μ terms, and are therefore similar. There are, accordingly, one-one correlations of α and β. The trouble is that there are so many. In order to obtain a one-one correlation of the sum of κ with the sum of λ, we have to pick out one correlator of α with β, and similarly for every other pair. This requires a selection from a set of classes of correlators, one class of the set being all the one-one correlators of α with β. If κ and λ are infinite, we cannot in general know that such a selection exists, unless we can know that the multiplicative axiom is true. Hence we cannot establish the usual kind of connection between addition and multiplication.',
        zh: '依赖这条公理（尽管尚不知是否与它等价）的命题数量众多且关系重大。先看加法与乘法的联系。我们自然而然会以为，由 ν 个各含 μ 项且彼此互斥的类合并而成的和类，必定含有 μ × ν 项。当 ν 有穷时，这一点可以得到证明。但当 ν 为无穷时，除非由于某种特殊情况能够直接证明所需的某些选择子存在，否则不借助乘法公理便无法证明这一点。乘法公理介入其中的方式如下：假定我们有两组各由 ν 个彼此互斥的类组成的集合，其中每一个类都含有 μ 项，而我们希望证明其中一组的和类与另一组的和类拥有同样多的项。为了证明这一点，我们必须建立起一个一一关系。既然两组各有 ν 个类，在这两组类与类之间固然存在着某个一一关系；但我们需要的却是它们各自的项与项之间的一一关系。不妨考察类与类之间的某个一一关系 S。设 κ 与 λ 分别是这两组类的集合，α 是 κ 的某个成员，那么在 λ 中便有一个成员 β 作为 α 关于 S 的关联项。由于 α 与 β 各含 μ 项，它们彼此相似；因此，在 α 与 β 之间存在着一一关联。麻烦恰恰在于：这样的一一关联太多了。为了得到 κ 之和类与 λ 之和类间的一一关联，我们必须为 α 与 β 挑出唯一一个关联子，并且对其他每一对配对的类也同样各挑出一个关联子。这就要求从一组由关联子之类所构成的集合中作出一个选择——该集合中的每一个类，便是由像 α 与 β 这样一对类的全体一一关联子所组成的类。倘若 κ 与 λ 是无穷的，那么除非我们知道乘法公理为真，否则一般而言便无从知晓这样的选择究竟是否存在。因此，我们无法在加法与乘法之间建立起通常所设想的那种联系。',
      },
      {
        id: 'imp-ch12-p14',
        type: 'paragraph',
        num: '§ 14',
        original:
          'This fact has various curious consequences. To begin with, we know that ℵ_0^2 = ℵ_0 × ℵ_0=ℵ_0. It is commonly inferred from this that the sum of ℵ_0 classes each having ℵ_0 members must itself have ℵ_0 members, but this inference is fallacious, since we do not know that the number of terms in such a sum is ℵ_0 × ℵ_0, nor consequently that it is ℵ_0. This has a bearing upon the theory of transfinite ordinals. It is easy to prove that an ordinal which has ℵ_0 predecessors must be one of what Cantor calls the “second class,” i.e. such that a series having this ordinal number will have ℵ_0 terms in its field. It is also easy to see that, if we take any progression of ordinals of the second class, the predecessors of their limit form at most the sum of ℵ_0 classes each having ℵ_0 terms. It is inferred thence—fallaciously, unless the multiplicative axiom is true—that the predecessors of the limit are ℵ_0 in number, and therefore that the limit is a number of the “second class.” That is to say, it is supposed to be proved that any progression of ordinals of the second class has a limit which is again an ordinal of the second class. This proposition, with the corollary that ω_1 (the smallest ordinal of the third class) is not the limit of any progression, is involved in most of the recognised theory of ordinals of the second class. In view of the way in which the multiplicative axiom is involved, the proposition and its corollary cannot be regarded as proved. They may be true, or they may not. All that can be said at present is that we do not know. Thus the greater part of the theory of ordinals of the second class must be regarded as unproved.',
        zh: '这一事实引出了种种奇特的后果。首先，我们知道 ℵ₀² = ℵ₀ × ℵ₀ = ℵ₀。人们通常由此推论说，由 ℵ₀ 个各含 ℵ₀ 个成员的类合并而成的和类，其自身也必定含有 ℵ₀ 个成员；然而这一推论是谬误的，因为我们并不知道这样一个和类中的项数是否等于 ℵ₀ × ℵ₀，从而也就不知道它是否等于 ℵ₀。这一点直接牵动着超穷序数理论。很容易证明，一个拥有 ℵ₀ 个前驱的序数必定属于康托尔所谓的「第二数类」，亦即具有该序数的序列在其场中含有 ℵ₀ 项。同样不难看出，倘若我们任取一个由第二数类序数排成的递进序列，其极限的全部前驱至多不过是由 ℵ₀ 个各含 ℵ₀ 项的类合并而成的和。人们便由此推论说——除非乘法公理为真，否则这一推论同样是谬误的——该极限的前驱在数目上也是 ℵ₀，因而该极限依然是「第二数类」中的一个数。也就是说，人们自以为已经证明了：由第二数类序数排成的任何递进序列，其极限依然是第二数类的序数。这条命题，连同它的推论「ω₁（第三数类中最小的序数）不是任何递进序列的极限」，牵涉在公认的第二数类序数理论的绝大部分内容之中。鉴于乘法公理以这种方式卷入其中，这条命题及其推论都不能视为已获证明。它们也许为真，也许不为真；就目前而言，唯一能说的只是我们不知道。因此，第二数类序数理论的大部分内容都必须被视作尚未得证。',
      },
      {
        id: 'imp-ch12-p15',
        type: 'paragraph',
        num: '§ 15',
        original:
          'Another illustration may help to make the point clearer. We know that 2 × ℵ_0 = ℵ_0. Hence we might suppose that the sum of ℵ_0 pairs must have ℵ_0 terms. But this, though we can prove that it is sometimes the case, cannot be proved to happen always unless we assume the multiplicative axiom. This is illustrated by the millionaire who bought a pair of socks whenever he bought a pair of boots, and never at any other time, and who had such a passion for buying both that at last he had ℵ_0 pairs of boots and ℵ_0 pairs of socks. The problem is: How many boots had he, and how many socks? One would naturally suppose that he had twice as many boots and twice as many socks as he had pairs of each, and that therefore he had ℵ_0 of each, since that number is not increased by doubling. But this is an instance of the difficulty, already noted, of connecting the sum of ν classes each having μ terms with μ × ν. Sometimes this can be done, sometimes it cannot. In our case it can be done with the boots, but not with the socks, except by some very artificial device. The reason for the difference is this: Among boots we can distinguish right and left, and therefore we can make a selection of one out of each pair, namely, we can choose all the right boots or all the left boots; but with socks no such principle of selection suggests itself, and we cannot be sure, unless we assume the multiplicative axiom, that there is any class consisting of one sock out of each pair. Hence the problem.',
        zh: '再举一个例证或许有助于把这一点说得更加透彻。我们知道 2 × ℵ₀ = ℵ₀。由此我们或许会以为，ℵ₀ 个偶对合并起来必定含有 ℵ₀ 项。然而，尽管我们可以证明有时确实如此，但除非假定乘法公理，否则我们无法证明它永远如此。下面这个故事便生动说明了这一点：[一位百万富翁，每买一双靴子就必定同时买一双袜子]{#g-imp-c12-04}，此外绝不在任何别的时候单买，而且他对购买这两样东西癖好成狂，以致最后攒下了 ℵ₀ 双靴子与 ℵ₀ 双袜子。现在的问题是：他究竟有多少只靴子，又有多少只袜子？人们自然而然会想，他的靴子只数和袜子只数都分别是各自双数的两倍，而既然 ℵ₀ 翻倍后并不增大，他自然应当各有 ℵ₀ 只。然而，这恰恰是我们前面已经指出的「把 ν 个各含 μ 项之类的和同 μ × ν 联系起来」这一困难的实例。这种联系有时能够建立，有时却无法建立。在我们的例子里，对靴子可以办到，对袜子则除非借助某种极其人为拼凑的手段，否则无从办到。造成这一差别的原因在于：在每双靴子当中，我们可以区分左脚靴与右脚靴，因此能够从每一双中各选出一只——即我们可以选出全部右脚靴，或者选出全部左脚靴；然而对于袜子，却没有任何这样现成的选择原则，除非假定乘法公理，否则我们根本无法确信究竟存不存在一个由每双袜子中各取一只所组成的类。难题便由此而生。',
        glosses: [
          {
            id: 'g-imp-c12-04',
            anchor: '一位百万富翁，每买一双靴子就必定同时买一双袜子',
            content:
              '集合论史上著名的「罗素靴袜悖论」。1922 年阿伯拉罕·弗伦克尔（Abraham Fraenkel）构造置换模型、1963 年保罗·科恩（Paul Cohen）创立力迫法后，这一思想实验获得了严格的元数学印证：在不假定选择公理的 ZF 集合论相容模型中，确实可以存在可数无穷多双彼此无内在区分特征的「罗素袜」，其全体袜子之集不含任何可与 ℵ₀ 一一对应的可数无穷子集，同时印证了「ℵ₀ 双袜子之和未必等于 ℵ₀」以及「非归纳类未必是反射类」。',
          },
        ],
      },
      {
        id: 'imp-ch12-p16',
        type: 'paragraph',
        num: '§ 16',
        original:
          'We may put the matter in another way. To prove that a class has ℵ_0 terms, it is necessary and sufficient to find some way of arranging its terms in a progression. There is no difficulty in doing this with the boots. The pairs are given as forming an ℵ_0, and therefore as the field of a progression. Within each pair, take the left boot first and the right second, keeping the order of the pair unchanged; in this way we obtain a progression of all the boots. But with the socks we shall have to choose arbitrarily, with each pair, which to put first; and an infinite number of arbitrary choices is an impossibility. Unless we can find a rule for selecting, i.e. a relation which is a selector, we do not know that a selection is even theoretically possible. Of course, in the case of objects in space, like socks, we always can find some principle of selection. For example, take the centres of mass of the socks: there will be points p in space such that, with any pair, the centres of mass of the two socks are not both at exactly the same distance from p; thus we can choose, from each pair, that sock which has its centre of mass nearer to p. But there is no theoretical reason why a method of selection such as this should always be possible, and the case of the socks, with a little goodwill on the part of the reader, may serve to show how a selection might be impossible.\n\nIt is to be observed that, if it were impossible to select one out of each pair of socks, it would follow that the socks could not be arranged in a progression, and therefore that there were not ℵ_0 of them. This case illustrates that, if μ is an infinite number, one set of μ pairs may not contain the same number of terms as another set of μ pairs; for, given ℵ_0 pairs of boots, there are certainly ℵ_0 boots, but we cannot be sure of this in the case of the socks unless we assume the multiplicative axiom or fall back upon some fortuitous geometrical method of selection such as the above.',
        zh: '我们可以换一种方式来说明这件事。要证明一个类含有 ℵ₀ 项，其充要条件是找到某种办法把它的各项排成一个递进序列。对靴子来说，这样做毫无困难。已知靴子的各双构成一个 ℵ₀，因而构成某个递进序列的场。只需保持各双之间的原有次序不变，在每一双内部先取左脚靴、后取右脚靴；通过这种方式，我们便得到了全体靴子的一个递进序列。可对于袜子，我们就不得不针对每一双任意挑选哪一只排在前面；而无穷多次任意挑选是不可能办到的事。除非我们能找到一条挑选规则——亦即找到一个充当选择子的关系——否则我们甚至无法知晓在理论上究竟有没有可能作出这样的选择。当然，对于像袜子这样存在于物理空间中的对象，我们总还能设法找到某种选择原则。例如，考察每只袜子的质心：空间中总能找到某些点 p，使得对于任何一双袜子，两只袜子的质心到 p 的距离都不会分毫不差地完全相等；于是我们便可以从每一双中选出质心离 p 较近的那一只。然而，并没有任何理论上的理由保证诸如此类的选择方法在一切抽象场合永远可行；只要读者略怀几分善意去领会，袜子的例子便足以表明选择为何有可能根本无法实现。\n\n应当看到，倘若确实不可能从每一双袜子中各选出一只，由此便会推出这些袜子无法排成一个递进序列，因而它们的总数也就不是 ℵ₀。这个例子清楚表明：当 μ 为无穷数时，一组含 μ 个偶对的集合与另一组含 μ 个偶对的集合，其所含的总项数未必相同；因为给定 ℵ₀ 双靴子，肯定有 ℵ₀ 只靴子，而对于袜子，除非假定乘法公理或乞灵于上述那种偶然的几何选择法，否则我们便无法确信这一点。',
      },
      {
        id: 'imp-ch12-p17',
        type: 'paragraph',
        num: '§ 17',
        original:
          'Another important problem involving the multiplicative axiom is the relation of reflexiveness to non-inductiveness. It will be remembered that in Chapter VIII. we pointed out that a reflexive number must be non-inductive, but that the converse (so far as is known at present) can only be proved if we assume the multiplicative axiom. The way in which this comes about is as follows:—\n\nIt is easy to prove that a reflexive class is one which contains sub-classes having ℵ_0 terms. (The class may, of course, itself have ℵ_0 terms.) Thus we have to prove, if we can, that, given any non-inductive class, it is possible to choose a progression out of its terms. Now there is no difficulty in showing that a non-inductive class must contain more terms than any inductive class, or, what comes to the same thing, that if α is a non-inductive class and ν is any inductive number, there are sub-classes of α that have ν terms. Thus we can form sets of finite sub-classes of α: First one class having no terms, then classes having 1 term (as many as there are members of α), then classes having 2 terms, and so on. We thus get a progression of sets of sub-classes, each set consisting of all those that have a certain given finite number of terms. So far we have not used the multiplicative axiom, but we have only proved that the number of collections of sub-classes of α is a reflexive number, i.e. that, if μ is the number of members of α, so that 2^μ is the number of sub-classes of α and 2^{2^μ} is the number of collections of sub-classes, then, provided μ is not inductive, 2^{2^μ} must be reflexive. But this is a long way from what we set out to prove.',
        zh: '涉及乘法公理的另一个重要问题，是反射性与非归纳性之间的关系。读者当还记得，我们在第八章曾指出，反射数必定是非归纳数，但其逆命题（就目前所知）唯有在假定乘法公理的前提下才能得到证明。其中的来龙去脉如下：\n\n很容易证明，反射类就是包含有含 ℵ₀ 项之子类的类。（当然，该类自身也可以恰好含 ℵ₀ 项。）因此，如果办得到的话，我们所要证明的就是：给定任意一个非归纳类，都能从它的各项中选出一个递进序列来。首先，要证明一个非归纳类所含的项必定多于任何归纳类，或者换一种等价的说法，证明「若 α 是非归纳类且 ν 是任意归纳数，则 α 必有含 ν 项的子类」，这毫无困难。于是我们可以把 α 的各有穷子类分组成一列集合：首先是含 0 项的那唯一一个类，接着是含 1 项的各个子类（α 有多少个成员就有多少个这样的子类），再接着是含 2 项的各个子类，依此类推。这样我们便得到了一个由「子类之集合」排成的递进序列，其中每一个集合都由恰好含有某给定有穷项数的全体子类所组成。到这一步为止，我们还没有动用乘法公理，但我们所证明的仅仅是：α 的「子类之汇集」的总数是一个反射数；也就是说，若 α 的成员数为 μ，使得 2^μ 是 α 的子类数，2^(2^μ) 是 α 的子类之汇集数，那么只要 μ 不是归纳数，2^(2^μ) 就必定是反射数。但这离我们出发时想要证明的目标还相去甚远。',
      },
      {
        id: 'imp-ch12-p18',
        type: 'paragraph',
        num: '§ 18',
        original:
          'In order to advance beyond this point, we must employ the multiplicative axiom. From each set of sub-classes let us choose out one, omitting the sub-class consisting of the null-class alone. That is to say, we select one sub-class containing one term, α_1, say; one containing two terms, α_2, say; one containing three, α_3, say; and so on. (We can do this if the multiplicative axiom is assumed; otherwise, we do not know whether we can always do it or not.) We have now a progression α_1, α_2, α_3, ... of sub-classes of α, instead of a progression of collections of sub-classes; thus we are one step nearer to our goal. We now know that, assuming the multiplicative axiom, if μ is a non-inductive number, 2^μ must be a reflexive number.',
        zh: '要想越过这一点继续向前推进，就必须动用乘法公理了。略去仅由空类构成的那一族不论，让我们从上述每一族子类集合中各选出一个子类。也就是说，我们选出一个含一项的子类，不妨记作 α₁；选出一个含两项的子类，记作 α₂；选出一个含三项的子类，记作 α₃；依此类推。（只要假定乘法公理，我们便能做到这一点；否则我们便不知道是否总能做到。）现在我们得到的不再是由「子类之汇集」排成的递进序列，而是由 α 的子类本身排成的递进序列 α₁, α₂, α₃, …；这样我们便向目标迈近了一步。至此我们知道，在假定乘法公理的前提下，若 μ 是非归纳数，则 2^μ 必定是反射数。',
      },
      {
        id: 'imp-ch12-p19',
        type: 'paragraph',
        num: '§ 19',
        original:
          'The next step is to notice that, although we cannot be sure that new members of α come in at any one specified stage in the progression α_1, α_2, α_3, ... we can be sure that new members keep on coming in from time to time. Let us illustrate. The class α_1, which consists of one term, is a new beginning; let the one term be x_1. The class α_2, consisting of two terms, may or may not contain x_1; if it does, it introduces one new term; and if it does not, it must introduce two new terms, say x_2, x_3. In this case it is possible that α_3 consists of x_1, x_2, x_3, and so introduces no new terms, but in that case α_4 must introduce a new term. The first ν classes α_1, α_2, α_3, ... α_ν contain, at the very most, 1 + 2 + 3 + ... + ν terms, i.e. ν(ν+1)/2 terms; thus it would be possible, if there were no repetitions in the first ν classes, to go on with only repetitions from the (ν + 1)th class to the [ν (ν + 1)/2]th class. But by that time the old terms would no longer be sufficiently numerous to form a next class with the right number of members, i.e. ν (ν + 1)/2+1, therefore new terms must come in at this point if not sooner. It follows that, if we omit from our progression α_1, α_2, α_3, ... all those classes that are composed entirely of members that have occurred in previous classes, we shall still have a progression. Let our new progression be called β_1, β_2, β_3 ... (We shall have α_1 = β_1 and α_2 = β_2, because α_1 and α_2 must introduce new terms. We may or may not have α_3 = β_3, but, speaking generally, β_μ will be α_ν, where ν is some number greater than μ; i.e. the β’s are some of the α’s.) Now these β’s are such that any one of them, say β_μ, contains members which have not occurred in any of the previous β’s. Let γ_μ be the part of β_μ which consists of new members. Thus we get a new progression γ_1, γ_2, γ_3, ... (Again γ_1 will be identical with β_1 and with α_1; if α_2 does not contain the one member of α_1, we shall have γ_2 = β_2 = α_2, but if α_2 does contain this one member, γ_2 will consist of the other member of α_2.) This new progression of γ’s consists of mutually exclusive classes. Hence a selection from them will be a progression; i.e. if x_1 is the member of γ_1, x_2 is a member of γ_2, x_3 is a member of γ_3, and so on; then x_1, x_2, x_3, ... is a progression, and is a sub-class of α. Assuming the multiplicative axiom, such a selection can be made. Thus by twice using this axiom we can prove that, if the axiom is true, every non-inductive cardinal must be reflexive. This could also be deduced from Zermelo’s theorem, that, if the axiom is true, every class can be well-ordered; for a well-ordered series must have either a finite or a reflexive number of terms in its field.',
        zh: '下一步要注意的是：尽管我们无法担保在递进序列 α₁, α₂, α₃, … 的某一个指定阶段上必定有 α 的新成员加入进来，我们却可以确信新成员必定会不时源源不断地加入进来。不妨举例说明。由一项组成的类 α₁ 是一个全新的开端；设这一项为 x₁。由两项组成的类 α₂ 可能包含 x₁，也可能不包含 x₁；若包含，它便引入了一个新项；若不包含，它必定引入了两个新项，不妨记作 x₂, x₃。在后一种情况下，α₃ 完全可能恰好由 x₁, x₂, x₃ 组成，因而不引入任何新项；可果真如此，α₄ 就必定会引入新项了。前 ν 个类 α₁, α₂, α₃, …, α(ν) 至多总共包含 1 + 2 + 3 + … + ν 项，即 ν(ν + 1)/2 项；因此，假定前 ν 个类之间没有任何重复项，那么从第 (ν + 1) 个类一直到第 [ν(ν + 1)/2] 个类，确实有可能全都只靠重复旧项来凑成。但到了那个关口，原有的旧项在数目上便不再足以拼出具有恰当成员数——即 ν(ν + 1)/2 + 1 个成员——的下一个类了；因此，倘若新项没有更早出现，到了这一步也必定会有新项加入进来。由此可见，如果我们从递进序列 α₁, α₂, α₃, … 中删去一切完全由先前各类中业已出现过的成员所组成的类，剩下的依然是一个递进序列。不妨把这个新的递进序列记作 β₁, β₂, β₃, …。（我们必有 α₁ = β₁ 且 α₂ = β₂，因为 α₁ 与 α₂ 必定引入新项。至于 α₃ = β₃ 则可能成立也可能不成立；一般而言，β(μ) 将是某个 α(ν)，其中 ν 是某个大于 μ 的数；换言之，各个 β 是原先各个 α 中的一部分。）现在，这些 β 具有如下性质：其中任何一个，比方说 β(μ)，都包含不曾在先前任何一个 β 中出现过的成员。设 γ(μ) 为 β(μ) 中由新成员组成的那一部分。这样我们又得到一个新的递进序列 γ₁, γ₂, γ₃, …。（同样，γ₁ 与 β₁ 及 α₁ 完全同一；若 α₂ 不包含 α₁ 的那唯一成员，便有 γ₂ = β₂ = α₂，而若 α₂ 包含那唯一成员，γ₂ 便由 α₂ 的另一个成员单独组成。）这个由各个 γ 排成的新递进序列，是由彼此互斥的非空类组成的。因此，从它们当中作出的任何一个选择类都将构成一个递进序列；也就是说，设 x₁ 为 γ₁ 的唯一成员，x₂ 为 γ₂ 的一个成员，x₃ 为 γ₃ 的一个成员，依此类推，那么 x₁, x₂, x₃, … 便是一个递进序列，同时又是 α 的一个子类。只要假定乘法公理，就能够作出这样的选择。就这样，通过两次动用乘法公理，我们证明了：倘若乘法公理为真，则每一个非归纳基数都必定是反射基数。这一结论也可以从策梅洛定理（即若该公理为真，则每一个类皆可良序化）推导出来；因为任何一个良序序列，其场中的项数必定要么是有穷数，要么是反射数。',
      },
      {
        id: 'imp-ch12-p20',
        type: 'paragraph',
        num: '§ 20',
        original:
          'There is one advantage in the above direct argument, as against deduction from Zermelo’s theorem, that the above argument does not demand the universal truth of the multiplicative axiom, but only its truth as applied to a set of ℵ_0 classes. It may happen that the axiom holds for ℵ_0 classes, though not for larger numbers of classes. For this reason it is better, when it is possible, to content ourselves with the more restricted assumption. The assumption made in the above direct argument is that a product of ℵ_0 factors is never zero unless one of the factors is zero. We may state this assumption in the form: “ℵ_0 is a multipliable number,” where a number ν is defined as “multipliable” when a product of ν factors is never zero unless one of the factors is zero. We can prove that a finite number is always multipliable, but we cannot prove that any infinite number is so. The multiplicative axiom is equivalent to the assumption that all cardinal numbers are multipliable. But in order to identify the reflexive with the non-inductive, or to deal with the problem of the boots and socks, or to show that any progression of numbers of the second class is of the second class, we only need the very much smaller assumption that ℵ_0 is multipliable.',
        zh: '与从策梅洛定理推导相比，上述直接论证有一个长处：它并不要求乘法公理普遍为真，而只要求它在施用于一组含 ℵ₀ 个类的集合时为真。完全可能发生这样的情况：该公理对于 ℵ₀ 个类成立，对于更大数目的类却不成立。出于这一理由，只要有可能，最好还是满足于这一限制得更窄的假定。上述直接论证所作的假定，只是含 ℵ₀ 个因子的乘积除非其中某个因子为零否则绝不为零。我们可以将这一假定表述为：[「ℵ₀ 是一个可乘数」]{#g-imp-c12-05}——此处把一个数 ν 定义为「可乘的」，是指含 ν 个因子的乘积除非其中某个因子为零否则绝不为零。我们可以证明有穷数永远是可乘的，却无法证明任何无穷数是可乘的。乘法公理等价于假定一切基数都是可乘的。然而，无论为了使反射数与非归纳数等同起来，为了解决靴子与袜子的难题，还是为了证明由第二数类序数排成的任何递进序列之极限仍属第二数类，我们所需要的都只是「ℵ₀ 是可乘的」这一弱得多的假定。',
        glosses: [
          {
            id: 'g-imp-c12-05',
            anchor: '「ℵ₀ 是一个可乘数」',
            content:
              '即现代公理集合论中的「可数选择公理」（Axiom of Countable Choice），严格弱于完全形式的选择公理：保罗·科恩通过力迫法证明，在仅附加可数选择公理的 ZF 模型中，本段罗素列举的三项定理（戴德金无穷等价于非有穷、可数个非空偶对之并仍可数、ω₁ 不能由可数序列逼近）及分析学常规测度性质悉数成立，同时却无法推出实数集可良序化。',
          },
        ],
      },
      {
        id: 'imp-ch12-p21',
        type: 'paragraph',
        num: '§ 21',
        original:
          'It is not improbable that there is much to be discovered in regard to the topics discussed in the present chapter. Cases may be found where propositions which seem to involve the multiplicative axiom can be proved without it. It is conceivable that the multiplicative axiom in its general form may be shown to be false. From this point of view, Zermelo’s theorem offers the best hope: the continuum or some still more dense series might be proved to be incapable of having its terms well-ordered, which would prove the multiplicative axiom false, in virtue of Zermelo’s theorem. But so far, no method of obtaining such results has been discovered, and the subject remains wrapped in obscurity.',
        zh: '围绕本章所讨论的各个课题，十有八九还有许多东西有待发现。人们也许会找到一些场合，使表面看来似乎牵涉乘法公理的命题得以在不借助它的情况下获证。甚至也不难设想，一般形式的乘法公理有朝一日会被证明为假。从这个角度来看，策梅洛定理提供了最大的希望：人们或许能够证明连续统或某个更稠密的序列不可能将其各项良序化，那样一来，根据策梅洛定理，便证明了乘法公理为假。不过到目前为止，人们尚未发现任何得出此类结果的方法，整个课题依然笼罩在迷雾之中。',
      },
    ],
  },
];
