import type { ReactNode } from 'react';
import { type } from '../../../styles/typography';
import { agreements, asks, notAsking } from '../../copy/forUkUsers';

const Dash = () => <span aria-hidden="true" className="absolute left-0 top-[0.8em] w-2.5 h-px bg-nousna-green" />;

const ListCard = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="reveal bg-white border border-slate-100 rounded-2xl p-7 md:p-8 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
    <h3 className={`${type.subheading} font-semibold text-nousna-blue mb-6`}>{title}</h3>
    <ul className="space-y-3">{children}</ul>
  </div>
);

export const Agreements = () => (
  <section id="agreements" className="px-6 md:px-24 py-24 md:py-32 relative z-10">
    <div className="max-w-6xl mx-auto">
      <h2 className={`reveal ${type.heading} font-semibold text-nousna-blue leading-tight mb-10`}>What you would be agreeing to</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
        {agreements.map((a) => (
          <ListCard key={a.title} title={a.title}>
            {a.items.map((item) => (
              <li key={item} className={`relative pl-5 ${type.content} text-nousna-graphite font-light leading-relaxed`}><Dash />{item}</li>
            ))}
          </ListCard>
        ))}
      </div>
      <div id="asks" className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ListCard title="What we ask of you">
          {asks.map((d) => (
            <li key={d.lead} className={`relative pl-5 ${type.content} text-nousna-graphite font-light leading-relaxed`}>
              <Dash /><span className="font-semibold text-nousna-blue">{d.lead}</span> {d.rest}
            </li>
          ))}
        </ListCard>
        <ListCard title="What we are not asking of you">
          {notAsking.map((item) => (
            <li key={item} className={`relative pl-5 ${type.content} text-nousna-graphite font-light leading-relaxed`}><Dash />{item}</li>
          ))}
        </ListCard>
      </div>
    </div>
  </section>
);
