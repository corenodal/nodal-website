import { FeaturesHero } from '../../sections/FeaturesHero';
import { FeatureDetails } from '../../sections/FeatureDetails';
import { PracticeTypes } from '../../sections/PracticeTypes';
import { UKFooter } from '../sections/UKFooter';
import { SplitList } from '../sections/SplitList';
import { featuresHero, featureRows, practiceTypes, featuresData } from '../copy/features';

export const Features = ({ isLoading }: { isLoading: boolean }) => (
  <>
    <FeaturesHero isLoading={isLoading} copy={featuresHero} />
    <FeatureDetails features={featureRows} />
    <PracticeTypes copy={practiceTypes} />
    <SplitList copy={featuresData} />
    <UKFooter />
  </>
);
