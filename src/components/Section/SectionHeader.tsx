import styles from "./SectionHeader.module.css";

interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  className?: string;
}

export default function SectionHeader({
  label,
  title,
  description,
  align = "left",
  as: Heading = "h2",
  className = "",
}: SectionHeaderProps) {
  return (
    <header className={`${styles.header} ${styles[align]} ${className}`}>
      {label && (
        <div className={styles.eyebrow}>
          <span className={styles.bars} aria-hidden="true">
            ///
          </span>

          {label}
        </div>
      )}

      <Heading className={styles.title}>{title}</Heading>

      {description && <p className={styles.description}>{description}</p>}
    </header>
  );
}
