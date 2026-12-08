import { useState } from 'react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { ErrorMessage } from './ui/ErrorMessage';
import { SearchInput } from './ui/SearchInput';
import { Spinner } from './ui/Spinner';
import styles from './UIShowcase.module.css';

export function UIShowcase() {
  const [sampleText, setSampleText] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  return (
    <div className={styles.grid}>
      <Card
        title="Button Variants & Sizes"
        footer={
          <span>
            Rendered using reusable <code>Card</code> with a <code>footer</code> slot.
          </span>
        }
      >
        <div className={styles.grid}>
          <div className={styles.row}>
            <span className={styles.groupLabel}>Medium (md)</span>
            <Button variant="primary" size="md">
              Primary MD
            </Button>
            <Button variant="secondary" size="md">
              Secondary MD
            </Button>
            <Button variant="danger" size="md">
              Danger MD
            </Button>
          </div>

          <div className={styles.row}>
            <span className={styles.groupLabel}>Small (sm)</span>
            <Button variant="primary" size="sm">
              Primary SM
            </Button>
            <Button variant="secondary" size="sm">
              Secondary SM
            </Button>
            <Button variant="danger" size="sm">
              Danger SM
            </Button>
          </div>
        </div>
      </Card>

      <Card title="Feedback & Input Components">
        <div className={styles.grid}>
          <Spinner label="Loading preview..." />
          <ErrorMessage
            message={`Sample error alert (retried ${retryCount} times)`}
            onRetry={() => setRetryCount((current) => current + 1)}
          />
          <SearchInput
            id="showcase-search"
            label="Reusable SearchInput"
            value={sampleText}
            onChange={setSampleText}
            placeholder="Controlled from parent state..."
          />
        </div>
      </Card>
    </div>
  );
}
