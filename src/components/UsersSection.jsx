import { API_URL } from '../config';
import { useFetch } from '../hooks/useFetch';
import { ErrorMessage } from './ui/ErrorMessage';
import { Spinner } from './ui/Spinner';
import { UserCard } from './UserCard';
import styles from './UsersSection.module.css';

const HARDCODED_PARTIAL_USER = {
  id: 'hardcoded-no-address',
  name: 'Amina Tariq (Hard-coded Partial User)',
  email: 'amina.tariq@example.com',
};

export function UsersSection() {
  const { data: users, loading, error, refetch } = useFetch(`${API_URL}/users`);

  return (
    <section className={styles.section}>
      <div>
        <h2>Users Directory</h2>
        <p className={styles.subtitle}>
          Loaded from <code>/users</code> using optional chaining and fallbacks. Includes one
          hard-coded user without <code>address</code> or <code>company</code>.
        </p>
      </div>

      {loading && <Spinner label="Loading users..." />}
      {error && <ErrorMessage message={error} onRetry={refetch} />}

      {!loading && !error && (
        <div className={styles.grid}>
          <UserCard key={HARDCODED_PARTIAL_USER.id} user={HARDCODED_PARTIAL_USER} />
          {(users || []).map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </section>
  );
}
