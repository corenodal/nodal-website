import { Hero } from '../../sections/Hero';
import { SolutionSection } from '../../sections/SolutionSection';
import { StorySection } from '../../sections/StorySection';
import { UKFooter } from '../sections/UKFooter';
import { HomeScope } from '../sections/HomeScope';
import { EvaluationCTA } from '../sections/EvaluationCTA';
import { homeHero, homeSolution, homeStory } from '../copy/home';

export const Home = ({ isLoading }: { isLoading: boolean }) => (
  <>
    <Hero isLoading={isLoading} copy={homeHero} />
    <SolutionSection copy={homeSolution} />
    <StorySection copy={homeStory} />
    <HomeScope />
    <EvaluationCTA />
    <UKFooter />
  </>
);
