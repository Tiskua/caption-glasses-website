import { FiArrowRight } from "react-icons/fi";
import { Link } from "react-router";
import styles from "../styles/ProjectBanner.module.css";

export default function ProjectBanner() {
  return (
    <section className={styles.banner}>
      <div className={styles.pixels} aria-hidden="true">
        {Array.from({ length: 8 }, (_, i) => (
          <span key={i} />
        ))}
      </div>

      <div className={styles.content}>
        <div className={styles.label}>
          <span className={styles.bars}>///</span>
          LEARN MORE
        </div>

        <h2>
          See what we're
          <br />
          building next.
        </h2>

        <Link to="/Project" className={styles.button}>
          About the Project
          <FiArrowRight />
        </Link>
      </div>
    </section>
  );
}
