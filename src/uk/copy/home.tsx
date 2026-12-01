import { FileText, AlignLeft, PenLine, ListChecks, Layers, Mic } from 'lucide-react';
import { TrustLine } from '../../components/TrustLine';
import type { HeroCopy } from '../../sections/Hero';
import type { SolutionCopy } from '../../sections/SolutionSection';
import type { StoryCopy } from '../../sections/StorySection';

export const ukBadges = [
  'UK GDPR Article 28 processor terms',
  'Data stored and processed in the UK',
  'You review and edit every output',
  'Independent practices in England, Scotland & Wales',
];

export const ukSessionSteps = [
  { title: 'Agree.', icon: Mic, description: 'Recording begins only after your patient has agreed, and the software records who agreed, to what and when.' },
  { title: 'Draft.', description: 'A draft note is prepared in your chosen format, drawn only from what was said in the session.' },
  { title: 'Review.', icon: PenLine, description: 'You review and edit every draft before you use it.' },
  { title: 'Find.', description: 'Your past notes are compiled in one place, organised and accessible, so you can find what you wrote.' },
];

export const homeHero: HeroCopy = {
  pill: 'An evaluation project with independent practices in Great Britain',
  headline: 'Your session notes, drafted and ready for your review.',
  subtext: 'Nousna is designed to turn a session into draft notes, letters and summaries, using only what was said and the documents you share. You review and edit everything before it’s used.',
  cta: { label: 'See what taking part involves', to: '/for-uk-users' },
  trust: <TrustLine items={ukBadges.slice(0, 3)} />,
};

export const homeSolution: SolutionCopy = {
  heading: 'From the session to a draft you review.',
  body: 'From the moment your patient agrees to recording to the moment you save the note, Nousna is designed to take care of the drafting, so your attention can stay with the conversation.',
  link: { label: 'Explore the product', to: '/product' },
  session: { label: 'Session', status: 'Recording after patient agreement' },
  notes: { label: 'Draft note', badge: 'For review' },
  tasks: {
    label: 'Actions stated in the session',
    items: ['Send the letter discussed to the GP', 'Patient to keep the sleep diary they agreed to', 'Share a session summary with the patient'],
  },
};

export const homeStory: StoryCopy = {
  heading: 'How a session works with Nousna',
  steps: ukSessionSteps,
};

export const homeScope = {
  heading: 'Everything Nousna writes comes from your session and the documents you give it.',
  lead: 'It transcribes, summarises and drafts. You review and edit everything it produces, and nothing is sent or filed without you.',
  items: [
    { icon: FileText, title: 'Transcript', detail: 'The full session, for you to check' },
    { icon: AlignLeft, title: 'Summary', detail: 'What was discussed in the session' },
    { icon: PenLine, title: 'Drafts', detail: 'Notes, letters and summaries' },
    { icon: ListChecks, title: 'Actions', detail: 'Follow-ups stated in the session' },
    { icon: Layers, title: 'Your notes', detail: 'Past notes, organised in one place' },
  ],
  boundary: 'It doesn’t diagnose, suggest treatment or assess risk.',
  link: { label: 'Read the intended purpose', to: '/intended-purpose' },
};

export const homeEvaluation = {
  heading: 'A small evaluation project, open to independent practices.',
  body: 'Clinicians would use Nousna in real sessions and tell us candidly how it performs.',
  facts: ['Around four weeks', 'No fee', 'No obligation to continue', 'Independent practices in England, Scotland & Wales'],
  card: {
    heading: 'Start a conversation.',
    body: 'Tell us a little about your practice and we will send the agreements and documentation to look at before deciding anything.',
    cta: { label: 'Start a conversation', to: '/contact' },
    link: { label: 'See what taking part involves', to: '/for-uk-users' },
  },
};
