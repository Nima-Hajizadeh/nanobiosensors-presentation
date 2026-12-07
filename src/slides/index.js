import PlaceholderSlide from './PlaceholderSlide';
import Slide01_Title from './Slide01_Title';
import Slide02_HookHistory from './Slide02_HookHistory';
import Slide03_Architecture from './Slide03_Architecture';
import Slide04_WhyNanoLoD from './Slide04_WhyNanoLoD';
import Slide05_GoldNanoparticles from './Slide05_GoldNanoparticles';
import Slide06_CarbonNanomaterials from './Slide06_CarbonNanomaterials';
import Slide07_QuantumDots from './Slide07_QuantumDots';
import Slide08_NanomaterialsMatrix from './Slide08_NanomaterialsMatrix';
import Slide09_Electrochemical from './Slide09_Electrochemical';
import Slide10_Optical from './Slide10_Optical';
import Slide11_PiezoelectricTradeoffs from './Slide11_PiezoelectricTradeoffs';
import Slide12_BiofoulingDebye from './Slide12_BiofoulingDebye';
import Slide13_Manufacturing from './Slide13_Manufacturing';
import Slide14_ValleyOfDeath from './Slide14_ValleyOfDeath';
import Slide15_IndustryLeaders1 from './Slide15_IndustryLeaders1';
import Slide16_POCLiquidBiopsy from './Slide16_POCLiquidBiopsy';
import Slide17_GlucoseAbbott from './Slide17_GlucoseAbbott';
import Slide18_NearTermFuture from './Slide18_NearTermFuture';
import Slide19_BoldHorizons from './Slide19_BoldHorizons';
import Slide20_KeyTakeaways from './Slide20_KeyTakeaways';
import Slide21_ReferencesQA from './Slide21_ReferencesQA';

// Map implemented slide IDs (1-21) to their dedicated components.
// Unlisted slide IDs automatically render PlaceholderSlide with metadata from deckConfig.
const SLIDE_COMPONENTS = {
  1: Slide01_Title,
  2: Slide02_HookHistory,
  3: Slide03_Architecture,
  4: Slide04_WhyNanoLoD,
  5: Slide05_GoldNanoparticles,
  6: Slide06_CarbonNanomaterials,
  7: Slide07_QuantumDots,
  8: Slide08_NanomaterialsMatrix,
  9: Slide09_Electrochemical,
  10: Slide10_Optical,
  11: Slide11_PiezoelectricTradeoffs,
  12: Slide12_BiofoulingDebye,
  13: Slide13_Manufacturing,
  14: Slide14_ValleyOfDeath,
  15: Slide15_IndustryLeaders1,
  16: Slide16_POCLiquidBiopsy,
  17: Slide17_GlucoseAbbott,
  18: Slide18_NearTermFuture,
  19: Slide19_BoldHorizons,
  20: Slide20_KeyTakeaways,
  21: Slide21_ReferencesQA,
};

export function getSlideComponent(slideId) {
  return SLIDE_COMPONENTS[slideId] || PlaceholderSlide;
}
