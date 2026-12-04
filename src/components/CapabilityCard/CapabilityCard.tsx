import styles from "./CapabilityCard.module.css";

interface CapabilityCardProps {
  number: number;
  symbol: string;
  title: string;
  description: string;
}

export default function CapabilityCard({
  number,
  symbol,
  title,
  description,
}: CapabilityCardProps) {
  return (
    <article className={styles.card}>
      <span className={styles.label}>
        {String(number).padStart(2, "0")} / {symbol}
      </span>

      <h3 className={styles.title}>{title}</h3>

      <p className={styles.description}>{description}</p>
    </article>
  );
}
