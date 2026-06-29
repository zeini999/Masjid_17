import { Link } from 'react-router-dom';
import styles from './RightSidebarCTA.module.css';

function RightSidebarCTA({ text, link }) {
  return (
    <div className={styles.container}>
      <Link to={link} className={styles.button}>{text}</Link>
    </div>
  );
}

export default RightSidebarCTA;