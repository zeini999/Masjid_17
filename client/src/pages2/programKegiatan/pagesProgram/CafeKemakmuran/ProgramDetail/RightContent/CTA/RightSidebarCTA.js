import React from 'react';
import styles from './RightSidebarCTA.module.css';

function RightSidebarCTA({ text, link }) {
  return (
    <div className={styles.container}>
      <a href={link} className={styles.button}>
        {text}
      </a>
    </div>
  );
}

export default RightSidebarCTA;