import type { IconType } from "react-icons";

import styles from "./ArchitectureCard.module.css";

interface ArchitectureCardProps {
  label: string;
  icon: IconType;
  title: string;
  description: string;
  className?: string;
}

export default function ArchitectureCard({
  label,
  icon: Icon,
  title,
  description,
  className = "",
}: ArchitectureCardProps) {
  return (
    <article className={`${styles.card} ${className}`}>
      <span className={styles.label}>{label}</span>

      <Icon className={styles.icon} aria-hidden="true" />

      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>

        <p className={styles.description}>{description}</p>
      </div>
    </article>
  );
}
