import { API_URL } from '../config';
import { useFetch } from '../hooks/useFetch';
import { ErrorMessage } from './ui/ErrorMessage';
import { Spinner } from './ui/Spinner';
import styles from './PostDetails.module.css';

export function PostDetails({ post }) {
  const {
    data: comments,
    loading,
    error,
    refetch,
  } = useFetch(`${API_URL}/posts/${post.id}/comments`);

  return (
    <div className={styles.container}>
      <p className={styles.body}>{post.body}</p>

      <div className={styles.commentsSection}>
        <h4 className={styles.commentsHeading}>Comments</h4>

        {loading && <Spinner label="Loading comments..." />}
        {error && <ErrorMessage message={error} onRetry={refetch} />}

        {!loading && !error && comments && comments.length === 0 && (
          <p className={styles.empty}>No comments found for this post.</p>
        )}

        {!loading && !error && comments && comments.length > 0 && (
          <ul className={styles.commentList}>
            {comments.map((comment) => (
              <li key={comment.id} className={styles.commentItem}>
                <div className={styles.commentName}>{comment.name}</div>
                <div className={styles.commentEmail}>{comment.email}</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
