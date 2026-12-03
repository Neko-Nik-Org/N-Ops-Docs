import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import {ArrowRight} from 'lucide-react';
import Icon from '@site/src/components/Icon';
import {MODULES} from '@site/src/data/home';
import SectionHeader from './SectionHeader';
import styles from './home.module.css';

export default function Modules(): ReactNode {
  return (
    <section className={clsx(styles.section, styles.sectionTint)}>
      <div className="container">
        <SectionHeader
          index="02"
          label="Module guides"
          title="Nine modules."
          accent="One control plane."
          lead="Each module has its own guide. Start with the one your team needs today; they all share the same roles, tags and audit log."
        />
        <div className={styles.modules}>
          {MODULES.map((m, i) => (
            <Link key={m.to} to={m.to} className={clsx(styles.card, styles.module)}>
              <div className={styles.moduleHead}>
                <span className={styles.iconTile}>
                  <Icon name={m.icon} />
                </span>
                <span className={styles.moduleIndex}>M{String(i + 1).padStart(2, '0')}</span>
                {m.planned && <span className={styles.planned}>planned</span>}
              </div>
              <Heading as="h3" className={styles.cardTitle}>
                {m.title}
              </Heading>
              <p className={styles.moduleTagline}>{m.tagline}</p>
              <ul className={styles.featureList}>
                {m.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <span className={styles.moduleMore}>
                Read the guide <ArrowRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
