import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { type } from '../styles/typography';
import { TrustLine } from '../components/TrustLine';

export type FeaturesHeroCopy = {
  lines: string[];
  sub: string;
  cta: { label: string; to: string };
  trust: ReactNode;
  visual?: ReactNode;
};

const usCopy: FeaturesHeroCopy = {
  lines: ['Every part of the', 'clinical workflow.', 'In one place.'],
  sub: 'Nousna holds session context, generates documentation, surfaces insights, and supports patient communication across your practice.',
  cta: { label: 'Watch the demos', to: '/demo-videos' },
  trust: <TrustLine items={['HIPAA aligned', 'BAA available', 'Your data is never used to train AI models', 'You review every output before use']} />,
};

export const FeaturesHero = ({ isLoading = false, copy = usCopy }: { isLoading?: boolean; copy?: FeaturesHeroCopy }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isLoading) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.fh-line',
        { y: '110%' },
        { y: '0%', duration: 1.1, stagger: 0.12, ease: 'power4.out', delay: 0.3 }
      ).fromTo(
        '.fh-sub',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1 },
        '-=0.6'
      ).fromTo(
        '.fh-cta',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        '-=0.7'
      );
    }, containerRef);

    return () => ctx.revert();
  }, [isLoading]);

  const split = Boolean(copy.visual);

  return (
    <section
      ref={containerRef}
      className={`relative min-h-screen flex flex-col justify-center items-center px-6 md:px-24 pt-32 pb-20 z-10 ${split ? 'overflow-hidden' : ''}`}
    >
      <div
        className={split
          ? 'max-w-5xl xl:max-w-7xl mx-auto w-full grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-16 items-center'
          : 'max-w-5xl mx-auto w-full'}
      >
        <div>
          <h1 className={`${type.display} ${split ? 'xl:text-5xl 2xl:text-6xl xl:mb-8' : ''} font-semibold tracking-tight leading-[1.02] text-nousna-blue mb-10`}>
            {copy.lines.map((line, i) => (
              <div key={line} className="overflow-hidden pb-2">
                <span className={`fh-line block ${i === 1 ? 'text-nousna-violet' : ''}`}>{line}</span>
              </div>
            ))}
          </h1>

          <p
            className={`fh-sub ${type.subheading} ${split ? 'xl:text-xl' : ''} text-nousna-graphite font-light leading-relaxed max-w-3xl`}
            style={{ opacity: 0, transform: 'translateY(20px)' }}
          >
            {copy.sub}
          </p>

          <div className="fh-cta mt-10 flex" style={{ opacity: 0, transform: 'translateY(20px)' }}>
            <Link
              to={copy.cta.to}
              className={`px-10 py-5 bg-nousna-green text-white ${type.body} font-semibold rounded-xl hover:brightness-105 transition-all flex items-center justify-center group shadow-md hover:shadow-xl hover:-translate-y-0.5`}
            >
              {copy.cta.label}
              <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <p className="fh-cta mt-8 text-xs text-nousna-graphite-soft font-light tracking-wide" style={{ opacity: 0, transform: 'translateY(20px)' }}>
            {copy.trust}
          </p>
        </div>

        {split && (
          <div
            className="fh-cta relative max-h-[440px] md:max-h-[520px] overflow-hidden xl:max-h-none xl:overflow-visible"
            style={{ opacity: 0, transform: 'translateY(20px)' }}
          >
            <div className="xl:w-[135%]">{copy.visual}</div>
            <div aria-hidden="true" className="xl:hidden absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-nousna-white to-transparent" />
          </div>
        )}
      </div>
    </section>
  );
};