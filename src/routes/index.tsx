import { createFileRoute, Link } from '@tanstack/react-router';
import { Activity, ArrowRight, Cpu, Eye, Zap } from 'lucide-react';

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Electrical Engineering Competency — Electrical Power Engineering Visualisation' },
      { name: 'description', content: 'An interactive laboratory to see, inspect and understand a fictional facility power network.' },
      { property: 'og:title', content: 'Electrical Engineering Competency — Interactive Engineering Laboratory' },
      { property: 'og:description', content: 'See, inspect and understand electrical equipment in one integrated fictional training network.' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  }),
  component: Home,
});

const features = [
  { icon: Eye, title: 'See the equipment', text: 'Transformers, breakers, switchboards, generator, ATS and UPS drawn as real equipment.' },
  { icon: Cpu, title: 'Look inside', text: 'Open cutaway views to understand how each component is built and how it works.' },
  { icon: Zap, title: 'Watch power flow', text: 'Switch off normal supply and follow the UPS and generator keeping essential loads alive.' },
];

function Home() {
  return (
    <div className="lab-app landing">
      <header className="lab-header">
        <div className="brand-mark"><Activity /></div>
        <div className="brand"><span>Electrical Engineering <b>Competency</b></span><p>Electrical Power Engineering Visualisation</p></div>
      </header>
      <main className="landing-main">
        <span className="section-eyebrow">INTERACTIVE ENGINEERING LABORATORY</span>
        <h1>See how a facility power network really works.</h1>
        <p className="landing-lead">Explore a fictional airbase electrical system from utility supply to final circuits. Tap any equipment to inspect it, and simulate a supply failure to see continuity in action.</p>
        <Link to="/lab" className="landing-cta">Enter simulation <ArrowRight size={18} /></Link>
        <div className="landing-features">
          {features.map((f) => (
            <div key={f.title} className="landing-card"><f.icon size={20} /><h2>{f.title}</h2><p>{f.text}</p></div>
          ))}
        </div>
        <p className="landing-tip">On phones, follow the network by scrolling down. Tap any equipment to inspect it.</p>
      </main>
      <footer className="lab-footer"><span>FICTIONAL TRAINING NETWORK — EDUCATIONAL VISUALISATION</span><span>CONCEPTUAL MODEL · NOT FOR OPERATIONAL USE</span></footer>
    </div>
  );
}
