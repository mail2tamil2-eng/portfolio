import Link from 'next/link';
import Nav from '../components/Nav';
import Kolam from '../components/Kolam';
import Contact from '../components/Contact';

const HOW = [
  {
    title: 'Requirements into flows',
    text: 'I turn BRDs and FRDs into roles, journeys and states. I find the gaps and close them with BA and product teams before anything is built.',
    icon: (
      <g fill="#1e1b17">
        {[10, 22, 34].flatMap(y => [10, 22, 34].map(x => <circle key={`${x}-${y}`} cx={x} cy={y} r="3" />))}
      </g>
    ),
  },
  {
    title: 'Build to validate',
    text: 'I prototype in code with Claude Code and Codex and share a live link. Teams review real behaviour, not static screens.',
    icon: (
      <>
        <g fill="#1e1b17"><circle cx="10" cy="22" r="3" /><circle cx="34" cy="22" r="3" /></g>
        <path d="M4 22 Q22 2 40 22 Q22 42 4 22Z" fill="none" stroke="#b33f26" strokeWidth="2" />
      </>
    ),
  },
  {
    title: 'Systems, not screens',
    text: 'DESIGN.md, AGENTS.md and Storybook give the AI clear rules. New modules start from the same system, so the product stays consistent.',
    icon: (
      <>
        <rect x="9" y="9" width="26" height="26" rx="7" transform="rotate(45 22 22)" fill="none" stroke="#b33f26" strokeWidth="2" />
        <rect x="15" y="15" width="14" height="14" rx="4" transform="rotate(45 22 22)" fill="none" stroke="#d89b2b" strokeWidth="2" />
        <circle cx="22" cy="22" r="3" fill="#1e1b17" />
      </>
    ),
  },
];

const TOOLS = ['Figma', 'Figma Make', 'Claude Code', 'Codex', 'Storybook', 'Git', 'Vercel', 'MCP'];

const JOBS = [
  ['Novac Technology Solutions', 'Senior Designer · 2024–now'],
  ['Lemon Peak', 'UI Designer · 2022–2024'],
  ['Wipro', 'UI & Graphic Designer · 2018–2022'],
  ['TNQ Technologies', 'Graphic Artist · 2017–2018'],
];

const CERTS = [
  ['IxDF · 2026', 'Design for the 21st Century with Don Norman'],
  ['Coursera · 2023', 'Google UX Design'],
  ['Udemy · 2022', 'UI/UX'],
];

export default function Home() {
  return (
    <>
      <Nav onHome />
      <main id="main">
        {/* Hero */}
        <section className="hero">
          <div className="wrap">
            <div>
              <p className="label">Senior Product Designer · Chennai, India</p>
              <h1>Dots are the rules.<br /><em>The line is the design.</em></h1>
              <p className="intro">
                I’m Tamilarasan. For 9+ years I have designed SaaS, LMS and AI products. Today I also build them,
                as working prototypes with Claude Code and Codex, so teams can click an idea before they commit to it.
              </p>
              <div className="actions">
                <a className="btn primary" href="#work">See my work <span aria-hidden="true">→</span></a>
                <a className="btn" href="#contact">Get in touch</a>
              </div>
              <div className="hero-meta">
                <span>Product design</span><span>AI-native prototyping</span><span>Design systems</span>
              </div>
            </div>
            <div className="kolam-box">
              <Kolam size={5} />
              <p className="kolam-cap" aria-hidden="true">Hover the dots</p>
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="story" aria-label="How I think about design">
          <div className="wrap">
            <p className="label">In Chennai, every morning starts with a kolam</p>
            <ol>
              <li>First you place the dots. <em>They are the rules.</em></li>
              <li>Then one line moves around them, never breaking.</li>
              <li>In product work, the dots are requirements, users and a design system.</li>
              <li>The line is the experience. <em>I draw it, and now I build it too.</em></li>
            </ol>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="section">
          <div className="wrap">
            <div className="head reveal">
              <div>
                <p className="label"><span className="n">01</span>Selected work</p>
                <h2>Complex products,<br /><em>made clear.</em></h2>
              </div>
              <p>Real products I designed end to end, and the AI-native way I work on them today.</p>
            </div>
            <div className="work-grid">
              <Link className="project reveal" href="/work/axle-korp/">
                <div className="info">
                  <p className="label">AI-native LMS · In progress</p>
                  <h3>AXle Korp</h3>
                  <p>
                    Replacing a rigid, Moodle-based LMS with an AI-native learning platform. I was the sole designer,
                    and I worked code-first so ideas could be tested, not just debated.
                  </p>
                  <div className="tags"><span>B2B & B2C</span><span>Web & mobile</span><span>AI features</span></div>
                  <div className="stats">
                    <div><b>10+</b><span>modules</span></div>
                    <div><b>4</b><span>user roles</span></div>
                    <div><b>2</b><span>platforms</span></div>
                  </div>
                  <span className="more">Read the case study <i aria-hidden="true">→</i></span>
                </div>
                <div className="visual" aria-hidden="true">
                  <img className="desk" src="/images/admin-dashboard.png" alt="" />
                  <img className="phone" src="/images/mobile-home-list.png" alt="" />
                </div>
              </Link>

              <div className="project soon reveal">
                <div className="info">
                  <div>
                    <p className="label">AI side project</p>
                    <h3>What to Cook Today?</h3>
                    <p>An AI meal planner that answers one daily question. Designed and built by me, from idea to working app.</p>
                  </div>
                  <span className="pill">Case study coming soon</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How I work */}
        <section id="how" className="section how">
          <div className="wrap">
            <div className="head reveal">
              <div>
                <p className="label"><span className="n">02</span>How I work</p>
                <h2>Speed from AI.<br /><em>Judgment from design.</em></h2>
              </div>
              <p>AI writes the code fast. My job is to decide what is right, and to keep it consistent.</p>
            </div>
            <div className="how-grid">
              {HOW.map(h => (
                <article key={h.title} className="how-card reveal">
                  <svg viewBox="0 0 44 44" aria-hidden="true">{h.icon}</svg>
                  <h3>{h.title}</h3>
                  <p>{h.text}</p>
                </article>
              ))}
            </div>
            <div className="tools reveal">
              <span className="label">Toolkit</span>
              {TOOLS.map(t => <span key={t}>{t}</span>)}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="section about">
          <div className="wrap about-grid">
            <div className="reveal">
              <p className="label"><span className="n">03</span>About me</p>
              <h2>From graphics<br />to products,<br /><em>to building them.</em></h2>
            </div>
            <div className="reveal">
              <p className="lead">I’m a Senior Product Designer with 9+ years across graphic design and UI/UX. I often work as the only designer on the team.</p>
              <p>
                I started with book covers and banners, moved into web and app design, and now design complex B2B and B2C
                products in LMS, FinTech and SaaS. My work starts with business requirements and ends with something people
                can use. Code is now part of my design process.
              </p>
              <div className="timeline">
                {JOBS.map(([co, role]) => <div key={co}><span>{co}</span><span>{role}</span></div>)}
              </div>
              <div className="certs">
                {CERTS.map(([by, name]) => <div key={name} className="cert"><p className="label">{by}</p><h4>{name}</h4></div>)}
              </div>
            </div>
          </div>
        </section>

        <Contact id="contact" />
      </main>
    </>
  );
}
