import styles from "./TeamMemberCard.module.css";

interface TeamMemberCardProps {
  name: string;
  role: string;
  image: string;
  className?: string;
}

export default function TeamMemberCard({
  name,
  role,
  image,
  className = "",
}: TeamMemberCardProps) {
  if (name == "CTA") {
  }
  return (
    <article className={`${styles.card} ${className}`}>
      <img src={image} alt="" className={styles.image} loading="lazy" />

      <div className={styles.content}>
        <h3 className={styles.name}>{name}</h3>

        <p className={styles.role}>{role}</p>
      </div>
    </article>
  );
}
