import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { type } from '../../../styles/typography';
import { whatThisIs } from '../../copy/forUkUsers';

export const WhatThisIs = () => (
  <section id="what" className="px-6 md:px-24 pb-24 md:pb-32 relative z-10">
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
      <div className="reveal">
        <h2 className={`${type.heading} font-semibold text-nousna-blue leading-tight mb-6`}>{whatThisIs.heading}</h2>
        {whatThisIs.paragraphs.map((p) => (
          <p key={p} className={`${type.body} text-nousna-graphite font-light leading-relaxed mb-4`}>{p}</p>
        ))}
      </div>
      <div className="reveal rounded-3xl border border-nousna-green/15 bg-gradient-to-br from-nousna-green/[0.07] via-nousna-blue/[0.03] to-nousna-violet/[0.06] px-8 md:px-10 py-10">
        <h3 className={`${type.subheading} font-semibold text-nousna-blue mb-4`}>Intended purpose</h3>
        {whatThisIs.purpose.map((p) => (
          <p key={p} className={`${type.content} text-nousna-graphite font-light leading-relaxed mb-4`}>{p}</p>
        ))}
        <Link to="/intended-purpose" className={`inline-flex items-center gap-2 text-nousna-green font-semibold ${type.content} hover:gap-3 transition-all`}>
          Read the full statement
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  </section>
);
