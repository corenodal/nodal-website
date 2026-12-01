import { PageHero } from '../sections/PageHero';
import { OnThisPage } from '../sections/OnThisPage';
import { WhatThisIs, Eligibility } from '../sections/forUk/Overview';
import { Design } from '../sections/forUk/Design';
import { Ledger } from '../sections/forUk/Ledger';
import { Agreements } from '../sections/forUk/Terms';
import { EvaluationCTA } from '../sections/EvaluationCTA';
import { UKFooter } from '../sections/UKFooter';
import { hero, pageLinks } from '../copy/forUkUsers';
import { ukBadges } from '../copy/home';
import { useReveal } from '../useReveal';

export const ForUkUsers = ({ isLoading }: { isLoading: boolean }) => {
  const ref = useReveal<HTMLDivElement>();
  return (
  <div ref={ref}>
    <PageHero isLoading={isLoading} {...hero} chips={ukBadges} aside={<OnThisPage items={pageLinks} />} />
    <WhatThisIs />
    <Eligibility />
    <Design />
    <Ledger />
    <Agreements />
    <EvaluationCTA showLink={false} />
    <UKFooter showDisclaimer />
  </div>
  );
};
