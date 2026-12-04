import { FiArrowUpRight } from "react-icons/fi";
import styles from "./FeaturedEvent.module.css";

interface FeaturedEventProps {
  title: string;
  year: number;
  location: string;
  description: string;
  image: string;
  href: string;
  tag?: string;
}

export default function FeaturedEvent({
  title,
  year,
  location,
  description,
  image,
  href,
  tag = "Next Stop",
}: FeaturedEventProps) {
  return (
    <article className={styles.card}>
      <div className={styles.content}>
        <span className={styles.tag}>{tag}</span>

        <h2 className={styles.title}>
          {title}
          <span>{year}</span>
        </h2>

        <div className={styles.details}>
          <p className={styles.location}>{location}</p>

          <p className={styles.description}>{description}</p>
        </div>

        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          Event details
          <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>

      <div className={styles.imageContainer}>
        <img src={image} alt={`${title} event logo`} className={styles.image} />
      </div>
    </article>
  );
}
