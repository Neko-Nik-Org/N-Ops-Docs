import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import {ArrowRight} from 'lucide-react';
import {FLOW} from '@site/src/data/home';
import SectionHeader from './SectionHeader';
import styles from './home.module.css';

export default function Flow(): ReactNode {
  return (
    <section className={styles.section}>
      <div className="container">
        <SectionHeader
          index="03"
          label="How it works"
          title="Five steps."
          accent="Every single request."
          lead="The path a request takes explains most of N-Ops: who may do what, why some things wait, and where to look afterwards."
        />
        <div className={styles.flow}>
          <div className={styles.flowRail} aria-hidden="true">
            <span className={styles.flowPacket} />
          </div>
          <ol className={styles.flowSteps}>
            {FLOW.map((s, i) => (
              <li key={s.title} className={styles.flowStep} style={{['--i' as string]: i}}>
                <span className={styles.flowNode}>{i + 1}</span>
                <Heading as="h3" className={styles.flowTitle}>
                  {s.title}
                </Heading>
                <p className={styles.flowText}>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className={styles.flowLinks}>
          <Link className={clsx(styles.btn, styles.btnGhost)} to="/get-started/concepts/architecture">
            Read the architecture overview <ArrowRight size={17} />
          </Link>
          <Link className={styles.textLink} to="/security">
            How each step is secured <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
