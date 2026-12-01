import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { type } from '../../styles/typography';
import { homeScope as copy } from '../copy/home';

export const HomeScope = () => (
  <section className="py-24 md:py-32 px-6 md:px-24 relative z-10">
    <div className="max-w-4xl mx-auto">
      <h2 className={`${type.heading} font-semibold text-nousna-blue leading-tight text-center mb-4`}>{copy.heading}</h2>
      <p className={`${type.body} text-nousna-graphite font-light leading-relaxed text-center max-w-2xl mx-auto mb-12 md:mb-14`}>{copy.lead}</p>

      <div className="max-w-xl mx-auto bg-nousna-white rounded-2xl border border-slate-100 p-6 md:p-10 shadow-sm">
        <h3 className={`${type.ui} font-semibold text-nousna-graphite-soft pb-2`}>{copy.itemsTitle}</h3>
        {copy.items.map((item) => (
          <div key={item.label} className="flex items-center gap-4 py-4 border-b border-slate-100">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 bg-nousna-green/10 text-nousna-green">
              <item.icon className="w-5 h-5" />
            </div>
            <p className={`${type.body} font-semibold text-nousna-blue`}>{item.label}</p>
          </div>
        ))}
      </div>

      <p className={`${type.content} text-nousna-graphite text-center mt-10`}>{copy.boundary}</p>
      <div className="text-center mt-3">
        <Link
          to={copy.link.to}
          className={`inline-flex items-center gap-2 text-nousna-green font-semibold ${type.body} hover:gap-3 transition-all`}
        >
          {copy.link.label}
          <ArrowRight className="w-5 h-5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  </section>
);
