import { Children, isValidElement, useState } from 'react';
import { AccordionItem } from './AccordionItem';
import styles from './Accordion.module.css';

export { AccordionItem };

export function Accordion({ children }) {
  const [openIndex, setOpenIndex] = useState(null);
  const items = Children.toArray(children).filter(isValidElement);

  const handleToggle = (index) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <div className={styles.accordion}>
      {items.map((child, index) => {
        const isOpen = openIndex === index;
        const { title, badge, actions, error } = child.props;
        const itemKey = child.key ?? `${title}-${index}`;

        return (
          <div key={itemKey} className={styles.item}>
            <div className={styles.headerRow}>
              <button
                type="button"
                className={styles.trigger}
                aria-expanded={isOpen}
                onClick={() => handleToggle(index)}
              >
                <span className={styles.titleGroup}>
                  <span>{title}</span>
                  {badge && <span className={styles.badge}>{badge}</span>}
                </span>
                <span className={styles.chevron} aria-hidden="true">
                  {isOpen ? '▲' : '▼'}
                </span>
              </button>
              {actions && <div className={styles.actions}>{actions}</div>}
            </div>
            {error && <div className={styles.errorBox}>{error}</div>}
            {isOpen && <div className={styles.panel}>{child}</div>}
          </div>
        );
      })}
    </div>
  );
}
