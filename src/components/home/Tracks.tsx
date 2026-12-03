import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import {ArrowRight, ArrowUpRight} from 'lucide-react';
import Icon from '@site/src/components/Icon';
import {SECTIONS, START_STEPS, type SectionCard} from '@site/src/data/home';
import SectionHeader from './SectionHeader';
import styles from './home.module.css';

function StartCard(): ReactNode {
  return (
    <div className={clsx(styles.card, styles.startCard)}>
      <div className={styles.cardTop}>
        <span className={clsx(styles.iconTile, styles.iconTileStrong)}>
          <Icon name="rocket" size={22} />
        </span>
        <span className={styles.path}>/get-started</span>
      </div>
      <Heading as="h3" className={styles.startTitle}>
        New to N-Ops? <span>Start here.</span>
      </Heading>
      <p className={styles.cardText}>
        Four short reads take you from “what is this?” to a running control plane with your first
        server connected.
      </p>
      <ol className={styles.steps}>
        {START_STEPS.map((s, i) => (
          <li key={s.to}>
            <Link to={s.to} className={styles.step}>
              <span className={styles.stepNum}>{String(i + 1).padStart(2, '0')}</span>
              <span className={styles.stepLabel}>{s.label}</span>
              <span className={styles.stepTime}>{s.time}</span>
              <ArrowRight size={16} className={styles.stepArrow} />
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}

function TrackCard({card, wide}: {card: SectionCard; wide?: boolean}): ReactNode {
  return (
    <div className={clsx(styles.card, styles.trackCard, wide && styles.trackWide)}>
      <Link to={card.to} className={styles.stretched} aria-label={card.title} />
      <div className={styles.cardTop}>
        <span className={styles.iconTile}>
          <Icon name={card.icon} />
        </span>
        <span className={styles.path}>{card.to}</span>
      </div>
      <Heading as="h3" className={styles.cardTitle}>
        {card.title}
        <ArrowUpRight size={18} className={styles.cardArrow} aria-hidden="true" />
      </Heading>
      <p className={styles.cardText}>{card.description}</p>
      {card.links && (
        <ul className={styles.chips}>
          {card.links.map((l) => (
            <li key={l.to}>
              <Link to={l.to} className={styles.chipLink}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Tracks(): ReactNode {
  const [guides, ...rest] = SECTIONS;
  return (
    <section className={styles.section}>
      <div className="container">
        <SectionHeader
          index="01"
          label="Find your way"
          title="Eight sections."
          accent="One menu each."
          lead="Every part of N-Ops has its own section with its own sidebar, so you only see what you came for. Or press the search box and type."
        />
        <div className={styles.bento}>
          <StartCard />
          <TrackCard card={guides} wide />
          {rest.map((card) => (
            <TrackCard key={card.id} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}
