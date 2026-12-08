import { useState } from 'react';
import { Button } from './ui/Button';
import { ButtonGroup } from './ui/ButtonGroup';
import { Card } from './ui/Card';
import { SearchInput } from './ui/SearchInput';
import styles from './TaskManager.module.css';

const INITIAL_TASKS = [
  { id: 1, text: 'Review React state immutability', done: true },
  { id: 2, text: 'Build reusable UI components', done: false },
  { id: 3, text: 'Connect Posts Explorer to JSONPlaceholder', done: false },
];

const FILTERS = ['all', 'active', 'done'];

export function TaskManager() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [nextId, setNextId] = useState(4);
  const [text, setText] = useState('');
  const [filter, setFilter] = useState('all');

  const handleAdd = (event) => {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) {
      return;
    }

    const newTask = {
      id: nextId,
      text: trimmed,
      done: false,
    };

    setTasks((current) => [...current, newTask]);
    setNextId((current) => current + 1);
    setText('');
  };

  const handleToggle = (taskId) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === taskId ? { ...task, done: !task.done } : task
      )
    );
  };

  const handleDelete = (taskId) => {
    setTasks((current) => current.filter((task) => task.id !== taskId));
  };

  const handleClearCompleted = () => {
    setTasks((current) => current.filter((task) => !task.done));
  };

  const visibleTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.done;
    if (filter === 'done') return task.done;
    return true;
  });

  const remainingCount = tasks.filter((task) => !task.done).length;
  const completedCount = tasks.filter((task) => task.done).length;

  const footerContent = (
    <div className={styles.footerRow}>
      <div className={styles.counters}>
        <span>{remainingCount} tasks remaining</span>
        <span>{completedCount} completed</span>
      </div>
      <Button
        variant="secondary"
        size="sm"
        disabled={completedCount === 0}
        onClick={handleClearCompleted}
      >
        Clear completed
      </Button>
    </div>
  );

  return (
    <Card title="Task Manager (Local State)" footer={footerContent}>
      <form className={styles.form} onSubmit={handleAdd}>
        <SearchInput
          id="new-task-input"
          label="New task"
          value={text}
          onChange={setText}
          placeholder="Add a new task..."
        />
        <Button type="submit" variant="primary" size="md">
          Add
        </Button>
      </form>

      <div className={styles.controls}>
        <ButtonGroup size="sm" ariaLabel="Filter tasks">
          {FILTERS.map((option) => (
            <Button
              key={option}
              variant={filter === option ? 'primary' : 'secondary'}
              onClick={() => setFilter(option)}
            >
              {option.charAt(0).toUpperCase() + option.slice(1)}
            </Button>
          ))}
        </ButtonGroup>
      </div>

      {visibleTasks.length === 0 ? (
        <p className={styles.empty}>No tasks to show</p>
      ) : (
        <ul className={styles.list}>
          {visibleTasks.map((task) => (
            <li key={task.id} className={styles.item}>
              <label className={styles.taskLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={task.done}
                  onChange={() => handleToggle(task.id)}
                />
                <span className={task.done ? styles.doneText : ''}>
                  {task.text}
                </span>
              </label>
              <Button
                variant="danger"
                size="sm"
                onClick={() => handleDelete(task.id)}
              >
                Delete
              </Button>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
