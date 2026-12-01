import { useEffect, useRef } from 'react';
import { ArrowRight, Mic, FileText, ClipboardCheck, Check, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { type } from '../styles/typography';
import { isUK } from '../config/region';
import NousnaIcon from '../assets/nousna-icon.svg';

export type SolutionCopy = {
  heading: string;
  body: string;
  link: { label: string; to: string };
  session: { label: string; status: string };
  notes: { label: string; badge: string };
  tasks: { label: string; items: string[] };
};

const usCopy: SolutionCopy = {
  heading: 'One system. One workflow.',
  body: 'From the moment you start recording to the moment you send notes afterward, Nousna handles the documentation layer so you stay present with your patient.',
  link: { label: 'Explore the full product', to: '/product' },
  session: { label: 'Live Session', status: 'Patient encounter in progress' },
  notes: { label: 'Clinical Notes', badge: 'Auto-generating' },
  tasks: { label: 'Follow-up Tasks', items: ['Update treatment plan', 'Schedule next session', 'Send homework summary to patient'] },
};

const LiveDashboard = ({ copy }: { copy: SolutionCopy }) => {
  const barsRef = useRef<(HTMLDivElement | null)[]>([]);
  const dashRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      barsRef.current.forEach((bar, i) => {
        if (!bar) return;
        gsap.to(bar, {
          height: `${30 + Math.random() * 50}%`,
          duration: 0.4 + Math.random() * 0.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: i * 0.08,
        });
      });

      gsap.fromTo('.note-line', { width: 0 }, {
        width: '100%',
        duration: 1.5,
        stagger: 0.3,
        ease: 'power2.out',
        repeat: -1,
        repeatDelay: 2,
      });

      gsap.fromTo('.task-check', { scale: 0, opacity: 0 }, {
        scale: 1,
        opacity: 1,
        duration: 0.4,
        stagger: 0.6,
        ease: 'back.out(2)',
        repeat: -1,
        repeatDelay: 3,
      });
    }, dashRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={dashRef} className="w-full p-5 md:p-8">
      {/* Mock browser chrome */}
      <div className="bg-slate-50 rounded-t-xl px-4 py-3 flex items-center gap-2 border-b border-slate-100">
        <div className="w-3 h-3 rounded-full bg-rose-400/60" />
        <div className="w-3 h-3 rounded-full bg-amber-400/60" />
        <div className="w-3 h-3 rounded-full bg-green-400/60" />
        <div className="ml-4 flex items-center gap-1.5">
          <img src={NousnaIcon} alt="Nousna" className="h-5" />
          <span className="text-xs font-bold tracking-tighter text-nousna-blue">NOUSNA</span>
        </div>
      </div>

      {/* Dashboard body */}
      <div className="bg-white rounded-b-xl border border-t-0 border-slate-100 p-4 md:p-6">
        <div className="grid grid-cols-12 gap-4 md:gap-6">

          {/* Left panel — Live Session */}
          <div className="col-span-12 md:col-span-5 bg-nousna-white rounded-xl p-5 border border-slate-100">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded-lg bg-nousna-green/10 flex items-center justify-center">
                <Mic className="w-4 h-4 text-nousna-green" />
              </div>
              <span className={`${type.ui} font-semibold text-nousna-blue`}>{copy.session.label}</span>
              <span className="ml-auto w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
            </div>
            {/* Waveform */}
            <div className="flex items-end gap-1 h-20 md:h-24 px-1">
              {[...Array(16)].map((_, i) => (
                <div
                  key={i}
                  ref={el => { barsRef.current[i] = el; }}
                  className="flex-1 rounded-full bg-gradient-to-t from-nousna-green to-nousna-green/50"
                  style={{ height: '20%' }}
                />
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2">
              <Activity className="w-3.5 h-3.5 text-nousna-green" />
              <span className={`${type.ui} text-nousna-graphite`}>{copy.session.status}</span>
            </div>
          </div>

          {/* Right panel — Notes + Tasks stacked */}
          <div className="col-span-12 md:col-span-7 flex flex-col gap-4 md:gap-6">

            {/* Clinical Notes */}
            <div className="bg-nousna-white rounded-xl p-5 border border-slate-100 flex-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-nousna-violet/10 flex items-center justify-center">
                  <FileText className="w-4 h-4 text-nousna-violet" />
                </div>
                <span className={`${type.ui} font-semibold text-nousna-blue`}>{copy.notes.label}</span>
                <span className={`ml-auto ${type.ui} text-nousna-green font-medium bg-nousna-green/10 px-2 py-0.5 rounded-full`}>{copy.notes.badge}</span>
              </div>
              <div className="space-y-2.5">
                <div className="note-line h-2.5 bg-nousna-violet/15 rounded-full" />
                <div className="note-line h-2.5 bg-nousna-violet/10 rounded-full" style={{ maxWidth: '85%' }} />
                <div className="note-line h-2.5 bg-nousna-violet/15 rounded-full" style={{ maxWidth: '92%' }} />
                <div className="note-line h-2.5 bg-nousna-violet/10 rounded-full" style={{ maxWidth: '70%' }} />
              </div>
            </div>

            {/* Follow-up Tasks */}
            <div className="bg-nousna-white rounded-xl p-5 border border-slate-100 flex-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-nousna-green/10 flex items-center justify-center">
                  <ClipboardCheck className="w-4 h-4 text-nousna-green" />
                </div>
                <span className={`${type.ui} font-semibold text-nousna-blue`}>{copy.tasks.label}</span>
              </div>
              <div className="space-y-3">
                {copy.tasks.items.map((task, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="task-check w-5 h-5 rounded-md bg-nousna-green flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className={`${type.ui} text-nousna-graphite`}>{task}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const SolutionSection = ({ copy = usCopy }: { copy?: SolutionCopy }) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          gsap.timeline()
            .to('.solution-text', { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' })
            .to('.solution-card', { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.4')
            .to('.solution-cta', { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.3');
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="solution"
      className={`py-20 md:py-28 px-6 ${isUK ? 'md:px-24' : 'md:px-20'} bg-nousna-white relative z-10`}
      ref={sectionRef}
    >
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <div className="solution-text translate-y-8 opacity-0 mb-4">
          <h2 className={`${type.heading} font-semibold text-nousna-blue mb-4`}>
            {copy.heading}
          </h2>
          <p className={`${type.body} text-nousna-graphite font-light leading-relaxed max-w-3xl mb-8`}>
            {copy.body}
          </p>
        </div>

        {/* Animated Dashboard Card */}
        <div className="solution-card translate-y-8 opacity-0 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-br from-nousna-green/5 via-transparent to-nousna-violet/5 pointer-events-none" />
          <LiveDashboard copy={copy} />
        </div>

        {/* CTA Link */}
        <div className="solution-cta translate-y-8 opacity-0 mt-8">
          <Link
            to={copy.link.to}
            className={`inline-flex items-center gap-2 text-nousna-green font-semibold ${type.body} hover:gap-3 transition-all`}
          >
            {copy.link.label}
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
};
