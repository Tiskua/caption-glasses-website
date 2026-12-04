import styles from "./CornerMarkers.module.css";

export default function CornerMarkers() {
  return (
    <div className={styles.markers} aria-hidden="true">
      <span className={styles.topLeft}>+</span>
      <span className={styles.topRight}>+</span>
      <span className={styles.bottomLeft}>+</span>
      <span className={styles.bottomRight}>+</span>
    </div>
  );
}
