import type { ComponentPropsWithoutRef } from "react";
import { useEffect, useRef, useState } from "react";

import styles from "./Section.module.css";

interface SectionProps extends ComponentPropsWithoutRef<"section"> {
  animated?: boolean;
  bordered?: boolean;
  corners?: boolean;
}

export default function Section({
  children,
  className = "",
  animated = true,
  bordered = false,
  corners = false,
  ...props
}: SectionProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(!animated);

  useEffect(() => {
    const element = ref.current;

    if (!element || !animated) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.1,
      },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [animated]);

  const classes = [
    styles.section,
    animated && styles.animated,
    (!animated || visible) && styles.visible,
    bordered && styles.bordered,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section ref={ref} className={classes} {...props}>
      {corners && (
        <>
          <span
            className={`${styles.corner} ${styles.topLeft}`}
            aria-hidden="true"
          >
            +
          </span>

          <span
            className={`${styles.corner} ${styles.topRight}`}
            aria-hidden="true"
          >
            +
          </span>

          <span
            className={`${styles.corner} ${styles.bottomLeft}`}
            aria-hidden="true"
          >
            +
          </span>

          <span
            className={`${styles.corner} ${styles.bottomRight}`}
            aria-hidden="true"
          >
            +
          </span>
        </>
      )}

      {children}
    </section>
  );
}
