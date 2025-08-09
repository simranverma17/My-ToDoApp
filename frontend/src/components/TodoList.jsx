import React, { useEffect, useState } from 'react';
import TodoItem from './TodoItem';
import styles from '../styles/TodoList.module.css';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';

export default function TodoList() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchTodos = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/todos`);
      const data = await res.json();
      setTodos(data);
    } catch (err) {
      console.error(err);
    } finally { setLoading(false); }
  };

  useEffect(()=>{ fetchTodos(); }, []);

  const addTodo = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    try {
      const res = await fetch(`${API_BASE}/api/todos`, {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ text })
      });
      const newTodo = await res.json();
      setTodos(prev => [newTodo, ...prev]);
      setText('');
    } catch (err) { console.error(err); }
  };

  const toggleTodo = async (id) => {
    try {
      const res = await fetch(`${API_BASE}/api/todos/${id}/toggle`, { method: 'PUT' });
      const updated = await res.json();
      setTodos(prev => prev.map(t => t.id === id ? updated : t));
    } catch (err) { console.error(err); }
  };

  const deleteTodo = async (id) => {
    try {
      await fetch(`${API_BASE}/api/todos/${id}`, { method: 'DELETE' });
      setTodos(prev => prev.filter(t => t.id !== id));
    } catch (err) { console.error(err); }
  };

  return (
    <div className={styles.container}>
      <form className={styles.form} onSubmit={addTodo}>
        <input
          className={styles.input}
          placeholder="Add a new todo..."
          value={text}
          onChange={(e)=>setText(e.target.value)}
        />
        <button className={styles.addBtn} type="submit">Add</button>
      </form>

      {loading ? <div className={styles.loading}>Loading...</div> :
        todos.length === 0 ? <div className={styles.empty}>No todos yet — add one above ✨</div> :
        <ul className={styles.list}>
          {todos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={() => toggleTodo(todo.id)}
              onDelete={() => deleteTodo(todo.id)}
            />
          ))}
        </ul>
      }
    </div>
  );
}
