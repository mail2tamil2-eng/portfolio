import Link from 'next/link';
import Nav from '../../../components/Nav';
import Contact from '../../../components/Contact';

export const metadata = {
  title: 'AXle Korp case study — Tamilarasan M',
  description: 'How Tamilarasan M, sole designer, replaced a rigid Moodle-based LMS with an AI-native learning platform, designed code-first across web and mobile.',
  openGraph: {
    title: 'AXle Korp: from Moodle to an AI-native LMS',
    description: 'Case study by Tamilarasan M. Sole designer, 8 modules and 4 role-based dashboards, web and mobile. Designed code-first with Claude Code and Codex.',
    url: '/work/axle-korp/',
    siteName: 'Tamilarasan M',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AXle Korp: from Moodle to an AI-native LMS',
    description: 'Case study by Tamilarasan M. Sole designer, 8 modules and 4 role-based dashboards, web and mobile. Designed code-first with Claude Code and Codex.',
  },
};

const TOC = [
  ['problem', 'Problem'], ['product', 'The product'], ['process', 'How I worked'], ['roles', 'Role dashboards'],
  ['ai', 'Designing AI features'], ['impact', 'Impact'], ['ai-changed', 'What AI changed'], ['decisions', 'Key decisions'], ['mobile', 'Mobile'],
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
  ['Dashboard and reports on one page', 'I merged widgets and reports into one page, so admins don’t switch between screens.', 'The page is now dense. Next, I would add filters and collapsible sections, so admins see the summary first and open details only when needed.', 'Admins saw summary widgets on the dashboard, then opened a separate report page to see the full data.'],
];

const PHONES = [
  ['mobile-sign-in.png', 'Sign-in', 'AXle Korp mobile sign-in screen'],
  ['mobile-home-list.png', 'Home · list', 'Mobile home with completion, hours, level and a course list'],
  ['mobile-home-grid.png', 'Home · grid', 'Mobile home with courses as grid cards'],
  ['mobile-my-courses.png', 'My Courses', 'Mobile My Courses with search, category filters and course cards'],
];

// Impact cards: [big number, what it means].
const IMPACT = [
  ['33', 'client companies now use AXle Korp instead of Moodle'],
  ['2 screens → 1', 'Admins see summaries and full reports in one place'],
  ['1 + 6', '1 designer and 6 developers built the full platform'],
  ['~1 month', 'to design and ship each module'],
];

// What I designed: [group, items, highlight with accent colour?]
const DESIGNED = [
  ['AI modules', ['AI Role-play', 'AI Quiz Generation', 'AI Course Creation', 'AI SCORM Creation'], true],
  ['Platform modules', ['Survey Management', 'Training Request Management', 'Competency', 'E-commerce']],
  ['Role-based dashboards', ['Admin', 'Reporting Manager', 'Trainer', 'Learner']],
];

// What AI changed: [title, text].
const AI_CHANGED = [
  ['AI in the product', 'I designed 4 AI modules: role-play practice, quiz generation, course creation and SCORM creation. They help admins and trainers create learning content much faster.'],
  ['AI in my process', 'Our team built parts of the LMS with Claude Code and GPT. For some screens we skipped Figma and went straight to working prototypes. This made feedback with developers much faster.'],
  ['What didn’t work', 'AI often ignored the design system, missed states and got complex business logic wrong.'],
  ['Where AI stays out', 'Final design decisions, accessibility checks and client branding stay with me. AI speeds up the work, but I own the quality.'],
];

// What I learned: short points, shown at the end of "What AI changed".
const LEARNED = [
  'AI made me much faster at turning requirements into working screens.',
  'AI changes the how, not the why. It does not replace design thinking.',
  'Clear rules, careful review and real feedback make AI output good enough to ship.',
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
              <div><p className="label">Scope</p><p>8 modules and 4 role-based dashboards<br />Web and mobile</p></div>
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
                <p>As the sole designer, I designed 8 modules and 4 role-based dashboards across both apps.</p>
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
                  {IMPACT.map(([b, s]) => <div key={b} className="fact"><b>{b}</b><span>{s}</span></div>)}
                </div>
                <p className="note">Time per module is approximate.</p>

                <div className="designed">
                  <h3>What I designed</h3>
                  {DESIGNED.map(([group, items, accent]) => (
                    <div key={group} className={accent ? 'designed-group accent' : 'designed-group'}>
                      <p className="label">{group}</p>
                      <div className="chips">{items.map(i => <span key={i}>{i}</span>)}</div>
                    </div>
                  ))}
                </div>
              </Block>

              <Block id="ai-changed" n="07" label="What AI changed" title="Where AI helped, and where it didn’t.">
                <div className="ai-changed">
                  {AI_CHANGED.map(([t, d]) => <article key={t}><h3>{t}</h3><p>{d}</p></article>)}
                </div>
                <div className="learned">
                  <p className="label">What I learned</p>
                  <ul>{LEARNED.map(l => <li key={l}>{l}</li>)}</ul>
                </div>
              </Block>

              <Block id="decisions" n="08" label="Key decisions" title="Four choices that shaped the work.">
                <div className="decisions">
                  {DECISIONS.map(([t, why, trade, before], i) => (
                    <article key={t} className="decision">
                      <div>
                        <p className="label">Decision 0{i + 1}</p><h3>{t}</h3>
                        {before && <p className="before"><b>Before:</b> {before}</p>}
                        <p>{before && <b>Decision: </b>}{why}</p>
                      </div>
                      <div className="trade"><p className="label">Trade-off</p><p>{trade}</p></div>
                    </article>
                  ))}
                </div>
              </Block>

              <Block id="mobile" n="09" label="Mobile" title="Learning, within reach.">
                <p>I designed the mobile app across all features: sign-in, a home with progress at a glance, and course discovery in list and grid views with search and filters.</p>
                <div className="gallery phones">{PHONES.map(([f, t, a]) => <Shot key={f} file={f} title={t} alt={a} />)}</div>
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
