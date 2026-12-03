import {useEffect, useState, type ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {ArrowRight, Search, Check} from 'lucide-react';
import {HERO, TRACE, type TraceLine} from '@site/src/data/home';
import styles from './home.module.css';

const STEP_MS = 620; // keep in sync with --trace-step in home.module.css
const HOLD_MS = 5200;

function useModifierKey(): string {
  const [key, setKey] = useState('Ctrl');
  useEffect(() => {
    const platform =
      // @ts-expect-error userAgentData is not in every TS lib yet
      navigator.userAgentData?.platform ?? navigator.platform ?? '';
    if (/mac|iphone|ipad/i.test(platform)) setKey('⌘');
  }, []);
  return key;
}

/** Open the navbar's Algolia DocSearch window. */
function openSearch() {
  document.querySelector<HTMLButtonElement>('.DocSearch-Button')?.click();
}

function time(i: number): string {
  const s = 7 + i * 3;
  return `14:02:${String(s).padStart(2, '0')}`;
}

function Line({line, i}: {line: TraceLine; i: number}): ReactNode {
  return (
    <li className={styles.traceLine} style={{['--i' as string]: i}}>
      <span className={styles.traceTime}>{time(i)}</span>
      <span className={clsx(styles.traceWho, styles[`who_${line.who}`])}>{line.who}</span>
      <span className={styles.traceStep}>{line.step}</span>
      <span className={clsx(styles.traceText, line.tone && styles[`tone_${line.tone}`])}>
        {line.text}
      </span>
      {line.meta && <span className={styles.traceMeta}>{line.meta}</span>}
    </li>
  );
}

function Trace(): ReactNode {
  const logo = useBaseUrl('/img/logo.svg');
  // Remount the list every cycle so the CSS animation plays again.
  const [cycle, setCycle] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = window.setInterval(
      () => setCycle((c) => c + 1),
      TRACE.length * STEP_MS + HOLD_MS,
    );
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className={styles.traceWrap}>
      <div className={styles.traceGlow} aria-hidden="true" />
      <figure className={styles.trace} aria-label="Example: one request moving through N-Ops">
        <div className={styles.traceBar}>
          <img src={logo} alt="" width={18} height={18} />
          <span className={styles.traceTitle}>request trace</span>
          <span className={styles.traceChip}>prod · web-03</span>
          <span className={styles.traceLive}>
            <i /> live
          </span>
        </div>
        <ol key={cycle} className={styles.traceBody}>
          {TRACE.map((line, i) => (
            <Line key={line.step} line={line} i={i} />
          ))}
          <li
            className={clsx(styles.traceLine, styles.tracePrompt)}
            style={{['--i' as string]: TRACE.length}}
            aria-hidden="true">
            <span className={styles.traceTime}>{time(TRACE.length)}</span>
            <span className={styles.traceCaret} />
          </li>
        </ol>
        <figcaption className={styles.traceFoot}>
          <span>Every request takes these five steps.</span>
          <Link to="/get-started/concepts/architecture">
            How a request flows <ArrowRight size={14} />
          </Link>
        </figcaption>
      </figure>
    </div>
  );
}

export default function Hero(): ReactNode {
  const mod = useModifierKey();
  return (
    <header className={styles.hero}>
      <div className={styles.heroGrid} aria-hidden="true" />
      <div className={clsx('container', styles.heroInner)}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowDot} />
            {HERO.eyebrow}
          </p>
          <Heading as="h1" className={styles.heroTitle}>
            {HERO.titleTop}
            <span className={styles.heroAccent}>{HERO.titleAccent}</span>
          </Heading>
          <p className={styles.heroLead}>{HERO.lead}</p>

          <div className={styles.heroActions}>
            <Link className={clsx(styles.btn, styles.btnPrimary)} to="/get-started/quickstart">
              Start the quickstart <ArrowRight size={18} />
            </Link>
            <Link className={clsx(styles.btn, styles.btnGhost)} to="/self-hosting">
              Self-host N-Ops
            </Link>
          </div>

          <button type="button" className={styles.searchTrigger} onClick={openSearch}>
            <Search size={17} aria-hidden="true" />
            <span>Search the docs…</span>
            <kbd>{mod}</kbd>
            <kbd>K</kbd>
          </button>

          <ul className={styles.badges}>
            {HERO.badges.map((b) => (
              <li key={b}>
                <Check size={14} aria-hidden="true" /> {b}
              </li>
            ))}
          </ul>
        </div>

        <Trace />
      </div>
    </header>
  );
}
