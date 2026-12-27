import Link from 'next/link';
import PageHero from '@/components/site/PageHero';
import Reveal from '@/components/site/Reveal';
import PanelVisual from '@/components/site/PanelVisual';
import { PixelArrow } from '@/components/site/PixelMark';
import styles from './projects.module.css';

export const metadata = {
  title: 'Projects',
  description:
    'Explore Formmatic, Agent Ready, Job Applicator and more projects by Reuben Roy.',
  alternates: { canonical: '/projects' },
};

const FEATURED = [
  {
    title: 'Formmatic',
    tag: 'Browser automation',
    scene: 'lab',
    href: 'https://github.com/reuben-roy/formmatic',
    description:
      'Formmatic fills browser forms from local records and verified answers. The agent handles the questions that remain. In one synthetic benchmark, Qwen 4 passed 17 of 18 forms alone and all 18 with Formmatic.',
    meta: 'View repository ↗',
  },
  {
    title: 'Greatness',
    tag: 'Data app',
    scene: 'data',
    href: '/projects/greatness',
    description:
      'Define your own Self-Actualization metrics, upload your browsing data, and get a composite score for intentional attention. Compete on the public leaderboard.',
    meta: 'Composite score · Public leaderboard',
  },
  {
    title: 'YouTube Scholar',
    tag: 'Visualisation',
    scene: 'write',
    href: '/projects/youtube-scholar',
    description:
      'An interactive D3 audit of years of watch history: curiosity velocity, channel loyalty, subscriptions, comments, and the shape of a rabbit hole.',
    meta: 'D3 · Curiosity velocity · Channels',
  },
];

const PROJECTS = [
  {
    title: 'Agent Ready',
    description:
      'Set up repeatable repository checks, then introduce a deliberate mistake to see whether the checks catch it.',
    href: 'https://agent-ready.explosion.fun/',
    tag: 'Developer tools',
    external: true,
  },
  {
    title: 'Job Applicator',
    description:
      'A Mac app for Greenhouse and Ashby applications. Read how I measured model calls and fixed stalled batches.',
    href: '/blog/post/making-job-applicator-faster',
    tag: 'macOS',
  },
  {
    title: 'Job market skills dashboard',
    description:
      'Explore which skills appear in collected job postings and compare them with a résumé in your browser.',
    href: 'https://statistics.jobs.explosion.fun/',
    tag: 'Data',
    external: true,
  },
  {
    title: 'SF Fight Club',
    description:
      'Startup ideas compete in a replayable tournament. Follow the bracket and bet with play money.',
    href: 'https://github.com/reuben-roy/SF-Fight-Club',
    tag: 'Game demo',
    external: true,
  },
  {
    title: 'Hired Gun',
    description:
      'A dashboard for setting up a remote support task that someone else can start with a one-use code.',
    href: 'https://github.com/reuben-roy/hive-mind',
    tag: 'Remote support',
    external: true,
  },
  {
    title: 'Play the portfolio',
    description:
      'Walk through a pixel-art gallery of selected projects or jump straight to the work list.',
    href: 'https://reuben-roy.explosion.fun/',
    tag: 'Interactive site',
    external: true,
  },
  {
    title: 'Auto-Apply',
    description:
      'An earlier job application agent that uses confidence scores to decide when to hand a form back for review.',
    href: '/projects/auto-apply',
    tag: 'Case study',
  },
  {
    title: 'Auto-Explosion',
    description:
      'A personal portfolio and interactive tools hub for data-driven storytelling, with D3 and Three.js visualisations.',
    href: 'https://github.com/reuben-roy/Auto-Explosion',
    tag: 'Interactive site',
    external: true,
  },
  {
    title: 'Lofty',
    description:
      'A real-estate CRM demo with hybrid AI onboarding, FullCalendar scheduling, and a full Learning Hub.',
    href: 'https://github.com/reuben-roy/blistering-barnacles',
    tag: 'AI CRM',
    external: true,
  },
  {
    title: 'Job Answer App',
    description:
      'Draft tailored job-application answers from résumé context and writing rules with an OpenRouter-powered assistant.',
    href: 'https://answers.explosion.fun/',
    tag: 'AI tool',
    external: true,
  },
  {
    title: 'Kali',
    description:
      'A fitness platform concept that treats physical progression like version control, with a landing page and waitlist.',
    href: 'https://kali.aureole10.com/',
    tag: 'Fitness platform',
    external: true,
  },
  {
    title: 'Kali-Platform',
    description:
      'A React Native training app with progression paths, muscle-specific fatigue tracking, and local-first data.',
    href: 'https://github.com/reuben-roy/Kali-Platform',
    tag: 'Mobile app',
    external: true,
  },
  {
    title: 'Ranker',
    description:
      'A career exploration app that maps skills, interests, and traits against a job hierarchy to surface better-fit roles.',
    href: 'https://github.com/reuben-roy/Ranker',
    tag: 'Career tools',
    external: true,
  },
  {
    title: 'Who Got the Jobs?',
    description:
      'A decade of BLS employment data by sex, unpacking the claim that women accounted for 97.53% of the August 2026 net payroll gain.',
    href: '/projects/employment-by-sex',
    tag: 'Data story',
  },
  {
    title: 'GitHub Stars: Rise of DeepSeek Harness',
    description:
      'Star growth across coding harnesses, switchable projections, and current-star comparisons across 18 repositories.',
    href: '/projects/agent-star-growth',
    tag: 'Charts',
  },
  {
    title: 'Time Management Analysis',
    description:
      'A D3 dashboard over 31 days of screen time — focus fragmentation, distraction gravity, circadian rhythms, and the hidden YouTube habit.',
    href: '/projects/time-management',
    tag: 'Dashboard',
  },
  {
    title: 'Side-Track',
    description:
      'A lifting tracker for iOS with a random workout picker, muscle-specific fatigue tracking, local rankings, and Apple Health integration.',
    href: '/side-track',
    tag: 'iOS app',
  },
  {
    title: 'Clackinator',
    description:
      'A native macOS menu bar utility that plays satisfying mechanical keyboard sounds as you type.',
    href: 'https://github.com/reuben-roy/clackinator',
    tag: 'macOS',
    external: true,
  },
  {
    title: 'Window',
    description:
      'An Android app that watches your screen, scrapes visible UI text, and runs on-device Gemini Nano to summarise digital activity.',
    href: 'https://github.com/reuben-roy/window',
    tag: 'Android',
    external: true,
  },
  {
    title: 'Window Extension',
    description:
      'A Chrome extension paired with Window for Mac that negotiates scoped site access, manages focus breaks, and returns you to your saved work tab.',
    href: 'https://github.com/reuben-roy/window-extension',
    tag: 'Extension',
    external: true,
  },
  {
    title: 'Switch-Market',
    description:
      'A vanilla-JS shopping demo with D3 visualisations, real-time search, and CSV sales data, hosted on Firebase.',
    href: 'https://github.com/reuben-roy/Switch-Market',
    tag: 'Web',
    external: true,
  },
  {
    title: 'reuben-roy',
    description:
      'A self-maintaining GitHub profile — the contribution snake regenerates via Actions and an agent keeps the site, CV, and blog in sync.',
    href: 'https://github.com/reuben-roy/reuben-roy',
    tag: 'Automation',
    external: true,
  },
  {
    title: 'explosion.fun',
    description:
      'The repo behind this site: a Next.js publishing platform, data pipelines, and a static export that deploys anywhere.',
    href: 'https://github.com/reuben-roy/explosion.fun',
    tag: 'This site',
    external: true,
  },
];

export default function ProjectsPage() {
  return (
    <div className="ef-page-in">
      <PageHero
        eyebrow="Project index"
        title={
          <>
            Shipped, half-shipped,
            <br />
            and worth a look.
          </>
        }
        description="Small, sharp software and data toys. Some have a business case. Most have a question they were built to answer."
        meta={
          <>
            <span className="ef-tag">{FEATURED.length + PROJECTS.length} projects</span>
            <span className="ef-tag">Agents · data · native apps</span>
            <span className="ef-tag">Live sites and repositories</span>
          </>
        }
        actions={
          <a href="https://github.com/reuben-roy" target="_blank" rel="noopener noreferrer" className="ef-btn ef-btn--primary">
            GitHub profile <PixelArrow size={17} />
          </a>
        }
      />

      <section className="ef-section">
        <div className="ef-container">
          <Reveal>
            <p className="ef-eyebrow">Selected work</p>
            <h2 className="ef-h1">Three worth starting with.</h2>
          </Reveal>

          <div className={`${styles.featuredGrid} ef-mt-4`}>
            {FEATURED.map((project, index) => (
              <Reveal key={project.href} delay={index * 70}>
                <Link href={project.href} className={styles.featuredCard}>
                  <div className={styles.featuredVisual}>
                    <PanelVisual scene={project.scene} />
                  </div>
                  <div className={styles.featuredBody}>
                    <div className={styles.featuredTop}>
                      <span className="ef-tag">{project.tag}</span>
                      <PixelArrow size={17} />
                    </div>
                    <h3 className="ef-h2">{project.title}</h3>
                    <p className="ef-body">{project.description}</p>
                    <span className="ef-mono">{project.meta}</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="ef-section">
        <div className="ef-container">
          <div className="ef-between">
            <Reveal>
              <p className="ef-eyebrow">The drawer</p>
              <h2 className="ef-h1">Everything else.</h2>
            </Reveal>
            <p className="ef-small" style={{ maxWidth: '34ch' }}>
              Open-source experiments, older builds, and things kept around because they still
              do something useful.
            </p>
          </div>

          <div className={`${styles.projectGrid} ef-mt-4`}>
            {PROJECTS.map((project, index) => {
              const action = !project.external
                ? 'Open project'
                : new URL(project.href).hostname === 'github.com' ? 'View repository ↗' : 'Visit site ↗';
              const inner = (
                <>
                  <div className={styles.projectTop}>
                    <span className="ef-mono">{String(index + 1).padStart(2, '0')} / {project.tag}</span>
                    <PixelArrow size={16} />
                  </div>
                  <h3 className="ef-h3">{project.title}</h3>
                  <p className="ef-card__body">{project.description}</p>
                  <span className={styles.projectLink}>
                    {action}
                  </span>
                </>
              );

              return (
                <Reveal key={project.title} delay={(index % 3) * 50}>
                  {project.external ? (
                    <a href={project.href} target="_blank" rel="noopener noreferrer" className={styles.projectCard}>
                      {inner}
                    </a>
                  ) : (
                    <Link href={project.href} className={styles.projectCard}>
                      {inner}
                    </Link>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="ef-section ef-section--dark">
        <div className="ef-container ef-row" style={{ justifyContent: 'space-between' }}>
          <div>
            <p className="ef-eyebrow">Have a brief?</p>
            <h2 className="ef-h2" style={{ marginTop: '0.6rem' }}>
              I like problems with a sharp edge.
            </h2>
          </div>
          <a href="mailto:hello@explosion.fun" className="ef-btn ef-btn--invert">
            Start a conversation <PixelArrow size={17} />
          </a>
        </div>
      </section>
    </div>
  );
}
