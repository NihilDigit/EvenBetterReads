import type { BookMeta } from '../../types/book';
import { leMytheDeSisyphe } from './le-mythe-de-sisyphe';
import { zurGenealogieDerMoral } from './zur-genealogie-der-moral';
import { protestantischeEthik } from './protestantische-ethik';
import { commonSense } from './common-sense';
import { lesVillesDuMoyenAge } from './les-villes-du-moyen-age';
import { bartlebyTheScrivener } from './bartleby-the-scrivener';
import { ceQuOnVoit } from './ce-qu-on-voit';
import { politicalDiscourses } from './political-discourses';
import { achtzehnteBrumaire } from './achtzehnte-brumaire';
import { zapiskiIzPodpolya } from './zapiski-iz-podpolya';
import { viesImaginaires } from './vies-imaginaires';
import { beimBauDerChinesischenMauer } from './beim-bau-der-chinesischen-mauer';
import { wasIstMetaphysik } from './was-ist-metaphysik';
import { laNausee } from './la-nausee';
import { existentialismeEstUnHumanisme } from './existentialisme-est-un-humanisme';
import { lIliadeOuLePoemeDeLaForce } from './l-iliade-ou-le-poeme-de-la-force';
import { introductionToMathematicalPhilosophy } from './introduction-to-mathematical-philosophy';
import { laScienceEtLHypothese } from './la-science-et-l-hypothese';
import { rashomonShortStories } from './rashomon-short-stories';
import { sidereusNuncius } from './sidereus-nuncius';
import { elColoquioDeLosPerros } from './el-coloquio-de-los-perros';
import { aRoomOfOnesOwn } from './a-room-of-ones-own';
import { theoryOfTheLeisureClass } from './theory-of-the-leisure-class';
import { valuePriceAndProfit } from './value-price-and-profit';
import { grundrisseAuswahl } from './grundrisse-auswahl';
import { discoursDeLaServitudeVolontaire } from './discours-de-la-servitude-volontaire';
import { questCeQuuneNation } from './quest-ce-quune-nation';
import { onLiberty } from './on-liberty';
import { discoursSurLinegalite } from './discours-sur-linegalite';
import { kantGeschichtsphilosophie } from './kant-geschichtsphilosophie';
import { thomasMannNovellen } from './thomas-mann-novellen';
import { chekhovNovellas } from './chekhov-novellas';
import { kleistNovellen } from './kleist-novellen';
import { operetteMorali } from './operette-morali';

export const books: BookMeta[] = [
  operetteMorali,
  kleistNovellen,
  chekhovNovellas,
  thomasMannNovellen,
  kantGeschichtsphilosophie,
  discoursSurLinegalite,
  onLiberty,
  questCeQuuneNation,
  discoursDeLaServitudeVolontaire,
  valuePriceAndProfit,
  grundrisseAuswahl,
  rashomonShortStories,
  aRoomOfOnesOwn,
  sidereusNuncius,
  elColoquioDeLosPerros,
  theoryOfTheLeisureClass,
  existentialismeEstUnHumanisme,
  lIliadeOuLePoemeDeLaForce,
  introductionToMathematicalPhilosophy,
  laScienceEtLHypothese,
  leMytheDeSisyphe,
  laNausee,
  wasIstMetaphysik,
  zurGenealogieDerMoral,
  protestantischeEthik,
  commonSense,
  lesVillesDuMoyenAge,
  bartlebyTheScrivener,
  ceQuOnVoit,
  politicalDiscourses,
  achtzehnteBrumaire,
  zapiskiIzPodpolya,
  viesImaginaires,
  beimBauDerChinesischenMauer
];

export function getBookBySlug(slug: string): BookMeta | undefined {
  return books.find((b) => b.slug === slug);
}
