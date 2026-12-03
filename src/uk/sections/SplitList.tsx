import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { type } from '../../styles/typography';

export type SplitListCopy = {
  heading: string;
  lead: string;
  items: { icon: LucideIcon; label: string }[];
  note?: string;
  link: { label: string; to: string };
};

export const SplitList = ({ copy }: { copy: SplitListCopy }) => (
  <section className="py-24 md:py-32 px-6 md:px-24 relative z-10">
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
      <div className="lg:order-2">
        <h2 className={`${type.heading} font-semibold text-nousna-blue leading-tight mb-5`}>{copy.heading}</h2>
        <p className={`${type.body} text-nousna-graphite font-light leading-relaxed mb-8 max-w-xl`}>{copy.lead}</p>
        {copy.note && <p className={`${type.content} text-nousna-graphite mb-3`}>{copy.note}</p>}
        <Link
          to={copy.link.to}
          className={`inline-flex items-center gap-2 text-nousna-green font-semibold ${type.body} hover:gap-3 transition-all`}
        >
          {copy.link.label}
          <ArrowRight className="w-5 h-5" aria-hidden="true" />
        </Link>
      </div>

      <div className="lg:order-1 bg-nousna-white rounded-2xl border border-slate-100 p-6 md:p-10 shadow-sm">
        {copy.items.map((item) => (
          <div key={item.label} className="flex items-center gap-4 py-4 border-b border-slate-100">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 bg-nousna-green/10 text-nousna-green">
              <item.icon className="w-5 h-5" />
            </div>
            <p className={`${type.body} font-semibold text-nousna-blue`}>{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
