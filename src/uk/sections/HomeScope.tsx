import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { type } from '../../styles/typography';
import { homeScope as copy } from '../copy/home';

export const HomeScope = () => (
  <section className="py-24 md:py-32 px-6 md:px-24 relative z-10">
    <div className="max-w-4xl mx-auto">
      <h2 className={`${type.heading} font-semibold text-nousna-blue leading-tight text-center mb-4`}>{copy.heading}</h2>
      <p className={`${type.body} text-nousna-graphite font-light leading-relaxed text-center max-w-2xl mx-auto mb-12 md:mb-14`}>{copy.lead}</p>

      <ul className="bg-white rounded-2xl border border-slate-100 shadow-sm px-6 md:px-10 divide-y divide-slate-100">
        {copy.items.map((item) => (
          <li key={item.title} className="flex items-start md:items-center gap-4 md:gap-6 py-5">
            <span className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 bg-nousna-green/10 text-nousna-green">
              <item.icon className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="md:flex md:items-baseline md:gap-6">
              <p className={`${type.body} font-semibold text-nousna-blue md:w-36 md:flex-shrink-0`}>{item.title}</p>
              <p className={`${type.body} text-nousna-graphite font-light`}>{item.detail}</p>
            </div>
          </li>
        ))}
      </ul>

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
