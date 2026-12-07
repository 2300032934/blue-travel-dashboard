
import React from 'react';
import styles from './Header.module.css';

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.breadcrumb}>
        <span>Operations</span>
        <span>/</span>
        <strong>Overview</strong>
      </div>

      <div className={styles.admin}>
        Admin
      </div>
    </header>
  );
}

export default Header;
