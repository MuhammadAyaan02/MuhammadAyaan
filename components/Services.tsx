import React from 'react';
import { Code2, Cpu, Layers3, PenTool } from 'lucide-react';

const capabilities = [
  {
    icon: Code2,
    title: 'Frontend systems',
    description: 'Responsive React and Next.js interfaces built for clear interaction, maintainable structure, and strong runtime performance.',
    focus: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    icon: Cpu,
    title: 'Backend & AI',
    description: 'Server-side applications, APIs, and practical AI integrations that connect interface ideas to dependable product logic.',
    focus: ['Node.js', 'Python', 'APIs', 'MongoDB'],
  },
  {
    icon: Layers3,
    title: 'Creative interaction',
    description: 'Purposeful motion and 3D details that guide attention and give a product a memorable point of view.',
    focus: ['GSAP', 'Framer Motion', 'Three.js', 'WebGL'],
  },
];

const Services: React.FC = () => (
  <section id="services" aria-labelledby="services-title" className="capabilities-section">
    <div className="editorial-wrap">
      <div className="capabilities-overline editorial-label"><span>What I do</span><span>Design / development / interaction</span></div>
      <div className="capabilities-heading" data-reveal>
        <h2 id="services-title">Designed.<br /><em>Built.</em><br />Refined.</h2>
        <p>I take an idea from its first visual direction through the interface and the code behind it.</p>
      </div>

      <article className="capability-design" data-reveal>
        <div className="capability-design-top editorial-label"><span>01 / Design direction</span><PenTool size={22} aria-hidden="true" /></div>
        <div className="capability-design-body">
          <h3>The visual idea <em>comes first.</em></h3>
          <p>I shape the layout, typography, interface details, and responsive behavior, then carry that direction through the build.</p>
        </div>
        <ul className="capability-design-focus" aria-label="Design focus areas">
          <li>Visual direction</li><li>Interface design</li><li>Responsive layouts</li><li>Prototyping</li>
        </ul>
      </article>

      <div className="capability-list" data-reveal="group">
        {capabilities.map(({ icon: Icon, ...capability }, index) => (
          <article key={capability.title} className="capability-row">
            <span className="capability-row-number editorial-label">0{index + 2}</span>
            <div className="capability-row-heading"><Icon size={26} strokeWidth={1.6} aria-hidden="true" /><h3>{capability.title}</h3></div>
            <div className="capability-row-content">
              <p>{capability.description}</p>
              <ul aria-label={`${capability.title} focus areas`}>
                {capability.focus.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
