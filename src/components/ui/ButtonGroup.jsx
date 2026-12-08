import { Children, cloneElement, isValidElement } from 'react';
import styles from './ButtonGroup.module.css';

export function ButtonGroup({ size, variant, children, ariaLabel }) {
  return (
    <div className={styles.group} role="group" aria-label={ariaLabel}>
      {Children.map(children, (child) => {
        if (!isValidElement(child)) {
          return child;
        }
        const injectedProps = {};
        if (size !== undefined) {
          injectedProps.size = size;
        }
        if (variant !== undefined) {
          injectedProps.variant = variant;
        }
        return cloneElement(child, injectedProps);
      })}
    </div>
  );
}
