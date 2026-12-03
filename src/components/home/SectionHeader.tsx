import type {ReactNode} from 'react';
import Heading from '@theme/Heading';
import styles from './home.module.css';

type Props = {
  index: string;
  label: string;
  title: string;
  accent: string;
  lead?: ReactNode;
  id?: string;
};

/** "01 · Label" eyebrow, a two-line title, and an optional lead on the right. */
export default function SectionHeader({index, label, title, accent, lead, id}: Props): ReactNode {
  return (
    <div className={styles.sectionHeader}>
      <div>
        <p className={styles.kicker}>
          <span className={styles.kickerIndex}>{index}</span>
          <span className={styles.kickerDot}>·</span>
          {label}
        </p>
        <Heading as="h2" id={id} className={styles.sectionTitle}>
          {title}
          <span className={styles.sectionAccent}>{accent}</span>
        </Heading>
      </div>
      {lead && <p className={styles.sectionLead}>{lead}</p>}
    </div>
  );
}
