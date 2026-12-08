import { useState } from 'react';
import { PostsPage } from './components/PostsPage';
import { TaskManager } from './components/TaskManager';
import { UIShowcase } from './components/UIShowcase';
import { UsersSection } from './components/UsersSection';
import { Button } from './components/ui/Button';
import styles from './App.module.css';

const TABS = [
  { id: 'posts', label: 'Posts Explorer' },
  { id: 'users', label: 'Users' },
  { id: 'tasks', label: 'Task Manager' },
  { id: 'ui', label: 'UI Components' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('posts');

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div>
            <h1 className={styles.brandTitle}>Lab 12: Post Explorer</h1>
            <p className={styles.brandSubtitle}>
              CS-301L &middot; State, Reusable Components &amp; External API
            </p>
          </div>

          <nav className={styles.nav} aria-label="Main sections">
            {TABS.map((tab) => (
              <Button
                key={tab.id}
                size="sm"
                variant={activeTab === tab.id ? 'primary' : 'secondary'}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </Button>
            ))}
          </nav>
        </div>
      </header>

      <main className={styles.main}>
        {activeTab === 'posts' && <PostsPage />}
        {activeTab === 'users' && <UsersSection />}
        {activeTab === 'tasks' && <TaskManager />}
        {activeTab === 'ui' && <UIShowcase />}
      </main>
    </div>
  );
}
