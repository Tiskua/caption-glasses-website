import styles from "../styles/AccentBars.module.css";

interface AccentBarsProps {
  count?: number;
  className?: string;
}

export default function AccentBars({
  count = 3,
  className = "",
}: AccentBarsProps) {
  return (
    <div className={`${styles.container} ${className}`} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className={styles.bar} />
      ))}
    </div>
  );
}
