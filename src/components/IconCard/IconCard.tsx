import type { IconType } from "react-icons";
import styles from "./IconCard.module.css";

interface IconCardProps {
  icon: IconType;
  title: string;
  description: string;
  className?: string;
}

export default function IconCard({
  icon: Icon,
  title,
  description,
  className = "",
}: IconCardProps) {
  return (
    <article className={`${styles.card} ${className}`}>
      <Icon className={styles.icon} aria-hidden="true" />

      <h3 className={styles.title}>{title}</h3>

      <p className={styles.description}>{description}</p>
    </article>
  );
}
