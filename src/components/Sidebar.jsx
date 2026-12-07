
import React from 'react';
import styles from './Sidebar.module.css';

function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <img
          src="/brand/logo.svg"
          alt="Blue Travel Agency"
          className={styles.logo}
        />
        <span>BLUE TRAVEL</span>
      </div>

      <nav className={styles.navigation}>
        <a href="#overview" className={styles.active}>
          Overview
        </a>

        <a href="#bookings" className={styles.link}>
          Bookings
        </a>
      </nav>
    </aside>
  );
}

export default Sidebar;
