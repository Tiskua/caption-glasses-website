import styles from "./TeamMemberCard.module.css";

interface TeamMemberCardProps {
  name: string;
  role: string;
  image: string;
  className?: string;
  lead?: boolean;
  description?: string;
}

export default function TeamMemberCard({
  name,
  role,
  image,
  className = "",
  lead = false,
  description,
}: TeamMemberCardProps) {
  return (
    <article
      className={`${styles.card} ${lead ? styles.leadCard : ""} ${className}`}
    >
      <img src={image} alt={name} className={styles.image} loading="lazy" />

      <div className={styles.content}>
        <h3 className={styles.name}>{name}</h3>

        <p className={styles.role}>{role}</p>

        {lead && description && (
          <p className={styles.description}>{description}</p>
        )}
      </div>
    </article>
  );
}
