import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {ArrowRight, ArrowUpRight} from 'lucide-react';
import Icon from '@site/src/components/Icon';
import {HELP, LINKS} from '@site/src/data/home';
import SectionHeader from './SectionHeader';
import styles from './home.module.css';

export function Help(): ReactNode {
  return (
    <section className={clsx(styles.section, styles.sectionTint)}>
      <div className="container">
        <SectionHeader
          index="04"
          label="Help & community"
          title="Need a hand?"
          accent="We build in the open."
        />
        <div className={styles.help}>
          {HELP.map((h) => (
            <Link key={h.title} href={h.href} className={clsx(styles.card, styles.helpCard)}>
              <span className={styles.iconTile}>
                <Icon name={h.icon} />
              </span>
              <Heading as="h3" className={styles.cardTitle}>
                {h.title}
              </Heading>
              <p className={styles.cardText}>{h.text}</p>
              <span className={styles.helpCta}>
                {h.cta} <ArrowUpRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Closing(): ReactNode {
  const logo = useBaseUrl('/img/logo.svg');
  return (
    <section className={styles.closingWrap}>
      <div className="container">
        <div className={styles.closing}>
          <div className={styles.closingGlow} aria-hidden="true" />
          <img className={styles.closingLogo} src={logo} alt="" width={72} height={72} />
          <Heading as="h2" className={styles.closingTitle}>
            Take back control.
          </Heading>
          <p className={styles.closingText}>
            Start with the quickstart, connect your first server, then bring your team in. Free,
            open source and yours to run.
          </p>
          <div className={styles.closingActions}>
            <Link className={clsx(styles.btn, styles.btnPrimary)} to="/get-started/quickstart">
              Start the quickstart <ArrowRight size={18} />
            </Link>
            <Link className={clsx(styles.btn, styles.btnOnDark)} href="https://github.com/Neko-Nik-Org">
              <Icon name="github" size={18} /> Star on GitHub
            </Link>
          </div>
          <p className={styles.closingCredit}>
            Built by <Link href={LINKS.nekonik}>Neko Nik</Link>, powered by{' '}
            <Link href={LINKS.yspl}>YSPL</Link>.
          </p>
        </div>
      </div>
    </section>
  );
}
