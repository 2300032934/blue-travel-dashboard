
import React from 'react';
import styles from './SummaryCard.module.css';

function SummaryCard({ title, value, subtitle }) {
  return (
    <div className={styles.card}>
      <p className={styles.title}>{title}</p>
      <h2 className={styles.value}>{value}</h2>
      <p className={styles.subtitle}>{subtitle}</p>
    </div>
  );
}

export default SummaryCard;
