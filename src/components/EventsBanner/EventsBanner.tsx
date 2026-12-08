import { FiArrowUpRight, FiCalendar } from "react-icons/fi";
import { NavLink } from "react-router";
import styles from "./EventsBanner.module.css";

export default function EventsBanner() {
  return (
    <section className={styles.banner}>
      <div className={styles.content}>
        <span className={styles.label}>/// BEYOND THE WORKSHOP</span>

        <h2 className={styles.title}>Taking our ideas into the real world.</h2>

        <p className={styles.description}>
          From Open Sauce to Imagine RIT, see where we've shared our project and
          where we're headed next.
        </p>

        <NavLink to="/Events" className={styles.button}>
          Explore Events
          <FiArrowUpRight />
        </NavLink>
      </div>

      <div className={styles.illustration} aria-hidden="true">
        <div className={styles.outerCircle} />
        <div className={styles.innerCircle} />

        <div className={styles.horizontalLine} />
        <div className={styles.verticalLine} />

        <span className={`${styles.corner} ${styles.topLeft}`}>+</span>

        <span className={`${styles.corner} ${styles.bottomRight}`}>+</span>

        <FiCalendar className={styles.calendar} />
      </div>
    </section>
  );
}
