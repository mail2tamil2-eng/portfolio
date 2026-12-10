import Link from 'next/link';
import Nav from '../../../components/Nav';
import Contact from '../../../components/Contact';

export const metadata = {
  title: 'AXle Korp case study — Tamilarasan M',
  description: 'How Tamilarasan M, sole designer, replaced a rigid Moodle-based LMS with an AI-native learning platform, designed code-first across web and mobile.',
  openGraph: {
    title: 'AXle Korp: from Moodle to an AI-native LMS',
    description: 'Case study by Tamilarasan M. Sole designer, 10+ modules, 4 roles, web and mobile. Designed code-first with Claude Code and Codex.',
    url: '/work/axle-korp/',
    siteName: 'Tamilarasan M',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AXle Korp: from Moodle to an AI-native LMS',
    description: 'Case study by Tamilarasan M. Sole designer, 10+ modules, 4 roles, web and mobile. Designed code-first with Claude Code and Codex.',
  },
};

const TOC = [
  ['problem', 'Problem'], ['product', 'The product'], ['process', 'How I worked'], ['roles', 'Role dashboards'],
  ['ai', 'Designing AI features'], ['impact', 'Impact'], ['ai-changed', 'What AI changed'], ['decisions', 'Key decisions'], ['mobile', 'Mobile'], ['outcome', 'Outcome'], ['learned', 'What I learned'],
];

const FEATURES = ['AI Course Generator', 'AI Quiz Generator', 'AI Content Authoring', 'Instructor-Led Training', 'Surveys', 'Competency Management', 'Administration', 'Role-based Dashboards'];

const STEPS = [
  ['Requirements into flows', 'Started from the BA team’s BRDs and FRDs. Mapped roles, actions, states and gaps, then clarified them with the BA team.'],
  ['Rules for the AI', 'Wrote DESIGN.md (visual rules) and AGENTS.md (project instructions), so AI coding tools follow the same standards.'],
  ['Build with Claude Code and Codex', 'Built real interfaces from structured prompts with layout, hierarchy, states and business rules.'],
  ['Review components in Storybook', 'Checked each component and its states before using it across screens.'],
  ['Live link, fast feedback', 'Pushed with Git, deployed to Vercel and shared the link. PM and BA teams clicked through the real flow, gave feedback, and I updated it.'],
];

const ROLES = [
  ['admin-dashboard.png', 'Admin', 'Platform-wide reporting and users at risk.', 'Admin reporting: course overview, completion, enrollment, users at risk, events and gamification'],
  ['learner-dashboard.png', 'Learner', 'Progress, deadlines and what to resume next.', 'Learner dashboard: course progress, learning hours, leaderboard, expiring courses and events'],
  ['trainer-dashboard.png', 'Trainer', 'ILT hours and sessions next to learning activity.', 'Trainer dashboard: instructor-led training man-hours, sessions and upcoming events'],
  ['manager-dashboard.jpg', 'Reporting manager', 'Own learning plus quick access to My Teams.', 'Reporting manager dashboard with My Teams tab and learning overview'],
];

const AI_SHOTS = [
  ['ai-course-1.jpg', 'Course setup', 'Source content, goals, language and delivery.', 'AI course generation form with source material, audience, teaching goals and scheduling'],
  ['ai-course-2.jpg', 'Outline review', 'Edit topics and lessons before publishing.', 'Generated course outline with editable topics, lessons, knowledge checks and publish action'],
  ['ai-quiz-1.jpg', 'Quiz settings', 'Inputs, plus a clear token usage notice.', 'AI quiz generator with source text, question type, difficulty, language and token usage notice'],
  ['ai-quiz-2.jpg', 'Question review', 'Check answers, edit and translate before saving.', 'Generated questions with highlighted correct answers, edit controls, translation and submit'],
];

const DECISIONS = [
  ['Prototype in code, not only in Figma', 'A working link ended the “it won’t work” debate. Teams could test real behaviour early.', 'More technical effort, and developers still needed some Figma references for handoff.'],
  ['A human review step after every AI draft', 'Course outlines and quizzes are never published directly. Users stay in control of what learners see.', 'One extra step for the admin, in exchange for trust and quality.'],
  ['Rules for the AI, not only prompts', 'Early AI-built modules looked different from each other. I added DESIGN.md, AGENTS.md and Storybook, so every new module starts from the same system.', 'Setup time before building, but much less rework afterwards.'],
];

const PHONES = [
  ['mobile-sign-in.png', 'Sign-in', 'AXle Korp mobile sign-in screen'],
  ['mobile-home-list.png', 'Home · list', 'Mobile home with completion, hours, level and a course list'],
  ['mobile-home-grid.png', 'Home · grid', 'Mobile home with courses as grid cards'],
  ['mobile-my-courses.png', 'My Courses', 'Mobile My Courses with search, category filters and course cards'],
];

// Impact cards: [big number, short label, one line of context].
// TODO: replace every [bracketed] placeholder with real numbers before publishing.
const IMPACT = [
  ['[X → Y]', 'steps to find a course', '[One line of context, e.g. what changed in the flow.]'],
  ['33', '[client companies / learners]', '[One line of context.]'],
  ['[N]', 'AI modules shipped', '[One line of context.]'],
];

// What AI changed: [title, text]. TODO: replace each [bracketed] text with your own words.
const AI_CHANGED = [
  ['AI in the product', '[my text]'],
  ['AI in my process', '[my text]'],
  ['What didn’t work', '[my text]'],
  ['Where AI stays out', '[my text]'],
];

// Add real numbers here when you have them, e.g. ['~2 wks → ~4 days', 'requirement to a reviewable module'].
const FACTS = [
  ['10+', 'modules designed for web and mobile'],
  ['4', 'role-based dashboards'],
  ['Live', 'prototypes reviewed by PM and BA on Vercel'],
];

function Shot({ file, title, sub, alt }) {
  return (
    <figure className="shot">
      <button type="button" aria-label={`Enlarge: ${title}`}><img loading="lazy" src={`/images/${file}`} alt={alt} /></button>
      <figcaption>{title}{sub && <span>{sub}</span>}</figcaption>
    </figure>
  );
}

function Block({ id, n, label, title, children }) {
  return (
    <section id={id} className="block reveal">
      <p className="label"><span className="n">{n}</span>{label}</p>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default function AxleKorp() {
  return (
    <>
      <Nav />
      <main id="main">
        <div className="wrap">
          <section className="case-hero">
            <Link className="back" href="/#work">← All work</Link>
            <h1>AXle Korp</h1>
            <p className="sub">From a rigid Moodle-based LMS to an AI-native learning platform, designed code-first so new ideas could be <em>tested, not just debated.</em></p>
            <div className="meta">
              <div><p className="label">My role</p><p>Senior Product Designer<br />Sole designer</p></div>
              <div><p className="label">Scope</p><p>10+ modules · 4 roles<br />Web and mobile</p></div>
              <div><p className="label">Team</p><p>PM, BA team,<br />front-end and back-end devs</p></div>
              <div><p className="label">Tools</p><p>Figma · Claude Code · Codex<br />Storybook · Git · Vercel</p></div>
            </div>
          </section>

          <div className="cover"><img src="/images/admin-dashboard.png" alt="AXle Korp admin reporting dashboard with course overview, completion, enrollment and learning hours" /></div>

          <div className="case-body">
            <nav className="toc" aria-label="On this page">
              {TOC.map(([id, name]) => <a key={id} href={`#${id}`}>{name}</a>)}
            </nav>

            <div>
              <Block id="problem" n="01" label="The problem" title="Good ideas, blocked by the platform.">
                <p>Our LMS was built on Moodle. Screens showed a lot of information users did not need, and the old structure made simple tasks hard for admins and learners.</p>
                <p>When I proposed better designs, development pushed back: Moodle could not support them. Ideas were rejected before anyone could try them.</p>
                <div className="callout"><p>So the company decided to build its own platform. My challenge: design it, and prove early that the new ideas would actually work.</p></div>
              </Block>

              <Block id="product" n="02" label="The product" title="Many capabilities. One experience.">
                <p>AXle Korp brings learning, AI-powered content creation, training and administration into one B2B and B2C platform. It serves admins, learners, trainers and reporting managers on web and mobile.</p>
                <p>As the sole designer, I designed 10+ modules across both apps, including a dashboard for each role.</p>
                <div className="chips">{FEATURES.map(f => <span key={f}>{f}</span>)}</div>
              </Block>

              <Block id="process" n="03" label="How I worked" title="Code-first, not Figma-first.">
                <p>Static screens could not show complex behaviour, and developers had already said “it won’t work”. So I made code part of my design process.</p>
                <ol className="steps">
                  {STEPS.map(([t, d]) => <li key={t}><div><b>{t}</b><p>{d}</p></div></li>)}
                </ol>
              </Block>

              <Block id="roles" n="04" label="Role dashboards" title="A different view for each role.">
                <p>Each role sees what matters to them first. Select a screen to view it larger.</p>
                <div className="gallery">{ROLES.map(([f, t, s, a]) => <Shot key={f} file={f} title={t} sub={s} alt={a} />)}</div>
              </Block>

              <Block id="ai" n="05" label="Designing AI features" title="Generate, review, then publish.">
                <p><strong>AI Course Generator.</strong> Admins add source text or a document, then set the audience, teaching goals and course settings. The AI drafts an outline with topics, lessons and knowledge checks.</p>
                <p><strong>AI Quiz Generator.</strong> Users set question type, difficulty and language. The AI drafts questions with answers visible, so users can check, edit, translate and categorise them.</p>
                <div className="callout"><p>The rule in both flows: AI output is a draft. Nothing reaches learners until a person has reviewed it.</p></div>
                <div className="gallery">{AI_SHOTS.map(([f, t, s, a]) => <Shot key={f} file={f} title={t} sub={s} alt={a} />)}</div>
              </Block>

              <Block id="impact" n="06" label="Impact" title="What it changed, in numbers.">
                <div className="facts impact">
                  {IMPACT.map(([b, s, c]) => <div key={s} className="fact"><b>{b}</b><span>{s}</span><p>{c}</p></div>)}
                </div>
              </Block>

              <Block id="ai-changed" n="07" label="What AI changed" title="Where AI helped, and where it didn’t.">
                <div className="ai-changed">
                  {AI_CHANGED.map(([t, d]) => <article key={t}><h3>{t}</h3><p>{d}</p></article>)}
                </div>
              </Block>

              <Block id="decisions" n="08" label="Key decisions" title="Three choices that shaped the work.">
                <div className="decisions">
                  {DECISIONS.map(([t, why, trade], i) => (
                    <article key={t} className="decision">
                      <div><p className="label">Decision 0{i + 1}</p><h3>{t}</h3><p>{why}</p></div>
                      <div className="trade"><p className="label">Trade-off</p><p>{trade}</p></div>
                    </article>
                  ))}
                </div>
              </Block>

              <Block id="mobile" n="09" label="Mobile" title="Learning, within reach.">
                <p>I designed the mobile app across all features: sign-in, a home with progress at a glance, and course discovery in list and grid views with search and filters.</p>
                <div className="gallery phones">{PHONES.map(([f, t, a]) => <Shot key={f} file={f} title={t} alt={a} />)}</div>
              </Block>

              <Block id="outcome" n="10" label="Outcome so far" title="What changed.">
                <div className="facts">{FACTS.map(([b, s]) => <div key={s} className="fact"><b>{b}</b><span>{s}</span></div>)}</div>
                <p className="note">AXle Korp is in progress. The designs were validated with PM and BA teams through live prototype reviews. Usability testing with end users is the next step.</p>
              </Block>

              <Block id="learned" n="11" label="What I learned" title="AI changes the how. Not the why.">
                <p>AI made me much faster at turning requirements into working screens. It also made mistakes: it ignored the design system, missed states and got complex business logic wrong.</p>
                <div className="callout"><p>AI does not replace design thinking. Clear rules, careful review and real feedback are what make AI output good enough to ship.</p></div>
              </Block>
            </div>
          </div>

          <div className="next-case">
            <Link className="back" href="/#work">← Back to all work</Link>
            <a className="btn primary" href="#contact">Talk to me about this project <span aria-hidden="true">→</span></a>
          </div>
        </div>

        <Contact id="contact" />
      </main>
      <dialog id="viewer" aria-label="Enlarged screenshot"><button type="button">Close ✕</button><img alt="" /></dialog>
    </>
  );
}
