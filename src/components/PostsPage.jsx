import { useState } from 'react';
import { API_URL } from '../config';
import { useFetch } from '../hooks/useFetch';
import { PostDetails } from './PostDetails';
import { Accordion, AccordionItem } from './ui/Accordion';
import { Button } from './ui/Button';
import { ButtonGroup } from './ui/ButtonGroup';
import { Card } from './ui/Card';
import { ErrorMessage } from './ui/ErrorMessage';
import { SearchInput } from './ui/SearchInput';
import { Spinner } from './ui/Spinner';
import styles from './PostsPage.module.css';

const PAGE_SIZE = 5;

export function PostsPage() {
  const {
    data: fetchedPosts,
    loading,
    error,
    refetch,
  } = useFetch(`${API_URL}/posts?_limit=20`);

  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const [addedPosts, setAddedPosts] = useState([]);
  const [deletedIds, setDeletedIds] = useState([]);
  const [nextLocalId, setNextLocalId] = useState(1001);

  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [addError, setAddError] = useState(null);

  const [deletingIds, setDeletingIds] = useState([]);
  const [deleteErrors, setDeleteErrors] = useState({});

  const handleSearchChange = (newText) => {
    setSearch(newText);
    setPage(1);
  };

  const handleAddPost = async (event) => {
    event.preventDefault();
    const trimmedTitle = newTitle.trim();
    const trimmedBody = newBody.trim();
    if (!trimmedTitle || !trimmedBody || isAdding) {
      return;
    }

    setIsAdding(true);
    setAddError(null);

    try {
      const response = await fetch(`${API_URL}/posts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: trimmedTitle,
          body: trimmedBody,
          userId: 1,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error ${response.status}: Failed to add post`);
      }

      const created = await response.json();
      const localId = nextLocalId;

      const createdPost = {
        ...created,
        id: localId,
        title: trimmedTitle,
        body: trimmedBody,
        isNew: true,
      };

      setNextLocalId((current) => current + 1);
      setAddedPosts((current) => [createdPost, ...current]);
      setNewTitle('');
      setNewBody('');
      setPage(1);
    } catch (err) {
      setAddError(err.message || 'Failed to add post');
    } finally {
      setIsAdding(false);
    }
  };

  const handleDeletePost = async (postId) => {
    if (deletingIds.includes(postId)) {
      return;
    }

    setDeletingIds((current) => [...current, postId]);
    setDeleteErrors((current) => {
      const { [postId]: _removed, ...rest } = current;
      return rest;
    });

    try {
      const response = await fetch(`${API_URL}/posts/${postId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error(`HTTP error ${response.status}: Failed to delete post`);
      }

      setDeletedIds((current) => [...current, postId]);
    } catch (err) {
      setDeleteErrors((current) => ({
        ...current,
        [postId]: err.message || 'Failed to delete post',
      }));
    } finally {
      setDeletingIds((current) => current.filter((id) => id !== postId));
    }
  };

  const combinedPosts = [...addedPosts, ...(fetchedPosts || [])].filter(
    (post) => !deletedIds.includes(post.id)
  );

  const normalizedSearch = search.trim().toLowerCase();
  const filteredPosts = combinedPosts.filter((post) =>
    post.title.toLowerCase().includes(normalizedSearch)
  );

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const visiblePosts = filteredPosts.slice(startIndex, startIndex + PAGE_SIZE);

  const isAddDisabled = !newTitle.trim() || !newBody.trim() || isAdding;

  const paginationFooter =
    !loading && !error && filteredPosts.length > 0 ? (
      <div className={styles.pagination}>
        <span className={styles.pageText}>
          Page {safePage} of {totalPages}
        </span>
        <ButtonGroup size="sm" variant="secondary" ariaLabel="Posts pagination">
          <Button
            disabled={safePage <= 1}
            onClick={() => setPage(safePage - 1)}
          >
            Previous
          </Button>
          <Button
            disabled={safePage >= totalPages}
            onClick={() => setPage(safePage + 1)}
          >
            Next
          </Button>
        </ButtonGroup>
      </div>
    ) : null;

  return (
    <div className={styles.page}>
      <Card title="Create a New Post">
        <form className={styles.form} onSubmit={handleAddPost}>
          <SearchInput
            id="post-title-input"
            label="Post title"
            value={newTitle}
            onChange={setNewTitle}
            placeholder="Enter post title..."
          />

          <div className={styles.textareaField}>
            <label className={styles.label} htmlFor="post-body-input">
              Post text
            </label>
            <textarea
              id="post-body-input"
              className={styles.textarea}
              value={newBody}
              onChange={(event) => setNewBody(event.target.value)}
              placeholder="Write your post content..."
            />
          </div>

          {addError && <ErrorMessage message={addError} />}

          <div className={styles.formActions}>
            <Button type="submit" variant="primary" disabled={isAddDisabled}>
              {isAdding ? 'Adding...' : 'Add post'}
            </Button>
          </div>
        </form>
      </Card>

      <Card title="Posts Explorer" footer={paginationFooter}>
        <div className={styles.toolbar}>
          <div className={styles.searchWrap}>
            <SearchInput
              id="posts-search-input"
              label="Search posts by title"
              value={search}
              onChange={handleSearchChange}
              placeholder="Type to filter posts..."
            />
          </div>
          {!loading && !error && (
            <span className={styles.countInfo}>
              Showing {visiblePosts.length} of {filteredPosts.length} posts
            </span>
          )}
        </div>

        {loading && <Spinner label="Loading posts..." />}
        {error && <ErrorMessage message={error} onRetry={refetch} />}

        {!loading && !error && filteredPosts.length === 0 && (
          <p className={styles.empty}>No posts found</p>
        )}

        {!loading && !error && visiblePosts.length > 0 && (
          <Accordion
            key={`${safePage}-${normalizedSearch}-${visiblePosts
              .map((post) => post.id)
              .join('-')}`}
          >
            {visiblePosts.map((post) => {
              const isDeleting = deletingIds.includes(post.id);
              const postDeleteError = deleteErrors[post.id];

              return (
                <AccordionItem
                  key={post.id}
                  title={post.title}
                  badge={post.isNew ? 'new' : undefined}
                  actions={
                    <Button
                      variant="danger"
                      size="sm"
                      disabled={isDeleting}
                      onClick={() => handleDeletePost(post.id)}
                    >
                      {isDeleting ? 'Deleting...' : 'Delete'}
                    </Button>
                  }
                  error={
                    postDeleteError ? (
                      <ErrorMessage message={postDeleteError} />
                    ) : undefined
                  }
                >
                  <PostDetails post={post} />
                </AccordionItem>
              );
            })}
          </Accordion>
        )}
      </Card>
    </div>
  );
}
