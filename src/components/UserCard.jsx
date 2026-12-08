import { Card } from './ui/Card';
import styles from './UserCard.module.css';

export function UserCard({ user }) {
  const name = user?.name ?? 'Unknown user';
  const email = user?.email ?? 'Unknown email';
  const city = user?.address?.city ?? 'Unknown city';
  const company = user?.company?.name ?? 'Unknown company';
  const lat = user?.address?.geo?.lat ?? 'N/A';
  const lng = user?.address?.geo?.lng ?? 'N/A';

  const footer = (
    <span className={styles.fallbackBadge}>
      Geo: {lat}, {lng}
    </span>
  );

  return (
    <Card title={name} footer={footer}>
      <div className={styles.details}>
        <p className={styles.row}>
          <span className={styles.label}>Email:</span> {email}
        </p>
        <p className={styles.row}>
          <span className={styles.label}>City:</span> {city}
        </p>
        <p className={styles.row}>
          <span className={styles.label}>Company:</span> {company}
        </p>
      </div>
    </Card>
  );
}
