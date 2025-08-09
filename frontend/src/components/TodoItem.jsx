import React from 'react';
import styles from '../styles/TodoItem.module.css';

export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={styles.item}>
      <div
        className={styles.left}
        onClick={onToggle}
        role="button"
        tabIndex={0}
      >
        <div className={todo.completed ? styles.checkActive : styles.check} />
        <div className={todo.completed ? styles.textDone : styles.text}>
          {todo.text}
        </div>
      </div>
      <div className={styles.right}>
        <button className={styles.delete} onClick={onDelete}>Delete</button>
      </div>
    </li>
  );
}
