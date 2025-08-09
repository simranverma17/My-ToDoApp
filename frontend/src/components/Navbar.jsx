import React from 'react';
import { NavLink } from 'react-router-dom';
import styles from '../styles/Navbar.module.css';

export default function Navbar() {
  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>✨ My Todos</div>
      <ul className={styles.links}>
        <li><NavLink to="/" className={({isActive})=> isActive? styles.active : ''}>Home</NavLink></li>
        <li><NavLink to="/about" className={({isActive})=> isActive? styles.active : ''}>About</NavLink></li>
      </ul>
    </nav>
  );
}
