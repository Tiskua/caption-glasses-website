import styles from "./EventCard.module.css";

interface EventCardProps {
  title: string;
  category: string;
  year: number;
  image: string;
  description: string;
  className?: string;
}

export default function EventCard({
  title,
  category,
  year,
  image,
  description,
  className = "",
}: EventCardProps) {
  return (
    <article className={`${styles.card} ${className}`}>
      <img
        src={image}
        alt={`${title} ${year}`}
        className={styles.image}
        loading="lazy"
      />

      <div className={styles.content}>
        <span className={styles.eyebrow}>
          {category} · {year}
        </span>

        <h3 className={styles.title}>{title}</h3>

        <p className={styles.description}>{description}</p>
      </div>
    </article>
  );
}
