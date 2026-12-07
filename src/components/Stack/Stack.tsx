import { useLocale } from '../../hooks/useLocale';
import { localise } from '../../i18n/localise';
import { STACK_GROUPS } from '../../i18n/translations';
import { Reveal } from '../Reveal';
import styles from './Stack.module.scss';

export default function Stack() {
  const { locale, t } = useLocale();

  return (
    <section id="stack">
      <div className={styles.wrap}>
        <Reveal>
          <div className={styles.sectionHeader}>
            <h2>
              <span className={`${styles.sectionNumber} mono`}>03</span>
              {t.sections.stack}
            </h2>
            <span className={`${styles.sectionLabel} mono`}>// stack</span>
          </div>
        </Reveal>

        <Reveal as="div" delay={1} className={styles.stackgrid}>
          {STACK_GROUPS.map((group, i) => (
            <div className={styles.cell} key={i}>
              <h4 className="mono">{localise(group.heading, locale)}</h4>
              <ul>
                {group.items.map((skill) => {
                  const label = localise(skill, locale);
                  return <li key={label} className={styles.cellItem}>{label}</li>;
                })}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
